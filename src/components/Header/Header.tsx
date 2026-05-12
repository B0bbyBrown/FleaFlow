import Link from "next/link";
import styles from "./Header.module.css";
import { Button } from "@/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { auth } from "@/lib/auth";

export async function Header() {
  const session = await auth();
  const role = session?.user?.role;
  const isLoggedIn = !!session;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          Flea<span className={styles.logoAccent}>Flow</span>
        </Link>

        <nav className={`${styles.nav} ${styles.desktopOnly}`}>
          <Link href="/marketplace" className={styles.navLink}>
            Marketplace
          </Link>
          {role === "VENDOR" && (
            <Link href="/vendor/dashboard" className={styles.navLink}>
              Dashboard
            </Link>
          )}
          {role === "ADMIN" && (
            <Link href="/admin/dashboard" className={styles.navLink}>
              Admin
            </Link>
          )}
        </nav>

        <div className={styles.actions}>
          {isLoggedIn ? (
            <Link href="/api/auth/signout" className={styles.desktopOnly}>
              <Button variant="outline" size="sm">
                Sign Out
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/sign-in" className={styles.desktopOnly}>
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/sign-up" className={styles.desktopOnly}>
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
          <MobileMenu role={role} isLoggedIn={isLoggedIn} />
        </div>
      </div>
    </header>
  );
}
