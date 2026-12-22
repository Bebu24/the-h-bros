import type { Pregunta } from "./types";
import type { Respuestas } from "./recommend";

/** Resume el test para la cotización. Ejemplo: HB-CUA-RET-P2 */
export function generarCodigo(preguntas: Pregunta[], respuestas: Respuestas) {
  const partes: string[] = [];
  for (const p of preguntas) {
    const elegidas = respuestas[p.id] ?? [];
    for (const o of p.opciones) {
      if (elegidas.includes(o.id) && o.codigo) partes.push(o.codigo);
    }
  }
  return partes.length ? `HB-${partes.join("-")}` : "HB-000";
}
