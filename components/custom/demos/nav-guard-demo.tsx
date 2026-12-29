'use client'

import { cn } from '@/lib/utils'
import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const buttonStyles =
  'focus-visible:outline-ring h-9 rounded-lg px-3 text-sm font-medium transition-[background-color,color,scale] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 enabled:active:scale-[0.96]'

export function NavGuardDemo() {
  const [page, setPage] = useState<'Profile' | 'Settings'>('Profile')
  const [saved, setSaved] = useState('')
  const [draft, setDraft] = useState('')
  const [asking, setAsking] = useState(false)
  const [lostChanges, setLostChanges] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const stayRef = useRef<HTMLButtonElement>(null)
  const settingsRef = useRef<HTMLButtonElement>(null)
  const id = useId()
  const dirty = draft !== saved

  function openSettings() {
    if (page === 'Settings') return
    if (dirty) {
      flushSync(() => setAsking(true))
      stayRef.current?.focus()
      return
    }
    setLostChanges(false)
    setPage('Settings')
  }

  function stay() {
    flushSync(() => setAsking(false))
    inputRef.current?.focus()
  }

  function leave() {
    flushSync(() => {
      setAsking(false)
      setDraft(saved)
      setLostChanges(true)
      setPage('Settings')
    })
    settingsRef.current?.focus()
  }

  return (
    <div className="relative">
      <div inert={asking}>
        <div className="flex gap-1 border-b px-3 pt-3 sm:px-4">
          {(['Profile', 'Settings'] as const).map((name) => (
            <button
              key={name}
              ref={name === 'Settings' ? settingsRef : undefined}
              type="button"
              aria-current={page === name ? 'page' : undefined}
              onClick={
                name === 'Settings' ? openSettings : () => setPage('Profile')
              }
              className={cn(
                'focus-visible:outline-ring -mb-px h-10 border-b px-2 text-sm transition-colors focus-visible:outline-2',
                page === name
                  ? 'border-foreground text-foreground'
                  : 'text-muted-foreground hover:text-foreground border-transparent',
              )}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="flex min-h-36 flex-col justify-center p-4 sm:p-5">
          {page === 'Profile' ? (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                setSaved(draft)
              }}
            >
              <label htmlFor={id} className="text-foreground text-sm">
                Display name
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  ref={inputRef}
                  id={id}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Type something, then click Settings"
                  autoComplete="off"
                  maxLength={40}
                  className="bg-background placeholder:text-muted-foreground focus-visible:outline-ring border-foreground/50 h-9 min-w-0 flex-1 rounded-lg border px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm"
                />
                <button
                  type="submit"
                  className={cn(
                    buttonStyles,
                    'bg-primary text-primary-foreground hover:bg-primary/85',
                  )}
                >
                  Save
                </button>
              </div>
              <p
                role="status"
                className="text-muted-foreground mt-2 h-5 text-xs leading-5"
              >
                {dirty ? 'Unsaved changes' : saved ? 'Saved' : ''}
              </p>
            </form>
          ) : (
            <p className="text-muted-foreground text-center text-sm text-pretty">
              {lostChanges
                ? 'You left, and your changes were thrown out.'
                : 'Nothing was unsaved, so you went straight through.'}
            </p>
          )}
        </div>
      </div>
      {asking && (
        <div className="bg-background/70 absolute inset-0 flex items-center justify-center rounded-xl p-4 transition-opacity duration-200 ease-out starting:opacity-0">
          <div
            role="alertdialog"
            aria-labelledby={`${id}-title`}
            aria-describedby={`${id}-description`}
            onKeyDown={(event) => {
              if (event.key === 'Escape') stay()
            }}
            className="bg-card w-full max-w-72 rounded-xl border p-4 shadow-lg transition-[scale] duration-200 ease-out motion-safe:starting:scale-[0.97]"
          >
            <p
              id={`${id}-title`}
              className="text-foreground text-sm font-medium"
            >
              Leave without saving?
            </p>
            <p
              id={`${id}-description`}
              className="text-muted-foreground mt-1 text-sm"
            >
              Your changes will be lost.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={leave}
                className={cn(
                  buttonStyles,
                  'text-foreground hover:bg-accent border',
                )}
              >
                Leave
              </button>
              <button
                ref={stayRef}
                type="button"
                onClick={stay}
                className={cn(
                  buttonStyles,
                  'bg-primary text-primary-foreground hover:bg-primary/85',
                )}
              >
                Stay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
