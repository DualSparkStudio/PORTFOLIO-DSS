"use client";

import { useState } from "react";
import Image from "next/image";
import { Monitor, Smartphone, Columns2 } from "lucide-react";
import type { ProjectImageAsset } from "@/data/projects";
import styles from "@/app/projects/[slug]/CaseStudy.module.css";

interface CaseStudyDeviceShowcaseProps {
  projectName: string;
  desktopImage: ProjectImageAsset;
  mobileImage: ProjectImageAsset;
}

type ViewMode = "both" | "desktop" | "mobile";

export function CaseStudyDeviceShowcase({
  projectName,
  desktopImage,
  mobileImage,
}: CaseStudyDeviceShowcaseProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("both");

  return (
    <div>
      <div className={styles.deviceToolbar} role="tablist" aria-label="Device preview layout">
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === "both"}
          onClick={() => setViewMode("both")}
          className={`${styles.deviceTab} ${
            viewMode === "both" ? styles.deviceTabActive : ""
          }`}
        >
          <Columns2 size={15} aria-hidden="true" />
          <span>Side-by-Side</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === "desktop"}
          onClick={() => setViewMode("desktop")}
          className={`${styles.deviceTab} ${
            viewMode === "desktop" ? styles.deviceTabActive : ""
          }`}
        >
          <Monitor size={15} aria-hidden="true" />
          <span>Desktop Focus</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === "mobile"}
          onClick={() => setViewMode("mobile")}
          className={`${styles.deviceTab} ${
            viewMode === "mobile" ? styles.deviceTabActive : ""
          }`}
        >
          <Smartphone size={15} aria-hidden="true" />
          <span>Mobile Focus</span>
        </button>
      </div>

      <div
        className={
          viewMode === "both"
            ? styles.deviceGrid
            : styles.deviceSingleStage
        }
      >
        {viewMode !== "mobile" && (
          <div className={styles.heroScreenshot}>
            <div className={styles.browserChrome}>
              <div className={styles.dots} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>{projectName} · Desktop Viewport (1600×1000)</span>
              <span />
            </div>
            <div className={styles.fullImageBox}>
              <Image
                src={desktopImage.src}
                alt={desktopImage.alt}
                fill
                sizes={
                  viewMode === "desktop"
                    ? "(max-width: 1320px) 94vw, 1220px"
                    : "(max-width: 960px) 94vw, 62vw"
                }
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        )}

        {viewMode !== "desktop" && (
          <div className={styles.mobileWrap}>
            <div className={styles.mobileFrame}>
              <div className={styles.mobileScreen}>
                <Image
                  src={mobileImage.src}
                  alt={mobileImage.alt}
                  fill
                  sizes="300px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
            <p
              style={{
                fontSize: "0.84rem",
                color: "var(--coffee-brown)",
                textAlign: "center",
              }}
            >
              {mobileImage.caption}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
