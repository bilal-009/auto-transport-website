"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Truck, Shield, Home, Zap } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Open Transport",
    desc: "The most popular and cost-effective way to ship your vehicle. Your car is loaded onto an open carrier alongside other vehicles.",
    features: ["Most affordable option", "Standard insurance included", "Available nationwide"],
    tag: "Popular",
  },
  {
    icon: Shield,
    title: "Enclosed Transport",
    desc: "Maximum protection for luxury, exotic, and classic vehicles. Fully enclosed carriers protect from weather and road debris.",
    features: ["Complete weather protection", "Enhanced insurance coverage", "Ideal for high-value cars"],
    tag: "Premium",
  },
  {
    icon: Home,
    title: "Door-to-Door",
    desc: "We pick up your vehicle from your location and deliver it directly to your destination. No terminal visits needed.",
    features: ["Convenient pickup & delivery", "No terminal drop-off", "Most convenient option"],
    tag: "Convenient",
  },
  {
    icon: Zap,
    title: "Expedited Shipping",
    desc: "Need your car fast? Our expedited service guarantees priority loading and faster transit times across the country.",
    features: ["Priority dispatch", "1–3 day pickup", "Guaranteed fast delivery"],
    tag: "Fast",
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
            What We Offer
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold text-text-primary mt-3 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            From standard open transport to fully enclosed premium shipping — we have the right
            solution for every vehicle and budget.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card p-8 group relative overflow-hidden"
            >
              {/* Tag */}
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-semibold uppercase tracking-wider">
                  {service.tag}
                </span>
              </div>

              {/* Hover glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>

                <h3
                  className="text-xl font-bold text-text-primary mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {service.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-5">
                  {service.desc}
                </p>

                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-text-muted">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
