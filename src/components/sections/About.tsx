import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

export function About() {
  return (
    <Section id="about" index="01" label="Who I Am">
      <div className="grid gap-14 md:grid-cols-12 md:gap-12">
        {/* Bio — the throughline */}
        <div className="md:col-span-7">
          <Reveal>
            <p className="text-2xl font-medium leading-snug tracking-tight text-fg sm:text-[2rem] sm:leading-[1.25]">
              {profile.bio[0]}
            </p>
          </Reveal>
          <div className="mt-8 space-y-5 text-fg-muted [text-wrap:pretty]">
            {profile.bio.slice(1).map((para, i) => (
              <Reveal key={i} delay={0.05 * (i + 1)}>
                <p className="text-lg leading-relaxed">{para}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Stat chips */}
        <div className="md:col-span-5 md:pl-8">
          <StaggerGroup className="flex flex-col gap-4">
            {profile.stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="card-lift group rounded-2xl border border-border bg-bg-elevated/50 p-6">
                  <div className="text-4xl font-semibold tracking-tight text-accent-gradient">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm text-fg-muted">{stat.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </Section>
  );
}
