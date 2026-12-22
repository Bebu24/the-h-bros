"use client";

import { evento } from "@/lib/analytics";
import { linkWhatsApp } from "@/lib/whatsapp";

/** La venta cierra por WhatsApp; el mensaje ya lleva el modelo. */
export default function BotonComprar({
  nombre,
  slug,
  disponible,
}: {
  nombre: string;
  slug: string;
  disponible: boolean;
}) {
  if (!disponible) {
    return (
      <div className="mt-8">
        <button
          type="button"
          disabled
          className="w-full cursor-not-allowed rounded-xl border border-rule px-8 py-6 text-xl text-mute"
        >
          Agotado
        </button>
      </div>
    );
  }

  const href = linkWhatsApp(
    `Hola, me interesa el ${nombre} que vi en el sitio.`,
    `ficha de ${slug}`,
  );

  return (
    <div className="mt-8">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => evento("whatsapp_clic", { origen: "ficha", slug })}
        className="display-tight block w-full rounded-xl bg-tinta px-8 py-6 text-center text-xl text-papel hover:opacity-85"
      >
        Lo quiero comprar
      </a>
      <p className="mt-3 text-sm text-mute">
        Te contestamos por WhatsApp y te cotizamos.
      </p>
    </div>
  );
}
