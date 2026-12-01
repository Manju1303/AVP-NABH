import type { Metadata } from "next";
import { HomepageClient } from "@/components/home/homepage-client";

export const metadata: Metadata = {
  title: "AVP DigiCare Consulting Services | Healthcare Consulting, Empanelment & Technology",
  description:
    "AVP DigiCare Consulting Services provides hospital accreditation, TPA & insurance empanelment, hospital management, integrated support, healthcare IT solutions, and specialist second opinions.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomepageClient />;
}
