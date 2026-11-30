"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, LogIn } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/components/providers/app-provider";
import { AuthUser } from "@/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const { setSession } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ access_token: string; user: AuthUser }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password }),
      });
      setSession(res.user, res.access_token);
      if (["SUPER_ADMIN", "BUSINESS_ADMIN", "CONTENT_EDITOR"].includes(res.user.role)) {
        router.push("/admin");
      } else if (res.user.role === "DOCTOR") {
        router.push("/portal/doctor");
      } else {
        router.push("/portal/patient");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid login credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-surface py-16">
      <div className="container-corporate max-w-md">
        <Card className="p-8">
          <h1 className="font-heading text-2xl font-extrabold text-navy-700">
            AVP DigiCare Portal Sign In
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Access Patient Second Opinion, Doctor Verification, or Admin Dashboard.
          </p>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">Email</label>
              <Input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">Password</label>
              <Input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <Button type="submit" disabled={loading} className="w-full" size="lg">
              <LogIn className="h-4 w-4" />
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-ink-muted">
            Need a patient or specialist account?{" "}
            <Link href="/register" className="font-semibold text-teal-600 hover:underline">
              Create an Account
            </Link>
          </p>
        </Card>
      </div>
    </section>
  );
}
