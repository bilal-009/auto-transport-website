"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Shield, MapPin, Award } from "lucide-react";

const stats = [
  {
    icon: Award,
    value: "10,000+",
    label: "Vehicles Shipped",
    color: "text-primary",
  },
  {
    icon: MapPin,
    value: "50",
    label: "States Covered",
    color: "text-accent",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Fully Insured",
    color: "text-green-400",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Customer Rating",
    color: "text-yellow-400",
  },
];

export default function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-20 overflow-hidden" ref={ref}>
      {/* Subtle divider */}
      <div className="neon-line w-48 mx-auto mb-16" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-6 h-6 text-yellow-400 fill-yellow-400"
              />
            ))}
          </div>
          <p className="text-text-secondary text-sm">
            Rated <span className="text-text-primary font-semibold">4.9 out of 5</span> by
            thousands of satisfied customers
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card p-6 sm:p-8 text-center group"
            >
              <stat.icon
                className={`w-8 h-8 ${stat.color} mx-auto mb-4 transition-transform duration-300 group-hover:scale-110`}
              />
              <p
                className="text-3xl sm:text-4xl font-bold text-text-primary mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stat.value}
              </p>
              <p className="text-text-muted text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6 mt-12"
        >
          {[
            "Licensed & Bonded",
            "BBB Accredited",
            "FMCSA Registered",
            "DOT Compliant",
          ].map((badge) => (
            <span
              key={badge}
              className="px-4 py-2 rounded-full border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)] text-text-muted text-xs"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
