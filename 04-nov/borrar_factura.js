const fs = require('fs');
const ARCHIVO = "factura_temp.txt";

console.log("\n[2. ELIMINACIÓN] Intentando borrar la factura...");

fs.unlink(ARCHIVO, (err) => {
    // Código de la pizarra: if (err) throw err; console.log("Archivo eliminado");
    if (err) {
        // En un programa real, mejor mostrar el error que 'throw'
        console.error("\x1b[31m[ERROR]\x1b[0m No se pudo eliminar la factura (quizás ya no existe):", err.message);
    } else {
        console.log("\x1b[32m[ÉXITO]\x1b[0m Factura 'factura_temp.txt' eliminada. ¡Adiós papel!");
    }
});