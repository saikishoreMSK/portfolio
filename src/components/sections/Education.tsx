import { GraduationCap } from "lucide-react";
import { education } from "@/data/skills";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

export function Education() {
  return (
    <Section id="education" index="06" label="Education" className="cv-auto">
      <Reveal>
        <div className="card-lift flex flex-col gap-6 rounded-2xl border border-border bg-bg-elevated/40 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-border text-accent">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-fg">
                {education.institution}
              </h3>
              <p className="mt-1 text-fg-muted">{education.degree}</p>
            </div>
          </div>
          <div className="flex items-center gap-6 sm:flex-col sm:items-end sm:gap-1">
            <span className="label-mono">{education.period}</span>
            <span className="text-sm text-fg-muted">
              GPA <span className="text-fg">{education.gpa}</span>
            </span>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
