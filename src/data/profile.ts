export const SITE_URL = "https://portfolio-pi-ebon-u6043tbj1y.vercel.app";

export const profile = {
  name: "Saikishore Manthri",
  firstName: "Saikishore",
  role: "Software Engineer",
  // Rotating headline fragments for the hero (typography-led, restrained)
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "Systems Builder",
    "Product Engineer",
  ],
  tagline:
    "I build correct, secure, production systems — and ship products people actually use.",
  location: "India",
  availability: "Open to opportunities",
  email: "manthrisaikishore@gmail.com",
  phone: "+91 93928 82561",

  // Transformed bio — a story, not a resume dump.
  bio: [
    "I'm a software engineer who cares about the parts users never see: correctness, security, and systems that hold up under real load.",
    "At Cognizant I work on financial platforms used by thousands — where a fractional rounding error isn't a bug, it's a liability. Before that, I co-founded Zentlify and shipped a revenue-generating store on a zero-cost stack.",
    "I'm equally at home designing a clean Spring Boot backend, wiring real-time WebSocket sync, or obsessing over the spacing of a hero section.",
  ],

  philosophy: [
    {
      title: "Correctness over cleverness",
      body: "Money math, auth, and data integrity come first. Clever abstractions are worthless if the result is wrong.",
    },
    {
      title: "Build what's used",
      body: "Revenue, adoption, real users. I optimize for impact that can be measured, not features that look good in a README.",
    },
    {
      title: "Ship, then refine",
      body: "Get a correct version live, learn from it, and iterate. Momentum compounds; perfectionism in a vacuum doesn't.",
    },
  ],

  stats: [
    { value: "₹30k+", label: "Revenue shipped as founder" },
    { value: "66+", label: "Unit tests written for production code" },
    { value: "500+", label: "DSA problems solved" },
  ],

  beyondCode: [
    "Solved 500+ data-structure & algorithm problems on LeetCode.",
    "75 WPM typist — 2nd prize in a speed-typing competition.",
  ],

  socials: {
    github: "https://github.com/saikishoreMSK",
    linkedin: "https://www.linkedin.com/in/saikishore-manthri/",
    leetcode: "https://leetcode.com/u/saikishoremsk/",
  },

  // Closing CTA copy
  closing: {
    heading: "Let's build something that lasts.",
    body: "I'm currently open to opportunities where correctness, craft, and real impact matter. The fastest way to reach me is email.",
  },
} as const;

export type Profile = typeof profile;
