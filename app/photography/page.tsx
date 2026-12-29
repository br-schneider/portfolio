import { ParallaxScroll } from '@/components/custom/parallax-scroll'
import { SimpleLayout } from '@/components/tailwind/simple-layout'
import { getAllPhotos } from '@/lib/photos'
import { Metadata } from 'next'
import { Reenie_Beanie } from 'next/font/google'

const handwriting = Reenie_Beanie({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-handwriting',
})

export const metadata: Metadata = {
  title: 'Photography',
  description: 'Here’s my camera roll.',
}

export default async function PhotographyPage() {
  const photos = await getAllPhotos()

  const polaroids = photos.map(({ filename, dateTaken, location }) => ({
    src: `https://bretts.dev/drone/${filename}`,
    dateTaken,
    location,
  }))

  return (
    <SimpleLayout
      title="Here's my camera roll."
      intro="Most of these are from my DJI Mavic Pro. "
    >
      <div className={`${handwriting.variable} -mt-5`}>
        <ParallaxScroll photos={polaroids} />
      </div>
    </SimpleLayout>
  )
}
