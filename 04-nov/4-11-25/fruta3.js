//Agrega un elemento al final de un arreglo usando el método push.
const fruta = ["wuanabana", "pera", "uva", "melon"];

fruta.push("kiwi");
console.log(fruta);

//Elimina el último elemento de un arreglo usando el método pop.
fruta.pop(3);
console.log(fruta);

//Agregar al inicio
fruta.unshift("fresa");
console.log(fruta);

//Quitar al inicio
fruta.shift(0);
console.log(fruta);

//Tamaño del arreglo
console.log(fruta.length)