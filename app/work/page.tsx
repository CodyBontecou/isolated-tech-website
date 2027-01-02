import { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/middleware";
import { getEnv } from "@/lib/cloudflare-context";
import { CLIENT_WORK, WORK_STATS } from "@/lib/client-work";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { canonicalAlternates } from "@/lib/sitemap";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Apps and websites designed, built and shipped by ISOLATED.TECH, for clients and as our own products.",
  alternates: canonicalAlternates("/work"),
};

export default async function WorkPage() {
  const env = getEnv();
  const user = env ? await getCurrentUser(env) : null;

  return (
    <>
      <SiteNav user={user} activePage="work" />

      <section className="work-hero">
        <div className="work-hero__inner">
          <p className="work-hero__label">SELECTED WORK</p>
          <h1 className="work-hero__title">Apps and websites we&apos;ve shipped.</h1>
          <p className="work-hero__subtitle">
            We design, build and run our own products, and we make websites for local
            businesses. Everything here is live, so you can try it yourself.
          </p>
          <div className="work-hero__actions">
            <Link href="/hire" className="work-btn work-btn--primary">
              HIRE US
            </Link>
            <a href="mailto:cody@isolated.tech" className="work-btn work-btn--ghost">
              EMAIL US
            </a>
          </div>
        </div>
        <div className="work-hero__stats" aria-label="Studio stats">
          <div className="work-hero__stat">
            <span className="work-hero__stat-number">{WORK_STATS.apps}</span>
            <span className="work-hero__stat-label">APPS BUILT</span>
          </div>
          <div className="work-hero__stat">
            <span className="work-hero__stat-number">{WORK_STATS.platforms}</span>
            <span className="work-hero__stat-label">PLATFORMS: IOS, ANDROID, MAC, WEB</span>
          </div>
          <div className="work-hero__stat">
            <span className="work-hero__stat-number">{WORK_STATS.deliveryModel}</span>
            <span className="work-hero__stat-label">UNDER ONE ROOF</span>
          </div>
        </div>
      </section>

      <section className="work-grid" aria-label="Case studies">
        {CLIENT_WORK.map((project) => (
          <article key={project.slug} className="work-card">
            <div className="work-card__media">
              <img src={project.previewImage} alt={`${project.client} website preview`} />
            </div>

            <div className="work-card__body">
              <p className="work-card__client">
                {project.client} · {project.kind === "client" ? "Client" : "Own product"}
              </p>
              <h2 className="work-card__headline">{project.headline}</h2>
              <p className="work-card__summary">{project.summary}</p>

              {(project.before && project.after) && (
                <div className="work-compare">
                  <div className="work-compare__item">
                    <img src={project.before.previewImage} alt={`${project.client} before redesign`} />
                    <span>{project.before.label}</span>
                  </div>
                  <a href={project.after.url} target="_blank" rel="noopener" className="work-compare__item">
                    <img src={project.after.previewImage} alt={`${project.client} after redesign`} />
                    <span>{project.after.label}</span>
                  </a>
                </div>
              )}

              <div className="work-card__meta">
                <div>
                  <h3>What we did</h3>
                  <p>{project.services.join(" · ")}</p>
                </div>
                <div>
                  <h3>Built with</h3>
                  <p>{project.stack.join(" · ")}</p>
                </div>
              </div>

              <ul className="work-card__outcomes">
                {project.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>

              <a href={project.primaryUrl} target="_blank" rel="noopener" className="work-card__link">
                See it live <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="work-cta">
        <p className="work-cta__label">WHAT&apos;S NEXT</p>
        <h2 className="work-cta__title">Want something built?</h2>
        <p className="work-cta__text">
          We&apos;re available for freelance projects. Tell us what you need and we&apos;ll tell you whether
          we&apos;re a good fit.
        </p>
        <div className="work-cta__actions">
          <Link href="/hire" className="work-btn work-btn--primary">HIRE US</Link>
          <a href="mailto:cody@isolated.tech" className="work-btn work-btn--ghost">cody@isolated.tech</a>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
