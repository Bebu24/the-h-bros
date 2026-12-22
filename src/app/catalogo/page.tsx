"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { productos } from "@/data/products";
import { CATEGORIAS, type Categoria } from "@/lib/types";

export default function CatalogoPage() {
  const [filtro, setFiltro] = useState<Categoria | "todo">("todo");

  const visibles =
    filtro === "todo"
      ? productos
      : productos.filter((p) => p.categorias.includes(filtro));

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
      <h1 className="display text-6xl md:text-8xl">Catálogo</h1>

      <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-b border-rule pb-4">
        {[{ id: "todo" as const, nombre: "Todo" }, ...CATEGORIAS].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setFiltro(c.id)}
            className={
              filtro === c.id
                ? "border-b-2 border-tinta pb-1 text-sm"
                : "pb-1 text-sm text-mute hover:text-tinta"
            }
          >
            {c.nombre}
          </button>
        ))}
      </div>

      <p className="mt-8 max-w-2xl text-lg text-mute">
        Todos los armazones aceptan graduación y filtro de luz azul.
      </p>

      {visibles.length === 0 ? (
        <p className="py-20 text-mute">
          No hay modelos en esta categoría todavía.
        </p>
      ) : (
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibles.map((p) => (
            <ProductCard key={p.slug} producto={p} />
          ))}
        </div>
      )}

    </div>
  );
}
