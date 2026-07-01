export type SkillCluster = {
  label: string;
  items: string[];
};

export const skills: SkillCluster[] = [
  {
    label: "Languages",
    items: ["Java", "TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    label: "Backend & Systems",
    items: [
      "Spring Boot",
      "Spring Security",
      "Node.js",
      "Express",
      "Hibernate",
      "REST APIs",
      "Microservices",
      "System Design",
    ],
  },
  {
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "Data & Cloud",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Cloudinary"],
  },
  {
    label: "Practices & Tools",
    items: [
      "Git",
      "JWT / Auth",
      "JUnit & Mockito",
      "DSA",
      "OOP",
      "Distributed Systems",
    ],
  },
];

export const education = {
  institution: "Malla Reddy College of Engineering and Technology",
  degree: "B.Tech, Computer Science Engineering",
  period: "2021 — 2025",
  gpa: "7.72 / 10",
};
