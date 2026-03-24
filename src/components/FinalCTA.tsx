"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import QuoteModal from "./QuoteModal";

export default function FinalCTA() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <section className="py-24 relative" ref={ref}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="glass-card p-12 sm:p-16 text-center relative overflow-hidden"
          >
            {/* Background glow effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px]" />

            <div className="relative">
              <h2
                className="text-4xl sm:text-5xl font-bold text-text-primary mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Ready to <span className="gradient-text">Ship</span> Your Car?
              </h2>
              <p className="text-text-secondary text-lg max-w-xl mx-auto mb-8">
                Get your free, no-obligation quote in under 60 seconds. Join
                10,000+ customers who trust Haulix for safe, affordable auto
                transport.
              </p>

              <button
                onClick={() => setQuoteOpen(true)}
                className="glow-button text-background font-semibold px-10 py-4 rounded-full inline-flex items-center gap-2 text-lg"
                id="final-cta-button"
              >
                Get Instant Quote
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-text-muted text-xs mt-4">
                No credit card required • Free cancellation
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
