import { ImageResponse } from "next/og";

// Social share card (link previews on iMessage, WhatsApp, X, Instagram, etc.)
export const runtime = "edge";
export const alt = "HINOSO Pods — Quiet warmth, where you want it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background:
            "radial-gradient(60% 60% at 50% 45%, #FFFFFF 0%, #F8F7F3 70%)",
          color: "#2A2A2A",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 30,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#8D9A88",
            }}
          />
          <div
            style={{
              fontSize: 26,
              letterSpacing: 14,
              color: "#77836F",
            }}
          >
            HINOSO PODS
          </div>
        </div>

        <div style={{ fontSize: 132, fontWeight: 400, letterSpacing: 24 }}>
          HINOSO
        </div>

        <div
          style={{
            fontSize: 46,
            color: "#4A4843",
            marginTop: 18,
          }}
        >
          Quiet warmth, where you want it.
        </div>
      </div>
    ),
    { ...size }
  );
}
