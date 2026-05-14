//** Librerias y módulos necesarios para la exploración espacial **//
// 4. Importamos el arreglo de planetas desde el archivo planetas.js
const planetas = require("./planetas");

// Bonus: Importamos la librería cowsay para un mensaje divertido
const cowsay = require("cowsay");

// Bonus: Importamos chalk para colorear la salida en la consola
const chalk = require("chalk");

// console.log("--- INICIANDO REPORTE ESTELAR ---\n");

// // 5. Imprimimos la información de cada planeta en la consola
// planetas.forEach((planeta) => {
//     // Bonus: Usamos cowsay para un mensaje divertido sobre cada planeta
//     const mensajeVaca = cowsay.say({
//         text: `¡He detectado el planeta ${planeta.nombre}!\nCoordenadas: ${planeta.coordenadasEstelares.ra}, ${planeta.coordenadasEstelares.dec}`,
//         e: "oO", // Los ojos de la vaca
//         T: "U " // La lengua de la vaca
//     });
//     console.log(mensajeVaca);
//     // console.log((`¡Planeta: ${planeta.nombre} descubierto!`));
//     console.log(`Descripción: ${planeta.descripcion}`);
//     console.log(`Descubierto en: ${planeta.descubiertoEn}`);
//     console.log("--------------------------------------------------");
// });

console.log(
  chalk.black.bgCyan.bold("\n SISTEMA DE MONITOREO DE EXOPLANETAS v1.0 \n"),
);
planetas.forEach((planeta) => {
  // Definimos el color segun sea el tipo de planeta
  let colorPlaneta;
  if (planeta.tipo === "Exoplaneta Rocoso") colorPlaneta = chalk.green.bold;
  else if (planeta.tipo === "Gigante Gaseoso") colorPlaneta = chalk.red.bold;
  else colorPlaneta = chalk.blue.bold;
  const mensajeVaca = cowsay.say({
    text: `¡He detectado el planeta ${planeta.nombre}!\nCoordenadas: ${planeta.coordenadasEstelares.ra}, ${planeta.coordenadasEstelares.dec}`,
    e: "oO", // Los ojos de la vaca
    T: "U ", // La lengua de la vaca
  });
  console.log(mensajeVaca);
  // console.log((`¡Planeta: ${planeta.nombre} descubierto!`));
  console.log(`${chalk.yellow("◈ Descripción:")} ${planeta.descripcion}`);
  console.log(`${chalk.magenta("◈ Descubrimiento:")} ${planeta.descubiertoEn}`);
  console.log(
    `${chalk.cyan("◈ Coordenadas:")} RA: ${planeta.coordenadasEstelares.ra} | Dec: ${planeta.coordenadasEstelares.dec}`,
  );
  console.log(`${chalk.white("◈ Tipo:")} ${colorPlaneta(planeta.tipo)}`);
  console.log(
    chalk.gray("--------------------------------------------------\n"),
  );
});
