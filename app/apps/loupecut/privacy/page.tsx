import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { canonicalAlternates } from "@/lib/sitemap";

// A page of its own rather than the apps table: the App Store needs this link
// before Loupecut is listed here, and /apps/[slug]/privacy only serves listed apps.
export const metadata: Metadata = {
  title: "Privacy Policy for Loupecut",
  description: "Privacy policy for the Loupecut app for iPhone and iPad.",
  alternates: canonicalAlternates("/apps/loupecut/privacy"),
};

export default function LoupecutPrivacyPage() {
  return (
    <>
      <SiteNav user={null} />

      <main className="legal-page">
        <article className="legal-card">
          <p className="legal-eyebrow">LOUPECUT</p>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-updated">Last updated: December 29, 2026</p>

          <section className="legal-section">
            <h2>The short version</h2>
            <p>
              Loupecut edits your recordings on your iPhone or iPad. We don&apos;t collect any data from the app. It has
              no accounts, no ads, no analytics and no tracking.
            </p>
          </section>

          <section className="legal-section">
            <h2>Your projects and recordings</h2>
            <p>
              Opening a project makes a copy inside the app. That copy, your edits, and any voice-overs, pictures or music
              you add stay on your device and are never sent to us. Deleting a project, or the app, removes them. If you
              back up your device, they may be part of that backup.
            </p>
            <p>A video leaves the app only when you save it to Photos or share it.</p>
          </section>

          <section className="legal-section">
            <h2>Permissions</h2>
            <p>Loupecut asks for these only when you use the feature that needs them:</p>
            <ul>
              <li>
                <strong>Microphone:</strong> to record voice-overs, which are stored on your device.
              </li>
              <li>
                <strong>Speech recognition:</strong> to turn the speech in a recording into captions. This runs on your
                device. Your device may download a language model from Apple the first time.
              </li>
              <li>
                <strong>Photos:</strong> to save the videos you export. The app can add to your library but can&apos;t
                look through it. When you choose a background picture, it receives only the one you pick.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Purchases</h2>
            <p>
              Apple handles payment, and we never see your payment details or your name. The app asks the App Store
              whether you&apos;ve bought the unlock. Apple gives us sales reports that don&apos;t identify you.
            </p>
          </section>

          <section className="legal-section">
            <h2>Crash reports</h2>
            <p>
              If you&apos;ve chosen in iOS Settings to share analytics with app developers, Apple may send us crash and
              usage reports. They don&apos;t identify you and don&apos;t contain your projects.
            </p>
          </section>

          <section className="legal-section">
            <h2>Children</h2>
            <p>Loupecut doesn&apos;t collect information from anyone, including children.</p>
          </section>

          <section className="legal-section">
            <h2>Changes and contact</h2>
            <p>If this policy changes, we&apos;ll post the new version here with a new date.</p>
            <p>
              Loupecut is made by ISOTECH LLC. Send questions to{" "}
              <a href="mailto:cody@isolated.tech">cody@isolated.tech</a>.
            </p>
          </section>
        </article>
      </main>
    </>
  );
}
