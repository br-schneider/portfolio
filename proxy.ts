import { NextRequest, NextResponse } from 'next/server'
import { createDocument } from '@mixmark-io/domino'
import TurndownService from 'turndown'
import { profile } from '@/lib/profile'

const INTERNAL_HEADER = 'x-md-internal-fetch'

const turndown = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  bulletListMarker: '-',
  emDelimiter: '*',
})

function wantsMarkdown(accept: string | null): boolean {
  if (!accept) return false
  return accept
    .toLowerCase()
    .split(',')
    .some((part) => part.trim().split(';')[0].trim() === 'text/markdown')
}

function htmlToMarkdown(html: string): string {
  const source = createDocument(html)
  Array.from(
    source.querySelectorAll(
      'script, style, noscript, svg, button, link[rel="preload"], [data-demo], [data-code-language], [aria-hidden="true"]',
    ),
  ).forEach((element) => element.remove())
  const document = createDocument(source.documentElement.outerHTML)
  Array.from(document.querySelectorAll('img')).forEach((image) => {
    if (!image.getAttribute('alt')?.trim()) image.remove()
  })
  const root = document.querySelector('main') ?? document.body

  Array.from(root.querySelectorAll('a')).forEach((link) => {
    const href = link.getAttribute('href')
    if (!href) return

    const heading = link.querySelector('h1,h2,h3,h4,h5,h6')
    if (heading) {
      const headingLink = document.createElement('a')
      headingLink.setAttribute('href', href)
      headingLink.textContent = (heading.textContent ?? '').trim()
      heading.textContent = ''
      heading.appendChild(headingLink)
      link.replaceWith(...Array.from(link.childNodes))
      return
    }

    const time = link.querySelector('time')
    if (time) {
      const dateText = (time.textContent ?? '').trim()
      time.remove()
      link.textContent = (link.textContent ?? '').trim()
      if (dateText) link.after(` — ${dateText}`)
      return
    }

    const parts = Array.from(link.querySelectorAll('span, p'))
      .filter((element) => !element.querySelector('span, p'))
      .map((element) => (element.textContent ?? '').trim())
      .filter(Boolean)
    if (parts.length > 1) {
      link.textContent = parts[0]
      link.after(`: ${parts.slice(1).join(', ')}`)
      return
    }

    if (!link.textContent?.trim()) {
      const label = (
        link.getAttribute('aria-label') ||
        link.getAttribute('title') ||
        ''
      ).trim()
      if (label) link.textContent = label
    }
  })

  Array.from(root.querySelectorAll('a, span')).forEach((element) => {
    if (element.nextSibling?.nodeType === 1 && !element.closest('pre')) {
      element.after(' ')
    }
  })
  for (const [selector, attribute] of [
    ['a', 'href'],
    ['img', 'src'],
  ]) {
    Array.from(root.querySelectorAll(selector)).forEach((element) => {
      const value = element.getAttribute(attribute)
      if (value?.startsWith('/')) {
        element.setAttribute(attribute, new URL(value, profile.siteUrl).href)
      }
    })
  }

  return turndown.turndown(root.innerHTML).trim()
}

export async function proxy(req: NextRequest) {
  if (req.headers.get(INTERNAL_HEADER)) return NextResponse.next()
  if (!wantsMarkdown(req.headers.get('accept'))) return NextResponse.next()

  const upstream = await fetch(req.nextUrl.toString(), {
    method: 'GET',
    headers: {
      accept: 'text/html',
      'accept-language': req.headers.get('accept-language') ?? 'en',
      cookie: req.headers.get('cookie') ?? '',
      [INTERNAL_HEADER]: '1',
    },
    redirect: 'manual',
  })

  const contentType = upstream.headers.get('content-type') ?? ''
  if (!upstream.ok || !contentType.includes('text/html')) {
    return NextResponse.next()
  }

  const html = await upstream.text()
  const markdown = htmlToMarkdown(html)
  const tokens = Math.ceil(markdown.length / 4)

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'x-markdown-tokens': String(tokens),
      Vary: 'Accept',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  })
}

export const config = {
  matcher: [
    '/((?!_next/|api/|.well-known/|feed.xml|sitemap.xml|robots.txt|favicon.ico|.*\\.[^/]+$).*)',
  ],
}
