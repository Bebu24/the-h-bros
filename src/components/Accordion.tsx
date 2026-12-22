"use client";

import { useState } from "react";

export interface ItemAyuda {
  pregunta: string;
  respuesta: string;
}

export default function Accordion({ items }: { items: ItemAyuda[] }) {
  const [abierto, setAbierto] = useState<number | null>(null);

  if (items.length === 0) {
    return (
      <p className="border-t border-rule py-8 text-mute">
        Sin contenido todavía. Cargar las preguntas en src/data/help.ts.
      </p>
    );
  }

  return (
    <ul className="border-t border-rule">
      {items.map((item, i) => {
        const activo = abierto === i;
        return (
          <li key={item.pregunta} className="border-b border-rule">
            <button
              type="button"
              onClick={() => setAbierto(activo ? null : i)}
              aria-expanded={activo}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="display-tight text-xl md:text-2xl">
                {item.pregunta}
              </span>
              <span className="shrink-0 text-2xl leading-none">
                {activo ? "–" : "+"}
              </span>
            </button>
            {activo && (
              <p className="max-w-prose pb-6 text-mute">{item.respuesta}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
