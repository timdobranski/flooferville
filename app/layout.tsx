import type { Metadata } from "next";
import { Poppins, Questrial } from "next/font/google";
import { Footer, Header } from "./site-chrome";
import { MotionLayer } from "./motion-layer";
import { PageTransition } from "./page-transition";
import { brand, siteUrl } from "./site";
import "./globals.css";
import "./sections.css";

const bodyFont = Questrial({
  variable: "--font-body",
  subsets: ["latin"],
  weight: "400",
});

const displayFont = Poppins({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: { default: `North County San Diego Pet Sitting | ${brand}`, template: `%s | ${brand}` },
  description: "Personalized dog and cat sitting in North County San Diego. Tell Flooferville Pet Vacations about your pets, your dates, and their everyday routine.",
  metadataBase: siteUrl,
  robots: siteUrl ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content"><PageTransition>{children}</PageTransition></main>
        <Footer />
        <MotionLayer />
      </body>
    </html>
  );
}
