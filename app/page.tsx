import { ActiveProductProvider } from "@/components/ActiveProductContext";
import Traveller from "@/components/Traveller";
import Hero from "@/components/sections/Hero";
import Spotlight from "@/components/sections/Spotlight";
import Marquee from "@/components/sections/Marquee";
import Founder from "@/components/sections/Founder";
import Cultivars from "@/components/sections/Cultivars";
import Terroir from "@/components/sections/Terroir";
import Process from "@/components/sections/Process";
import Shop from "@/components/sections/Shop";
import ClosingCta from "@/components/sections/ClosingCta";
import Footer from "@/components/sections/Footer";
import { getStory } from "@/lib/story";
import { products } from "@/lib/products";
import { config } from "@/lib/config";

function jsonLd() {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.siteName,
    url: config.siteUrl,
    foundingDate: "1925",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Siravase Village, Jagara Hobli",
      addressLocality: "Chikkamagaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
  };
  const items = products.map((p) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.name} ${p.variety}`,
    description: p.notes,
    brand: { "@type": "Brand", name: config.siteName },
    offers: p.sizes.map((s) => ({
      "@type": "Offer",
      name: `${p.name} ${s.label}`,
      price: s.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${config.siteUrl}/#shop`,
    })),
  }));
  // "<" is escaped so the JSON can never close the script tag.
  return JSON.stringify([org, ...items]).replace(/</g, "\\u003c");
}

export default function Home() {
  const story = getStory();
  return (
    <ActiveProductProvider>
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Spotlight />
        <Marquee />
        <Founder story={story} />
        <Cultivars story={story} />
        <Terroir story={story} />
        <Process />
        <Shop />
        <ClosingCta closing={story.closing} />
      </main>
      <Footer />
      <Traveller />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />
    </ActiveProductProvider>
  );
}
