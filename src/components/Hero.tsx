"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import styles from "./Hero.module.css";

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProject = PROJECTS[activeIdx];
  const secondaryScreen =
    activeProject.galleryImages[1] ?? activeProject.coverImage;

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % PROJECTS.length);
  };

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className="container">
        <div className={styles.layout}>
          {/* Left Editorial Column */}
          <div className={styles.contentCol}>
            <span className="eyebrow">{SITE_CONFIG.tagline}</span>

            <h1 id="hero-heading" className={styles.headline}>
              We Build <em>Digital Experiences</em> That Make Businesses Stand
              Out.
            </h1>

            <p className={styles.description}>
              From powerful business websites to advanced web applications, we
              create digital solutions designed to help businesses grow.
            </p>

            <div className={styles.ctaGroup}>
              <Link href="#work" className="btn-primary">
                <span>Explore Our Work</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </Link>
              <Link href="#contact" className="btn-secondary">
                <span>Start a Project</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className={styles.metricsBar} aria-label="Agency Highlights">
              <div className={styles.metricItem}>
                <span className={styles.metricValue}>
                  {String(PROJECTS.length).padStart(2, "0")}+
                </span>
                <span className={styles.metricLabel}>Live Launches</span>
              </div>
              <div className={styles.metricItem}>
                <span className={styles.metricValue}>Full-Stack</span>
                <span className={styles.metricLabel}>Web &amp; SaaS Craft</span>
              </div>
              <div className={styles.metricItem}>
                <span className={styles.metricValue}>3 Devices</span>
                <span className={styles.metricLabel}>Responsive QA</span>
              </div>
            </div>
          </div>

          {/* Right Dark Architectural Multi-Device Stage */}
          <div className={styles.stageCard}>
            <div className={styles.stageHeader}>
              <div
                className={styles.projectDots}
                role="tablist"
                aria-label="Select featured project preview"
              >
                {PROJECTS.map((project, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Preview ${project.name}`}
                      onClick={() => setActiveIdx(idx)}
                      className={`${styles.projectPill} ${
                        isActive ? styles.projectPillActive : ""
                      }`}
                    >
                      {project.order}
                    </button>
                  );
                })}
              </div>

              <div className={styles.navArrows}>
                <button
                  type="button"
                  className={styles.arrowBtn}
                  aria-label="Previous featured project"
                  onClick={handlePrev}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.arrowBtn}
                  aria-label="Next featured project"
                  onClick={handleNext}
                >
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.slug}
                initial={{ opacity: 0.72, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.72, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={styles.collageCanvas}
              >
                {/* Primary Desktop Browser Mockup */}
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className={styles.desktopFrame}
                  aria-label={`View ${activeProject.name} case study`}
                >
                  <div className={styles.browserBar}>
                    <div className={styles.trafficDots} aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className={styles.browserUrl}>
                      {activeProject.liveUrl
                        ? activeProject.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                        : activeProject.name}
                    </span>
                    <span style={{ width: "1rem" }} aria-hidden="true" />
                  </div>
                  <div className={styles.desktopScreen}>
                    <Image
                      src={activeProject.coverImage.src}
                      alt={activeProject.coverImage.alt}
                      fill
                      priority
                      sizes="(max-width: 1080px) 90vw, 46vw"
                      className={styles.deviceImg}
                    />
                  </div>
                </Link>

                {/* Overlapping Tablet Secondary Screen */}
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className={styles.tabletFrame}
                  aria-label={`View ${activeProject.name} showcase screen`}
                >
                  <div className={styles.tabletScreen}>
                    <Image
                      src={secondaryScreen.src}
                      alt={secondaryScreen.alt}
                      fill
                      priority
                      sizes="(max-width: 1080px) 44vw, 22vw"
                      className={styles.deviceImg}
                    />
                  </div>
                </Link>

                {/* Overlapping Mobile Phone Mockup */}
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className={styles.mobileFrame}
                  aria-label={`View ${activeProject.name} mobile screen`}
                >
                  <div className={styles.mobileNotch} aria-hidden="true" />
                  <div className={styles.mobileScreen}>
                    <Image
                      src={activeProject.mobilePreview.src}
                      alt={activeProject.mobilePreview.alt}
                      fill
                      priority
                      sizes="(max-width: 600px) 120px, 160px"
                      className={styles.deviceImg}
                    />
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>

            <div className={styles.stageFooter}>
              <div>
                <p className={styles.activeTitle}>{activeProject.name}</p>
                <p className={styles.activeCategory}>
                  {activeProject.categoryLabel}
                </p>
              </div>
              <div className={styles.stageLinks}>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.stageBtn}
                  >
                    <span>Live</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className={styles.stageBtn}
                >
                  <span>Case Study</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
