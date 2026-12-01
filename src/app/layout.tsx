import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { SITE_CONFIG } from "@/data/site";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { InquiryProvider } from "@/components/InquiryContext";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.website),
  title: {
    default: `${SITE_CONFIG.name} — Web Development & Custom Web Applications`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "DualSpark Studio",
    "web development agency",
    "custom web applications",
    "Next.js development agency",
    "ecommerce website development",
    "hotel and resort website development",
    "restaurant website design",
    "full-stack web agency",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.website }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.website,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${manrope.variable}`}
    >
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ScrollProgress />
        <SmoothScrollProvider>
          <InquiryProvider>
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
          </InquiryProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
