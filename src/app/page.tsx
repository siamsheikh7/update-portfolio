
import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero/hero";
import AboutSection from "@/components/sections/about/about-section";
import ProjectsSection from "@/components/sections/projects/projects-section";


export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <AboutSection />
      <ProjectsSection />
    </main>
  );
}
