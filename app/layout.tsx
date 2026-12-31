import { SiteAnalytics } from "../components/SiteAnalytics";
import type { Metadata } from "next";
import "./globals.css";

import Link from "next/link";
import { ProgressProvider } from "../components/ProgressProvider";
import { MobileNav } from "../components/MobileNav";
import { shareImage } from "../lib/ministry-public";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.voiceofjesusministry.net"),
  title: "Voice of Jesus Ministry",
  description:
    "Join Voice of Jesus Ministry for weekly Bible studies, biblical teaching, prayer, discipleship, and Christian resources.",
  keywords: [
    "Voice of Jesus Ministry",
    "Bible Study",
    "Christian Ministry",
    "Prayer",
    "Discipleship",
  ],
  // Title and description come from each page; pages that set their own openGraph add shareImage themselves.
  openGraph: { type: "website", siteName: "Voice of Jesus Ministry", locale: "en_US", images: [shareImage] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/ministry-media/ministry-mark-144.png", apple: "/icon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ProgressProvider>
          <header className="site-header">
            <div className="header-inner">
              <a className="brand" href="/" aria-label="Voice of Jesus Ministry home">
                <img src="/ministry-media/ministry-mark-144.png" width="72" height="72" alt="" />
                <span>
                  Voice of Jesus Ministry
                  <small>Hear His voice. Follow His Word.</small>
                </span>
              </a>
              <MobileNav label="Main navigation">
                <Link href="/donate">Donate</Link>
                <a href="/#feeding">Outreach</a>
                <a href="/#gallery">Media</a>
                <a href="/#bible-study"><span className="nav-wide">Bible Study</span><span className="nav-short">Study</span></a>
                <Link href="/resources"><span className="nav-wide">Resources</span><span className="nav-short">Resources</span></Link>
              </MobileNav>
            </div>
          </header>
          <main id="main" tabIndex={-1}>{children}</main>
          <footer className="site-footer">
            <span>Voice of Jesus Ministry Inc. · EIN 43-2759368</span>
            <div>
              <Link href="/bible-study">Bible studies</Link>
              <Link href="/bible-study/schedule">Schedule</Link>
              <Link href="/videos">Videos</Link>
              <Link href="/comics">Comics</Link>
              <Link href="/about">About</Link>
              <Link href="/team">Team</Link>
              <Link href="/gallery">Photos</Link>
              <Link href="/prayer">Prayer</Link>
              <Link href="/arcade">Games</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/tools">Study notes</Link>
              <Link href="/privacy">Privacy</Link>
              <a href="mailto:contact@voiceofjesusministry.net">Email us</a>
              <a href="https://github.com/Voice-of-Jesus-Ministry/website">
                Source & credits
              </a>
              <a href="https://www.youtube.com/@VoiceofJesusMinistry">YouTube ↗</a>
            </div>
          </footer>
        </ProgressProvider>
        <SiteAnalytics />
      </body>
    </html>
  );
}
