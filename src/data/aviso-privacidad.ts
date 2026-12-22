import type { DocumentoLegal } from "@/lib/legal";

/** Borrador sin revisión legal. No publicar todavía. */
export const avisoPrivacidad: DocumentoLegal = {
  titulo: "Aviso de privacidad",
  actualizado: "[PENDIENTE: fecha de publicación]",
  intro: [
    "[PENDIENTE: razón social o nombre completo del responsable], con domicilio en [PENDIENTE: domicilio fiscal completo], es el responsable del tratamiento de tus datos personales.",
    "Este aviso explica qué datos recabamos, para qué los usamos, con quién los compartimos y cómo puedes controlarlos.",
  ],
  secciones: [
    {
      titulo: "Qué datos recabamos",
      parrafos: [
        "Recabamos únicamente los datos que necesitamos para venderte y entregarte tus lentes:",
      ],
      lista: [
        "Nombre",
        "Número de teléfono o WhatsApp",
        "Domicilio o punto de entrega, cuando aplica",
        "Tu graduación óptica",
        "Tu imagen, únicamente si nos autorizas por escrito a publicarla",
      ],
    },
    {
      titulo: "Datos sensibles",
      parrafos: [
        "Tu graduación óptica es un dato de salud y, por lo tanto, un dato personal sensible.",
        "Sólo la tratamos con tu consentimiento expreso, y únicamente para fabricar y entregar tus lentes. No la usamos para nada más.",
        "[PENDIENTE — el abogado debe definir aquí el mecanismo concreto de consentimiento expreso y por escrito para datos sensibles, y cómo se documenta cuando la graduación llega por WhatsApp.]",
      ],
    },
    {
      titulo: "Para qué los usamos",
      parrafos: ["Finalidades necesarias para darte el servicio:"],
      lista: [
        "Cotizarte y atender tu pedido",
        "Fabricar tus micas conforme a tu graduación",
        "Coordinar la entrega",
        "Agendarte una cita de examen de la vista, si nos lo pides",
        "Atender garantías y aclaraciones",
      ],
    },
    {
      titulo: "Finalidades que puedes rechazar",
      parrafos: [
        "Si nos lo autorizas, también podemos usar tus datos para mandarte promociones y novedades.",
        "Puedes negarte a esto sin que afecte tu compra. Para hacerlo, escríbenos a [PENDIENTE: correo de contacto] o dinos por WhatsApp que no quieres recibir promociones.",
      ],
    },
    {
      titulo: "Con quién compartimos tus datos",
      parrafos: [
        "Para poder entregarte tus lentes, compartimos tu graduación con:",
      ],
      lista: [
        "El laboratorio que fabrica tus micas",
        "El consultorio u óptica donde te agendamos el examen, cuando tú lo solicitas",
      ],
    },
    {
      titulo: "Transferencias",
      parrafos: [
        "[PENDIENTE — el abogado debe redactar esta sección con los datos reales: nombre del laboratorio, nombre del lugar donde se agendan los exámenes, qué datos exactos recibe cada uno, y bajo qué figura. Se trata de transferencias de datos sensibles a terceros.]",
        "No vendemos ni rentamos tus datos a nadie.",
      ],
    },
    {
      titulo: "Tus derechos ARCO",
      parrafos: [
        "Puedes pedirnos acceder a tus datos, corregirlos si están mal, cancelarlos u oponerte a que los usemos. También puedes revocar tu consentimiento en cualquier momento.",
        "Para ejercer cualquiera de estos derechos, escríbenos a [PENDIENTE: correo] o al WhatsApp 477 673 3522. Necesitamos que nos digas tu nombre, un medio para contestarte y qué quieres que hagamos.",
        "[PENDIENTE — el abogado debe definir el plazo de respuesta y el procedimiento conforme a la ley vigente.]",
      ],
    },
    {
      titulo: "Seguridad",
      parrafos: [
        "[PENDIENTE — describir las medidas reales: dónde se guardan las conversaciones y recetas, quién tiene acceso, por cuánto tiempo se conservan. No poner nada que no se cumpla en la práctica.]",
      ],
    },
    {
      titulo: "Cookies y tecnologías de rastreo",
      parrafos: [
        "Este sitio no usa cookies ni herramientas de rastreo.",
        "[ACTUALIZAR EL DÍA QUE SE INSTALE EL PIXEL DE META. Ese día esta sección deja de ser cierta y hay que reescribirla, además de evaluar si se necesita un aviso de consentimiento.]",
      ],
    },
    {
      titulo: "Cambios a este aviso",
      parrafos: [
        "Si cambiamos este aviso, publicaremos la versión nueva en esta misma página con su fecha de actualización.",
        "Si el cambio implica usar tus datos para una finalidad distinta a las que aquí se describen, te pediremos tu consentimiento otra vez.",
      ],
    },
    {
      titulo: "Autoridad",
      parrafos: [
        "Si consideras que tu derecho a la protección de datos personales fue vulnerado, puedes acudir ante la autoridad competente en la materia.",
        "[PENDIENTE — el abogado debe confirmar el nombre exacto de la autoridad, su procedimiento y el plazo aplicables al momento de publicar. La autoridad cambió en marzo de 2025: las funciones del INAI pasaron a la Secretaría Anticorrupción y Buen Gobierno.]",
      ],
    },
  ],
};
