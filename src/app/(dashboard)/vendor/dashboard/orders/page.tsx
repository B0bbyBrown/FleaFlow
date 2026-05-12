import type { Metadata } from "next";
import styles from "../../../layout.module.css";

export const metadata: Metadata = { title: "My Orders" };

export default function VendorOrdersPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Orders</h1>
        <p className={styles.pageDescription}>
          View and manage orders placed for your products.
        </p>
      </div>
      <div className={styles.comingSoon}>
        <div className={styles.comingSoonIcon}>📋</div>
        <h2 className={styles.comingSoonTitle}>Order Management Coming Soon</h2>
        <p className={styles.comingSoonText}>
          Track incoming orders, update statuses, and coordinate pickup or
          delivery here.
        </p>
      </div>
    </>
  );
}
