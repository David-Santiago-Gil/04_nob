const fs = require('fs');
const ARCHIVO = "factura_temp.txt";
const TASA_IVA = 0.19;

// Contenido de la factura (adaptado del ejemplo anterior)
function generarContenidoInicial() {
    // ... cálculos y formato ...
    return `*** FACTURA INICIAL ***\nCliente: John Doe\nTotal: ${10000 * (1 + TASA_IVA)}\n`;
}

console.log("[1. ESCRITURA] Intentando crear la factura...");

fs.writeFile(ARCHIVO, generarContenidoInicial(), (err) => {
    // Código de la pizarra: err ? console.error(err) : console.log("Archivo creado");
    if (err) {
        console.error("\x1b[31m[ERROR]\x1b[0m Fallo al escribir:", err.message);
    } else {
        console.log("\x1b[32m[ÉXITO]\x1b[0m Factura 'factura_temp.txt' creada.");
    }
});