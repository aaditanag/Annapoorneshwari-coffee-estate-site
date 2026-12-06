"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useActiveProduct } from "@/components/ActiveProductContext";
import ProductPack, { SHADOW_LIFT, SHADOW_REST } from "@/components/ProductPack";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * One fixed layer that renders the active pack and scrubs it from the shelf slot
 * to the Spotlight dock. The shelf pack and the dock pack are hidden (visibility,
 * never removed) while it is in flight, so only one pack is ever visible.
 */
export default function Traveller() {
  const { product, settled } = useActiveProduct();
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !settled) return;

      const slot = document.querySelector<HTMLElement>("[data-shelf-active]");
      const dock = document.querySelector<HTMLElement>("[data-dock]");
      const dockPack = document.querySelector<HTMLElement>("[data-dock-pack]");
      const hero = document.getElementById("hero");
      if (!slot || !dock || !dockPack || !hero) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const measure = () => {
          const s = slot.getBoundingClientRect();
          const d = dock.getBoundingClientRect();
          const scrollY = window.scrollY;
          const dockTop = d.top + scrollY;
          const endScroll = Math.max(1, dockTop + d.height / 2 - window.innerHeight / 2);
          return {
            sw: s.width,
            sh: s.height,
            // translate so the element's centre lands on the target rect's centre
            sx: s.left + s.width / 2 - s.width / 2,
            sy: s.top + scrollY, // slot position at scroll 0, in viewport space
            ex: d.left + d.width / 2 - s.width / 2,
            ey: dockTop - endScroll + d.height / 2 - s.height / 2,
            k: d.width / s.width,
            endScroll,
          };
        };
        let m = measure();

        const apply = (progress: number) => {
          const landed = progress >= 0.999;
          el.style.visibility = landed ? "hidden" : "visible";
          dockPack.style.visibility = landed ? "visible" : "hidden";
          slot.style.visibility = "hidden";
        };

        gsap.set(el, { width: m.sw, height: m.sh });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: hero,
            start: 0,
            end: () => measure().endScroll,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
              m = measure();
              gsap.set(el, { width: m.sw, height: m.sh });
            },
            onUpdate: (self) => apply(self.progress),
            onRefresh: (self) => apply(self.progress),
          },
        });
        tl.fromTo(
          el,
          { x: () => m.sx, y: () => m.sy, scale: 1, rotation: 0, filter: SHADOW_REST },
          { x: () => m.ex, y: () => m.ey, scale: () => m.k, filter: SHADOW_LIFT, duration: 1 },
          0,
        )
          .to(el, { rotation: -8, duration: 0.5, ease: "sine.inOut" }, 0)
          .to(el, { rotation: 0, duration: 0.5, ease: "sine.inOut" }, 0.5);

        apply(tl.scrollTrigger?.progress ?? 0);
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          el.style.visibility = "hidden";
          dockPack.style.visibility = "";
          document.querySelectorAll<HTMLElement>("[data-shelf-slot]").forEach((s) => (s.style.visibility = ""));
        };
      });
    },
    { dependencies: [product.id, settled], revertOnUpdate: true },
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 will-change-transform"
      style={{ visibility: "hidden" }}
    >
      <ProductPack product={product} />
    </div>
  );
}
