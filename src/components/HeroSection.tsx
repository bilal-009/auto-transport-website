"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import QuoteModal from "./QuoteModal";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnded, setVideoEnded] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [pickup, setPickup] = useState("");
  const [delivery, setDelivery] = useState("");

  const handleVideoEnd = () => {
    setVideoEnded(true);
    // Keep at final frame — video pauses automatically since no loop
  };

  const openQuote = () => {
    setQuoteOpen(true);
  };

  return (
    <>
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnd}
            className={`w-full h-full object-cover transition-opacity duration-1000 ${
              videoEnded ? "opacity-60" : "opacity-40"
            }`}
          >
            <source src="/videos/hero-video.mp4" type="video/mp4" />
          </video>
          {/* Gradient overlay */}
          <div className="video-overlay absolute inset-0" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs text-primary font-medium tracking-wide">
                NATIONWIDE AUTO TRANSPORT
              </span>
            </motion.div>

            {/* Heading */}
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-text-primary leading-[1.05] mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="gradient-text">Precision</span> Shipping.
              <br />
              <span className="gradient-text">Nationwide</span> Reach.
            </h1>

            <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
              Ship your vehicle anywhere in the United States with confidence.
              Premium auto transport service trusted by over 10,000 customers.
            </p>
          </motion.div>

          {/* Inline Quote Form */}
          <motion.div
            id="quote"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <div className="glass-card p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                  <input
                    type="text"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    placeholder="Pickup City, State or ZIP"
                    className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-xl pl-11 pr-4 py-3.5 text-text-primary text-sm placeholder-text-muted"
                    id="hero-pickup-input"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                  <input
                    type="text"
                    value={delivery}
                    onChange={(e) => setDelivery(e.target.value)}
                    placeholder="Delivery City, State or ZIP"
                    className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-xl pl-11 pr-4 py-3.5 text-text-primary text-sm placeholder-text-muted"
                    id="hero-delivery-input"
                  />
                </div>
              </div>
              <button
                onClick={openQuote}
                className="w-full glow-button text-background font-semibold py-4 rounded-xl flex items-center justify-center gap-2 text-base"
                id="hero-quote-button"
              >
                Get Instant Quote
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-text-muted text-xs text-center mt-3">
                Free estimate • No obligation • Takes 60 seconds
              </p>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-16 flex flex-col items-center gap-2"
          >
            <span className="text-text-muted text-xs tracking-widest uppercase">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-5 h-8 rounded-full border border-[rgba(255,255,255,0.15)] flex items-start justify-center p-1"
            >
              <div className="w-1 h-2 rounded-full bg-primary" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        initialPickup={pickup}
        initialDelivery={delivery}
      />
    </>
  );
}
