import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Marketplace | FleaFlow",
  description:
    "Browse unique finds from vetted vendors across the Garden Route. Vintage, clothing, furniture, crafts, and more.",
};

const CATEGORIES = [
  { name: "All", emoji: "\u{1F30D}", active: true },
  { name: "Vintage", emoji: "\u{1F4F7}" },
  { name: "Clothing", emoji: "\u{1F45A}" },
  { name: "Furniture", emoji: "\u{1FA91}" },
  { name: "Arts & Crafts", emoji: "\u{1F3A8}" },
  { name: "Home & Garden", emoji: "\u{1F33F}" },
  { name: "Books & Records", emoji: "\u{1F4DA}" },
  { name: "Kids & Toys", emoji: "\u{1F9F8}" },
  { name: "Collectibles", emoji: "\u{1F48E}" },
];

export default function MarketplacePage() {
  return (
    <>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <h1 className={styles.title}>Marketplace</h1>
          <p className={styles.subtitle}>
            Browse unique finds from vetted Garden Route vendors. Every item is
            reviewed before it goes live.
          </p>
        </div>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterRow}>
          {CATEGORIES.map((cat) => (
            <span
              key={cat.name}
              className={
                cat.active ? styles.filterChipActive : styles.filterChip
              }
            >
              <span className={styles.filterEmoji}>{cat.emoji}</span>
              {cat.name}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.emptyWrapper}>
          <div className={styles.emptyCard}>
            <div className={styles.emptyIcon}>{"\u{1F3EA}"}</div>
            <h2 className={styles.emptyTitle}>Stalls Are Opening Soon</h2>
            <p className={styles.emptyText}>
              Our first vendors are setting up their online stalls. Products
              from across the Garden Route will appear here shortly.
            </p>
            <div className={styles.emptyFeatures}>
              <span className={styles.emptyFeature}>
                <span className={styles.featureIcon}>{"\u2705"}</span>
                Vetted vendors
              </span>
              <span className={styles.emptyFeature}>
                <span className={styles.featureIcon}>{"\u{1F512}"}</span>
                Secure payments
              </span>
              <span className={styles.emptyFeature}>
                <span className={styles.featureIcon}>{"\u{1F69A}"}</span>
                Local delivery
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
