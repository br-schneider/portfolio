import glob from 'fast-glob'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

const articlesDirectory = path.join(process.cwd(), 'app/articles')
const wordsPerMinute = 200

export interface Article {
  title: string
  description: string
  author: string
  date: string
}

export interface ArticleWithSlug extends Article {
  slug: string
  minutes: number
}

async function getReadingMinutes(articleFilename: string) {
  const source = await readFile(
    path.join(articlesDirectory, articleFilename),
    'utf8',
  )
  const words = source
    .slice(source.indexOf('<ArticleLayout'))
    .replace(/^.*\n/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]*>/g, ' ')
    .match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu)

  return Math.max(1, Math.round((words?.length ?? 0) / wordsPerMinute))
}

async function importArticle(
  articleFilename: string,
): Promise<ArticleWithSlug> {
  const { article } = (await import(`../app/articles/${articleFilename}`)) as {
    default: React.ComponentType
    article: Article
  }

  return {
    slug: articleFilename.replace(/(\/page)?\.mdx$/, ''),
    minutes: await getReadingMinutes(articleFilename),
    ...article,
  }
}

export async function getAllArticles() {
  const articleFilenames = await glob('*/page.mdx', {
    cwd: articlesDirectory,
  })

  const articles = await Promise.all(articleFilenames.map(importArticle))

  return articles.sort((a, z) => +new Date(z.date) - +new Date(a.date))
}
