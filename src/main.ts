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
const filas=8;
const   columnas=10;

function crearSala(filas: number, columnas: number): number[][] {
    const sala: number[][] = [];
    for (let i = 0; i < 8; i++) {
        const filas: number[] = [];
        for (let j = 0; j < 10; j++) {
          filas.push(0); // 0 = disponible
        }
        sala.push(filas);
    }

    return sala;
}

//Crear Asitos en Filas y Columnas.
function imprimirSala(matriz: number[][]): void {
  console.log("Mapa de asientos (X = ocupado, L = libre)");

  // Encabezado de columnas
  let encabezado = "   ";
  for (let col = 0; col < matriz[0].length; col++) {
    encabezado += String(col + 1).padStart(2, " ") + " ";
  }
  console.log(encabezado);

  // Imprimir cada fila con su número
  for (let fila = 0; fila < matriz.length; fila++) {
    let linea = String(fila + 1).padStart(2, " ") + " ";
    for (let col = 0; col < matriz[fila].length; col++) {
      const asiento = matriz[fila][col] === 1 ? "X" : "L";
      linea += ` ${asiento} `;
    }
    console.log(linea);
  }
}


export {};
