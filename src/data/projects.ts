export type Project = {
  slug: string;
  title: string;
  role: string;
  year: string;
  featured: boolean;
  order: number;
  accent: string; // per-project tint (hsl/hex)
  image?: string; // optional screenshot in /public (e.g. "/projects/zentlify.png")
  tagline: string; // one-line result-forward summary
  objective: string;
  problem: string;
  solution: string;
  stack: string[];
  results: string[];
  links: { live?: string; github?: string };
};

/**
 * Single source of truth for all work.
 * To add a future project: append an object and set `order`.
 * Nothing in the layout is hardcoded — the Work section reads this array.
 */
export const projects: Project[] = [
  {
    slug: "zentlify",
    title: "Zentlify",
    role: "Co-Founder · Full-Stack",
    image:"/assets/Zentlify.png",
    year: "2024",
    featured: true,
    order: 1,
    accent: "#2dd4bf",
    tagline: "A revenue-generating store, shipped on a zero-cost stack.",
    objective:
      "Launch a real e-commerce platform that could generate revenue without burning capital on infrastructure.",
    problem:
      "Bootstrapped budget. Hosting, media storage, and database costs can quietly kill a small store before it ever makes a sale.",
    solution:
      "Built the storefront in Next.js, used Firebase for data/auth and Cloudinary for media, engineering the entire stack to run at zero hosting cost. Added category-based filtering and a from-scratch real-time search that surfaces products instantly as the user types.",
    stack: ["Next.js", "Firebase", "Cloudinary", "JavaScript"],
    results: [
      "₹30,000+ in revenue generated",
      "500+ products catalogued",
      "₹0 hosting cost via Firebase + Cloudinary",
      "Instant, type-ahead real-time search",
    ],
    links: { live: "https://zentlify.com/" },
  },
  {
    slug: "the-12-week-year",
    title: "The 12 Week Year",
    role: "Full-Stack",
    image:"/assets/The12weekyear2.png",
    year: "2025",
    featured: true,
    order: 2,
    accent: "#818cf8",
    tagline:
      "A goal-execution SaaS with bank-grade auth and a real analytics engine.",
    objective:
      "Help users achieve long-term goals by breaking them into focused 12-week execution cycles, with one backend serving both web and a future mobile app.",
    problem:
      "Productivity apps drift into toy territory: weak auth, no real metrics, and brittle architecture that can't support a second client.",
    solution:
      "Designed a clean Controller-Service-Repository backend with versioned REST APIs, centralized exception handling, and standardized response contracts. Built stateless JWT auth with refresh-token rotation, reuse detection, OTP email verification, and password reset. Engineered timezone-aware habit tracking, a streak engine, and a Sprint Dashboard that computes a live performance score.",
    stack: [
      "Next.js",
      "TypeScript",
      "Spring Boot",
      "Java 17",
      "PostgreSQL",
      "Spring Security",
    ],
    results: [
      "Refresh-token rotation with reuse detection",
      "Timezone-aware streak & analytics engine",
      "Real-time sprint performance scoring",
      "GitHub-style contribution heatmaps",
    ],
    links: {},
  },
  {
    slug: "ace-crm",
    title: "ACE Platform & CRM",
    role: "SDE · Cognizant",
    year: "2025",
    featured: true,
    order: 3,
    accent: "#f59e0b",
    tagline: "Production financial systems used by thousands of customers.",
    objective:
      "Support annuitant onboarding, contract processing, and status tracking on a platform serving thousands — and automate the manual work around it.",
    problem:
      "Financial calculations demand 100% accuracy, customer communication was heavily manual, and the sales pipeline needed a scalable system of record.",
    solution:
      "Fixed a monetary-precision bug by correcting fractional rounding logic. Automated Welcome Kit and approval letter/email triggers with backend batch jobs. Built a scalable Spring Boot CRM for sales automation, secured endpoints with JWT + Bcrypt, and backed it with a strong test suite.",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "React.js",
      "MySQL",
      "JUnit",
    ],
    results: [
      "100% accuracy in financial calculations after rounding fix",
      "30–40% less manual customer-communication effort",
      "~30% API efficiency improvement",
      "66+ unit tests (JUnit + Mockito)",
    ],
    links: {},
  },
  {
    slug: "realtime-code-editor",
    title: "Realtime Collaborative Code Editor",
    role: "Full-Stack",
    image:"/assets/RealTimeEditor.png",
    year: "2024",
    featured: true,
    order: 4,
    accent: "#38bdf8",
    tagline: "Multi-user editing with live cursors and room-scoped state.",
    objective:
      "Enable multiple developers to edit the same file simultaneously with a seamless, real-time experience.",
    problem:
      "Real-time collaboration is deceptively hard: cursors, typing indicators, and shared state must stay consistent across every client without conflicts.",
    solution:
      "Engineered a Socket.IO-based editor for synchronous multi-user editing with bidirectional communication. Implemented live cursors and typing indicators from scratch, and designed a scalable WebSocket server managing rooms, session state, and in-memory code content for consistent synchronization.",
    stack: ["React", "Node.js", "Socket.IO", "WebSockets", "Piston API"],
    results: [
      "Synchronous multi-user editing",
      "Live cursors & typing indicators built from scratch",
      "Room-scoped session & state management",
      "Consistent real-time sync across all clients",
    ],
    links: { github: "https://github.com/saikishoreMSK/realtime-code-editor" },
  },
  {
    slug: "smart-leave-management",
    title: "Smart Leave Management System",
    role: "Full-Stack",
    image:"/assets/SLMS.png",
    year: "2025",
    featured: true,
    order: 5,
    accent: "#34d399",
    tagline: "40+ secured APIs with fine-grained role-based access.",
    objective:
      "Replace a CSS-only prototype with a scalable, secure leave-management platform for an organization.",
    problem:
      "The prototype had no real backend, no access control, and admin-heavy manual workflows for holidays and policy validation.",
    solution:
      "Architected a full-stack system with 40+ JWT-secured REST APIs and fine-grained RBAC. Rebuilt 20+ responsive UI screens into a scalable component system, and added Excel-based holiday import via Apache POI with automated leave-policy validation.",
    stack: [
      "Java 21",
      "Spring Boot 3.5",
      "MySQL",
      "React 19",
      "Material UI",
      "Apache POI",
    ],
    results: [
      "40+ JWT-secured REST APIs",
      "Fine-grained role-based access control",
      "20+ responsive screens, componentized",
      "Excel holiday import + automated policy validation",
    ],
    links: {},
  },
  {
    slug: "its-showtime",
    title: "It's Showtime",
    role: "Frontend · Creative",
    image:"/assets/ItsShowTime.png",
    year: "2023",
    featured: true,
    order: 6,
    accent: "#fb7185",
    tagline: "An animation-rich movie booking app with gamified discounts.",
    objective:
      "Deliver an engaging, fully client-side movie ticket booking experience — no backend required.",
    problem:
      "Booking flows are usually dull. The challenge was making a static, frontend-only app feel alive and interactive.",
    solution:
      "Built a responsive booking app in vanilla HTML/CSS/JS with GSAP and Locomotive Scroll for cinematic motion. Added dynamic seat selection, theatre/city selection, pricing, a Simon memory-game discount mechanic, and EmailJS confirmations — all on a static GitHub Pages deploy with URL-param state.",
    stack: ["HTML5", "CSS3", "JavaScript", "GSAP", "Locomotive Scroll", "EmailJS"],
    results: [
      "Fully client-side, zero-backend architecture",
      "Gamified discounts via a Simon memory game",
      "Animation-rich UX with GSAP",
      "Email confirmations with no server",
    ],
    links: { github: "https://github.com/saikishoreMSK/itsshowtime" },
  },
  {
    slug: "rest-countries",
    title: "REST Countries API",
    role: "Frontend",
    image:"/assets/CountriesExplorer.png",
    year: "2023",
    featured: false,
    order: 7,
    accent: "#9a9ca3",
    tagline: "A Frontend Mentor challenge — clean, responsive, themeable.",
    objective:
      "Consume the REST Countries API to build a searchable, filterable country explorer.",
    problem: "A focused front-end exercise in data fetching and clean UI.",
    solution:
      "Built a responsive country explorer with search, region filtering, and detail views consuming the REST Countries API.",
    stack: ["JavaScript", "REST API", "CSS"],
    results: ["Search & region filtering", "Responsive, themeable UI"],
    links: { github: "https://github.com/saikishoreMSK/RestCountries" },
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order);

export const minorProjects = projects
  .filter((p) => !p.featured)
  .sort((a, b) => a.order - b.order);
