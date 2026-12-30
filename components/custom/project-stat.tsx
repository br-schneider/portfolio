'use client'

import { type ProjectStatDetails } from '@/lib/project-stats'
import { cn } from '@/lib/utils'
import { useInView } from 'framer-motion'
import { Download } from 'lucide-react'
import { useRef } from 'react'

const digits = Array.from({ length: 10 }, (_, digit) => digit)

export function ProjectStat({
  value,
  label,
  compact,
  className,
}: ProjectStatDetails & { compact?: boolean; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, amount: 1 })

  return (
    <p
      ref={ref}
      className={cn(
        'bg-tray ring-border inline-flex h-6 items-center rounded-lg p-0.5 text-xs whitespace-nowrap shadow-xs ring-1',
        className,
      )}
    >
      <span className="sr-only">{value ? `${value} ${label}` : label}</span>
      {value && (
        <span aria-hidden="true" className="text-muted-foreground px-1.5">
          {compact && label === 'Downloads' ? (
            <Download className="size-3" />
          ) : (
            label
          )}
        </span>
      )}
      <span
        aria-hidden="true"
        className="bg-card dark:bg-foreground/10 text-foreground ring-border/60 flex h-5 items-center rounded-md px-1.5 font-medium tabular-nums shadow-xs ring-1 select-none"
      >
        <span className="flex h-4 overflow-hidden leading-4">
          {Array.from(value ?? label).map((character, index) =>
            /\d/.test(character) ? (
              <span
                key={index}
                className="flex h-40 flex-col transition-transform duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                style={{
                  transform: `translateY(-${inView ? Number(character) * 10 : 0}%)`,
                  transitionDelay: `${index * 50}ms`,
                }}
              >
                {digits.map((digit) => (
                  <span key={digit} className="h-4">
                    {digit}
                  </span>
                ))}
              </span>
            ) : (
              <span key={index}>{character}</span>
            ),
          )}
        </span>
      </span>
    </p>
  )
}
