import type { Metadata } from "next";
import SEOLandingPage from "@/components/SEOLandingPage";

export const metadata: Metadata = {
  title: "Auto Transport Services | Reliable Vehicle Shipping Nationwide",
  description:
    "Haulix auto transport services deliver vehicles safely across all 50 states. Get instant auto transport quotes, open & enclosed options, and fully insured shipping.",
  keywords: [
    "auto transport",
    "auto transport companies",
    "auto transport near me",
    "auto transport quotes",
    "reliable auto transport company",
    "auto transport services",
    "auto shipping",
    "best auto transport",
  ],
};

export default function Page() {
  return (
    <SEOLandingPage
      badge="Auto Transport"
      title="Reliable Auto Transport"
      highlight="Nationwide"
      subtitle="Professional auto transport services you can trust. Haulix connects you with vetted carriers for safe, insured vehicle delivery across all 50 states."
      features={[
        {
          title: "Open Auto Transport",
          desc: "Cost-effective auto transport using open carriers. Safe, reliable, and the most popular choice for standard vehicles.",
        },
        {
          title: "Enclosed Auto Transport",
          desc: "Fully enclosed trailers for maximum vehicle protection. The preferred choice for luxury, exotic, and classic automobiles.",
        },
        {
          title: "Expedited Auto Transport",
          desc: "Need your vehicle shipped fast? Our priority dispatch ensures quick pickup and accelerated delivery timelines.",
        },
      ]}
      faqItems={[
        {
          q: "How do I get an auto transport quote?",
          a: "Simply use our instant quote tool — enter your pickup and delivery locations, vehicle type, and preferred transport method. You'll receive an estimated price range in seconds.",
        },
        {
          q: "What is the cheapest auto transport option?",
          a: "Open transport is the most affordable auto transport method, typically costing 30–40% less than enclosed transport. It's safe and suitable for most standard vehicles.",
        },
        {
          q: "How do I choose a reliable auto transport company?",
          a: "Look for licensed, bonded, and insured carriers. Check reviews, verify FMCSA registration, and ensure they offer door-to-door service. Haulix meets all these criteria with a 4.9/5 customer rating.",
        },
      ]}
      seoContent="Haulix is a top-rated auto transport company providing nationwide vehicle shipping services. Our auto transport solutions include open and enclosed carriers, door-to-door delivery, and expedited shipping. As a reliable auto transport company, we ensure every vehicle is fully insured during transit. Get your free auto transport quote today and experience the Haulix difference — transparent pricing, dedicated support, and guaranteed safe delivery."
    />
  );
}
