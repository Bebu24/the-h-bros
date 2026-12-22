/** Graduación y filtro azul no son categorías: se pueden poner a cualquier armazón. */
export type Categoria = "oftalmico" | "sol";

export const CATEGORIAS: { id: Categoria; nombre: string }[] = [
  { id: "oftalmico", nombre: "Oftálmicos" },
  { id: "sol", nombre: "De sol" },
];

export type Forma = "redonda" | "cuadrada" | "rectangular" | "aviador" | "cat-eye";

export type Estilo = "clasico" | "minimalista" | "retro" | "llamativo";

export const ESTILOS: { id: Estilo; nombre: string }[] = [
  { id: "clasico", nombre: "Clásico" },
  { id: "minimalista", nombre: "Minimalista" },
  { id: "retro", nombre: "Retro" },
  { id: "llamativo", nombre: "Llamativo" },
];

/** Conectan el producto con las respuestas del test. */
export interface Producto {
  slug: string;
  nombre: string;
  categorias: Categoria[];
  forma?: Forma;
  estilo?: Estilo;
  material?: string;
  colores?: string[];
  precio?: number;
  disponible: boolean;
  /** Ruta en /public. Vacío = placeholder. */
  imagen?: string;
  tags: string[];
}

export interface OpcionRespuesta {
  id: string;
  etiqueta: string;
  /** Tags que refuerza esta respuesta y su peso. */
  tags: { tag: string; peso: number }[];
  /** Limita el resultado a estas categorías. */
  limitaCategorias?: Categoria[];
  /** Parte del código de WhatsApp que aporta esta respuesta. */
  codigo?: string;
  /** rostro: silueta. estilo: foto del catálogo. nivel-N: barras. */
  grafico?: string;
}

export interface Pregunta {
  id: string;
  enunciado: string;
  ayuda?: string;
  tipo: "single" | "multi";
  opciones: OpcionRespuesta[];
  /** No influye en la recomendación, solo va en el código. */
  soloCodigo?: boolean;
}

export interface Recomendacion {
  producto: Producto;
  puntaje: number;
  motivos: string[];
}
