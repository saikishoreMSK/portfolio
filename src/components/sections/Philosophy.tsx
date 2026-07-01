import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

export function Philosophy() {
  return (
    <Section
      id="philosophy"
      index="02"
      label="Philosophy"
      title="How I approach the work."
      intro="Three principles that shape everything I build — from money-handling backends to the spacing of a hero section."
    >
      <StaggerGroup className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
        {profile.philosophy.map((item, i) => (
          <StaggerItem key={item.title} className="h-full">
            <article className="group flex h-full flex-col bg-bg p-8 transition-colors duration-300 hover:bg-bg-elevated">
              <span className="label-mono text-accent">0{i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-fg">
                {item.title}
              </h3>
              <p className="mt-3 text-[0.975rem] leading-relaxed text-fg-muted">
                {item.body}
              </p>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
