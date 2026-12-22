"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import ProductCard from "./ProductCard";
import type { Producto } from "@/lib/types";

const HUECO = 20; // px, debe coincidir con gap-5

/**
 * behavior: "smooth" no deja controlar la duración.
 * El snap se apaga durante la animación porque la interrumpe.
 */
function animar(el: HTMLElement, destino: number, duracion = 800) {
  const inicio = el.scrollLeft;
  const delta = destino - inicio;
  if (Math.abs(delta) < 1) return;
  const snap = el.style.scrollSnapType;
  el.style.scrollSnapType = "none";
  const t0 = performance.now();

  function paso(t: number) {
    const p = Math.min((t - t0) / duracion, 1);
    el.scrollLeft = inicio + delta * (1 - Math.pow(1 - p, 4));
    if (p < 1) requestAnimationFrame(paso);
    else el.style.scrollSnapType = snap;
  }
  requestAnimationFrame(paso);
}

export default function ProductCarousel({
  productos,
  titulo,
}: {
  productos: Producto[];
  titulo: string;
}) {
  const pista = useRef<HTMLUListElement>(null);
  const [enInicio, setEnInicio] = useState(true);
  const [enFin, setEnFin] = useState(false);

  const revisarBordes = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    setEnInicio(el.scrollLeft <= 2);
    setEnFin(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    revisarBordes();
    window.addEventListener("resize", revisarBordes);
    return () => window.removeEventListener("resize", revisarBordes);
  }, [revisarBordes]);

  /** Avanza las tarjetas que caben en pantalla. */
  function mover(dir: -1 | 1) {
    const el = pista.current;
    if (!el) return;
    const tarjeta = el.querySelector<HTMLElement>("li");
    if (!tarjeta) return;
    const anchoTarjeta = tarjeta.offsetWidth + HUECO;
    const visibles = Math.max(1, Math.round(el.clientWidth / anchoTarjeta));
    animar(el, el.scrollLeft + dir * anchoTarjeta * visibles);
  }

  return (
    <section className="mx-auto max-w-[1700px] px-4 py-28 md:px-8 md:py-40">
      <div className="mb-12 flex items-end justify-between gap-6 border-b border-rule pb-6">
        <h2 className="display-tight text-4xl md:text-6xl">{titulo}</h2>
        <Link
          href="/catalogo"
          className="hidden whitespace-nowrap border-b border-tinta pb-0.5 text-lg hover:opacity-60 md:block xl:text-xl"
        >
          Ver catálogo completo
        </Link>
      </div>

      <div className="relative">
        <ul
          ref={pista}
          onScroll={revisarBordes}
          className="flex snap-x snap-proximity gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {productos.map((p) => (
            <li
              key={p.slug}
              className="shrink-0 basis-[80%] snap-start sm:basis-[46%] lg:basis-[calc((100%-5rem)/5)]"
            >
              <ProductCard producto={p} />
            </li>
          ))}
        </ul>

        {/* Centradas sobre la foto, no sobre la tarjeta completa. */}
        <button
          type="button"
          onClick={() => mover(-1)}
          disabled={enInicio}
          aria-label="Ver anteriores"
          className="absolute left-3 top-[34%] hidden size-16 -translate-y-1/2 items-center justify-center rounded-full border border-tinta bg-papel text-2xl transition-opacity enabled:hover:bg-tinta enabled:hover:text-papel disabled:pointer-events-none disabled:opacity-0 md:flex"
        >
          &larr;
        </button>
        <button
          type="button"
          onClick={() => mover(1)}
          disabled={enFin}
          aria-label="Ver siguientes"
          className="absolute right-3 top-[34%] hidden size-16 -translate-y-1/2 items-center justify-center rounded-full border border-tinta bg-papel text-2xl transition-opacity enabled:hover:bg-tinta enabled:hover:text-papel disabled:pointer-events-none disabled:opacity-0 md:flex"
        >
          &rarr;
        </button>
      </div>

      <Link
        href="/catalogo"
        className="mt-12 block rounded-xl border border-tinta px-8 py-5 text-center text-lg md:hidden"
      >
        Ver catálogo completo
      </Link>
    </section>
  );
}
