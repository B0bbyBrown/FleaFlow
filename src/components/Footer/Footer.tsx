import Link from "next/link";
import styles from "./Footer.module.css";

const TOWNS = [
  "Mossel Bay",
  "George",
  "Wilderness",
  "Sedgefield",
  "Knysna",
  "Plettenberg Bay",
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>
            Flea<span className={styles.logoAccent}>Flow</span>
          </span>
          <p className={styles.tagline}>
            The Garden Route&apos;s digital flea market. Connecting local buyers
            and sellers from Mossel Bay to Plettenberg Bay.
          </p>
          <div className={styles.towns}>
            {TOWNS.map((town) => (
              <span key={town} className={styles.townTag}>
                {town}
              </span>
            ))}
          </div>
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
            <Link href="/#how-it-works" className={styles.link}>
              How It Works
            </Link>
          </div>

          <div className={styles.linkGroup}>
            <span className={styles.linkGroupTitle}>Categories</span>
            <Link href="/marketplace" className={styles.link}>
              Vintage &amp; Retro
            </Link>
            <Link href="/marketplace" className={styles.link}>
              Clothing
            </Link>
            <Link href="/marketplace" className={styles.link}>
              Furniture
            </Link>
            <Link href="/marketplace" className={styles.link}>
              Arts &amp; Crafts
            </Link>
          </div>

          <div className={styles.linkGroup}>
            <span className={styles.linkGroupTitle}>Support</span>
            <a
              href="mailto:hello@fleaflow.co.za"
              className={styles.link}
            >
              Contact Us
            </a>
            <Link href="/sign-in" className={styles.link}>
              Sign In
            </Link>
            <Link href="/sign-up" className={styles.link}>
              Create Account
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} FleaFlow. All rights reserved.
          </p>
          <div className={styles.social}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Instagram"
            >
              Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Facebook"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
