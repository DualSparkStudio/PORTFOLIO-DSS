"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES } from "@/data/agency";
import { useInquiry } from "./InquiryContext";
import styles from "./ServicesSection.module.css";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { selectServiceAndScroll } = useInquiry();
  const activeService = SERVICES[activeIndex];

  return (
    <section
      id="services"
      className={styles.section}
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="eyebrow">What We Build</span>
            <h2 id="services-heading" className={styles.heading}>
              Specialized Web Engineering &amp; Digital Craft
            </h2>
          </div>
          <p className={styles.lead}>
            Select any capability below to inspect how we architect websites,
            ecommerce storefronts, hospitality flagships, and custom web
            applications for commercial impact.
          </p>
        </div>

        <div className={styles.splitLayout}>
          <div className={styles.indexList} role="tablist" aria-label="Services">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`${styles.rowBtn} ${
                    isActive ? styles.rowBtnActive : ""
                  }`}
                >
                  <span className={styles.num}>{service.number}</span>
                  <span className={styles.rowTitle}>{service.title}</span>
                  <span className={styles.rowScope}>{service.scope}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.spotlightCard} aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.number}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className={styles.spotEyebrow}>
                  Service {activeService.number} · {activeService.scope}
                </span>
                <h3 className={styles.spotTitle}>{activeService.title}</h3>
                <p className={styles.spotDesc}>{activeService.description}</p>

                <div className={styles.spotMeta}>
                  <span className={styles.spotTag}>Custom Code</span>
                  <span className={styles.spotTag}>Responsive Mobile-First</span>
                  <span className={styles.spotTag}>SEO &amp; Core Web Vitals</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className={styles.spotActions}>
              <span style={{ fontSize: "0.84rem", color: "var(--warm-beige)" }}>
                Ready to scope this?
              </span>
              <button
                type="button"
                className="btn-light"
                onClick={() => selectServiceAndScroll(activeService.title)}
              >
                <span>Inquire About This Service</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
