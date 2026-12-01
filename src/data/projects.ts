export type ProjectFilterCategory =
  | "All"
  | "Websites"
  | "Ecommerce"
  | "Web Applications"
  | "Hospitality";

export interface ProjectImageAsset {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Set to false when displaying verified production screenshots. */
  isPlaceholder: boolean;
}

export interface ProjectEntry {
  slug: string;
  order: string;
  name: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectFilterCategory, "All">[];
  shortIntro: string;
  technologies: string[];
  liveUrl: string | null;
  timeline: string;
  clientType: string;
  deliverables: string[];
  coverImage: ProjectImageAsset;
  mobilePreview: ProjectImageAsset;
  galleryImages: ProjectImageAsset[];
  caseStudy: {
    overview: string;
    clientRequirements: string[];
    challenges: string[];
    approach: string[];
    featuresDeveloped: string[];
  };
}

/**
 * CENTRAL PORTFOLIO REGISTRY
 * --------------------------
 * Add, reorder, or edit projects in this array.
 * Homepage gallery, hero switcher, category filters, `/projects/[slug]`
 * case study pages, next-project navigation, and sitemap.xml all read
 * dynamically from this single source of truth.
 */
export const PROJECTS: ProjectEntry[] = [
  {
    slug: "brick-and-beam-villa",
    order: "01",
    name: "Brick and Beam Villa",
    categoryLabel: "Luxury Villa & Hospitality Website",
    filterCategories: ["Hospitality", "Websites"],
    shortIntro:
      "A warm, high-converting luxury villa website for a private 4BHK pool retreat in Bhilar, Mahabaleshwar—built to drive direct stay bookings and gallery discovery.",
    technologies: [
      "React.js",
      "JavaScript",
      "CSS",
      "Responsive Design",
      "WhatsApp Integration",
      "Netlify",
    ],
    liveUrl: "https://brickandbeamvilla.netlify.app/",
    timeline: "4 Weeks",
    clientType: "Private Luxury Villa · Mahabaleshwar",
    deliverables: [
      "Custom Hospitality Landing & Multi-Page Site",
      "Photo & Video Gallery Experience",
      "Amenities & Policies Breakdown",
      "Direct WhatsApp & Contact Booking Flow",
    ],
    coverImage: {
      src: "/projects/brick-and-beam-villa-desktop.webp",
      alt: "Brick and Beam Villa desktop homepage showing hero collage and direct booking actions",
      caption: "Desktop Hero — Private 4BHK Villa Showcase & Stay CTAs",
      width: 1600,
      height: 1000,
      isPlaceholder: false,
    },
    mobilePreview: {
      src: "/projects/brick-and-beam-villa-mobile.webp",
      alt: "Brick and Beam Villa mobile view with responsive booking buttons and story section",
      caption: "Mobile Experience — Instant WhatsApp & Gallery Navigation",
      width: 500,
      height: 960,
      isPlaceholder: false,
    },
    galleryImages: [
      {
        src: "/projects/brick-and-beam-villa-desktop.webp",
        alt: "Brick and Beam Villa desktop hero screen",
        caption: "Editorial Dusk Hero with Multi-Image Villa Collage",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
      {
        src: "/projects/brick-and-beam-villa-showcase.webp",
        alt: "Brick and Beam Villa interior facilities and about section",
        caption: "About & Villa Comforts Overview Section",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
    ],
    caseStudy: {
      overview:
        "Brick and Beam is an exclusive 4BHK private pool villa located between Panchgani and Mahabaleshwar in Bhilar. DualSpark Studio built a fast, visual-first website that highlights the property's architecture, 13×26 ft swimming pool, and family-friendly amenities while guiding guests directly to WhatsApp and stay inquiries.",
      clientRequirements: [
        "Present dusk and daylight photography of the 4BHK villa and pool with immediate visual warmth.",
        "Organize dedicated pages for Home, Photo & Video Gallery, Amenities/Features, Policies, and Contact.",
        "Enable instant WhatsApp and Instagram engagement on both desktop and mobile.",
        "Ensure smooth mobile browsing for travelers researching weekend getaways on the road.",
      ],
      challenges: [
        "Showcasing rich property photography and video tour previews while keeping load times fast on Netlify.",
        "Providing clear house rules, room configurations, and pool specs without cluttering the first impression.",
      ],
      approach: [
        "Designed a dark, atmospheric hero paired with clean daylight interior sections for high contrast and effortless readability.",
        "Structured clear category navigation (`Home`, `Gallery`, `Features`, `Contact`, `Policies`) and persistent quick-action WhatsApp buttons.",
      ],
      featuresDeveloped: [
        "Multi-Photo Hero Showcase & Location Badges",
        "Filterable Photo & Video Gallery Route",
        "Dedicated Villa Amenities & Facilities Page",
        "Guest Policies & Direct Contact Form",
        "Floating WhatsApp & Social Concierge Links",
      ],
    },
  },
  {
    slug: "lonavala-stays",
    order: "02",
    name: "Lonavala Stays",
    categoryLabel: "Villa Rental & Booking Platform",
    filterCategories: ["Hospitality", "Websites", "Web Applications"],
    shortIntro:
      "A curated multi-property villa rental and real-estate discovery platform across Lonavala, complete with date/guest search, per-villa detail pages, and direct booking.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Custom Search Filter",
      "WhatsApp Integration",
      "SEO Metadata",
    ],
    liveUrl: "https://lonavalastays.in/",
    timeline: "6 Weeks",
    clientType: "Curated Villa Portfolio · Lonavala",
    deliverables: [
      "Multi-Property Villa Marketplace UI",
      "Dual-Mode Search (Villa Stays & Property Sales)",
      "Individual Villa Detail & Amenities Routes",
      "24×7 Local Concierge & Direct Booking Flow",
    ],
    coverImage: {
      src: "/projects/lonavala-stays-desktop.webp",
      alt: "Lonavala Stays desktop homepage with stay search bar and featured villas",
      caption: "Desktop Marketplace — Search Bar & Featured Villa Collection",
      width: 1600,
      height: 1000,
      isPlaceholder: false,
    },
    mobilePreview: {
      src: "/projects/lonavala-stays-mobile.webp",
      alt: "Lonavala Stays mobile search bar and villa discovery screen",
      caption: "Mobile Stay Search — Area, Check-In/Out & Guest Picker",
      width: 500,
      height: 960,
      isPlaceholder: false,
    },
    galleryImages: [
      {
        src: "/projects/lonavala-stays-desktop.webp",
        alt: "Lonavala Stays homepage search and hero",
        caption: "Dual-Intent Hero Search (Book a Villa Stay / Buy Plot or Villa)",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
      {
        src: "/projects/lonavala-stays-showcase.webp",
        alt: "Lonavala Stays villa comparison cards and guest trust pillars",
        caption: "Featured Villas Carousel & Direct-Booking Guarantees",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
    ],
    caseStudy: {
      overview:
        "Lonavala Stays manages multiple private pool villas across scenic pockets of Lonavala such as Tiger Valley and Tungarli, alongside select plots and villas for sale. They needed a unified digital platform where guests can filter by area, dates, and group size and book directly without third-party commissions.",
      clientRequirements: [
        "Support both nightly villa stay inquiries and plot/villa purchase discovery from a single search bar.",
        "Display transparent nightly rates, guest capacities, bedroom/bathroom counts, and amenities on scannable cards.",
        "Provide dedicated villa detail pages (`/villas/[id]`), facilities, house rules, and terms.",
        "Connect travelers rapidly to 24×7 on-ground hospitality support via WhatsApp.",
      ],
      challenges: [
        "Presenting multiple properties with varied pricing and guest capacities cleanly on mobile screens.",
        "Separating rental stay workflows from property-for-sale listings without confusing visitors.",
      ],
      approach: [
        "Built a dual-toggle search bar (`Book a villa stay` / `Buy plot or villa`) with area, check-in, check-out, and guest selectors.",
        "Created structured villa cards and individual detail routes highlighting verified amenities, transparent INR pricing, and instant booking CTAs.",
      ],
      featuresDeveloped: [
        "Interactive Area, Date & Guest Availability Search",
        "Dual-Mode Rental & Real-Estate Discovery Switch",
        "Multi-Villa Comparison Cards & Individual Detail Pages",
        "Facilities, House Rules & Terms Pages",
        "Direct Best-Rate Guarantee & WhatsApp Booking Desk",
      ],
    },
  },
  {
    slug: "grand-valley-resorts",
    order: "03",
    name: "Grand Valley Resorts",
    categoryLabel: "Resort & Hospitality Website",
    filterCategories: ["Hospitality", "Websites"],
    shortIntro:
      "A hilltop luxury resort website for Grand Valley Resort (Bhilar Annex, Mahabaleshwar) showcasing valley-view accommodations, transparent room rates, and direct reservations.",
    technologies: [
      "React.js",
      "JavaScript",
      "CSS",
      "Responsive Design",
      "Phone & WhatsApp CTA",
      "SEO Optimization",
    ],
    liveUrl: "https://grandvalleyresorts.com/",
    timeline: "5 Weeks",
    clientType: "Luxury Hilltop Resort · Bhilar, Mahabaleshwar",
    deliverables: [
      "Full-Bleed Resort Hero & Brand Presentation",
      "Luxury Rooms Catalog with Transparent Pricing",
      "Nearby Attractions & Resort Features Pages",
      "Direct Phone & WhatsApp Reservation Triggers",
    ],
    coverImage: {
      src: "/projects/grand-valley-resorts-desktop.webp",
      alt: "Grand Valley Resorts desktop homepage showcasing aerial resort view",
      caption: "Desktop Hero — Aerial Hilltop Property & Direct Reserve CTAs",
      width: 1600,
      height: 1000,
      isPlaceholder: false,
    },
    mobilePreview: {
      src: "/projects/grand-valley-resorts-mobile.webp",
      alt: "Grand Valley Resorts mobile view showing resort highlights and gallery",
      caption: "Mobile Experience — Resort Stats, Gallery & Quick Contact",
      width: 500,
      height: 960,
      isPlaceholder: false,
    },
    galleryImages: [
      {
        src: "/projects/grand-valley-resorts-desktop.webp",
        alt: "Grand Valley Resorts homepage hero",
        caption: "Aerial Resort Hero with Gold Accent Navigation",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
      {
        src: "/projects/grand-valley-resorts-showcase.webp",
        alt: "Grand Valley Resorts luxury rooms page with rate badges",
        caption: "Our Luxury Rooms — Suite Photography & Transparent Nightly Rates",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
    ],
    caseStudy: {
      overview:
        "Grand Valley Resort Bhilar wanted a distinguished online flagship that captures the scale of their hilltop property, swimming pool, in-house dining, and panoramic Mahabaleshwar valley views while making room selection and direct inquiries effortless.",
      clientRequirements: [
        "Lead with aerial property photography and an inviting luxury resort aesthetic.",
        "Publish clear room categories and nightly pricing tiers (`₹3,500`, `₹4,500`, `₹6,000`) on a dedicated Rooms route.",
        "Highlight nearby Mahabaleshwar/Panchgani attractions, resort features, and photo gallery.",
        "Keep direct call and WhatsApp reservation buttons accessible on every screen.",
      ],
      challenges: [
        "Balancing full-bleed property photography with crisp, legible typography and fast navigation across routes.",
        "Converting mobile visitors browsing resort photos into direct phone and WhatsApp inquiries.",
      ],
      approach: [
        "Crafted a clean single-page-application navigation flow covering Home, Rooms, Attractions, Gallery, Features, About, and Contact.",
        "Paired card-based room previews with prominent rate badges and persistent one-tap call and WhatsApp action buttons.",
      ],
      featuresDeveloped: [
        "Aerial Full-Screen Resort Hero & Brand Header",
        "Dedicated Luxury Rooms Showcase with Nightly Rate Badges",
        "Local Attractions & Facilities Discovery Sections",
        "Responsive Property Photo Gallery",
        "Floating Call & WhatsApp Direct Reservation Buttons",
      ],
    },
  },
  {
    slug: "the-lead-hunter-club",
    order: "04",
    name: "LeadHunterClub",
    categoryLabel: "AI SaaS & Web Application",
    filterCategories: ["Web Applications"],
    shortIntro:
      "An AI-powered buyer-intent and sales intelligence SaaS web application built with Next.js—featuring a real-time Lead Feed, command-palette search, credit wallet, and analytics dashboard.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "AI APIs",
      "REST APIs",
      "Authentication",
    ],
    liveUrl: "https://www.theleadhunterclub.com/",
    timeline: "10 Weeks",
    clientType: "B2B SaaS · Buyer-Intent Intelligence",
    deliverables: [
      "SaaS Marketing Flagship & Pricing Funnel",
      "Interactive Lead Feed & Category Filtering UI",
      "Credit System, Saved Leads & Referral Modules",
      "User Authentication & Account Dashboard",
    ],
    coverImage: {
      src: "/projects/the-lead-hunter-club-desktop.webp",
      alt: "LeadHunterClub desktop homepage showing headline and interactive Lead Feed product preview",
      caption: "Desktop Flagship — Hero & Live Lead Feed Application Preview",
      width: 1600,
      height: 1000,
      isPlaceholder: false,
    },
    mobilePreview: {
      src: "/projects/the-lead-hunter-club-mobile.webp",
      alt: "LeadHunterClub mobile view showing dark SaaS hero and Lead Feed preview",
      caption: "Mobile Experience — Responsive Hero & Lead Feed Interface",
      width: 500,
      height: 960,
      isPlaceholder: false,
    },
    galleryImages: [
      {
        src: "/projects/the-lead-hunter-club-desktop.webp",
        alt: "LeadHunterClub landing hero and app shell",
        caption: "Product Positioning Hero & Embedded Interactive App Showcase",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
      {
        src: "/projects/the-lead-hunter-club-showcase.webp",
        alt: "LeadHunterClub interactive Lead Feed cards, tags, and credit unlock controls",
        caption: "Lead Feed Cards — Signal Filtering, Contact Unlock & Credit Tracking",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
    ],
    caseStudy: {
      overview:
        "LeadHunterClub is a full-stack B2B SaaS platform designed for freelancers, contractors, and growth agencies. It monitors public buyer-intent signals, filters noise using AI scoring, and surfaces verified lead context inside a responsive Next.js web application.",
      clientRequirements: [
        "Build a high-impact dark-mode SaaS landing page communicating clear product value in seconds.",
        "Engineer a fast Lead Feed interface with `⌘K` search, urgency/reply-probability sorting, and multi-discipline filters.",
        "Implement credit-based lead unlocking, Saved Leads management, Refer & Earn, and Milestone Rewards.",
        "Support account authentication (`/login`), pricing tiers, community routes, and web app manifest support.",
      ],
      challenges: [
        "Presenting dense lead-signal metadata (intent quotes, timestamps, skill tags, credit cost) without overwhelming users.",
        "Maintaining crisp performance and instant filter feedback across large feeds of live opportunities.",
      ],
      approach: [
        "Built on Next.js with modular dashboard views (`Lead Feed`, `Saved Leads`, `Dashboard`, `Refer & Earn`, `Milestone Rewards`).",
        "Designed an intuitive card hierarchy that prioritizes the buyer's exact quote, urgency, category tags, and one-click credit unlock.",
      ],
      featuresDeveloped: [
        "AI-Filtered Buyer-Intent Lead Feed with `⌘K` Search",
        "Multi-Category Filter Pills (Dev, Design, AI, SEO, Marketing)",
        "Credit Wallet, Refill Pipeline & Lead Unlock Flow",
        "Saved Leads, Referral & Milestone Rewards Views",
        "Authentication, Pricing Funnel & FAQ Architecture",
      ],
    },
  },
  {
    slug: "harborline-dental",
    order: "05",
    name: "Harborline Dental",
    categoryLabel: "Healthcare & Dental Practice Website",
    filterCategories: ["Websites", "Web Applications"],
    shortIntro:
      "A modern family dentistry website and appointment booking portal featuring treatment guides, smile gallery, patient reviews, and clinic admin management.",
    technologies: [
      "React.js",
      "JavaScript",
      "CSS",
      "Booking Portal",
      "Admin Dashboard",
      "Netlify",
    ],
    liveUrl: "https://131-c-dentist.netlify.app/",
    timeline: "5 Weeks",
    clientType: "Family & Cosmetic Dental Practice",
    deliverables: [
      "Dental Clinic Website & Treatment Directory",
      "Online Appointment Booking Flow",
      "Smile Gallery & Patient Testimonials",
      "Clinic Admin Route & Service Pages",
    ],
    coverImage: {
      src: "/projects/dental-clinic-desktop.webp",
      alt: "Harborline Dental desktop homepage showing clinic hero and appointment booking CTA",
      caption: "Desktop Hero — Family Dentistry Positioning & Appointment CTA",
      width: 1600,
      height: 1000,
      isPlaceholder: false,
    },
    mobilePreview: {
      src: "/projects/dental-clinic-mobile.webp",
      alt: "Harborline Dental mobile screen with instant phone link and Book Appointment CTA",
      caption: "Mobile Experience — One-Tap Calling & Appointment Scheduling",
      width: 500,
      height: 960,
      isPlaceholder: false,
    },
    galleryImages: [
      {
        src: "/projects/dental-clinic-desktop.webp",
        alt: "Harborline Dental homepage hero",
        caption: "Clinical Trust Hero with Credentials & Doctor Highlight",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
      {
        src: "/projects/dental-clinic-showcase.webp",
        alt: "Harborline Dental comprehensive dental care services grid",
        caption: "8-Treatment Services Grid (Implants, Veneers, Invisalign & More)",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
    ],
    caseStudy: {
      overview:
        "Harborline Dental needed an approachable, trust-building clinical website that makes it simple for families to explore specialized dental procedures—from routine care and Invisalign to implants and emergency treatments—and schedule appointments online.",
      clientRequirements: [
        "Present practice credentials (`4.9/5 Rating`, `ADA Certified Practice`, `18+ Years of Excellence`) clearly above the fold.",
        "Organize deep-linked service sections covering Teeth Whitening, Dental Implants, Veneers, Root Canal, Invisalign, Pediatric Dentistry, Smile Makeovers, and Emergency Care.",
        "Include dedicated routes for About Us, Smile Gallery, Testimonials, Contact, Book Appointment, and Admin management.",
        "Ensure calm, accessible typography and instant phone access on mobile.",
      ],
      challenges: [
        "Making medical and cosmetic dentistry options feel clear and reassuring rather than clinical or intimidating.",
        "Connecting 8 distinct treatment categories directly into an intuitive online appointment workflow.",
      ],
      approach: [
        "Designed a bright, high-trust healthcare palette paired with structured treatment cards and deep-link anchors (`/services#implants`, `/services#invisalign`).",
        "Built a dedicated `/book-appointment` intake flow alongside `/smile-gallery` and `/admin` clinic routes.",
      ],
      featuresDeveloped: [
        "8-Category Dental Treatment & Service Architecture",
        "Dedicated Online Appointment Booking Route",
        "Smile Gallery & Verified Patient Testimonials Pages",
        "Doctor Profile & Clinic Credential Badges",
        "Clinic Admin Management Route",
      ],
    },
  },
  {
    slug: "yalo-luxury-salon",
    order: "06",
    name: "YALO Luxury Salon",
    categoryLabel: "Beauty & Luxury Salon Website",
    filterCategories: ["Websites"],
    shortIntro:
      "An editorial dark-and-gold luxury salon website for YALO showcasing hair artistry, curated brand partnerships, bespoke beauty rituals, and appointment booking.",
    technologies: [
      "React.js",
      "JavaScript",
      "CSS",
      "Responsive Design",
      "WhatsApp Integration",
      "Netlify",
    ],
    liveUrl: "https://salonndemoo.netlify.app/",
    timeline: "4 Weeks",
    clientType: "Luxury Salon & Hair Artistry Studio",
    deliverables: [
      "Editorial Brand Flagship Website",
      "Interactive Services Showcase Carousel",
      "Brand Partner & Ritual Presentation",
      "Appointment & WhatsApp Concierge Flow",
    ],
    coverImage: {
      src: "/projects/salon-studio-desktop.webp",
      alt: "YALO Luxury Salon desktop homepage showing editorial hero and interior photography",
      caption: "Desktop Hero — Editorial Monochrome & Gold Typography",
      width: 1600,
      height: 1000,
      isPlaceholder: false,
    },
    mobilePreview: {
      src: "/projects/salon-studio-mobile.webp",
      alt: "YALO Luxury Salon mobile view with partner showcase and Book Now bar",
      caption: "Mobile Experience — Sticky Book Now Bar & Service Navigation",
      width: 500,
      height: 960,
      isPlaceholder: false,
    },
    galleryImages: [
      {
        src: "/projects/salon-studio-desktop.webp",
        alt: "YALO Luxury Salon desktop hero",
        caption: "Full-Width Salon Interior Hero & Header Appointment CTA",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
      {
        src: "/projects/salon-studio-showcase.webp",
        alt: "YALO Luxury Salon partner strip and editorial services gallery",
        caption: "Luxury Partner Strip & Multi-Column Services Carousel",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
    ],
    caseStudy: {
      overview:
        "YALO required a high-fashion digital presence reflecting the atmosphere of a luxury salon—blending refined serif-script typography, editorial photography, curated brand partnerships (L'Oreal, Wella, Kerastase Paris, Dior), and frictionless appointment booking.",
      clientRequirements: [
        "Deliver an editorial luxury aesthetic with strong contrast and refined gold-and-ivory typography.",
        "Highlight partner product houses and multi-service beauty categories visually.",
        "Provide seamless appointment booking via a sticky mobile Book Now bar and floating WhatsApp support.",
      ],
      challenges: [
        "Balancing full-bleed salon imagery and portrait carousels with fast mobile performance.",
        "Keeping navigation minimal (`Home`, `About`, `Services`, `More`, `Book Appointment`) while showcasing rich service rituals.",
      ],
      approach: [
        "Crafted a monochrome-and-gold editorial layout with a horizontal service showcase strip and crisp partner grid.",
        "Added a persistent mobile bottom `Book Now` bar and direct WhatsApp concierge trigger for one-tap inquiries.",
      ],
      featuresDeveloped: [
        "Editorial Luxury Hero & Script-Serif Brand Lockup",
        "Luxury Partner Showcase Strip",
        "Interactive Multi-Column Services Carousel",
        "Sticky Mobile Book Now Bar & WhatsApp Concierge",
      ],
    },
  },
  {
    slug: "neuron-tech-store",
    order: "07",
    name: "NEURON Tech Store",
    categoryLabel: "Ecommerce Website",
    filterCategories: ["Ecommerce", "Websites"],
    shortIntro:
      "A sleek futuristic ecommerce storefront for AI-powered lifestyle hardware, audio gear, and smart workspace accessories with interactive product showcase and cart drawer.",
    technologies: [
      "React.js",
      "JavaScript",
      "CSS",
      "Ecommerce Cart UI",
      "Responsive Design",
      "Netlify",
    ],
    liveUrl: "https://129-ecom.netlify.app/",
    timeline: "6 Weeks",
    clientType: "Consumer Electronics & Lifestyle Commerce",
    deliverables: [
      "Custom Tech Ecommerce Storefront",
      "Featured Flagship & Product Grid Views",
      "Interactive Shopping Bag & Collection Routes",
      "Mobile-First Checkout Experience",
    ],
    coverImage: {
      src: "/projects/ecommerce-store-desktop.webp",
      alt: "NEURON Tech Store desktop homepage featuring NEURON Pulse X1 showcase",
      caption: "Desktop Storefront — Flagship Product Card & Collection CTAs",
      width: 1600,
      height: 1000,
      isPlaceholder: false,
    },
    mobilePreview: {
      src: "/projects/ecommerce-store-mobile.webp",
      alt: "NEURON Tech Store mobile storefront with featured audio hardware",
      caption: "Mobile Storefront — Product Spotlight & Quick Collection Access",
      width: 500,
      height: 960,
      isPlaceholder: false,
    },
    galleryImages: [
      {
        src: "/projects/ecommerce-store-desktop.webp",
        alt: "NEURON Tech Store desktop hero",
        caption: "Dark Tech Storefront Hero with Featured NEURON Pulse X1 Card",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
      {
        src: "/projects/ecommerce-store-showcase.webp",
        alt: "NEURON Tech Store product shop catalog view",
        caption: "Shop Catalog View — Product Cards, Filtering & Bag Controls",
        width: 1600,
        height: 1000,
        isPlaceholder: false,
      },
    ],
    caseStudy: {
      overview:
        "NEURON needed a modern, high-contrast ecommerce storefront for smart audio, workspace hardware, and lifestyle tech accessories—combining a clean dark-mode product showcase with intuitive collection browsing and cart interactions.",
      clientRequirements: [
        "Lead with a flagship product spotlight (`NEURON Pulse X1`) and social proof metrics (`250K+ Customers`, `4.9★`, `48 Countries`).",
        "Provide structured navigation across Shop, Collections, About, Contact, and a live shopping bag trigger.",
        "Deliver smooth mobile shopping with prominent product cards and collection CTAs.",
      ],
      challenges: [
        "Presenting technical hardware specs and product cards cleanly inside a sleek dark-surface storefront.",
        "Ensuring responsive product grids and cart controls remain crisp across mobile and desktop viewports.",
      ],
      approach: [
        "Built a modular React storefront with dedicated Shop and Collections views, crisp product cards, and an accessible bag drawer.",
        "Optimized hero focal framing so flagship hardware renders prominently above the fold on both desktop and mobile.",
      ],
      featuresDeveloped: [
        "Flagship Hardware Hero Spotlight Card",
        "Filterable Shop & Collections Catalog Views",
        "Interactive Shopping Bag Drawer",
        "Responsive Mobile Product & Checkout Flow",
      ],
    },
  },
];

/**
 * Dynamically derives active category filter pills from `PROJECTS`,
 * ensuring filters always stay synchronized with the central project list.
 */
export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All",
  ...Array.from(
    new Set(PROJECTS.flatMap((project) => project.filterCategories))
  ),
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectEntry {
  const idx = PROJECTS.findIndex((project) => project.slug === currentSlug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
