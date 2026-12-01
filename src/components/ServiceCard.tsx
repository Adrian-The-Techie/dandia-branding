import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { site } from '@/site';
import { mediaUrl, type CmsService } from '@/lib/cms';

/** Image-topped bracket card for a CMS service. */
export default function ServiceCard({ service }: { service: CmsService }) {
  const image = mediaUrl(service.Image) ?? site.serviceFallbackImage;
  const href = service.Slug ? `/services/${service.Slug}` : '/contact';
  return (
    <Link href={href} className="group block h-full">
      <article className="dx-card dx-bracket dx-bracket-hover h-full flex flex-col overflow-hidden transition-shadow group-hover:shadow-[0_30px_60px_-30px_rgba(10,102,194,0.4)]">
        <div className="relative aspect-[16/10] bg-brand overflow-hidden">
          {image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          )}
          <div className="absolute inset-x-0 top-0 p-4 flex gap-2">
            {service.Category && (
              <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand">{service.Category}</span>
            )}
            {service.Badge && (
              <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-white">{service.Badge}</span>
            )}
          </div>
        </div>
        <div className="p-7 flex flex-col flex-1">
          <h3 className="text-xl font-bold text-ink">{service.Name}</h3>
          {service.Description && <p className="mt-2.5 text-[15px] text-muted leading-relaxed line-clamp-3">{service.Description}</p>}
          <span className="mt-auto pt-6 inline-flex items-center gap-2 font-semibold text-brand group-hover:gap-3 transition-all">
            View details <ArrowRight size={18} aria-hidden />
          </span>
        </div>
      </article>
    </Link>
  );
}
