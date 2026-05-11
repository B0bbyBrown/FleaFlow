import Link from "next/link";
import styles from "./Header.module.css";
import { Button } from "@/ui/Button";
import { auth } from "@/lib/auth";

export async function Header() {
  const session = await auth();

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
          {session?.user?.role === "VENDOR" && (
            <Link href="/vendor/dashboard" className={styles.navLink}>
              Dashboard
            </Link>
          )}
          {session?.user?.role === "ADMIN" && (
            <Link href="/admin/dashboard" className={styles.navLink}>
              Admin
            </Link>
          )}
        </nav>

        <div className={styles.actions}>
          {session ? (
            <Link href="/api/auth/signout">
              <Button variant="outline" size="sm">
                Sign Out
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/sign-in">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/sign-up" className={styles.desktopOnly}>
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
