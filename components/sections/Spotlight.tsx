"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { altitudeMetres, orderMessage, whatsappLink } from "@/lib/config";
import type { Product } from "@/lib/products";
import { useActiveProduct } from "@/components/ActiveProductContext";
import ProductPack, { SHADOW_LIFT } from "@/components/ProductPack";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Card({ children, side, title }: { children: React.ReactNode; side: "l" | "r"; title: string }) {
  return (
    <div
      data-spot-card
      data-side={side}
      className="rounded-2xl border border-forest/15 bg-cream/80 p-5 shadow-[0_18px_36px_-22px_rgba(30,43,34,0.5)] backdrop-blur"
    >
      <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-cherry">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-20 text-forest/80">{label}</span>
      <span className="h-2 flex-1 overflow-hidden rounded-full bg-forest/10">
        <span className="block h-full rounded-full bg-cherry" style={{ width: `${(value / 5) * 100}%` }} />
      </span>
      <span className="w-6 text-right text-xs text-forest/80">{value}/5</span>
    </div>
  );
}

function OrderCard({ product }: { product: Product }) {
  const [sizeIdx, setSizeIdx] = useState(1);
  const size = product.sizes[sizeIdx] ?? product.sizes[0];
  const href = whatsappLink(orderMessage(product, size.label, product.grinds[0]));
  return (
    <Card side="r" title="Sizes & price">
      <div className="flex flex-wrap gap-2">
        {product.sizes.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={i === sizeIdx}
            onClick={() => setSizeIdx(i)}
            className={`rounded-full border px-3 py-1.5 text-sm transition ${
              i === sizeIdx ? "border-forest bg-forest text-cream" : "border-forest/30 text-forest hover:border-forest"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="mt-4 font-heading text-3xl font-semibold text-forest">₹{size.price}</p>
      <a
        href={href}
        data-order-cta
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-cherry px-6 py-3 text-sm font-semibold text-cream transition hover:bg-roast"
      >
        Order on WhatsApp
      </a>
    </Card>
  );
}

export default function Spotlight() {
  const { product, tint } = useActiveProduct();
  const root = useRef<HTMLElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  // Cards fade/slide in as the pack lands (desktop) or as each card scrolls in (mobile).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      {
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          gsap.from("[data-spot-card]", {
            opacity: 0,
            y: 40,
            x: (_i, t: HTMLElement) => (t.dataset.side === "r" ? 50 : -50),
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: dockRef.current, start: "center 62%", toggleActions: "play none none reverse" },
          });
        });
        mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
          gsap.utils.toArray<HTMLElement>("[data-spot-card]").forEach((card) => {
            gsap.from(card, {
              opacity: 0,
              y: 40,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none reverse" },
            });
          });
        });
      }
    },
    { scope: root },
  );

  const bigName = product.name.toUpperCase();
  const bigVariety = product.name.toLowerCase().includes(product.variety.toLowerCase()) ? "" : product.variety.toUpperCase();

  return (
    <section
      id="spotlight"
      ref={root}
      className="relative overflow-hidden px-4 py-24 transition-colors duration-700 motion-reduce:transition-none lg:px-8 lg:py-32"
      style={{ backgroundColor: tint }}
    >
      {/* Huge type behind the pack */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-heading font-semibold leading-[0.85] text-roast opacity-[0.09]"
        style={{ fontSize: "clamp(3.2rem, 13vw, 12rem)" }}
      >
        <div>{bigName}</div>
        {bigVariety && <div>{bigVariety}</div>}
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_minmax(240px,320px)_1fr] lg:gap-10">
        <div ref={dockRef} data-dock className="mx-auto w-[min(62vw,260px)] lg:order-2 lg:w-full">
          <div className="aspect-[2/3] w-full">
            <div data-dock-pack className="h-full w-full" style={{ filter: SHADOW_LIFT }}>
              <ProductPack product={product} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:order-1">
          <Card side="l" title="Tasting notes">
            <p className="font-heading text-xl italic leading-snug text-forest">{product.notes}</p>
          </Card>
          <Card side="l" title="Flavour">
            <div className="space-y-2.5">
              <Bar label="Acidity" value={product.acidity} />
              <Bar label="Body" value={product.body} />
              <Bar label="Sweetness" value={product.sweetness} />
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-5 lg:order-3">
          <Card side="r" title="Grown at">
            <p className="font-heading text-4xl font-semibold text-forest">{altitudeMetres} m</p>
            <p className="mt-1 text-sm text-forest/85">Siravase, Chikkamagaluru · shade-grown since 1925</p>
          </Card>
          <OrderCard key={product.id} product={product} />
        </div>
      </div>
    </section>
  );
}
