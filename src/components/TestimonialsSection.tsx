"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "New York → Los Angeles",
    rating: 5,
    text: "Haulix shipped my BMW from NYC to LA in just 5 days. The enclosed transport was worth every penny — my car arrived in perfect condition. Incredible service.",
    vehicle: "BMW M4 Competition",
  },
  {
    name: "Marcus Johnson",
    location: "Miami → Chicago",
    rating: 5,
    text: "I was nervous about shipping my classic Mustang, but Haulix handled everything flawlessly. Communication was constant and the price was exactly as quoted.",
    vehicle: "1967 Ford Mustang",
  },
  {
    name: "Emily Rodriguez",
    location: "Dallas → Seattle",
    rating: 5,
    text: "Relocating across the country was stressful, but at least shipping my car wasn't. Haulix made it effortless. Door-to-door service was a lifesaver.",
    vehicle: "Tesla Model 3",
  },
  {
    name: "David Chen",
    location: "Phoenix → Boston",
    rating: 5,
    text: "As a dealership owner, we ship dozens of cars monthly. Haulix has been our go-to for the past year. Reliable, affordable, and always on time.",
    vehicle: "Fleet Transport",
  },
  {
    name: "Jennifer Park",
    location: "San Francisco → Austin",
    rating: 5,
    text: "Got my quote in seconds, booked online, and my car was picked up the next day. The whole experience felt premium. Highly recommend Haulix.",
    vehicle: "Mercedes C300",
  },
  {
    name: "Robert Williams",
    location: "Denver → Atlanta",
    rating: 5,
    text: "I bought a car online and needed it shipped from Denver. Haulix gave me the best price and delivered right to my driveway. Amazing experience!",
    vehicle: "Audi Q5",
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
            Customer Stories
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold text-text-primary mt-3 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What Our <span className="gradient-text">Customers</span> Say
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what thousands of satisfied
            customers have to say about their Haulix experience.
          </p>
        </motion.div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card p-6 group flex flex-col"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-primary/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-text-secondary text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="border-t border-[rgba(255,255,255,0.06)] pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">
                      {t.name[0]}
                    </span>
                  </div>
                  <div>
                    <p className="text-text-primary text-sm font-medium">
                      {t.name}
                    </p>
                    <p className="text-text-muted text-xs">{t.location}</p>
                  </div>
                </div>
                <p className="text-primary/60 text-[10px] mt-2 uppercase tracking-wider">
                  {t.vehicle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
