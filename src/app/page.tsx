import { clinicConfig } from "@/config/clinic";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TreatmentsSection } from "@/components/TreatmentsSection";
import { AboutSection } from "@/components/AboutSection";
import { TeamSection } from "@/components/TeamSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <>
      <Navbar config={clinicConfig} />
      <main className="flex-1">
        <HeroSection config={clinicConfig} />
        <TreatmentsSection config={clinicConfig} />
        <AboutSection config={clinicConfig} />
        <TeamSection config={clinicConfig} />
        <ReviewsSection config={clinicConfig} />
        <FaqSection config={clinicConfig} />
        <LocationSection config={clinicConfig} />
      </main>
      <Footer config={clinicConfig} />
      <FloatingWhatsApp config={clinicConfig} />
    </>
  );
}
