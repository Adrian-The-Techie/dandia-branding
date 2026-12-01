'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, Menu, MessageCircle, X } from 'lucide-react';
import { site } from '@/site';
import BrandLogo from './ui/BrandLogo';
import SmartLink from './ui/SmartLink';
import { whatsappHref } from './ui/whatsapp';

/** Utility bar + sticky header, same layout as the SMS site's header. */
export default function SiteHeader() {
  const { contact, nav, menu: dropdown, headerCta, utilityLink } = site;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setMenu(false);
  }

  const isActive = (href: string) =>
    href.startsWith('#') ? false : href === '/' ? pathname === '/' : pathname.startsWith(href);
  const openMenu = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setMenu(true); };
  const closeMenuSoon = () => { closeTimer.current = setTimeout(() => setMenu(false), 120); };

  return (
    <>
      {/* Utility bar */}
      <div className="hidden md:block bg-brand-900 text-white/75 text-[13px]">
        <div className="dx-container flex items-center justify-between h-10">
          <div className="flex items-center gap-6">
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
              <Mail size={14} aria-hidden /> {contact.email}
            </a>
            {contact.whatsapp && (
              <a href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white transition-colors">
                <MessageCircle size={14} aria-hidden /> WhatsApp
              </a>
            )}
            <span className="inline-flex items-center gap-2"><MapPin size={14} aria-hidden /> {contact.address}</span>
          </div>
          {utilityLink && (
            <SmartLink href={utilityLink.href} className="inline-flex items-center gap-1 hover:text-white transition-colors">
              {utilityLink.label} <ArrowUpRight size={13} aria-hidden />
            </SmartLink>
          )}
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_10px_30px_-14px_rgba(15,23,42,0.25)]' : 'shadow-[0_1px_0_rgba(15,23,42,0.08)]'
        }`}
      >
        <nav className="dx-container relative flex items-center justify-between h-18 lg:h-20" aria-label="Main">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
            <BrandLogo compact />
          </Link>

          <ul className="hidden lg:flex items-center gap-1 text-[15px] font-medium">
            {nav.map(l => {
              const active = isActive(l.href);
              const cls = `inline-flex items-center gap-1 px-3.5 py-2 rounded-full transition-colors ${
                active ? 'text-brand bg-brand-50' : 'text-ink/80 hover:text-brand hover:bg-brand-50'
              }`;
              if (dropdown?.under !== l.label) {
                return (
                  <li key={l.href}>
                    <SmartLink href={l.href} className={cls} aria-current={active ? 'page' : undefined}>{l.label}</SmartLink>
                  </li>
                );
              }
              return (
                <li key={l.href} onMouseEnter={openMenu} onMouseLeave={closeMenuSoon}>
                  <div className="flex items-center">
                    <SmartLink href={l.href} className={cls}>{l.label}</SmartLink>
                    <button
                      type="button"
                      onClick={() => setMenu(m => !m)}
                      aria-expanded={menu}
                      aria-controls="nav-menu"
                      aria-label={`Show ${l.label.toLowerCase()}`}
                      className="-ml-2 p-1.5 rounded-full text-ink/60 hover:text-brand"
                    >
                      <ChevronDown size={16} className={`transition-transform ${menu ? 'rotate-180' : ''}`} aria-hidden />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <SmartLink href={headerCta.href} className="hidden sm:inline-flex dx-btn dx-btn-primary dx-btn-sm">
              {headerCta.label} <ArrowRight size={16} className="dx-arrow" aria-hidden />
            </SmartLink>
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center size-11 rounded-full border border-line text-ink hover:text-brand hover:border-brand transition-colors"
              onClick={() => setOpen(o => !o)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Dropdown */}
          {dropdown && menu && (
            <div
              id="nav-menu"
              onMouseEnter={openMenu}
              onMouseLeave={closeMenuSoon}
              onKeyDown={e => { if (e.key === 'Escape') setMenu(false); }}
              className="hidden lg:block absolute left-1/2 top-full -translate-x-1/2 pt-2 w-[34rem]"
            >
              <div className="dx-card p-3 shadow-[0_30px_70px_-25px_rgba(15,23,42,0.35)]">
                <ul className="grid gap-1">
                  {dropdown.items.map(s => (
                    <li key={s.href}>
                      <SmartLink href={s.href} className="group flex gap-3.5 rounded-xl p-3 hover:bg-brand-50 transition-colors">
                        <span className="dx-icon size-11 group-hover:bg-brand group-hover:text-white transition-colors"><s.icon size={20} aria-hidden /></span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5 font-semibold text-ink">
                            {s.title} <ArrowUpRight size={14} className="text-muted" aria-hidden />
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-muted">{s.description}</span>
                        </span>
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </nav>

        {open && (
          <div id="mobile-nav" className="lg:hidden border-t border-line bg-white max-h-[calc(100vh-4.5rem)] overflow-y-auto">
            <div className="dx-container py-4 flex flex-col">
              {nav.map(l => (
                <div key={l.href} className="border-b border-line last:border-0">
                  <SmartLink href={l.href} onClick={() => setOpen(false)} aria-current={isActive(l.href) ? 'page' : undefined}
                     className={`block py-3 font-medium ${isActive(l.href) ? 'text-brand' : 'text-ink/85 hover:text-brand'}`}>
                    {l.label}
                  </SmartLink>
                  {dropdown?.under === l.label && (
                    <div className="pb-3 pl-4 flex flex-col gap-2.5">
                      {dropdown.items.map(s => (
                        <SmartLink key={s.href} href={s.href} className="text-[15px] text-muted hover:text-brand">{s.title}</SmartLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4">
                <SmartLink href={headerCta.href} onClick={() => setOpen(false)} className="dx-btn dx-btn-primary w-full">{headerCta.label}</SmartLink>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
