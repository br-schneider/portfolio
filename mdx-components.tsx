import { MDXComponents } from 'mdx/types'
import Image, { type ImageProps } from 'next/image'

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
    Image: (props: ImageProps) => <Image {...props} />,
  }
}
