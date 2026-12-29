import { Polaroid } from '@/components/custom/polaroid'
import SocialIconsRow from '@/components/custom/social-icons-row'
import { Container } from '@/components/tailwind/container'
import boImage from '@/images/about/bo.jpg'
import golfImage from '@/images/about/golf.jpg'
import wakeboardingImage from '@/images/about/wakeboarding.jpg'
import weddingImage from '@/images/about/wedding.jpg'
import portraitImage from '@/images/portrait.jpg'
import { handwriting } from '@/lib/fonts'
import { profile, profileDescription } from '@/lib/profile'
import { cn } from '@/lib/utils'
import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About',
  description: profileDescription,
}

const snapshots = [
  {
    src: wakeboardingImage,
    alt: `${profile.givenName} wakeboarding on a lake`,
    tilt: '-4deg',
    position: 'sm:translate-y-2',
  },
  {
    src: boImage,
    alt: 'Bo, a black and tan mini Australian Shepherd with blue eyes, smiling on the grass',
    caption: 'Bo',
    tilt: '2.5deg',
    position: 'translate-y-3 sm:-translate-y-2',
  },
  {
    src: weddingImage,
    alt: `${profile.givenName} in a tuxedo and Maddie in her wedding dress, smiling at each other behind a table of flowers`,
    caption: 'Maddie',
    tilt: '-1.5deg',
    position: 'sm:translate-y-3',
  },
  {
    src: golfImage,
    alt: 'Three golfers on a green',
    tilt: '3.5deg',
    position: 'translate-y-3 sm:translate-y-0',
  },
]

export default function About() {
  return (
    <Container className="mt-4 sm:mt-14">
      <div className={cn('stagger', handwriting.variable)}>
        <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:gap-10">
          <div className="min-w-0 flex-1">
            <h1 className="text-foreground text-2xl font-medium tracking-tight text-pretty">
              I&apos;m {profile.givenName}. I build software and companies in{' '}
              {profile.location.city}.
            </h1>
            <div className="text-muted-foreground mt-6 space-y-5 text-base text-pretty">
              <p>
                I grew up here and love this city. I&apos;ve always looked up to
                entrepreneurs and builders, and I&apos;ve been making and
                selling things of my own since I was a kid.
              </p>
              <p>
                Today I&apos;m {profile.title} at{' '}
                <Link
                  className="hover:text-foreground underline underline-offset-2 transition-colors"
                  href={`${profile.company.url}?utm_source=bretts.dev`}
                  target="_blank"
                >
                  {profile.company.name}
                </Link>
                , where we build {profile.focus}. Before that I was a founding
                engineer at MeritFirst, Concentro, and Gladiate.
              </p>
            </div>
          </div>
          <Polaroid
            src={portraitImage}
            alt={`Portrait of ${profile.name}`}
            tilt="2deg"
            sizes="208px"
            preload
            className="w-44 shrink-0 sm:w-52"
          />
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-3 gap-y-5 sm:mt-16 sm:flex sm:gap-0 sm:-space-x-3 lg:-mx-16">
          {snapshots.map(({ position, ...snapshot }) => (
            <div
              key={snapshot.alt}
              className={cn('relative min-w-0 hover:z-10 sm:flex-1', position)}
            >
              <Polaroid {...snapshot} sizes="(min-width: 640px) 200px, 50vw" />
            </div>
          ))}
        </div>

        <div className="mt-16">
          <div className="text-muted-foreground space-y-5 text-base text-pretty">
            <p>
              Over the years I&apos;ve launched SaaS products, grown design
              systems, and guided lean teams at venture-backed startups from
              first sketch to public release. My favorite part is taking a
              complex idea and turning it into clear, useful software.
            </p>
            <p>
              I care deeply about the way design and engineering meet. A product
              shines when its logic feels effortless and its interface feels
              welcoming, and I want what I build to be friendly and valuable for
              the people who rely on it.
            </p>
            <p>
              When I&apos;m not working, I&apos;m usually checking out a new
              restaurant or bar, playing golf, or out on the water wakeboarding
              and wakesurfing.
            </p>
            <p>
              If you want to trade ideas or just say hi, I&apos;d love to hear
              from you.
            </p>
          </div>
          <div className="mt-6">
            <SocialIconsRow />
          </div>
        </div>
      </div>
    </Container>
  )
}
