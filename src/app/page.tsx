import Hero from '@/components/Hero';
import ServicesPreview from '@/components/ServicesPreview';
import { CtaBand, Features, TrustedBy, WhyUs } from '@/components/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Features link={{ label: 'Explore services', href: '/services' }} />
      <ServicesPreview />
      <WhyUs link={{ label: 'More about us', href: '/about' }} />
      <CtaBand />
    </>
  );
}
