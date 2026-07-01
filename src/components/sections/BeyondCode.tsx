import { Code2, Keyboard } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";

const icons = [Code2, Keyboard];

/** A slim, human band between Skills and Education. */
export function BeyondCode() {
  return (
    <section id="beyond" aria-labelledby="beyond-heading" className="py-16">
      <div className="container-page">
        <h2 id="beyond-heading" className="sr-only">
          Beyond code
        </h2>
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {profile.beyondCode.map((item, i) => {
              const Icon = icons[i % icons.length];
              return (
                <div
                  key={item}
                  className="card-lift flex items-center gap-4 rounded-2xl border border-border bg-bg-elevated/40 px-6 py-5"
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-border text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="text-[0.975rem] text-fg-muted">{item}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
