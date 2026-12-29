import { type Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { type ReactNode } from 'react'

import { FarsideDemo } from '@/components/custom/demos/farside-demo'
import { NavGuardDemo } from '@/components/custom/demos/nav-guard-demo'
import { SelfPingDemo } from '@/components/custom/demos/selfping-demo'
import { SimpleLayout } from '@/components/tailwind/simple-layout'
import { Badge } from '@/components/ui/badge'
import { personalProjects } from '@/lib/profile'

export const revalidate = 86400

const demos: Record<string, ReactNode> = {
  Farside: <FarsideDemo />,
  'nextjs-nav-guard': <NavGuardDemo />,
  SelfPing: <SelfPingDemo />,
}

async function getLifetimeDownloads() {
  const today = new Date().toISOString().slice(0, 10)
  const ranges: string[] = []

  for (let year = 2026; year <= Number(today.slice(0, 4)); year++) {
    const start = year === 2026 ? '2026-03-19' : `${year}-01-01`
    const end = year === Number(today.slice(0, 4)) ? today : `${year}-12-31`
    ranges.push(`${start}:${end}`)
  }

  try {
    const counts = await Promise.all(
      ranges.map(async (range) => {
        const response = await fetch(
          `https://api.npmjs.org/downloads/point/${range}/nextjs-nav-guard`,
          { next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000) },
        )

        if (!response.ok) throw new Error('Could not fetch npm downloads')

        const data: { downloads?: unknown } = await response.json()
        if (
          typeof data.downloads !== 'number' ||
          !Number.isSafeInteger(data.downloads) ||
          data.downloads < 0
        ) {
          throw new Error('Invalid npm download count')
        }

        return data.downloads
      }),
    )

    return counts.reduce((total, count) => total + count, 0)
  } catch {
    return null
  }
}

export const metadata: Metadata = {
  title: 'Personal Software',
  description:
    'I have adapted my personal software for others to use. I try to make all my personal software free to use and if not free, priced to cover the cost of its underlying infrastructure.',
}

export default async function Projects() {
  const lifetimeDownloads = await getLifetimeDownloads()

  return (
    <SimpleLayout
      title="Personal Software."
      intro="Whenever I have a problem, I try to solve it with software. I try to make all my personal software free to use and if not free, priced to cover the cost of its underlying infrastructure."
    >
      <div className="flex flex-col gap-8">
        {personalProjects.map((project) => (
          <section
            key={project.name}
            className="bg-tray ring-border/60 rounded-2xl p-1 ring-1"
          >
            <div
              data-demo
              className="bg-card ring-border/60 rounded-xl shadow-xs ring-1"
            >
              {demos[project.name]}
            </div>
            <Link
              href={project.href}
              target="_blank"
              className="group focus-visible:outline-ring block rounded-xl px-4 pt-4 pb-4 focus-visible:outline-2 focus-visible:-outline-offset-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h2 className="text-foreground text-sm font-medium">
                    {project.name}
                  </h2>
                  {project.name === 'nextjs-nav-guard' &&
                    lifetimeDownloads !== null && (
                      <Badge
                        variant="subtle"
                        title={`${lifetimeDownloads.toLocaleString('en-US')} lifetime downloads on npm`}
                        aria-label={`${lifetimeDownloads.toLocaleString('en-US')} lifetime downloads on npm`}
                      >
                        <span className="tabular-nums">
                          {lifetimeDownloads.toLocaleString('en-US', {
                            notation: 'compact',
                            maximumFractionDigits: 1,
                          })}
                        </span>
                        <span className="text-muted-foreground font-normal">
                          downloads
                        </span>
                      </Badge>
                    )}
                </div>
                <span className="text-muted-foreground group-hover:text-foreground inline-flex flex-none items-center gap-1 text-xs transition-colors">
                  {project.label}
                  <ArrowUpRight
                    className="size-3 shrink-0"
                    aria-hidden="true"
                  />
                </span>
              </div>
              <p className="text-muted-foreground mt-1 text-sm text-pretty">
                {project.description}
              </p>
            </Link>
          </section>
        ))}
      </div>
    </SimpleLayout>
  )
}
