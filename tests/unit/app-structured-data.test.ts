import { describe, expect, it } from "vitest";
import type { UnifiedReview } from "@/components/app-page/types";
import { MAX_JSON_LD_REVIEWS, buildAppJsonLd, serializeJsonLd } from "@/lib/app-structured-data";

const base = {
  name: "Health.md",
  slug: "healthmd",
  tagline: "Apple Health → Markdown",
  iconUrl: "https://isolated.tech/apps/healthmd/icon",
  platforms: ["ios"],
  isFree: true,
  minPriceCents: 0,
};

function review(overrides: Partial<UnifiedReview> = {}): UnifiedReview {
  return {
    id: "r1",
    rating: 5,
    title: "Great",
    body: "Works well",
    created_at: "2026-11-01T12:00:00Z",
    author_name: "sample-user",
    author_image: null,
    source: "app_store",
    ...overrides,
  };
}

describe("app page structured data", () => {
  it("uses each app's own category instead of a blanket developer category", () => {
    expect(buildAppJsonLd(base).applicationCategory).toBe("HealthApplication");
    expect(buildAppJsonLd({ ...base, slug: "whereday" }).applicationCategory).toBe("TravelApplication");
    expect(buildAppJsonLd({ ...base, slug: "syncmd" }).applicationCategory).toBe("DeveloperApplication");
  });

  it("leaves the category out for apps without a known one", () => {
    const jsonLd = buildAppJsonLd({ ...base, slug: "unknown-app" });
    expect(jsonLd.applicationCategory).toBeUndefined();
    expect(JSON.parse(serializeJsonLd(jsonLd))).not.toHaveProperty("applicationCategory");
  });

  it("lists every store platform the app runs on", () => {
    expect(buildAppJsonLd({ ...base, platforms: ["ios"] }).operatingSystem).toBe("iOS");
    expect(buildAppJsonLd({ ...base, platforms: ["macos"] }).operatingSystem).toBe("macOS");
    expect(buildAppJsonLd({ ...base, platforms: ["ios", "macos"] }).operatingSystem).toBe("iOS, macOS");
    expect(buildAppJsonLd({ ...base, platforms: [] }).operatingSystem).toBeUndefined();
  });

  it("is a SoftwareApplication without ratings when the app has no reviews", () => {
    const jsonLd = buildAppJsonLd({ ...base, reviewStats: { avg_rating: null, review_count: 0 }, reviews: [] });
    expect(jsonLd["@type"]).toBe("SoftwareApplication");
    expect(jsonLd).not.toHaveProperty("aggregateRating");
    expect(jsonLd).not.toHaveProperty("review");
    expect(jsonLd.offers).toMatchObject({ "@type": "Offer", price: 0, priceCurrency: "USD" });
  });

  it("adds no ratings when stats are missing, even with reviews", () => {
    const jsonLd = buildAppJsonLd({ ...base, reviewStats: null, reviews: [review()] });
    expect(jsonLd).not.toHaveProperty("aggregateRating");
    expect(jsonLd).not.toHaveProperty("review");
  });

  it("uses the real review stats, rounded like the on-page summary", () => {
    const jsonLd = buildAppJsonLd({
      ...base,
      reviewStats: { avg_rating: 4.666666, review_count: 3 },
      reviews: [review({ id: "a", rating: 5 }), review({ id: "b", rating: 5 }), review({ id: "c", rating: 4 })],
    });
    expect(jsonLd.aggregateRating).toEqual({
      "@type": "AggregateRating",
      ratingValue: 4.7,
      ratingCount: 3,
      reviewCount: 3,
      bestRating: 5,
      worstRating: 1,
    });
  });

  it("marks up the shown reviews with author, date and rating", () => {
    const jsonLd = buildAppJsonLd({
      ...base,
      reviewStats: { avg_rating: 4, review_count: 2 },
      reviews: [review({ rating: 4, author_name: "  " }), review({ id: "r2", title: null, body: null })],
    });
    expect(jsonLd.review).toEqual([
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Anonymous" },
        datePublished: "2026-11-01",
        name: "Great",
        reviewBody: "Works well",
        reviewRating: { "@type": "Rating", ratingValue: 4, bestRating: 5, worstRating: 1 },
      },
      {
        "@type": "Review",
        author: { "@type": "Person", name: "sample-user" },
        datePublished: "2026-11-01",
        name: undefined,
        reviewBody: undefined,
        reviewRating: { "@type": "Rating", ratingValue: 5, bestRating: 5, worstRating: 1 },
      },
    ]);
  });

  it("caps the number of marked-up reviews but keeps the full count", () => {
    const reviews = Array.from({ length: 8 }, (_, i) => review({ id: `r${i}` }));
    const jsonLd = buildAppJsonLd({ ...base, reviewStats: { avg_rating: 5, review_count: 8 }, reviews });
    expect(jsonLd.review).toHaveLength(MAX_JSON_LD_REVIEWS);
    expect(jsonLd.aggregateRating).toMatchObject({ reviewCount: 8 });
  });

  it("escapes < so review text cannot close the script tag", () => {
    const jsonLd = buildAppJsonLd({
      ...base,
      reviewStats: { avg_rating: 5, review_count: 1 },
      reviews: [review({ body: "</script><script>alert(1)</script>" })],
    });
    const html = serializeJsonLd(jsonLd);
    expect(html).not.toContain("</script");
    expect(JSON.parse(html)).toEqual(JSON.parse(JSON.stringify(jsonLd)));
  });
});
