import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

const socialLinks = [
  { label: "GitHub", href: profile.socials.github, Icon: Github },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: Linkedin },
  { label: "LeetCode", href: profile.socials.leetcode, Icon: Code2 },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-24 sm:py-32 md:py-48"
    >
      <div className="container-page flex flex-col items-center text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated/60 px-4 py-1.5 text-sm text-fg-muted backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </span>
        </Reveal>

        <h2
          id="contact-heading"
          className="text-display mt-8 max-w-4xl text-balance"
        >
          <TextReveal
            text={profile.closing.heading}
            className="justify-center"
          />
        </h2>

        <Reveal delay={0.1}>
          <p className="text-lede mt-6 max-w-xl text-fg-muted">
            {profile.closing.body}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              href={`mailto:${profile.email}`}
              variant="primary"
              aria-label={`Email ${profile.name}`}
            >
              <Mail className="h-4 w-4" />
              {profile.email}
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <ul className="mt-10 flex items-center gap-2">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex h-12 w-12 items-center justify-center rounded-full border border-border text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:text-fg"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
