import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Haulix | Premium Auto Transport & Car Shipping Nationwide",
    template: "%s | Haulix Auto Transport",
  },
  description:
    "Haulix offers premium nationwide car shipping and auto transport services. Get an instant quote for open & enclosed vehicle transport. Trusted by 10,000+ customers. Fully insured, door-to-door delivery.",
  keywords: [
    "car shipping companies",
    "auto transport companies",
    "car transport service",
    "vehicle transport services",
    "auto transport quotes",
    "car shipping near me",
    "auto transport near me",
    "how much does it cost to ship a car",
    "best car shipping company",
    "cheap car shipping",
    "reliable auto transport company",
    "nationwide car shipping",
    "enclosed auto transport",
    "door to door car shipping",
  ],
  openGraph: {
    title: "Haulix | Premium Auto Transport & Car Shipping Nationwide",
    description:
      "Get an instant quote for nationwide car shipping. Open & enclosed transport. Fully insured, door-to-door delivery.",
    type: "website",
    locale: "en_US",
    siteName: "Haulix",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haulix | Premium Auto Transport",
    description:
      "Precision Shipping. Nationwide Reach. Get your instant auto transport quote today.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${sora.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Haulix",
              description:
                "Premium nationwide auto transport and car shipping services",
              url: "https://haulix.com",
              telephone: "+1-800-555-HAUL",
              address: {
                "@type": "PostalAddress",
                addressCountry: "US",
              },
              areaServed: {
                "@type": "Country",
                name: "United States",
              },
              priceRange: "$$",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "2847",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
