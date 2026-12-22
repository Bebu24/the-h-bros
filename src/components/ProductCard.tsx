import Link from "next/link";
import MediaSlot from "./MediaSlot";
import type { Producto } from "@/lib/types";

export default function ProductCard({ producto }: { producto: Producto }) {
  return (
    <Link href={`/catalogo/${producto.slug}`} className="group block">
      <div className="overflow-hidden bg-slot">
        <MediaSlot
          src={producto.imagen}
          alt={producto.nombre}
          nota={`foto — ${producto.slug}`}
          ratio="4 / 3"
          className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-rule pt-4">
        <h3 className="display-tight text-xl transition-opacity group-hover:opacity-60 md:text-2xl">
          {producto.nombre}
        </h3>
        {typeof producto.precio === "number" && (
          <p className="tabular-nums md:text-lg">
            ${producto.precio.toLocaleString("es-MX")}
          </p>
        )}
      </div>
      <p className="mt-1 text-mute">
        {[producto.forma, producto.material].filter(Boolean).join(", ")}
      </p>
    </Link>
  );
}
