import type { Metadata } from "next";
import SEOLandingPage from "@/components/SEOLandingPage";

export const metadata: Metadata = {
  title: "Car Shipping Services | Ship Your Car Nationwide",
  description:
    "Looking for reliable car shipping companies? Haulix provides nationwide car shipping with door-to-door service, full insurance, and instant quotes. Ship your car safely today.",
  keywords: [
    "car shipping",
    "car shipping companies",
    "car shipping near me",
    "ship my car",
    "car shipping cost",
    "cheap car shipping",
    "best car shipping company",
    "how much does it cost to ship a car",
    "car transport service",
  ],
};

export default function Page() {
  return (
    <SEOLandingPage
      badge="Car Shipping"
      title="Nationwide Car Shipping"
      highlight="Services"
      subtitle="Ship your car anywhere in the United States with Haulix — America's most trusted car shipping company. Fully insured, door-to-door service with transparent pricing."
      features={[
        {
          title: "Open Car Shipping",
          desc: "The most affordable way to ship your car. Your vehicle is loaded onto an open carrier and transported safely to your destination.",
        },
        {
          title: "Enclosed Car Shipping",
          desc: "Premium enclosed carriers provide maximum protection for luxury and high-value vehicles. Complete protection from weather and road debris.",
        },
        {
          title: "Door-to-Door Car Shipping",
          desc: "We pick up your car from your location and deliver it directly to your destination. No terminal visits required.",
        },
      ]}
      faqItems={[
        {
          q: "How much does it cost to ship a car?",
          a: "Car shipping costs typically range from $500 to $1,800 depending on distance, vehicle type, and transport method. Short-distance shipments (under 500 miles) average $500–$800, while cross-country transport averages $900–$1,800.",
        },
        {
          q: "How long does car shipping take?",
          a: "Standard car shipping takes 2–9 days depending on distance. Local shipments take 2–4 days, while coast-to-coast transport typically takes 5–9 days. Expedited options are available.",
        },
        {
          q: "Is car shipping safe?",
          a: "Yes. All vehicles shipped through Haulix are fully insured with comprehensive cargo coverage. Our vetted carrier network maintains excellent safety records and strict handling protocols.",
        },
      ]}
      seoContent="Haulix is one of the best car shipping companies in the United States, providing reliable, affordable, and fully insured car transport services nationwide. Whether you need to ship a sedan, SUV, truck, or luxury vehicle, our professional auto transport network handles it all. We serve all 50 states with door-to-door car shipping, making us the go-to choice for individuals relocating, buying cars online, or sending vehicles to family members. Our car shipping process is simple: get an instant quote, confirm your details, and we handle the rest."
    />
  );
}
