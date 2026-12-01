"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Eye, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectEntry,
  type ProjectFilterCategory,
} from "@/data/projects";
import styles from "./PortfolioSection.module.css";

type PreviewTab = "desktop" | "showcase" | "mobile";

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>("All");
  const [previewProject, setPreviewProject] = useState<ProjectEntry | null>(
    null
  );
  const [previewTab, setPreviewTab] = useState<PreviewTab>("desktop");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) =>
          project.filterCategories.includes(activeFilter)
        );

  const getCategoryCount = (filter: ProjectFilterCategory) => {
    if (filter === "All") return PROJECTS.length;
    return PROJECTS.filter((project) =>
      project.filterCategories.includes(filter)
    ).length;
  };

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewProject]);

  const openPreview = (project: ProjectEntry) => {
    setPreviewTab("desktop");
    setPreviewProject(project);
  };

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className="container">
        {/* 3. PORTFOLIO INTRODUCTION */}
        <div className={styles.introRow}>
          <div>
            <span className="eyebrow">Portfolio Introduction</span>
            <h2 id="work-heading" className={styles.heading}>
              Selected Work
            </h2>
          </div>
          <div className={styles.introRight}>
            <p className={styles.description}>
              A collection of digital experiences, thoughtfully designed and
              developed to solve real business challenges.
            </p>
            <div className={styles.countBadge}>
              <span>
                {String(filteredProjects.length).padStart(2, "0")} of{" "}
                {String(PROJECTS.length).padStart(2, "0")} Featured Projects
              </span>
            </div>
          </div>
        </div>

        {/* 4. FEATURED PROJECTS & FILTERS */}
        <div className={styles.filterBar}>
          <div
            className={styles.filterGroup}
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_FILTERS.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`${styles.filterBtn} ${
                    isActive ? styles.filterBtnActive : ""
                  }`}
                >
                  <span>{category}</span>
                  <span className={styles.filterCount}>
                    ({getCategoryCount(category)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className={styles.projectsGrid}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={styles.card}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className={styles.mediaWrap}
                  aria-label={`Open ${project.name} case study`}
                >
                  <div className={styles.deviceComposite}>
                    <div className={styles.browserFrame}>
                      <div className={styles.frameTop}>
                        <div className={styles.dots} aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                        <span>{project.categoryLabel}</span>
                        <span>{project.timeline}</span>
                      </div>
                      <div className={styles.imageBox}>
                        {project.coverImage.isPlaceholder && (
                          <span className={styles.placeholderTag}>
                            Mockup Placeholder
                          </span>
                        )}
                        <Image
                          src={project.coverImage.src}
                          alt={project.coverImage.alt}
                          fill
                          sizes="(max-width: 960px) 92vw, 44vw"
                          className={styles.coverImg}
                        />
                      </div>
                    </div>

                    <div className={styles.mobileInset} aria-hidden="true">
                      <div className={styles.mobileInsetScreen}>
                        <Image
                          src={project.mobilePreview.src}
                          alt=""
                          fill
                          sizes="120px"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    </div>
                  </div>
                </Link>

                <div className={styles.cardBody}>
                  <div className={styles.cardMeta}>
                    <span className={styles.category}>
                      {project.categoryLabel}
                    </span>
                    <span className={styles.order}>{project.order}</span>
                  </div>

                  <h3 className={styles.title}>{project.name}</h3>
                  <p className={styles.intro}>{project.shortIntro}</p>

                  <ul
                    className={styles.techList}
                    aria-label={`Technologies used in ${project.name}`}
                  >
                    {project.technologies.map((tech) => (
                      <li key={tech} className={styles.techTag}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.cardActions}>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.liveBtn}
                      >
                        <span>View Live Website</span>
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className={styles.liveBtn}
                        onClick={() => openPreview(project)}
                      >
                        <span>View Live Website</span>
                        <Eye size={15} aria-hidden="true" />
                      </button>
                    )}

                    <Link
                      href={`/projects/${project.slug}`}
                      className={styles.detailsBtn}
                    >
                      <span>View Project Details</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {previewProject && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="preview-modal-title"
              className={styles.modalDialog}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <div>
                  <span className={styles.category}>
                    {previewProject.categoryLabel}
                  </span>
                  <h3
                    id="preview-modal-title"
                    style={{ fontSize: "1.45rem", marginTop: "0.2rem" }}
                  >
                    {previewProject.name} — Interactive Mockup Preview
                  </h3>
                </div>
                <button
                  type="button"
                  className={styles.modalClose}
                  aria-label="Close preview modal"
                  onClick={() => setPreviewProject(null)}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.modalTabs} role="tablist" aria-label="Mockup viewport">
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === "desktop"}
                  onClick={() => setPreviewTab("desktop")}
                  className={`${styles.modalTab} ${
                    previewTab === "desktop" ? styles.modalTabActive : ""
                  }`}
                >
                  Desktop Cover
                </button>
                {previewProject.galleryImages[1] && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewTab === "showcase"}
                    onClick={() => setPreviewTab("showcase")}
                    className={`${styles.modalTab} ${
                      previewTab === "showcase" ? styles.modalTabActive : ""
                    }`}
                  >
                    Module View
                  </button>
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === "mobile"}
                  onClick={() => setPreviewTab("mobile")}
                  className={`${styles.modalTab} ${
                    previewTab === "mobile" ? styles.modalTabActive : ""
                  }`}
                >
                  Mobile View
                </button>
              </div>

              <div className={styles.modalImageWrap}>
                {previewTab === "mobile" ? (
                  <div className={styles.modalMobileStage}>
                    <div className={styles.modalMobileInner}>
                      <Image
                        src={previewProject.mobilePreview.src}
                        alt={previewProject.mobilePreview.alt}
                        fill
                        sizes="300px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </div>
                ) : (
                  <Image
                    src={
                      previewTab === "showcase" && previewProject.galleryImages[1]
                        ? previewProject.galleryImages[1].src
                        : previewProject.coverImage.src
                    }
                    alt={
                      previewTab === "showcase" && previewProject.galleryImages[1]
                        ? previewProject.galleryImages[1].alt
                        : previewProject.coverImage.alt
                    }
                    fill
                    sizes="(max-width: 820px) 92vw, 820px"
                    style={{ objectFit: "cover" }}
                  />
                )}
              </div>

              <div className={styles.modalFooter}>
                <p className={styles.modalNote}>
                  <strong>Live URL Pending:</strong> Placeholder mockups are
                  shown so no live domain is fabricated. Paste your deployed URL
                  into <code>liveUrl</code> in <code>src/data/projects.ts</code>.
                </p>
                <Link
                  href={`/projects/${previewProject.slug}`}
                  className="btn-primary"
                  onClick={() => setPreviewProject(null)}
                >
                  <span>Open Full Case Study</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
