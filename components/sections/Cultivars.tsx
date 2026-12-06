"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Story } from "@/lib/story";
import { products } from "@/lib/products";
import { useActiveProduct } from "@/components/ActiveProductContext";
import { scrollToId } from "@/lib/lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// TODO(client): variety-specific notes for Chandragiri and Hemavathi (they share the Arabica text for now).
const CARDS = [
  { productId: "chandragiri", name: "Chandragiri Arabica", type: "Arabica", copy: 0 },
  { productId: "hemavathi", name: "Hemavathi Arabica", type: "Arabica", copy: 0 },
  { productId: "cxr-robusta", name: "C×R Robusta", type: "Robusta", copy: 1 },
] as const;

function Bean({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none">
      <ellipse cx="24" cy="24" rx="13" ry="19" transform="rotate(35 24 24)" fill="currentColor" />
      <path d="M13 11c8 6 4 14 12 18s6 10 10 8" stroke="#f2e8d8" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-20 text-forest/85">{label}</span>
      <span className="h-2 flex-1 overflow-hidden rounded-full bg-forest/10">
        <span data-bar className="block h-full origin-left rounded-full bg-cherry" style={{ width: `${(value / 5) * 100}%` }} />
      </span>
    </div>
  );
}

export default function Cultivars({ story }: { story: Story }) {
  const root = useRef<HTMLElement>(null);
  const { setIndex } = useActiveProduct();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-cultivar]").forEach((card) => {
          gsap.from(card.querySelectorAll("[data-bar]"), {
            scaleX: 0,
            duration: 1,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none" },
          });
        });
      });
    },
    { scope: root },
  );

  const shopThis = (productId: string) => {
    const i = products.findIndex((p) => p.id === productId);
    if (i >= 0) setIndex(i);
    scrollToId("shop");
  };

  return (
    <section id="cultivars" ref={root} className="bg-cream px-4 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-semibold text-forest sm:text-5xl">Our Specialty Cultivars</h2>

        <div className="-mx-4 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {CARDS.map((c) => {
            const p = products.find((x) => x.id === c.productId);
            const text = story.cultivars[c.copy];
            if (!p || !text) return null;
            return (
              <article
                key={c.productId}
                data-cultivar
                className="group flex w-[82%] shrink-0 snap-center flex-col rounded-2xl border border-forest/15 bg-white/50 p-6 transition-transform duration-300 hover:-translate-y-2 motion-reduce:transition-none sm:w-[60%] lg:w-auto lg:shrink"
              >
                <Bean className="h-12 w-12 text-roast transition-transform duration-500 group-hover:rotate-[25deg] motion-reduce:transition-none" />
                <h3 className="mt-5 text-2xl font-semibold text-forest">{c.name}</h3>
                <span className="mt-2 w-fit rounded-full bg-cherry px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-cream">
                  {c.type}
                </span>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-forest/90">{text.text}</p>
                <div className="mt-6 space-y-2.5">
                  <Bar label="Acidity" value={p.acidity} />
                  <Bar label="Body" value={p.body} />
                  <Bar label="Sweetness" value={p.sweetness} />
                </div>
                <button
                  type="button"
                  onClick={() => shopThis(c.productId)}
                  className="mt-6 min-h-11 w-fit text-sm font-semibold text-cherry underline-offset-4 hover:underline"
                >
                  Shop this coffee →
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
