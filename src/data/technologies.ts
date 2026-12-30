import {
  siAstro,
  siClaude,
  siCss,
  siDjango,
  siFastapi,
  siFlutter,
  siJavascript,
  siPlaycanvas,
  siPython,
  siQwen,
  siReact,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siUnity,
  siUnrealengine,
} from 'simple-icons';

export type Technology = { name: string } & (
  | { icon: { path: string }; color: string }
  | { src: string; darkSrc?: string }
);

const stackTechnologies = {
  python: { name: 'Python', icon: siPython, color: 'var(--logo-python)' },
  csharp: { name: 'C#', src: '/technologies/csharp.svg' },
  javascript: { name: 'JavaScript', icon: siJavascript, color: 'var(--logo-javascript)' },
  react: { name: 'React', icon: siReact, color: 'var(--logo-react)' },
  fastapi: { name: 'FastAPI', icon: siFastapi, color: 'var(--logo-fastapi)' },
  unity: { name: 'Unity3D', icon: siUnity, color: 'var(--text)' },
  three: { name: 'Three.js', icon: siThreedotjs, color: 'var(--text)' },
  phaser: { name: 'Phaser.js', src: '/technologies/phaser.webp' },
  unreal: { name: 'Unreal Engine', icon: siUnrealengine, color: 'var(--text)' },
  playcanvas: { name: 'PlayCanvas', icon: siPlaycanvas, color: 'var(--logo-playcanvas)' },
  libgdx: { name: 'libGDX', src: '/technologies/libgdx.svg', darkSrc: '/technologies/libgdx-dark.svg' },
  reactNative: { name: 'React Native', icon: siReact, color: 'var(--logo-react)' },
  flutter: { name: 'Flutter', icon: siFlutter, color: 'var(--logo-flutter)' },
  claude: { name: 'Claude', icon: siClaude, color: 'var(--logo-claude)' },
  codex: { name: 'ChatGPT Codex', src: '/technologies/codex.webp' },
  qwen: { name: 'Qwen', icon: siQwen, color: 'var(--logo-qwen)' },
  astro: { name: 'Astro', icon: siAstro, color: 'var(--logo-astro)' },
  typescript: { name: 'TypeScript', icon: siTypescript, color: 'var(--logo-typescript)' },
  tailwind: { name: 'Tailwind CSS', icon: siTailwindcss, color: 'var(--logo-tailwind)' },
  cssGrid: { name: 'CSS Grid', icon: siCss, color: 'var(--logo-css)' },
} satisfies Record<string, Technology>;

export const technologies = Object.values(stackTechnologies);

export const specialtyTechnologies = {
  ...stackTechnologies,
  unity: { ...stackTechnologies.unity, name: 'Unity' },
  codex: { ...stackTechnologies.codex, name: 'Codex' },
  djangoApi: { name: 'Django API', icon: siDjango, color: 'var(--logo-django)' },
} satisfies Record<string, Technology>;

export type SpecialtyTechnologyId = keyof typeof specialtyTechnologies;
