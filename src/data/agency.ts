export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  scope: string;
}

export interface ExpertiseGroup {
  category: string;
  subtitle: string;
  items: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface Differentiator {
  number: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Business Website Development",
    description:
      "Fast, custom-coded corporate and brand websites engineered for authority, search visibility, and lead conversion.",
    scope: "Corporate · Agencies · Startups",
  },
  {
    number: "02",
    title: "Ecommerce Development",
    description:
      "High-converting online stores with tailored product filtering, cart architecture, inventory workflows, and Razorpay checkout.",
    scope: "D2C · Retail · Fashion · Craft",
  },
  {
    number: "03",
    title: "Custom Web Applications",
    description:
      "Full-stack SaaS portals, internal operations dashboards, booking engines, and role-based management systems.",
    scope: "Portals · ERP · SaaS Systems",
  },
  {
    number: "04",
    title: "Hotel & Resort Websites",
    description:
      "Atmosphere-rich hospitality websites built to showcase suites, amenities, and drive commission-free direct bookings.",
    scope: "Hotels · Resorts · Retreats",
  },
  {
    number: "05",
    title: "Restaurant Websites",
    description:
      "Mobile-first culinary websites featuring interactive menus, dietary filters, private dining pages, and table reservations.",
    scope: "Restaurants · Cafes · Bistros",
  },
  {
    number: "06",
    title: "AI Integrations",
    description:
      "Practical AI assistants, automated customer support routing, smart search, and workflow automation connected to your app.",
    scope: "AI APIs · Chatbots · Automation",
  },
  {
    number: "07",
    title: "Website Redesign",
    description:
      "Strategic architecture and visual modernization of outdated websites to improve speed, credibility, and conversion rates.",
    scope: "Modernization · Core Web Vitals",
  },
  {
    number: "08",
    title: "Maintenance & Support",
    description:
      "Ongoing feature enhancements, security updates, uptime monitoring, and dedicated technical partnership post-launch.",
    scope: "SLA · Updates · Optimization",
  },
];

export const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    category: "Frontend",
    subtitle: "Responsive, accessible interfaces built for Core Web Vitals",
    items: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Bootstrap",
    ],
  },
  {
    category: "Backend",
    subtitle: "Structured server logic, APIs, and business workflows",
    items: ["Node.js", "Django", "Python", "Express"],
  },
  {
    category: "Database",
    subtitle: "Reliable relational and document data architecture",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    category: "Integrations",
    subtitle: "Payments, messaging, intelligence, and external services",
    items: ["Razorpay", "WhatsApp", "AI APIs", "REST APIs"],
  },
  {
    category: "Deployment",
    subtitle: "Automated CI/CD pipelines and global edge hosting",
    items: ["Vercel", "Netlify", "GitHub"],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understanding your business model, audience, conversion goals, and technical constraints.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "Defining site architecture, database schemas, user flows, milestones, and technology stack.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Writing clean, modular frontend and backend code with iterative staging previews.",
  },
  {
    step: "04",
    title: "Testing",
    description:
      "Verifying responsiveness, cross-browser polish, keyboard accessibility, and performance.",
  },
  {
    step: "05",
    title: "Deployment",
    description:
      "Zero-downtime launch with SEO metadata, sitemaps, SSL, and production monitoring.",
  },
  {
    step: "06",
    title: "Support",
    description:
      "Long-term technical maintenance, iterative upgrades, and dedicated post-launch assistance.",
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    number: "01",
    title: "Business-focused development",
    description:
      "Every layout decision, API integration, and call-to-action is engineered to drive measurable bookings, orders, or qualified inquiries.",
  },
  {
    number: "02",
    title: "Custom solutions",
    description:
      "No bloated one-size-fits-all templates. We architect software tailored precisely to your operational workflows and brand character.",
  },
  {
    number: "03",
    title: "Modern technology",
    description:
      "Built on battle-tested stacks like Next.js, TypeScript, Node.js, Django, and PostgreSQL for longevity and maintainability.",
  },
  {
    number: "04",
    title: "Responsive and optimized websites",
    description:
      "Engineered mobile-first with modern image formats, clean semantic markup, and fast Core Web Vitals across global networks.",
  },
  {
    number: "05",
    title: "Transparent communication",
    description:
      "Clear milestones, direct developer access, honest timelines, and regular staging builds from kickoff to launch.",
  },
  {
    number: "06",
    title: "Long-term technical support",
    description:
      "We stay beside you after launch with reliable maintenance, feature iterations, and responsive technical guidance.",
  },
];
