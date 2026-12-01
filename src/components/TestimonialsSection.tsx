"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/testimonials";
import styles from "./TestimonialsSection.module.css";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="testimonials-heading"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") handlePrev();
        if (e.key === "ArrowRight") handleNext();
      }}
    >
      <div className="container">
        <div className={styles.topRow}>
          <div>
            <span className="eyebrow eyebrow-dark">Client Voices</span>
            <h2 id="testimonials-heading" className={styles.heading}>
              Client Feedback &amp; Partnerships
            </h2>
          </div>

          <div className={styles.controls} aria-label="Testimonial Slider Controls">
            <button
              type="button"
              className={styles.arrowBtn}
              aria-label="Previous testimonial"
              onClick={handlePrev}
            >
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.arrowBtn}
              aria-label="Next testimonial"
              onClick={handleNext}
            >
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className={styles.card} aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {current.isTemplate && (
                <div className={styles.templateBanner}>
                  <span>
                    Editable Testimonial Slot · Replace in
                    src/data/testimonials.ts
                  </span>
                </div>
              )}

              <blockquote className={styles.quote}>
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className={styles.footerRow}>
                <div>
                  <p className={styles.authorName}>{current.authorName}</p>
                  <p className={styles.authorMeta}>
                    {current.authorRole} · {current.company}
                  </p>
                </div>
                <span className={styles.projectPill}>{current.projectType}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={styles.dots} role="tablist" aria-label="Choose testimonial">
          {TESTIMONIALS.map((entry, idx) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show testimonial ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`${styles.dotBtn} ${
                idx === activeIndex ? styles.dotBtnActive : ""
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
