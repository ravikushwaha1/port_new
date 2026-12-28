import { ImageResponse } from "next/og";
import { portfolioConfig } from "@/config/portfolio";

export const alt = portfolioConfig.seoTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090d14",
          padding: "64px",
          color: "#f1f5f9",
          borderBottom: "10px solid #2dd4bf",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#2dd4bf",
          }}
        >
          <span>{portfolioConfig.initials} · SOFTWARE ENGINEER</span>
          <span>{portfolioConfig.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 82, lineHeight: 1.04, fontWeight: 700 }}>
            {portfolioConfig.name}
          </div>
          <div style={{ fontSize: 34, color: "#94a3b8", maxWidth: "920px", lineHeight: 1.4 }}>
            Full-Stack Web Applications · Java &amp; Spring Boot · Applied Computer Vision &amp; ML
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #1e293b",
            paddingTop: "24px",
            fontSize: 20,
            color: "#94a3b8",
          }}
        >
          <span>Sri Eshwar College of Engineering · B.E. CSE (2024–2028)</span>
          <span>{portfolioConfig.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
