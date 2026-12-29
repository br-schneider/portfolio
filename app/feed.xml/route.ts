import { createDocument } from '@mixmark-io/domino'
import assert from 'assert'
import { Feed } from 'feed'
import { profile } from '@/lib/profile'

export async function GET(req: Request) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  if (!siteUrl) {
    throw Error('Missing NEXT_PUBLIC_SITE_URL environment variable')
  }

  const author = {
    name: profile.name,
    email: profile.email,
  }

  const feed = new Feed({
    title: author.name,
    description: "Brett Schneider's Site",
    author,
    id: siteUrl,
    link: siteUrl,
    image: `${siteUrl}/favicon.ico`,
    favicon: `${siteUrl}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}`,
    feedLinks: {
      rss2: `${siteUrl}/feed.xml`,
    },
  })

  const articleIds = require
    .context('../articles', true, /\/page\.mdx$/)
    .keys()
    .filter((key: string) => key.startsWith('./'))
    .map((key: string) => key.slice(2).replace(/\/page\.mdx$/, ''))

  for (const id of articleIds) {
    const url = String(new URL(`/articles/${id}`, req.url))
    const html = await (await fetch(url)).text()
    const document = createDocument(html)

    const publicUrl = `${siteUrl}/articles/${id}`
    const article = document.querySelector('article')
    const title = article?.querySelector('h1')?.textContent
    const date = article?.querySelector('time')?.getAttribute('datetime')
    const body = article?.querySelector('[data-mdx-content]')
    Array.from(
      body?.querySelectorAll('button, svg, [data-code-language]') ?? [],
    ).forEach((element) => element.remove())
    const content = body?.innerHTML

    assert(typeof title === 'string')
    assert(typeof date === 'string')
    assert(typeof content === 'string')

    feed.addItem({
      title,
      id: publicUrl,
      link: publicUrl,
      content,
      author: [author],
      contributor: [author],
      date: new Date(date),
    })
  }

  return new Response(feed.rss2(), {
    status: 200,
    headers: {
      'content-type': 'application/xml',
      'cache-control': 's-maxage=31556952',
    },
  })
}
