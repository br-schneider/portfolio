import { type ArticleWithSlug } from '@/lib/articles'
import { formatMonth } from '@/lib/formatDate'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export default function Article({
  article,
  headingLevel: Heading,
  variant = 'row',
}: {
  article: ArticleWithSlug
  headingLevel: 'h2' | 'h3'
  variant?: 'row' | 'card'
}) {
  return (
    <article>
      <Link
        href={`/articles/${article.slug}`}
        className={cn(
          'focus-visible:outline-ring block focus-visible:outline-2 focus-visible:outline-offset-2',
          variant === 'card'
            ? 'bg-card hover:border-foreground/25 rounded-xl border p-4 shadow-xs transition-[border-color,box-shadow] duration-150 hover:shadow-sm'
            : 'hover:bg-accent -mx-2 rounded-lg p-2 transition-colors',
        )}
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
