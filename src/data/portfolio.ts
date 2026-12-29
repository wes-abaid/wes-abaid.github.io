import type { CardId, DomainId } from '../config/layout';

interface Specialty {
  id: string;
  role: string;
  title: string;
  description: string;
  domain: DomainId;
  projectId: string;
}

export const profile = {
  specialties: [
    {
      id: 'specialty-web',
      role: 'Full Stack Web Developer',
      title: 'Full Stack Web Development',
      description: 'Responsive interfaces, APIs, and backend services.',
      domain: 'backend',
      projectId: 'project-backend-case-study',
    },
    {
      id: 'specialty-game',
      role: 'Full Stack Game Developer',
      title: 'Full Stack Game Development',
      description: 'Gameplay systems, tools, and playable prototypes.',
      domain: 'game',
      projectId: 'project-game-prototype',
    },
    {
      id: 'specialty-ai',
      role: 'AI Engineer',
      title: 'AI Engineering and Integration',
      description: 'Model integration, evaluation, and AI-powered workflows.',
      domain: 'ai',
      projectId: 'project-applied-ai-demo',
    },
  ] satisfies Specialty[],
  about: 'With 10 years of experience in software industry, I specialize in combining traditional software engineering with AI-powered development to accelerate workflows, reduce development costs, and deliver high-quality solutions efficiently.',
  bio: null as string | null,
  avatar: '/wes-abaid-portrait.webp',
  email: 'waseeq.but@gmail.com' as string | null,
  whatsappNumber: '+923338494199' as string | null,
  discordUrl: null as string | null,
  resume: {
    url: '/documents/Resume_Senior_Game_Developer_Updated_26_10_2024.pdf',
    filename: 'Wes-Abaid-Resume.pdf',
  } as { url: string; filename?: string } | null,
  linkedin: 'https://www.linkedin.com/in/waseeq-butt/' as string | null,
  socials: [
    { label: 'GitHub', url: 'https://github.com/wes-abaid', icon: 'github' },
  ] as { label: string; url: string; icon?: 'github' }[],
};

export const gmailComposeUrl = profile.email
  ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`
  : null;

const whatsappNumber = profile.whatsappNumber?.replace(/\D/g, '');
export const whatsappChatUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : null;
export const hasContactOptions = Boolean(gmailComposeUrl || whatsappChatUrl || profile.discordUrl);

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
  id?: string;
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
    id: 'project-game-prototype',
    title: 'Game prototype',
    description: 'A playable dungeon prototype for testing level layout and traversal.',
    domain: 'game',
    image: {
      src: '/projects/game-prototype.webp',
      alt: 'Stone dungeon platforms and stairs around a glowing green objective',
    },
    placeholder: true,
    relatedCard: { id: 'specialties', label: 'Explore specialities' },
  },
  {
    id: 'project-backend-case-study',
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
    id: 'project-applied-ai-demo',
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
  {
    role: 'Lead Software Engineer – Agentic AI, Games & Backend',
    organization: 'Tintash',
    period: '08/2022 - Present',
  },
  {
    role: 'Senior Software Engineer - Games',
    organization: 'FRAG Games',
    period: '01/2022 - 07/2022',
  },
  {
    role: 'Senior Software Developer - Games & Apps',
    organization: 'Aurelian Origins',
    period: '07/2019 - 12/2021',
  },
  {
    role: 'Unity Game Programmer',
    organization: 'Fun1st Inc.',
    period: '01/2019 - 06/2019',
  },
  {
    role: 'Unity Game Developer',
    organization: 'Cipher Coders',
    period: '10/2017 - 09/2018',
  },
];

export const playground = {
  title: 'Tile painter',
  description: 'Toggle tiles to sketch a small level layout.',
  initial: [false, true, false, false, false, true, true, true, false, false,
    false, true, false, false, true, false, false, false, true, true],
  columns: 5,
};
