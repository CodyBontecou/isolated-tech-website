"use client";

import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { BrandMark } from "./brand-mark";
import { useT } from "@/components/i18n-provider";
import { isFeatureEnabled } from "@/lib/feature-flags";

interface SiteFooterProps {
  showTagline?: boolean;
}

export function SiteFooter({ showTagline = true }: SiteFooterProps) {
  const t = useT();
  return (
    <footer className="store-footer">
      <div className="store-footer__main frame">
        <div className="store-footer__brand">
          <span className="store-footer__logo">
            <BrandMark size={18} />
            <span>
              ISOLATED<span className="dot">.</span>TECH
            </span>
          </span>
          {showTagline && (
            <span className="store-footer__tagline">{t("footer.tagline")}</span>
          )}
        </div>
        <div className="store-footer__links">
          <div className="store-footer__group">
            <span className="store-footer__heading">{t("footer.product")}</span>
            <Link href="/apps">{t("footer.apps")}</Link>
            <Link href="/changelog">{t("footer.updates")}</Link>
            {isFeatureEnabled("sellerProgram") && <Link href="/seller">{t("footer.sell")}</Link>}
          </div>
          <div className="store-footer__group">
            <span className="store-footer__heading">{t("footer.studio")}</span>
            <Link href="/work">{t("footer.clientWork")}</Link>
            <Link href="/hire">{t("footer.hire")}</Link>
            <a href="/help">{t("footer.help")}</a>
          </div>
          <div className="store-footer__group">
            <span className="store-footer__heading">{t("footer.social")}</span>
            <a href="https://instagram.com/isolated.tech" target="_blank" rel="noopener">
              Instagram
            </a>
            <a href="https://tiktok.com/@isolated.tech" target="_blank" rel="noopener">
              TikTok
            </a>
          </div>
        </div>
      </div>
      <div className="store-footer__bottom frame">
        <span className="store-footer__copy">© 2026 ISOLATED.TECH · Operated by ISOTECH LLC</span>
        <div className="store-footer__legal">
          <Link href="/privacy">{t("footer.privacy")}</Link>
          <Link href="/terms">{t("footer.terms")}</Link>
          <a href="mailto:cody@isolated.tech">{t("footer.contact")}</a>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
