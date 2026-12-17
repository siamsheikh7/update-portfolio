
import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero/hero";
import AboutSection from "@/components/sections/about/about-section";
import ProjectsSection from "@/components/sections/projects/projects-section";
import SkillsSection from "@/components/sections/skills/skills-section";


export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
    </main>
  );
}
