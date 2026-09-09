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
//Crear Asientos con encabezados Filas y Columnas.
function imprimirSala(matriz) {
    console.log("Mapa de asientos (X = ocupado, L = libre)");
    // Encabezado de columnas
    var encabezado = "   ";
    for (var col = 0; col < matriz[0].length; col++) {
        encabezado += String(col + 1).padStart(2, " ") + " ";
    }
    console.log(encabezado);
    // Imprimir cada fila con su número
    for (var fila = 0; fila < matriz.length; fila++) {
        var linea = String(fila + 1).padStart(2, " ") + " ";
        for (var col = 0; col < matriz[fila].length; col++) {
            var asiento = matriz[fila][col] === 1 ? "X" : "L";
            linea += " ".concat(asiento, " ");
        }
        console.log(linea);
    }
}
// Crear Reserva de Asiento.
function reservarAsiento(matriz, fila, columna) {
    var indiceFila = fila - 1;
    var indiceColumna = columna - 1;
    // Validar que la posición esté dentro del rango
    if (indiceFila < 0 ||
        indiceFila >= matriz.length ||
        indiceColumna < 0 ||
        indiceColumna >= matriz[0].length) {
        return "El asiento seleccionado está fuera de rango.";
    }
    // Verificar si el asiento ya está ocupado
    if (matriz[indiceFila][indiceColumna] === 1) {
        return "El asiento (".concat(fila, ", ").concat(columna, ") ya est\u00E1 ocupado.");
    }
    // Reservar el asiento
    matriz[indiceFila][indiceColumna] = 1;
    return "El asiento (".concat(fila, ", ").concat(columna, ") ha sido reservado.");
}
//Funcion Contar Asientos
function contarAsientos(matriz) {
    var ocupados = 0;
    var disponibles = 0;
    for (var fila = 0; fila < matriz.length; fila++) {
        for (var columna = 0; columna < matriz[fila].length; columna++) {
            if (matriz[fila][columna] === 1) {
                ocupados++;
            }
            else {
                disponibles++;
            }
        }
    }
    return { ocupados: ocupados, disponibles: disponibles };
}
//Buscar Asientos Contiguos
function buscarAsientos(matriz) {
    for (var fila = 0; fila < matriz.length; fila++) {
        for (var columna = 0; columna < matriz[fila].length - 1; columna++) {
            var primero = matriz[fila][columna];
            var segundo = matriz[fila][columna + 1];
            // Si ambos asientos están libres (0)
            if (primero === 0 && segundo === 0) {
                return [
                    [fila + 1, columna + 1],
                    [fila + 1, columna + 2],
                ];
            }
        }
    }
    return null;
}
function consolaCinema() {
    var sala = crearSala(filas, columnas);
    console.log("Sala inicial (todos los asientos disponibles):");
    imprimirSala(sala);
    console.log(reservarAsiento(sala, 1, 1));
    console.log(reservarAsiento(sala, 1, 2));
    console.log(reservarAsiento(sala, 4, 5));
    console.log(reservarAsiento(sala, 4, 6));
    console.log("\nDespués de algunas reservas:");
    imprimirSala(sala);
    var conteo = contarAsientos(sala);
    console.log("Asientos ocupados:", conteo.ocupados);
    console.log("Asientos disponibles:", conteo.disponibles);
    var adjuntos = buscarAsientos(sala);
    if (adjuntos) {
        var primero = adjuntos[0], segundo = adjuntos[1];
        console.log("Primer par de asientos contiguos disponibles encontrados en (".concat(primero[0], ", ").concat(primero[1], ") y (").concat(segundo[0], ", ").concat(segundo[1], ")."));
    }
    else {
        console.log("No se encontró ningún par de asientos contiguos disponibles.");
    }
}
consolaCinema();
