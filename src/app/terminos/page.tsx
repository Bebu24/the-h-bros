import PaginaLegal from "@/components/PaginaLegal";
import { terminos } from "@/data/terminos";

export const metadata = { title: "Términos y condiciones — THE H BROS!" };

export default function TerminosPage() {
  return <PaginaLegal doc={terminos} />;
}
