"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { buildWhatsAppUrl } from "@/lib/utils";

export function WhatsAppFab() {
  const { settings } = useApp();
  const href = buildWhatsAppUrl(
    settings.whatsapp_number,
    "Hello AVP DigiCare, I would like to request information regarding hospital consulting / IT solutions."
  );

  if (!href) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AVP DigiCare on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#0E7266]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Desk</span>
    </a>
  );
}
