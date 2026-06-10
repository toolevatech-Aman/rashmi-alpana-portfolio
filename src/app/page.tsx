import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ToolsMarquee from "@/components/sections/ToolsMarquee";
import CaseStudiesSection from "@/components/sections/CaseStudiesSection";
import ContactSection from "@/components/sections/ContactSection";
import CustomCursor from "@/components/shared/CustomCursor";
import ScrollRevealProvider from "@/components/shared/ScrollRevealProvider";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:bg-[var(--accent)] focus:text-[var(--bg)] focus:px-4 focus:py-2 focus:font-mono-dm focus:text-sm"
      >
        Skip to main content
      </a>
      <CustomCursor />
      <ScrollRevealProvider />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ToolsMarquee />
        <CaseStudiesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
