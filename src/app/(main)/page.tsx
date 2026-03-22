import { HeroSection } from "@/components/home/hero-section";
import { PhilosophySection } from "@/components/home/philosophy-section";
import { ProgramsSection } from "@/components/home/programs-section";
import { WhyChooseUsSection } from "@/components/home/why-choose-us-section";
import { AmenitiesSection } from "@/components/home/amenities-section";
import { BenefitsSection } from "@/components/home/benefits-section";
import { CtaSection } from "@/components/home/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <ProgramsSection />
      <WhyChooseUsSection />
      <AmenitiesSection />
      <BenefitsSection />
      <CtaSection />
    </>
  );
}
