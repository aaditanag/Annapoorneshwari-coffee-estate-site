"use client";

import { scrollToId } from "@/lib/lenis";

export default function ClosingCta({ closing }: { closing: string }) {
  return (
    <section aria-label="Order" className="bg-cherry px-4 py-24 text-center text-cream lg:py-32">
      <p className="mx-auto max-w-4xl font-heading text-2xl leading-snug sm:text-3xl lg:text-4xl">{closing}</p>
      <button
        type="button"
        onClick={() => scrollToId("shop")}
        className="mt-10 min-h-14 rounded-full bg-cream px-10 py-4 text-lg font-semibold text-cherry transition hover:bg-white"
      >
        Order your first bag
      </button>
    </section>
  );
}
