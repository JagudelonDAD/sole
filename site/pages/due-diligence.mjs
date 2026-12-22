// Environmental Due Diligence: diseño propio en due-diligence.html.
import { readFileSync } from "node:fs";

export const DUE_DILIGENCE = {
  title: "Environmental Due Diligence en Colombia | Grupo SOLE",
  description: "Due diligence ambiental para proyectos con licencia: ordenamos el expediente y definimos obligaciones, soportes, responsables y costo ambiental.",
  faqs: [
  {
    "q": "¿Qué recibo al final?",
    "a": "El expediente organizado y una matriz con cada obligación: si aplica, qué actividad falta, qué soporte se debe presentar y quién debe ejecutarla. También la estimación del costo ambiental pendiente."
  },
  {
    "q": "¿Cuándo conviene hacerlo?",
    "a": "Antes de comprar, ceder o recibir una licencia ambiental, antes de una visita de seguimiento, cuando llega un requerimiento o cuando quieres cerrar obligaciones y terminar un proyecto."
  },
  {
    "q": "¿Cuánto tarda?",
    "a": "Depende del tamaño del expediente y del acceso a la información. Lo acordamos al definir el alcance."
  },
  {
    "q": "¿Firman acuerdos de confidencialidad?",
    "a": "Sí. La información se usa solo para la revisión."
  },
  {
    "q": "¿Sirve para proyectos que no son de hidrocarburos?",
    "a": "Sí. El método aplica a cualquier proyecto con licencia ambiental o plan de manejo. En hidrocarburos tenemos especial experiencia."
  }
],
  plantilla: readFileSync(new URL("./due-diligence.html", import.meta.url), "utf8"),
};
