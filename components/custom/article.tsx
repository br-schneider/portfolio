import { type ArticleWithSlug } from '@/lib/articles'
import { formatMonth } from '@/lib/formatDate'
import Link from 'next/link'

export default function Article({
  article,
  headingLevel: Heading,
}: {
  article: ArticleWithSlug
  headingLevel: 'h2' | 'h3'
}) {
  return (
    <article>
      <Link
        href={`/articles/${article.slug}`}
        className="bg-card hover:border-foreground/25 focus-visible:outline-ring block rounded-xl border p-4 shadow-xs transition-[border-color,box-shadow] duration-150 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <div className="flex items-baseline justify-between gap-4">
          <Heading className="text-foreground min-w-0 text-sm/5 font-medium text-pretty">
            {article.title}
          </Heading>
          <time
            dateTime={article.date}
            className="text-muted-foreground shrink-0 text-sm/5 tabular-nums"
          >
            {formatMonth(article.date)}
          </time>
        </div>
        <p className="text-muted-foreground mt-1 text-sm/5 text-pretty">
          {article.description}
        </p>
      </Link>
    </article>
  )
}
