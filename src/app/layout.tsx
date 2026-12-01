import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], display: 'swap', variable: '--font-outfit' });

export const metadata: Metadata = {
  title: { default: 'Dandia Branding', template: '%s — Dandia Branding' },
  description: 'Brand identity, campaigns and content from Dandia Holdings.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${outfit.className}`}>
      <body>
        <div className="min-h-screen flex flex-col bg-white font-sans text-ink">
          <SiteHeader />
          <main className="flex-grow">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
