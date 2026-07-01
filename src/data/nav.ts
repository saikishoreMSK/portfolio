export type NavItem = { id: string; label: string };

/** Section anchors, in narrative order. Drives nav + active-section tracking. */
export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "philosophy", label: "Philosophy" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
