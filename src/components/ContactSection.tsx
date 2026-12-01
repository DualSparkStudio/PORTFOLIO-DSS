"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/agency";
import { useInquiry } from "./InquiryContext";
import styles from "./ContactSection.module.css";

interface FormState {
  name: string;
  email: string;
  company: string;
  budget: string;
  details: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

const BUDGET_OPTIONS = [
  "₹40,000 – ₹75,000 ($500 – $900)",
  "₹75,000 – ₹1,50,000 ($900 – $1,800)",
  "₹1,50,000 – ₹3,50,000 ($1,800 – $4,200)",
  "₹3,50,000+ ($4,200+ / Enterprise Scope)",
  "Not sure yet — Let's discuss",
];

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  company: "",
  budget: BUDGET_OPTIONS[0],
  details: "",
};

export function ContactSection() {
  const { selectedService, setSelectedService } = useInquiry();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
    whatsappSummaryUrl?: string;
    mailtoSummaryUrl?: string;
  } | null>(null);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.details.trim() || form.details.trim().length < 15) {
      nextErrors.details =
        "Please share a brief overview of your project (at least 15 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, service: selectedService }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) setErrors(payload.errors);
        setSubmitStatus({
          type: "error",
          message:
            payload.message ||
            "Unable to submit your inquiry right now. Please try WhatsApp or email directly.",
        });
        return;
      }

      const rawSummary = [
        `Hello DualSpark Studio,`,
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Company: ${form.company || "N/A"}`,
        `Service: ${selectedService}`,
        `Budget: ${form.budget}`,
        ``,
        `Project Details:`,
        form.details,
      ].join("\n");

      const summaryText = encodeURIComponent(rawSummary);
      const emailSubject = encodeURIComponent(
        `Project Inquiry: ${selectedService} — ${form.name}`
      );

      setSubmitStatus({
        type: "success",
        message:
          payload.message ||
          "Thank you. Your project inquiry has been received and our team will respond shortly.",
        whatsappSummaryUrl: `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${summaryText}`,
        mailtoSummaryUrl: `mailto:${SITE_CONFIG.email}?subject=${emailSubject}&body=${summaryText}`,
      });
      setForm(INITIAL_FORM);
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Network error while sending your inquiry. You can also reach us immediately via WhatsApp or email.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className={styles.grid}>
          <div>
            <span className="eyebrow">Start a Conversation</span>
            <h2 id="contact-heading" className={styles.heading}>
              Have a Project in Mind?
            </h2>
            <p className={styles.lead}>
              Tell us what you are building, your timeline, and your business
              goals. We respond with a clear technical approach, scope
              breakdown, and realistic schedule.
            </p>

            <div className={styles.channelStack}>
              {SITE_CONFIG.phoneNumbers.map((phone) => (
                <a
                  key={phone.tel}
                  href={phone.tel}
                  className={styles.channelCard}
                >
                  <div className={styles.channelMeta}>
                    <span className={styles.iconBox}>
                      <Phone size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <span className={styles.channelLabel}>Call Directly</span>
                      <span className={styles.channelValue}>{phone.display}</span>
                    </span>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ))}

              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelCard}
              >
                <div className={styles.channelMeta}>
                  <span className={styles.iconBox}>
                    <MessageCircle size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className={styles.channelLabel}>WhatsApp Direct</span>
                    <span className={styles.channelValue}>
                      {SITE_CONFIG.whatsappDisplay}
                    </span>
                  </span>
                </div>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className={styles.channelCard}
              >
                <div className={styles.channelMeta}>
                  <span className={styles.iconBox}>
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className={styles.channelLabel}>Email Us</span>
                    <span className={styles.channelValue}>
                      {SITE_CONFIG.email}
                    </span>
                  </span>
                </div>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.website}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelCard}
              >
                <div className={styles.channelMeta}>
                  <span className={styles.iconBox}>
                    <Globe size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className={styles.channelLabel}>Official Website</span>
                    <span className={styles.channelValue}>
                      {SITE_CONFIG.website}
                    </span>
                  </span>
                </div>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.formCard}>
            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.label}>
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className={styles.input}
                  />
                  {errors.name && (
                    <span className={styles.errorText}>{errors.name}</span>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className={styles.input}
                  />
                  {errors.email && (
                    <span className={styles.errorText}>{errors.email}</span>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-company" className={styles.label}>
                    Company / Brand
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company or business name"
                    value={form.company}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, company: e.target.value }))
                    }
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-service" className={styles.label}>
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className={styles.select}
                  >
                    {SERVICES.map((service) => (
                      <option key={service.number} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={`${styles.field} ${styles.fullSpan}`}>
                  <label htmlFor="contact-budget" className={styles.label}>
                    Estimated Budget
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={form.budget}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, budget: e.target.value }))
                    }
                    className={styles.select}
                  >
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={`${styles.field} ${styles.fullSpan}`}>
                  <label htmlFor="contact-details" className={styles.label}>
                    Project Details *
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    required
                    placeholder="Share your goals, key features needed, target launch timeline, or reference websites..."
                    value={form.details}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, details: e.target.value }))
                    }
                    className={styles.textarea}
                  />
                  {errors.details && (
                    <span className={styles.errorText}>{errors.details}</span>
                  )}
                </div>
              </div>

              <div className={styles.formFooter}>
                <span className={styles.privacyNote}>
                  Typical response time: within 24 hours.
                </span>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={submitting}
                >
                  <span>
                    {submitting ? "Sending Inquiry..." : "Send Project Inquiry"}
                  </span>
                  <Send size={15} aria-hidden="true" />
                </button>
              </div>

              {submitStatus && (
                <div
                  role="status"
                  className={`${styles.statusBanner} ${
                    submitStatus.type === "error" ? styles.statusError : ""
                  }`}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    {submitStatus.type === "success" && (
                      <CheckCircle2 size={18} aria-hidden="true" />
                    )}
                    <p style={{ fontSize: "0.92rem", fontWeight: 500 }}>
                      {submitStatus.message}
                    </p>
                  </div>
                  {(submitStatus.whatsappSummaryUrl ||
                    submitStatus.mailtoSummaryUrl) && (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.65rem",
                      }}
                    >
                      {submitStatus.mailtoSummaryUrl && (
                        <a
                          href={submitStatus.mailtoSummaryUrl}
                          className="btn-secondary"
                          style={{
                            padding: "0.6rem 1.15rem",
                            fontSize: "0.84rem",
                          }}
                        >
                          <Mail size={15} aria-hidden="true" />
                          <span>Send via Email App</span>
                        </a>
                      )}
                      {submitStatus.whatsappSummaryUrl && (
                        <a
                          href={submitStatus.whatsappSummaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                          style={{
                            padding: "0.6rem 1.15rem",
                            fontSize: "0.84rem",
                          }}
                        >
                          <MessageCircle size={15} aria-hidden="true" />
                          <span>Share on WhatsApp</span>
                        </a>
                      )}
                      <a
                        href={SITE_CONFIG.phoneNumbers[0].tel}
                        className="btn-secondary"
                        style={{
                          padding: "0.6rem 1.15rem",
                          fontSize: "0.84rem",
                        }}
                      >
                        <Phone size={15} aria-hidden="true" />
                        <span>Call {SITE_CONFIG.phoneNumbers[0].display}</span>
                      </a>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
