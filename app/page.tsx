import { site } from "@/lib/site";

export default function Home() {
  return (
    <main id="content" className="page-frame">
      <div
        style={{
          minHeight: "100svh",
          display: "grid",
          alignContent: "end",
          gap: "2.5rem",
          paddingBlock: "clamp(2rem, 6vw, 5rem)",
        }}
      >
        <div style={{ display: "grid", gap: "1.25rem", maxWidth: "52rem" }}>
          <p className="meta">
            {site.location} / {site.availability}
          </p>
          <h1
            style={{
              fontSize: "clamp(2.6rem, 8vw, 6.25rem)",
              maxWidth: "10ch",
            }}
          >
            {site.name}
          </h1>
          <p
            style={{
              maxWidth: "34rem",
              fontSize: "clamp(1rem, 1.6vw, 1.2rem)",
              color: "var(--text-muted)",
            }}
          >
            {site.role}. Building reliable software with care for product,
            performance, and the people using it.
          </p>
        </div>

        <hr className="rule" />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "1rem 2rem",
            alignItems: "baseline",
          }}
        >
          <a className="meta" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <p className="meta">Portfolio in progress.</p>
        </div>
      </div>
    </main>
  );
}
