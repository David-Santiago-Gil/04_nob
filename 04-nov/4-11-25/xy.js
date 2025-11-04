// Ejercicio 5 - Comparaciones y operadores lógicos
let x = 5;
let y = "5";
const salida = [
  `x == y -> ${x == y}   // compara valores (no recomendado)`,
  `x === y -> ${x === y}  // compara valor y tipo (recomendado)`,
  `x > 3 -> ${x > 3}`,
  `x <= 10 -> ${x <= 10}`,
  `true && false -> ${true && false}`,
  `true || false -> ${true || false}`
].join('\n');
console.log(salida);
