import { ProjectStat } from '@/components/custom/project-stat'
import { Tray, trayActionClassName } from '@/components/custom/tray'
import { personalProjects } from '@/lib/profile'
import { getProjectStats } from '@/lib/project-stats'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export async function SoftwareList() {
  const stats = await getProjectStats()

  return (
    <Tray
      title="Personal software"
      action={
        <Link
          href="/software"
          aria-label="View all personal software"
          className={trayActionClassName}
        >
          View all
          <ArrowRight className="size-3 shrink-0" aria-hidden="true" />
        </Link>
      }
    >
      <ul className="bg-card rounded-xl border p-1 shadow-xs">
        {personalProjects.map(({ name, tagline }) => {
          const stat = stats.get(name)
          return (
            <li key={name}>
              <Link
                href={`/software#${name.toLowerCase()}`}
                className="hover:bg-accent focus-visible:outline-ring grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 rounded-[0.5rem] px-3 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <h3 className="text-foreground text-sm/5 font-medium">
                  {name}
                </h3>
                <p className="text-muted-foreground col-span-2 text-sm/5 text-pretty min-[375px]:col-span-1">
                  {tagline}
                </p>
                {stat && (
                  <ProjectStat
                    {...stat}
                    compact
                    className="col-start-2 row-start-1 justify-self-end min-[375px]:row-end-3"
                  />
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </Tray>
  )
}
