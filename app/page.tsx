import HeroSection from "@/sections/hero";
import AboutSection from "@/sections/about";
import SkillsSection from "@/sections/skills";
// import ProjectsSection from "@/sections/projects";
import ContactSection from "@/sections/contact";
import CertificatesSection from "@/sections/certificates";

import SectionDivider from "@/components/common/section-divider";
import ExperienceSection from "@/sections/experience";

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <SectionDivider />

      <AboutSection />

      <SectionDivider />

      <SkillsSection />

      <SectionDivider />

      {/* <ProjectsSection /> */}

      {/* <SectionDivider /> */}

      <ExperienceSection />

      <SectionDivider />

      <CertificatesSection />

      <SectionDivider />

      <ContactSection />
    </main>
  );
}
