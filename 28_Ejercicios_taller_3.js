// 99 - Simulador de datos - Comentado línea por línea
// Función que simula 'n' registros con campos numéricos aleatorios entre min y max
function simularDatos(n = 10, campos = ['x','y'], min = 0, max = 100) {
  const resultado = [];
  for (let i = 0; i < n; i++) {
    const registro = {};
    for (const c of campos) {
      // Generamos número entero aleatorio entre min y max
      registro[c] = Math.floor(Math.random() * (max - min + 1)) + min;
    }
    resultado.push(registro);
  }
  return resultado;
}

// Ejemplo:
console.log("Simulación de 5 registros (x, y, z) entre 0 y 10:");
console.log(simularDatos(5, ['x', 'y', 'z'], 0, 10));

module.exports = simularDatos;