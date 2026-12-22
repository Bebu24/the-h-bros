"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/** Ciclo de enfoque de la foto, en ms. */
const PRIMER_DESENFOQUE_MS = 10_000; // primer desenfoque
const INTERVALO_MS = 300_000; // cada cuánto se repite
const TRANSICION_MS = 500; // duración de la transición
const RETENCION_MS = 2_000; // tiempo desenfocada
const BLUR_PX = 14;

export default function Hero() {
  const [borroso, setBorroso] = useState(false);
  const timeouts = useRef<number[]>([]);
  const intervalo = useRef<number | null>(null);

  useEffect(() => {
    // Con movimiento reducido, la foto queda fija.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ciclo = () => {
      setBorroso(true);
      timeouts.current.push(
        window.setTimeout(
          () => setBorroso(false),
          TRANSICION_MS + RETENCION_MS,
        ),
      );
    };

    timeouts.current.push(
      window.setTimeout(() => {
        ciclo();
        intervalo.current = window.setInterval(ciclo, INTERVALO_MS);
      }, PRIMER_DESENFOQUE_MS),
    );

    return () => {
      timeouts.current.forEach((t) => clearTimeout(t));
      timeouts.current = [];
      if (intervalo.current) clearInterval(intervalo.current);
    };
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        {/* Margen extra para que el desenfoque no deje ver los bordes. */}
        <div
          className="absolute inset-[-3%]"
          style={{
            filter: borroso ? `blur(${BLUR_PX}px)` : "blur(0px)",
            transition: `filter ${TRANSICION_MS}ms ease-in-out`,
            willChange: "filter",
          }}
        >
          <Image
            src="/home/hero-placeholder.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/15 to-transparent md:bg-linear-to-r md:from-black/30 md:via-black/8 md:to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-var(--alto-header))] max-w-[1400px] items-center px-5 py-20 md:px-10">
        <div className="max-w-3xl text-papel [text-shadow:0_2px_10px_rgba(0,0,0,0.45)]">
          <h1 className="display text-[16vw] [word-spacing:0.14em] md:text-[7.5vw]">
            NO SON LENTES
          </h1>

          <h2 className="display-tight mt-8 max-w-xl text-2xl md:text-3xl">
            Bueno, sí, pero son más que eso. Son una extensión de ti.
          </h2>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/catalogo"
              className="display-tight rounded-xl bg-papel px-14 py-7 text-2xl text-tinta [text-shadow:none] hover:opacity-85"
            >
              Comprar
            </Link>
            <Link
              href="/tests"
              className="display-tight rounded-xl border-2 border-papel px-14 py-7 text-2xl hover:bg-papel hover:text-tinta"
            >
              Recomendados
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
