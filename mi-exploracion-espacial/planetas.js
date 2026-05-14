// 1. Definimos un arreglo de objetos para representar los planetas del sistema solar

// const planetas = [
//   {
//     nombre: "Titán",
//     descripcion: "La luna más grande de Saturno, con lagos de metano.",
//     descubiertoEn: "1655",
//   },
//   {
//     nombre: "Próxima Centauri b",
//     descripcion: "Un exoplaneta rocoso en la zona habitable de su estrella.",
//     descubiertoEn: "2016",
//   },
//   {
//     nombre: "Kepler-22b",
//     descripcion: "Un exoplaneta que podría tener océanos de agua líquida.",
//     descubiertoEn: "2011",
//   },
//   {
//     nombre: "Gliese 581g",
//     descripcion: "Un exoplaneta potencialmente habitable en la constelación de Libra.",
//     descubiertoEn: "2010",
//   },
//   {
//     nombre: "TRAPPIST-1e",
//     descripcion: "Un exoplaneta terrestre en la zona habitable de su estrella.",
//     descubiertoEn: "2017",
//   },
//   {
//     nombre: "Kepler-442b",
//     descripcion: "Un exoplaneta rocoso en la zona habitable de su estrella.",
//     descubiertoEn: "2014",
//   },
//   {
//     nombre: "LHS 1140b",
//     descripcion: "Un exoplaneta rocoso en la zona habitable de su estrella.",
//     descubiertoEn: "2017",
//   }
// ];

// Bonus: Nuevos planetas con nuevas propiedades
const planetas = [
  {
    nombre: "Titán",
    descripcion: "La luna más grande de Saturno, con una atmósfera densa y lagos de metano líquido.",
    descubiertoEn: "1655",
    tipo: "Satélite Natural",
    imagen: "https://images-assets.nasa.gov/image/PIA08137/PIA08137~thumb.jpg",
    coordenadasEstelares: { ra: "13h 03m", dec: "-11° 15'" } // Referencia relativa a Saturno
  },
  {
    nombre: "Próxima Centauri b",
    descripcion: "El exoplaneta más cercano a nuestro sistema solar, orbitando en la zona habitable.",
    descubiertoEn: "2016",
    tipo: "Exoplaneta Rocoso",
    imagen: "https://exoplanets.nasa.gov/system/resources/detail_files/1316_Proxima_b_render_final.jpg",
    coordenadasEstelares: { ra: "14h 29m", dec: "-62° 40'" }
  },
  {
    nombre: "Kepler-22b",
    descripcion: "Conocido como el 'gemelo de la Tierra', podría albergar océanos de agua líquida.",
    descubiertoEn: "2011",
    tipo: "Súper-Tierra",
    imagen: "https://exoplanets.nasa.gov/system/resources/detail_files/1593_Kepler-22b_Artistic_Concept.jpg",
    coordenadasEstelares: { ra: "19h 16m", dec: "+47° 53'" }
  },
  {
    nombre: "TRAPPIST-1e",
    descripcion: "Uno de los siete planetas terrestres que orbitan una enana ultrafría.",
    descubiertoEn: "2017",
    tipo: "Planeta Terrestre",
    imagen: "https://www.nasa.gov/wp-content/uploads/2018/02/trappist-1e-artistconcept.jpg",
    coordenadasEstelares: { ra: "23h 06m", dec: "-05° 02'" }
  },
  {
    nombre: "HD 189733 b",
    descripcion: "Un 'Júpiter caliente' donde llueve vidrio lateralmente debido a vientos de 7,000 km/h.",
    descubiertoEn: "2005",
    tipo: "Gigante Gaseoso",
    imagen: "https://exoplanets.nasa.gov/system/resources/detail_files/1570_HD_189733b_Artistic_Concept.jpg",
    coordenadasEstelares: { ra: "20h 00m", dec: "+22° 42'" }
  },
  {
    nombre: "K2-18b",
    descripcion: "Un exoplaneta en la zona habitable donde se ha detectado vapor de agua en la atmósfera.",
    descubiertoEn: "2015",
    tipo: "Sub-Neptuno",
    imagen: "https://hubblesite.org/files/live/sites/hubble/files/home/science/exoplanets/_images/K2-18b-illustration.jpg",
    coordenadasEstelares: { ra: "11h 30m", dec: "+07° 35'" }
  },
  {
    nombre: "Mars", // Bonus: Nuestro vecino
    descripcion: "El planeta rojo, objetivo principal de la futura colonización humana.",
    descubiertoEn: "Antigüedad",
    tipo: "Planeta Terrestre",
    imagen: "https://images-assets.nasa.gov/image/PIA04379/PIA04379~thumb.jpg",
    coordenadasEstelares: { ra: "Variable", dec: "Variable" }
  }
];

// 2. Exportamos el arreglo de planetas para que pueda ser utilizado en otros archivos

module.exports = planetas;
