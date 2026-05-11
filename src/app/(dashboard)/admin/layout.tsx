import Link from "next/link";
import styles from "../layout.module.css";

const ADMIN_NAV = [
  { href: "/admin/dashboard", label: "Overview" },
  { href: "/admin/dashboard/vendors", label: "Vendors" },
  { href: "/admin/dashboard/products", label: "Products" },
  { href: "/admin/dashboard/orders", label: "Orders" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.dashboardLayout}>
      <aside className={styles.sidebar}>
        <p className={styles.sidebarTitle}>Admin Dashboard</p>
        <nav className={styles.sidebarNav}>
          {ADMIN_NAV.map((item) => (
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
