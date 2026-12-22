import type { CardId, DomainId } from '../config/layout';

export const profile = {
  about: "Hi, I'm Wes, a software developer with 10 years of experience. I specialize in combining traditional software engineering with AI-powered development to accelerate workflows, reduce development costs, and deliver high-quality solutions efficiently.",
  bio: null as string | null,
  avatar: '/portfolio-art.webp',
  email: 'waseeq.but@gmail.com' as string | null,
  resume: {
    url: '/documents/Resume_Senior_Game_Developer_Updated_26_10_2024.pdf',
    filename: 'Wes-Abaid-Resume.pdf',
  } as { url: string; filename?: string } | null,
  linkedin: 'https://www.linkedin.com/in/waseeq-butt/' as string | null,
  socials: [
    { label: 'GitHub', url: 'https://github.com/wes-abaid', icon: 'github' },
  ] as { label: string; url: string; icon?: 'github' }[],
};

interface Domain {
  title: string;
  description: string;
  topics: string[];
}

export const domains: Record<DomainId, Domain> = {
  game: {
    title: 'Game Development',
    description: 'Gameplay systems, interactive worlds, and playable prototypes.',
    topics: ['Gameplay', 'Prototyping'],
  },
  backend: {
    title: 'Backend Development',
    description: 'APIs, data models, and the services that applications rely on.',
    topics: ['APIs', 'Data systems'],
  },
  ai: {
    title: 'AI Engineering',
    description: 'Applied AI, from model integration to evaluating outputs.',
    topics: ['Model integration', 'Evaluation'],
  },
};

export interface Project {
  title: string;
  description: string;
  domain: DomainId;
  image?: { src: string; alt: string };
  tags?: string[];
  url?: string;
  placeholder?: boolean;
  relatedCard?: { id: CardId; label: string };
}

export const projects: Project[] = [
  {
    title: 'Game prototype',
    description: 'A playable dungeon prototype for testing level layout and traversal.',
    domain: 'game',
    image: {
      src: '/projects/game-prototype.webp',
      alt: 'Stone dungeon platforms and stairs around a glowing green objective',
    },
    placeholder: true,
    relatedCard: { id: 'playground', label: 'Try the tile painter' },
  },
  {
    title: 'Backend case study',
    description: 'A sample API case study covering service design and performance.',
    domain: 'backend',
    image: {
      src: '/projects/backend-case-study.webp',
      alt: 'Three server racks connected by blue network cables',
    },
    placeholder: true,
    relatedCard: { id: 'stack', label: 'Explore the tech stack' },
  },
  {
    title: 'Applied AI demo',
    description: 'A sample model-powered workflow with checks for output quality.',
    domain: 'ai',
    image: {
      src: '/projects/applied-ai-demo.webp',
      alt: 'Layers of violet glass nodes connected in a neural network',
    },
    placeholder: true,
    relatedCard: { id: 'benefits', label: 'What I bring to your team' },
  },
];

export const developmentBenefits = [
  { label: 'Efficiency', trend: 'up' },
  { label: 'Development speed', trend: 'up' },
  { label: 'Cost', trend: 'down' },
] as const;

export interface Experience {
  role: string;
  organization: string;
  period: string;
  description?: string;
}

export const experience: Experience[] = [
  { role: 'Software Engineer', organization: 'Sample Company A', period: '2024–Present' },
  { role: 'Software Engineer', organization: 'Sample Company B', period: '2022–2024' },
  { role: 'Software Engineer', organization: 'Sample Company C', period: '2020–2022' },
  { role: 'Software Engineer', organization: 'Sample Company D', period: '2018–2020' },
  { role: 'Software Engineer', organization: 'Sample Company E', period: '2016–2018' },
];

export const playground = {
  title: 'Tile painter',
  description: 'Toggle tiles to sketch a small level layout.',
  initial: [false, true, false, false, false, true, true, true, false, false,
    false, true, false, false, true, false, false, false, true, true],
  columns: 5,
};
