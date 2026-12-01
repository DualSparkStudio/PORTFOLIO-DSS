export interface TestimonialEntry {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  projectType: string;
  /**
   * Set `isTemplate: false` when populated with a verified client review.
   * Per agency integrity guidelines, placeholder slots are explicitly marked
   * and no synthetic customer reviews are fabricated.
   */
  isTemplate: boolean;
}

/**
 * EDITABLE TESTIMONIALS DATA
 * --------------------------
 * Replace these template entries with verified client testimonials as you collect them,
 * and set `isTemplate: false` on each verified entry.
 */
export const TESTIMONIALS: TestimonialEntry[] = [
  {
    id: "slot-01",
    quote:
      "Verified client testimonial slot reserved for our hospitality & resort partners. Replace with authentic feedback on direct stay inquiries, visual craft, and launch support.",
    authorName: "Client Name — Hospitality Partner",
    authorRole: "Owner / Managing Director",
    company: "Resort & Villa Client (Editable Slot 01)",
    projectType: "Luxury Resort & Villa Website",
    isTemplate: true,
  },
  {
    id: "slot-02",
    quote:
      "Verified client testimonial slot reserved for our booking platform partners. Replace with real feedback on multi-property search, speed, and booking conversions.",
    authorName: "Client Name — Rental Platform",
    authorRole: "Founder",
    company: "Hospitality Marketplace Client (Editable Slot 02)",
    projectType: "Villa Rental & Booking Platform",
    isTemplate: true,
  },
  {
    id: "slot-03",
    quote:
      "Verified client testimonial slot reserved for our SaaS & web application partners. Replace with authentic feedback on Next.js engineering and product velocity.",
    authorName: "Client Name — SaaS Product Team",
    authorRole: "Founder / Product Lead",
    company: "B2B SaaS Client (Editable Slot 03)",
    projectType: "AI SaaS Web Application",
    isTemplate: true,
  },
];
