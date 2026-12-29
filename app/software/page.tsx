import { type Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { type ReactNode } from 'react'

import { FarsideDemo } from '@/components/custom/demos/farside-demo'
import { NavGuardDemo } from '@/components/custom/demos/nav-guard-demo'
import { SelfPingDemo } from '@/components/custom/demos/selfping-demo'
import { ProjectStat } from '@/components/custom/project-stat'
import { SimpleLayout } from '@/components/tailwind/simple-layout'
import { personalProjects } from '@/lib/profile'
import { getProjectStats } from '@/lib/project-stats'

export const revalidate = 86400

const demos: Record<string, ReactNode> = {
  Farside: <FarsideDemo />,
  'nextjs-nav-guard': <NavGuardDemo />,
  SelfPing: <SelfPingDemo />,
}

export const metadata: Metadata = {
  title: 'Personal Software',
  description:
    'I have adapted my personal software for others to use. I try to make all my personal software free to use and if not free, priced to cover the cost of its underlying infrastructure.',
}

export default async function Projects() {
  const stats = await getProjectStats()

  return (
    <SimpleLayout
      title="Personal Software."
      intro="Whenever I have a problem, I try to solve it with software. I try to make all my personal software free to use and if not free, priced to cover the cost of its underlying infrastructure."
    >
      <div className="flex flex-col gap-8">
        {personalProjects.map((project) => {
          const stat = stats.get(project.name)
          return (
            <section
              key={project.name}
              id={project.name.toLowerCase()}
              className="bg-tray ring-border/60 relative scroll-mt-10 rounded-2xl p-1 ring-1"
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
                  <h2 className="text-foreground text-sm font-medium">
                    {project.name}
                  </h2>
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
              {stat && (
                <ProjectStat
                  {...stat}
                  className="absolute -top-3 right-5 z-10"
                />
              )}
            </section>
          )
        })}
      </div>
    </SimpleLayout>
  )
}
