"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import QuoteModal from "@/components/QuoteModal";

interface SEOLandingPageProps {
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  features: { title: string; desc: string }[];
  faqItems: { q: string; a: string }[];
  seoContent: string;
}

export default function SEOLandingPage({
  badge,
  title,
  highlight,
  subtitle,
  features,
  faqItems,
  seoContent,
}: SEOLandingPageProps) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
              {badge}
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mt-3 mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {title}{" "}
              <span className="gradient-text">{highlight}</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-8">
              {subtitle}
            </p>
            <button
              onClick={() => setQuoteOpen(true)}
              className="glow-button text-background font-semibold px-8 py-4 rounded-full inline-flex items-center gap-2"
            >
              Get Your Free Quote
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 group"
              >
                <div className="w-3 h-3 rounded-full bg-primary mb-6" />
                <h2
                  className="text-lg font-bold text-text-primary mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {f.title}
                </h2>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto mb-20"
          >
            <h2
              className="text-3xl font-bold text-text-primary text-center mb-8"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Common Questions
            </h2>
            <div className="glass-card p-6">
              {faqItems.map((faq, i) => (
                <div key={i} className="border-b border-[rgba(255,255,255,0.06)] last:border-0">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between py-5 text-left group"
                  >
                    <span className="text-text-primary text-sm font-medium pr-4 group-hover:text-primary transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-text-muted flex-shrink-0 transition-transform duration-300 ${
                        openFaq === i ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  {openFaq === i && (
                    <p className="text-text-secondary text-sm leading-relaxed pb-5 pr-8">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* SEO Content */}
          <div className="max-w-3xl mx-auto">
            <div className="glass-card p-8">
              <p className="text-text-muted text-sm leading-relaxed">
                {seoContent}
              </p>
            </div>
          </div>
        </div>
      </div>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
