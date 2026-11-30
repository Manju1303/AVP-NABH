import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind CSS class names safely. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Build a WhatsApp click-to-chat URL if a valid business number is configured. */
export function buildWhatsAppUrl(phoneDigits: string | null | undefined, message: string): string | null {
  const clean = (phoneDigits || "").replace(/\D/g, "");
  if (clean.length < 10) return null;
  const normalized = clean.length === 10 ? `91${clean}` : clean;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
