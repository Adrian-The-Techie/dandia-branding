import { ArrowUpRight, Palette, Sparkles, Terminal } from 'lucide-react';
import { site } from '@/site';

/**
 * Hero visual when the CMS has no image. Like the SMS site's phone mock, it shows the
 * kind of work the site offers rather than claiming any figures.
 */
export default function HeroArt({ kind }: { kind: 'code' | 'brand' | 'group' }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-brand-700 to-brand-900 p-8">
      <div className="absolute inset-0 dx-dots" aria-hidden />
      {kind === 'code' && <CodeWindow />}
      {kind === 'brand' && <BrandBoard />}
      {kind === 'group' && <GroupTiles />}
    </div>
  );
}

function CodeWindow() {
  const lines: [string, string][] = [
    ['text-accent', 'export async function launch() {'],
    ['text-white/85', '  const app = await build({'],
    ['text-white/60', "    stack: ['Next.js', 'React'],"],
    ['text-white/60', "    cloud: 'AWS · GCP · Azure',"],
    ['text-white/85', '  });'],
    ['text-white/85', '  return app.deploy();'],
    ['text-accent', '}'],
  ];
  return (
    <div className="relative w-full max-w-sm rounded-2xl bg-ink/80 ring-1 ring-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
        <span className="size-2.5 rounded-full bg-accent" /><span className="size-2.5 rounded-full bg-white/30" /><span className="size-2.5 rounded-full bg-white/30" />
        <span className="ml-3 inline-flex items-center gap-1.5 text-xs text-white/55"><Terminal size={13} aria-hidden /> app.ts</span>
      </div>
      <pre className="px-5 py-5 text-[13px] leading-7 font-mono">
        {lines.map(([c, t], i) => <div key={i} className={c}>{t}</div>)}
      </pre>
    </div>
  );
}

function BrandBoard() {
  return (
    <div className="relative w-full max-w-sm grid grid-cols-2 gap-3">
      <div className="col-span-2 rounded-2xl bg-white p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Typeface</p>
        <p className="mt-2 text-5xl font-bold tracking-tight text-ink">Aa</p>
        <p className="mt-1 text-sm text-muted">Outfit · Bold / Medium</p>
      </div>
      <div className="rounded-2xl bg-accent p-5 text-white aspect-square flex flex-col justify-end">
        <Palette size={22} aria-hidden />
        <p className="mt-3 text-sm font-semibold">#E12228</p>
      </div>
      <div className="rounded-2xl bg-white/15 ring-1 ring-white/20 p-5 text-white aspect-square flex flex-col justify-end">
        <Sparkles size={22} aria-hidden />
        <p className="mt-3 text-sm font-semibold">#0A66C2</p>
      </div>
    </div>
  );
}

function GroupTiles() {
  const items = site.menu?.items ?? [];
  return (
    <ul className="relative w-full max-w-sm space-y-3">
      {items.map((m, i) => (
        <li key={m.href} className={`rounded-2xl px-5 py-4 flex items-center gap-4 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)] ${
          i === 1 ? 'bg-accent text-white ml-6' : i === 2 ? 'bg-white/15 text-white ml-12 ring-1 ring-white/15' : 'bg-white text-ink'
        }`}>
          <span className={`size-10 rounded-xl grid place-items-center shrink-0 ${i === 0 ? 'bg-brand text-white' : 'bg-white/15'}`}>
            <m.icon size={18} aria-hidden />
          </span>
          <span className="font-semibold">{m.title}</span>
          <ArrowUpRight size={16} className="ml-auto opacity-70" aria-hidden />
        </li>
      ))}
    </ul>
  );
}
