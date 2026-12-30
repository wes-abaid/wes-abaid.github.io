import type { CardId, DomainId } from '../config/layout';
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
    id: 'project-genopets',
    title: 'Genopets: Move To Earn NFT based Game',
    description: 'A Web3 move-to-earn game featuring procedurally generated digital pets, real-world activity-based progression, pet customization, and interactive mini-games.',
    detailedDescription: `Genopets is a Web3 game that converts real-world physical activity into in-game energy, enabling players to nurture, customize, upgrade, and evolve their digital pets.

My contributions included developing the WebGL-based Pet Studio for interactive 3D pet customization and visualization, implementing mini-game mechanics, and creating custom visual effects using Unity Shader Graph.

I also contributed to build automation and CI/CD pipeline implementation to streamline development and deployment workflows.`,
    image: {
      src: '/portfolio-art.webp',
      alt: 'Abstract black and olive blocks with wireframe outlines',
      placeholder: true,
    },
    tags: ['Android', 'iOS', 'WebGL'],
    link: {
      url: 'https://apps.apple.com/us/app/genopets-move-play-create/id1603131221',
      label: 'View on the App Store',
    },
    technologies: ['Unity', 'C#', 'WebGL', 'Shader Graph'],
    platforms: ['Android', 'iOS', 'WebGL'],
  },
  {
    id: 'project-evocreo',
    title: 'EvoCreo – Pocket Monster Game',
    description: 'An open-world monster-catching RPG featuring creature evolution, turn-based combat, character progression, and online multiplayer battles.',
    detailedDescription: `EvoCreo is an open-world RPG featuring retro pixel-art environments, monster collection, creature evolution, customizable combat abilities, and multiplayer battles.

My contributions included working with the existing libGDX game codebase, resolving gameplay bugs, improving gameplay stability, and extending online multiplayer functionality using the Nakama game server.`,
    image: {
      src: '/projects/game-prototype.webp',
      alt: 'Stone dungeon platforms and stairs around a glowing green objective',
      placeholder: true,
    },
    tags: ['Android', 'iOS'],
    link: {
      url: 'https://play.google.com/store/apps/details?id=ilmfinity.evocreo.main.android',
      label: 'View on Google Play',
    },
    technologies: ['libGDX', 'Java', 'Nakama', 'Android Studio'],
    platforms: ['Android', 'iOS', 'WebGL'],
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
