'use client'

import { PhoneFrame } from '@/components/custom/demos/phone-frame'
import { cn } from '@/lib/utils'
import { type ReactNode, useState } from 'react'

const stringColor = 'text-[#3d7350] dark:text-[#93c5a3]'

function Keyword({ children }: { children: ReactNode }) {
  return <span className="text-muted-foreground">{children}</span>
}

export function SelfPingDemo() {
  const [text, setText] = useState('Deploy finished in 42s')
  const [messages, setMessages] = useState([
    { id: 0, text: 'Nightly backup is done' },
  ])

  return (
    <div className="grid gap-5 overflow-hidden rounded-xl px-4 pt-4 sm:grid-cols-[minmax(0,1fr)_250px] sm:gap-6 sm:px-5 sm:pt-5">
      <form
        className="flex min-w-0 flex-col items-start justify-center sm:pb-5"
        onSubmit={(event) => {
          event.preventDefault()
          const message = text.trim()
          if (!message) return
          setMessages((current) => [
            ...current.slice(-2),
            { id: current[current.length - 1].id + 1, text: message },
          ])
        }}
      >
        <div className="text-foreground w-full font-[ui-monospace,SFMono-Regular,Menlo,monospace] text-[12px] leading-5">
          <p>
            <Keyword>import</Keyword> sendPing <Keyword>from</Keyword>{' '}
            <span className={stringColor}>&apos;selfping&apos;</span>
          </p>
          <p className="mt-3">
            <Keyword>await</Keyword> sendPing
            <Keyword>(</Keyword>
          </p>
          <div className={cn('my-0.5 ml-4 flex items-center', stringColor)}>
            <span aria-hidden="true">&apos;</span>
            <div className="border-foreground/50 has-focus-visible:border-foreground has-focus-visible:bg-foreground/6 relative h-6 max-w-[calc(100%-2ch)] min-w-6 overflow-hidden border-b border-dashed transition-colors has-focus-visible:border-solid">
              <span
                aria-hidden="true"
                className="invisible pr-0.5 whitespace-pre"
              >
                {text}
              </span>
              <input
                value={text}
                onChange={(event) => setText(event.target.value)}
                aria-label="Message to send"
                autoComplete="off"
                spellCheck={false}
                maxLength={50}
                className="absolute top-0 left-0 h-[133.34%] w-[133.34%] origin-top-left scale-75 bg-transparent text-[16px] outline-hidden"
              />
            </div>
            <span aria-hidden="true">&apos;</span>
          </div>
          <p>
            <Keyword>)</Keyword>
          </p>
        </div>
        <button
          type="submit"
          className="bg-primary text-primary-foreground hover:bg-primary/85 focus-visible:outline-ring relative mt-3 h-8 rounded-lg px-3 text-xs font-medium transition-[background-color,scale] duration-150 ease-out after:absolute after:-inset-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.96]"
        >
          Run
        </button>
      </form>
      <div className="mx-auto h-60 w-full max-w-[250px]">
        <PhoneFrame>
          <div className="px-3 pt-3">
            <div
              aria-hidden="true"
              className="bg-foreground/15 mx-auto h-1 w-10 rounded-full"
            />
            <p className="text-muted-foreground mt-2.5 text-center text-[11px]">
              SelfPing
            </p>
            <ul
              role="log"
              aria-label="Texts on the phone"
              className="mt-3 flex flex-col items-start gap-1.5"
            >
              {messages.map((message) => (
                <li
                  key={message.id}
                  className="bg-foreground/8 text-foreground max-w-[88%] origin-bottom-left rounded-[14px] rounded-bl-[5px] px-2.5 py-1.5 text-[12px] leading-snug wrap-anywhere transition-[opacity,scale,translate] duration-300 ease-[cubic-bezier(0.2,0,0,1)] starting:opacity-0 motion-safe:starting:translate-y-3 motion-safe:starting:scale-[0.96]"
                >
                  {message.text}
                </li>
              ))}
            </ul>
          </div>
        </PhoneFrame>
      </div>
    </div>
  )
}
