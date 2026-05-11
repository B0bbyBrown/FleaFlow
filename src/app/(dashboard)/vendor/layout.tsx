import Link from "next/link";
import styles from "../layout.module.css";

const VENDOR_NAV = [
  { href: "/vendor/dashboard", label: "Overview" },
  { href: "/vendor/dashboard/products", label: "My Products" },
  { href: "/vendor/dashboard/orders", label: "Orders" },
];

export default function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.dashboardLayout}>
      <aside className={styles.sidebar}>
        <p className={styles.sidebarTitle}>Vendor Dashboard</p>
        <nav className={styles.sidebarNav}>
          {VENDOR_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.sidebarLink}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
