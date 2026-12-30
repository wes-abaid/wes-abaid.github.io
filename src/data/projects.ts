import { z } from 'astro/zod';
import projectData from './projects.json';

const projectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  detailedDescription: z.string().min(1),
  image: z.object({
    src: z.string().min(1),
    alt: z.string(),
    placeholder: z.boolean().optional(),
  }),
  tags: z.array(z.string().min(1)).min(1),
  link: z.union([
    z.object({ url: z.string().min(1), label: z.string().optional() }),
    z.object({ card: z.string().min(1), label: z.string() }),
  ]),
  youtubeId: z.string().optional(),
  technologies: z.array(z.string()).optional(),
  platforms: z.array(z.string()).optional(),
  placeholder: z.boolean().optional(),
});

const projectsSchema = z.array(projectSchema).refine(
  (entries) => new Set(entries.map(({ id }) => id)).size === entries.length,
  'Project IDs must be unique.',
);

export type Project = z.infer<typeof projectSchema>;
export const projects = projectsSchema.parse(projectData);
