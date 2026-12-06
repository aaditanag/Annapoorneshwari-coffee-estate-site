import { ImageResponse } from "next/og";

export const alt = "Annapoorneshwari Coffee Estate · Est. 1925";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Note: next/og ships a default sans font; to use Fraunces here, embed the TTF via the `fonts` option.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#1E2B22",
          color: "#F2E8D8",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 10, opacity: 0.8 }}>EST. 1925</div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 24, textAlign: "center", lineHeight: 1.05 }}>
          Annapoorneshwari
        </div>
        <div style={{ fontSize: 52, marginTop: 8 }}>Coffee Estate</div>
        <div style={{ width: 120, height: 4, background: "#9B2C1F", marginTop: 40 }} />
        <div style={{ fontSize: 28, marginTop: 32, opacity: 0.85 }}>Siravase · Chikkamagaluru · 906 m</div>
      </div>
    ),
    size,
  );
}
