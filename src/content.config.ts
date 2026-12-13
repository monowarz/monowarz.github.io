import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const notes=defineCollection({
 loader:glob({pattern:'*.md',base:'./src/content/field-notes'}),
 schema:z.object({
  title:z.string().min(1),
  description:z.string().min(1),
  date:z.coerce.date(),
  draft:z.boolean().default(true),
  tags:z.array(z.string()).default([]),
  cover:z.string().optional(),
  coverAlt:z.string().optional()
 }).refine(d=>!d.cover||!!d.coverAlt,{message:'Add coverAlt when a cover is provided'})
});
export const collections={notes};
