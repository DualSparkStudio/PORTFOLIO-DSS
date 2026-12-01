"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";
import { BrandMark } from "./BrandMark";
import styles from "./Header.module.css";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="DualSpark Studio Home">
          <BrandMark size={44} tone="dark" />
          <span className={styles.brandText}>
            <span className={styles.brandName}>{SITE_CONFIG.name}</span>
            <span className={styles.brandSub}>Web Engineering Agency</span>
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary Navigation">
          <ul className={styles.navList}>
            {SITE_CONFIG.navLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={styles.navLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#contact" className={styles.cta}>
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>

        <button
          type="button"
          className={styles.mobileToggle}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={20} aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className={styles.mobileDrawer}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.drawerTop}>
              <Link
                href="/"
                className={styles.brand}
                onClick={() => setMobileOpen(false)}
              >
                <BrandMark size={40} tone="light" />
                <span className={styles.brandText}>
                  <span
                    className={styles.brandName}
                    style={{ color: "var(--coconut-white)" }}
                  >
                    {SITE_CONFIG.name}
                  </span>
                  <span
                    className={styles.brandSub}
                    style={{ color: "var(--warm-beige)" }}
                  >
                    {SITE_CONFIG.domain}
                  </span>
                </span>
              </Link>

              <button
                type="button"
                className={styles.drawerClose}
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className={styles.drawerNav} aria-label="Mobile Navigation Links">
              {SITE_CONFIG.navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={styles.drawerLink}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div style={{ marginTop: "1rem" }}>
                <Link
                  href="/#contact"
                  className="btn-light"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </nav>

            <div className={styles.drawerFooter}>
              {SITE_CONFIG.phoneNumbers.map((phone) => (
                <a key={phone.tel} href={phone.tel}>
                  Call: {phone.display}
                </a>
              ))}
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: {SITE_CONFIG.whatsappDisplay}
              </a>
              <a
                href={SITE_CONFIG.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SITE_CONFIG.website}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
