// 88 - Función de ordenamiento personalizada - Comentado línea por línea
// Implementación simple de sort usando algoritmo de selección para entender la lógica
function ordenarPersonalizado(arr, comparar) {
  // Hacemos copia para evitar mutar el original
  const a = [...arr];
  // Si no hay función comparar usamos comparación por defecto
  const cmp = typeof comparar === 'function' ? comparar : (x, y) => {
    if (x < y) return -1;
    if (x > y) return 1;
    return 0;
  };
  // Algoritmo de selección: intercambiamos el menor al inicio
  for (let i = 0; i < a.length; i++) {
    let idxMin = i;
    for (let j = i + 1; j < a.length; j++) {
      if (cmp(a[j], a[idxMin]) < 0) idxMin = j;
    }
    // Intercambio si encontramos un menor
    if (idxMin !== i) {
      const tmp = a[i];
      a[i] = a[idxMin];
      a[idxMin] = tmp;
    }
  }
  return a;
}
console.log(ordenarPersonalizado([3,1,2]));
module.exports = ordenarPersonalizado;