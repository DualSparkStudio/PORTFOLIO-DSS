import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section
      style={{
        paddingBlock: "clamp(6rem, 12vw, 10rem)",
        backgroundColor: "var(--coconut-white)",
        borderBottom: "1px solid var(--border-light)",
      }}
    >
      <div className="container" style={{ maxWidth: "780px" }}>
        <span className="eyebrow">404 · Page Not Found</span>
        <h1
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
            marginTop: "0.9rem",
            marginBottom: "1.25rem",
            color: "var(--deep-dark)",
          }}
        >
          This page could not be located.
        </h1>
        <p
          style={{
            fontSize: "1.05rem",
            color: "var(--espresso)",
            lineHeight: 1.68,
            maxWidth: "48ch",
            marginBottom: "2.25rem",
          }}
        >
          The project case study or route you requested may have moved or does
          not exist. Return to our homepage or explore our featured work.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem" }}>
          <Link href="/" className="btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link href="/#work" className="btn-secondary">
            <span>Explore Selected Work</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
