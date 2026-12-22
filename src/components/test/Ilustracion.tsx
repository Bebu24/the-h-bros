import Image from "next/image";
import Rostro, { type FormaRostro } from "./Rostro";
import { productos } from "@/data/products";
import type { OpcionRespuesta } from "@/lib/types";

function Nivel({ n }: { n: number }) {
  const alturas = [34, 62, 92];
  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
      {alturas.map((alto, i) => (
        <rect
          key={alto}
          x={14 + i * 28}
          y={100 - alto}
          width="20"
          height={alto}
          rx="3"
          className={i < n ? "fill-current" : "fill-none"}
          stroke="currentColor"
          strokeWidth="2.5"
        />
      ))}
    </svg>
  );
}

/** Usa la foto de un armazón del catálogo con ese estilo. */
function MuestraEstilo({ opcionId }: { opcionId: string }) {
  const p = productos.find(
    (x) => x.disponible && x.tags.includes(`estilo-${opcionId}`) && x.imagen,
  );

  if (!p?.imagen) {
    return <div className="size-full bg-slot" aria-hidden="true" />;
  }

  return (
    <Image
      src={p.imagen}
      alt=""
      width={400}
      height={300}
      sizes="(max-width: 768px) 45vw, 20vw"
      className="size-full object-cover"
    />
  );
}

export default function Ilustracion({ opcion }: { opcion: OpcionRespuesta }) {
  if (opcion.grafico === "rostro") {
    return <Rostro forma={opcion.id as FormaRostro} className="size-full" />;
  }

  if (opcion.grafico === "estilo") {
    return <MuestraEstilo opcionId={opcion.id} />;
  }

  if (opcion.grafico?.startsWith("nivel-")) {
    return <Nivel n={Number(opcion.grafico.split("-")[1])} />;
  }

  return null;
}
