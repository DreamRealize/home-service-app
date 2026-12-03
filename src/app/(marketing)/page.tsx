import { AboutSection } from "@/features/landing/AboutSection";
import { ContactSection } from "@/features/landing/ContactSection";
import { HeroSection } from "@/features/landing/HeroSection";
import { HouseStylesSection } from "@/features/landing/HouseStylesSection";
import { ProjectsSection } from "@/features/landing/ProjectsSection";
import { ServicesSection } from "@/features/landing/ServicesSection";
import { StatsSection } from "@/features/landing/StatsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <HouseStylesSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
