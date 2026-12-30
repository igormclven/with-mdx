import { ImageResponse } from "next/og";

export const alt = "MDX.lab — Markdown que se vuelve interactivo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(135deg, #160f2e 0%, #3b0764 52%, #164e63 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 800 }}
      >
        <div
          style={{
            display: "flex",
            width: 62,
            height: 62,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 16,
            background: "#db2777",
            fontSize: 30,
          }}
        >
          M
        </div>
        MDX.lab
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1.05, maxWidth: 940 }}>
          Markdown que se vuelve interactivo.
        </div>
        <div style={{ fontSize: 30, color: "#ddd6fe" }}>Next.js 16 · React 19 · MDX 3</div>
      </div>
    </div>,
    size,
  );
}
