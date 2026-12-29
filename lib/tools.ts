export type ToolItem = {
  id: string
  name: string
  dockName?: string
  href: string
  logo: string
  insetLogo?: boolean
  icon?: { background: string; color: string }
  description: string
}

export const toolGroups: { title: string; tools: ToolItem[] }[] = [
  {
    title: 'Every day',
    tools: [
      {
        id: 'rex-by-superlogical',
        name: 'Rex by Superlogical',
        dockName: 'Rex',
        href: 'https://www.superlogical.com/?utm_source=bretts.dev',
        logo: '/logos/rex-app.png',
        description:
          'My workspace for terminals and coding agents, with persistent sessions I can pick up across devices.',
      },
      {
        id: 'amp',
        name: 'Amp',
        href: 'https://ampcode.com/?utm_source=bretts.dev',
        logo: '/logos/amp.png',
        description:
          'A coding agent I can leave running and check on from any device.',
      },
      {
        id: 'tinycast',
        name: 'Tinycast',
        href: 'https://tinycast.dev/?utm_source=bretts.dev',
        logo: '/logos/tinycast.png',
        description:
          'The launcher I use for everything on my Mac. Fast, native, and open source.',
      },
      {
        id: 'hex',
        name: 'Hex',
        href: 'https://github.com/anomalyco/hex',
        logo: '/logos/hex.png',
        description:
          "I hold a key and talk, and the text shows up wherever I'm typing. It all runs on my Mac.",
      },
      {
        id: 'mac-mini',
        name: 'Mac mini',
        href: 'https://www.apple.com/mac-mini/',
        logo: '/logos/mac-mini.svg',
        icon: { background: '#e9e9eb', color: '#3a3a3c' },
        description:
          'It never sleeps. My coding agents and background jobs run on it around the clock.',
      },
      {
        id: 'flighty',
        name: 'Flighty',
        href: 'https://flighty.com/?utm_source=bretts.dev',
        logo: '/logos/flighty.png',
        description:
          'Lets me know my flight is delayed before the airline does.',
      },
    ],
  },
  {
    title: 'Building',
    tools: [
      {
        id: 'next-js',
        name: 'Next.js',
        href: 'https://nextjs.org/?utm_source=bretts.dev',
        logo: '/logos/nextjs.svg',
        icon: { background: '#ffffff', color: '#000000' },
        description:
          'So powerful. SPAs, server rendering, basically anything I need, all in one framework.',
      },
      {
        id: 'zero-sync',
        name: 'Zero Sync',
        href: 'https://zero.rocicorp.dev/?utm_source=bretts.dev',
        logo: '/logos/zero.svg',
        icon: { background: '#1e1e1e', color: '#ffffff' },
        description:
          "I'm obsessed with sync engines. The UI feels snappy and a little magical, and nobody has to refresh.",
      },
      {
        id: 'eve',
        name: 'eve',
        href: 'https://eve.dev/?utm_source=bretts.dev',
        logo: '/logos/eve.svg',
        icon: { background: '#000000', color: '#ffffff' },
        description:
          "Vercel's framework for AI agents that can run for a long time and pick up where they left off.",
      },
      {
        id: 'blood',
        name: 'Blood',
        href: 'https://blood-lang.org/?utm_source=bretts.dev',
        logo: '/logos/blood.svg',
        icon: { background: '#0e0e0e', color: '#dc1f3a' },
        description:
          'I kept hearing about it, so I tried it on Farside. The lost packet repair is written in it.',
      },
    ],
  },
  {
    title: 'Infra',
    tools: [
      {
        id: 'planetscale',
        name: 'PlanetScale',
        href: 'https://planetscale.com/?utm_source=bretts.dev',
        logo: '/logos/planetscale.svg',
        icon: { background: '#ffffff', color: '#111111' },
        description:
          'A generational company, and a database that lets me spend more time on the product.',
      },
      {
        id: 'unkey',
        name: 'Unkey',
        href: 'https://unkey.com/?utm_source=bretts.dev',
        logo: '/logos/unkey.svg',
        icon: { background: '#0a0a0b', color: '#ffffff' },
        description: 'My go-to for API keys, rate limits, and usage tracking.',
      },
      {
        id: 'interfere',
        name: 'Interfere',
        href: 'https://interfere.com/?utm_source=bretts.dev',
        logo: '/logos/interfere.png',
        description:
          'Finds bugs in production and works out what caused them, before customers report them.',
      },
      {
        id: 'dub',
        name: 'Dub',
        href: 'https://dub.co?utm_source=bretts.dev',
        logo: '/logos/dub.png',
        description:
          'Short links and a clear view of what people click. Another company I think is generational.',
      },
    ],
  },
  {
    title: 'Design',
    tools: [
      {
        id: 'paper',
        name: 'Paper',
        href: 'https://paper.design/?utm_source=bretts.dev',
        logo: '/logos/paper.png',
        insetLogo: true,
        description:
          'A design canvas built on HTML and CSS, with agents connected directly to the work.',
      },
    ],
  },
  {
    title: 'Made by me',
    tools: [
      {
        id: 'farside',
        name: 'Farside',
        href: 'https://github.com/br-schneider/farside',
        logo: '/logos/farside.png',
        description:
          "How I get into my Mac mini. I built it because Apple's Screen Sharing falls apart when Wi-Fi drops packets.",
      },
      {
        id: 'selfping',
        name: 'SelfPing',
        href: 'https://try.selfping.com/GWujuwd',
        logo: '/logos/selfping.png',
        description:
          'Texts me when an agent finishes a job, so I can walk away from my desk.',
      },
    ],
  },
]
