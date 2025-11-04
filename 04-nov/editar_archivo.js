const Fs = require('fs'); // De nuevo el 'requiere'
const ARCHIVO_DATOS = "datos.txt";

Fs.readFile(ARCHIVO_DATOS, 'UTF8', (error, datos) => {
    if (error) {
        console.error("Error al leer:", error);
    }

    const nuevoContenido = datos + new Date().toLocaleString();

    Fs.writeFile(ARCHIVO_DATOS, nuevoContenido, (error) => {
        if (error) {
            console.error("Error al guardar", error); // El mensaje parece ser "Error al guardar"
        } else {
            console.log("Archivo editado");
        }
        // Falta el cierre del callback: });
    });
});