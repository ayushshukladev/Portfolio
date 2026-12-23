import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />

        {/* Milestone 3: Interactive Education & Career Journey Timeline */}
        <JourneyTimeline />

        {/* Milestone 4: Interactive Technical Skills Matrix with Brand Logos */}
        <SkillsSection />

        {/* Milestone 5: Interactive Projects Showcase */}
        <ProjectsSection />

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
