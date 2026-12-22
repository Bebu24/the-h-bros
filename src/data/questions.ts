import type { Pregunta } from "@/lib/types";

/** soloCodigo: la respuesta va en el código de WhatsApp pero no afecta la recomendación. */
export const preguntas: Pregunta[] = [
  {
    id: "rostro",
    enunciado: "¿Cómo es la forma de tu cara?",
    ayuda: "Si dudas entre dos, elige la que más se le parezca de frente.",
    tipo: "single",
    opciones: [
      {
        id: "redondo",
        grafico: "rostro",
        etiqueta: "Redonda",
        codigo: "RED",
        tags: [{ tag: "favorece-redondo", peso: 3 }],
      },
      {
        id: "cuadrado",
        grafico: "rostro",
        etiqueta: "Cuadrada, de mandíbula marcada",
        codigo: "CUA",
        tags: [{ tag: "favorece-cuadrado", peso: 3 }],
      },
      {
        id: "alargado",
        grafico: "rostro",
        etiqueta: "Alargada",
        codigo: "ALA",
        tags: [{ tag: "favorece-alargado", peso: 3 }],
      },
      {
        id: "ovalado",
        grafico: "rostro",
        etiqueta: "Ovalada",
        codigo: "OVA",
        tags: [{ tag: "favorece-ovalado", peso: 2 }],
      },
    ],
  },
  {
    id: "estilo",
    enunciado: "¿Qué quieres que digan de ti cuando te los vean?",
    tipo: "single",
    opciones: [
      {
        id: "clasico",
        grafico: "estilo",
        etiqueta: "Que se ven bien y ya",
        codigo: "CLA",
        tags: [{ tag: "estilo-clasico", peso: 3 }],
      },
      {
        id: "minimalista",
        grafico: "estilo",
        etiqueta: "Que casi ni se notan",
        codigo: "MIN",
        tags: [{ tag: "estilo-minimalista", peso: 3 }],
      },
      {
        id: "retro",
        grafico: "estilo",
        etiqueta: "Que tienen algo de otra época",
        codigo: "RET",
        tags: [{ tag: "estilo-retro", peso: 3 }],
      },
      {
        id: "llamativo",
        grafico: "estilo",
        etiqueta: "Que se notan a propósito",
        codigo: "LLA",
        tags: [{ tag: "estilo-llamativo", peso: 3 }],
      },
    ],
  },
  {
    id: "presupuesto",
    enunciado: "¿En qué rango te quieres mover?",
    ayuda: "Cotizamos caso por caso. Esto sólo nos orienta.",
    tipo: "single",
    soloCodigo: true,
    opciones: [
      { id: "p1", grafico: "nivel-1", etiqueta: "Lo más accesible posible", codigo: "P1", tags: [] },
      { id: "p2", grafico: "nivel-2", etiqueta: "Un punto intermedio", codigo: "P2", tags: [] },
      { id: "p3", grafico: "nivel-3", etiqueta: "Lo que sea, quiero los que me gusten", codigo: "P3", tags: [] },
    ],
  },
];
