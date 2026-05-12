import type { Metadata } from "next";
import styles from "../../../layout.module.css";

export const metadata: Metadata = { title: "Manage Vendors" };

export default function AdminVendorsPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Vendors</h1>
        <p className={styles.pageDescription}>
          Review vendor applications, approve or reject vendors, and manage
          active sellers.
        </p>
      </div>
      <div className={styles.comingSoon}>
        <div className={styles.comingSoonIcon}>👥</div>
        <h2 className={styles.comingSoonTitle}>Vendor Management Coming Soon</h2>
        <p className={styles.comingSoonText}>
          Vendor applications, vetting, and approval workflows will be available
          here.
        </p>
      </div>
    </>
  );
}
