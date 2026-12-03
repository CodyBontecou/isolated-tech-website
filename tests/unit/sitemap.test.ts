import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { SITE_URL, buildSitemap } from "@/lib/sitemap";
import { wheredayRedirect } from "@/lib/whereday-redirects";

const urls = buildSitemap(new Date("2026-12-03T00:00:00Z")).map((entry) => entry.url);

describe("sitemap", () => {
  it("is what /sitemap.xml serves", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual(urls);
  });

  it("lists only https apex URLs without queries or fragments", () => {
    for (const url of urls) {
      const parsed = new URL(url);
      expect(parsed.origin, url).toBe(SITE_URL);
      expect(parsed.search, url).toBe("");
      expect(parsed.hash, url).toBe("");
      // Only the root keeps its slash; others would differ from the canonical route.
      if (parsed.pathname !== "/") expect(parsed.pathname.endsWith("/"), url).toBe(false);
    }
  });

  it("has no URL the worker redirects (Search Console: Page with redirect)", () => {
    for (const url of urls) {
      for (const method of ["GET", "HEAD"]) {
        expect(wheredayRedirect(new Request(url, { method })), `${method} ${url}`).toBeNull();
      }
    }
  });

  it("matches the home page's rel=canonical", () => {
    expect(urls).toContain(`${SITE_URL}/`);
    expect(urls).not.toContain(SITE_URL);
  });

  it("leaves out legacy app slugs, auth pages and robots-disallowed paths", () => {
    const rules = [robots().rules].flat();
    const disallowed = rules.flatMap((rule) => [rule?.disallow ?? []].flat());
    for (const url of urls) {
      const path = new URL(url).pathname;
      expect(path, url).not.toMatch(/\/(isome|iso-me)(\/|$)/);
      expect(path.startsWith("/auth/"), url).toBe(false);
      for (const prefix of disallowed) expect(path.startsWith(prefix), url).toBe(false);
    }
  });

  it("has no duplicates", () => {
    expect(new Set(urls).size).toBe(urls.length);
  });
});
