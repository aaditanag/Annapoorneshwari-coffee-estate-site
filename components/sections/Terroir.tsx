"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Story } from "@/lib/story";
import { altitudeMetres } from "@/lib/config";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MIST =
  "radial-gradient(ellipse at center, rgba(242,232,216,0.55) 0%, rgba(242,232,216,0.18) 45%, rgba(242,232,216,0) 70%)";

export default function Terroir({ story }: { story: Story }) {
  const root = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const terroir = story.cultivars.find((c) => c.label.toLowerCase().includes("terroir"));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Mist drifts sideways at three different speeds.
        [
          ["[data-mist='1']", 8],
          ["[data-mist='2']", 16],
          ["[data-mist='3']", 28],
        ].forEach(([sel, amt], i) => {
          gsap.fromTo(
            sel as string,
            { xPercent: i % 2 ? (amt as number) : -(amt as number) },
            {
              xPercent: i % 2 ? -(amt as number) : (amt as number),
              ease: "none",
              scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // 0 → 906 when the pin scrolls into view.
        const obj = { v: 0 };
        gsap.to(obj, {
          v: altitudeMetres,
          duration: 2,
          ease: "power2.out",
          snap: { v: 1 },
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(obj.v));
          },
          scrollTrigger: { trigger: "[data-pin]", start: "top 80%", once: true },
        });
        if (counter.current) counter.current.textContent = "0";
      });
    },
    { scope: root },
  );

  return (
    <section
      id="estate"
      ref={root}
      className="relative overflow-hidden text-cream"
      style={{ background: "linear-gradient(180deg, #16211a 0%, #1e2b22 40%, #3a5444 100%)" }}
    >
      <div className="relative z-10 mx-auto max-w-3xl px-4 pt-24 text-center lg:pt-32">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cream/80">The estate</p>
        <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">{terroir?.label ?? "High-Altitude Terroir"}</h2>
        <p className="mt-6 text-base leading-relaxed text-cream/90 sm:text-lg">{terroir?.text}</p>
        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.15em] text-cream/80">
          Jagara Hobli, Chikkamagaluru, Karnataka — the birthplace of Indian coffee
        </p>
      </div>

      {/* Layered Western Ghats: back mountains, mist, mid mountains, mist, front, mist. */}
      <div className="relative mt-10 aspect-[1440/560] w-full" aria-hidden>
        <svg viewBox="0 0 1440 560" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path
            fill="#5b7d66"
            d="M0 330 L120 270 L230 320 L360 220 L470 300 L610 190 L740 290 L860 230 L990 310 L1120 210 L1250 290 L1350 250 L1440 300 V560 H0Z"
          />
        </svg>
        <div
          data-mist="1"
          className="absolute left-[-30%] top-[22%] h-[38%] w-[160%]"
          style={{ background: MIST }}
        />
        <svg viewBox="0 0 1440 560" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path
            fill="#3e5c49"
            d="M0 400 L100 340 L210 390 L330 300 L450 380 L560 280 L690 370 L800 320 L930 390 L1060 290 L1180 380 L1300 330 L1440 390 V560 H0Z"
          />
        </svg>
        <div
          data-mist="2"
          className="absolute left-[-30%] top-[48%] h-[34%] w-[160%]"
          style={{ background: MIST }}
        />
        <svg viewBox="0 0 1440 560" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path
            fill="#16211a"
            d="M0 470 L140 420 L260 465 L400 400 L540 470 L680 430 L820 480 L960 420 L1100 470 L1240 425 L1440 480 V560 H0Z"
          />
        </svg>
        <div
          data-mist="3"
          className="absolute left-[-30%] top-[66%] hidden h-[30%] w-[160%] md:block"
          style={{ background: MIST }}
        />

        {/* Pin on the tall ridge (x≈560/1440, y≈280/560 on the mid layer) */}
        <div
          data-pin
          className="absolute z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center"
          style={{ left: "38.9%", top: "49.5%" }}
        >
          <div className="whitespace-nowrap rounded-lg bg-cream px-2.5 py-1.5 text-center text-forest shadow-lg sm:px-4 sm:py-2">
            <p className="font-heading text-lg font-semibold leading-none sm:text-3xl">
              <span ref={counter}>{altitudeMetres}</span> m
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider sm:text-xs">
              above sea level · Siravase
            </p>
          </div>
          <svg width="18" height="26" viewBox="0 0 18 26" className="-mt-px">
            <path d="M9 26 C9 26 1 15 1 9 a8 8 0 0 1 16 0 C17 15 9 26 9 26Z" fill="#9b2c1f" stroke="#f2e8d8" strokeWidth="1.5" />
            <circle cx="9" cy="9" r="3" fill="#f2e8d8" />
          </svg>
        </div>
      </div>
      <p className="sr-only">Siravase estate sits {altitudeMetres} metres above sea level.</p>
    </section>
  );
}
