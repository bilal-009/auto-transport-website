import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import WhyHaulix from "@/components/WhyHaulix";
import HowItWorks from "@/components/HowItWorks";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <WhyHaulix />
      <HowItWorks />
      <ServicesSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
