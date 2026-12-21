import type { DomainId } from '../config/layout';

export const profile = {
  introduction: 'A developer portfolio spanning games, backend systems, and applied AI.',
  about: 'I am building this space to share playable experiments, technical write-ups, and notes on how each project was made.',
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
  tags?: string[];
  url?: string;
  placeholder?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Game prototype',
    description: 'Placeholder for a playable project and its development notes.',
    domain: 'game',
    placeholder: true,
  },
  {
    title: 'Backend case study',
    description: 'Placeholder for a service, its architecture, and technical decisions.',
    domain: 'backend',
    placeholder: true,
  },
  {
    title: 'Applied AI demo',
    description: 'Placeholder for a model-powered feature and its evaluation.',
    domain: 'ai',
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
