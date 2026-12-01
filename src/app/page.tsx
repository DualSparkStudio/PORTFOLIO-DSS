import { SITE_CONFIG } from "@/data/site";
import { Hero } from "@/components/Hero";
import { CapabilitiesTicker } from "@/components/CapabilitiesTicker";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { AboutSection } from "@/components/AboutSection";
import { ProcessSection } from "@/components/ProcessSection";
import { WhyWorkWithUsSection } from "@/components/WhyWorkWithUsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.website,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneNumbers.map((p) => p.display),
    slogan: SITE_CONFIG.tagline,
    founder: SITE_CONFIG.coFounders.map((person) => ({
      "@type": "Person",
      name: person.name,
      jobTitle: person.role,
    })),
    serviceType: [
      "Business Website Development",
      "Ecommerce Development",
      "Custom Web Applications",
      "Hotel & Resort Websites",
      "Restaurant Websites",
      "AI Integrations",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <CapabilitiesTicker />
      <PortfolioSection />
      <ServicesSection />
      <ExpertiseSection />
      <AboutSection />
      <ProcessSection />
      <WhyWorkWithUsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
