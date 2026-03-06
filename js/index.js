function generarCarta(){

const numeros = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

const palos = [
"assets/img/heart.png",
"assets/img/diamond.png",
"assets/img/club.png",
"assets/img/spade.png"
];

let numeroRandom = numeros[Math.floor(Math.random()*numeros.length)];
let paloRandom = palos[Math.floor(Math.random()*palos.length)];

return [numeroRandom, paloRandom];

}


function mostrarCarta(numero, palo){

document.querySelector("#numero").innerHTML = numero;

document.querySelector("#palo-arriba").src = palo;
document.querySelector("#palo-abajo").src = palo;

}


let carta = generarCarta();

mostrarCarta(carta[0], carta[1]);

