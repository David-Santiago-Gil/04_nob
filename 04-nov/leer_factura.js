const fs = require('fs');
const ARCHIVO = "factura_temp.txt";

// *Asume que 'contenidoEditado' proviene del Bloque 3
const contenidoEditado = "Factura base...\n-- SELLO DE AUDITORÍA --\nProcesado el: [Fecha y Hora Actual]"; 

console.log("\n[4. RE-ESCRITURA] Intentando guardar la factura editada...");

fs.writeFile(ARCHIVO, contenidoEditado, (error) => {
    // Código de la pizarra: if(error){...} else {... console.log("Archivo editado")}
    if (error) {
        console.error("\x1b[31m[ERROR]\x1b[0m Error al guardar la edición:", error.message);
    } else {
        console.log("\x1b[32m[ÉXITO]\x1b[0m Factura editada y guardada con el sello de auditoría.");
    }
});