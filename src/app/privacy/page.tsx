import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_CONFIG.name} (${SITE_CONFIG.domain}).`,
};

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", color: "var(--espresso)" }}>
          <p>
            {SITE_CONFIG.name} respects your privacy. Information submitted
            through our project inquiry form (such as your name, email address,
            company name, service preferences, and project details) is used solely
            to evaluate your request and communicate with you regarding potential
            web development work.
          </p>
          <p>
            We do not sell, rent, or distribute your contact information to third
            parties. When you initiate a conversation via WhatsApp or email (
            <a href={`mailto:${SITE_CONFIG.email}`} style={{ textDecoration: "underline" }}>
              {SITE_CONFIG.email}
            </a>
            ), standard communication privacy practices apply.
          </p>
          <p>
            For questions or data deletion requests, please email{" "}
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
