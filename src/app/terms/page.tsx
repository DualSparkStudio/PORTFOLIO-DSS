import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${SITE_CONFIG.name} (${SITE_CONFIG.domain}).`,
};

export default function TermsPage() {
  return (
    <section style={{ paddingBlock: "clamp(4rem, 7vw, 6.5rem)" }}>
      <div className="container" style={{ maxWidth: "820px" }}>
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "var(--coffee-brown)",
            marginBottom: "1.75rem",
            fontSize: "0.9rem",
          }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <span className="eyebrow">Legal</span>
        <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", margin: "0.75rem 0 1.5rem" }}>
          Terms of Service
        </h1>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", color: "var(--espresso)" }}>
          <p>
            All website development, ecommerce builds, and custom web application
            projects undertaken by {SITE_CONFIG.name} are governed by mutually
            agreed project proposals specifying scope, milestones, timelines,
            payment terms, and post-launch support.
          </p>
          <p>
            Portfolio case studies and placeholder previews displayed on{" "}
            {SITE_CONFIG.domain} illustrate agency capabilities and system
            architectures. Submitting an inquiry through this website does not
            establish a binding contract until a formal scope agreement is
            confirmed by both parties.
          </p>
          <p>
            Questions regarding project terms may be directed to{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} style={{ textDecoration: "underline" }}>
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
