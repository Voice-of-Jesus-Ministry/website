import { SiteAnalytics } from "../components/SiteAnalytics";
import type { Metadata } from "next";
import "./globals.css";

import Link from "next/link";
import { ProgressProvider } from "../components/ProgressProvider";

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
              <nav aria-label="Main navigation">
                <Link href="/team"><span className="nav-wide">Our Team</span><span className="nav-short">Team</span></Link>
                <Link href="/bible-study"><span className="nav-wide">Bible Study</span><span className="nav-short">Study</span></Link>
                <a href="/#ministry-media">Media</a>
                <Link href="/arcade">Arcade</Link>
                <Link href="/blog">Blog</Link>
                <Link href="/donate">Give</Link>
                <Link href="/account" className="nav-mobile-progress">Progress</Link>
              </nav>
              <Link href="/account" className="guest-badge">
                Progress
              </Link>
            </div>
          </header>
          <main id="main" tabIndex={-1}>{children}</main>
          <footer className="site-footer">
            <span>Voice of Jesus Ministry</span>
            <div>
              <Link href="/bible-study/schedule">Schedule</Link>
              <Link href="/videos">Videos</Link>
              <Link href="/comics">Comics</Link>
              <Link href="/about">About</Link>
              <Link href="/prayer">Prayer</Link>
              <Link href="/donate">Support</Link>
              <Link href="/tools">Study notes</Link>
              <Link href="/privacy">Privacy</Link>
              <a href="https://github.com/Voice-of-Jesus-Ministry/website">
                Source & credits
              </a>
              <a href="https://youtube.com/@voiceofjesusnetwork">YouTube ↗</a>
            </div>
          </footer>
        </ProgressProvider>
        <SiteAnalytics />
      </body>
    </html>
  );
}
