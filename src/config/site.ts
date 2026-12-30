export const site = {
  name: 'Wes Abaid',
  initials: 'WA',
  title: "Wes's Portfolio | AI Powered Software Developer",
  url: 'https://wes-abaid.github.io',
  description: 'The developer portfolio of Wes Abaid, covering game development, backend development, and AI engineering.',
  locale: 'en',
  ogLocale: 'en_US',
  socialImage: '/portfolio-art.webp',
  showOverviewResume: false,
  navigation: [
    { label: 'Overview', target: 'overview' },
    { label: 'Work', target: 'projects' },
    { label: 'About', target: 'about' },
    { label: 'Contact', action: 'openContact' },
  ],
} as const;
