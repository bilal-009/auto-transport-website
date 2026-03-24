"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How much does it cost to ship a car?",
    a: "The cost of car shipping varies based on distance, vehicle type, transport method, and season. On average, shipping a sedan via open transport costs $0.50–$1.50 per mile. A cross-country shipment (2,000+ miles) typically ranges from $900 to $1,800. Use our instant quote tool for a personalized estimate.",
  },
  {
    q: "How long does auto transport take?",
    a: "Delivery times depend on the distance and route. Local shipments (under 500 miles) typically take 2–4 days. Cross-country transport (1,000–3,000 miles) usually takes 5–9 days. Expedited shipping is available for faster delivery within 1–3 days.",
  },
  {
    q: "Is my vehicle insured during shipping?",
    a: "Yes, every vehicle transported through Haulix is fully insured. Our carrier network maintains comprehensive cargo insurance that covers your vehicle from pickup to delivery. Enclosed transport includes additional premium coverage for high-value vehicles.",
  },
  {
    q: "What is the difference between open and enclosed transport?",
    a: "Open transport uses multi-car carriers (the type you see on highways) — it's the most affordable option and is safe for most vehicles. Enclosed transport uses a fully covered trailer that protects your vehicle from weather, road debris, and exposure. It's ideal for luxury, exotic, classic, or high-value vehicles.",
  },
  {
    q: "Can I ship a non-running vehicle?",
    a: "Yes, we can transport inoperable or non-running vehicles. However, the vehicle must be able to roll, brake, and steer. A small additional fee applies to cover the extra equipment and labor needed for loading. Let us know your vehicle's condition when requesting a quote.",
  },
  {
    q: "How do I prepare my car for shipping?",
    a: "Remove all personal belongings, keep the fuel tank at about ¼ full, disable any alarms, and ensure there are no leaks. Document any existing damage with photos before pickup. We'll also do a condition inspection at both pickup and delivery.",
  },
  {
    q: "Do I need to be present for pickup and delivery?",
    a: "Yes, someone over 18 must be present (or a designated representative) to sign the Bill of Lading at both pickup and delivery. This document records the vehicle's condition and serves as a receipt.",
  },
  {
    q: "Can I track my shipment?",
    a: "While we don't offer real-time GPS tracking at this time, your dedicated transport specialist will provide regular updates throughout the shipping process. You'll be notified when your vehicle is picked up, in transit, and approaching delivery.",
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="border-b border-[rgba(255,255,255,0.06)] last:border-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-text-primary text-sm sm:text-base font-medium pr-4 group-hover:text-primary transition-colors">
          {faq.q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-text-muted flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-text-secondary text-sm leading-relaxed pb-5 pr-8">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="py-24 relative" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
            Got Questions?
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold text-text-primary mt-3 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Everything you need to know about our auto transport services.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="glass-card p-6 sm:p-8">
          {isInView &&
            faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
        </div>
      </div>
    </section>
  );
}
