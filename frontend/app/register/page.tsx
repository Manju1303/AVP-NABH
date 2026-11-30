"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, UserPlus } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/components/providers/app-provider";
import { AuthUser } from "@/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";

export default function RegisterPage() {
  const router = useRouter();
  const { setSession } = useApp();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState<"PATIENT" | "DOCTOR">("PATIENT");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ access_token: string; user: AuthUser }>("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          password,
          account_type: accountType,
        }),
      });
      setSession(res.user, res.access_token);
      router.push(accountType === "DOCTOR" ? "/portal/doctor" : "/portal/patient");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-surface py-16">
      <div className="container-corporate max-w-md">
        <Card className="p-8">
          <h1 className="font-heading text-2xl font-extrabold text-navy-700">
            Create AVP DigiCare Account
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Register as a Patient seeking a Second Opinion or a Specialist Doctor applying for
            credential verification.
          </p>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">Account Type</label>
              <Select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value as "PATIENT" | "DOCTOR")}
              >
                <option value="PATIENT">Patient (Second Opinion Portal)</option>
                <option value="DOCTOR">Specialist Doctor (Requires Credential Verification)</option>
              </Select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">Full Name *</label>
              <Input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">Email *</label>
              <Input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">Phone</label>
              <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile number" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">Password (min 8 chars) *</label>
              <Input required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" disabled={loading} className="w-full" size="lg">
              <UserPlus className="h-4 w-4" />
              {loading ? "Creating Account..." : "Register"}
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-ink-muted">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-teal-600 hover:underline">
              Sign In
            </Link>
          </p>
        </Card>
      </div>
    </section>
  );
}
