import Article from '@/components/custom/article'
import { Tray } from '@/components/custom/tray'
import { SimpleLayout } from '@/components/tailwind/simple-layout'
import { Metadata } from 'next'
import { getAllArticles } from '../../lib/articles'

export const metadata: Metadata = {
  title: 'My Thoughts on Software and Business Strategy.',
  description:
    'Dive into my analyses on software design, business strategy, and technological advancements in the industry.',
}

export default async function ArticlesPage() {
  const articles = await getAllArticles()

  return (
    <SimpleLayout
      title="My Thoughts on Software and Business Strategy."
      intro="Dive into my analyses on software design, business strategy, and technological advancements in the industry."
    >
      <Tray>
        <div className="flex flex-col gap-1">
          {articles.map((article) => (
            <Article key={article.slug} article={article} headingLevel="h2" />
          ))}
        </div>
      </Tray>
    </SimpleLayout>
  )
}
