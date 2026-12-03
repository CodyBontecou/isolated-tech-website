import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Metadata } from "next";
import { MetadataHead, mergeMetadata, resolveModuleMetadata } from "vinext/shims/metadata";
import { SITEMAP_APPS, SITE_URL, buildSitemap, canonicalUrl } from "@/lib/sitemap";

/**
 * Minimal D1 stand-in for generateMetadata: every SELECT finds a published
 * row whose slug is the first bound value (the route's slug).
 */
function fakeDb() {
  const statement = (args: unknown[] = []) => {
    const row = {
      id: "sample-app-id",
      slug: String(args[0] ?? "sample"),
      name: "Sample App",
      tagline: "A sample app",
      description: "Sample description",
      platforms: '["ios"]',
      is_published: 1,
    };
    return {
      bind: (...next: unknown[]) => statement(next),
      first: async () => row,
      all: async () => ({ results: [row] }),
    };
  };
  return { prepare: () => statement() };
}

vi.mock("@/lib/cloudflare-context", () => {
  const env = { DB: fakeDb() };
  return { getEnv: () => env, getCloudflareContext: () => ({ env, ctx: {} }) };
});

type Module = { metadata?: Metadata; generateMetadata?: unknown };

const appSlugs = new Set<string>(SITEMAP_APPS.map((app) => app.slug));

/** The app/ page module that renders a sitemap path, and its route params. */
async function loadPage(pathname: string): Promise<{ page: Module; params: Record<string, string> }> {
  const staticPages: Record<string, () => Promise<Module>> = {
    "/": () => import("@/app/page"),
    "/apps": () => import("@/app/apps/page"),
    "/work": () => import("@/app/work/page"),
    "/hire": () => import("@/app/hire/page"),
    "/privacy": () => import("@/app/privacy/page"),
    "/terms": () => import("@/app/terms/page"),
  };
  if (staticPages[pathname]) return { page: await staticPages[pathname](), params: {} };

  const match = pathname.match(/^\/apps\/([^/]+)(\/changelog)?$/);
  if (match && appSlugs.has(match[1])) {
    const page = match[2] ? await import("@/app/apps/[slug]/changelog/page") : await import("@/app/apps/[slug]/page");
    return { page, params: { slug: match[1] } };
  }
  throw new Error(`No page module mapped for sitemap path ${pathname}; add it to loadPage()`);
}

/** Head markup vinext renders for a route: root layout metadata merged with the page's. */
async function renderHead(pathname: string): Promise<string> {
  const layout = (await import("@/app/layout")) as Module;
  const { page, params } = await loadPage(pathname);
  const list = [await resolveModuleMetadata(layout, {}), await resolveModuleMetadata(page, params)].filter(
    (meta) => meta != null
  );
  return renderToStaticMarkup(createElement(MetadataHead, { metadata: mergeMetadata(list) }));
}

function canonicals(html: string): string[] {
  return [...html.matchAll(/<link rel="canonical" href="([^"]*)"\/?>/g)].map((m) => m[1]);
}

const urls = buildSitemap(new Date("2026-12-03T00:00:00Z")).map((entry) => entry.url);

describe("rel=canonical", () => {
  it.each(urls)("%s has exactly one canonical, equal to its sitemap URL", async (url) => {
    const html = await renderHead(new URL(url).pathname);
    expect(canonicals(html)).toEqual([url]);
  });

  it("is absolute, apex, without query or fragment, and slash-free except on the root", () => {
    expect(canonicalUrl("/")).toBe(`${SITE_URL}/`);
    expect(canonicalUrl("")).toBe(`${SITE_URL}/`);
    expect(canonicalUrl("/apps")).toBe(`${SITE_URL}/apps`);
    expect(canonicalUrl("/apps/")).toBe(`${SITE_URL}/apps`);
    expect(canonicalUrl("apps")).toBe(`${SITE_URL}/apps`);
  });

  it("points query-string and filter variants at the clean URL", () => {
    expect(canonicalUrl("/feedback?app=healthmd")).toBe(`${SITE_URL}/feedback`);
    expect(canonicalUrl("/roadmap?app=voxboard#top")).toBe(`${SITE_URL}/roadmap`);
    expect(canonicalUrl("/?ref=x")).toBe(`${SITE_URL}/`);
  });
});
