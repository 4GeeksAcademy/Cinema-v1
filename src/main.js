"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
if (typeof document !== "undefined") {
    Promise.resolve().then(function () { return require("./style.css"); }).then(function () {
        var app = document.querySelector("#app");
        if (app) {
            app.textContent = "If you can see this, Tailwind is working.";
        }
    });
}
console.log("Hello from src/main.ts");
// Crear matriz para cinema de 8x10  La función crearSala() inicializa todos los asientos en 0.
function crearSala() {
    var sala = [];
    for (var fila = 0; fila < 8; fila++) {
        sala[fila] = [];
        for (var columna = 0; columna < 10; columna++) {
            sala[fila][columna] = 0; // 0 = disponible
        }
    }
    return sala;
}
//Crear Reserva Asientos.
function reservarAsiento(sala, fila, columna) {
    if (sala[fila][columna] === 0) {
        sala[fila][columna] = 1;
        return true;
    }
    return false;
}
// Funcion muestra la sala.
function mostrarSala(sala) {
    for (var fila = 0; fila < sala.length; fila++) {
        var linea = "";
        for (var columna = 0; columna < sala[fila].length; columna++) {
            if (sala[fila][columna] === 0) {
                linea += "L ";
            }
            else {
                linea += "X ";
            }
        }
        console.log(linea);
    }
}
// Llamadas de Consola 
var sala = crearSala();
console.log("Antes de reservar:");
console.log(sala[2][5]);
var reservaExitosa = reservarAsiento(sala, 2, 5);
console.log("Reserva realizada:", reservaExitosa);
console.log("Después de reservar:");
console.log(sala[2][5]);
reservarAsiento(sala, 0, 0);
reservarAsiento(sala, 2, 5);
reservarAsiento(sala, 7, 9);
mostrarSala(sala);
