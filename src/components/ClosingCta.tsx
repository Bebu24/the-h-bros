import Link from "next/link";
import { linkWhatsApp } from "@/lib/whatsapp";

export default function ClosingCta() {
  const href = linkWhatsApp("Hola, quiero información sobre sus lentes.", "CTA final");

  return (
    <section className="bg-tinta text-papel">
      <div className="mx-auto max-w-[1700px] px-4 py-32 text-center md:px-8 md:py-48">
        <h2 className="display mx-auto max-w-5xl text-6xl [word-spacing:0.1em] md:text-8xl">
          NO SON LENTES
        </h2>

        <p className="mx-auto mt-8 max-w-xl text-xl text-papel/80 md:text-2xl">
          Son una extensión de ti. Encuentra los tuyos.
        </p>

        <div className="mt-14 flex flex-wrap justify-center gap-4">
          <Link
            href="/catalogo"
            className="display-tight rounded-xl bg-papel px-14 py-7 text-2xl text-tinta hover:opacity-85"
          >
            Comprar
          </Link>
          <Link
            href="/tests"
            className="display-tight rounded-xl border-2 border-papel px-14 py-7 text-2xl hover:bg-papel hover:text-tinta"
          >
            Recomendados
          </Link>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="display-tight rounded-xl border-2 border-papel px-14 py-7 text-2xl hover:bg-papel hover:text-tinta"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
