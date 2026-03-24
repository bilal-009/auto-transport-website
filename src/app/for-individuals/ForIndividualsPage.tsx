"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Home, ShoppingCart, Users, MapPin, Shield, Clock, DollarSign, Heart } from "lucide-react";
import QuoteModal from "@/components/QuoteModal";

const useCases = [
  {
    icon: Home,
    title: "Relocating?",
    desc: "Moving to a new city or state? Ship your car ahead and fly stress-free. We handle the logistics so you can focus on settling in.",
  },
  {
    icon: ShoppingCart,
    title: "Bought a Car Online?",
    desc: "Purchased a vehicle from CarGurus, AutoTrader, or a private seller? We'll pick it up and deliver it right to your door.",
  },
  {
    icon: Users,
    title: "Sending to Family?",
    desc: "Gifting or transferring a vehicle to a family member in another state? We make it seamless with door-to-door delivery.",
  },
  {
    icon: MapPin,
    title: "Snowbird Seasonal Moves?",
    desc: "Heading south for the winter or north for the summer? Ship your car instead of driving thousands of miles.",
  },
];

const benefits = [
  { icon: Shield, text: "Fully insured transport" },
  { icon: Clock, text: "Flexible scheduling" },
  { icon: DollarSign, text: "Transparent pricing" },
  { icon: Heart, text: "White-glove service" },
];

export default function ForIndividualsPage() {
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
              For Individuals
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mt-3 mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Personal <span className="gradient-text">Car Shipping</span>
              <br />Made Simple
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-8">
              Whether you&apos;re relocating, buying a car online, or sending a vehicle to
              a loved one — Haulix makes personal auto transport effortless.
            </p>
            <button
              onClick={() => setQuoteOpen(true)}
              className="glow-button text-background font-semibold px-8 py-4 rounded-full inline-flex items-center gap-2"
            >
              Get Your Free Quote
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
              Why Individuals Choose <span className="gradient-text">Haulix</span>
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
