// Shape of a kit. Each kit is a JSON file in src/content/products/ (edited through Pages CMS).
// The file name becomes the page address: mental-health-social-media-kit.json -> /templates/mental-health-social-media-kit
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Treat blank CMS fields ("" or null) as "not filled in"
const blank = (v: unknown) => (v === '' || v === null ? undefined : v);
const optionalNumber = z.preprocess(blank, z.coerce.number().optional());
const optionalString = z.preprocess(blank, z.string().optional());

const categories = z.enum(['Wellness', 'Creatives', 'Bundles', 'Coaches', 'Free']);

const products = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    order: z.preprocess(blank, z.coerce.number().default(99)),
    intro: z.string(),
    description: z.string(),
    seoTitle: optionalString, // page title in Google and browser tabs; falls back to the kit name
    seoDescription: optionalString, // shown in Google results; falls back to the description
    price: z.coerce.number(),
    compareAtPrice: optionalNumber,
    categories: z.preprocess(blank, z.array(categories).default([])),
    templateCount: z.string().default('75+ templates'),
    platform: z.string().default('Canva'),
    bestFor: z.string().default(''),
    includes: z.preprocess(blank, z.array(z.string()).default([])).transform((a) => a.filter(Boolean)),
    checkoutUrl: z.string(),
    cover: z.string(),
    hover: optionalString,
    gallery: z.preprocess(blank, z.array(z.string()).default([])).transform((a) => a.filter(Boolean)),
    isNew: z.preprocess(blank, z.boolean().default(false)),
    hideFromShop: z.preprocess(blank, z.boolean().default(false)),
  }),
});

export const collections = { products };
