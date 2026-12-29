import { CopyButton } from '@/components/custom/copy-button'
import { XIcon } from '@/components/tailwind/social-icons'
import { cn } from '@/lib/utils'
import Image, { type ImageProps, type StaticImageData } from 'next/image'
import {
  Children,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'

const trayClassName =
  'not-prose bg-tray ring-border/60 my-10 rounded-2xl p-1 ring-1'
const cardClassName = 'bg-card ring-border/60 rounded-xl shadow-xs ring-1'
const imageClassName =
  'rounded-xl outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10'

export function ArticleImage({ alt, className, ...props }: ImageProps) {
  return (
    <div className={trayClassName}>
      <Image
        alt={alt}
        sizes="(min-width: 640px) 568px, 100vw"
        className={cn('w-full', imageClassName, className)}
        {...props}
      />
    </div>
  )
}

export function BeforeAfter({
  before,
  after,
}: Record<'before' | 'after', { src: StaticImageData; alt: string }>) {
  return (
    <div className={cn(trayClassName, 'grid gap-1 sm:grid-cols-2')}>
      {[
        { label: 'Before', position: 'object-right-bottom', ...before },
        { label: 'After', position: 'object-left-bottom', ...after },
      ].map(({ label, position, src, alt }) => (
        <figure key={label}>
          <Image
            src={src}
            alt={alt}
            sizes="(min-width: 640px) 282px, 100vw"
            className={cn(
              'aspect-2/1 w-full object-cover',
              position,
              imageClassName,
            )}
          />
          <figcaption className="text-muted-foreground px-3 py-1.5 text-xs">
            {label}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function Tweet({
  name,
  handle,
  date,
  href,
  children,
}: {
  name: string
  handle: string
  date: string
  href: string
  children: ReactNode
}) {
  return (
    <figure className={trayClassName}>
      <blockquote
        cite={href}
        className={cn(
          cardClassName,
          'text-foreground [&_a]:decoration-foreground/25 [&_a:hover]:decoration-foreground p-4 text-base text-pretty sm:p-5 [&_a]:underline [&_a]:underline-offset-3 [&_a]:transition-colors [&_p+p]:mt-3',
        )}
      >
        {children}
      </blockquote>
      <figcaption className="text-muted-foreground flex flex-wrap items-center gap-x-1.5 px-4 pt-2 pb-1.5 text-xs sm:px-5">
        <XIcon aria-hidden="true" className="fill-foreground size-4" />
        <span className="text-foreground font-medium">{name}</span>
        <span>{handle}</span>
        <a
          href={href}
          target="_blank"
          className="hover:text-foreground ml-auto underline-offset-3 transition-colors hover:underline"
        >
          {date}
        </a>
      </figcaption>
    </figure>
  )
}

type Token = { text: string; className?: string }

function readTokens(node: ReactNode, className?: string): Token[] {
  return Children.toArray(node).flatMap((child) => {
    if (isValidElement<{ className?: string; children?: ReactNode }>(child)) {
      return readTokens(
        child.props.children,
        cn(className, child.props.className),
      )
    }
    return [{ text: String(child), className }]
  })
}

function splitLines(tokens: Token[]) {
  const lines: Token[][] = [[]]
  for (const { text, className } of tokens) {
    text.split('\n').forEach((part, index) => {
      if (index > 0) lines.push([])
      if (part) lines[lines.length - 1].push({ text: part, className })
    })
  }
  return lines
}

export function CodeBlock({ children }: ComponentPropsWithoutRef<'pre'>) {
  const code = isValidElement<{ className?: string; children?: ReactNode }>(
    children,
  )
    ? children.props
    : { children }
  const language = code.className?.match(/language-(\w+)/)?.[1]
  const tokens = readTokens(code.children)
  const text = tokens
    .map((token) => token.text)
    .join('')
    .trimEnd()
  const lines = splitLines(tokens).slice(0, text.split('\n').length)

  return (
    <div className={trayClassName}>
      <div className="flex items-center justify-between px-4 pt-1.5 pb-2">
        <p
          data-code-language
          className="text-muted-foreground text-xs uppercase"
        >
          {language}
        </p>
        <CopyButton text={text} />
      </div>
      <pre className={cn(cardClassName, 'p-4 font-mono text-[12px]/5')}>
        <code className={code.className}>
          {lines.map((line, index) => {
            const indent =
              line
                .map((token) => token.text)
                .join('')
                .search(/\S|$/) + 2
            return (
              <span
                key={index}
                className="block wrap-anywhere whitespace-pre-wrap"
                style={{
                  paddingLeft: `${indent}ch`,
                  textIndent: `-${indent}ch`,
                }}
              >
                {line.map((token, position) => (
                  <span key={position} className={token.className}>
                    {token.text}
                  </span>
                ))}
                {'\n'}
              </span>
            )
          })}
        </code>
      </pre>
    </div>
  )
}
