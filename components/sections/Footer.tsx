import { config, whatsappLink } from "@/lib/config";

const link =
  "underline-offset-4 hover:underline focus-visible:underline";

export default function Footer() {
  return (
    <footer className="bg-forest px-4 py-16 text-cream lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-heading text-3xl font-semibold">Annapoorneshwari</p>
          <p className="mt-1 text-sm uppercase tracking-[0.25em] text-cream/80">Coffee Estate · Est. 1925</p>
        </div>
        <address className="text-sm not-italic leading-relaxed text-cream/90">
          <p className="font-semibold text-cream">Visit the estate</p>
          <p className="mt-2">{config.address}</p>
          <p className="mt-3">
            <a href={config.mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
              Open in Google Maps ↗
            </a>
          </p>
        </address>
        <div className="text-sm text-cream/90">
          <p className="font-semibold text-cream">Get in touch</p>
          <ul className="mt-2 space-y-2">
            <li>
              <a href={whatsappLink("Hi!")} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp ↗
              </a>
            </li>
            <li>
              <a href={config.instagram} target="_blank" rel="noopener noreferrer" className={link}>
                Instagram ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-2 border-t border-cream/20 pt-6 text-xs text-cream/80 sm:flex-row sm:justify-between">
        <p>{config.fssai}</p>
        <p>© {new Date().getFullYear()} Annapoorneshwari Coffee Estate</p>
      </div>
    </footer>
  );
}
