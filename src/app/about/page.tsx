import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/site';
import PageHero from '@/components/PageHero';
import { AboutStory, CtaBand, WhyUs } from '@/components/Sections';

export const metadata: Metadata = { title: 'About us' };

export default function AboutPage() {
  if (!site.about) notFound();
  return (
    <>
      <PageHero hero={site.about.hero} crumbs={[{ label: 'About' }]} />
      <AboutStory />
      <WhyUs />
      <CtaBand />
    </>
  );
}
