"use client";

import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";
import styles from "./AboutSection.module.css";

const CLIENT_SECTORS = [
  "International Businesses",
  "Hotels & Resorts",
  "Restaurants & Cafes",
  "Startups",
  "Ecommerce Brands",
  "Local Businesses",
];

const ENGINEERING_PILLARS = [
  {
    title: "Custom Full-Stack Engineering",
    text: "We write clean, maintainable frontend and backend code—built around your exact operational logic rather than rigid pre-made templates.",
  },
  {
    title: "Performance & Core Web Vitals",
    text: "Every build prioritizes fast initial paint, lean asset delivery, semantic HTML, and crisp responsiveness across desktop, tablet, and mobile.",
  },
  {
    title: "Scalable Architecture",
    text: "From marketing flagships to multi-role web applications, our databases and API layers are structured to grow alongside your business.",
  },
  {
    title: "Crafted Design Meets Reliability",
    text: "Thoughtful editorial presentation earns trust in seconds; rigorous testing and ongoing technical support keep that trust intact long-term.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className={styles.grid}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <span className="eyebrow">About Us</span>
            <h2 id="about-heading" className={styles.heading}>
              Technology Meets <em>Creativity.</em>
            </h2>
            <p className={styles.lead}>
              DualSpark Studio is a development-focused web engineering agency
              building high-performing websites, ecommerce platforms, and custom
              web applications.
            </p>
            <p className={styles.body}>
              While aesthetics create the first impression, software architecture
              determines whether a digital product actually converts visitors,
              handles real customer workflows, and stays reliable under growth.
              We combine editorial visual discipline with full-stack engineering
              across Next.js, React, Node.js, Django, and modern cloud
              infrastructure.
            </p>

            <div className={styles.clientsBox}>
              <p className={styles.clientsLabel}>Co-Founders</p>
              <div className={styles.foundersGrid}>
                {SITE_CONFIG.coFounders.map((founder) => (
                  <div key={founder.name} className={styles.founderCard}>
                    <p className={styles.founderName}>{founder.name}</p>
                    <p className={styles.founderRole}>
                      {founder.role} · {SITE_CONFIG.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.clientsBox}>
              <p className={styles.clientsLabel}>Industries We Partner With</p>
              <ul className={styles.clientTags}>
                {CLIENT_SECTORS.map((sector) => (
                  <li key={sector} className={styles.clientTag}>
                    {sector}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            className={styles.pillarsCard}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {ENGINEERING_PILLARS.map((pillar) => (
              <div key={pillar.title} className={styles.pillarItem}>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarText}>{pillar.text}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
