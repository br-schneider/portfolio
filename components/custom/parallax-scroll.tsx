'use client'

import { Polaroid } from '@/components/custom/polaroid'
import { formatDate } from '@/lib/formatDate'
import { cn } from '@/lib/utils'
import { motion, useScroll, useTransform } from 'framer-motion'

type ScrollPhoto = {
  src: string
  dateTaken: string | null
  location: string | null
}

const tilts = ['-1.6deg', '1.1deg', '-0.5deg', '1.8deg', '-1.2deg', '0.6deg']

function getAltText({ dateTaken, location }: ScrollPhoto) {
  return [
    location ? `Photo of ${location}` : 'Photo',
    dateTaken && formatDate(dateTaken),
  ]
    .filter(Boolean)
    .join(', ')
}

export const ParallaxScroll = ({
  photos,
  className,
}: {
  photos: ScrollPhoto[]
  className?: string
}) => {
  const { scrollYProgress } = useScroll()
  const translateFirst = useTransform(scrollYProgress, [0, 1], [0, -200])
  const translateSecond = useTransform(scrollYProgress, [0, 1], [0, 200])
  const half = Math.ceil(photos.length / 2)

  return (
    <div
      className={cn(
        'grid w-full grid-cols-1 items-start gap-8 max-sm:pb-[200px] sm:grid-cols-2',
        className,
      )}
    >
      {[
        { offset: 0, column: photos.slice(0, half), y: translateFirst },
        { offset: half, column: photos.slice(half), y: translateSecond },
      ].map(({ offset, column, y }) => (
        <div key={offset} className="grid gap-8 max-sm:last:-mt-[200px]">
          {column.map((photo, index) => (
            <motion.div key={photo.src} style={{ y }}>
              <Polaroid
                src={photo.src}
                alt={getAltText(photo)}
                caption={photo.location}
                dateTaken={photo.dateTaken}
                tilt={tilts[(offset + index) % tilts.length]}
                sizes="(min-width: 640px) 340px, 120vw"
              />
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  )
}
