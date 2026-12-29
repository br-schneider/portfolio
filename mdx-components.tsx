import { MDXComponents } from 'mdx/types'
import {
  ArticleImage,
  BeforeAfter,
  CodeBlock,
  Tweet,
} from '@/components/custom/article-blocks'

export function useMDXComponents(components: MDXComponents) {
  return {
    ...components,
    a: ({ href, ...props }: React.ComponentPropsWithoutRef<'a'>) => (
      <a
        href={href}
        target={href?.startsWith('http') ? '_blank' : undefined}
        {...props}
      />
    ),
    pre: CodeBlock,
    Image: ArticleImage,
    BeforeAfter,
    Tweet,
  }
}
