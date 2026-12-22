import PaginaLegal from "@/components/PaginaLegal";
import { avisoPrivacidad } from "@/data/aviso-privacidad";

export const metadata = { title: "Aviso de privacidad — THE H BROS!" };

export default function AvisoPage() {
  return <PaginaLegal doc={avisoPrivacidad} />;
}
