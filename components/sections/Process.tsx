"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// TODO(client): confirm the actual processing steps (wet/dry process, roast profile, etc.).
const STEPS = [
  { title: "Handpicked", text: "Ripe red cherries, picked by hand.", icon: "cherry" },
  { title: "Sun-dried", text: "Dried slowly in the estate yards.", icon: "sun" },
  { title: "Roasted", text: "In small batches.", icon: "flame" },
  { title: "Brewed", text: "In your cup.", icon: "cup" },
] as const;

function Icon({ name }: { name: (typeof STEPS)[number]["icon"] }) {
  const p = { pathLength: 1, style: { strokeDasharray: 1, strokeDashoffset: 0 } } as const;
  return (
    <svg
      viewBox="0 0 64 64"
      data-icon
      aria-hidden
      className="h-28 w-28 text-cream lg:h-40 lg:w-40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "cherry" && (
        <>
          <circle cx="22" cy="44" r="10" {...p} />
          <circle cx="44" cy="46" r="9" {...p} />
          <path d="M22 34 C24 20 34 12 46 10" {...p} />
          <path d="M44 37 C44 26 46 16 46 10" {...p} />
          <path d="M46 10 C52 8 56 12 58 16 C52 18 48 16 46 10" {...p} />
        </>
      )}
      {name === "sun" && (
        <>
          <circle cx="32" cy="32" r="11" {...p} />
          <path d="M32 6V14 M32 50V58 M6 32H14 M50 32H58 M13.6 13.6L19.3 19.3 M44.7 44.7L50.4 50.4 M13.6 50.4L19.3 44.7 M44.7 19.3L50.4 13.6" {...p} />
        </>
      )}
      {name === "flame" && (
        <>
          <path d="M32 6 C34 18 48 24 48 40 C48 51 41 58 32 58 C23 58 16 51 16 40 C16 32 22 28 24 22 C27 26 28 28 30 28 C30 20 30 14 32 6Z" {...p} />
          <path d="M32 58 C27 58 24 54 24 49 C24 44 29 41 32 36 C35 41 40 44 40 49 C40 54 37 58 32 58Z" {...p} />
        </>
      )}
      {name === "cup" && (
        <>
          <path d="M10 24 H44 V38 C44 48 38 54 27 54 C16 54 10 48 10 38Z" {...p} />
          <path d="M44 28 H49 C54 28 54 38 49 38 H44" {...p} />
          <path d="M6 58 H48" {...p} />
          <path d="M20 8 C16 12 24 14 20 18 M30 8 C26 12 34 14 30 18" {...p} />
        </>
      )}
    </svg>
  );
}

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      {
        // Desktop: pinned horizontal scroll through 4 panels, icons draw as each arrives.
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          const icons = gsap.utils.toArray<SVGElement>("[data-icon]");
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: "[data-pinwrap]",
              pin: true,
              scrub: 0.6,
              start: "top top",
              end: () => "+=" + window.innerWidth * 3,
              invalidateOnRefresh: true,
              refreshPriority: 1, // measure before triggers further down
            },
          });
          tl.to("[data-track]", { xPercent: -75, duration: 3 }, 0);
          tl.fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1, duration: 3 }, 0);
          icons.forEach((svg, i) => {
            const paths = svg.querySelectorAll("[pathLength], path, circle");
            tl.fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: i === 0 ? 0.4 : 0.6, ease: "power1.inOut" }, i === 0 ? 0 : i - 0.45);
          });
        });

        // Mobile: vertical stack, each panel animates in.
        mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
          gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel) => {
            const paths = panel.querySelectorAll("[data-icon] *");
            gsap.set(paths, { strokeDashoffset: 1 });
            gsap
              .timeline({ scrollTrigger: { trigger: panel, start: "top 80%", toggleActions: "play none none reverse" } })
              .from(panel, { opacity: 0, y: 40, duration: 0.6, ease: "power3.out" })
              .to(paths, { strokeDashoffset: 0, duration: 0.9, ease: "power1.inOut" }, 0.1);
          });
        });
      }
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root} className="bg-roast text-cream">
      <div data-pinwrap className="relative overflow-hidden lg:h-screen">
        {/* progress bar */}
        <div aria-hidden className="absolute inset-x-0 top-0 z-10 hidden h-1.5 bg-cream/15 lg:block">
          <div data-progress className="h-full origin-left bg-cherry" />
        </div>

        <div className="px-4 pt-20 text-center lg:absolute lg:inset-x-0 lg:top-16 lg:z-10 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cream/80">Our process</p>
          <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">From Cherry to Cup</h2>
        </div>

        <div data-track className="flex flex-col gap-16 px-4 py-16 lg:h-full lg:w-[400vw] lg:flex-row lg:gap-0 lg:px-0 lg:py-0">
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              data-panel
              className="flex flex-col items-center text-center lg:h-full lg:w-screen lg:justify-center lg:pt-24"
            >
              <Icon name={s.icon} />
              <p className="mt-6 font-heading text-sm text-cream/80">0{i + 1} / 04</p>
              <h3 className="mt-2 text-4xl font-semibold lg:text-6xl">{s.title}</h3>
              <p className="mt-3 max-w-md text-lg text-cream/90">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
