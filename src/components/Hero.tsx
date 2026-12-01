"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import styles from "./Hero.module.css";

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProject = PROJECTS[activeIdx];
  const secondaryScreen =
    activeProject.galleryImages[1] ?? activeProject.coverImage;

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className="container">
        <div className={styles.topMeta}>
          <span className="eyebrow">{SITE_CONFIG.tagline}</span>
          <span className={styles.availability}>
            <span className={styles.dot} aria-hidden="true" />
            <span>Websites · Ecommerce · Custom Web Applications</span>
          </span>
        </div>

        <div className={styles.headerGrid}>
          <h1 id="hero-heading" className={styles.headline}>
            We Build <em>Digital Experiences</em> That Make Businesses Stand Out.
          </h1>

          <div className={styles.introCol}>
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
          </div>
        </div>

        <div className={styles.stageWrapper}>
          <div className={styles.stageToolbar}>
            <div
              className={styles.switcherTabs}
              role="tablist"
              aria-label="Preview project across desktop, tablet, and mobile"
            >
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className={`${styles.switchTab} ${
                      isActive ? styles.switchTabActive : ""
                    }`}
                  >
                    <span className={styles.tabIndex}>{project.order}</span>
                    <span>{project.name}</span>
                  </button>
                );
              })}
            </div>

            <Link
              href={`/projects/${activeProject.slug}`}
              className={styles.stageCaseLink}
            >
              <span>Inspect Case Study</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.slug}
              initial={{ opacity: 0.72, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.72, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={styles.collageStage}
            >
              {/* Desktop Browser Mockup */}
              <Link
                href={`/projects/${activeProject.slug}`}
                className={styles.desktopFrame}
                aria-label={`View ${activeProject.name} desktop case study`}
              >
                <div className={styles.browserBar}>
                  <div className={styles.trafficDots} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className={styles.browserUrl}>
                    {activeProject.name} · {activeProject.categoryLabel}
                  </span>
                  <span style={{ width: "1.5rem" }} aria-hidden="true" />
                </div>
                <div className={styles.deviceImageWrap}>
                  <Image
                    src={activeProject.coverImage.src}
                    alt={activeProject.coverImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 56vw"
                    className={styles.deviceImage}
                  />
                </div>
              </Link>

              {/* Tablet + Mobile Mockups */}
              <div className={styles.rightDevices}>
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className={styles.tabletFrame}
                  aria-label={`View ${activeProject.name} tablet showcase`}
                >
                  <div className={styles.tabletBezelTop} aria-hidden="true">
                    <span className={styles.tabletCam} />
                  </div>
                  <div className={styles.tabletScreen}>
                    <Image
                      src={secondaryScreen.src}
                      alt={secondaryScreen.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 52vw, 24vw"
                      className={styles.deviceImage}
                    />
                  </div>
                </Link>

                <Link
                  href={`/projects/${activeProject.slug}`}
                  className={styles.mobileFrame}
                  aria-label={`View ${activeProject.name} mobile interface`}
                >
                  <div className={styles.mobileNotch} aria-hidden="true" />
                  <div className={styles.mobileScreen}>
                    <Image
                      src={activeProject.mobilePreview.src}
                      alt={activeProject.mobilePreview.alt}
                      fill
                      priority
                      sizes="(max-width: 600px) 210px, 14vw"
                      className={styles.deviceImage}
                    />
                  </div>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className={styles.stageCaption}>
            <span>
              Interactive multi-device preview · {activeProject.coverImage.caption}
            </span>
            <div className={styles.stageTags}>
              {activeProject.technologies.slice(0, 4).map((tech) => (
                <span key={tech} className={styles.stageTag}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
