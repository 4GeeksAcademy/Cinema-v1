if (typeof document !== "undefined") {
  import("./style.css").then(() => {
    const app = document.querySelector<HTMLParagraphElement>("#app");
    if (app) {
      app.textContent = "If you can see this, Tailwind is working.";
    }
  });
}

console.log("Hello from src/main.ts");


// Crear matriz para cinema de 8x10  La función crearSala() inicializa todos los asientos en 0.
function crearSala(): number[][] {
    const sala: number[][] = [];

    for (let fila = 0; fila < 8; fila++) {
        sala[fila] = [];

        for (let columna = 0; columna < 10; columna++) {
            sala[fila][columna] = 0; // 0 = disponible
        }
    }

    return sala;
}

//Crear Reserva Asientos.
function estadoAsiento(
    sala: number[][],
    fila: number,
    columna: number
): boolean {

    if (sala[fila][columna] === 0) {
        sala[fila][columna] = 1;
        return true;
    }

    return false;
}

// Funcion muestra la sala.
function mostrarSala(sala: number[][]): void {

    // Encabezado de columnas
    let encabezado: string = "     ";

    for (let columna = 0; columna < sala[0].length; columna++) {
        encabezado += columna + " ";
    }

    console.log(encabezado);

    // Mostrar filas
    for (let fila = 0; fila < sala.length; fila++) {

        let linea: string = fila + " -> ";

        for (let columna = 0; columna < sala[fila].length; columna++) {

            if (sala[fila][columna] === 1) {
                linea += "X ";
            } else {
                linea += "L ";
            }
        }

        console.log(linea);
    }
}

// Funcion Reserva de Asientos.
function reservarAsiento(
    sala: number[][],
    fila: number,
    columna: number
): string {

    if (sala[fila][columna] === 0) {
        sala[fila][columna] = 1;
        return `Asiento (${fila}, ${columna}) reservado correctamente.`;
    }

    return `Error: el asiento (${fila}, ${columna}) ya está ocupado.`;
}

// Llamadas de Consola 
const sala = crearSala();

console.log(reservarAsiento(sala, 2, 5));
console.log(reservarAsiento(sala, 2, 5));

mostrarSala(sala);





export {};
