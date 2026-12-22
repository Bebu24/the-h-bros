import type { DocumentoLegal } from "@/lib/legal";

export default function PaginaLegal({ doc }: { doc: DocumentoLegal }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
      <h1 className="display text-5xl md:text-7xl">{doc.titulo}</h1>
      <p className="mt-6 text-mute">Última actualización: {doc.actualizado}</p>

      <div className="mt-12 space-y-5 text-lg">
        {doc.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="mt-16 space-y-14">
        {doc.secciones.map((s) => (
          <section key={s.titulo}>
            <h2 className="display-tight border-b border-rule pb-4 text-2xl md:text-3xl">
              {s.titulo}
            </h2>
            <div className="mt-6 space-y-5">
              {s.parrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {s.lista && (
              <ul className="mt-6 space-y-3">
                {s.lista.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden="true" className="text-mute">
                      —
                    </span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
