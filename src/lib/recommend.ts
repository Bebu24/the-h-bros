import type {
  Categoria,
  OpcionRespuesta,
  Pregunta,
  Producto,
  Recomendacion,
} from "./types";

export type Respuestas = Record<string, string[]>; // preguntaId -> opcionIds

function opcionesElegidas(
  preguntas: Pregunta[],
  respuestas: Respuestas,
): OpcionRespuesta[] {
  const out: OpcionRespuesta[] = [];
  for (const p of preguntas) {
    // Las preguntas soloCodigo no cuentan para el resultado.
    if (p.soloCodigo) continue;
    const elegidas = respuestas[p.id] ?? [];
    for (const o of p.opciones) {
      if (elegidas.includes(o.id)) out.push(o);
    }
  }
  return out;
}

/**
 * Suma los pesos de los tags que coinciden.
 * En empate gana el producto con más tags distintos.
 */
export function recomendar(
  preguntas: Pregunta[],
  respuestas: Respuestas,
  productos: Producto[],
  limite = 3,
): Recomendacion[] {
  const elegidas = opcionesElegidas(preguntas, respuestas);
  if (elegidas.length === 0) return [];

  const pesos = new Map<string, number>();
  for (const o of elegidas) {
    for (const { tag, peso } of o.tags) {
      pesos.set(tag, (pesos.get(tag) ?? 0) + peso);
    }
  }

  // El producto debe tener al menos una categoría de cada lista.
  const limites = elegidas
    .map((o) => o.limitaCategorias)
    .filter((c): c is Categoria[] => Array.isArray(c) && c.length > 0);

  const candidatos = limites.length
    ? productos.filter((p) =>
        limites.every((lista) => p.categorias.some((c) => lista.includes(c))),
      )
    : productos;

  return candidatos
    .filter((p) => p.disponible)
    .map<Recomendacion>((producto) => {
      const motivos: string[] = [];
      let puntaje = 0;
      for (const tag of producto.tags) {
        const peso = pesos.get(tag);
        if (peso) {
          puntaje += peso;
          motivos.push(tag);
        }
      }
      return { producto, puntaje, motivos };
    })
    .filter((r) => r.puntaje > 0)
    .sort((a, b) => b.puntaje - a.puntaje || b.motivos.length - a.motivos.length)
    .slice(0, limite);
}
