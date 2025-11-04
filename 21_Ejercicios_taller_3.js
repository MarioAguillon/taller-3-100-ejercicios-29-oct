
// Función que genera la tabla de multiplicar de 'n' hasta 'hasta' (por defecto 10)
function generarTabla(n, hasta = 10) {
  // Guardamos resultados en un arreglo de strings
  const tabla = [];
  for (let i = 1; i <= hasta; i++) {
    // Construimos la línea "n x i = resultado"
    tabla.push(`${n} x ${i} = ${n * i}`);
  }
  return tabla;
}

// Ejemplo:
console.log("Tabla del 5 hasta 12:", generarTabla(5, 12));
console.log("Tabla del 7 hasta 10:", generarTabla(7)); // Usa 'hasta' por defecto (10)

module.exports = generarTabla;


