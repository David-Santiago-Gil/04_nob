let salon = "A1";
let salonasignado;

switch (salon) {
    case "A1":
        salonasignado = "Matemáticas"; 
        break;
    case "B2":
        salonasignado = "Ciencias";
        break;
    case "C3":
        salonasignado = "Historia";
        break;
    case "D4":
        salonasignado = "Arte";
        break;
    case "E5":
        salonasignado = "Educación Física";
        break;
    default:
        salonasignado = "Salón no asignado";
}
console.log("El salón asignado es: " + salonasignado);