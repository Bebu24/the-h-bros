"use client";

import { useMemo, useState } from "react";
import { preguntas } from "@/data/questions";
import { productos } from "@/data/products";
import { recomendar, type Respuestas } from "@/lib/recommend";
import { generarCodigo } from "@/lib/codigo";
import Ilustracion from "./Ilustracion";
import TestResult from "./TestResult";

export default function LensTest() {
  const [paso, setPaso] = useState(0);
  const [respuestas, setRespuestas] = useState<Respuestas>({});
  const [terminado, setTerminado] = useState(false);

  const pregunta = preguntas[paso];
  const elegidas = respuestas[pregunta?.id] ?? [];

  const resultados = useMemo(
    () => (terminado ? recomendar(preguntas, respuestas, productos, 3) : []),
    [terminado, respuestas],
  );

  const codigo = useMemo(
    () => (terminado ? generarCodigo(preguntas, respuestas) : ""),
    [terminado, respuestas],
  );

  function elegir(opcionId: string) {
    const esUnica = pregunta.tipo === "single";
    const siguientes = esUnica
      ? [opcionId]
      : elegidas.includes(opcionId)
        ? elegidas.filter((id) => id !== opcionId)
        : [...elegidas, opcionId];

    setRespuestas((r) => ({ ...r, [pregunta.id]: siguientes }));

    // Pausa breve para que se vea la opción marcada.
    if (esUnica) setTimeout(avanzar, 260);
  }

  function avanzar() {
    if (paso < preguntas.length - 1) setPaso((p) => p + 1);
    else setTerminado(true);
  }

  function reiniciar() {
    setPaso(0);
    setRespuestas({});
    setTerminado(false);
  }

  if (terminado) {
    return (
      <TestResult
        resultados={resultados}
        codigo={codigo}
        onReiniciar={reiniciar}
      />
    );
  }

  const columnas =
    pregunta.opciones.length === 3
      ? "grid-cols-1 sm:grid-cols-3"
      : "grid-cols-2 lg:grid-cols-4";

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 md:px-8 md:py-20">
      <div className="mb-14 flex items-center gap-4">
        <ol className="flex flex-1 gap-2">
          {preguntas.map((p, i) => (
            <li
              key={p.id}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                i <= paso ? "bg-tinta" : "bg-rule"
              }`}
            />
          ))}
        </ol>
        <span className="display-tight text-lg tabular-nums text-mute">
          {paso + 1}/{preguntas.length}
        </span>
      </div>

      {/* key reinicia la animación en cada pregunta. */}
      <div key={pregunta.id} className="entra">
        <h2 className="display text-4xl md:text-6xl">{pregunta.enunciado}</h2>
        {pregunta.ayuda && (
          <p className="mt-5 max-w-xl text-lg text-mute">{pregunta.ayuda}</p>
        )}

        <ul className={`mt-12 grid gap-4 md:gap-6 ${columnas}`}>
          {pregunta.opciones.map((o, i) => {
            const activa = elegidas.includes(o.id);
            return (
              <li
                key={o.id}
                className="entra-tarjeta"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <button
                  type="button"
                  onClick={() => elegir(o.id)}
                  aria-pressed={activa}
                  className={`group flex size-full flex-col overflow-hidden rounded-2xl border-2 text-left transition-all duration-300 ${
                    activa
                      ? "border-tinta bg-tinta text-papel"
                      : "border-rule hover:-translate-y-1 hover:border-tinta"
                  }`}
                >
                  <div
                    className={`flex aspect-[4/3] items-center justify-center overflow-hidden transition-colors ${
                      o.grafico === "estilo" ? "" : "p-6"
                    } ${activa ? "bg-tinta" : "bg-slot"}`}
                  >
                    <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                      <Ilustracion opcion={o} />
                    </div>
                  </div>

                  <span className="display-tight block p-5 text-lg md:text-xl">
                    {o.etiqueta}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-14 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setPaso((p) => Math.max(0, p - 1))}
          disabled={paso === 0}
          className="text-lg text-mute enabled:hover:text-tinta disabled:opacity-30"
        >
          Atrás
        </button>

        {pregunta.tipo === "multi" && (
          <button
            type="button"
            onClick={avanzar}
            disabled={elegidas.length === 0}
            className="display-tight rounded-xl border-2 border-tinta px-10 py-4 text-lg disabled:opacity-30"
          >
            Continuar
          </button>
        )}
      </div>
    </div>
  );
}
