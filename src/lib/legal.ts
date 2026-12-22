export interface SeccionLegal {
  titulo: string;
  parrafos: string[];
  /** Lista opcional después de los párrafos. */
  lista?: string[];
}

export interface DocumentoLegal {
  titulo: string;
  actualizado: string;
  intro: string[];
  secciones: SeccionLegal[];
}
