"use client";

import { evento } from "@/lib/analytics";
import { linkWhatsApp } from "@/lib/whatsapp";
import { WhatsApp } from "./icons/Social";

export default function FloatingWhatsApp() {
  const href = linkWhatsApp("Hola, vengo del sitio y quiero información.", "botón flotante");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => evento("whatsapp_clic", { origen: "flotante" })}
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex size-16 items-center justify-center rounded-full border-2 border-papel bg-tinta text-papel shadow-lg hover:opacity-85 md:size-20"
    >
      <WhatsApp className="size-8 md:size-9" />
    </a>
  );
}
