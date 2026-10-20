import { ImageResponse } from "next/og";

import { siteConfig } from "@/data/site";

export const alt = siteConfig.name;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background:
            /* taste-skill-ignore */
            "radial-gradient(circle at top right, rgba(34,211,238,0.32), transparent 34%), linear-gradient(150deg, #08111b 0%, #060b10 48%, #02050a 100%)", // taste-skill-ignore
          color: "#fff",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 32,
            borderRadius: 36,
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: 28,
              textTransform: "uppercase",
              letterSpacing: 6,
              color: "#9feaff",
            }}
          >
            CreativePS-only Lua Proxy
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              style={{
                fontSize: 88,
                lineHeight: 1,
                maxWidth: 860,
                fontWeight: 700,
              }}
            >
              JzProxy Lua Script Bothax.
            </div>
            <div
              style={{
                fontSize: 30,
                lineHeight: 1.5,
                maxWidth: 880,
                color: "rgba(255,255,255,0.8)",
              }}
            >
              Elegant dark graphite landing page with blue-cyan accents for
              Bothax Android and Bothax PC.
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 28,
              color: "rgba(255,255,255,0.7)",
            }}
          >
            <div>play.creativeps.eu</div>
            <div>35 CPS • Rp 35.000</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
