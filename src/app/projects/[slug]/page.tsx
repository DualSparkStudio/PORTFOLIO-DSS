import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Info,
  MessageCircle,
} from "lucide-react";
import {
  PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";
import { CaseStudyDeviceShowcase } from "@/components/CaseStudyDeviceShowcase";
import styles from "./CaseStudy.module.css";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} — ${project.categoryLabel}`,
    description: project.shortIntro,
    openGraph: {
      title: `${project.name} | ${SITE_CONFIG.name}`,
      description: project.shortIntro,
      images: [
        {
          url: project.coverImage.src,
          width: project.coverImage.width,
          height: project.coverImage.height,
          alt: project.coverImage.alt,
        },
      ],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <article>
      {/* Hero & Project Summary */}
      <section className={styles.hero}>
        <div className="container">
          <Link href="/#work" className={styles.backLink}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>

          <div className={styles.heroHeader}>
            <div>
              <span className="eyebrow">
                Case Study {project.order} · {project.categoryLabel}
              </span>
              <h1 className={styles.title}>{project.name}</h1>
              <p className={styles.intro}>{project.shortIntro}</p>
            </div>

            <div className={styles.metaCard}>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>Sector</span>
                <span className={styles.metaValue}>{project.clientType}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>Category</span>
                <span className={styles.metaValue}>{project.categoryLabel}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>Delivery Timeline</span>
                <span className={styles.metaValue}>{project.timeline}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>Primary Deliverables</span>
                <span className={styles.metaValue}>
                  {project.deliverables.length} Modules
                </span>
              </div>
            </div>
          </div>

          <div className={styles.actionsRow}>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>View Live Website</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            ) : (
              <span className={styles.pendingBadge}>
                <Info size={15} aria-hidden="true" />
                <span>
                  Live URL Pending — Add deployed URL in src/data/projects.ts
                </span>
              </span>
            )}

            <Link href="/#contact" className="btn-secondary">
              <span>Request a Similar Build</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Discuss on WhatsApp</span>
            </a>
          </div>

          {/* Primary Full-Width Cover Screenshot */}
          <div className={styles.heroScreenshot}>
            <div className={styles.browserChrome}>
              <div className={styles.dots} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>{project.name} · Primary View</span>
              <span>{project.timeline}</span>
            </div>
            <div className={styles.fullImageBox}>
              <Image
                src={project.coverImage.src}
                alt={project.coverImage.alt}
                fill
                priority
                sizes="(max-width: 1320px) 94vw, 1220px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className={styles.captionBar}>
              <span>{project.coverImage.caption}</span>
              {project.coverImage.isPlaceholder && (
                <span>Temporary placeholder mockup — replaceable in /public/projects/</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Breakdown */}
      <section className={styles.detailsSection}>
        <div className="container">
          <div className={styles.overviewBlock}>
            <div>
              <span className="eyebrow">01 · Overview</span>
              <h2 className={styles.sectionHeading} style={{ marginTop: "0.7rem" }}>
                Project Overview
              </h2>
            </div>
            <p className={styles.overviewText}>{project.caseStudy.overview}</p>
          </div>

          <div className={styles.narrativeGrid}>
            <div className={styles.narrativeCard}>
              <h3 className={styles.cardTitle}>Client Requirements</h3>
              <ul className={styles.bulletList}>
                {project.caseStudy.clientRequirements.map((item) => (
                  <li key={item} className={styles.bulletItem}>
                    <span className={styles.bulletDot} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.narrativeCard}>
              <h3 className={styles.cardTitle}>Key Challenges</h3>
              <ul className={styles.bulletList}>
                {project.caseStudy.challenges.map((item) => (
                  <li key={item} className={styles.bulletItem}>
                    <span className={styles.bulletDot} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.narrativeCard}>
              <h3 className={styles.cardTitle}>Our Approach</h3>
              <ul className={styles.bulletList}>
                {project.caseStudy.approach.map((item) => (
                  <li key={item} className={styles.bulletItem}>
                    <span className={styles.bulletDot} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.narrativeCard}>
              <h3 className={styles.cardTitle}>Features Developed</h3>
              <ul className={styles.bulletList}>
                {project.caseStudy.featuresDeveloped.map((item) => (
                  <li key={item} className={styles.bulletItem}>
                    <Check
                      size={16}
                      style={{ color: "var(--coffee-brown)", marginTop: "0.2rem" }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.techBand}>
            <div>
              <span className="eyebrow">Technologies Used</span>
              <h3 style={{ fontSize: "1.45rem", marginTop: "0.45rem" }}>
                Engineering Stack &amp; Deliverables
              </h3>
            </div>
            <ul className={styles.techPills}>
              {project.technologies.map((tech) => (
                <li key={tech} className={styles.techPill}>
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Desktop & Mobile Previews + Full-Width Gallery */}
      <section className={styles.previewSection}>
        <div className="container">
          <div className={styles.previewHeader}>
            <span className="eyebrow">Responsive Architecture</span>
            <h2 className={styles.sectionHeading} style={{ marginTop: "0.7rem" }}>
              Desktop &amp; Mobile Previews
            </h2>
          </div>

          <CaseStudyDeviceShowcase
            projectName={project.name}
            desktopImage={project.coverImage}
            mobileImage={project.mobilePreview}
          />

          <div className={styles.previewHeader}>
            <span className="eyebrow">Full-Width Gallery</span>
            <h2 className={styles.sectionHeading} style={{ marginTop: "0.7rem" }}>
              Additional Views &amp; Module Screens
            </h2>
          </div>

          <div className={styles.galleryStack}>
            {project.galleryImages.map((img) => (
              <figure key={img.src} className={styles.heroScreenshot}>
                <div className={styles.fullImageBox}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1320px) 94vw, 1220px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <figcaption className={styles.captionBar}>
                  <span>{img.caption}</span>
                  {img.isPlaceholder && (
                    <span>Placeholder Mockup — Replaceable Asset</span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className={styles.nextSection} aria-label="Next Project Navigation">
        <div className="container">
          <Link href={`/projects/${nextProject.slug}`} className={styles.nextCard}>
            <div>
              <span className={styles.nextLabel}>
                Next Case Study · {nextProject.order}
              </span>
              <h2 className={styles.nextTitle}>{nextProject.name}</h2>
              <p className={styles.nextMeta}>
                {nextProject.categoryLabel} — {nextProject.shortIntro}
              </p>
            </div>
            <span className="btn-light">
              <span>Explore Case Study</span>
              <ArrowRight size={16} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </article>
  );
}
