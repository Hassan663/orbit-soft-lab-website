import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import RevealObserver from "@/components/motion/RevealObserver";
import ScrollProgress from "@/components/motion/ScrollProgress";
import PageShell from "@/components/PageShell";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SHARE_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

// Self-hosted at build time by next/font.
const heading = Sora({ subsets: ["latin"], weight: ["600"], display: "swap", variable: "--font-heading" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, url: "/", siteName: SITE_NAME, type: "website", locale: "en_US", images: [{ url: SHARE_IMAGE, alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, images: [SHARE_IMAGE] },
};

export const viewport: Viewport = { themeColor: "#0B0B0B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        {/* without JavaScript nothing would start the entrances, so show everything */}
        <noscript>
          <style>{`.reveal,.stagger>*{opacity:1!important}.text-reveal .word>span{translate:none!important}`}</style>
        </noscript>
        <ScrollProgress />
        <PageShell>{children}</PageShell>
        <RevealObserver />
      </body>
    </html>
  );
}
