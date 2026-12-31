import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero/hero";
import AboutSection from "@/components/sections/about/about-section";
import SkillsSection from "@/components/sections/skills/skills-section";
import ExperienceSection from "@/components/sections/experience/experience-section";
import ProjectsSection from "@/components/sections/projects/projects-section";
import ServicesSection from "@/components/sections/services/services-section";
import ContactSection from "@/components/sections/contact/contact-section";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
