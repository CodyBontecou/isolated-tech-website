import type { UnifiedReview } from "@/components/app-page/types";

/** Most recent reviews to mark up; all of them are visible in the page's Reviews tab. */
export const MAX_JSON_LD_REVIEWS = 5;

export interface AppJsonLdInput {
  name: string;
  slug: string;
  tagline?: string | null;
  description?: string | null;
  iconUrl?: string | null;
  platforms: string[];
  isFree: boolean;
  minPriceCents: number;
  /** Same stats the Reviews tab summary shows (site reviews + synced App Store reviews). */
  reviewStats?: { avg_rating: number | null; review_count: number } | null;
  /** Same reviews the Reviews tab lists, most recent first. */
  reviews?: UnifiedReview[];
}

function isoDate(value: string): string | undefined {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10);
}

/**
 * schema.org SoftwareApplication for an app page.
 *
 * aggregateRating and review come only from real reviews shown on the page
 * (approved site reviews and App Store Connect reviews). With none, both are
 * left out: never invent ratings to silence Search Console warnings.
 */
export function buildAppJsonLd(input: AppJsonLdInput): Record<string, unknown> {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: input.name,
    description: input.tagline || input.description?.slice(0, 160),
    applicationCategory: "DeveloperApplication",
    operatingSystem: input.platforms.includes("ios") ? "iOS" : "macOS",
    offers: {
      "@type": "Offer",
      price: input.isFree ? 0 : (input.minPriceCents / 100).toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    image: input.iconUrl || undefined,
    url: `https://isolated.tech/apps/${input.slug}`,
    publisher: {
      "@type": "Organization",
      name: "Isolated Tech",
      url: "https://isolated.tech",
    },
  };

  const reviews = (input.reviews ?? []).filter(
    (r) => Number.isFinite(r.rating) && r.rating >= 1 && r.rating <= 5,
  );
  const stats = input.reviewStats;
  const avg = stats?.avg_rating;
  if (stats && stats.review_count > 0 && typeof avg === "number" && Number.isFinite(avg) && reviews.length > 0) {
    jsonLd.aggregateRating = {
      "@type": "AggregateRating",
      // Rounded like the on-page summary so the markup matches what visitors see.
      ratingValue: Math.round(avg * 10) / 10,
      ratingCount: stats.review_count,
      reviewCount: stats.review_count,
      bestRating: 5,
      worstRating: 1,
    };
    jsonLd.review = reviews.slice(0, MAX_JSON_LD_REVIEWS).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author_name?.trim() || "Anonymous" },
      datePublished: isoDate(r.created_at),
      name: r.title || undefined,
      reviewBody: r.body || undefined,
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
    }));
  }

  return jsonLd;
}

/**
 * JSON for an inline <script type="application/ld+json">. Escapes "<" so
 * user-written review text can't close the script tag (e.g. "</script>").
 */
export function serializeJsonLd(jsonLd: unknown): string {
  return JSON.stringify(jsonLd).replace(/</g, "\\u003c");
}
