/** Siluetas de rostro para el test. Cada una exagera su rasgo para distinguirse. */

export type FormaRostro = "redondo" | "cuadrado" | "alargado" | "ovalado";

interface Silueta {
  d: string;
  /** Escala del armazón en caras angostas. */
  gafas: number;
  gafasY: number;
}

const siluetas: Record<FormaRostro, Silueta> = {
  redondo: {
    d: "M50 16c23 0 42 20 42 44s-19 44-42 44S8 84 8 60s19-44 42-44Z",
    gafas: 1,
    gafasY: 58,
  },
  cuadrado: {
    d: "M14 28c0-12 8-18 18-18h36c10 0 18 6 18 18v44c0 24-14 38-36 38S14 96 14 72Z",
    gafas: 1,
    gafasY: 54,
  },
  alargado: {
    d: "M50 6c13 0 23 15 23 38v30c0 25-10 42-23 42s-23-17-23-42V44C27 21 37 6 50 6Z",
    gafas: 0.76,
    gafasY: 52,
  },
  ovalado: {
    d: "M50 8c18 0 32 18 32 42 0 16-3 32-9 44-5 11-13 18-23 18s-18-7-23-18c-6-12-9-28-9-44C18 26 32 8 50 8Z",
    gafas: 0.9,
    gafasY: 52,
  },
};

export default function Rostro({
  forma,
  className = "",
}: {
  forma: FormaRostro;
  className?: string;
}) {
  const s = siluetas[forma];

  return (
    <svg
      viewBox="0 0 100 120"
      fill="none"
      stroke="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={s.d} strokeWidth="3" />
      <g
        strokeWidth={2.6 / s.gafas}
        strokeLinecap="round"
        transform={`translate(50 ${s.gafasY}) scale(${s.gafas}) translate(-50 -52)`}
      >
        <ellipse cx="34" cy="52" rx="12" ry="9" />
        <ellipse cx="66" cy="52" rx="12" ry="9" />
        <path d="M46 51c2.5-2 5.5-2 8 0" />
      </g>
    </svg>
  );
}
