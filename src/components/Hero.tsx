'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { site } from '@/site';
import { fetchHero, mediaUrl, type CmsHero } from '@/lib/cms';
import Highlighted from './ui/Highlighted';
import SmartLink from './ui/SmartLink';
import HeroArt from './HeroArt';

/**
 * Home hero, same layout as the SMS site's: dotted blue band, eyebrow, highlighted title,
 * accent + outline CTAs, optional CMS stats and a framed visual.
 * Hero Section (Platform = site.platform) fields override the copy in `site.ts`.
 */
export default function Hero() {
  const [cms, setCms] = useState<CmsHero | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHero(site.platform).then(h => { setCms(h); setLoading(false); });
  }, []);

  const f = site.hero;
  const title = cms?.Title || f.title;
  // a fallback highlight only applies to the fallback title
  const highlight = cms?.Title ? cms.Highlight ?? undefined : cms?.Highlight || f.highlight;
  const hero = {
    eyebrow: cms?.Eyebrow || f.eyebrow,
    title,
    highlight,
    subtitle: cms?.Subtitle || f.subtitle,
    primary: { label: cms?.PrimaryCtaLabel || f.primaryCta.label, href: cms?.PrimaryCtaUrl || f.primaryCta.href },
    secondary: { label: cms?.SecondaryCtaLabel || f.secondaryCta.label, href: cms?.SecondaryCtaUrl || f.secondaryCta.href },
    stats: cms?.Stats ?? [],
    image: mediaUrl(cms?.BackgroundImage),
  };

  return (
    <section className="relative bg-brand text-white overflow-hidden">
      <div className="absolute inset-0 dx-dots" aria-hidden />
      <div className="absolute -right-48 -top-48 size-[38rem] rounded-full border-[70px] border-white/[0.05]" aria-hidden />
      <div className="absolute -left-32 bottom-[-18rem] size-[30rem] rounded-full border-[44px] border-white/[0.04]" aria-hidden />

      <div className="relative dx-container grid lg:grid-cols-12 gap-16 items-center pt-14 pb-24 lg:pt-20 lg:pb-28">
        <div className="lg:col-span-6">
          <div className={`dx-cms ${loading ? 'dx-pending' : ''}`}>
            <span className="dx-eyebrow dx-eyebrow-light">{hero.eyebrow}</span>
            <h1 className="dx-h1 mt-6 text-white">
              <Highlighted text={hero.title} highlight={hero.highlight} />
            </h1>
            <p className="mt-7 text-lg lg:text-xl leading-relaxed text-white/80 max-w-xl">{hero.subtitle}</p>
          </div>

          <div className="dx-rise mt-10 flex flex-wrap gap-3" style={{ '--d': '0.3s' } as CSSProperties}>
            <SmartLink href={hero.primary.href} className="dx-btn dx-btn-accent">
              {hero.primary.label} <ArrowRight size={18} className="dx-arrow" aria-hidden />
            </SmartLink>
            <SmartLink href={hero.secondary.href} className="dx-btn dx-btn-outline-light">{hero.secondary.label}</SmartLink>
          </div>

          {hero.stats.length > 0 && (
            <dl className="mt-14 grid grid-cols-3 gap-6 max-w-lg border-t border-white/15 pt-8">
              {hero.stats.slice(0, 3).map(s => (
                <div key={s.Label}>
                  <dt className="text-3xl lg:text-4xl font-bold tracking-tight text-white">{s.Value}</dt>
                  <dd className="mt-1.5 text-sm leading-snug text-white/65">{s.Label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="dx-rise lg:col-span-6 relative" style={{ '--d': '0.15s' } as CSSProperties}>
          <div className="relative aspect-[4/5] max-w-md lg:max-w-lg ml-auto mr-4 sm:mr-8 lg:mr-0 rounded-[2rem] overflow-hidden ring-[10px] ring-white/10 bg-brand-700">
            {hero.image ? (
              // CMS media are presigned S3 URLs that change per request, so next/image caching does not apply.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={hero.image} alt="" className="absolute inset-0 size-full object-cover" />
            ) : (
              <HeroArt kind={site.heroArt} />
            )}
          </div>

          {/* floating card: first feature, so it only repeats what the page already says */}
          {site.features.items[0] && (() => {
            const F = site.features.items[0];
            return (
              <div className="animate-float absolute left-0 lg:-left-6 bottom-10 w-[16.5rem] sm:w-[19rem] bg-white text-ink rounded-2xl p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
                <div className="flex items-center gap-3">
                  <span className="size-10 rounded-xl bg-accent text-white grid place-items-center shrink-0"><F.icon size={18} aria-hidden /></span>
                  <p className="text-sm font-semibold">{F.title}</p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-snug text-ink/75">{F.description}</p>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
