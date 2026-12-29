'use client'

import { cn } from '@/lib/utils'
import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const iconClassName =
  'col-start-1 row-start-1 size-3.5 transition-[opacity,scale,filter] duration-300 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:scale-100 motion-reduce:blur-none'

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy code"
      className="text-muted-foreground hover:text-foreground hover:bg-foreground/5 focus-visible:outline-ring relative -my-1 -mr-2 grid size-7 place-items-center rounded-lg transition-[color,background-color,scale] duration-150 ease-out after:absolute after:-inset-1.5 focus-visible:outline-2 motion-safe:active:scale-96"
    >
      <Copy
        aria-hidden="true"
        className={cn(iconClassName, copied && 'scale-25 opacity-0 blur-xs')}
      />
      <Check
        aria-hidden="true"
        className={cn(iconClassName, !copied && 'scale-25 opacity-0 blur-xs')}
      />
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  )
}
