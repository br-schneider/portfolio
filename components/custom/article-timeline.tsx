import { type ArticleWithSlug } from '@/lib/articles'
import { formatMonth } from '@/lib/formatDate'
import Link from 'next/link'

export default function ArticleTimeline({
  articles,
}: {
  articles: ArticleWithSlug[]
}) {
  return (
    <ol>
      {articles.map((article) => (
        <li key={article.slug} className="group/item relative pb-8 last:pb-0">
          <span
            aria-hidden="true"
            className="bg-border absolute top-4 -bottom-1 left-[3.5px] w-px group-last/item:hidden sm:left-[91.5px]"
          />
          <div className="group relative pl-6 sm:flex sm:pl-0">
            <time
              dateTime={article.date}
              className="text-muted-foreground block text-sm/5 tabular-nums sm:w-28 sm:shrink-0"
            >
              {formatMonth(article.date)}
            </time>
            <span
              aria-hidden="true"
              className="border-muted-foreground/60 bg-background group-hover:border-foreground group-hover:bg-foreground absolute top-1.5 left-0 size-2 rounded-full border transition-colors sm:left-[88px]"
            />
            <Link
              href={`/articles/${article.slug}`}
              className="sm:group-hover:bg-accent focus-visible:outline-ring -mx-2 mt-1 block min-w-0 flex-1 rounded-lg px-2 pb-2 transition-colors after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 sm:-my-2 sm:mr-0 sm:ml-0 sm:pt-2"
            >
              <h2 className="text-foreground text-sm/5 font-medium text-pretty">
                {article.title}
              </h2>
              <p className="text-muted-foreground mt-1 text-sm/5 text-pretty">
                {article.description}
              </p>
            </Link>
          </div>
        </li>
      ))}
    </ol>
  )
}
