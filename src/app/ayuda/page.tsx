import Accordion from "@/components/Accordion";
import { ayuda } from "@/data/help";

export const metadata = {
  title: "Ayuda — THE H BROS!",
};

export default function AyudaPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 md:px-10 md:py-24">
      <h1 className="display text-6xl md:text-8xl">Ayuda</h1>

      <div className="mt-16">
        <Accordion items={ayuda} />
      </div>
    </div>
  );
}
