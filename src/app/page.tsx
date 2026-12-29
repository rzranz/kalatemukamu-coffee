import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { AboutSection } from "@/components/landing/AboutSection";
import { AmbienceSection } from "@/components/landing/AmbienceSection";
import { MenuShowcaseSection } from "@/components/landing/MenuShowcaseSection";
import { VillaEventsSection } from "@/components/landing/VillaEventsSection";
import { LocationSection } from "@/components/landing/LocationSection";
import { ContactFooterSection } from "@/components/landing/ContactFooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1C1613]">
      <LandingNavbar />
      <main>
        <HeroSection />
        <MenuShowcaseSection />
        <AboutSection />
        <AmbienceSection />
        <VillaEventsSection />
        <LocationSection />
      </main>
      <ContactFooterSection />
    </div>
  );
}
