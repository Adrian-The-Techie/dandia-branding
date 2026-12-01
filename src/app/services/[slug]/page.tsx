'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { site } from '@/site';
import { fetchService, mediaUrl, type CmsService } from '@/lib/cms';
import PageHero from '@/components/PageHero';
import { CtaBand } from '@/components/Sections';
import { whatsappHref } from '@/components/ui/whatsapp';

export default function ServiceDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [service, setService] = useState<CmsService | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchService(slug).then(s => { setService(s); setLoading(false); });
  }, [slug]);

  if (!loading && !service) {
    return (
      <>
        <PageHero
          hero={{ eyebrow: 'Services', title: 'Service not found', subtitle: 'This service may have moved or is no longer offered.' }}
          crumbs={[{ label: 'Services', href: '/services' }, { label: 'Not found' }]}
          actions={<Link href="/services" className="dx-btn dx-btn-white"><ArrowLeft size={18} aria-hidden /> Back to services</Link>}
        />
        <CtaBand />
      </>
    );
  }

  const name = service?.Name ?? '';
  const image = mediaUrl(service?.Image) ?? site.serviceFallbackImage;
  const enquire = site.contact.whatsapp
    ? {
        href: whatsappHref(site.contact.whatsapp, `${site.contact.whatsappGreeting ?? 'Hi'}, I am interested in your service: ${name}. Could you provide more information?`),
        label: 'Enquire on WhatsApp',
        external: true,
      }
    : { href: '/contact', label: 'Enquire now', external: false };

  return (
    <>
      <PageHero
        loading={loading}
        hero={{ eyebrow: service?.Category || 'Service', title: name || 'Loading…', subtitle: '' }}
        crumbs={[{ label: 'Services', href: '/services' }, { label: name || '…' }]}
        image={loading ? undefined : image}
      />

      <section className="dx-section bg-brand-50">
        <div className="dx-container grid lg:grid-cols-12 gap-8">
          <article className="lg:col-span-8 dx-card p-8 lg:p-12">
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand transition-colors">
              <ArrowLeft size={16} aria-hidden /> All services
            </Link>
            <span className="dx-eyebrow mt-8">Overview</span>
            <p className="mt-5 text-[17px] leading-[1.8] text-muted whitespace-pre-line">{service?.Description}</p>
          </article>

          <aside className="lg:col-span-4">
            <div className="dx-card dx-bracket p-8 lg:sticky lg:top-32 shadow-[0_30px_60px_-34px_rgba(10,102,194,0.45)]">
              <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">Pricing</p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-ink">{service?.Price || 'On request'}</p>
              <p className="mt-3 text-[15px] text-muted leading-relaxed">
                Contact us for a tailored quote that fits your exact requirements and scale.
              </p>
              <a
                href={enquire.href}
                {...(enquire.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="mt-7 dx-btn dx-btn-accent w-full"
              >
                {enquire.external && <MessageCircle size={18} aria-hidden />} {enquire.label}
              </a>
              <Link href="/contact" className="mt-3 dx-btn dx-btn-ghost w-full">
                Send a message <ArrowRight size={18} className="dx-arrow" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
