import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div style={{ width: 20, height: 74, background: "#fff", borderRadius: 3 }} />
            <div style={{ width: 22, height: 22, background: "#fff", borderRadius: 999 }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ width: 58, height: 20, background: "#fff", borderRadius: 3 }} />
            <div style={{ width: 58, height: 20, background: "#fff", borderRadius: 3 }} />
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
