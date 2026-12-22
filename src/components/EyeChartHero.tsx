import Link from "next/link";

/** Hero basado en una cartilla de Snellen. */
const lineas = [
  { texto: "ARMAZONES", clase: "text-[13vw] md:text-[9vw]", href: "/catalogo?c=armazones" },
  { texto: "FILTRO AZUL", clase: "text-[9vw] md:text-[6vw]", href: "/catalogo?c=filtro-azul" },
  { texto: "LENTES DE SOL", clase: "text-[6vw] md:text-[4vw]", href: "/catalogo?c=sol" },
  { texto: "GRADUACIÓN", clase: "text-[4vw] md:text-[2.6vw]", href: "/catalogo?c=graduacion" },
];

export default function EyeChartHero() {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1400px] flex-col justify-center px-5 py-16 text-center md:px-10">
      <div className="enfocar">
        <h1 className="display text-[18vw] md:text-[13vw]">THE H BROS!</h1>

        <div className="mt-8 space-y-3 md:mt-10 md:space-y-4">
          {lineas.map((l) => (
            <div key={l.texto}>
              <Link
                href={l.href}
                className={`display-tight inline-block ${l.clase} hover:opacity-60`}
              >
                {l.texto}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-10 text-[2.6vw] text-mute md:mt-12 md:text-xs">
          no son lentes
        </p>
      </div>
    </section>
  );
}
