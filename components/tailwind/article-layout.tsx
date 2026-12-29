import Article from '@/components/custom/article'
import { ArticleBackButton } from '@/components/custom/article-back-button'
import { Tray } from '@/components/custom/tray'
import { getAllArticles, type Article as ArticleDetails } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
import { Container } from './container'
import { Prose } from './prose'

export async function ArticleLayout({
  article,
  children,
}: {
  article: ArticleDetails
  children: React.ReactNode
}) {
  const articles = await getAllArticles()
  const position = articles.findIndex(({ title }) => title === article.title)
  const minutes = articles[position]?.minutes
  const nextArticles = [...articles, ...articles].slice(
    position + 1,
    position + 3,
  )

  return (
    <Container className="mt-10 sm:mt-14">
      <div className="stagger">
        <div className="mx-auto max-w-2xl">
          <ArticleBackButton />
          <article>
            <header className="flex flex-col">
              <h1 className="text-foreground text-2xl font-medium tracking-tight text-balance">
                {article.title}
              </h1>
              <p className="text-muted-foreground mt-2 text-sm tabular-nums">
                <time dateTime={article.date}>{formatDate(article.date)}</time>
                {minutes && ` · ${minutes} min read`}
              </p>
            </header>
            <Prose className="mt-8" data-mdx-content>
              {children}
            </Prose>
          </article>
        </div>
        <div className="mx-auto mt-16 max-w-2xl">
          <Tray title="Keep reading">
            <div className="flex flex-col gap-1">
              {nextArticles.map((next) => (
                <Article key={next.slug} article={next} />
              ))}
            </div>
          </Tray>
        </div>
      </div>
    </Container>
  )
}
