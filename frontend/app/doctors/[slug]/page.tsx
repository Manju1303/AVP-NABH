import { DoctorProfileClient } from "@/components/doctors/doctor-profile-client";

export async function generateStaticParams() {
  return [{ slug: "directory" }];
}

export default function DoctorProfilePage() {
  return <DoctorProfileClient />;
}
