"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  Car,
  Calendar,
  Shield,
  User,
  Phone,
  Mail,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  Zap,
  TrendingUp,
} from "lucide-react";
import { calculateQuote, QuoteResult } from "@/lib/quoteCalculator";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPickup?: string;
  initialDelivery?: string;
}

const vehicleTypes = [
  { value: "sedan", label: "Sedan / Coupe" },
  { value: "suv", label: "SUV / Crossover" },
  { value: "truck", label: "Truck / Pickup" },
  { value: "luxury", label: "Luxury Vehicle" },
  { value: "van", label: "Van / Minivan" },
  { value: "motorcycle", label: "Motorcycle" },
  { value: "classic", label: "Classic / Antique" },
  { value: "exotic", label: "Exotic / Supercar" },
  { value: "electric", label: "Electric Vehicle" },
];

const transportTypes = [
  { value: "open", label: "Open Transport", desc: "Most popular & affordable" },
  { value: "enclosed", label: "Enclosed Transport", desc: "Maximum protection" },
];

const vehicleConditions = [
  { value: "running", label: "Running / Operable" },
  { value: "inoperable", label: "Non-Running / Inoperable" },
];

export default function QuoteModal({
  isOpen,
  onClose,
  initialPickup = "",
  initialDelivery = "",
}: QuoteModalProps) {
  const [step, setStep] = useState(1);

  // Step 1 fields
  const [pickup, setPickup] = useState(initialPickup);
  const [delivery, setDelivery] = useState(initialDelivery);
  const [vehicleType, setVehicleType] = useState("");
  const [transportType, setTransportType] = useState("open");
  const [pickupDate, setPickupDate] = useState("");
  const [vehicleCondition, setVehicleCondition] = useState("running");

  // Step 2 fields
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  // Step 3
  const [quoteResult, setQuoteResult] = useState<QuoteResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState("");

  // Animated counter
  const [displayLow, setDisplayLow] = useState(0);
  const [displayHigh, setDisplayHigh] = useState(0);
  const animationRef = useRef<ReturnType<typeof setInterval>>(null);

  useEffect(() => {
    if (initialPickup) setPickup(initialPickup);
    if (initialDelivery) setDelivery(initialDelivery);
  }, [initialPickup, initialDelivery]);

  useEffect(() => {
    if (!isOpen) {
      // Reset on close
      setTimeout(() => {
        setStep(1);
        setError("");
        setQuoteResult(null);
        setDisplayLow(0);
        setDisplayHigh(0);
      }, 300);
    }
  }, [isOpen]);

  // Animate price counter
  useEffect(() => {
    if (quoteResult && step === 3) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const interval = duration / steps;
      let current = 0;

      if (animationRef.current) clearInterval(animationRef.current);

      animationRef.current = setInterval(() => {
        current++;
        const progress = current / steps;
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

        setDisplayLow(Math.round(quoteResult.lowEstimate * eased));
        setDisplayHigh(Math.round(quoteResult.highEstimate * eased));

        if (current >= steps) {
          if (animationRef.current) clearInterval(animationRef.current);
          setDisplayLow(quoteResult.lowEstimate);
          setDisplayHigh(quoteResult.highEstimate);
        }
      }, interval);

      return () => {
        if (animationRef.current) clearInterval(animationRef.current);
      };
    }
  }, [quoteResult, step]);

  const handleStep1Submit = () => {
    if (!pickup || !delivery || !vehicleType || !pickupDate) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");
    setStep(2);
  };

  const handleStep2Submit = () => {
    if (!fullName || !phone || !email) {
      setError("Please provide your contact information.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setIsCalculating(true);

    // Simulate processing delay for premium feel
    setTimeout(() => {
      const result = calculateQuote({
        pickupLocation: pickup,
        deliveryLocation: delivery,
        vehicleType,
        transportType,
        vehicleCondition,
      });

      if (result) {
        setQuoteResult(result);
        // Log lead (would go to a backend in production)
        console.log("Lead captured:", {
          fullName,
          phone,
          email,
          notes,
          pickup,
          delivery,
          vehicleType,
          transportType,
          pickupDate,
          vehicleCondition,
          quote: result,
        });
        setStep(3);
      } else {
        setError(
          "We couldn't find one or both locations. Please try using a major city name or ZIP code."
        );
      }
      setIsCalculating(false);
    }, 1500);
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0 },
  };

  const inputClass =
    "w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-text-primary text-sm placeholder-text-muted focus:border-primary/50 focus:bg-[rgba(255,255,255,0.05)] transition-all";

  const selectClass =
    "w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-text-primary text-sm transition-all appearance-none cursor-pointer focus:border-primary/50";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[rgba(0,0,0,0.8)] backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto glass-card p-0"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-6 pb-4 bg-[rgba(10,14,26,0.9)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]">
              <div>
                <h2
                  className="text-xl font-bold text-text-primary"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {step === 1
                    ? "Get Your Instant Quote"
                    : step === 2
                    ? "Your Contact Details"
                    : "Your Quote Estimate"}
                </h2>
                <p className="text-text-muted text-xs mt-1">
                  {step === 1
                    ? "Tell us about your shipment"
                    : step === 2
                    ? "We'll only use this to contact you"
                    : "Based on current market rates"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.05)] transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-text-muted" />
              </button>
            </div>

            {/* Progress bar */}
            <div className="px-6 pt-4">
              <div className="flex gap-2">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                      s <= step
                        ? "bg-gradient-to-r from-primary to-accent"
                        : "bg-[rgba(255,255,255,0.06)]"
                    }`}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-text-muted">Shipment</span>
                <span className="text-[10px] text-text-muted">Contact</span>
                <span className="text-[10px] text-text-muted">Quote</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {/* STEP 1: Shipment Details */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="flex items-center gap-2 text-xs text-text-secondary mb-2">
                          <MapPin className="w-3.5 h-3.5 text-primary" />
                          Pickup Location *
                        </label>
                        <input
                          type="text"
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                          placeholder="City, State or ZIP"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="flex items-center gap-2 text-xs text-text-secondary mb-2">
                          <MapPin className="w-3.5 h-3.5 text-primary" />
                          Delivery Location *
                        </label>
                        <input
                          type="text"
                          value={delivery}
                          onChange={(e) => setDelivery(e.target.value)}
                          placeholder="City, State or ZIP"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-xs text-text-secondary mb-2">
                        <Car className="w-3.5 h-3.5 text-primary" />
                        Vehicle Type *
                      </label>
                      <select
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        className={selectClass}
                      >
                        <option value="">Select vehicle type</option>
                        {vehicleTypes.map((v) => (
                          <option key={v.value} value={v.value}>
                            {v.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-xs text-text-secondary mb-3">
                        <Shield className="w-3.5 h-3.5 text-primary" />
                        Transport Type *
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {transportTypes.map((t) => (
                          <button
                            key={t.value}
                            onClick={() => setTransportType(t.value)}
                            className={`p-3 rounded-xl border text-left transition-all ${
                              transportType === t.value
                                ? "border-primary/50 bg-primary/5"
                                : "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,255,0.04)]"
                            }`}
                          >
                            <span className="text-sm font-medium text-text-primary block">
                              {t.label}
                            </span>
                            <span className="text-[10px] text-text-muted">
                              {t.desc}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="flex items-center gap-2 text-xs text-text-secondary mb-2">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          Preferred Pickup Date *
                        </label>
                        <input
                          type="date"
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="flex items-center gap-2 text-xs text-text-secondary mb-2">
                          <Zap className="w-3.5 h-3.5 text-primary" />
                          Vehicle Condition *
                        </label>
                        <select
                          value={vehicleCondition}
                          onChange={(e) => setVehicleCondition(e.target.value)}
                          className={selectClass}
                        >
                          {vehicleConditions.map((c) => (
                            <option key={c.value} value={c.value}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {error && (
                      <p className="text-red-400 text-xs mt-2">{error}</p>
                    )}

                    <button
                      onClick={handleStep1Submit}
                      className="w-full glow-button text-background font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 mt-2"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}

                {/* STEP 2: Contact Details */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="glass-card p-4 !rounded-xl">
                      <div className="flex items-center gap-2 text-xs text-text-secondary">
                        <TrendingUp className="w-3.5 h-3.5 text-primary" />
                        <span>
                          {pickup} → {delivery} • {vehicleType} •{" "}
                          {transportType}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-xs text-text-secondary mb-2">
                        <User className="w-3.5 h-3.5 text-primary" />
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-xs text-text-secondary mb-2">
                        <Phone className="w-3.5 h-3.5 text-primary" />
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 123-4567"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-xs text-text-secondary mb-2">
                        <Mail className="w-3.5 h-3.5 text-primary" />
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-xs text-text-secondary mb-2">
                        <MessageSquare className="w-3.5 h-3.5 text-primary" />
                        Notes (Optional)
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Any special requirements..."
                        rows={3}
                        className={inputClass + " resize-none"}
                      />
                    </div>

                    {error && (
                      <p className="text-red-400 text-xs mt-2">{error}</p>
                    )}

                    <div className="flex gap-3 mt-2">
                      <button
                        onClick={() => {
                          setError("");
                          setStep(1);
                        }}
                        className="flex-1 py-3.5 rounded-xl border border-[rgba(255,255,255,0.1)] text-text-secondary font-medium hover:bg-[rgba(255,255,255,0.03)] transition-all flex items-center justify-center gap-2"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>
                      <button
                        onClick={handleStep2Submit}
                        disabled={isCalculating}
                        className="flex-1 glow-button text-background font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-60"
                      >
                        {isCalculating ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Calculating...
                          </>
                        ) : (
                          <>
                            Get Quote
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: Quote Result */}
                {step === 3 && quoteResult && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-5"
                  >
                    {/* Price display */}
                    <div className="text-center py-6">
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <p className="text-text-muted text-xs uppercase tracking-widest mb-2">
                          Estimated Price Range
                        </p>
                        <div className="flex items-center justify-center gap-3">
                          <span
                            className="text-4xl sm:text-5xl font-bold gradient-text"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            ${displayLow.toLocaleString()}
                          </span>
                          <span className="text-text-muted text-xl">–</span>
                          <span
                            className="text-4xl sm:text-5xl font-bold gradient-text"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            ${displayHigh.toLocaleString()}
                          </span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-2 gap-3">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-card !rounded-xl p-4 text-center"
                      >
                        <p className="text-text-muted text-[10px] uppercase tracking-wider">
                          Distance
                        </p>
                        <p className="text-lg font-bold text-text-primary mt-1">
                          {quoteResult.estimatedMiles.toLocaleString()} mi
                        </p>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card !rounded-xl p-4 text-center"
                      >
                        <p className="text-text-muted text-[10px] uppercase tracking-wider">
                          Delivery
                        </p>
                        <p className="text-lg font-bold text-text-primary mt-1">
                          {quoteResult.estimatedDays}
                        </p>
                      </motion.div>
                    </div>

                    {/* Route summary */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="glass-card !rounded-xl p-4 space-y-2"
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-2 h-2 rounded-full bg-green-400" />
                        <span className="text-text-secondary">From:</span>
                        <span className="text-text-primary font-medium">
                          {quoteResult.pickupLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-text-secondary">To:</span>
                        <span className="text-text-primary font-medium">
                          {quoteResult.deliveryLabel}
                        </span>
                      </div>
                    </motion.div>

                    {/* Success message */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="flex items-start gap-3 p-4 rounded-xl bg-green-500/5 border border-green-500/10"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-green-300 text-sm font-medium">
                          Quote sent to {email}
                        </p>
                        <p className="text-text-muted text-xs mt-1">
                          A Haulix specialist will contact you within 30 minutes to
                          finalize your booking.
                        </p>
                      </div>
                    </motion.div>

                    <button
                      onClick={onClose}
                      className="w-full glow-button text-background font-semibold py-3.5 rounded-xl"
                    >
                      Done
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
