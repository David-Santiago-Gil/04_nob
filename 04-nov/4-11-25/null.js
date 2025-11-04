const texto = "Hola";
const numero = 123.45;
const booleano = true;
let indefinido;
const nulo = null; // typeof null es 'object' por compatibilidad histórica
const salida = [
  `texto (${typeof texto}): ${texto}`,
  `numero (${typeof numero}): ${numero}`,
  `booleano (${typeof booleano}): ${booleano}`,
  `indefinido (${typeof indefinido}): ${indefinido}`,
  `nulo (${typeof nulo}): ${nulo}`
].join('\n');
console.log(salida);
