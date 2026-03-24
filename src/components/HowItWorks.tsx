"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, CheckCircle, CalendarCheck, Truck } from "lucide-react";

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Get a Quote",
    desc: "Enter your pickup and delivery locations, vehicle details, and get an instant price estimate.",
  },
  {
    icon: CheckCircle,
    step: "02",
    title: "Confirm Details",
    desc: "Review your quote, provide contact info, and confirm your shipment details with a specialist.",
  },
  {
    icon: CalendarCheck,
    step: "03",
    title: "Schedule Pickup",
    desc: "Choose your preferred pickup date. A vetted carrier will arrive within your scheduled window.",
  },
  {
    icon: Truck,
    step: "04",
    title: "Safe Delivery",
    desc: "Your vehicle is transported safely and delivered to your door. Inspect and sign off upon arrival.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
            Simple Process
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold text-text-primary mt-3 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Ship your car in four simple steps. From quote to delivery, we handle everything.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative group"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-[1px] bg-gradient-to-r from-primary/30 to-transparent" />
              )}

              <div className="glass-card p-8 h-full text-center relative">
                {/* Step number */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="text-primary text-xs font-bold">{s.step}</span>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors group-hover:scale-110 transform duration-300">
                  <s.icon className="w-7 h-7 text-primary" />
                </div>

                <h3
                  className="text-lg font-bold text-text-primary mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {s.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
