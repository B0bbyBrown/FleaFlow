import Link from "next/link";
import { Button } from "@/ui/Button";
import styles from "./page.module.css";

const CATEGORIES = [
  { name: "Vintage & Retro", emoji: "\u{1F4F7}", label: "Curated finds" },
  { name: "Clothing", emoji: "\u{1F45A}", label: "Thrift & pre-loved" },
  { name: "Furniture", emoji: "\u{1FA91}", label: "Upcycled pieces" },
  { name: "Arts & Crafts", emoji: "\u{1F3A8}", label: "Handmade goods" },
  { name: "Home & Garden", emoji: "\u{1F33F}", label: "Decor & plants" },
  { name: "Books & Records", emoji: "\u{1F4DA}", label: "Rare finds" },
  { name: "Kids & Toys", emoji: "\u{1F9F8}", label: "Gently used" },
  { name: "Collectibles", emoji: "\u{1F48E}", label: "One-of-a-kind" },
];

const STEPS = [
  {
    number: 1,
    icon: "\u{1F50D}",
    title: "Browse",
    description:
      "Explore unique items from vetted vendors across the Garden Route \u2014 clothing, vintage, crafts, furniture, and more.",
  },
  {
    number: 2,
    icon: "\u{1F512}",
    title: "Buy Securely",
    description:
      "Pay securely with Stripe. Every vendor is verified and every product is reviewed before it goes live.",
  },
  {
    number: 3,
    icon: "\u{1F4E6}",
    title: "Pick Up or Deliver",
    description:
      "Collect at a local market or choose delivery within the Garden Route. From Mossel Bay to Plett.",
  },
];

const TOWNS = [
  { name: "Mossel Bay", label: "Western Gateway" },
  { name: "George", label: "Garden Route Hub" },
  { name: "Wilderness", label: "Beach & Nature" },
  { name: "Sedgefield", label: "Slow Town" },
  { name: "Knysna", label: "Lagoon Town" },
  { name: "Plettenberg Bay", label: "Eastern Gem" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.heroTag}>Garden Route \u2022 South Africa</span>
          <h1 className={styles.heroTitle}>
            The Garden Route&apos;s{" "}
            <span className={styles.heroHighlight}>Digital Flea Market</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Discover unique pre-loved finds, handmade goods, and vintage
            treasures from vetted local vendors. Browse online, buy securely,
            and pick up at weekend markets or get it delivered.
          </p>
          <div className={styles.heroCta}>
            <Link href="/marketplace">
              <Button size="lg">Browse Marketplace</Button>
            </Link>
            <Link href="/sign-up">
              <Button variant="outline" size="lg">
                Start Selling
              </Button>
            </Link>
          </div>

          <div className={styles.trustBar}>
            <span className={styles.trustItem}>
              <span className={styles.trustIcon}>{"\u2705"}</span>
              Vetted vendors
            </span>
            <span className={styles.trustItem}>
              <span className={styles.trustIcon}>{"\u{1F512}"}</span>
              Secure payments
            </span>
            <span className={styles.trustItem}>
              <span className={styles.trustIcon}>{"\u{1F4CD}"}</span>
              100% local
            </span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.categories}>
        <span className={styles.sectionTag}>What You&apos;ll Find</span>
        <h2 className={styles.sectionTitle}>Shop by Category</h2>
        <p className={styles.sectionSubtitle}>
          From vintage vinyl to handmade ceramics, every stall has a story.
        </p>
        <div className={styles.categoryGrid}>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href="/marketplace"
              className={styles.categoryCard}
            >
              <span className={styles.categoryEmoji}>{cat.emoji}</span>
              <span className={styles.categoryName}>{cat.name}</span>
              <span className={styles.categoryCount}>{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className={styles.howItWorks}>
        <span className={styles.sectionTag}>Simple &amp; Secure</span>
        <h2 className={styles.sectionTitle}>How It Works</h2>
        <p className={styles.sectionSubtitle}>
          Three easy steps from browsing to owning your next favourite find.
        </p>
        <div className={styles.steps}>
          {STEPS.map((step) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.stepIcon}>{step.icon}</div>
              <span className={styles.stepNumber}>{step.number}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Banner */}
      <section className={styles.stats}>
        <div className={styles.statsInner}>
          <div>
            <div className={styles.statValue}>6</div>
            <div className={styles.statLabel}>Garden Route Towns</div>
          </div>
          <div>
            <div className={styles.statValue}>8+</div>
            <div className={styles.statLabel}>Product Categories</div>
          </div>
          <div>
            <div className={styles.statValue}>100%</div>
            <div className={styles.statLabel}>Local Vendors</div>
          </div>
          <div>
            <div className={styles.statValue}>24/7</div>
            <div className={styles.statLabel}>Online Market</div>
          </div>
        </div>
      </section>

      {/* Towns */}
      <section className={styles.towns}>
        <span className={styles.sectionTag}>From Coast to Coast</span>
        <h2 className={styles.sectionTitle}>Serving the Entire Garden Route</h2>
        <p className={styles.sectionSubtitle}>
          From Mossel Bay in the west to Plettenberg Bay in the east,
          FleaFlow connects buyers and sellers across the whole route.
        </p>
        <div className={styles.townGrid}>
          {TOWNS.map((town) => (
            <div key={town.name} className={styles.townCard}>
              <span className={styles.townName}>{town.name}</span>
              <span className={styles.townLabel}>{town.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.featured}>
        <span className={styles.sectionTag}>Fresh Finds</span>
        <h2 className={styles.sectionTitle}>Featured This Week</h2>
        <p className={styles.sectionSubtitle}>
          Handpicked items from our newest vendors.
        </p>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>{"\u{1F6CD}\uFE0F"}</div>
          <h3 className={styles.emptyTitle}>Vendors Are Setting Up</h3>
          <p className={styles.emptyDescription}>
            Our first vendors are stocking their stalls. Check back soon for
            unique finds from across the Garden Route.
          </p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaInner}>
          <span className={styles.ctaTag}>For Vendors</span>
          <h2 className={styles.ctaTitle}>
            Sell at the Garden Route&apos;s Biggest Online Market
          </h2>
          <p className={styles.ctaText}>
            Join FleaFlow and reach buyers from Mossel Bay to Plettenberg Bay.
            No stall fees, no early mornings \u2014 your shop is open 24/7.
          </p>
          <div className={styles.ctaFeatures}>
            <span className={styles.ctaFeature}>
              <span className={styles.ctaCheck}>{"\u2713"}</span> Free to list
            </span>
            <span className={styles.ctaFeature}>
              <span className={styles.ctaCheck}>{"\u2713"}</span> Simple dashboard
            </span>
            <span className={styles.ctaFeature}>
              <span className={styles.ctaCheck}>{"\u2713"}</span> Instant payouts
            </span>
          </div>
          <Link href="/sign-up">
            <Button size="lg">Apply to Sell</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
