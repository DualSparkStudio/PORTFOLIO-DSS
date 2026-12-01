"use client";

import { motion } from "framer-motion";
import { EXPERTISE_GROUPS } from "@/data/agency";
import styles from "./ExpertiseSection.module.css";

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className={styles.section}
      aria-labelledby="expertise-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="eyebrow eyebrow-dark">Our Expertise</span>
            <h2 id="expertise-heading" className={styles.heading}>
              Production-Ready Stack Across Frontend, Backend &amp; Cloud
            </h2>
          </div>
          <p className={styles.lead}>
            We pair clean modern interfaces with dependable backend frameworks,
            relational and document databases, payment gateways, and AI APIs.
          </p>
        </div>

        <div className={styles.rows}>
          {EXPERTISE_GROUPS.map((group, idx) => (
            <motion.div
              key={group.category}
              className={styles.row}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <div>
                <h3 className={styles.category}>{group.category}</h3>
                <p className={styles.subtitle}>{group.subtitle}</p>
              </div>
              <ul className={styles.pills} aria-label={`${group.category} technologies`}>
                {group.items.map((tech) => (
                  <li key={tech} className={styles.pill}>
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
