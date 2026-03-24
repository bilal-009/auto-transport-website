"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Truck, Package, BarChart3, Shield, Users, Clock, Headphones } from "lucide-react";
import QuoteModal from "@/components/QuoteModal";

const useCases = [
  {
    icon: Building2,
    title: "Dealership Transport",
    desc: "Move inventory between lots, auctions, and customers efficiently. High-volume carrier solutions with priority dispatch.",
  },
  {
    icon: Truck,
    title: "Fleet Management",
    desc: "Relocate corporate fleet vehicles across offices and branches. Streamlined logistics with dedicated account management.",
  },
  {
    icon: Package,
    title: "Bulk Shipping",
    desc: "Ship multiple vehicles at once with volume pricing. Ideal for rental agencies, OEMs, and automotive retailers.",
  },
  {
    icon: BarChart3,
    title: "Auction Transport",
    desc: "Reliable transport to and from Manheim, ADESA, and online auctions. Fast pickup from auction sites nationwide.",
  },
];

const benefits = [
  { icon: Shield, text: "Volume discount pricing" },
  { icon: Users, text: "Dedicated account manager" },
  { icon: Clock, text: "Priority dispatch" },
  { icon: Headphones, text: "24/7 business support" },
];

export default function ForBusinessesPage() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <div className="pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
              For Businesses
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mt-3 mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Enterprise <span className="gradient-text">Auto Transport</span>
              <br />Solutions
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-8">
              From single dealership lots to multi-location corporate fleets —
              Haulix delivers scalable, reliable auto transport solutions for
              businesses of all sizes.
            </p>
            <button
              onClick={() => setQuoteOpen(true)}
              className="glow-button text-background font-semibold px-8 py-4 rounded-full inline-flex items-center gap-2"
            >
              Request Business Quote
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Use Cases */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-20">
            {useCases.map((uc, i) => (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <uc.icon className="w-6 h-6 text-primary" />
                </div>
                <h3
                  className="text-xl font-bold text-text-primary mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {uc.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {uc.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-10 text-center"
          >
            <h2
              className="text-2xl font-bold text-text-primary mb-8"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Built for <span className="gradient-text">Business</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-8">
              {benefits.map((b) => (
                <div key={b.text} className="flex items-center gap-2 text-text-secondary text-sm">
                  <b.icon className="w-5 h-5 text-primary" />
                  {b.text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
