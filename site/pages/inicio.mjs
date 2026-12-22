// Portada: diseño propio en portada.html (escenas animadas, productos y consultoría).
import { readFileSync } from "node:fs";

export default {
  path: "/",
  title: "Grupo SOLE | Due diligence ambiental y calentadores solares",
  description: "Consultoría ambiental para hidrocarburos y generación eléctrica con licencia ANLA, y calentadores solares de agua en Colombia. Cotiza por WhatsApp.",
  faqs: [
  {
    "q": "¿Qué incluye un Environmental Due Diligence?",
    "a": "Revisión del expediente, matriz de obligaciones con evidencias, análisis de ICA, conceptos técnicos y requerimientos, estado de compensaciones e inversión del 1 %, procesos sancionatorios y un informe con los hallazgos por nivel de riesgo."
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
    "a": "Sí. La metodología aplica a cualquier proyecto con licencia, PMA o permisos."
  },
  {
    "q": "¿Cuál es la diferencia entre la ANLA y la CAR?",
    "a": "La ANLA evalúa los proyectos de mayor escala definidos en el Decreto 1076 de 2015. Las corporaciones regionales y las autoridades urbanas atienden los demás en su territorio."
  },
  {
    "q": "¿Atienden en todo el país?",
    "a": "Sí. Los servicios que requieren visita de campo se cotizan según la ubicación."
  }
],
  plantilla: readFileSync(new URL("./portada.html", import.meta.url), "utf8"),
};
