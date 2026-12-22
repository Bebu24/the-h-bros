/** Si el enlace no abre la conversación, probar 52 en lugar de 521. */
const LADA = "521";
const NUMERO_LOCAL = "4776733522";

export const WHATSAPP_NUMERO = `${LADA}${NUMERO_LOCAL}`;
export const WHATSAPP_VISIBLE = "477 673 3522";

/** origen indica en qué parte del sitio se generó el mensaje. */
export function linkWhatsApp(mensaje: string, origen: string) {
  const texto = `${mensaje}\n\n—\nEnviado desde el sitio · ${origen}`;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}
