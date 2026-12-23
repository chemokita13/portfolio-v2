import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";

export const alt = "José María Pahino Leibu — Software engineering in Valladolid";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const subtitle =
    lang === "en"
      ? "Software Engineering Intern · Summer 2027"
      : "Software Engineering Intern · Prácticas Summer 2027";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 180px",
          backgroundColor: "#0E0F11",
          color: "#ECEAE4",
          border: "1px solid #262930",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#60A5FA",
            letterSpacing: "0.12em",
          }}
        >
          VALLADOLID, SPAIN
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              fontSize: 66,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
            }}
          >
            <div style={{ display: "flex" }}>José María</div>
            <div style={{ display: "flex" }}>Pahino Leibu</div>
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#B7B6B1" }}>
            {subtitle}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#B7B6B1" }}>
          jmpahino · jmpahino.dev
        </div>
      </div>
    ),
    size,
  );
}
