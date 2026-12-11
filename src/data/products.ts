// Every template in the shop lives here. To add one, copy a block, change the fields,
// and paste the checkout link from Contra into `checkoutUrl`. The site builds a card
// on the home page and its own page at /templates/<slug> automatically.

export type Category = 'Coaches' | 'Wellness' | 'Creatives' | 'Bundles' | 'Free';

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number; // USD, use 0 for free products
  compareAtPrice?: number; // optional "was" price for sales
  category: Category;
  platform: string;
  templateCount: string;
  includes: string[];
  bestFor: string;
  checkoutUrl: string; // Contra checkout link
  previewUrl?: string; // optional preview link
  image?: string; // put files in /public/images and use '/images/name.jpg'
  swatch: [string, string]; // two colours used for the cover until a real image is added
  featured?: boolean;
  isNew?: boolean;
}

const kitIncludes = [
  '30 Instagram posts (1080 x 1350)',
  '30 Instagram stories (1080 x 1920)',
  '3 carousel posts (1080 x 1350)',
  'Demo photography included',
  'PDF with your Canva template link',
  'Free updates',
];

export const products: Product[] = [
  {
    slug: 'coach-social-media-kit',
    image: '/images/coach-social-media-kit.webp',
    name: 'Coach Social Media Kit',
    tagline: 'For coaches who want a feed that feels as considered as their work',
    description:
      'Layouts for your offers, client wins, tips and the questions you answer every week. Written prompts sit in every template so you are never staring at a blank post, and the soft, timeless styling keeps your feed looking like one brand from the first post to the hundredth.',
    price: 29,
    category: 'Coaches',
    platform: 'Canva',
    templateCount: '75+ templates',
    includes: kitIncludes,
    bestFor: 'Business, life and career coaches',
    checkoutUrl: 'https://contra.com/payment-link/PLK8zvrD-coach-social-media-kit',
    swatch: ['#E8DED2', '#7A6352'],
      },
  {
    slug: 'creative-studio-social-media-kit',
    image: '/images/creative-studio-social-media-kit.webp',
    name: 'Creative Studio Social Media Kit',
    tagline: 'For designers, photographers and makers who show their work',
    description:
      'Portfolio posts, behind-the-scenes stories, launch announcements and process carousels, all styled to let your work be the focus. Drop in your own images, keep the type and spacing, and your feed reads like a studio that has its visuals figured out.',
    price: 29,
    category: 'Creatives',
    platform: 'Canva',
    templateCount: '75+ templates',
    includes: kitIncludes,
    bestFor: 'Designers, photographers, artists and small studios',
    checkoutUrl: 'https://contra.com/payment-link/vWGZCV2J-creative-studio-social-media-kit',
    swatch: ['#EDE4DA', '#8C6B58'],
  },
  {
    slug: 'health-wellness-coach-social-media-kit',
    image: '/images/health-wellness-coach-social-media-kit.webp',
    name: 'Health & Wellness Coach Social Media Kit',
    tagline: 'Calm, clean content for coaches in the wellness space',
    description:
      'Templates for nutrition tips, habit check-ins, program launches and client stories, in a palette that feels warm and grounded. Everything is built so you can post consistently without spending your evenings in Canva.',
    price: 29,
    category: 'Wellness',
    platform: 'Canva',
    templateCount: '75+ templates',
    includes: kitIncludes,
    bestFor: 'Health, fitness and nutrition coaches',
    checkoutUrl: 'https://contra.com/payment-link/KNxhlntf-wellness-coach-social-media-kit',
    swatch: ['#DFE2D3', '#6C7A5A'],
      },
  {
    slug: 'holistic-wellness-coach-social-media-kit',
    image: '/images/holistic-wellness-coach-social-media-kit.webp',
    name: 'Holistic Wellness Coach Social Media Kit',
    tagline: 'Soft, earthy templates for whole-person wellness',
    description:
      'Made for practitioners who talk about rest, rituals and the mind-body connection. Gentle tones and plenty of breathing room give your quotes, offerings and workshop promos the same calm feeling your clients get in a session with you.',
    price: 29,
    category: 'Wellness',
    platform: 'Canva',
    templateCount: '75+ templates',
    includes: kitIncludes,
    bestFor: 'Holistic coaches, yoga teachers and energy practitioners',
    checkoutUrl: 'https://contra.com/payment-link/sxCtqmOk-wellness-coach-social-media-kit-ii',
    swatch: ['#EAE0D3', '#9A7558'],
  },
  {
    slug: 'mental-health-social-media-kit',
    image: '/images/mental-health-social-media-kit.webp',
    name: 'Mental Health Social Media Kit',
    tagline: 'Warm, non-clinical visuals for mental health professionals',
    description:
      'Templates for gentle reminders, FAQs about working together, and workshop or group promotions. The look is warm and human instead of clinical, so the people who need your support feel welcome before they ever reach out.',
    price: 29,
    category: 'Wellness',
    platform: 'Canva',
    templateCount: '75+ templates',
    includes: kitIncludes,
    bestFor: 'Therapists, counsellors and mental health coaches',
    checkoutUrl: 'https://contra.com/payment-link/nkbHH19Q-mental-healththerapist-social-media-kit',
    swatch: ['#DDE3E2', '#5E7472'],
  },
  {
    slug: 'wellness-social-bundle',
    image: '/images/wellness-social-bundle.webp',
    name: 'Wellness Social Bundle',
    tagline: 'Twice the templates for months of consistent content',
    description:
      'The Health & Wellness kit expanded to more than 150 templates, so you can plan a full season of posts and stories without repeating yourself. The best value in the shop if Instagram is where your clients find you.',
    price: 49,
    category: 'Bundles',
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
    swatch: ['#E4DCCB', '#6E6148'],
    isNew: true,
  },
  {
    slug: 'free-instagram-feed-planner',
    image: '/images/free-instagram-feed-planner.webp',
    name: 'Instagram Feed Planner',
    tagline: 'Preview your grid before you post',
    description:
      'Three feed preview templates in Canva so you can see how your posts sit together before anything goes live. A simple way to try an Esmé Studio template for free.',
    price: 0,
    category: 'Free',
    platform: 'Canva',
    templateCount: '3 templates',
    includes: ['3 Instagram feed preview templates', 'Fully editable in Canva', 'Email support'],
    bestFor: 'Anyone planning their Instagram grid',
    checkoutUrl: 'https://contra.com/payment-link/yO9tJ3C0-free-instagram-feed-planner-template',
    swatch: ['#F0E9E0', '#A08470'],
  },
];

export const categories: Category[] = ['Coaches', 'Wellness', 'Creatives', 'Bundles'];

export const formatPrice = (n: number) => (n === 0 ? 'Free' : `$${n % 1 === 0 ? n : n.toFixed(2)}`);
