/** Sin efecto por ahora. Aquí se conecta el pixel de Meta. */
export function evento(nombre: string, datos?: Record<string, string>) {
  if (process.env.NODE_ENV === "development") {
    console.debug("[evento]", nombre, datos ?? {});
  }
}
