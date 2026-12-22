import {
  siAstro,
  siClaude,
  siCss,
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

type Technology = { name: string } & (
  | { icon: { path: string }; color: string }
  | { src: string; darkSrc?: string }
);

export const technologies: Technology[] = [
  { name: 'Python', icon: siPython, color: 'var(--logo-python)' },
  { name: 'C#', src: '/technologies/csharp.svg' },
  { name: 'JavaScript', icon: siJavascript, color: 'var(--logo-javascript)' },
  { name: 'React', icon: siReact, color: 'var(--logo-react)' },
  { name: 'FastAPI', icon: siFastapi, color: 'var(--logo-fastapi)' },
  { name: 'Unity3D', icon: siUnity, color: 'var(--text)' },
  { name: 'Three.js', icon: siThreedotjs, color: 'var(--text)' },
  { name: 'Phaser.js', src: '/technologies/phaser.webp' },
  { name: 'Unreal Engine', icon: siUnrealengine, color: 'var(--text)' },
  { name: 'PlayCanvas', icon: siPlaycanvas, color: 'var(--logo-playcanvas)' },
  { name: 'libGDX', src: '/technologies/libgdx.svg', darkSrc: '/technologies/libgdx-dark.svg' },
  { name: 'React Native', icon: siReact, color: 'var(--logo-react)' },
  { name: 'Flutter', icon: siFlutter, color: 'var(--logo-flutter)' },
  { name: 'Claude', icon: siClaude, color: 'var(--logo-claude)' },
  { name: 'ChatGPT Codex', src: '/technologies/codex.webp' },
  { name: 'Qwen', icon: siQwen, color: 'var(--logo-qwen)' },
  { name: 'Astro', icon: siAstro, color: 'var(--logo-astro)' },
  { name: 'TypeScript', icon: siTypescript, color: 'var(--logo-typescript)' },
  { name: 'Tailwind CSS', icon: siTailwindcss, color: 'var(--logo-tailwind)' },
  { name: 'CSS Grid', icon: siCss, color: 'var(--logo-css)' },
];
