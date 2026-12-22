import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import AnnouncementBar from "@/components/AnnouncementBar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// El eje de ancho acerca Fredoka a las proporciones del logo.
const fredoka = Fredoka({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-fredoka",
});

export const metadata: Metadata = {
  title: "THE H BROS!",
  description: "",

  /** Sin indexar hasta el lanzamiento. */
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={fredoka.variable}>
      <body className="bg-papel text-tinta">
        <SmoothScroll>
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}
