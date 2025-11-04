let nivel = 4;
let nivelactual;

switch (nivel) {
    case 1:
        nivelactual = "Nivel Básico";  
        break;
    case 2:
        nivelactual = "Nivel Intermedio";
        break;
    case 3:
        nivelactual = "Nivel Avanzado";
        break;
    case 4:
        nivelactual = "Nivel Experto";
        break;
    case 5:
        nivelactual = "Nivel Maestro";
        break;
    default:
        nivelactual = "Nivel no reconocido";
}
console.log("El nivel actual es: " + nivelactual);