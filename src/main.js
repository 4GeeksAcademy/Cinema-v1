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
var filas = 8;
var columnas = 10;
function crearSala(filas, columnas) {
    var sala = [];
    for (var i = 0; i < 8; i++) {
        var filas_1 = [];
        for (var j = 0; j < 10; j++) {
            filas_1.push(0); // 0 = disponible
        }
        sala.push(filas_1);
    }
    return sala;
}
