let VAR1 = true; 
let VAR2 = false; 

if (VAR1 &&VAR2===true){
    console.log ("Ambos son verdaderos");
}

else if (VAR1 || VAR2===true){
    console.log ("Al menos uno es verdadero");
}

else {
    console.log ("Ninguno es verdadero");
}