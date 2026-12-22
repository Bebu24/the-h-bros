import Image from "next/image";
import Link from "next/link";
import { WhatsApp } from "./icons/Social";
import { WHATSAPP_VISIBLE, linkWhatsApp } from "@/lib/whatsapp";

const enlaces = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/tests", label: "Tests de lentes" },
  { href: "/ayuda", label: "Ayuda" },
];

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto max-w-[1700px] px-4 py-24 md:px-8 md:py-32">
        <div className="grid gap-16 md:grid-cols-[1.2fr_1fr_1fr] md:gap-12">
          <div>
            <Image
              src="/logo.svg"
              alt="THE H BROS! — No son lentes"
              width={1280}
              height={919}
              unoptimized
              className="w-64 max-w-full md:w-80"
            />
          </div>

          <nav>
            <ul className="space-y-4">
              {enlaces.map((e) => (
                <li key={e.href}>
                  <Link
                    href={e.href}
                    className="display-tight text-3xl hover:opacity-60 md:text-4xl"
                  >
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="space-y-4 text-2xl md:text-3xl">
            <li>
              <a
                href={linkWhatsApp("Hola, quiero información.", "footer")}
                target="_blank"
                rel="noopener noreferrer"
                className="display-tight hover:opacity-60"
              >
                {WHATSAPP_VISIBLE}
              </a>
            </li>
            <li className="text-mute">León, Guanajuato</li>
          </ul>
        </div>

        <div className="mt-24 flex flex-col gap-10 border-t border-rule pt-10 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={linkWhatsApp("Hola, quiero información.", "footer")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir por WhatsApp"
            className="flex size-14 items-center justify-center rounded-full border border-rule hover:border-tinta hover:bg-tinta hover:text-papel"
          >
            <WhatsApp className="size-7" />
          </a>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
            <Link href="/aviso-de-privacidad" className="text-mute hover:text-tinta">
              Aviso de privacidad
            </Link>
            <Link href="/terminos" className="text-mute hover:text-tinta">
              Términos y condiciones
            </Link>
            <p className="text-mute">© {new Date().getFullYear()} THE H BROS!</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
