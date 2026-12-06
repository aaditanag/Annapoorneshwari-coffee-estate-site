"use client";

import { useCallback, useEffect, useRef } from "react";
import { products } from "@/lib/products";
import { orderMessage, whatsappLink } from "@/lib/config";
import { useActiveProduct } from "@/components/ActiveProductContext";
import ProductPack, { SHADOW_REST } from "@/components/ProductPack";

const SLIDE_MS = 700;

const WOOD =
  "repeating-linear-gradient(90deg, rgba(0,0,0,.07) 0 2px, transparent 2px 11px)," +
  "repeating-linear-gradient(90deg, transparent 0 57px, rgba(255,255,255,.06) 57px 60px)," +
  "linear-gradient(180deg, #8a5a34, #6b4226 55%, #4a2e20)";

function Chevron({ dir }: { dir: "l" | "r" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d={dir === "l" ? "M12.5 4 6.5 10l6 6" : "M7.5 4l6 6-6 6"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Hero() {
  const { index, setIndex, product, tint, setSettled } = useActiveProduct();
  const sectionRef = useRef<HTMLElement>(null);
  const downX = useRef<number | null>(null);
  const swiped = useRef(false);
  const last = products.length - 1;

  const go = useCallback(
    (delta: number) => setIndex((i) => Math.min(last, Math.max(0, i + delta))),
    [setIndex, last],
  );

  // The traveller waits until the slide has finished before measuring the shelf.
  useEffect(() => {
    setSettled(false);
    const t = setTimeout(() => setSettled(true), SLIDE_MS + 60);
    return () => clearTimeout(t);
  }, [index, setSettled]);

  // Arrow keys, only while the hero is mostly on screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const h = sectionRef.current?.offsetHeight ?? 0;
      if (window.scrollY > h * 0.5) return;
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const size = product.sizes[1] ?? product.sizes[0];
  const orderHref = whatsappLink(orderMessage(product, size.label, product.grinds[0]));

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden transition-colors duration-700 motion-reduce:transition-none"
      style={{ backgroundColor: tint }}
    >
      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center gap-8 px-4 pb-10 pt-20 lg:grid lg:grid-cols-[1fr_340px] lg:items-center lg:gap-12 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-roast">
            Est. 1925 · Siravase · Chikkamagaluru
          </p>
          <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-[1.05] text-forest sm:text-5xl lg:text-6xl">
            Four generations of estate coffee.
          </h1>

          {/* Shelf */}
          <div
            className="relative mt-8 touch-pan-y select-none"
            style={{ "--pw": "clamp(104px, 22vw, 200px)", perspective: "1100px" } as React.CSSProperties}
            role="group"
            aria-roledescription="carousel"
            aria-label="Coffee shelf"
            onPointerDown={(e) => {
              downX.current = e.clientX;
              swiped.current = false;
            }}
            onPointerUp={(e) => {
              if (downX.current === null) return;
              const dx = e.clientX - downX.current;
              downX.current = null;
              if (Math.abs(dx) > 40) {
                swiped.current = true;
                go(dx < 0 ? 1 : -1);
              }
            }}
            onPointerCancel={() => (downX.current = null)}
          >
            <div className="relative" style={{ height: "calc(var(--pw) * 1.5 * 1.15 + 3.2rem)" }}>
              {products.map((p, i) => {
                const d = i - index;
                const ad = Math.abs(d);
                const scale = d === 0 ? 1.15 : ad === 1 ? 0.88 : 0.78;
                return (
                  <button
                    key={p.id}
                    type="button"
                    data-shelf-slot
                    data-shelf-active={d === 0 ? "" : undefined}
                    aria-label={`Show ${p.name} ${p.variety}`}
                    aria-current={d === 0}
                    tabIndex={d === 0 ? -1 : 0}
                    onClick={() => {
                      if (swiped.current) {
                        swiped.current = false;
                        return;
                      }
                      setIndex(i);
                    }}
                    className="absolute bottom-[1.5rem] left-1/2 cursor-pointer transition-[transform,opacity,filter] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
                    style={{
                      width: "var(--pw)",
                      height: "calc(var(--pw) * 1.5)",
                      marginLeft: "calc(var(--pw) / -2)",
                      transform: `translateX(calc(var(--pw) * ${d * 1.05})) rotateY(${d * 22}deg) scale(${scale})`,
                      transformOrigin: "50% 100%",
                      transitionDuration: `${SLIDE_MS}ms`,
                      opacity: d === 0 ? 1 : ad === 1 ? 0.75 : ad === 2 ? 0.45 : 0,
                      filter: `blur(${d === 0 ? 0 : ad === 1 ? 1.5 : 3}px)`,
                      zIndex: 10 - ad,
                      pointerEvents: ad > 2 ? "none" : "auto",
                    }}
                  >
                    <span aria-hidden className="absolute inset-x-2 -bottom-1 h-3 rounded-full bg-black/35 blur-md" />
                    <span className="block h-full w-full" style={{ filter: SHADOW_REST }}>
                      <ProductPack product={p} priority={i === 0} />
                    </span>
                  </button>
                );
              })}

              {/* Wooden plank */}
              <div aria-hidden className="absolute inset-x-[-6%] bottom-0 z-0 h-[2.6rem]">
                <div className="h-[1.1rem] rounded-t-sm" style={{ background: WOOD, filter: "brightness(1.25)" }} />
                <div className="h-[1.5rem] shadow-[0_18px_30px_-6px_rgba(30,43,34,0.45)]" style={{ background: WOOD }} />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={index === 0}
                aria-label="Previous coffee"
                className="grid h-11 w-11 place-items-center rounded-full border border-forest/30 text-forest transition hover:bg-forest hover:text-cream disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-forest"
              >
                <Chevron dir="l" />
              </button>
              <div className="flex gap-2" aria-hidden>
                {products.map((p, i) => (
                  <span
                    key={p.id}
                    className={`h-2 rounded-full bg-forest transition-all ${i === index ? "w-6 opacity-90" : "w-2 opacity-30"}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={index === last}
                aria-label="Next coffee"
                className="grid h-11 w-11 place-items-center rounded-full border border-forest/30 text-forest transition hover:bg-forest hover:text-cream disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-forest"
              >
                <Chevron dir="r" />
              </button>
            </div>
          </div>
        </div>

        {/* Info panel */}
        <aside
          aria-live="polite"
          className="rounded-2xl border border-forest/15 bg-cream/75 p-6 shadow-[0_20px_40px_-20px_rgba(30,43,34,0.4)] backdrop-blur"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cherry">{product.variety}</p>
          <h2 className="mt-1 text-3xl font-semibold text-forest">{product.name}</h2>
          <p className="mt-3 text-sm leading-relaxed text-forest/90">{product.notes}</p>
          <p className="mt-4 text-sm text-forest/85">
            From <span className="font-heading text-xl font-semibold text-forest">₹{product.sizes[0].price}</span>
            <span className="ml-1">· {product.sizes[0].label}</span>
          </p>
          <a
            href={orderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-cherry px-6 py-3 text-sm font-semibold text-cream transition hover:bg-roast"
          >
            Order on WhatsApp
          </a>
          <p className="mt-4 text-center text-xs uppercase tracking-[0.25em] text-forest/80">Scroll ↓</p>
        </aside>
      </div>
    </section>
  );
}
