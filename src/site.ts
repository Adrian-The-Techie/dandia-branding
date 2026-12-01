import { PenTool, Brush, Megaphone, TrendingUp, MessageSquareQuote, Palette, MonitorPlay, Clapperboard, Compass } from 'lucide-react';
import type { SiteConfig } from './site-types';

/** Dandia Branding: everything that differs from the Tech site lives here. */
export const site: SiteConfig = {
  platform: 'Branding',
  name: 'Dandia Branding',
  logo: { icon: PenTool, label: 'BRANDING' },
  heroArt: 'brand',
  tagline: 'Elevating brands with creative design, compelling storytelling, and strategic marketing.',
  footerNote: 'Identity · Campaigns · Content',
  contact: {
    email: 'dandiaholdingsltd@gmail.com',
    address: 'Nairobi, Kenya',
    whatsapp: '254700221171',
    whatsappGreeting: 'Hi Dandia Branding',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ],
  headerCta: { label: 'Get started', href: '/contact' },
  utilityLink: { label: 'Dandia Holdings', href: 'https://dandiaholdings.co.ke' },

  hero: {
    eyebrow: 'Elevating your presence',
    title: 'Stand out with Dandia Branding',
    highlight: 'Stand out',
    subtitle: 'From compelling storytelling to stunning visual identities. We craft experiences that resonate with your audience and drive growth.',
    primaryCta: { label: 'Explore services', href: '/services' },
    secondaryCta: { label: 'Learn more', href: '/about' },
  },
  features: {
    eyebrow: 'What sets us apart',
    title: 'Our edge',
    subtitle: 'Creative work that looks good and performs — built on strategy, not guesswork.',
    items: [
      { icon: Brush, title: 'Creative excellence', description: 'Design that speaks volumes and captures your unique essence.' },
      { icon: Megaphone, title: 'Strategic marketing', description: 'Data-driven campaigns to reach the right people at the right time.' },
      { icon: TrendingUp, title: 'Growth oriented', description: 'Everything we do is focused on scaling your market presence.' },
      { icon: MessageSquareQuote, title: 'Compelling voice', description: 'Storytelling that builds trust and lasting customer relationships.' },
    ],
  },
  why: {
    eyebrow: 'Why Dandia',
    title: 'Why Dandia Branding?',
    subtitle: 'We bridge the gap between aesthetics and strategy. Our team ensures your brand not only looks good, but performs exceptionally.',
    items: [
      { icon: Palette, title: 'Visual identity', description: 'Logos, colors, and typography that impress.' },
      { icon: MonitorPlay, title: 'Digital campaigns', description: 'SEO, social media, and paid ads.' },
      { icon: Clapperboard, title: 'Content creation', description: 'High quality video and copy.' },
      { icon: Compass, title: 'Brand strategy', description: 'Positioning your business for long-term success.' },
    ],
  },
  trusted: {
    title: 'Trusted by local and global brands',
    names: ['Safaricom', 'Airtel', 'Standard Chartered', 'Cleanshelf', 'Machakos County', 'LITS'],
  },
  cta: {
    title: 'Ready to make your brand unforgettable?',
    points: ['Visual identity', 'Digital campaigns', 'Content creation'],
    primary: { label: 'Start a project', href: '/contact' },
  },

  about: {
    hero: {
      eyebrow: 'About us',
      title: 'About Dandia Branding',
      highlight: 'Dandia Branding',
      subtitle: 'We create cohesive identities, engaging campaigns and immersive brand stories that captivate your audience.',
    },
    story: {
      eyebrow: 'Our story',
      title: 'Shaping brands for the modern world',
      highlight: 'modern world',
      subtitle: '',
      body: [
        'At Dandia Branding, we believe that a brand is more than just a logo—it’s an experience. We specialize in creating cohesive identities, engaging campaigns, and immersive brand stories that captivate your audience.',
        'From initial market research to final brand rollout, we work closely with our clients to ensure their vision becomes a reality, leveraging modern aesthetics and proven marketing strategies.',
      ],
      images: [
        'https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1493612276216-ee3925520721?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      ],
    },
    stats: [
      { value: '10+', label: 'Years experience' },
      { value: '100+', label: 'Brands elevated' },
      { value: '300%', label: 'Average ROI' },
    ],
  },
  servicesHero: {
    eyebrow: 'Services',
    title: 'Our services',
    highlight: 'services',
    subtitle: 'Explore our range of specialized services designed to accelerate your growth and enhance your digital presence.',
  },
  contactHero: {
    eyebrow: 'Contact',
    title: 'Ready to get started?',
    highlight: 'get started',
    subtitle: 'Transform your brand with intelligent strategies. Get in touch with our team today to discuss your project.',
  },
  contactIntro: {
    eyebrow: 'Get in touch',
    title: 'Let’s talk about your brand',
    subtitle: 'Tell us where your brand is today and where you want it to go. A real person from our team will get back to you.',
  },
  serviceCategories: ['All', 'Software', 'Marketing', 'Design', 'Infrastructure'],
  serviceFallbackImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
};
