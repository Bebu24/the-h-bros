import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Todo el sitio es estático. Quitar si se agrega algo de servidor. */
  output: "export",

  /**
   * La exportación estática no incluye el optimizador de imágenes.
   * Las fotos se comprimen antes de subirlas a /public.
   */
  images: { unoptimized: true },
};

export default nextConfig;
