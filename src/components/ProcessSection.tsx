"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/agency";
import styles from "./ProcessSection.module.css";

const STAGE_OUTPUTS = [
  "Business goals alignment, sitemap outline & technical scope brief",
  "Information architecture, database schema & milestone schedule",
  "Clean Next.js / React / backend implementation with live staging URLs",
  "Cross-browser QA, mobile viewport audit & Core Web Vitals verification",
  "Production launch with SSL, metadata, sitemap.xml & analytics readiness",
  "Post-launch SLA, security updates, backups & iterative feature upgrades",
];

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const progressPercent = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section
      id="process"
      className={styles.section}
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="eyebrow">Our Process</span>
            <h2 id="process-heading" className={styles.heading}>
              Structured From Discovery to Long-Term Support
            </h2>
          </div>
          <p className={styles.sub}>
            Every engagement follows a transparent six-stage engineering flow so
            you always know what is being built, tested, and shipped.
          </p>
        </div>

        <div className={styles.timelineTrack} aria-hidden="true">
          <div
            className={styles.timelineFill}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className={styles.stepsGrid}>
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <motion.button
                key={item.step}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${styles.stepCard} ${
                  isActive ? styles.stepActive : ""
                }`}
              >
                <span className={styles.stepNum}>STAGE {item.step}</span>
                <span className={styles.stepTitle}>{item.title}</span>
                <span className={styles.stepDesc}>{item.description}</span>
              </motion.button>
            );
          })}
        </div>

        <div className={styles.outputBar} aria-live="polite">
          <span className={styles.outputLabel}>
            Stage {PROCESS_STEPS[activeIndex].step} Deliverable
          </span>
          <span className={styles.outputValue}>
            {STAGE_OUTPUTS[activeIndex]}
          </span>
        </div>
      </div>
    </section>
  );
}
