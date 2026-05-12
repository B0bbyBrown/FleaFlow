import type { Metadata } from "next";
import styles from "../../../layout.module.css";

export const metadata: Metadata = { title: "All Orders" };

export default function AdminOrdersPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Orders</h1>
        <p className={styles.pageDescription}>
          View all marketplace orders, track statuses, and handle disputes.
        </p>
      </div>
      <div className={styles.comingSoon}>
        <div className={styles.comingSoonIcon}>🧾</div>
        <h2 className={styles.comingSoonTitle}>Order Overview Coming Soon</h2>
        <p className={styles.comingSoonText}>
          Full order history, status tracking, and refund management will be
          available here.
        </p>
      </div>
    </>
  );
}
