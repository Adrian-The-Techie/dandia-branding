import type { Metadata } from 'next';
import { site } from '@/site';
import PageHero from '@/components/PageHero';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = { title: 'Contact us' };

export default function ContactPage() {
  return (
    <>
      {site.contactHero && <PageHero hero={site.contactHero} crumbs={[{ label: 'Contact' }]} />}
      <ContactSection />
    </>
  );
}
