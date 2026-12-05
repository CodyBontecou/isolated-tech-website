"use client";

import { useT } from "@/components/i18n-provider";
import { SignOutButton } from "@/components/sign-out-button";
import { MobileSiteNav } from "@/components/mobile-site-nav";
import { BrandMark } from "@/components/brand-mark";
import { isFeatureEnabled } from "@/lib/feature-flags";

interface SiteNavUser {
  isAdmin?: boolean;
  isSeller?: boolean;
}

interface SiteNavProps {
  user: SiteNavUser | null;
  /** Current page identifier for highlighting active link */
  activePage?: "apps" | "work" | "hire" | "feedback" | "roadmap" | "changelog";
  /** Login redirect path (defaults to current page) */
  redirectPath?: string;
}

export function SiteNav({ user, activePage, redirectPath }: SiteNavProps) {
  const t = useT();
  const current = (page: SiteNavProps["activePage"]) =>
    activePage === page ? { "aria-current": "page" as const } : {};

  return (
    <nav className="nav" aria-label={t("nav.primaryLabel")}>
      <div className="nav__inner">
        <a href="/" className="nav__logo">
          <BrandMark />
          <span className="nav__wordmark">
            ISOLATED<span className="dot">.</span>TECH
          </span>
        </a>
        <div className="nav__links">
          <a href="/apps" {...current("apps")}>{t("nav.apps")}</a>
          <a href="/work" {...current("work")}>{t("nav.work")}</a>
          <a href="/changelog" {...current("changelog")}>{t("nav.updates")}</a>
          {user ? (
            <>
              {user.isAdmin && <a href="/admin">{t("nav.admin")}</a>}
              {isFeatureEnabled("sellerProgram") && user.isSeller && !user.isAdmin && <a href="/seller">{t("nav.seller")}</a>}
              <a href="/dashboard">{t("nav.dashboard")}</a>
              <SignOutButton />
            </>
          ) : (
            <a
              href={`/auth/login${redirectPath ? `?redirect=${redirectPath}` : ""}`}
              className="nav__pill"
            >
              {t("nav.signIn")}
            </a>
          )}
          <a href="/hire" className="nav__pill nav__pill--primary" {...current("hire")}>
            {t("nav.hire")}
          </a>
        </div>
        <MobileSiteNav isLoggedIn={!!user} isAdmin={!!user?.isAdmin} isSeller={!!user?.isSeller} />
      </div>
    </nav>
  );
}
