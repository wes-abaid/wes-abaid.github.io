import type { DomainId } from '../config/layout';
import type { SpecialtyTechnologyId } from './technologies';
import experienceData from './experience.json';
import specialtyDescriptions from './specialty-descriptions.json';

export interface Specialty {
  id: keyof typeof specialtyDescriptions;
  role: string;
  title: string;
  description: string;
  domain: DomainId;
  technologies: SpecialtyTechnologyId[];
  detailedDescription?: string;
}

const specialtyCards = [
  {
    id: 'specialty-web',
    role: 'Full Stack Web Developer',
    title: 'Full Stack Web Development',
    domain: 'backend',
    technologies: ['typescript', 'javascript', 'react', 'astro', 'tailwind', 'python', 'fastapi', 'djangoApi'],
  },
  {
    id: 'specialty-game',
    role: 'Full Stack Game Developer',
    title: 'Full Stack Game Development',
    domain: 'game',
    technologies: ['unity', 'csharp', 'python', 'fastapi', 'djangoApi', 'phaser', 'three', 'unreal', 'libgdx', 'claude', 'codex'],
  },
  {
    id: 'specialty-ai',
    role: 'AI Engineer',
    title: 'AI Engineering and Integration',
    domain: 'ai',
    technologies: ['python', 'fastapi', 'claude', 'codex', 'qwen'],
  },
] satisfies Omit<Specialty, 'description' | 'detailedDescription'>[];

export const profile = {
  specialties: specialtyCards.map((specialty): Specialty => ({
    ...specialtyDescriptions[specialty.id],
    ...specialty,
  })),
  about: 'With 10 years of experience in software industry, I specialize in combining traditional software engineering with AI-powered development to accelerate workflows, reduce development costs, and deliver high-quality solutions efficiently.',
  bio: null as string | null,
  avatar: '/wes-abaid-portrait.webp',
  email: 'waseeq.but@gmail.com' as string | null,
  whatsappNumber: '+923338494199' as string | null,
  discordUsername: 'wes.abaid' as string | null,
  discordUrl: 'https://discord.com/users/1587842598201204806' as string | null,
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
export const hasContactOptions = Boolean(gmailComposeUrl || whatsappChatUrl || profile.discordUrl || profile.discordUsername);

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

export const experience: Experience[] = experienceData;

export const playground = {
  title: 'Tile painter',
  description: 'Toggle tiles to sketch a small level layout.',
  initial: [false, true, false, false, false, true, true, true, false, false,
    false, true, false, false, true, false, false, false, true, true],
  columns: 5,
};
