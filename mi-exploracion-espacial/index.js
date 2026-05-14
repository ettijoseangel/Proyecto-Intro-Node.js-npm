// 4. Importamos el arreglo de planetas desde el archivo planetas.js
const planetas = require("./planetas");

// Bonus: Importamos la librería cowsay para un mensaje divertido
const cowsay = require("cowsay");


console.log("--- INICIANDO REPORTE ESTELAR ---\n");

// 5. Imprimimos la información de cada planeta en la consola
planetas.forEach((planeta) => {
    // Bonus: Usamos cowsay para un mensaje divertido sobre cada planeta
    const mensajeVaca = cowsay.say({
        text: `¡He detectado el planeta ${planeta.nombre}!\nCoordenadas: ${planeta.coordenadasEstelares.ra}, ${planeta.coordenadasEstelares.dec}`,
        e: "oO", // Los ojos de la vaca
        T: "U " // La lengua de la vaca
    });
    console.log(mensajeVaca);
    // console.log((`¡Planeta: ${planeta.nombre} descubierto!`));
    console.log(`Descripción: ${planeta.descripcion}`);
    console.log(`Descubierto en: ${planeta.descubiertoEn}`);
    console.log("--------------------------------------------------");
});
