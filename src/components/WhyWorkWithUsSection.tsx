"use client";

import { motion } from "framer-motion";
import { DIFFERENTIATORS } from "@/data/agency";
import styles from "./WhyWorkWithUsSection.module.css";

export function WhyWorkWithUsSection() {
  return (
    <section className={styles.section} aria-labelledby="why-us-heading">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.stickyCol}>
            <span className="eyebrow">Why Work With Us</span>
            <h2 id="why-us-heading" className={styles.heading}>
              Engineering Discipline Built for Long-Term Value
            </h2>
            <p className={styles.lead}>
              Clients choose DualSpark Studio when they want a responsive
              technical partner who treats their business outcomes seriously—from
              first discovery call through post-launch evolution.
            </p>
          </div>

          <ol className={styles.list}>
            {DIFFERENTIATORS.map((item, idx) => (
              <motion.li
                key={item.number}
                className={styles.item}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <span className={styles.num}>{item.number}</span>
                <div>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.desc}>{item.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
