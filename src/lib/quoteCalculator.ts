import { lookupLocation, calculateDistance } from "./cityDatabase";

export interface QuoteInput {
  pickupLocation: string;
  deliveryLocation: string;
  vehicleType: string; // sedan, suv, truck, luxury, motorcycle, van
  transportType: string; // open, enclosed
  vehicleCondition: string; // running, inoperable
  isExpedited?: boolean;
}

export interface QuoteResult {
  lowEstimate: number;
  highEstimate: number;
  estimatedMiles: number;
  estimatedDays: string;
  pickupLabel: string;
  deliveryLabel: string;
}

/**
 * Calculate a realistic auto transport quote
 */
export function calculateQuote(input: QuoteInput): QuoteResult | null {
  const pickup = lookupLocation(input.pickupLocation);
  const delivery = lookupLocation(input.deliveryLocation);

  if (!pickup || !delivery) {
    return null;
  }

  // Calculate straight-line distance
  const straightLineDistance = calculateDistance(
    pickup.lat, pickup.lng,
    delivery.lat, delivery.lng
  );

  // Apply road distance multiplier (roads aren't straight)
  const roadMultiplier = 1.3;
  const estimatedMiles = Math.round(straightLineDistance * roadMultiplier);

  // Minimum distance
  const miles = Math.max(estimatedMiles, 100);

  // Base rate per mile (tiered)
  let baseLow: number;
  let baseHigh: number;

  if (miles < 500) {
    baseLow = 0.90;
    baseHigh = 1.50;
  } else if (miles < 1000) {
    baseLow = 0.70;
    baseHigh = 1.20;
  } else if (miles < 1500) {
    baseLow = 0.55;
    baseHigh = 0.95;
  } else {
    baseLow = 0.45;
    baseHigh = 0.85;
  }

  let lowEstimate = miles * baseLow;
  let highEstimate = miles * baseHigh;

  // Vehicle type modifiers
  const vehicleModifiers: Record<string, number> = {
    sedan: 1.0,
    coupe: 1.0,
    motorcycle: 0.7,
    suv: 1.15,
    truck: 1.15,
    pickup: 1.15,
    van: 1.15,
    minivan: 1.10,
    luxury: 1.25,
    exotic: 1.40,
    classic: 1.20,
    electric: 1.10,
  };

  const vehicleMod = vehicleModifiers[input.vehicleType.toLowerCase()] || 1.0;
  lowEstimate *= vehicleMod;
  highEstimate *= vehicleMod;

  // Transport type modifier
  if (input.transportType.toLowerCase() === "enclosed") {
    lowEstimate *= 1.35;
    highEstimate *= 1.50;
  }

  // Vehicle condition modifier
  if (input.vehicleCondition.toLowerCase() === "inoperable") {
    lowEstimate += 150;
    highEstimate += 200;
  }

  // Expedited modifier
  if (input.isExpedited) {
    lowEstimate *= 1.20;
    highEstimate *= 1.25;
  }

  // Minimum price floor
  lowEstimate = Math.max(lowEstimate, 350);
  highEstimate = Math.max(highEstimate, 450);

  // Round to nearest $25
  lowEstimate = Math.round(lowEstimate / 25) * 25;
  highEstimate = Math.round(highEstimate / 25) * 25;

  // Ensure high > low
  if (highEstimate <= lowEstimate) {
    highEstimate = lowEstimate + 150;
  }

  // Estimated delivery time
  let estimatedDays: string;
  if (miles < 500) {
    estimatedDays = "2–4 days";
  } else if (miles < 1000) {
    estimatedDays = "3–5 days";
  } else if (miles < 1500) {
    estimatedDays = "4–7 days";
  } else if (miles < 2500) {
    estimatedDays = "5–9 days";
  } else {
    estimatedDays = "7–12 days";
  }

  if (input.isExpedited) {
    estimatedDays = "1–3 days";
  }

  return {
    lowEstimate,
    highEstimate,
    estimatedMiles: miles,
    estimatedDays,
    pickupLabel: pickup.label,
    deliveryLabel: delivery.label,
  };
}
