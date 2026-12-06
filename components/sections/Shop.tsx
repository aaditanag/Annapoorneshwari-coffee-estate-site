"use client";

import { useId, useState } from "react";
import { products, type Product } from "@/lib/products";
import { shopOrderMessage, whatsappLink } from "@/lib/config";
import { useActiveProduct } from "@/components/ActiveProductContext";
import ProductPack from "@/components/ProductPack";

// TODO(client): confirm these three promises.
const TRUST = [
  {
    text: "Grown & roasted at our estate",
    icon: <path d="M12 21V11m0 0c0-4 3-7 8-7 0 5-3 7-8 7Zm0 3c0-3-2-5-6-5 0 4 2 5 6 5Z" />,
  },
  {
    text: "Freshly roasted to order",
    icon: <path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-7 1 1.500 2 2 3 2 0-2 0-4 0-6Z" />,
  },
  {
    text: "Shipped across India",
    icon: <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19.500a1.500 1.500 0 1 0 0-.01M17 19.500a1.500 1.500 0 1 0 0-.01" />,
  },
];

function Chip({
  name,
  value,
  checked,
  onChange,
  label,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden={false}
        className="inline-flex min-h-9 items-center rounded-full border border-forest/30 px-3 text-xs font-semibold text-forest transition peer-checked:border-forest peer-checked:bg-forest peer-checked:text-cream peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cherry"
      >
        {label}
      </span>
    </label>
  );
}

function ShopCard({ product, active }: { product: Product; active: boolean }) {
  const uid = useId();
  const [sizeIdx, setSizeIdx] = useState(1);
  const [grind, setGrind] = useState(product.grinds[0]);
  const size = product.sizes[sizeIdx] ?? product.sizes[0];
  const href = whatsappLink(shopOrderMessage(product.name, size.label, grind, size.price));

  return (
    <article
      className={`flex flex-col rounded-2xl border bg-white/50 p-4 transition ${
        active ? "border-cherry shadow-[0_0_0_2px_#9b2c1f]" : "border-forest/15"
      }`}
    >
      <div className="mx-auto aspect-[2/3] w-[55%] max-w-[150px] [filter:drop-shadow(0_10px_10px_rgba(30,43,34,0.25))]">
        <ProductPack product={product} />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-forest">{product.name}</h3>
      <span className="mt-1 w-fit rounded-full bg-cherry px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-cream">
        {product.variety}
      </span>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-forest/85">{product.notes}</p>

      <fieldset className="mt-4">
        <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-forest/80">Size</legend>
        <div className="flex flex-wrap gap-1.5">
          {product.sizes.map((s, i) => (
            <Chip key={s.label} name={`${uid}-size`} value={s.label} label={s.label} checked={i === sizeIdx} onChange={() => setSizeIdx(i)} />
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-3">
        <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-forest/80">Grind</legend>
        <div className="flex flex-wrap gap-1.5">
          {product.grinds.map((g) => (
            <Chip key={g} name={`${uid}-grind`} value={g} label={g} checked={g === grind} onChange={() => setGrind(g)} />
          ))}
        </div>
      </fieldset>

      <p className="mt-4 font-heading text-3xl font-semibold text-forest" aria-live="polite">
        ₹{size.price}
      </p>
      <a
        href={href}
        data-order-cta
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-cherry px-4 py-3 text-sm font-semibold text-cream transition hover:bg-roast"
      >
        Order on WhatsApp
      </a>
    </article>
  );
}

export default function Shop() {
  const { product } = useActiveProduct();
  return (
    <section id="shop" className="bg-cream px-4 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-4xl font-semibold text-forest sm:text-5xl">Bring the estate home</h2>

        <ul className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10">
          {TRUST.map((t) => (
            <li key={t.text} className="flex items-center gap-3 text-sm font-semibold text-forest">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-cherry" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {t.icon}
              </svg>
              {t.text}
            </li>
          ))}
        </ul>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.map((p) => (
            <ShopCard key={p.id} product={p} active={p.id === product.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
