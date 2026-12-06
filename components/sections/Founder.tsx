"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Story } from "@/lib/story";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// TODO(client): replace the generic 2nd/3rd generation labels with real names and years.
const TIMELINE = [
  { when: "1925", what: "Saraf Surappa plants the first coffee at Siravase" },
  { when: "2nd generation", what: "The estate grows" },
  { when: "3rd generation", what: "Shade-grown Arabica and C×R Robusta" },
  { when: "Today", what: "The 4th generation brings the estate's coffee to your cup" },
];

export default function Founder({ story }: { story: Story }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Photo straightens as it scrolls into view.
        gsap.to("[data-frame]", {
          rotation: 0,
          ease: "none",
          scrollTrigger: { trigger: "[data-frame]", start: "top 90%", end: "top 40%", scrub: true },
        });

        // Timeline line fills; each point pops when the line reaches it.
        gsap.fromTo(
          "[data-fill]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-timeline]", start: "top 60%", end: "bottom 60%", scrub: true },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-point]").forEach((point) => {
          const dot = point.querySelector("[data-dot]");
          const label = point.querySelector("[data-label]");
          const tl = gsap.timeline({
            paused: true,
            defaults: { duration: 0.5, ease: "back.out(2)" },
          });
          tl.fromTo(dot, { scale: 0.4, backgroundColor: "#f2e8d8" }, { scale: 1, backgroundColor: "#9b2c1f" }, 0).fromTo(
            label,
            { opacity: 0.3, x: -12 },
            { opacity: 1, x: 0, ease: "power3.out" },
            0,
          );
          ScrollTrigger.create({
            trigger: point,
            start: "top 60%",
            onEnter: () => tl.play(),
            onLeaveBack: () => tl.reverse(),
          });
          // Start state while the line hasn't reached the point.
          tl.progress(0);
        });

        // Parallax 1925.
        gsap.fromTo(
          "[data-year]",
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="story" ref={root} className="relative overflow-hidden bg-cream px-4 py-24 lg:px-8 lg:py-32">
      <div
        data-year
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-heading font-semibold leading-none text-roast opacity-[0.06]"
        style={{ fontSize: "clamp(10rem, 40vw, 34rem)" }}
      >
        1925
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Archival photo */}
          <figure className="mx-auto w-full max-w-md">
            <div
              data-frame
              className="relative -rotate-[1.5deg] bg-[#efe3c8] p-4 shadow-[0_30px_50px_-20px_rgba(30,43,34,0.55),0_2px_6px_rgba(30,43,34,0.25)] sm:p-5"
            >
              <div className="relative border border-roast/70 p-1.5">
                <div className="relative aspect-[1146/1600] w-full overflow-hidden">
                  <Image
                    src="/images/founder.jpg"
                    alt="Archival photograph of Saraf Surappa, founder of the estate, 1925"
                    fill
                    sizes="(max-width: 1024px) 90vw, 450px"
                    className="object-cover [filter:sepia(0.55)_contrast(0.95)_brightness(0.97)]"
                  />
                  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-30 mix-blend-multiply">
                    <filter id="grain">
                      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
                      <feColorMatrix values="0 0 0 0 0.29  0 0 0 0 0.18  0 0 0 0 0.12  0 0 0 0.9 0" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#grain)" />
                  </svg>
                </div>
              </div>
            </div>
            {/* TODO(client): confirm this is Saraf Surappa, and ask for a proper scan. */}
            <figcaption className="mt-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-roast">
              Saraf Surappa · Founder · 1925
            </figcaption>
          </figure>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cherry">Our story · Est. 1925</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight text-forest sm:text-5xl">A Century of Craft</h2>
            <p className="mt-6 text-base leading-relaxed text-forest/90 sm:text-lg">{story.intro}</p>
          </div>
        </div>

        {/* Timeline */}
        <div data-timeline className="relative mx-auto mt-24 max-w-2xl pl-10">
          <div aria-hidden className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-forest/15" />
          <div
            data-fill
            aria-hidden
            className="absolute bottom-2 left-[11px] top-2 w-0.5 origin-top bg-cherry"
          />
          <ol className="space-y-12">
            {TIMELINE.map((t) => (
              <li key={t.when} data-point className="relative">
                <span
                  data-dot
                  aria-hidden
                  className="absolute -left-10 top-1 h-6 w-6 rounded-full border-2 border-cherry bg-cherry"
                />
                <div data-label>
                  <p className="font-heading text-2xl font-semibold text-forest">{t.when}</p>
                  <p className="mt-1 text-forest/85">{t.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Pull quote */}
        <blockquote className="mx-auto mt-24 max-w-4xl text-center">
          <div aria-hidden className="mx-auto mb-8 h-px w-24 bg-cherry" />
          <p className="font-heading text-2xl italic leading-snug text-forest sm:text-3xl lg:text-4xl">
            {story.fourthGeneration}
          </p>
          {/* TODO(client): add the owner's name. */}
          <footer className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-roast">
            — Fourth generation, Annapoorneshwari Coffee Estate
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
