import type { Metadata } from "next";
import ForBusinessesPage from "./ForBusinessesPage";

export const metadata: Metadata = {
  title: "Auto Transport for Businesses | Fleet & Dealership Shipping",
  description:
    "Haulix provides reliable auto transport solutions for dealerships, fleet managers, and businesses. Volume discounts, dedicated account managers, and nationwide coverage.",
  keywords: [
    "dealership auto transport",
    "fleet vehicle shipping",
    "business car shipping",
    "bulk auto transport",
    "wholesale vehicle shipping",
    "dealer car transport",
  ],
};

export default function Page() {
  return <ForBusinessesPage />;
}
