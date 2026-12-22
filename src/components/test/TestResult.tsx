"use client";

import Link from "next/link";
import ProductCard from "../ProductCard";
import { evento } from "@/lib/analytics";
import { linkWhatsApp } from "@/lib/whatsapp";
import type { Recomendacion } from "@/lib/types";

export default function TestResult({
  resultados,
  codigo,
  onReiniciar,
}: {
  resultados: Recomendacion[];
  codigo: string;
  onReiniciar: () => void;
}) {
  const modelos = resultados.map((r) => r.producto.nombre).join(", ");
  const href = linkWhatsApp(
    `Hola, hice el test y me salió el código ${codigo}.\nMe recomendó: ${modelos}.`,
    "resultado del test",
  );

  return (
    <div className="mx-auto max-w-[1700px] px-4 py-16 md:px-8 md:py-24">
      {resultados.length === 0 ? (
        <>
          <h2 className="display-tight text-4xl md:text-6xl">
            No encontramos nada con esas respuestas
          </h2>
          <p className="mt-4 max-w-prose text-mute">
            Cambia alguna respuesta o revisa el catálogo completo.
          </p>
        </>
      ) : (
        <>
          <h2 className="entra display text-5xl md:text-8xl">
            Estos son los tuyos
          </h2>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {resultados.map((r, i) => (
              <div
                key={r.producto.slug}
                className="entra-tarjeta relative"
                style={{ animationDelay: `${120 + i * 140}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="display absolute -left-2 -top-5 z-10 text-6xl text-rule md:-left-4 md:-top-8 md:text-8xl"
                >
                  {i + 1}
                </span>
                <ProductCard producto={r.producto} />
              </div>
            ))}
          </div>

          <div
            className="entra-tarjeta mt-20 rounded-2xl bg-tinta p-8 text-papel md:p-14"
            style={{ animationDelay: "540ms" }}
          >
            <p className="text-lg text-papel/60">Tu código</p>
            <p className="display mt-3 text-6xl md:text-8xl">{codigo}</p>
            <p className="mt-8 max-w-xl text-lg text-papel/80 md:text-xl">
              Mándanoslo por WhatsApp y te cotizamos sin que tengas que
              explicarnos todo otra vez.
            </p>

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => evento("whatsapp_clic", { origen: "test", codigo })}
              className="display-tight mt-10 inline-block rounded-xl bg-papel px-12 py-6 text-xl text-tinta hover:opacity-85"
            >
              Mandar mi código por WhatsApp
            </a>
          </div>
        </>
      )}

      <div className="mt-16 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={onReiniciar}
          className="rounded-xl border border-tinta px-8 py-4"
        >
          Repetir el test
        </button>
        <Link
          href="/catalogo"
          className="rounded-xl border border-rule px-8 py-4 text-mute hover:border-tinta hover:text-tinta"
        >
          Ver todo el catálogo
        </Link>
      </div>

      <p className="mt-12 max-w-2xl text-sm text-mute">
        Este test recomienda armazones por forma de rostro y estilo. No sustituye
        un examen de la vista. Si necesitas graduación, te agendamos la cita.
      </p>
    </div>
  );
}
