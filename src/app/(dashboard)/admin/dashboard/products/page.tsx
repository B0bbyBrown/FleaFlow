import type { Metadata } from "next";
import styles from "../../../layout.module.css";

export const metadata: Metadata = { title: "Review Products" };

export default function AdminProductsPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Products</h1>
        <p className={styles.pageDescription}>
          Review submitted products, approve or reject listings, and enforce
          quality standards.
        </p>
      </div>
      <div className={styles.comingSoon}>
        <div className={styles.comingSoonIcon}>📦</div>
        <h2 className={styles.comingSoonTitle}>Product Review Coming Soon</h2>
        <p className={styles.comingSoonText}>
          Product approval queue, listing moderation, and quality checks will
          be available here.
        </p>
      </div>
    </>
  );
}
