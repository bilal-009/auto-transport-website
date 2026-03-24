import type { Metadata } from "next";
import ForIndividualsPage from "./ForIndividualsPage";

export const metadata: Metadata = {
  title: "Car Shipping for Individuals | Personal Vehicle Transport",
  description:
    "Ship your car anywhere in the US with Haulix. Whether you're relocating, bought a car online, or sending a vehicle to family — we make personal auto transport easy, safe, and affordable.",
  keywords: [
    "personal car shipping",
    "car shipping for individuals",
    "ship my car",
    "relocating car shipping",
    "online car purchase shipping",
    "car shipping near me",
  ],
};

export default function Page() {
  return <ForIndividualsPage />;
}
