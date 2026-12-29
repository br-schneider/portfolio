import { Dock } from '@/components/custom/demos/dock'
import { Tool } from '@/components/custom/tool'
import { ToolsSection } from '@/components/custom/tools-section'
import { SimpleLayout } from '@/components/tailwind/simple-layout'
import { toolGroups } from '@/lib/tools'
import { type Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Uses',
  description: 'The tools I use to design, build, and ship software.',
}

export default function Uses() {
  return (
    <SimpleLayout
      title="Tools I reach for."
      intro="The tools I use to design, build, and ship software."
    >
      <div
        data-demo
        className="bg-tray ring-border/60 -mt-2 mb-14 rounded-2xl p-1 ring-1 sm:-mt-4 sm:mb-16 lg:-mx-16"
      >
        <div className="relative flex h-72 items-end justify-center overflow-hidden rounded-xl p-3 lg:h-80">
          <Image
            src="/drone/DJI_0011.JPG"
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 704px, (min-width: 640px) 576px, 100vw"
            className="object-cover"
          />
          <Dock groups={toolGroups} />
        </div>
      </div>
      <div className="flex flex-col gap-12">
        {toolGroups.map((group) => (
          <ToolsSection key={group.title} title={group.title}>
            {group.tools.map((tool) => (
              <Tool
                key={tool.id}
                id={tool.id}
                title={tool.name}
                href={tool.href}
                logo={tool.logo}
              >
                {tool.description}
              </Tool>
            ))}
          </ToolsSection>
        ))}
      </div>
    </SimpleLayout>
  )
}
