import type { Metadata } from "next";
import styles from "../../layout.module.css";
import { Badge } from "@/ui/Badge";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default function AdminDashboardPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>
          Admin Dashboard <Badge variant="danger">Admin</Badge>
        </h1>
        <p className={styles.pageDescription}>
          Approve vendors, review products, and manage the marketplace.
        </p>
      </div>

      <div className={styles.comingSoon}>
        <div className={styles.comingSoonIcon}>🛠️</div>
        <h2 className={styles.comingSoonTitle}>Admin Tools Coming Soon</h2>
        <p className={styles.comingSoonText}>
          Vendor approvals, product reviews, order management, and analytics
          will be available here.
        </p>
      </div>
    </>
  );
}
