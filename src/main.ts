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

//Crear Asientos con encabezados Filas y Columnas.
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

// Crear Reserva de Asiento.
function reservarAsiento(matriz: number[][], fila: number, columna: number): string {
  const indiceFila = fila - 1;
  const indiceColumna = columna - 1;

  // Validar que la posición esté dentro del rango
  if (
    indiceFila < 0 ||
    indiceFila >= matriz.length ||
    indiceColumna < 0 ||
    indiceColumna >= matriz[0].length
  ) {
    return "El asiento seleccionado está fuera de rango.";
  }

  // Verificar si el asiento ya está ocupado
  if (matriz[indiceFila][indiceColumna] === 1) {
    return `El asiento (${fila}, ${columna}) ya está ocupado.`;
  }

  // Reservar el asiento
  matriz[indiceFila][indiceColumna] = 1;
  return `El asiento (${fila}, ${columna}) ha sido reservado.`;
}

//Funcion Contar Asientos
function contarAsientos(matriz: number[][]): {
  ocupados: number;
  disponibles: number;
} {
  let ocupados = 0;
  let disponibles = 0;

  for (let fila = 0; fila < matriz.length; fila++) {
    for (let columna = 0; columna < matriz[fila].length; columna++) {
      if (matriz[fila][columna] === 1) {
        ocupados++;
      } else {
        disponibles++;
      }
    }
  }

  return { ocupados, disponibles };
}

//Buscar Asientos Contiguos
function buscarAsientos(matriz: number[][]): [number, number][] | null {
  for (let fila = 0; fila < matriz.length; fila++) {
    for (let columna = 0; columna < matriz[fila].length - 1; columna++) {
      const primero = matriz[fila][columna];
      const segundo = matriz[fila][columna + 1];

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

// Funcion Muestra y realiza el recorrido de las demas funciones.
function consolaCinema(): void {
  const sala = crearSala(filas, columnas);

  console.log("Sala inicial (todos los asientos disponibles):");
  imprimirSala(sala);

  console.log(reservarAsiento(sala, 1, 1));
  console.log(reservarAsiento(sala, 1,3));
  console.log(reservarAsiento(sala, 1,4));
  console.log(reservarAsiento(sala, 1, 2));
  console.log(reservarAsiento(sala, 5, 5));
  console.log(reservarAsiento(sala, 8, 10));

  console.log("\nDespués de algunas reservas:");
  imprimirSala(sala);

  const conteo = contarAsientos(sala);
  console.log("Asientos ocupados:", conteo.ocupados);
  console.log("Asientos disponibles:", conteo.disponibles);

  const adjuntos = buscarAsientos(sala);
  if (adjuntos) {
    const [primero, segundo] = adjuntos;
    console.log(
      `Primer par de asientos contiguos disponibles encontrados en (${primero[0]}, ${primero[1]}) y (${segundo[0]}, ${segundo[1]}).`
    );
  } else {
    console.log("No se encontró ningún par de asientos contiguos disponibles.");
  }
}
consolaCinema();


export {};
