import { ImageResponse } from "next/og";

export const alt =
  "CARBONE — Collectif technologique indépendant. Concevoir. Construire. Faire évoluer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          padding: "64px 76px",
          background:
            "radial-gradient(circle at 82% 28%, rgba(165,251,15,0.18), transparent 34%), linear-gradient(125deg, #111713 0%, #18211a 58%, #101511 100%)",
          color: "#f6f8ef",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              width: 48,
              height: 48,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 12,
              background: "#a5fb0f",
              color: "#111713",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            C
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -1 }}>
            CARBONE
          </div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 78,
            color: "#a5fb0f",
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 4,
          }}
        >
          COLLECTIF TECHNOLOGIQUE INDÉPENDANT
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 24,
            fontSize: 68,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.08,
          }}
        >
          <span>Concevoir. Construire.</span>
          <span style={{ color: "#a5fb0f" }}>Faire évoluer.</span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 30,
            color: "#c3cbc1",
            fontSize: 23,
          }}
        >
          Des produits numériques pensés pour des usages concrets.
        </div>

        <div style={{ display: "flex", gap: 14, marginTop: 48 }}>
          {["UNIVIA", "BAMANASHOP"].map((name) => (
            <div
              key={name}
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid rgba(165,251,15,0.55)",
                borderRadius: 10,
                padding: "12px 20px",
                color: "#f6f8ef",
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
