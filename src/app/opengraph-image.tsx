import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

// Route segment config
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Editorial dark social card. Rendered by Satori (next/og) — flexbox only,
 * no CSS grid; every element with multiple children needs display:flex.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08090a",
          padding: "80px",
          position: "relative",
        }}
      >
        {/* Aurora glow */}
        <div
          style={{
            position: "absolute",
            top: "-200px",
            left: "-100px",
            width: "700px",
            height: "700px",
            background:
              "radial-gradient(circle, rgba(45,212,191,0.22), rgba(8,9,10,0) 70%)",
            display: "flex",
          }}
        />

        {/* Top row: availability */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "999px",
              backgroundColor: "#2dd4bf",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: "24px",
              color: "#9a9ca3",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            {profile.availability}
          </div>
        </div>

        {/* Middle: name + role */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "112px",
              fontWeight: 700,
              color: "#ececee",
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
              display: "flex",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: "40px",
              fontWeight: 500,
              color: "#2dd4bf",
              marginTop: "24px",
              display: "flex",
            }}
          >
            {profile.role} · Full-Stack
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#9a9ca3",
              marginTop: "20px",
              maxWidth: "900px",
              lineHeight: 1.4,
              display: "flex",
            }}
          >
            {profile.tagline}
          </div>
        </div>

        {/* Bottom: socials */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            fontSize: "26px",
            color: "#7d7f88",
          }}
        >
          <div style={{ display: "flex" }}>github.com/saikishoreMSK</div>
          <div style={{ display: "flex", color: "#5e6066" }}>·</div>
          <div style={{ display: "flex" }}>in/saikishore-manthri</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
