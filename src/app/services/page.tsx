'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { site } from '@/site';
import { fetchServices, type CmsService } from '@/lib/cms';
import PageHero from '@/components/PageHero';
import ServiceCard from '@/components/ServiceCard';
import { CtaBand } from '@/components/Sections';
import Reveal from '@/components/ui/Reveal';

export default function ServicesPage() {
  const [services, setServices] = useState<CmsService[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetchServices(site.platform).then(s => { setServices(s); setLoading(false); });
  }, []);

  // configured categories, plus any the CMS uses that aren't listed
  const categories = useMemo(() => {
    const set = new Set(site.serviceCategories ?? ['All']);
    services.forEach(s => s.Category && set.add(s.Category));
    return [...set];
  }, [services]);

  const q = search.trim().toLowerCase();
  const filtered = services.filter(s =>
    (category === 'All' || s.Category === category) &&
    (!q || s.Name?.toLowerCase().includes(q) || s.Description?.toLowerCase().includes(q)),
  );

  return (
    <>
      {site.servicesHero && <PageHero hero={site.servicesHero} crumbs={[{ label: 'Services' }]} />}

      <section className="dx-section bg-brand-50">
        <div className="dx-container">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {categories.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={`dx-btn dx-btn-sm ${category === c ? 'dx-btn-primary' : 'dx-btn-ghost bg-white'}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="relative w-full lg:w-80">
              <span className="sr-only">Search services</span>
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
              <input
                type="search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search services"
                className="dx-input !rounded-full pl-11"
              />
            </label>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s, i) => (
                <Reveal key={s.documentId ?? s.id} delay={0.05 * (i % 3)}><ServiceCard service={s} /></Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-12 dx-card p-12 text-center text-muted">
              {loading ? 'Loading services…' : services.length ? 'No services match your filters.' : 'Our services will be listed here soon. Get in touch to discuss what you need.'}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
