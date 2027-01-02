import { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/middleware";
import { getEnv } from "@/lib/cloudflare-context";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { canonicalAlternates } from "@/lib/sitemap";

export const metadata: Metadata = {
  title: "Hire us",
  description:
    "Hire ISOLATED.TECH, a software studio, to design and build your app or website. iOS, Android, Mac and the web.",
  alternates: canonicalAlternates("/hire"),
};

const INQUIRY_HREF = "mailto:cody@isolated.tech?subject=Freelance%20project";

const PROCESS = [
  {
    title: "Talk",
    body: "Email us what you want built, who it's for and when you need it.",
  },
  {
    title: "Plan",
    body: "We agree on what's included, the price and a timeline before we start.",
  },
  {
    title: "Build",
    body: "You see working versions early and often, and tell us what to change.",
  },
  {
    title: "Launch",
    body: "We put your website live, or get your app through store review.",
  },
];

export default async function HirePage() {
  const env = getEnv();
  const user = env ? await getCurrentUser(env) : null;

  return (
    <>
      <SiteNav user={user} activePage="hire" />

      <section className="hire-hero">
        <p className="hire-hero__label">FREELANCE</p>
        <h1 className="hire-hero__title">Hire us to build your app or website.</h1>
        <p className="hire-hero__subtitle">
          We&apos;re a software studio founded by Cody Bontecou, and we take on freelance projects. We build apps
          for iOS, Android, Mac and the web, and websites for businesses.
        </p>
        <div className="hire-hero__actions">
          <a href={INQUIRY_HREF} className="work-btn work-btn--primary">
            START A PROJECT
          </a>
          <Link href="/work" className="work-btn work-btn--ghost">
            SEE OUR WORK
          </Link>
        </div>
      </section>

      <section className="hire-section">
        <div className="hire-section__panel">
          <p className="hire-section__label">WHAT WE DO</p>
          <h2>Apps and websites</h2>
          <ul>
            <li>iPhone, iPad, Apple Watch, Mac and Android apps</li>
            <li>Web apps, with accounts, payments and APIs</li>
            <li>New websites and redesigns for businesses</li>
            <li>App Store and Google Play releases</li>
          </ul>
        </div>

        <div className="hire-section__panel">
          <p className="hire-section__label">WORKING WITH US</p>
          <h2>From first idea to launch</h2>
          <ul>
            <li>You always know what we&apos;re working on</li>
            <li>We handle both the design and the code</li>
            <li>We agree on the scope and price up front</li>
            <li>We run our own apps, so we know what happens after launch</li>
          </ul>
        </div>
      </section>

      <section className="hire-process" aria-label="How it works">
        <p className="hire-process__label">HOW IT WORKS</p>
        <div className="hire-process__grid">
          {PROCESS.map((step, index) => (
            <article key={step.title} className="hire-process__card">
              <span className="hire-process__index">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="work-cta">
        <p className="work-cta__label">START</p>
        <h2 className="work-cta__title">Have a project in mind?</h2>
        <p className="work-cta__text">
          Tell us what it should do, who it&apos;s for and when you need it. We&apos;ll reply with whether
          we&apos;re a good fit and what we&apos;d do first.
        </p>
        <div className="work-cta__actions">
          <a href={INQUIRY_HREF} className="work-btn work-btn--primary">
            EMAIL US
          </a>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
