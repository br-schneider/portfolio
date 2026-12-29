'use client'

import { Polaroid, type PolaroidPhoto } from '@/components/custom/polaroid'
import { cn } from '@/lib/utils'
import { motion, useScroll, useTransform } from 'framer-motion'

export const ParallaxScroll = ({
  photos,
  className,
}: {
  photos: PolaroidPhoto[]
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
              <Polaroid photo={photo} index={offset + index} />
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  )
}
