const fs = require('fs'); // Módulo fs, corregido de 'requiere'

// ===============================================
// 🛒 DATOS DE LA SUPER FACTURA 🛒
// ===============================================
const TASA_IVA = 0.19; // 19%
const SUPER_CLIENTE = "Capitán América";
const EMPRESA = "Super Mercado La Esquina Feliz S.A.S.";
const ARCHIVO_FACTURA = "factura.txt"; // Nombre del archivo a guardar

const productos = [
    { descripcion: "Pan integral (x12)", cantidad: 2, precio_unitario: 5000 },
    { descripcion: "Leche Entera (L)", cantidad: 3, precio_unitario: 3200 },
    { descripcion: "Cafe molido (500g)", cantidad: 1, precio_unitario: 18900 }
];

// ===============================================
// 🧮 FUNCIONES DE CÁLCULO 🧮
// ===============================================

function calcularLinea(item) {
    const subtotal = item.cantidad * item.precio_unitario;
    return { ...item, subtotal };
}

function formatoMoneda(numero) {
    // Para simplificar el guardado en archivo, no usamos el símbolo de color ANSI
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(numero);
}

// ===============================================
// 📝 FUNCIÓN PARA GUARDAR EN ARCHIVO (Basado en la Pizarra 1) 📝
// ===============================================

function guardarFacturaEnArchivo(contenido) {
    // fs.writeFile(ARCHIVO_DATOS, "Hola mundo", (err) => { ... })
    // Adaptado para guardar la factura

    fs.writeFile(ARCHIVO_FACTURA, contenido, (err) => {
        if (err) {
            // Manejo de error de la pizarra: console.error(err)
            console.error("\x1b[31m[ERROR FS]\x1b[0m No se pudo crear el archivo:", err.message);
        } else {
            // Mensaje de éxito de la pizarra: console.log("Archivo creado")
            console.log(`\x1b[32m[ÉXITO FS]\x1b[0m La factura se guardó como: ${ARCHIVO_FACTURA}`);
        }
    });
}


// ===============================================
// 🎨 FUNCIÓN PRINCIPAL DE IMPRESIÓN Y GUARDADO 🎨
// ===============================================

function generarFactura() {
    const productosCalculados = productos.map(calcularLinea);
    const subtotal_general = productosCalculados.reduce((acc, item) => acc + item.subtotal, 0);
    const iva_general = subtotal_general * TASA_IVA;
    const total_a_pagar = subtotal_general + iva_general;

    // --- 1. Generación del contenido para CONSOLA (con colores) ---
    const cabeceraConsola = `\x1b[36m====================================================\x1b[0m\n` +
        `\x1b[1m\x1b[33m${EMPRESA}\x1b[0m\n` +
        `Cliente: ${SUPER_CLIENTE}\n` +
        `Fecha: ${new Date().toLocaleDateString('es-CO')}\n` +
        `\x1b[36m====================================================\x1b[0m`;

    const detalleConsola = productosCalculados.map(item => {
        const cant = String(item.cantidad).padEnd(5);
        const desc = item.descripcion.padEnd(25);
        const precio = formatoMoneda(item.precio_unitario).padStart(8);
        const subt_linea = formatoMoneda(item.subtotal).padStart(10);
        return `${cant} | ${desc} | ${precio} | ${subt_linea}`;
    }).join('\n');

    const resumenConsola = `\n\x1b[36m----------------------------------------------------\x1b[0m\n` +
        `Subtotal (Base):                  ${formatoMoneda(subtotal_general).padStart(15)}\n` +
        `\x1b[32mIVA (${TASA_IVA * 100}%):\x1b[0m                 ${formatoMoneda(iva_general).padStart(15)}\n` +
        `\x1b[35mTOTAL A PAGAR:\x1b[0m                     \x1b[1m\x1b[35m${formatoMoneda(total_a_pagar).padStart(15)}\x1b[0m\n` +
        `\x1b[36m====================================================\x1b[0m\n` +
        `\x1b[3m¡Gracias por su Super Compra!\x1b[0m`;

    // --- 2. Impresión a la CONSOLA ---
    console.log(cabeceraConsola);
    console.log("CANT. | DESCRIPCIÓN               | V. UNIT. | SUBT. LÍNEA");
    console.log("------|---------------------------|----------|------------");
    console.log(detalleConsola);
    console.log(resumenConsola);


    // --- 3. Generación del contenido para ARCHIVO (sin colores) ---
    const contenidoArchivo = `*** FACTURA DE VENTA ***\n` +
        `Empresa: ${EMPRESA}\n` +
        `Cliente: ${SUPER_CLIENTE}\n` +
        `Fecha: ${new Date().toLocaleDateString('es-CO')}\n\n` +
        `CANT. | DESCRIPCIÓN               | V. UNIT. | SUBT. LÍNEA\n` +
        productosCalculados.map(item =>
            `${String(item.cantidad).padEnd(5)} | ${item.descripcion.padEnd(25)} | ${formatoMoneda(item.precio_unitario).padStart(8)} | ${formatoMoneda(item.subtotal).padStart(10)}`
        ).join('\n') +
        `\n\n--------------------------------------------\n` +
        `Subtotal (Base):     ${formatoMoneda(subtotal_general).padStart(15)}\n` +
        `IVA (${TASA_IVA * 100}%):        ${formatoMoneda(iva_general).padStart(15)}\n` +
        `TOTAL A PAGAR:       ${formatoMoneda(total_a_pagar).padStart(15)}\n` +
        `******************************************\n`;

    // --- 4. Guardar la factura en ARCHIVO ---
    guardarFacturaEnArchivo(contenidoArchivo);
}

// Ejecución
generarFactura();