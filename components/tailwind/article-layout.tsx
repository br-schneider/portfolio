'use client'

import { AppContext } from '@/app/providers'
import { type ArticleWithSlug } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useContext } from 'react'
import { Container } from './container'
import { Prose } from './prose'

export function ArticleLayout({
  article,
  children,
}: {
  article: ArticleWithSlug
  children: React.ReactNode
}) {
  const router = useRouter()
  const { previousPathname } = useContext(AppContext)

  return (
    <Container className="mt-10 sm:mt-14">
      <div className="stagger">
        <div className="mx-auto max-w-2xl">
          {previousPathname && (
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="Go back to articles"
              className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1 text-sm transition-colors"
            >
              <ArrowLeft className="size-3.5 shrink-0" aria-hidden="true" />
              Back
            </button>
          )}
          <article>
            <header className="flex flex-col">
              <h1 className="text-foreground text-2xl font-medium tracking-tight">
                {article.title}
              </h1>
              <time
                dateTime={article.date}
                className="text-muted-foreground mt-2 text-sm tabular-nums"
              >
                {formatDate(article.date)}
              </time>
            </header>
            <Prose className="mt-8" data-mdx-content>
              {children}
            </Prose>
          </article>
        </div>
      </div>
    </Container>
  )
}
