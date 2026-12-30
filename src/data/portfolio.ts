import type { DomainId } from '../config/layout';
import type { SpecialtyTechnologyId } from './technologies';

export interface Specialty {
  id: string;
  role: string;
  title: string;
  description: string;
  domain: DomainId;
  technologies: SpecialtyTechnologyId[];
  detailedDescription?: string;
}

export const profile = {
  specialties: [
    {
      id: 'specialty-web',
      role: 'Full Stack Web Developer',
      title: 'Full Stack Web Development',
      description: 'Responsive interfaces, APIs, and backend services.',
      detailedDescription: 'I have extensive experience developing backend systems for web applications, business management platforms, and multiplayer games. My technical expertise includes **Python**, **Django**, **FastAPI**, **Photon Fusion**, and **Nakama**. I specialize in backend architecture, API development, server-side logic, and real-time multiplayer systems. By combining deep engineering expertise with AI-assisted development, I can tackle complex architectural, integration, and performance challenges. This enables me to deliver robust, scalable, and production-ready solutions faster and at reduced development costs.',
      domain: 'backend',
      technologies: ['typescript', 'javascript', 'react', 'astro', 'tailwind', 'python', 'fastapi', 'djangoApi'],
    },
    {
      id: 'specialty-game',
      role: 'Full Stack Game Developer',
      title: 'Full Stack Game Development',
      description: 'Gameplay systems, tools, and playable prototypes.',
      detailedDescription: 'With a decade of professional game development experience, I specialize in creating high-quality, performance-optimized 2D and 3D games across diverse genres, including RPG, FPS, strategy, educational, sports, horror, and third-person shooters. My expertise spans **PC**, **Steam**, **Android**, **iOS**, **WebGL**, **VR**, and **AR**, with proficiency in **Unity**, **Unreal Engine**, **Three.js**, **Phaser.js**, **PlayCanvas**, **libGDX**, and **Cocos2d**. I excel in gameplay programming, game architecture, AI systems, multiplayer integration, and technical leadership. By leveraging AI-powered development workflows and vast experience, I can now deliver high-quality games faster, with significantly reduced development costs.',
      domain: 'game',
      technologies: ['unity', 'csharp', 'python', 'fastapi', 'djangoApi', 'phaser', 'three', 'unreal', 'libgdx', 'claude', 'codex'],
    },
    {
      id: 'specialty-ai',
      role: 'AI Engineer',
      title: 'AI Engineering and Integration',
      description: 'Model integration, evaluation, and AI-powered workflows.',
      detailedDescription: 'I specialize in Applied AI Engineering, developing AI agents, LLM-powered applications, and intelligent automation systems. My technical stack includes **Python**, **Claude API**, **Agent SDKs**, **LangChain**, **LangGraph**, **Hugging Face**, and **OpenRouter** (for prototyping). My expertise covers agentic workflows, **MCP** tool integration and development, tool calling, vector databases, **RAG**, and prompt engineering, backed by extensive software engineering experience to deliver scalable, production-ready AI solutions.',
      domain: 'ai',
      technologies: ['python', 'fastapi', 'claude', 'codex', 'qwen'],
    },
  ] satisfies Specialty[],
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
