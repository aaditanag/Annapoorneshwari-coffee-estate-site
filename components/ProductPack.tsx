import Image from "next/image";
import { useId } from "react";
import type { Product } from "@/lib/products";

export const SHADOW_REST = "drop-shadow(0px 10px 10px rgba(30,43,34,0.28))";
export const SHADOW_LIFT = "drop-shadow(0px 40px 32px rgba(30,43,34,0.38))";

/** Stand-up pouch. Fills its parent (parent should be 2:3). Swap to a real photo via product.image. */
export default function ProductPack({ product, priority = false }: { product: Product; priority?: boolean }) {
  const uid = useId().replace(/:/g, "");

  if (product.image) {
    return (
      <div className="relative h-full w-full">
        <Image
          src={product.image}
          alt={`${product.name} ${product.variety} coffee pack`}
          fill
          sizes="(max-width: 768px) 45vw, 300px"
          className="object-contain"
          priority={priority}
        />
      </div>
    );
  }

  const nameSize = product.name.length <= 9 ? 25 : product.name.length <= 12 ? 20 : 15;
  const body = `body-${uid}`;
  const sheen = `sheen-${uid}`;

  return (
    <svg
      viewBox="0 0 200 300"
      className="h-full w-full"
      role="img"
      aria-label={`${product.name} ${product.variety} coffee pack`}
    >
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={product.accent} />
          <stop offset="1" stopColor={product.accent} stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id={sheen} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.22" />
          <stop offset="0.12" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="0.3" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.8" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      {/* pouch body */}
      <path
        d="M30 14 H170 L180 36 L186 264 Q186 288 162 288 H38 Q14 288 14 264 L20 36 Z"
        fill={`url(#${body})`}
      />
      {/* crimped top seal */}
      <path d="M30 14 H170 L176 30 H24 Z" fill="#000" fillOpacity="0.18" />
      {[18, 22, 26].map((y) => (
        <line key={y} x1="28" x2="172" y1={y} y2={y} stroke="#000" strokeOpacity="0.18" />
      ))}
      {/* tear notch */}
      <circle cx="30" cy="40" r="3" fill="#000" fillOpacity="0.25" />
      {/* degassing valve */}
      <circle cx="100" cy="58" r="11" fill="#f2e8d8" fillOpacity="0.9" />
      <circle cx="100" cy="58" r="6" fill="none" stroke="#4a2e20" strokeOpacity="0.55" strokeWidth="1.5" />
      <circle cx="100" cy="58" r="2" fill="#4a2e20" fillOpacity="0.55" />
      {/* label */}
      <rect x="38" y="90" width="124" height="156" rx="8" fill="#f2e8d8" />
      <rect x="43" y="95" width="114" height="146" rx="5" fill="none" stroke="#4a2e20" strokeOpacity="0.35" />
      <g textAnchor="middle" fill="#4a2e20">
        <text x="100" y="120" fontSize="8.5" letterSpacing="2.4" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
          EST. 1925
        </text>
        <text
          x="100"
          y="164"
          fontSize={nameSize}
          fontWeight="600"
          style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
        >
          {product.name}
        </text>
        <line x1="76" x2="124" y1="178" y2="178" stroke="#9b2c1f" strokeWidth="1.5" />
        <text x="100" y="198" fontSize="9" letterSpacing="2" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
          {product.variety.toUpperCase()}
        </text>
        <text x="100" y="228" fontSize="7" letterSpacing="1.6" fillOpacity="0.7" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
          SIRAVASE · 906 M
        </text>
      </g>
      {/* plastic sheen */}
      <path
        d="M30 14 H170 L180 36 L186 264 Q186 288 162 288 H38 Q14 288 14 264 L20 36 Z"
        fill={`url(#${sheen})`}
      />
    </svg>
  );
}
