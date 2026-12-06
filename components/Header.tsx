"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getLenis, scrollToId } from "@/lib/lenis";

const LINKS = [
  { label: "Story", id: "story" },
  { label: "Cultivars", id: "cultivars" },
  { label: "Estate", id: "estate" },
  { label: "Shop", id: "shop" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Transparent over the hero, cream bar after 80px; hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 200);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Menu: lock scroll, Escape closes, Tab is trapped, focus returns to the burger.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      getLenis()?.stop();
      document.body.style.overflow = "hidden";
      menuRef.current?.querySelector<HTMLElement>("a,button")?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") return close();
        if (e.key !== "Tab" || !menuRef.current) return;
        const f = menuRef.current.querySelectorAll<HTMLElement>("a,button");
        const first = f[0];
        const lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          first.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }
    getLenis()?.start();
    document.body.style.overflow = "";
    if (wasOpen.current) burgerRef.current?.focus();
  }, [open, close]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), 60);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 motion-reduce:transition-none ${
          scrolled ? "border-b border-forest/10 bg-cream/85 backdrop-blur-md" : "bg-transparent"
        } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0 });
            }}
            className="font-heading text-xl font-semibold text-forest"
          >
            {/* TODO: replace with the real logo SVG */}
            Annapoorneshwari
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId(l.id);
                }}
                className="text-sm font-semibold text-forest hover:text-cherry"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollToId("shop")}
              className="min-h-11 rounded-full bg-cherry px-5 text-sm font-semibold text-cream transition hover:bg-roast"
            >
              Order
            </button>
          </nav>
          <button
            ref={burgerRef}
            type="button"
            className="grid h-11 w-11 place-items-center text-forest lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M3 8h20M3 13h20M3 18h20" />
            </svg>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-0 z-[60] flex flex-col bg-forest px-6 pb-10 pt-4 text-cream transition-opacity duration-300 motion-reduce:transition-none lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex justify-end">
          <button type="button" onClick={close} aria-label="Close menu" className="grid h-11 w-11 place-items-center">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M5 5l16 16M21 5 5 21" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-10 flex flex-1 flex-col gap-4">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(l.id);
              }}
              className="font-heading text-5xl font-semibold transition-all duration-500 motion-reduce:transition-none"
              style={{
                transitionDelay: open ? `${120 + i * 80}ms` : "0ms",
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(24px)",
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => go("shop")}
          className="min-h-14 rounded-full bg-cherry px-8 text-lg font-semibold text-cream"
        >
          Order
        </button>
      </div>
    </>
  );
}
