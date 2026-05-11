import type { Metadata } from "next";
import styles from "../../layout.module.css";
import { Badge } from "@/ui/Badge";

export const metadata: Metadata = {
  title: "Vendor Dashboard",
};

export default function VendorDashboardPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>
          Vendor Dashboard <Badge variant="warning">Beta</Badge>
        </h1>
        <p className={styles.pageDescription}>
          Manage your products, track orders, and view your earnings.
        </p>
      </div>

      <div className={styles.comingSoon}>
        <div className={styles.comingSoonIcon}>📦</div>
        <h2 className={styles.comingSoonTitle}>Dashboard Coming Soon</h2>
        <p className={styles.comingSoonText}>
          Your vendor tools are being built. You&apos;ll be able to manage
          listings, track orders, and view earnings here.
        </p>
      </div>
    </>
  );
}
