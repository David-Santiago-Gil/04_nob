function saludar() {
  // función sin parámetros que devuelve un string
  return '¡Hola desde una función!';
}
function sumar(a,b) {
  // función que recibe parámetros y devuelve suma
  return a + b;
}
const out = `saludar(): ${saludar()}\nsumar(4,6): ${sumar(4,6)}`;
console.log(out);
