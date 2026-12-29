export const pages = [
  {
    path: '/about',
    label: 'About',
    description: 'Background and approach to building products.',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    path: '/articles',
    label: 'Articles',
    description: 'Articles on software, product, and business.',
    changeFrequency: 'weekly',
    priority: 0.9,
  },
  {
    path: '/software',
    label: 'Software',
    description: 'Open-source and personal projects.',
    changeFrequency: 'monthly',
    priority: 0.7,
  },
  {
    path: '/photography',
    label: 'Photos',
    description:
      'Drone photos from Bora Bora, Iceland, the Bahamas, and elsewhere.',
    changeFrequency: 'monthly',
    priority: 0.7,
  },
  {
    path: '/uses',
    label: 'Uses',
    description:
      'The apps, frameworks, and infrastructure Brett uses, and why.',
    changeFrequency: 'monthly',
    priority: 0.6,
  },
] as const

export const unlistedPages = ['/thank-you']
