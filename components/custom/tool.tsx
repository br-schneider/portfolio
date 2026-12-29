import { LogoTile } from '@/components/custom/logo-tile'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export function Tool({
  id,
  title,
  href,
  logo,
  children,
}: {
  id: string
  title: string
  href: string
  logo: string
  children: React.ReactNode
}) {
  return (
    <li>
      <Link
        id={id}
        href={href}
        target="_blank"
        className="group hover:bg-accent focus-visible:outline-ring -mx-2 flex scroll-mt-24 items-start gap-3 rounded-lg p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <div className="mt-0.5">
          <LogoTile logo={logo} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-foreground text-sm font-medium">{title}</h3>
            <ArrowUpRight
              className="text-muted-foreground/60 group-hover:text-foreground size-3 shrink-0 transition-colors"
              aria-hidden="true"
            />
          </div>
          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
            {children}
          </p>
        </div>
      </Link>
    </li>
  )
}
