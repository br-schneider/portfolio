'use client'

import { formatDate, formatMonth } from '@/lib/formatDate'
import Image from 'next/image'
import { type CSSProperties, useState } from 'react'

export type PolaroidPhoto = {
  src: string
  dateTaken: string | null
  location: string | null
}

const tilts = ['-1.6deg', '1.1deg', '-0.5deg', '1.8deg', '-1.2deg', '0.6deg']

function getAltText({ dateTaken, location }: PolaroidPhoto) {
  return [
    location ? `Drone photo of ${location}` : 'Drone photo',
    dateTaken && formatDate(dateTaken),
  ]
    .filter(Boolean)
    .join(', ')
}

export function Polaroid({
  photo,
  index,
}: {
  photo: PolaroidPhoto
  index: number
}) {
  const [developed, setDeveloped] = useState(false)

  return (
    <figure
      className="polaroid"
      style={{ '--tilt': tilts[index % tilts.length] } as CSSProperties}
    >
      <div className="polaroid-frame">
        <div className="polaroid-photo" data-developed={developed}>
          <Image
            src={photo.src}
            alt={getAltText(photo)}
            fill
            sizes="(min-width: 640px) 340px, 120vw"
            className="object-cover"
            onLoad={() => setDeveloped(true)}
          />
        </div>
        <figcaption className="polaroid-caption">
          {photo.location && <p>{photo.location}</p>}
          {photo.dateTaken && (
            <time className="polaroid-date" dateTime={photo.dateTaken}>
              {formatMonth(photo.dateTaken)}
            </time>
          )}
        </figcaption>
      </div>
    </figure>
  )
}
