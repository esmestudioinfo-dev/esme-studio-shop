import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

// Every image under src/assets, so a path saved by the CMS ("/src/assets/products/x.png")
// can be turned into an image Astro resizes and converts to WebP at build time.
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP}', {
  eager: true,
});

export function asset(path: string): ImageMetadata {
  const key = path.startsWith('/') ? path : `/${path}`;
  const found = files[key];
  if (!found) throw new Error(`Image not found: ${path}. Check the file is in src/assets and the path is spelled the same.`);
  return found.default;
}

export type Product = CollectionEntry<'products'>['data'] & { slug: string };

export async function getProducts(): Promise<Product[]> {
  const entries = await getCollection('products');
  return entries.map((e) => ({ ...e.data, slug: e.id })).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

// Category tags, in the order they appear on cards and as filter buttons.
// "Free" is used only for the free planner and is never shown as a tag.
const categoryOrder = ['Wellness', 'Creatives', 'Bundles', 'Coaches'] as const;

export const tagsFor = (p: Product) => categoryOrder.filter((c) => p.categories.includes(c));

// Homepage filter buttons: one per category that at least one kit in the shop uses
export const filtersFor = (kits: Product[]) => categoryOrder.filter((c) => kits.some((k) => k.categories.includes(c)));

export const formatPrice = (n: number) => (n === 0 ? 'Free' : `$${n % 1 === 0 ? n : n.toFixed(2)}`);
