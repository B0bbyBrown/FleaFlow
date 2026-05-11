import Link from "next/link";
import { Button } from "@/ui/Button";
import styles from "./page.module.css";

const STEPS = [
  {
    number: 1,
    title: "Browse",
    description:
      "Explore unique items from vetted vendors across the Garden Route — clothing, vintage, crafts, furniture, and more.",
  },
  {
    number: 2,
    title: "Buy",
    description:
      "Pay securely with Stripe. Every vendor is verified and every product is reviewed before it goes live.",
  },
  {
    number: 3,
    title: "Pick Up or Get It Delivered",
    description:
      "Collect at a local market or choose delivery within the Garden Route. From Mossel Bay to Plett.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.heroTag}>Garden Route</span>
          <h1 className={styles.heroTitle}>
            The Garden Route&apos;s Digital Flea Market
          </h1>
          <p className={styles.heroSubtitle}>
            Discover unique finds from vetted local vendors. Browse, buy, and
            pick up at weekend markets or get it delivered to your door.
          </p>
          <div className={styles.heroCta}>
            <Link href="/marketplace">
              <Button size="lg">Browse Marketplace</Button>
            </Link>
            <Link href="/sign-up">
              <Button variant="outline" size="lg">
                Become a Vendor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.howItWorks}>
        <h2 className={styles.sectionTitle}>How It Works</h2>
        <div className={styles.steps}>
          {STEPS.map((step) => (
            <div key={step.number} className={styles.step}>
              <span className={styles.stepNumber}>{step.number}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.featured}>
        <h2 className={styles.sectionTitle}>Featured Finds</h2>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🛍️</div>
          <h3 className={styles.emptyTitle}>Coming Soon</h3>
          <p className={styles.emptyDescription}>
            Our first vendors are setting up shop. Check back soon for unique
            finds from the Garden Route.
          </p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Sell at the Garden Route&apos;s Biggest Online Market</h2>
          <p className={styles.ctaText}>
            Join FleaFlow as a vendor. Reach buyers from Mossel Bay to
            Plettenberg Bay — online, every day.
          </p>
          <Link href="/sign-up">
            <Button size="lg">Apply to Sell</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
