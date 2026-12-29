export const profile = {
  name: 'Brett Schneider',
  givenName: 'Brett',
  siteUrl: 'https://bretts.dev',
  email: 'brett.c.schneider@gmail.com',
  title: 'CTO',
  fullTitle: 'Chief Technology Officer',
  company: {
    name: 'Analyst House',
    url: 'https://www.analysthouse.io/',
  },
  location: { city: 'Austin', region: 'Texas', country: 'US' },
  focus:
    'finance software and AI tools for accounting teams and the businesses they support',
  socials: {
    github: 'https://github.com/br-schneider',
    linkedin: 'https://linkedin.com/in/brettcschneider/',
    x: 'https://x.com/brettcschneids',
  },
}

export const profileDescription = `${profile.name} is ${profile.title} at ${profile.company.name} in ${profile.location.city}, ${profile.location.region}, building ${profile.focus}.`

export const career = [
  {
    company: profile.company.name,
    url: profile.company.url,
    logo: '/logos/analyst-house.svg',
    title: profile.title,
    start: '2026',
    end: 'Present',
    location: 'Austin, TX',
    highlights: [
      'Lead all software engineering as the first technical hire.',
      "Built Annie, an AI accounting analyst that answers questions in Slack, pulls numbers from a client's books and apps, and posts updates to QuickBooks and Xero once the team approves.",
      'Built the platform the firm runs on, including client dashboards, the month-end close, and practice management, giving the team back more than 30 hours a week.',
    ],
  },
  {
    company: 'MeritFirst',
    url: 'https://www.meritfirst.us/',
    logo: '/logos/meritfirst.svg',
    title: 'Founding Engineer',
    start: '2025',
    end: '2026',
    location: 'Austin, TX',
    highlights: [
      'Helped a hiring platform backed by 8VC and Slow Ventures win its first customers and an investment from Vercel CEO Guillermo Rauch.',
      'Started the codebase and built most of its foundation, from the test builder to the candidate experience.',
      'Created AI phone interviews, where candidates talk live with an AI persona and are scored on a rubric.',
      "Built the pipeline that records, transcribes, and scores candidates' video and audio answers.",
    ],
  },
  {
    company: 'Concentro',
    url: 'https://www.concentro.io/',
    logo: '/logos/concentro.svg',
    title: 'Founding Engineer',
    start: '2024',
    end: '2025',
    location: 'New York, NY',
    highlights: [
      'Built and launched a tax-credit trading platform on Next.js, Postgres, and AWS Lambda, enabling the company to close multimillion-dollar transactions.',
      'Created an automated underwriting pipeline that ingests more than thirty document types, runs extraction logic, and returns a diligence package in a fraction of the previous review time.',
      'Formalized engineering hiring, rolled out continuous integration, codified code-review guidelines, and onboarded the first cohort of engineers.',
      'Helped founders secure a three million dollar seed round by refining the pitch narrative and giving real-time product walkthroughs that demonstrated market fit.',
    ],
  },
  {
    company: 'Gladiate',
    url: 'https://www.gladiatelaw.com/',
    logo: '/logos/gladiate.svg',
    title: 'Founding Engineer',
    start: '2022',
    end: '2024',
    location: 'Austin, TX',
    highlights: [
      'Built the first version of an operating system for personal injury law firms, taking it from whiteboard sketches to a production launch with paying users.',
      'Led development of key features that drove early user acquisition and directly influenced product-market traction.',
      'Interviewed and onboarded new engineers, expanding the team and establishing a culture of code quality and fast feedback.',
    ],
  },
  {
    company: 'Kearney',
    url: 'https://www.kearney.com/',
    logo: '/logos/kearney.svg',
    title: 'Software Engineer',
    start: '2021',
    end: '2022',
    location: 'Austin, TX',
    highlights: [
      'Delivered analytics dashboards in Vue.js and Nuxt that turned raw client data into actionable insights.',
      'Enhanced React and Next.js applications with new functionality that improved usability and lifted customer satisfaction scores.',
      'Took ownership of projects end-to-end, from requirements gathering through production rollout and monitoring.',
    ],
  },
  {
    company: 'Dogsilly',
    url: 'https://dogsilly.shop/',
    logo: '/logos/dogsilly.svg',
    title: 'Software Engineer',
    start: '2020',
    end: '2021',
    location: 'Los Angeles, CA',
    highlights: [
      'Re-platformed a legacy ecommerce site to a React and TypeScript stack backed by a serverless API, unlocking faster page loads and simpler maintenance.',
      'Built a custom order-fulfillment workflow and integrated key third-party services, streamlining operations and reducing manual steps for the team.',
    ],
  },
]

export const summary =
  'Entrepreneurial software engineer with years of experience shipping production systems and leading lean teams at venture-backed startups. Proven ability to turn ambiguous concepts into scalable products, raise capital through compelling demos, and hire and mentor engineers. Passionate about developer experience and product design.'

export const education = {
  school: 'University of Colorado Boulder',
  degree: 'Computer Science',
  year: '2021',
}

export const personalProjects: {
  name: string
  tagline: string
  description: string
  href: string
  label: string
  released?: string
}[] = [
  {
    name: 'Farside',
    tagline: 'Mac screen sharing that holds up on bad Wi-Fi',
    released: '2026-12-29',
    description:
      "I use Apple's Screen Sharing app every day to get into my Mac mini, and it falls apart when Wi-Fi drops packets. So I built my own, partly in Blood. At 2% packet loss it runs at about 119 frames per second, compared to about 23 for Apple's app. It is an early version, but it is free and open source.",
    href: 'https://github.com/br-schneider/farside',
    label: 'view on GitHub',
  },
  {
    name: 'nextjs-nav-guard',
    tagline: 'Keeps people from leaving with unsaved changes',
    description:
      'The original next-navigation-guard package was abandoned and broke on newer versions of Next.js. I forked it, fixed the runtime crashes, removed the deprecated Pages Router support, and have been maintaining it since. It gives you a simple hook to prevent users from navigating away from unsaved changes.',
    href: 'https://nextjs-nav-guard.vercel.app/',
    label: 'view project',
  },
  {
    name: 'SelfPing',
    tagline: 'A simple API for texting yourself',
    description:
      'For a variety of reasons, I needed to be able to text myself via api. I found it annoyingly difficult to find a quick and easy solution. Here is a simple app that allows you to text yourself via api. It is cost effective and easy to use.',
    href: 'https://try.selfping.com/GWujuwd',
    label: 'selfping.com',
  },
]

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${profile.siteUrl}/#person`,
  name: profile.name,
  url: profile.siteUrl,
  jobTitle: profile.fullTitle,
  description: profileDescription,
  worksFor: {
    '@type': 'Organization',
    name: profile.company.name,
    url: profile.company.url,
  },
  homeLocation: {
    '@type': 'Place',
    name: `${profile.location.city}, ${profile.location.region}`,
  },
  sameAs: Object.values(profile.socials),
}
