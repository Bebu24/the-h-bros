import type { DocumentoLegal } from "@/lib/legal";

/** Borrador sin revisión legal. No publicar todavía. */
export const terminos: DocumentoLegal = {
  titulo: "Términos y condiciones",
  actualizado: "[PENDIENTE: fecha de publicación]",
  intro: [
    "Estos términos aplican a las compras de armazones y micas que hagas con [PENDIENTE: razón social o nombre completo], con domicilio en [PENDIENTE: domicilio fiscal].",
    "Al hacer un pedido por WhatsApp aceptas lo que aquí se describe.",
  ],
  secciones: [
    {
      titulo: "Qué es este sitio",
      parrafos: [
        "Este sitio es un catálogo. No se compra ni se paga aquí.",
        "Para comprar, nos escribes por WhatsApp al 477 673 3522 y ahí se cierra el pedido.",
      ],
    },
    {
      titulo: "Precios y cotizaciones",
      parrafos: [
        "Los precios no se publican en el sitio porque dependen del armazón que elijas y del tratamiento que lleven tus micas.",
        "Cotizamos caso por caso por WhatsApp. La cotización que te demos es la que aplica a tu pedido.",
        "[PENDIENTE: vigencia de la cotización, y si los precios incluyen impuestos.]",
      ],
    },
    {
      titulo: "Formas de pago",
      parrafos: [
        "[PENDIENTE — confirmar con el cliente qué acepta: efectivo, transferencia, terminal, y si pide anticipo.]",
      ],
    },
    {
      titulo: "Tu graduación",
      parrafos: [
        "Nosotros no hacemos exámenes de la vista.",
        "Si ya tienes tu graduación, nos la pasas y con eso fabricamos tus micas. Fabricamos conforme a lo que nos entregues: si la receta que nos das está equivocada o vencida, los lentes saldrán con esa graduación.",
        "Si no tienes graduación, te agendamos una cita con un tercero para que te hagan el examen. El examen lo realiza y responde ese tercero, no nosotros.",
      ],
    },
    {
      titulo: "Tiempos de entrega",
      parrafos: [
        "Si ya tienes tu graduación, entregamos en uno o dos días.",
        "Si primero necesitas el examen, el plazo empieza a correr cuando nos entregas el resultado.",
        "[PENDIENTE: cómo se entrega físicamente y si hay cobertura fuera de León.]",
      ],
    },
    {
      titulo: "Periodo de adaptación",
      parrafos: [
        "Es normal que una graduación nueva se sienta rara los primeros días. Te pedimos que uses tus lentes tres días antes de decidir.",
        "Si pasados esos tres días sigues sin adaptarte, nos los regresas y te hacemos unos nuevos.",
      ],
    },
    {
      titulo: "Garantía",
      parrafos: ["Reponemos tus lentes sin costo si:"],
      lista: [
        "Llegan con un defecto de fabricación",
        "Nos equivocamos al montar tu graduación",
        "No te adaptas dentro del periodo de adaptación",
      ],
    },
    {
      titulo: "Qué no cubre la garantía",
      parrafos: ["La garantía no aplica cuando:"],
      lista: [
        "Los lentes se rompen por un golpe, una caída o el uso",
        "La receta que nos entregaste estaba equivocada",
        "Hubo una modificación hecha por alguien más",
      ],
    },
    {
      titulo: "Devoluciones",
      parrafos: [
        "Nuestra política es reponer el producto, no devolver el importe pagado.",
        "[ATENCIÓN DEL ABOGADO — esta sección refleja cómo opera el cliente hoy. Hay normas de protección al consumidor que pueden limitar una política de no reembolso, sobre todo tratándose de venta a distancia. Redactar aquí lo que sea legal y sostenible, no lo que sea cómodo.]",
      ],
    },
    {
      titulo: "Fotografías de clientes",
      parrafos: [
        "Las fotografías de clientes que aparecen en el sitio se publican con autorización escrita de cada persona.",
        "Si apareces en alguna y quieres que la retiremos, escríbenos y la quitamos.",
      ],
    },
    {
      titulo: "Disponibilidad y contenido del sitio",
      parrafos: [
        "Las fotografías son referenciales. El color puede verse distinto según la pantalla.",
        "La disponibilidad de cada modelo se confirma al momento de cotizar.",
      ],
    },
    {
      titulo: "Propiedad intelectual",
      parrafos: [
        "La marca, el logotipo y el contenido de este sitio son propiedad de [PENDIENTE: titular]. Las marcas de los fabricantes de los armazones pertenecen a sus respectivos titulares.",
      ],
    },
    {
      titulo: "Cambios a estos términos",
      parrafos: [
        "Podemos modificar estos términos. La versión vigente es siempre la publicada en esta página, con su fecha de actualización.",
        "A tu pedido le aplican los términos vigentes al momento en que lo hiciste.",
      ],
    },
    {
      titulo: "Ley aplicable",
      parrafos: [
        "[PENDIENTE — el abogado define ley aplicable y jurisdicción, y revisa si una cláusula de jurisdicción es oponible frente a un consumidor.]",
      ],
    },
  ],
};
