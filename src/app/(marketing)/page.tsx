import { AboutSection } from "@/features/landing/AboutSection";
import { HeroSection } from "@/features/landing/HeroSection";
import { ServicesSection } from "@/features/landing/ServicesSection";
import { StatsSection } from "@/features/landing/StatsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
    </>
  );
}
