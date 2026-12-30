// Datos de la línea de calentadores solares: alimentan las páginas y las fichas técnicas.
// Medidas: certificado Solar Keymark EN 12976-2 del fabricante (presurizados y colector heat pipe) y su catálogo web.
const C = "/calentadores-de-agua-solares/";
export const LINEA = C;
export const GARANTIA = "1 año por defectos de fábrica";

const cc = (v, t) => `<a href="https://creativecommons.org/licenses/${v}/deed.es" target="_blank" rel="noopener">${t}</a>`;
export const CRED = {
  azotea: `colectores en la azotea, Chris Olszewski, ${cc("by-sa/4.0", "CC BY-SA 4.0")}`,
  tubo: "tubo por dentro, Rebecca Schmidt, Departamento de Energía de EE. UU., dominio público",
  sala: `cuarto de tanques, Wolfmann, ${cc("by-sa/4.0", "CC BY-SA 4.0")}`,
  ducha: `mezcladora, Wiki LIC, ${cc("by-sa/4.0", "CC BY-SA 4.0")}`,
  placa: `placa plana, Ra Boe, ${cc("by-sa/3.0/de", "CC BY-SA 3.0 DE")}`,
  bomba: `bomba de calor, Nenad Stojkovic, ${cc("by/2.0", "CC BY 2.0")}`,
};

export const EQUIPOS = [
  {
    id: "presurizado", foto: "r-presurizado", ficha: "foto-presurizado", alt: "Calentador solar presurizado instalado por Grupo SOLE sobre una cubierta", galeria: [["r-pres-tanque", "Tanque y entrada de los tubos"], ["m-tubos", "Remate inferior de los tubos"], ["r-tubo-heat-pipe", "Heat pipe de cobre dentro del tubo", 1], ["v-alivio", "Válvula de alivio sobre el tanque"]], cred: [CRED.tubo], dib: "presurizado", tubos: 20, corto: "Presurizado", nombre: "Calentador solar presurizado", h1: `Calentador solar presurizado`,
    path: "/calentador-de-agua-solar-presurizado/", pdf: "/wp-content/uploads/2024/11/Calentador-de-agua-solar-presurizado.pdf",
    title: "Calentador solar de agua presurizado 100, 200 y 300 L | Grupo SOLE",
    description: "Calentador solar presurizado con tubos heat pipe: se conecta a la presión de tu red, hasta 6 bar. 100, 200 y 300 litros. Datos técnicos y cotización.",
    lema: "Conectas la red y sale agua caliente con presión.",
    para: "Casas, hoteles y empresas con agua a presión.",
    intro: "El agua se queda en el tanque y no entra a los tubos. El calor sube por varillas de cobre selladas (heat pipe), así que el equipo sigue funcionando aunque se rompa un tubo.",
    puntos: [["Hasta 6 bar", "Trabaja con la presión de la red o de tu motobomba."], ["Resiste heladas", "El agua no circula por los tubos de vacío."], ["Sigue trabajando", "Si se rompe un tubo, el agua no se sale."]],
    pasos: [["Tubo de vacío", "Recibe el sol y lo convierte en calor."], ["Heat pipe", "El líquido de la varilla se evapora y el vapor sube."], ["Bulbo", "Entrega el calor al agua del tanque y el líquido vuelve a bajar."], ["Agua fría", "Entra con la presión de la red."], ["Válvula de alivio", "Se abre si sube demasiado la presión o la temperatura."], ["Agua caliente", "Sale empujada por la misma presión."]],
    caps: ["100 L", "200 L", "300 L"], refs: ["CSP100L", "CSP200L", "CSP300L"],
    tabla: [["Tubos de vacío", "10", "20", "30"], ["Personas (guía)", "1 a 2", "3 a 4", "5 a 6"], ["Área bruta del colector", "1,55 m²", "2,99 m²", "4,45 m²"], ["Tanque, diámetro × largo", "460 × 1.078 mm", "460 × 2.063 mm", "460 × 3.047 mm"], ["Colector, largo × ancho", "1.926 × 805 mm", "1.926 × 1.555 mm", "1.926 × 2.312 mm"], ["Peso del agua, lleno", "100 kg", "200 kg", "300 kg"]],
    comun: [["Presión máxima de trabajo", "600 kPa (6 bar)"], ["Tubo de vacío", "58 mm de diámetro, vidrio de 2 mm"], ["Heat pipe", "Condensador de 14 × 70 mm"], ["Tanque interior", "Acero inoxidable grado alimenticio, 360 mm de diámetro"], ["Tanque exterior", "Acero galvanizado o inoxidable"], ["Aislamiento", "Poliuretano de 50 mm"], ["Inclinación del soporte", "20°, 25°, 30°, 38° o 45°"], ["Protección", "Válvula de presión y temperatura, cheque y ánodo de magnesio"], ["Ensayo", "Familia de equipos con certificado Solar Keymark, EN 12976-2, del fabricante"]],
    incluye: ["Tanque, tubos heat pipe y soporte", "Válvula de alivio de presión y temperatura", "Válvula cheque en la entrada", "Ánodo de magnesio"],
    opcional: ["Resistencia eléctrica de respaldo", "Controlador de temperatura", "Válvula mezcladora termostática", "Válvula reductora, si tu red supera 6 bar"],
    faqs: [["¿Necesita motobomba?", "No, si tu red ya tiene buena presión. Si el agua te llega de un tanque elevado con poca presión, puede convenirte el calentador por gravedad o una motobomba."], ["¿Funciona en días nublados y en clima frío?", "Sí, con menor rendimiento: los tubos de vacío aprovechan la radiación difusa y pierden poco calor. Para varios días nublados seguidos se recomienda una resistencia de respaldo."], ["¿Qué pasa si se rompe un tubo?", "El agua no se sale, porque no circula por los tubos. Se cambia el tubo dañado y el equipo sigue trabajando con los demás."], ["¿Cada cuánto se le hace mantenimiento?", "Una revisión al año: ánodo de magnesio, válvula de alivio, empaques, tubos y soporte."]],
  },
  {
    id: "gravedad", foto: "r-no-presurizado", ficha: "foto-no-presurizado", alt: "Dos calentadores solares no presurizados en la cubierta de un hato en Córdoba", galeria: [["r-no-presurizado-2", "Instalado en un hato de Córdoba"], ["r-aux", "Tanque auxiliar sobre el tanque principal"], ["r-soporte", "Soporte de acero inoxidable"], ["r-soporte-2", "Apoyo de los tubos en el soporte"]], dib: "gravedad", tubos: 20, corto: "No presurizado", nombre: "Calentador solar no presurizado", h1: "Calentador solar no presurizado",
    path: "/calentador-de-agua-solar-sin-presion/", pdf: "/wp-content/uploads/2024/11/Calentador-de-agua-solar-despresurizado.pdf",
    title: "Calentador solar no presurizado 100, 200 y 300 L | Grupo SOLE",
    description: "Calentador solar no presurizado, por gravedad, para casas y fincas con tanque elevado. 100, 200 y 300 litros, sin bomba ni electricidad. Datos técnicos y cotización.",
    lema: "La opción más sencilla para fincas y casas con tanque elevado.",
    para: "Fincas, cabañas y casas con tanque elevado.",
    intro: "El agua entra a los tubos, se calienta con el sol y sube sola al tanque. La gravedad la lleva hasta la ducha. No necesita bomba ni electricidad.",
    puntos: [["Sin bomba", "El agua circula sola, por diferencia de temperatura."], ["Menor costo", "Es el equipo más económico de la línea."], ["Fácil de cuidar", "Pocas piezas y repuestos sencillos."]],
    pasos: [["Agua caliente", "Se calienta en el tubo, pesa menos y sube."], ["Agua fría", "Baja del tanque al tubo y ocupa su lugar."], ["Tanque aislado", "Guarda el agua caliente para la noche."], ["Tanque auxiliar", "Su flotador repone el agua sin dar presión al equipo."], ["Tanque elevado", "Alimenta el sistema por gravedad."], ["Agua caliente a la ducha", "Baja por su propio peso."]],
    caps: ["100 L", "200 L", "300 L"], refs: ["CSG100L", "CSG200L", "CSG300L"],
    tabla: [["Tubos de vacío", "10", "20", "30"], ["Personas (guía)", "1 a 2", "3 a 4", "5 a 6"], ["Área bruta", "1,33 m²", "2,69 m²", "4,06 m²"], ["Área de apertura", "0,92 m²", "1,62 m²", "2,70 m²"], ["Medidas instalado (mm)", "990 × 1.976 × 1.342", "1.750 × 1.976 × 1.342", "2.510 × 1.976 × 1.342"], ["Tanque, diámetro × largo", "450 × 990 mm", "450 × 1.750 mm", "450 × 2.510 mm"], ["Peso del agua, lleno", "100 kg", "200 kg", "300 kg"]],
    comun: [["Presión de trabajo", "Solo gravedad. No se conecta directo a una red a presión"], ["Tubo de vacío", "58 × 1.800 mm"], ["Tanque", "Acero inoxidable (304, 201 o 316L, según pedido)"], ["Aislamiento", "Poliuretano de 50 mm"], ["Conservación del calor", "Hasta 72 horas, según el fabricante"], ["Soporte", "Aluminio o acero inoxidable 304"], ["Llenado", "Manual, con tanque auxiliar y flotador, o con controlador"]],
    incluye: ["Tanque, tubos de vacío y soporte", "Empaques de silicona", "Salida de aire (venteo)"],
    opcional: ["Tanque auxiliar con flotador", "Controlador de nivel y temperatura", "Resistencia eléctrica de respaldo", "Ánodo de magnesio", "Válvula mezcladora"],
    faqs: [["¿Lo puedo conectar a la red del acueducto?", "Directo, no: la presión puede dañar el tanque. Se instala con un tanque auxiliar con flotador, que recibe el agua de la red y la entrega sin presión."], ["¿A qué altura debe quedar?", "Por encima de los puntos de uso. Entre más alto esté, mejor sale el agua en la ducha. Lo revisamos con fotos de tu cubierta."], ["¿Qué pasa si se rompe un tubo?", "Hay que cerrar la entrada y cambiarlo pronto, porque en este equipo el agua sí circula por los tubos."], ["¿Necesita mantenimiento?", "Sí, una vez al año: limpiar sedimentos del tanque y los tubos, y revisar empaques, flotador y venteo."]],
  },
  {
    id: "precalentado", foto: "r-precalentado", ficha: "foto-precalentado", alt: "Calentador solar con el serpentín de cobre del tanque a la vista en un recuadro", galeria: [["r-serpentin", "Serpentín de cobre, dentro del tanque"], ["r-aux", "Tanque auxiliar"], ["r-soporte", "Soporte de acero inoxidable"]], dib: "precalentado", tubos: 20, corto: "Precalentado", nombre: "Calentador solar precalentado", h1: "Calentador solar precalentado",
    path: `${C}precalentado/`, pdf: "/fichas/calentador-solar-precalentado.pdf",
    title: "Calentador solar precalentado de 200 y 300 L | Grupo SOLE",
    description: "Calentador solar con serpentín de cobre: el agua de la red se calienta al instante, con presión y sin guardarse en el tanque.",
    lema: "Agua con presión que se calienta al pasar, sin quedarse guardada.",
    para: "Casas con red a presión que quieren agua siempre fresca.",
    intro: "El tanque guarda calor, no el agua que usas. El agua de la red pasa por un serpentín de cobre sumergido en el tanque caliente y llega a la ducha con la misma presión.",
    puntos: [["Agua fresca", "La que usas solo pasa por el serpentín."], ["Con presión", "La de tu red, con un tanque que trabaja sin presión."], ["Buen compañero", "Entrega agua tibia a tu calentador de gas o eléctrico, y gasta menos."]],
    pasos: [["Tubos de vacío", "Calientan el agua que llena el tanque."], ["Tanque", "Guarda el calor y trabaja sin presión."], ["Serpentín", "El agua limpia lo recorre y toma el calor."], ["Agua de la red", "Entra fría y con presión."], ["Agua caliente", "Sale con la presión de la red."], ["Tanque auxiliar", "Repone el agua que se evapora del tanque."]],
    caps: ["200 L", "300 L"], refs: [],
    tabla: [["Capacidades", "200 y 300 L"], ["Agua en todo el sistema", "Cerca de 400 L en el equipo de 300 L, entre tanque y tubos"]],
    comun: [["Serpentín", "Cobre, sumergido en el tanque"], ["Tubo de vacío", "58 × 1.800 mm, vidrio de 1,65 mm"], ["Emisividad del recubrimiento", "Menor al 8 % a 80 °C"], ["Temperatura del tanque", "55 a 95 °C en operación"], ["Presión del tanque", "Sin presión. Solo el serpentín recibe la de la red"], ["Soporte", "Acero inoxidable, aluminio o acero galvanizado"], ["Empaques", "Silicona de alta temperatura"]],
    incluye: ["Tanque con serpentín", "Tubos de vacío y soporte", "Empaques de silicona"],
    opcional: ["Tanque auxiliar de 5 a 20 L, conexión de 3/4\"", "Resistencia de 1.500 a 2.500 W, conexión de 1\"", "Ánodo de magnesio de 22 × 300 mm", "Controlador de temperatura y nivel", "Válvula mezcladora termostática"],
    faqs: [["¿En qué se diferencia del presurizado?", "En el presurizado, el agua que usas se guarda en el tanque. En el precalentado, solo pasa por el serpentín y el tanque trabaja sin presión."], ["¿Lo puedo combinar con mi calentador de gas?", "Sí. Queda antes del calentador y le entrega el agua ya tibia. Hay que confirmar que tu calentador acepte agua precalentada."], ["¿Sale siempre a la misma temperatura?", "No. Depende del calor acumulado y del caudal. Una válvula mezcladora mantiene pareja la temperatura en la ducha."]],
  },
  {
    id: "heatpipe", foto: "r-heat-pipe", ficha: "foto-heat-pipe", ref: 1, alt: "Colectores solares heat pipe en la azotea de un edificio, foto de referencia", galeria: [["r-tubo-heat-pipe", "Heat pipe de cobre dentro del tubo", 1], ["r-tanques", "Tanque de acumulación y tubería aislada", 1], ["p-control", "Controlador de temperatura", 1]], cred: [CRED.azotea, CRED.tubo, CRED.sala], dib: "heatpipe", tubos: 20, corto: "Colector heat pipe", nombre: "Colector solar heat pipe", h1: "Colector solar heat pipe",
    path: `${C}colector-heat-pipe/`, pdf: "/fichas/colector-solar-heat-pipe.pdf",
    title: "Colector solar heat pipe y sistema completo | Grupo SOLE",
    description: "Colector solar heat pipe para hoteles, industria y piscinas, con todo lo que necesita: tanque, bomba, controlador, vaso de expansión y válvulas.",
    lema: "El motor solar de los proyectos grandes, con todo lo que lo rodea.",
    para: "Hoteles, industria, hatos, piscinas y edificios.",
    intro: "Es solo el captador: no trae tanque. Se conecta a un tanque que puede estar en el cuarto de máquinas, y se suman colectores hasta cubrir la demanda. Nosotros entregamos el sistema completo.",
    puntos: [["Crece contigo", "Se suman colectores según el consumo."], ["Menos peso en la cubierta", "El tanque puede ir en el piso."], ["Hasta 6 bar", "Trabaja en circuito cerrado y a presión."]],
    pasos: [["Colector heat pipe", "Pasa el calor del sol al fluido que recorre el cabezal."], ["Ida caliente, con purgador", "Lleva el calor al tanque. El purgador saca el aire."], ["Tanque con serpentín", "Guarda el agua caliente de uso."], ["Bomba circuladora", "Mueve el fluido entre el colector y el tanque."], ["Controlador diferencial", "Prende la bomba cuando el colector está más caliente que el tanque."], ["Vaso de expansión", "Absorbe el fluido que se dilata."], ["Válvula de seguridad", "Protege el circuito si sube la presión."]],
    caps: ["10 tubos", "15 tubos", "20 tubos", "30 tubos"], refs: ["CHP10", "CHP15", "CHP20", "CHP30"],
    tabla: [["Área bruta", "1,55 m²", "2,27 m²", "2,99 m²", "4,45 m²"], ["Largo", "1.926 mm", "1.926 mm", "1.926 mm", "1.926 mm"], ["Ancho", "805 mm", "1.180 mm", "1.555 mm", "2.312 mm"]],
    comun: [["Presión máxima de trabajo", "600 kPa (6 bar)"], ["Tubo y cabezal", "Tubos de vacío con heat pipe de cobre y cabezal de cobre"], ["Aislamiento del cabezal", "Lana de roca"], ["Aumento por paso", "5 a 10 °C, según caudal y radiación"], ["Montaje", "Tubos enchufables, que se cambian sin vaciar el sistema"], ["Vida útil estimada", "Más de 15 años, según el fabricante"]],
    incluye: ["Cabezal aislado", "Tubos de vacío con heat pipe", "Soporte para cubierta plana o inclinada"],
    adic: [
      ["Guardar el calor", [["Tanque con serpentín", "Acumula el agua caliente. Se calcula con el consumo diario."], ["Resistencia o caldera de respaldo", "Cubre días nublados y picos de consumo."], ["Ánodo de magnesio", "Protege el tanque de la corrosión."]]],
      ["Mover el calor", [["Bomba circuladora solar", "Mueve el fluido entre el colector y el tanque."], ["Controlador diferencial con sondas", "Decide cuándo prender y apagar la bomba."], ["Tubería de cobre aislada", "El aislamiento debe resistir más de 150 °C y el sol."], ["Agua tratada o glicol", "Con glicol si hay riesgo de heladas."]]],
      ["Proteger el sistema", [["Válvula de seguridad del circuito", "Sin ninguna llave de corte entre ella y el colector."], ["Vaso de expansión solar", "Absorbe la dilatación del fluido."], ["Válvula de presión y temperatura", "Protege el tanque."], ["Válvula cheque", "Evita que el tanque se enfríe de noche."], ["Purgador de aire", "En el punto más alto, para alta temperatura."]]],
      ["Operar y medir", [["Válvulas de corte, llenado y drenaje", "Permiten revisar el sistema por partes."], ["Válvula mezcladora termostática", "Evita quemaduras en duchas y grifos."], ["Manómetro y termómetros", "Muestran si el sistema trabaja bien."]]],
    ],
    faqs: [["¿Puedo comprar solo el colector?", "Sí. Antes revisamos tu tanque, tu bomba y tus válvulas, porque un colector sin las protecciones correctas puede sobrecalentarse."], ["¿Cuántos colectores necesito?", "Depende de los litros por día, la temperatura que buscas, la temperatura del agua fría y la radiación del sitio. Con esos datos hacemos el cálculo."], ["¿Sirve para piscinas?", "Sí. Se usa un intercambiador para que el agua con cloro no pase por el colector."], ["¿Qué pasa si se va la luz?", "La bomba se detiene y el colector se calienta. Por eso el vaso de expansión y la válvula de seguridad son obligatorios."]],
  },
  {
    id: "baja", foto: "r-colector-no-presurizado", ficha: "foto-colector-no-presurizado", ref: 1, alt: "Colectores solares no presurizados en una azotea de Bogotá", galeria: [["r-baja-detalle", "Cabezal y entrada de los tubos", 1], ["p-mariposa-campo", "Montaje en campo", 1]], dib: "baja", tubos: 20, corto: "Colector no presurizado", nombre: "Colector solar no presurizado", h1: "Colector solar no presurizado",
    path: `${C}colector-sin-presion/`, pdf: "/fichas/colector-solar-sin-presion.pdf",
    title: "Colector solar no presurizado para gran volumen | Grupo SOLE",
    description: "Colector solar de tubos de vacío no presurizado, para calentar grandes volúmenes en hoteles, colegios, fábricas y piscinas con tanque abierto.",
    lema: "Mucha agua caliente, con una inversión menor por litro.",
    para: "Hoteles, colegios, fábricas y piscinas con tanque abierto.",
    intro: "Un cabezal de acero inoxidable reparte el agua por los tubos de vacío. Varios módulos calientan juntos un tanque abierto. Es la forma sencilla de calentar volúmenes grandes a baja presión.",
    puntos: [["Por módulos", "Se instalan en filas y se amplían después."], ["Acero inoxidable", "Cabezal interior en SS304."], ["Gran volumen", "Para consumos que un calentador de 300 L no cubre."]],
    pasos: [["Colector", "El agua entra a los tubos y se calienta con el sol."], ["Salida caliente", "Lleva el agua al tanque."], ["Tanque abierto aislado", "Acumula el volumen caliente, sin presión."], ["Bomba", "Mueve el agua cuando el tanque no está por encima del colector."], ["Controlador", "Prende la bomba según la temperatura."], ["Flotador", "Repone el agua fría que se consume."]],
    caps: ["Módulo"], refs: ["CBP"],
    tabla: [["Volumen que calienta", "40 a 600 L por módulo, según tamaño"], ["Diseño", "Vertical a un lado u horizontal a ambos lados"]],
    comun: [["Tubo de vacío", "58 × 1.800 mm, borosilicato 3.3"], ["Cabezal interior", "Acero inoxidable SS304-2B"], ["Cubierta exterior", "Acero pintado o inoxidable"], ["Aislamiento", "Poliuretano"], ["Soporte", "Acero inoxidable o galvanizado"], ["Presión de trabajo", "Sin presión, con tanque abierto o venteado"]],
    incluye: ["Cabezal aislado", "Tubos de vacío y empaques", "Soporte"],
    adic: [["Lo que necesita para funcionar", [["Tanque abierto aislado", "Del volumen que pide tu consumo."], ["Venteo o respiradero", "Siempre abierto, para que no se acumule presión."], ["Flotador", "Repone el agua fría."], ["Bomba y controlador", "Cuando el tanque no puede ir por encima."], ["Válvulas de corte y drenaje", "Para limpiar por módulos."], ["Bomba de presión hacia la red", "Si las duchas necesitan más presión."]]]],
    faqs: [["¿En qué se diferencia del colector heat pipe?", "Aquí el agua entra a los tubos y no puede haber presión. En el heat pipe, el agua no entra a los tubos y el circuito trabaja hasta 6 bar."], ["¿Puede trabajar sin bomba?", "Sí, si el tanque queda por encima del colector y cerca. Si no, se usa una bomba con controlador."], ["¿Qué pasa si se rompe un tubo?", "Ese módulo pierde agua. Por eso instalamos válvulas de corte, para cerrarlo y cambiar el tubo."]],
  },
];

export const VALVULAS = [
  ["v-alivio", "Alivio de presión y temperatura", "Se abre sola si el tanque pasa la presión o la temperatura segura. Nunca se tapa ni se reemplaza por un tapón.", "Conexión de 1/2\" o 3/4\". Presión de 0,5 a 1,0 MPa, según equipo.", ["Presurizado"]],
  ["v-seguridad", "De seguridad", "Descarga el fluido si sube la presión del circuito cerrado.", "Sin ninguna llave de corte entre ella y el colector.", ["Colector heat pipe"]],
  ["r-mezcladora", "Mezcladora termostática", "Mezcla agua fría y caliente para que la ducha salga pareja y sin riesgo de quemaduras.", "Se gradúa a mano.", ["Todos"]],
  ["v-cheque", "Cheque o antirretorno", "Deja pasar el agua en un solo sentido. Evita que el agua caliente se devuelva a la red.", "En la entrada de agua fría.", ["Presurizado", "Precalentado", "Colectores"]],
  ["v-corte", "De corte (bola)", "Cierra el paso para revisar el equipo sin dejar la casa sin agua.", "En la entrada y la salida. Nunca antes de una válvula de alivio.", ["Todos"]],
  ["v-solenoide", "Solenoide", "El controlador la abre y la cierra para llenar el tanque a la hora que quieras.", "Funciona con controlador.", ["No presurizado"]],
  ["v-flotador", "De flotador", "Llena el tanque auxiliar y cierra cuando llega al nivel.", "Va dentro del tanque auxiliar.", ["No presurizado", "Precalentado"]],
  ["v-purgador", "Purgador de aire", "Saca el aire que se acumula en la tubería y frena el agua.", "En el punto más alto del circuito.", ["Colectores"]],
];
export const VALVULAS_MAS = [["Reductora de presión", "Baja la presión cuando la red o la motobomba superan lo que aguanta el equipo. Obligatoria si la red pasa de 6 bar."], ["Rompe vacío", "Deja entrar aire cuando se vacía el tanque, para que no se deforme."]];
export const ACCESORIOS = [["a-heat-pipe", "Tubos con heat pipe", "Repuesto de 58 × 1.800 mm para equipos presurizados."], ["m-tubos", "Tubos de vacío", "Repuesto de 58 × 1.800 mm para equipos no presurizados."], ["r-soporte", "Soportes", "Para cubierta plana, inclinada o teja."], ["r-tanques", "Tanques de acumulación", "Con o sin serpentín, para colectores."], ["r-serpentin", "Serpentines", "De cobre, para equipos precalentados."], ["p-control", "Controladores", "Temperatura, nivel, hora de llenado y resistencia."]];
export const ACCESORIOS_MAS = [["Resistencias eléctricas", "Respaldo de 1.500 a 2.500 W."], ["Ánodos de magnesio", "Protegen el tanque. Se revisan cada año."], ["Tanques auxiliares", "De 5 a 20 L, con flotador."], ["Empaques y tapas", "Silicona de alta temperatura."]];

export const PISCINA = {
  path: "/climatizacion-solar-de-piscinas/",
  pasos: [["Colector de polipropileno", "El sol calienta el agua de la piscina a su paso."], ["Subida", "El agua ya filtrada va al techo."], ["Bomba", "Muchas veces sirve la misma del filtro."], ["Filtro", "Limpia el agua antes de llegar al colector."], ["Controlador", "Manda el agua al colector solo cuando hay calor que ganar."], ["Retorno tibio", "Devuelve el agua a la piscina."], ["Piscina con manta", "La manta térmica guarda el calor en la noche."]],
  tecs: [
    ["p-polipropileno-techo", "Polipropileno", "El más usado en piscinas. El agua con cloro pasa directo por el colector.", "Clima cálido y templado", true],
    ["p-mariposa-campo", "Mariposa", "Tubos de vacío a ambos lados de un cabezal. Rinde más por metro cuadrado.", "Clima frío o poco espacio"],
    ["r-heat-pipe", "Heat pipe", "Circuito cerrado con intercambiador. Sirve también para duchas y jacuzzi.", "Piscina y agua caliente a la vez"],
    ["r-placa", "Placa plana", "Panel con vidrio, resistente y de larga vida.", "Cubiertas a la vista"],
    ["r-bomba", "Bomba de calor", "Toma calor del aire con electricidad. Es el respaldo del sistema solar.", "Temperatura fija todo el año"],
  ],
  faqs: [["¿Cuántos colectores necesita mi piscina?", "Como guía, el área de colectores va de la mitad al total del área de la piscina. Depende del clima, el viento, la temperatura que buscas y si usas manta térmica."], ["¿Sirve la bomba que ya tengo?", "En muchos casos sí. Revisamos su potencia, la altura del techo y la distancia para confirmarlo."], ["¿Por qué recomiendan la manta térmica?", "Porque una piscina pierde la mayor parte del calor por evaporación, sobre todo de noche. Con manta se necesitan menos colectores."], ["¿Funciona en clima frío?", "Sí, con tubos de vacío y manta. Si quieres una temperatura fija todo el año, se agrega una bomba de calor."]],
};
