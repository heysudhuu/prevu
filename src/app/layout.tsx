import type { Metadata } from "next";
import Script from "next/script";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_NEW_SITE_URL ||
  "https://prevutech.in"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "Prevu | BE-CSE Exam Resources",
    template: "%s | Prevu",
  },
  description: "Student-run repository of Previous Year Questions (PYQs), study notes, CBT Arena & Open Elective MCQ banks, SGPA/CGPA calculator, and exam-pattern references for BE-CSE at Chandigarh University.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/images/prevu-icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/images/prevu-icon.svg",
    apple: "/images/prevu-icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Prevu",
    title: "Prevu | BE-CSE Exam Resources & CBT Arena",
    description: "Student-run repository of Previous Year Questions (PYQs), study notes, reappear guides, interactive CBT mock tests, and CU SGPA/CGPA calculator for BE-CSE at Chandigarh University.",
    images: [
      {
        url: "/images/prevu-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Prevu — BE-CSE Exam Resources & CBT Arena",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prevu | BE-CSE Exam Resources & CBT Arena",
    description: "Student-run repository of Previous Year Questions (PYQs), study notes, reappear guides, interactive CBT mock tests, and CU SGPA/CGPA calculator for BE-CSE at Chandigarh University.",
    images: ["/images/prevu-logo.jpg"],
  },
};

import { Analytics } from "@vercel/analytics/next";
import { SiteAnalyticsTracker } from "@/components/analytics/SiteAnalyticsTracker";
import MobileBottomNav from "@/components/navigation/MobileBottomNav";
import RootOverlays from "@/components/RootOverlays";
import MigrationBanner from "@/components/MigrationBanner";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${ibmPlexMono.variable} h-full antialiased overflow-x-hidden`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('prevu-theme')||'terminal-git';document.documentElement.className=document.documentElement.className.replace(/\\btheme-\\S+/g,'').trim();document.documentElement.classList.add('theme-'+t);}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full w-full flex flex-col font-sans bg-[#010409] text-[#e6edf3] pb-16 md:pb-0 relative overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Prevu",
              url: siteUrl,
              description:
                "Student-run repository of Previous Year Questions (PYQs), study notes, CBT Arena MCQ banks, and SGPA/CGPA calculator for BE-CSE at Chandigarh University.",
              potentialAction: {
                "@type": "SearchAction",
                target: `${siteUrl}/browse?search={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-T878X27W"
          strategy="lazyOnload"
        />
        <Script id="gtag-consent-init" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} (function(){var granted=false;try{var raw=localStorage.getItem('prevu_cookie_consent_v1');if(raw){var p=JSON.parse(raw);granted=Boolean(p&&p.analytics);}}catch(e){} gtag('consent','default',{analytics_storage:granted?'granted':'denied'});})(); gtag('js', new Date());`}
        </Script>
        <MigrationBanner />
        {children}
        <MobileBottomNav />
        <RootOverlays />
        <SiteAnalyticsTracker />
        <Analytics />
      </body>
    </html>
  );
}
