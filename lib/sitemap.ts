import type { MetadataRoute } from "next";

export const SITE_URL = "https://isolated.tech";

/**
 * Absolute, self-referencing canonical URL for a page path, in the same form
 * as the sitemap: apex https host, no query string or fragment, and no
 * trailing slash except on the root ("https://isolated.tech/").
 * Query-string and filter variants (e.g. /feedback?app=x) point here too.
 */
export function canonicalUrl(path: string): string {
  let pathname = path.split(/[?#]/, 1)[0] || "/";
  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  if (pathname.length > 1) pathname = pathname.replace(/\/+$/, "") || "/";
  return `${SITE_URL}${pathname}`;
}

/** `alternates` for Next metadata with the page's self-referencing canonical. */
export function canonicalAlternates(path: string): { canonical: string } {
  return { canonical: canonicalUrl(path) };
}

/**
 * Store apps with public /apps/<slug> and /apps/<slug>/changelog pages.
 * Use the current D1 slug only: legacy slugs (e.g. isome, iso-me) 308 to it,
 * and Search Console reports redirecting sitemap URLs as "Page with redirect".
 */
export const SITEMAP_APPS = [
  { slug: "whereday", updatedAt: "2026-10-30" },
  { slug: "voxboard", updatedAt: "2026-02-20" },
  { slug: "syncmd", updatedAt: "2026-02-10" },
  { slug: "healthmd", updatedAt: "2026-02-01" },
  { slug: "imghost", updatedAt: "2026-02-10" },
] as const;

/**
 * Every URL here must be the final canonical URL and answer 200 directly:
 * https, apex host (www 308s to it), no query string, and exactly the page's
 * rel=canonical, which each page sets with canonicalAlternates() (the home
 * page's is "https://isolated.tech/"). tests/unit/canonical.test.ts checks it.
 * Login and other auth pages stay out: they are not search landing pages.
 */
export function buildSitemap(now: Date = new Date()): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/apps`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/work`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/hire`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const appPages: MetadataRoute.Sitemap = SITEMAP_APPS.flatMap((app) => [
    {
      url: `${SITE_URL}/apps/${app.slug}`,
      lastModified: new Date(app.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/apps/${app.slug}/changelog`,
      lastModified: new Date(app.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
  ]);

  return [...staticPages, ...appPages];
}
