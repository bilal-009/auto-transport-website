"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, DollarSign, Headphones, ShieldCheck, Zap, ThumbsUp } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Unmatched Reliability",
    desc: "Every shipment is fully insured and tracked. Our vetted carrier network ensures your vehicle arrives safely, every time.",
    points: ["Real-time status updates", "Comprehensive insurance coverage", "Vetted carrier network"],
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    desc: "No hidden fees, no surprises. Get an upfront quote and know exactly what you're paying before you commit.",
    points: ["No hidden surcharges", "Price-lock guarantee", "Competitive market rates"],
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    desc: "A real person, not a bot. Our transport specialists are available 7 days a week to assist you from quote to delivery.",
    points: ["7-day availability", "Dedicated specialist assigned", "Proactive communication"],
  },
];

const highlights = [
  { icon: Zap, text: "Fast pickups in 1–3 days" },
  { icon: Clock, text: "On-time delivery guarantee" },
  { icon: ThumbsUp, text: "10,000+ happy customers" },
];

export default function WhyHaulix() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-haulix" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
            Why Choose Us
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold text-text-primary mt-3 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Why <span className="gradient-text">Haulix</span>?
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            We&apos;re not just another auto transport company. We&apos;re building the most
            reliable and transparent car shipping experience in America.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card p-8 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3
                className="text-xl font-bold text-text-primary mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {feature.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-5">
                {feature.desc}
              </p>
              <ul className="space-y-2">
                {feature.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-xs text-text-muted">
                    <div className="w-1 h-1 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Highlights bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-8"
        >
          {highlights.map((h) => (
            <div key={h.text} className="flex items-center gap-2 text-text-secondary text-sm">
              <h.icon className="w-4 h-4 text-primary" />
              {h.text}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
