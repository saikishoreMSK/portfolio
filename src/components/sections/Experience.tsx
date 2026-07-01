import { experience } from "@/data/experience";
import { Section } from "@/components/ui/Section";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      label="Experience"
      title="Where I've done the work."
      className="cv-auto"
    >
      <StaggerGroup className="relative">
        {/* Timeline spine */}
        <span
          aria-hidden
          className="absolute left-0 top-2 bottom-2 hidden w-px bg-gradient-to-b from-border-strong via-border to-transparent sm:block sm:left-[7px]"
        />

        <div className="flex flex-col gap-14">
          {experience.map((job) => (
            <StaggerItem key={job.company}>
              <div className="relative sm:pl-12">
                {/* Node */}
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 hidden h-3.5 w-3.5 items-center justify-center rounded-full border border-border-strong bg-bg sm:flex"
                >
                  {job.current && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
                  )}
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-2xl font-semibold tracking-tight text-fg">
                    {job.company}
                  </h3>
                  <span className="label-mono">{job.period}</span>
                </div>
                <p className="mt-1 text-lg text-accent-gradient">{job.role}</p>

                <ul className="mt-5 space-y-3">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[0.975rem] leading-relaxed text-fg-muted"
                    >
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-fg-faint" />
                      {point}
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border px-3 py-1 text-xs text-fg-faint"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </div>
      </StaggerGroup>
    </Section>
  );
}
