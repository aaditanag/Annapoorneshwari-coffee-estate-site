"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT = "EST. 1925 · SIRAVASE · 906 M · CHIKKAMAGALURU · FOUR GENERATIONS · SHADE GROWN ·";

export default function Marquee() {
  const track = useRef<HTMLDivElement>(null);

  // The loop itself is pure CSS. This only nudges its playbackRate while scrolling.
  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const anim = el.getAnimations()[0];
    if (!anim) return;
    const proxy = { rate: 1 };
    const apply = () => anim.updatePlaybackRate(proxy.rate);
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const target = 1 + Math.min(Math.abs(self.getVelocity()) / 600, 3);
        gsap.to(proxy, { rate: target, duration: 0.3, overwrite: true, onUpdate: apply });
      },
    });
    const calm = () => gsap.to(proxy, { rate: 1, duration: 0.9, overwrite: true, onUpdate: apply });
    ScrollTrigger.addEventListener("scrollEnd", calm);
    return () => {
      st.kill();
      ScrollTrigger.removeEventListener("scrollEnd", calm);
      gsap.killTweensOf(proxy);
    };
  }, []);

  const group = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {[0, 1].map((n) => (
        <span key={n} className="whitespace-nowrap px-4">
          {TEXT}
        </span>
      ))}
    </div>
  );

  return (
    <section aria-label="Estate facts" className="overflow-hidden bg-forest py-5 text-cream">
      <p className="sr-only">{TEXT}</p>
      <div ref={track} className="marquee-track flex w-max font-heading text-2xl font-semibold tracking-[0.12em] sm:text-3xl">
        {group(true)}
        {group(true)}
      </div>
    </section>
  );
}
