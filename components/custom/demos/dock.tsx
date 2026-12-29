'use client'

import { type ToolItem } from '@/lib/tools'
import { cn } from '@/lib/utils'
import {
  type MotionStyle,
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import Image from 'next/image'
import { type MouseEvent, useRef } from 'react'

const restingSize = 30
const magnifiedSize = 50
const reach = 105

function showTool(event: MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const row = document.getElementById(id)
  if (!row) return

  event.preventDefault()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!reduced) {
    event.currentTarget.animate(
      [
        { translate: '0 0', easing: 'cubic-bezier(0.2, 0.6, 0.35, 1)' },
        { translate: '0 -16px', easing: 'cubic-bezier(0.65, 0, 0.8, 0.4)' },
        { translate: '0 0' },
      ],
      { duration: 420 },
    )
  }

  row.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
    block: 'center',
  })
  row.focus({ preventScroll: true })
  row.animate(
    [
      { backgroundColor: 'hsl(var(--accent))' },
      { backgroundColor: 'hsl(var(--accent))', offset: 0.7 },
      { backgroundColor: 'transparent' },
    ],
    { duration: 2200, easing: 'ease-out' },
  )
}

function DockIcon({
  tool,
  pointerX,
  still,
}: {
  tool: ToolItem
  pointerX: MotionValue<number>
  still: boolean
}) {
  const ref = useRef<HTMLLIElement>(null)
  const target = useTransform(pointerX, (x) => {
    const box = ref.current?.getBoundingClientRect()
    if (still || !box || !Number.isFinite(x)) return restingSize
    const distance = Math.abs(x - (box.left + box.width / 2))
    if (distance > reach) return restingSize
    const closeness = Math.cos(((distance / reach) * Math.PI) / 2) ** 2
    return restingSize + (magnifiedSize - restingSize) * closeness
  })
  const size = useSpring(target, { stiffness: 420, damping: 34, mass: 0.4 })
  const width = useTransform(size, (value) => `${value}px`)

  return (
    <motion.li
      ref={ref}
      style={{ '--dock-size': width } as MotionStyle}
      className="relative aspect-square w-full lg:w-(--dock-size)"
    >
      <a
        href={`#${tool.id}`}
        aria-label={tool.dockName ?? tool.name}
        onClick={(event) => showTool(event, tool.id)}
        className="group block size-full rounded-[23%] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span
          className="relative flex size-full items-center justify-center overflow-hidden rounded-[23%] shadow-[0_1px_2px_rgb(0_0_0/0.25),0_4px_10px_-2px_rgb(0_0_0/0.35)] after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-black/10 after:ring-inset"
          style={{ background: tool.icon?.background }}
        >
          {tool.icon ? (
            <span
              className="size-[58%] [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat]"
              style={{
                background: tool.icon.color,
                maskImage: `url(${tool.logo})`,
              }}
            />
          ) : (
            <Image
              src={tool.logo}
              alt=""
              width={128}
              height={128}
              className={cn(
                'size-full object-cover',
                tool.insetLogo && 'scale-125',
              )}
            />
          )}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 hidden -translate-x-1/2 rounded-md bg-black/70 px-2 py-0.5 text-xs whitespace-nowrap text-white backdrop-blur-md group-hover:block group-focus-visible:block"
        >
          {tool.dockName ?? tool.name}
        </span>
      </a>
    </motion.li>
  )
}

export function Dock({ groups }: { groups: { tools: ToolItem[] }[] }) {
  const [everyday, ...others] = groups
  const pointerX = useMotionValue(Infinity)
  const still = useReducedMotion() ?? false

  return (
    <nav aria-label="Jump to a tool" className="relative w-full lg:w-auto">
      <ul
        role="list"
        onPointerMove={(event) => {
          if (event.pointerType === 'mouse') pointerX.set(event.clientX)
        }}
        onPointerLeave={() => pointerX.set(Infinity)}
        className="grid grid-cols-6 items-end gap-2 rounded-[18px] border border-white/25 bg-white/25 p-2 shadow-[0_8px_30px_-6px_rgb(0_0_0/0.4)] backdrop-blur-xl sm:grid-cols-9 lg:flex lg:h-[48px] lg:gap-1 dark:border-white/15 dark:bg-black/25"
      >
        {everyday.tools.map((tool) => (
          <DockIcon
            key={tool.id}
            tool={tool}
            pointerX={pointerX}
            still={still}
          />
        ))}
        <li
          aria-hidden="true"
          className="mx-1 hidden w-px self-stretch bg-white/35 lg:block"
        />
        {others
          .flatMap((group) => group.tools)
          .map((tool) => (
            <DockIcon
              key={tool.id}
              tool={tool}
              pointerX={pointerX}
              still={still}
            />
          ))}
      </ul>
    </nav>
  )
}
