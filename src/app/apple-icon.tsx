import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the logo mark on a full-bleed square (iOS rounds the corners itself). */
export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f1115" }}>
      <svg viewBox="0 0 28 28" width="180" height="180">
        <path d="M8 7h3.6v14H8z" fill="#ffffff" />
        <path d="M13 14l6.4-7h4.2l-6.2 7 6.4 7h-4.3z" fill="#d6f250" />
      </svg>
    </div>,
    size,
  );
}
