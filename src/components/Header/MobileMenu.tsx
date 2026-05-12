"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./MobileMenu.module.css";

interface MobileMenuProps {
  role?: string;
  isLoggedIn: boolean;
}

export function MobileMenu({ role, isLoggedIn }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.mobileOnly}>
      <button
        className={styles.burger}
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        <span className={`${styles.bar} ${open ? styles.barOpen1 : ""}`} />
        <span className={`${styles.bar} ${open ? styles.barOpen2 : ""}`} />
        <span className={`${styles.bar} ${open ? styles.barOpen3 : ""}`} />
      </button>

      {open && (
        <nav className={styles.menu} onClick={() => setOpen(false)}>
          <Link href="/marketplace" className={styles.menuLink}>
            Marketplace
          </Link>
          {role === "VENDOR" && (
            <Link href="/vendor/dashboard" className={styles.menuLink}>
              Vendor Dashboard
            </Link>
          )}
          {role === "ADMIN" && (
            <Link href="/admin/dashboard" className={styles.menuLink}>
              Admin Dashboard
            </Link>
          )}
          <div className={styles.menuDivider} />
          {isLoggedIn ? (
            <Link href="/api/auth/signout" className={styles.menuLink}>
              Sign Out
            </Link>
          ) : (
            <>
              <Link href="/sign-in" className={styles.menuLink}>
                Sign In
              </Link>
              <Link href="/sign-up" className={styles.menuLink}>
                Get Started
              </Link>
            </>
          )}
        </nav>
      )}
    </div>
  );
}
