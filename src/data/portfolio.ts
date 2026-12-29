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
      projectId: 'project-attack-of-the-earthlings',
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
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  image: { src: string; alt: string; placeholder?: boolean };
  tags: [string, ...string[]];
  link: { url: string; label?: string } | { card: CardId; label: string };
  youtubeId?: string;
  technologies?: string[];
  platforms?: string[];
  placeholder?: boolean;
}

// Google Developers uses this video to demonstrate its embeddable YouTube player.
const sampleProjectVideoId = 'M7lc1UVf-VE';

export const projects: Project[] = [
  {
    id: 'project-attack-of-the-earthlings',
    title: 'Attack of the Earthlings',
    description: 'A turn-based tactical strategy game featuring grid-based combat, enemy AI, stealth mechanics, and strategic unit management.',
    detailedDescription: `Attack of the Earthlings is a cross-platform strategy game built using Unity and C#, featuring turn-based combat systems, AI-driven enemy behavior, tactical unit management, stealth mechanics, and grid-based navigation.

The project involves gameplay systems, platform-specific integration, performance optimization, and cross-platform deployment for desktop and mobile devices.`,
    image: {
      src: '/projects/game-prototype.webp',
      alt: 'Stone dungeon platforms and stairs around a glowing green objective',
      placeholder: true,
    },
    tags: ['Android', 'PC'],
    link: {
      url: 'https://store.steampowered.com/app/621930/Attack_of_the_Earthlings/',
      label: 'View on Steam',
    },
    technologies: ['Unity', 'C#', 'Visual Studio', 'Xcode'],
    platforms: ['Steam', 'Android', 'iOS'],
  },
  {
    id: 'project-gamerize',
    title: 'Gamerize English Learning App',
    description: 'A gamified English learning app featuring educational mini-games, RPG progression, character customization, and real-time multiplayer classrooms.',
    detailedDescription: `Gamerize is a gamified English learning platform actively used in Japanese schools. The application features educational mini-games, interactive maps, character progression, avatar and pet upgrades, and monster combat systems.

It integrates real-time multiplayer networking using Photon Fusion, enabling students to participate in collaborative monster battles hosted by teachers through a WebGL application.

My responsibilities include end-to-end Unity development, Python/Django backend development, multiplayer integration, cross-platform deployment, and game asset creation using generative AI.`,
    image: {
      src: '/projects/game-prototype.webp',
      alt: 'Stone dungeon platforms and stairs around a glowing green objective',
      placeholder: true,
    },
    tags: ['Android', 'iOS'],
    link: {
      url: 'https://play.google.com/store/apps/details?id=app.gamerize.gamerize&hl=en',
      label: 'View on Google Play',
    },
    technologies: ['Unity', 'C#', 'Python', 'Django', 'Photon Fusion', 'Visual Studio', 'Xcode', 'Speechace API'],
    platforms: ['Android', 'iOS', 'WebGL'],
  },
  {
    id: 'project-freedom-strike',
    title: 'Freedom Strike - FPS Action Mobile Game',
    description: 'A story-driven FPS featuring custom combat mechanics, enemy and companion AI, weapon customization, and cinematic storytelling.',
    detailedDescription: `Freedom Strike is a story-driven FPS action game centered around survival, tactical combat, and rescue missions following a military invasion.

The game features comprehensive first-person shooting mechanics, mobile controls, customizable weapon systems, and custom-built enemy and allied AI. It also incorporates narrative-driven cinematic sequences and high-quality 3D environments optimized for mobile performance.

My responsibilities included gameplay programming, combat mechanics development, AI programming, cinematic direction, cutscene development using Unity Timeline and Cinemachine, and mobile performance optimization.`,
    image: {
      src: '/portfolio-art.webp',
      alt: 'Abstract black and olive blocks with wireframe outlines',
      placeholder: true,
    },
    tags: ['Android', 'iOS'],
    link: {
      url: 'https://apps.apple.com/us/app/freedom-strike-offline-games/id1670565823',
      label: 'View on the App Store',
    },
    technologies: ['Unity', 'C#', 'Unity Timeline', 'Cinemachine', 'Visual Studio', 'Xcode'],
    platforms: ['Android', 'iOS'],
  },
  {
    id: 'project-backend-case-study',
    title: 'Backend case study',
    description: 'A sample API case study covering service design and performance.',
    detailedDescription: 'This sample outlines how to design an API around a narrow set of operations. It covers defining request and response contracts, handling invalid input consistently, and using repeatable load tests to compare latency before and after a change.',
    image: {
      src: '/projects/backend-case-study.webp',
      alt: 'Three server racks connected by blue network cables',
    },
    tags: ['Backend', 'API design', 'Performance'],
    link: { card: 'stack', label: 'Explore the tech stack' },
    youtubeId: sampleProjectVideoId,
    placeholder: true,
  },
  {
    id: 'project-applied-ai-demo',
    title: 'Applied AI demo',
    description: 'A sample model-powered workflow with checks for output quality.',
    detailedDescription: 'This sample describes a workflow that sends a structured task to a model and validates the result before returning it. It illustrates how representative evaluation cases and clear failure handling can catch malformed or incomplete outputs.',
    image: {
      src: '/projects/applied-ai-demo.webp',
      alt: 'Layers of violet glass nodes connected in a neural network',
    },
    tags: ['Applied AI', 'Model integration', 'Evaluation'],
    link: { card: 'benefits', label: 'What I bring to your team' },
    youtubeId: sampleProjectVideoId,
    placeholder: true,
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
