import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Skills } from "@/components/home/Skills";
import { Education } from "@/components/home/Education";
import { Portfolio } from "@/components/home/Portfolio";
import { HomeSectionEffects } from "@/components/home/HomeSectionEffects";

export function HomeSections() {
  return (
    <>
      <HomeSectionEffects />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Portfolio />
    </>
  );
}
