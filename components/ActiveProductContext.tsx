"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { products, type Product } from "@/lib/products";

type Ctx = {
  index: number;
  setIndex: React.Dispatch<React.SetStateAction<number>>;
  product: Product;
  /** Accent colour mixed with cream, used for section backgrounds. */
  tint: string;
  /** True once the shelf slide has finished, so the traveller can measure it. */
  settled: boolean;
  setSettled: (v: boolean) => void;
};

const ActiveProductContext = createContext<Ctx | null>(null);

export function ActiveProductProvider({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const [settled, setSettled] = useState(false);
  const value = useMemo<Ctx>(() => {
    const product = products[index];
    return {
      index,
      setIndex,
      product,
      tint: `color-mix(in srgb, ${product.accent} 30%, #f2e8d8)`,
      settled,
      setSettled,
    };
  }, [index, settled]);
  return <ActiveProductContext.Provider value={value}>{children}</ActiveProductContext.Provider>;
}

export function useActiveProduct(): Ctx {
  const ctx = useContext(ActiveProductContext);
  if (!ctx) throw new Error("useActiveProduct must be used inside ActiveProductProvider");
  return ctx;
}
