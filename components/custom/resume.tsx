import { LogoTile } from '@/components/custom/logo-tile'
import { Tray, trayActionClassName } from '@/components/custom/tray'
import { career } from '@/lib/profile'
import { ArrowDown } from 'lucide-react'
import Link from 'next/link'

export default function Resume() {
  return (
    <Tray
      title="Work"
      action={
        <a
          href="/brett_schneider_resume.pdf"
          download="Brett Schneider's Resume.pdf"
          className={trayActionClassName}
        >
          Resume
          <ArrowDown className="size-3 shrink-0" aria-hidden="true" />
        </a>
      }
    >
      <ol className="bg-card rounded-xl border p-1 shadow-xs">
        {career.map((role) => (
          <li key={role.company}>
            <Link
              href={`${role.url}?utm_source=bretts.dev`}
              target="_blank"
              className="hover:bg-accent focus-visible:outline-ring flex items-center gap-3 rounded-[0.5rem] px-3 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <LogoTile logo={role.logo} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-foreground text-sm/5 font-medium">
                    {role.company}
                  </span>
                  <span className="text-muted-foreground shrink-0 text-sm/5 tabular-nums">
                    {role.start} - {role.end}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm/5">{role.title}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </Tray>
  )
}
