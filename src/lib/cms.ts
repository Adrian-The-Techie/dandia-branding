/**
 * Strapi helpers. Every CMS field is optional: pages merge what the CMS returns over the
 * built-in copy in `src/site.ts`, so an empty or unreachable CMS still renders a full page.
 */

export const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export interface CmsMedia { url: string; alternativeText?: string | null }

export interface CmsHero {
  Title?: string;
  Subtitle?: string;
  BackgroundImage?: CmsMedia | null;
  Eyebrow?: string | null;
  Highlight?: string | null;
  PrimaryCtaLabel?: string | null;
  PrimaryCtaUrl?: string | null;
  SecondaryCtaLabel?: string | null;
  SecondaryCtaUrl?: string | null;
  Stats?: { Value: string; Label: string }[];
}

export interface CmsService {
  id: number;
  documentId?: string;
  Name: string;
  Slug?: string;
  Category?: string | null;
  Price?: string | null;
  Description?: string | null;
  Image?: CmsMedia | null;
  Badge?: string | null;
  Featured?: boolean | null;
  Order?: number | null;
}

/** Strapi returns absolute URLs for S3 (presigned) and relative ones for local uploads. */
export function mediaUrl(media?: CmsMedia | null): string | undefined {
  const url = media?.url;
  if (!url) return undefined;
  return /^https?:\/\//.test(url) ? url : `${STRAPI_URL}${url}`;
}

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${STRAPI_URL}${path}`);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch (err) {
    console.error(`CMS request failed: ${path}`, err);
    return null;
  }
}

export async function fetchHero(platform: string): Promise<CmsHero | null> {
  const json = await getJson<{ data?: CmsHero[] }>(
    `/api/hero-sections?filters[Platform][$eq]=${platform}&populate=*&pagination[limit]=1`,
  );
  return json?.data?.[0] ?? null;
}

export async function fetchServices(platform: string): Promise<CmsService[]> {
  const json = await getJson<{ data?: CmsService[] }>(
    `/api/services?filters[Platform][$eq]=${platform}&populate=*&pagination[limit]=100`,
  );
  const items = json?.data ?? [];
  return [...items].sort((a, b) => (a.Order ?? 999) - (b.Order ?? 999));
}

export async function fetchService(slug: string): Promise<CmsService | null> {
  const json = await getJson<{ data?: CmsService[] }>(
    `/api/services?filters[Slug][$eq]=${encodeURIComponent(slug)}&populate=*&pagination[limit]=1`,
  );
  return json?.data?.[0] ?? null;
}

export async function sendEnquiry(platform: string, v: { name: string; email: string; subject: string; message: string }) {
  const res = await fetch(`${STRAPI_URL}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: { Name: v.name, Email: v.email, Subject: v.subject, Message: v.message, Platform: platform },
    }),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, error: (data?.error?.message as string | undefined) };
}
