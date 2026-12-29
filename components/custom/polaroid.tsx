'use client'

import { formatMonth } from '@/lib/formatDate'
import { cn } from '@/lib/utils'
import Image, { type StaticImageData } from 'next/image'
import { type CSSProperties, useState } from 'react'

export function Polaroid({
  src,
  alt,
  caption,
  dateTaken,
  tilt,
  sizes,
  preload,
  className,
}: {
  src: string | StaticImageData
  alt: string
  caption?: string | null
  dateTaken?: string | null
  tilt: string
  sizes: string
  preload?: boolean
  className?: string
}) {
  const [developed, setDeveloped] = useState(false)

  return (
    <figure
      className={cn('polaroid', className)}
      style={{ '--tilt': tilt } as CSSProperties}
    >
      <div className="polaroid-frame">
        <div className="polaroid-photo" data-developed={developed}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            preload={preload}
            className="object-cover"
            onLoad={() => setDeveloped(true)}
          />
        </div>
        <figcaption className="polaroid-caption">
          {caption && <p>{caption}</p>}
          {dateTaken && (
            <time className="polaroid-date" dateTime={dateTaken}>
              {formatMonth(dateTaken)}
            </time>
          )}
        </figcaption>
      </div>
    </figure>
  )
}
