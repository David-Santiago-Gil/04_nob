const Fs = require('fs');
const ARCHIVO_DATOS = "datos.txt";

Fs.unlink(ARCHIVO_DATOS, (err) => {
    if (err) throw err;
    console.log("Archivo eliminado");
});