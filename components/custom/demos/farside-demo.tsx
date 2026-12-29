'use client'

import { Pause, Play } from 'lucide-react'
import { stutterEasing } from '@/lib/stutter'
import { type CSSProperties, useState, useSyncExternalStore } from 'react'

const stutterStyle = { '--stutter': stutterEasing } as CSSProperties

const reducedMotion = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const query = window.matchMedia(reducedMotion)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const screens = [
  { name: 'Farside', fps: 119, stutters: false },
  { name: "Apple's app", fps: 23, stutters: true },
]

export function FarsideDemo() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(reducedMotion).matches,
    () => false,
  )
  const [choice, setChoice] = useState<boolean | null>(null)
  const playing = choice ?? !prefersReducedMotion
  const Icon = playing ? Pause : Play

  return (
    <div className="p-4 sm:p-5">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {screens.map(({ name, fps, stutters }) => (
          <div key={name} className="min-w-0">
            <div
              className="farside-screen"
              style={stutterStyle}
              aria-hidden="true"
            >
              <div
                className="farside-track"
                data-stutter={stutters}
                data-playing={playing}
              >
                <div className="farside-moon" />
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
              <span className="text-foreground">{name}</span>
              <span className="text-muted-foreground tabular-nums">
                {fps} fps
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="text-muted-foreground text-xs">
          Same picture, with 2% of packets dropped
        </p>
        <button
          type="button"
          onClick={() => setChoice(!playing)}
          aria-label={playing ? 'Pause animation' : 'Play animation'}
          className="text-muted-foreground hover:text-foreground focus-visible:outline-ring relative -m-1 flex size-7 shrink-0 items-center justify-center rounded-md transition-[color,scale] duration-150 ease-out after:absolute after:-inset-1.5 focus-visible:outline-2 active:scale-[0.96]"
        >
          <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}
