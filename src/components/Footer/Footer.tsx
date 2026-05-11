import Link from "next/link";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>FleaFlow</span>
          <p className={styles.tagline}>
            The Garden Route&apos;s digital flea market. From Mossel Bay to
            Plettenberg Bay.
          </p>
        </div>

        <div className={styles.links}>
          <div className={styles.linkGroup}>
            <span className={styles.linkGroupTitle}>Marketplace</span>
            <Link href="/marketplace" className={styles.link}>
              Browse All
            </Link>
            <Link href="/sign-up" className={styles.link}>
              Become a Vendor
            </Link>
          </div>
          <div className={styles.linkGroup}>
            <span className={styles.linkGroupTitle}>Support</span>
            <Link href="#" className={styles.link}>
              How It Works
            </Link>
            <Link href="#" className={styles.link}>
              Contact
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} FleaFlow. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
