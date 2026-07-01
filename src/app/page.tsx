import { Background } from "@/components/ui/Background";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Philosophy } from "@/components/sections/Philosophy";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { BeyondCode } from "@/components/sections/BeyondCode";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

/**
 * Narrative composition root — a single continuous story:
 * Hero → Who I Am → Philosophy → Selected Work → Experience →
 * Skills → Beyond Code → Education → Contact → Footer.
 */
export default function Home() {
  return (
    <>
      <Background />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Philosophy />
        <Work />
        <Experience />
        <Skills />
        <BeyondCode />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
