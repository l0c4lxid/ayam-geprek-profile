import { MessageCircle } from "lucide-react";

import { createWhatsAppLink } from "@/lib/constants";

export function WhatsAppFloating() {
  return (
    <a
      href={createWhatsAppLink("Halo, saya mau chat untuk pesan Ayam Geprek.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
