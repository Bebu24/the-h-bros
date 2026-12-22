"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/tests", label: "Tests de lentes" },
  { href: "/ayuda", label: "Ayuda" },
];

export default function Header() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-papel/90 backdrop-blur">
      <div className="mx-auto flex h-[var(--alto-header)] max-w-[1400px] items-center justify-between px-5 md:px-10">
        <Link href="/" onClick={() => setAbierto(false)}>
          {/* Sin tagline: a esta altura no se leería. */}
          <Image
            src="/logo-wordmark.svg"
            alt="THE H BROS!"
            width={1280}
            height={796}
            priority
            unoptimized
            className="h-10 w-auto md:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              aria-current={pathname.startsWith(i.href) ? "page" : undefined}
              className={
                pathname.startsWith(i.href)
                  ? "border-b-2 border-tinta pb-1 text-2xl font-medium"
                  : "pb-1 text-2xl font-medium text-mute hover:text-tinta"
              }
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-controls="nav-movil"
          className="text-lg font-medium md:hidden"
        >
          {abierto ? "Cerrar" : "Menú"}
        </button>
      </div>

      {abierto && (
        <nav
          id="nav-movil"
          className="border-t border-rule px-5 pb-6 pt-2 md:hidden"
        >
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              onClick={() => setAbierto(false)}
              className="display-tight block py-3 text-3xl"
            >
              {i.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
