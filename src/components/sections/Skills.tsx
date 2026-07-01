import { skills } from "@/data/skills";
import { Section } from "@/components/ui/Section";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

export function Skills() {
  return (
    <Section
      id="skills"
      index="05"
      label="Skills & Stack"
      title="The tools I reach for."
      intro="Grouped by intent, not logo count — what I use to design systems, ship features, and keep them correct."
      className="cv-auto"
    >
      <StaggerGroup className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((cluster) => (
          <StaggerItem key={cluster.label}>
            <div className="border-t border-border pt-5">
              <h3 className="label-mono mb-4 text-fg">{cluster.label}</h3>
              <ul className="flex flex-wrap gap-2">
                {cluster.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-bg-elevated/40 px-3 py-1.5 text-sm text-fg-muted transition-colors duration-300 hover:border-accent/40 hover:text-fg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
