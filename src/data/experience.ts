export type Experience = {
  company: string;
  role: string;
  period: string;
  current: boolean;
  stack: string[];
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "Cognizant",
    role: "Software Engineer (SDE 1)",
    period: "Jan 2025 — Present",
    current: true,
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "React.js",
      "MySQL",
      "JUnit",
    ],
    points: [
      "Fixed a monetary-precision bug by correcting fractional rounding logic, ensuring 100% accuracy in financial calculations.",
      "Contributed to the ACE platform — annuitant onboarding, contract processing, and status tracking used by thousands of customers.",
      "Automated Welcome Kit and approval letter/email triggers with backend batch jobs, cutting manual communication effort by 30–40%.",
      "Built a scalable Spring Boot CRM for sales automation and developed REST APIs with ~30% efficiency gains.",
      "Secured endpoints with JWT + Bcrypt and ensured reliability with 66+ unit tests (JUnit, Mockito).",
    ],
  },
  {
    company: "Zentlify",
    role: "Co-Founder",
    period: "Jan 2024 — Dec 2024",
    current: false,
    stack: ["Next.js", "Firebase", "Cloudinary"],
    points: [
      "Developed a revenue-generating e-commerce platform that produced ₹30,000+ in revenue across 500+ products.",
      "Built the storefront in Next.js, integrating Firebase and Cloudinary to drive hosting cost to zero.",
      "Implemented category-based filtering and a from-scratch real-time search that surfaces products as the user types.",
      "Owned full-stack development, design, and digital marketing as a founder.",
    ],
  },
];
