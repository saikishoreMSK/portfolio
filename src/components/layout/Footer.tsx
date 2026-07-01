import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-sm text-fg-faint">
          <span className="text-fg-muted">{profile.name}</span> · Built with
          Next.js &amp; Framer Motion · © {year}
        </div>

        <div className="flex items-center gap-6">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-sm text-fg-muted transition-colors hover:text-fg"
          >
            GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-sm text-fg-muted transition-colors hover:text-fg"
          >
            LinkedIn
          </a>
          <a
            href="#main"
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-fg"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
