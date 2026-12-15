// Every kit in the shop lives here, in the same order as the Framer CMS.
// To add one, copy a block, change the fields, paste the Contra checkout link into
// `checkoutUrl`, and put its images in /public/images/products/<slug>/:
//   main.webp   – card image (600 x 700)
//   hover.webp  – card image shown on hover
//   1.webp, 2.webp … – product page carousel slides (landscape, about 1820 x 1214)
// The homepage card and the page at /templates/<slug> are built automatically.

export type Category = 'Coaches' | 'Wellness' | 'Creatives' | 'Bundles' | 'Free';

export interface Product {
  slug: string;
  name: string;
  intro: string; // short line under the title (Framer: Product Intro)
  description: string;
  price: number; // USD, 0 for free
  compareAtPrice?: number;
  categories: Category[]; // which homepage filters show it
  platform: string;
  templateCount: string;
  includes: string[];
  bestFor: string;
  checkoutUrl: string;
  image: string; // card image
  hoverImage?: string; // card image on hover
  gallery: string[]; // product page carousel
  isNew?: boolean;
  hideFromGrid?: boolean;
}

const kitIncludes = [
  '30 Instagram posts (1080 x 1350)',
  '30 Instagram stories (1080 x 1920)',
  '3 carousel posts (1080 x 1350)',
  'Demo photography included',
  'PDF with your Canva template link',
  'Free updates',
];

const img = (slug: string, count = 6) => ({
  image: `/images/products/${slug}/main.webp`,
  hoverImage: `/images/products/${slug}/hover.webp`,
  gallery: Array.from({ length: count }, (_, i) => `/images/products/${slug}/${i + 1}.webp`),
});

export const products: Product[] = [
  {
    slug: 'mental-health-social-media-kit',
    name: 'Mental Health Social Media Kit',
    intro: 'Warm, non-clinical visuals for mental health professionals',
    description:
      'Templates for gentle reminders, FAQs about working together, and workshop or group promotions. The look is warm and human instead of clinical, so the people who need your support feel welcome before they ever reach out.',
    price: 29,
    categories: ['Wellness'],
    platform: 'Canva',
    templateCount: '75+ templates',
    includes: kitIncludes,
    bestFor: 'Therapists, counsellors and mental health coaches',
    checkoutUrl: 'https://contra.com/payment-link/nkbHH19Q-mental-healththerapist-social-media-kit',
    ...img('mental-health-social-media-kit'),
  },
  {
    slug: 'health-wellness-coach-social-media-kit',
    name: 'Health & Wellness Coach Social Media Kit',
    intro: 'Calm, clean content for coaches in the wellness space',
    description:
      'Templates for nutrition tips, habit check-ins, program launches and client stories, in a palette that feels warm and grounded. Everything is built so you can post consistently without spending your evenings in Canva.',
    price: 29,
    categories: ['Wellness', 'Coaches'],
    platform: 'Canva',
    templateCount: '75+ templates',
    includes: kitIncludes,
    bestFor: 'Health, fitness and nutrition coaches',
    checkoutUrl: 'https://contra.com/payment-link/KNxhlntf-wellness-coach-social-media-kit',
    ...img('health-wellness-coach-social-media-kit'),
  },
  {
    slug: 'holistic-wellness-coach-social-media-kit',
    name: 'Holistic Wellness Coach Social Media Kit',
    intro: 'Soft, earthy templates for whole-person wellness',
    description:
      'Made for practitioners who talk about rest, rituals and the mind-body connection. Gentle tones and plenty of breathing room give your quotes, offerings and workshop promos the same calm feeling your clients get in a session with you.',
    price: 29,
    categories: ['Wellness', 'Coaches'],
    platform: 'Canva',
    templateCount: '75+ templates',
    includes: kitIncludes,
    bestFor: 'Holistic coaches, yoga teachers and energy practitioners',
    checkoutUrl: 'https://contra.com/payment-link/sxCtqmOk-wellness-coach-social-media-kit-ii',
    ...img('holistic-wellness-coach-social-media-kit'),
  },
  {
    slug: 'creative-studio-social-media-kit',
    name: 'Creative Studio Social Media Kit',
    intro: 'For designers, photographers and makers who show their work',
    description:
      'Portfolio posts, behind-the-scenes stories, launch announcements and process carousels, all styled to let your work be the focus. Drop in your own images, keep the type and spacing, and your feed reads like a studio that has its visuals figured out.',
    price: 29,
    categories: ['Creatives'],
    platform: 'Canva',
    templateCount: '75+ templates',
    includes: kitIncludes,
    bestFor: 'Designers, photographers, artists and small studios',
    checkoutUrl: 'https://contra.com/payment-link/vWGZCV2J-creative-studio-social-media-kit',
    ...img('creative-studio-social-media-kit'),
  },
  {
    slug: 'coach-social-media-kit',
    name: 'Coach Social Media Kit',
    intro: 'For coaches who want a feed that feels as considered as their work',
    description:
      'Layouts for your offers, client wins, tips and the questions you answer every week. Written prompts sit in every template so you are never staring at a blank post, and the soft, timeless styling keeps your feed looking like one brand from the first post to the hundredth.',
    price: 29,
    categories: ['Coaches'],
    platform: 'Canva',
    templateCount: '75+ templates',
    includes: kitIncludes,
    bestFor: 'Business, life and career coaches',
    checkoutUrl: 'https://contra.com/payment-link/PLK8zvrD-coach-social-media-kit',
    ...img('coach-social-media-kit'),
  },
  {
    slug: 'wellness-social-bundle',
    name: 'Wellness Kit Bundle',
    intro: 'Twice the templates for months of consistent content',
    description:
      'The Health & Wellness kit expanded to more than 150 templates, so you can plan a full season of posts and stories without repeating yourself. The best value in the shop if Instagram is where your clients find you.',
    price: 49,
    categories: ['Bundles', 'Wellness'],
    platform: 'Canva',
    templateCount: '150+ templates',
    includes: [
      '60 Instagram posts (1080 x 1350)',
      '60 Instagram stories (1080 x 1920)',
      '6 carousel posts (1080 x 1350)',
      'Demo photography included',
      'PDF with your Canva template link',
      'Free updates',
    ],
    bestFor: 'Wellness coaches who post several times a week',
    checkoutUrl: 'https://contra.com/payment-link/5lJqdtER-wellness-social-bundle-kit-or-instagram-templates',
    ...img('wellness-social-bundle'),
  },
  {
    slug: 'free-instagram-feed-planner',
    name: 'Instagram Feed Planner',
    intro: 'Preview your grid before you post',
    description:
      'Three feed preview templates in Canva so you can see how your posts sit together before anything goes live. A simple way to try an Esmé Studio template for free.',
    price: 0,
    categories: ['Free'],
    platform: 'Canva',
    templateCount: '3 templates',
    includes: ['3 Instagram feed preview templates', 'Fully editable in Canva', 'Email support'],
    bestFor: 'Anyone planning their Instagram grid',
    checkoutUrl: 'https://contra.com/payment-link/yO9tJ3C0-free-instagram-feed-planner-template',
    image: '/images/site/freebie.webp',
    gallery: ['/images/site/freebie.webp'],
    hideFromGrid: true,
  },
];

// Filter buttons on the homepage, in order
export const filters: Category[] = ['Wellness', 'Creatives', 'Bundles'];

export const formatPrice = (n: number) => (n === 0 ? 'Free' : `$${n % 1 === 0 ? n : n.toFixed(2)}`);
