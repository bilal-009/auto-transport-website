import type { Metadata } from "next";
import SEOLandingPage from "@/components/SEOLandingPage";

export const metadata: Metadata = {
  title: "Vehicle Transport Services | Professional Car Hauling",
  description:
    "Professional vehicle transport services by Haulix. We ship cars, trucks, SUVs, motorcycles, and specialty vehicles nationwide with full insurance coverage.",
  keywords: [
    "vehicle transport",
    "vehicle transport services",
    "vehicle shipping",
    "car hauling",
    "vehicle transport near me",
    "professional vehicle shipping",
    "nationwide vehicle transport",
  ],
};

export default function Page() {
  return (
    <SEOLandingPage
      badge="Vehicle Transport"
      title="Professional Vehicle Transport"
      highlight="Services"
      subtitle="From sedans to motorcycles, SUVs to exotics — Haulix provides professional vehicle transport services tailored to every type of automobile."
      features={[
        {
          title: "Multi-Vehicle Transport",
          desc: "Ship multiple vehicles at once with our multi-car carrier options. Ideal for dealers, fleet managers, and families moving cross-country.",
        },
        {
          title: "Specialty Vehicle Transport",
          desc: "Motorcycles, classic cars, electric vehicles, and oversized trucks — we have specialized carriers for every vehicle type.",
        },
        {
          title: "Interstate Vehicle Shipping",
          desc: "Licensed for interstate commerce, Haulix handles vehicle transport between all 50 states with full regulatory compliance.",
        },
      ]}
      faqItems={[
        {
          q: "What types of vehicles can you transport?",
          a: "We transport virtually any type of vehicle: sedans, SUVs, trucks, motorcycles, classic cars, electric vehicles, luxury vehicles, exotic supercars, vans, and even non-running vehicles.",
        },
        {
          q: "Do you offer vehicle transport near me?",
          a: "Yes! Haulix provides vehicle transport services across all 50 states. Whether you're in a major city or rural area, we have carriers that service your location.",
        },
        {
          q: "Is my vehicle insured during transport?",
          a: "Absolutely. Every vehicle transported through Haulix is covered by comprehensive cargo insurance from pickup to delivery. Additional premium coverage is available for enclosed transport.",
        },
      ]}
      seoContent="Haulix offers comprehensive vehicle transport services across the United States. Our professional vehicle shipping network handles everything from standard sedans to specialty vehicles like motorcycles, classics, and exotics. With fully insured transport, door-to-door delivery, and competitive pricing, Haulix is the smart choice for reliable vehicle transport. Whether you need to ship one car or an entire fleet, our experienced team ensures safe, on-time delivery every time."
    />
  );
}
