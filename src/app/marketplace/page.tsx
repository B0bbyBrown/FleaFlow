import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketplace",
  description:
    "Browse unique finds from vetted vendors across the Garden Route.",
};

export default function MarketplacePage() {
  return (
    <div className="container" style={{ padding: "var(--space-12) var(--space-4)" }}>
      <h1
        style={{
          fontSize: "var(--text-3xl)",
          fontWeight: "var(--weight-bold)",
          marginBottom: "var(--space-2)",
        }}
      >
        Marketplace
      </h1>
      <p style={{ color: "var(--color-neutral-500)", marginBottom: "var(--space-8)" }}>
        Browse products from vetted Garden Route vendors.
      </p>

      <div
        style={{
          textAlign: "center",
          padding: "var(--space-16) 0",
          color: "var(--color-neutral-400)",
        }}
      >
        <p style={{ fontSize: "var(--text-4xl)", marginBottom: "var(--space-4)" }}>
          🏪
        </p>
        <p style={{ fontSize: "var(--text-lg)", fontWeight: "var(--weight-medium)" }}>
          The marketplace is being set up
        </p>
        <p style={{ fontSize: "var(--text-sm)", marginTop: "var(--space-2)" }}>
          Our first vendors are getting ready. Products will appear here soon.
        </p>
      </div>
    </div>
  );
}
