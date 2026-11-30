import type { Metadata } from "next";
import { HomepageClient } from "@/components/home/homepage-client";

export const metadata: Metadata = {
  title: "AVP DigiCare Consulting Services | Hospital Quality, NABH & HealthTech",
  description:
    "Professional healthcare consulting, NABH accreditation guidance, hospital management, insurance empanelment, hospital IT software, and specialist second opinions.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomepageClient />;
}
