
import type { Metadata } from "next";

import { HeroSection } from "@/components/home/hero";
import { IntroductionSection } from "@/components/home/introduction";
import { ServicesSection } from "@/components/home/services";
import { AboutSection } from "@/components/home/about";
import { BarbersSection } from "@/components/home/barbers";

export const metadata: Metadata = {
  title: "Premium Barbering & Grooming in Houston",
  description:
    "Discover Ciao Salon in Houston, Texas. Explore premium haircuts, beard grooming, and personalized barbering services.",
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <IntroductionSection />
      <ServicesSection />
      <AboutSection />
      <BarbersSection />
    </main>
  );
}
