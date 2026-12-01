'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { site } from '@/site';
import { fetchServices, type CmsService } from '@/lib/cms';
import { SectionHeading } from './Sections';
import Reveal from './ui/Reveal';
import SmartLink from './ui/SmartLink';
import ServiceCard from './ServiceCard';

/** First three CMS services on the home page; hidden when the CMS has none. */
export default function ServicesPreview() {
  const [items, setItems] = useState<CmsService[]>([]);
  useEffect(() => { fetchServices(site.platform).then(setItems); }, []);
  if (!items.length || !site.servicesHero) return null;

  const featured = [...items].sort((a, b) => Number(!!b.Featured) - Number(!!a.Featured)).slice(0, 3);
  return (
    <section className="dx-section bg-white">
      <div className="dx-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <SectionHeading h={{ ...site.servicesHero, title: 'What we do', highlight: undefined }} />
          <Reveal delay={0.1}>
            <SmartLink href="/services" className="dx-btn dx-btn-ghost">
              Explore all services <ArrowRight size={18} className="dx-arrow" aria-hidden />
            </SmartLink>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((s, i) => (
            <Reveal key={s.documentId ?? s.id} delay={0.06 * i}><ServiceCard service={s} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
