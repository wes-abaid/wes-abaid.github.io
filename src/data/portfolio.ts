import type { DomainId } from '../config/layout';

export const profile = {
  about: "Hi, I'm Wes, a software developer with 10 years of experience. I specialize in combining traditional software engineering with AI-powered development to accelerate workflows, reduce development costs, and deliver high-quality solutions efficiently.",
  bio: null as string | null,
  avatar: '/portfolio-art.webp',
  email: null as string | null,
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
  },
];

export interface Experience {
  role: string;
  organization: string;
  period: string;
  description?: string;
}

export const experience: Experience[] = [];

export const playground = {
  title: 'Tile painter',
  description: 'Toggle tiles to sketch a small level layout.',
  initial: [false, true, false, false, false, true, true, true, false, false,
    false, true, false, false, true, false, false, false, true, true],
  columns: 5,
};
