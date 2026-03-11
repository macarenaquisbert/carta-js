function generarCarta(){

const numeros = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

const palos = ["♥","♦","♣","♠"];

let numeroRandom = numeros[Math.floor(Math.random()*numeros.length)];
let paloRandom = palos[Math.floor(Math.random()*palos.length)];

return [numeroRandom, paloRandom];

}
// Muestra la carta en el DOM
function mostrarCarta(numero, palo){

document.querySelector("#numero").textContent = numero;

document.querySelector("#palo-arriba").textContent = palo;
document.querySelector("#palo-abajo").textContent = palo;

cambiarColor(palo);

}
// cambia de color 
function cambiarColor(palo){

if (palo === "♥" || palo === "♦"){

document.querySelector("#palo-arriba").style.color = "red";
document.querySelector("#palo-abajo").style.color = "red";

    } else {

    document.querySelector("#palo-arriba").style.color = "black";
    document.querySelector("#palo-abajo").style.color = "black";

    }

}

let carta = generarCarta();// llama a la función que genera una carta al azar
 // muestra la carta en el DOM usando el numero y el palo
mostrarCarta(carta[0], carta[1]); // carta[0] es el numero y carta[1] es el palo

