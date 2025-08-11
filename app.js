//declaracion de variables
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

//funcion para tener un estado inicial del juego
function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del Numero Secreto');
    asignarTextoElemento('p', `Indica un Numero de 1 a ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}
//funcion generador de numero aleatorio
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(listaNumerosSorteados);

    //condiciones para verificar si el numero generado ya fue jugado se jenera otra de lo contrario genera el mensaje de todos los numero ya fueron jugados
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los numero posibles');
    } else {
        if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
        }   else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado
        }
    }
}
//funcion para asignar texto a cualquer elemento que se elija
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
//funcion para limpiar la entrada de valores de la pagina
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}
//funcio para regresar a los valores iniciales y desactivar boton de "nuevo juego"
function reiniciarJuego() {
limpiarCaja();
condicionesIniciales();
document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}
//verificacion del numero del Usuario y el generado por el juego generando el mensaje que sea requerido
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }   else {
            if (numeroDeUsuario > numeroSecreto) {
                asignarTextoElemento('p', 'el numero es menor');
            }   else{
                asignarTextoElemento('p', 'el numero es mayor');
                }
        }
    limpiarCaja();
    intentos++;
    return;
}
//condiciones iniciales para iniciar la pagina
condicionesIniciales();