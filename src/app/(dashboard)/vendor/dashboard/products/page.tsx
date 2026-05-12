import type { Metadata } from "next";
import styles from "../../../layout.module.css";

export const metadata: Metadata = { title: "My Products" };

export default function VendorProductsPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>My Products</h1>
        <p className={styles.pageDescription}>
          Manage your product listings, add new items, and track approval
          status.
        </p>
      </div>
      <div className={styles.comingSoon}>
        <div className={styles.comingSoonIcon}>🏷️</div>
        <h2 className={styles.comingSoonTitle}>Product Management Coming Soon</h2>
        <p className={styles.comingSoonText}>
          You&apos;ll be able to create, edit, and manage your product listings
          here.
        </p>
      </div>
    </>
  );
}
