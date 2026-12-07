import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { NavLinks, NavList } from "@/components/NavLinks";
import { MastheadContours } from "@/components/Contours";
import "./globals.css";

const inter = Inter({ variable: "--font-sans", subsets: ["latin"] });
const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://indiamyanmarobserver.org"),
  title: {
    default: "India Myanmar Observer",
    template: "%s · India Myanmar Observer",
  },
  description:
    "Border, trade, policy and people across the India–Myanmar frontier. A neutral, source-linked daily monitor.",
  openGraph: {
    siteName: "India Myanmar Observer",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header className="masthead">
          <MastheadContours />
          <div className="wrap topbar">
            <span>
              <strong>AI-powered pilot</strong> · about 20–30% human review
            </span>
            <span>Every item links to its source · places shown at town level only</span>
          </div>
          <div className="wrap mast-row">
            <Link href="/" className="brand">
              <span className="brand-name serif">India Myanmar Observer</span>
              <span className="brand-tag serif">Covering the Western Range of Myanmar</span>
            </Link>
            <Suspense fallback={<NavList pathname={null} />}>
              <NavLinks />
            </Suspense>
          </div>
        </header>
        <main id="main" className="wrap main">
          {children}
        </main>
        <footer className="site-footer">
          <div className="wrap footer-row">
            <div>
              <div className="serif footer-name">India Myanmar Observer</div>
              <div>indiamyanmarobserver.org · AI-powered pilot, about 20–30% human review</div>
              <div className="footer-quiet">
                Places shown at town level only · corrections are dated
              </div>
            </div>
            <nav aria-label="Footer" className="footer-links">
              <Link href="/about">About</Link>
              <Link href="/about#rules">Editorial rules</Link>
              <Link href="/feedback">Feedback</Link>
            </nav>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
