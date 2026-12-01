import { ArrowRight, Check } from 'lucide-react';
import { site } from '@/site';
import type { Heading, Item } from '@/site-types';
import Highlighted from './ui/Highlighted';
import Reveal from './ui/Reveal';
import SmartLink from './ui/SmartLink';

/** Eyebrow + h2 + lead, as used by every SMS-site section. */
export function SectionHeading({ h, center = false, light = false }: { h: Heading; center?: boolean; light?: boolean }) {
  return (
    <Reveal className={center ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      <span className={`dx-eyebrow ${light ? 'dx-eyebrow-light' : ''}`}>{h.eyebrow}</span>
      <h2 className={`dx-h2 mt-5 ${light ? 'text-white' : 'text-ink'}`}><Highlighted text={h.title} highlight={h.highlight} /></h2>
      {h.subtitle && <p className={`dx-lead mt-5 ${light ? '!text-white/75' : ''}`}>{h.subtitle}</p>}
    </Reveal>
  );
}

/** Four-up feature cards on the light blue band (SMS "Services" grid styling). */
export function Features({ data = site.features, link, id, tone = 'tint' }: {
  data?: Heading & { items: Item[] }; link?: { label: string; href: string }; id?: string; tone?: 'tint' | 'white';
}) {
  return (
    <section id={id} className={`dx-section scroll-mt-20 ${tone === 'tint' ? 'bg-brand-50' : 'bg-white border-t border-line'}`}>
      <div className="dx-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <SectionHeading h={data} />
          {link && (
            <Reveal delay={0.1}>
              <SmartLink href={link.href} className="dx-btn dx-btn-ghost bg-white">
                {link.label} <ArrowRight size={18} className="dx-arrow" aria-hidden />
              </SmartLink>
            </Reveal>
          )}
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((f, i) => (
            <Reveal key={f.title} delay={0.06 * i}>
              <article className="dx-card dx-bracket dx-bracket-hover h-full p-7 lg:p-8 flex flex-col transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(10,102,194,0.4)]">
                <span className="dx-icon"><f.icon size={22} strokeWidth={1.9} aria-hidden /></span>
                <h3 className="mt-6 text-xl font-bold text-ink">{f.title}</h3>
                <p className="mt-2.5 text-[15px] text-muted leading-relaxed">{f.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Why us": copy on the left, bracket cards on the right (SMS WhyUs styling). */
export function WhyUs({ link }: { link?: { label: string; href: string } }) {
  const why = site.why;
  return (
    <section className="dx-section bg-white overflow-hidden">
      <div className="dx-container grid lg:grid-cols-12 gap-14 lg:gap-20 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <SectionHeading h={why} />
          {link && (
            <Reveal delay={0.15}>
              <SmartLink href={link.href} className="mt-10 inline-flex items-center gap-2 font-semibold text-brand hover:gap-3 transition-all">
                {link.label} <ArrowRight size={18} aria-hidden />
              </SmartLink>
            </Reveal>
          )}
        </div>
        <ul className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
          {why.items.map((w, i) => (
            <Reveal as="li" key={w.title} delay={0.08 * i}>
              <div className="dx-card dx-bracket dx-bracket-hover h-full flex flex-col gap-5 p-7 transition-colors hover:bg-brand-50">
                <span className="dx-icon"><w.icon size={22} strokeWidth={1.9} aria-hidden /></span>
                <div>
                  <h3 className="text-lg font-bold text-ink">{w.title}</h3>
                  <p className="mt-1.5 text-muted leading-relaxed">{w.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Client names, styled like the SMS logo strip. */
export function TrustedBy() {
  if (!site.trusted?.names.length) return null;
  return (
    <section className="py-14 bg-white border-y border-line">
      <div className="dx-container text-center">
        <p className="text-[13px] font-semibold tracking-[0.1em] uppercase text-muted">{site.trusted.title}</p>
        <ul className="mt-8 flex flex-wrap justify-center items-center gap-x-12 gap-y-5">
          {site.trusted.names.map(n => (
            <li key={n} className="text-xl sm:text-2xl font-bold tracking-tight text-ink/35 hover:text-brand transition-colors">{n}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Rounded blue call-to-action band (SMS CtaBand styling). */
export function CtaBand() {
  const { cta, contact } = site;
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="dx-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-brand px-8 py-14 sm:px-14 lg:px-20 lg:py-20 text-white shadow-[0_30px_60px_-24px_rgba(5,53,101,0.6)]">
            <div className="absolute inset-0 dx-dots" aria-hidden />
            <div className="absolute -right-32 -bottom-40 size-[30rem] rounded-full border-[60px] border-white/[0.06]" aria-hidden />
            <div className="relative grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <h2 className="dx-h2">{cta.title}</h2>
                <ul className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3">
                  {cta.points.map(p => (
                    <li key={p} className="flex items-center gap-2.5 text-white/90">
                      <span className="grid place-items-center size-6 rounded-full bg-accent shrink-0"><Check size={14} strokeWidth={3} aria-hidden /></span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
                <SmartLink href={cta.primary.href} className="dx-btn dx-btn-accent">
                  {cta.primary.label} <ArrowRight size={18} className="dx-arrow" aria-hidden />
                </SmartLink>
                <a href={`mailto:${contact.email}`} className="dx-btn dx-btn-outline-light">Email us</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** "Our story": photo collage + copy + stats (SMS AboutStory styling). */
export function AboutStory({ id }: { id?: string }) {
  const about = site.about;
  if (!about) return null;
  const { story, stats } = about;
  const [a, b, c] = story.images;
  return (
    <section id={id} className="dx-section bg-white overflow-hidden scroll-mt-20">
      <div className="dx-container grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
        <Reveal className="relative">
          <div className="absolute -left-10 -top-10 size-48 dx-dots-brand rounded-3xl" aria-hidden />
          <div className="relative grid grid-cols-2 gap-4">
            <div className="space-y-4">
              {a && <Photo src={a} className="aspect-[4/3]" />}
              {b && <Photo src={b} className="aspect-[4/5]" />}
            </div>
            {c && <Photo src={c} className="mt-12 aspect-[3/5]" />}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="dx-eyebrow">{story.eyebrow}</span>
          <h2 className="dx-h2 mt-5 text-ink"><AccentText text={story.title} highlight={story.highlight} /></h2>
          <div className="mt-6 space-y-4 text-[17px] leading-[1.75] text-muted">
            {story.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {stats.length > 0 && (
            <dl className="mt-10 grid grid-cols-3 gap-4">
              {stats.map(s => (
                <div key={s.label} className="rounded-2xl bg-brand-50 px-5 py-5">
                  <dt className="text-3xl lg:text-4xl font-bold tracking-tight text-brand">{s.value}</dt>
                  <dd className="mt-1 text-sm text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Photo({ src, className }: { src: string; className: string }) {
  return (
    <div className={`dx-photo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" />
    </div>
  );
}

/** On light backgrounds the highlighted phrase is coloured, not boxed (as on the SMS site). */
function AccentText({ text, highlight }: { text: string; highlight?: string }) {
  const i = highlight ? text.toLowerCase().indexOf(highlight.toLowerCase()) : -1;
  if (!highlight || i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<span className="text-brand">{text.slice(i, i + highlight.length)}</span>{text.slice(i + highlight.length)}</>;
}
