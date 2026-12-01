import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/agency";
import { BrandMark } from "./BrandMark";
import styles from "./Footer.module.css";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brandRow}>
              <BrandMark size={48} tone="light" />
              <span className={styles.brandName}>{SITE_CONFIG.name}</span>
            </Link>
            <p className={styles.tagline}>{SITE_CONFIG.tagline}</p>
            <p className={styles.summary}>
              Custom website development and full-stack web application agency
              serving international businesses, hospitality brands, ecommerce
              labels, and growing startups.
            </p>
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--warm-beige)",
                fontWeight: 500,
              }}
            >
              Co-Founders:{" "}
              {SITE_CONFIG.coFounders.map((f) => f.name).join(" & ")}
            </p>
          </div>

          <div>
            <h2 className={styles.colHeading}>Navigation</h2>
            <ul className={styles.linkList}>
              {SITE_CONFIG.navLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#process" className={styles.link}>
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/#expertise" className={styles.link}>
                  Technical Stack
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>Services</h2>
            <ul className={styles.linkList}>
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.number}>
                  <Link href="/#services" className={styles.link}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>Contact</h2>
            <ul className={styles.linkList}>
              {SITE_CONFIG.phoneNumbers.map((phone) => (
                <li key={phone.tel}>
                  <a href={phone.tel} className={styles.link}>
                    <Phone size={15} aria-hidden="true" />
                    <span>Call: {phone.display}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className={styles.link}>
                  <Mail size={15} aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <span>{SITE_CONFIG.website}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>

            <div className={styles.socialRow} aria-label="Social Media">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialPill}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
