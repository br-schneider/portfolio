import ArticleTimeline from '@/components/custom/article-timeline'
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
      <ArticleTimeline articles={articles} />
    </SimpleLayout>
  )
}
