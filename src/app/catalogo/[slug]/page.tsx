import Link from "next/link";
import { notFound } from "next/navigation";
import BotonComprar from "@/components/BotonComprar";
import MediaSlot from "@/components/MediaSlot";
import ProductCarousel from "@/components/ProductCarousel";
import { productos } from "@/data/products";
import { incluye } from "@/data/incluye";
import { CATEGORIAS } from "@/lib/types";

export function generateStaticParams() {
  return productos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const producto = productos.find((p) => p.slug === slug);
  return { title: producto ? `${producto.nombre} — THE H BROS!` : "THE H BROS!" };
}

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const producto = productos.find((p) => p.slug === slug);
  if (!producto) notFound();

  const nombreCategoria = (id: string) =>
    CATEGORIAS.find((c) => c.id === id)?.nombre ?? id;

  // Misma categoría primero; si faltan, se completa con el resto.
  const relacionados = [
    ...productos.filter(
      (p) =>
        p.slug !== producto.slug &&
        p.categorias.some((c) => producto.categorias.includes(c)),
    ),
    ...productos.filter(
      (p) =>
        p.slug !== producto.slug &&
        !p.categorias.some((c) => producto.categorias.includes(c)),
    ),
  ].slice(0, 10);

  const ficha: [string, string][] = [
    ["Material", producto.material ?? "—"],
    ["Forma", producto.forma ?? "—"],
    ["Color", producto.colores?.join(", ") ?? "—"],
    ["Tipo", producto.categorias.map(nombreCategoria).join(", ")],
    ["Estilo", producto.estilo ?? "—"],
    ["Graduación", "Sí, cualquier graduación"],
    ["Filtro de luz azul", "Disponible"],
  ];

  return (
    <>
      <div className="mx-auto max-w-[1700px] px-4 pt-10 md:px-8">
        <nav aria-label="Ruta" className="text-mute">
          <Link href="/" className="hover:text-tinta">
            Inicio
          </Link>
          {" / "}
          <Link href="/catalogo" className="hover:text-tinta">
            Catálogo
          </Link>
          {" / "}
          <span className="text-tinta">{producto.nombre}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-[1700px] gap-12 px-4 py-12 md:grid-cols-[1.5fr_1fr] md:gap-16 md:px-8 md:py-16">
        <div>
          <MediaSlot
            src={producto.imagen}
            alt={producto.nombre}
            nota={`foto — ${producto.slug}`}
            ratio="4 / 3"
            priority
            className="bg-slot"
          />

          <h2 className="display-tight mt-16 text-3xl md:text-4xl">
            Conoce a {producto.nombre}
          </h2>

          <dl className="mt-8 border-t border-rule">
            {ficha.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[1fr_2fr] gap-4 border-b border-rule py-5"
              >
                <dt className="text-mute">{k}</dt>
                <dd className="first-letter:uppercase">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:sticky md:top-[calc(var(--alto-header)+2rem)] md:self-start">
          <h1 className="display text-5xl md:text-6xl">{producto.nombre}</h1>

          {producto.colores?.length ? (
            <p className="mt-4 text-lg">
              <span className="text-mute">Color: </span>
              {producto.colores.join(", ")}
            </p>
          ) : null}

          {typeof producto.precio === "number" ? (
            <p className="display-tight mt-6 text-4xl">
              ${producto.precio.toLocaleString("es-MX")}
            </p>
          ) : (
            <p className="mt-6 text-lg text-mute">
              Precio pendiente
            </p>
          )}

          <BotonComprar
            nombre={producto.nombre}
            slug={producto.slug}
            disponible={producto.disponible}
          />

          <h2 className="display-tight mt-14 text-2xl">¿Qué incluye?</h2>
          <ul className="mt-6 space-y-4">
            {incluye.map((i) => (
              <li key={i} className="flex gap-3 border-b border-rule pb-4">
                <span aria-hidden="true" className="text-mute">
                  —
                </span>
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ProductCarousel productos={relacionados} titulo="También te pueden ir" />
    </>
  );
}
