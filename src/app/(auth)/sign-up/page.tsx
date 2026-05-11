"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/ui/Button";
import { Input } from "@/ui/Input";
import { registerUser } from "@/actions/auth";
import styles from "./page.module.css";

export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await registerUser(formData);

    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    router.push("/sign-in?registered=true");
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Create your account</h1>
          <p className={styles.subtitle}>
            Join the Garden Route&apos;s digital flea market
          </p>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            id="name"
            name="name"
            type="text"
            label="Full Name"
            placeholder="Your name"
            required
          />
          <Input
            id="email"
            name="email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            required
          />
          <Input
            id="password"
            name="password"
            type="password"
            label="Password"
            placeholder="At least 8 characters"
            minLength={8}
            required
          />

          <div className={styles.roleGroup}>
            <span className={styles.roleLabel}>I want to...</span>
            <div className={styles.roleOptions}>
              <label className={styles.roleOption}>
                <input
                  type="radio"
                  name="role"
                  value="CUSTOMER"
                  defaultChecked
                />
                <span className={styles.roleOptionLabel}>
                  <span className={styles.roleOptionTitle}>Buy</span>
                  <span className={styles.roleOptionDesc}>
                    Browse and purchase items
                  </span>
                </span>
              </label>
              <label className={styles.roleOption}>
                <input type="radio" name="role" value="VENDOR" />
                <span className={styles.roleOptionLabel}>
                  <span className={styles.roleOptionTitle}>Sell</span>
                  <span className={styles.roleOptionDesc}>
                    List and sell my products
                  </span>
                </span>
              </label>
            </div>
          </div>

          <Button type="submit" fullWidth disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <p className={styles.footer}>
          Already have an account?{" "}
          <Link href="/sign-in" className={styles.footerLink}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
