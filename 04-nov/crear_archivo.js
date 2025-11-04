const Fs = require('fs');

const ARCHIVO_DATOS = "datos.txt";

Fs.writeFile(ARCHIVO_DATOS, "hola como estas esta es la primera parte de una apliacion completa", (err) => {
    // Esto es un manejador de errores (callback)
    err ? console.error(err) : console.log("Archivo creado");
});