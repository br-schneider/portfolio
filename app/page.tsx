import Article from '@/components/custom/article'
import Resume from '@/components/custom/resume'
import SocialIconsRow from '@/components/custom/social-icons-row'
import { SoftwareList } from '@/components/custom/software-list'
import { Tray, trayActionClassName } from '@/components/custom/tray'
import { Container } from '@/components/tailwind/container'
import portraitImage from '@/images/portrait.jpg'
import { getAllArticles } from '@/lib/articles'
import { profile } from '@/lib/profile'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export const revalidate = 86400

export default async function Home() {
  const allArticles = await getAllArticles()
  const displayedArticles = allArticles.slice(0, 3)

  return (
    <Container className="mt-4 sm:mt-14">
      <div className="stagger">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <Image
            src={portraitImage}
            alt={`Portrait of ${profile.name}`}
            sizes="(min-width: 640px) 168px, 96px"
            preload
            className="bg-muted aspect-square w-24 shrink-0 rounded-2xl object-cover outline-1 -outline-offset-1 outline-black/10 sm:aspect-4/5 sm:w-42 dark:outline-white/10"
          />
          <div className="min-w-0">
            <h1 className="text-foreground text-2xl font-medium tracking-tight">
              {profile.title} at {profile.company.name}
            </h1>
            <p className="text-muted-foreground mt-3 text-base text-pretty">
              Hi, I&apos;m {profile.givenName}, an entrepreneur based in{' '}
              {profile.location.city}, {profile.location.region}. I&apos;m{' '}
              {profile.title} at{' '}
              <Link
                className="hover:text-foreground underline underline-offset-2 transition-colors"
                href={`${profile.company.url}?utm_source=bretts.dev`}
                target="_blank"
              >
                {profile.company.name}
              </Link>
              , building {profile.focus}.
            </p>
            <div className="mt-4">
              <SocialIconsRow />
            </div>
          </div>
        </div>

        <div className="mt-14">
          <Resume />
        </div>

        <div className="mt-6">
          <SoftwareList />
        </div>

        <div className="mt-6">
          <Tray
            title="Articles"
            action={
              <Link
                href="/articles"
                aria-label="View all articles"
                className={trayActionClassName}
              >
                View all
                <ArrowRight className="size-3 shrink-0" aria-hidden="true" />
              </Link>
            }
          >
            <div className="flex flex-col gap-1">
              {displayedArticles.map((article) => (
                <Article key={article.slug} article={article} />
              ))}
            </div>
          </Tray>
        </div>
      </div>
    </Container>
  )
}
