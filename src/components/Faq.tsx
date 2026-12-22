import Accordion from "./Accordion";
import { linkWhatsApp } from "@/lib/whatsapp";
import { faq } from "@/data/faq";

export default function Faq() {
  const href = linkWhatsApp(
    "Hola, tengo una pregunta sobre los lentes.",
    "FAQ del home",
  );

  return (
    <section className="border-t border-rule">
      <div className="mx-auto grid max-w-[1700px] gap-12 px-4 py-28 md:grid-cols-[1fr_1.4fr] md:gap-20 md:px-8 md:py-40">
        <div className="md:sticky md:top-[calc(var(--alto-header)+3rem)] md:self-start">
          <h2 className="display text-5xl md:text-7xl">Antes de que preguntes</h2>
          <p className="mt-6 max-w-sm text-lg text-mute">
            Lo que más nos preguntan antes de comprar.
          </p>
        </div>

        <div>
          <Accordion items={faq} />

          <div className="mt-12 flex flex-col items-start gap-5 border border-rule p-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg md:text-xl">¿Tienes otra pregunta?</p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="display-tight whitespace-nowrap rounded-xl bg-tinta px-8 py-4 text-lg text-papel hover:opacity-85"
            >
              Mándanos mensaje
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
