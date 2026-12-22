import Image from "next/image";
import { testimonios } from "@/data/testimonials";

/** Columnas tipo masonry: las fotos tienen proporciones distintas. */
export default function Testimonials() {
  return (
    <section className="border-t border-rule">
      <div className="mx-auto max-w-[1700px] px-4 py-28 md:px-8 md:py-40">
        <h2 className="display mb-16 text-center text-5xl [word-spacing:0.1em] md:mb-24 md:text-8xl">
          Ya los traen puestos
        </h2>

        <div className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
          {testimonios.map((t, i) => (
            <figure
              key={t.imagen}
              className={`mb-3 break-inside-avoid md:mb-5 ${
                i % 2 === 1 ? "md:mt-10" : ""
              }`}
            >
              <Image
                src={t.imagen}
                alt={t.alt}
                width={900}
                height={1200}
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="h-auto w-full"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
