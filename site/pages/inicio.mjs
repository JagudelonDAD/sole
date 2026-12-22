// Portada: diseño propio en portada.html (escenas animadas, productos y consultoría).
import { readFileSync } from "node:fs";

export default {
  path: "/",
  title: "Grupo SOLE | Consultoría ambiental, energía solar y agua",
  description: "Environmental Due Diligence, calentadores solares, sistemas fotovoltaicos, EM-1 para sistemas sépticos y aprovechamiento de agua lluvia en Colombia.",
  plantilla: readFileSync(new URL("./portada.html", import.meta.url), "utf8"),
};
