import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { site } from '@/site';
import BrandLogo from './ui/BrandLogo';
import SmartLink from './ui/SmartLink';
import { whatsappHref } from './ui/whatsapp';

/** Dark dotted footer, same layout as the SMS site's footer. */
export default function SiteFooter() {
  const { contact, nav, menu } = site;
  return (
    <footer className="relative bg-brand-900 text-white/70 overflow-hidden">
      <div className="absolute inset-0 dx-dots opacity-60" aria-hidden />
      <div className="absolute -left-40 -bottom-56 size-[34rem] rounded-full border-[60px] border-white/[0.04]" aria-hidden />

      <div className="relative dx-container pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo onDark />
            <p className="mt-6 max-w-sm leading-relaxed">{site.tagline}</p>
            {contact.whatsapp && (
              <a href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer"
                 className="mt-6 dx-btn dx-btn-outline-light dx-btn-sm">
                <MessageCircle size={16} aria-hidden /> Chat on WhatsApp
              </a>
            )}
          </div>

          <FooterCol title="Company" className="lg:col-span-3">
            {nav.map(l => (
              <li key={l.href}><SmartLink href={l.href} className="hover:text-white transition-colors">{l.label}</SmartLink></li>
            ))}
            {menu?.items.map(m => (
              <li key={m.href}><SmartLink href={m.href} className="hover:text-white transition-colors">{m.title}</SmartLink></li>
            ))}
          </FooterCol>

          <FooterCol title="Talk to us" className="lg:col-span-4">
            <li><a href={`mailto:${contact.email}`} className="inline-flex gap-2.5 hover:text-white transition-colors break-all"><Mail size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />{contact.email}</a></li>
            {contact.whatsapp && (
              <li><a href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2.5 hover:text-white transition-colors"><MessageCircle size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />+{contact.whatsapp}</a></li>
            )}
            <li className="inline-flex gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />{contact.address}</li>
          </FooterCol>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-sm text-white/55">
          <p>© {new Date().getFullYear()} Dandia Holdings Ltd. All rights reserved.</p>
          <p>{site.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h3 className="text-white font-semibold text-base">{title}</h3>
      <ul className="mt-5 space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}
