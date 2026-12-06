import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { config } from "@/lib/config";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  weight: ["400", "600"],
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "swap",
});

const title = "Annapoorneshwari Coffee Estate | Specialty Chikkamagaluru Coffee since 1925";
const description =
  "Specialty Arabica and Robusta grown at 906 m in Siravase, Chikkamagaluru by four generations of one family since 1925. Order fresh-roasted estate coffee.";

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: config.siteName, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          {children}
          <FloatingWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}
