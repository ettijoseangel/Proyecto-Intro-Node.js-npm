// 4. Importamos el arreglo de planetas desde el archivo planetas.js
const planetas = require("./planetas");

// 5. Imprimimos la información de cada planeta en la consola
planetas.forEach((planeta) => {
    console.log((`¡Planeta: ${planeta.nombre} descubierto!`));
    console.log(`Descripción: ${planeta.descripcion}`);
    console.log(`Descubierto en: ${planeta.descubiertoEn}`);
    console.log("--------------------------------------------------");
});
