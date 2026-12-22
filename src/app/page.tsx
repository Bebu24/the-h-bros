import ClosingCta from "@/components/ClosingCta";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import ProductCarousel from "@/components/ProductCarousel";
import Testimonials from "@/components/Testimonials";
import { productos } from "@/data/products";

export default function Home() {
  return (
    <>
      <Hero />
      <ProductCarousel productos={productos} titulo="Colección 2025" />
      <Testimonials />
      <Faq />
      <ClosingCta />
    </>
  );
}
