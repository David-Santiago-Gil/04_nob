const fs = require('fs');
const ARCHIVO = "factura_temp.txt";

console.log("\n[3. LECTURA Y EDICIÓN] Intentando leer la factura...");

fs.readFile(ARCHIVO, 'UTF8', (error, datos) => {
    // Manejo de error de la pizarra: if (error) { console.error("Error al leer:", error); }
    if (error) {
        console.error("\x1b[31m[ERROR]\x1b[0m Error al leer el archivo (¿existe?):", error.message);
        return;
    }
    
    // Creación del nuevo contenido (Pizarra 4: datos + new Date().toLocaleString())
    const marcaDeTiempo = `\n-- SELLO DE AUDITORÍA --\nProcesado el: ${new Date().toLocaleString()}`;
    const nuevoContenido = datos + marcaDeTiempo;

    console.log("\x1b[36m[ÉXITO]\x1b[0m Contenido leído y modificado con la fecha:");
    console.log(`\n${nuevoContenido}\n`);

    // El siguiente paso sería el Bloque 4
    // re-escribir(nuevoContenido); 
});