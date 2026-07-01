import { ArrowUpRight, Github } from "lucide-react";
import { featuredProjects, minorProjects } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectRow } from "@/components/sections/ProjectRow";

export function Work() {
  return (
    <Section
      id="work"
      index="03"
      label="Selected Work"
      title="Things I've built and shipped."
      intro="A revenue-generating product, production financial systems, and real-time infrastructure — ordered by what matters most."
    >
      <div className="flex flex-col gap-24 sm:gap-28 md:gap-40">
        {featuredProjects.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i} />
        ))}
      </div>

      {/* Minor projects — a quiet coda, not full rows */}
      {minorProjects.length > 0 && (
        <Reveal className="mt-24 sm:mt-28 md:mt-40">
          <div className="divider-fade mb-10" />
          <p className="label-mono mb-6">Also built</p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {minorProjects.map((p) => (
              <li key={p.slug}>
                <a
                  href={p.links.github ?? p.links.live ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-lift group flex items-start justify-between gap-4 rounded-xl border border-border bg-bg-elevated/40 p-5"
                >
                  <div>
                    <div className="font-medium text-fg">{p.title}</div>
                    <div className="mt-1 text-sm text-fg-muted">{p.tagline}</div>
                  </div>
                  {p.links.github ? (
                    <Github className="mt-1 h-4 w-4 flex-shrink-0 text-fg-faint transition-colors group-hover:text-fg" />
                  ) : (
                    <ArrowUpRight className="mt-1 h-4 w-4 flex-shrink-0 text-fg-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </Section>
  );
}
