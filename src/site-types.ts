import type { LucideIcon } from 'lucide-react';

/**
 * Shape of `src/site.ts`. The components are shared between the Tech, Branding and main
 * Website apps; each app only differs in its `site.ts`.
 */

export interface Cta { label: string; href: string }
export interface Item { icon: LucideIcon; title: string; description: string }
export interface Heading { eyebrow: string; title: string; highlight?: string; subtitle: string }

export interface SiteConfig {
  /** Strapi `Platform` value for heroes, services and enquiries. */
  platform: 'Tech' | 'Branding' | 'Website';
  name: string;
  /** Logo: icon above the spaced DANDIA wordmark, and the small label under it. */
  logo: { icon: LucideIcon; label: string };
  /** Visual shown in the hero when the CMS has no image. */
  heroArt: 'code' | 'brand' | 'group';
  tagline: string;
  footerNote: string;
  contact: { email: string; address: string; whatsapp?: string; whatsappGreeting?: string };

  nav: Cta[];
  /** Optional dropdown under one nav item (the main site lists the group's companies). */
  menu?: { under: string; items: (Item & { href: string })[] };
  headerCta: Cta;
  /** Small link at the right of the top utility bar. */
  utilityLink?: Cta;

  hero: Heading & { primaryCta: Cta; secondaryCta: Cta };
  features: Heading & { items: Item[] };
  why: Heading & { items: Item[] };
  trusted?: { title: string; names: string[] };
  cta: { title: string; points: string[]; primary: Cta };

  about?: {
    hero: Heading;
    story: Heading & { body: string[]; images: string[] };
    stats: { value: string; label: string }[];
  };
  servicesHero?: Heading;
  contactHero?: Heading;
  contactIntro: Heading;
  serviceCategories?: string[];
  serviceFallbackImage?: string;
}
