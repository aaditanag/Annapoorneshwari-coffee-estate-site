"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/config";

/** Floating chat button: appears after the hero, steps aside on small screens while an Order button is on screen. */
export default function FloatingWhatsApp() {
  const [pastHero, setPastHero] = useState(false);
  const [orderVisible, setOrderVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.getElementById("hero")?.offsetHeight ?? 600;
      setPastHero(window.scrollY > h * 0.8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setOrderVisible(visible.size > 0);
    });
    document.querySelectorAll("[data-order-cta]").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const show = pastHero;
  return (
    <a
      href={whatsappLink("Hi! I'd like to know more about your coffee.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-lg transition duration-300 motion-reduce:transition-none ${
        show ? "" : "pointer-events-none translate-y-4 opacity-0"
      } ${orderVisible ? "max-lg:pointer-events-none max-lg:translate-y-4 max-lg:opacity-0" : ""}`}
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm5.200 14.100c-.2.600-1.300 1.200-1.800 1.200-.500.100-1 .300-3.300-.700-2.800-1.200-4.500-4-4.700-4.200-.100-.200-1.100-1.500-1.100-2.800s.700-2 1-2.300c.200-.300.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.1.300 0 .500l-.4.600c-.2.200-.3.400-.1.700.2.300.8 1.300 1.800 2.100 1.200 1.100 2.200 1.400 2.500 1.500.300.200.500.100.700-.1l.9-1.100c.200-.300.400-.2.700-.1l1.900.9c.300.100.500.200.500.400.100.200.1.800-.100 1.400Z" />
      </svg>
    </a>
  );
}
