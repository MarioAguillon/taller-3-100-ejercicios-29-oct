// 90 - Calculadora estadística (media, mediana, moda) - Comentado línea por línea
// Función para calcular la media de un arreglo de números
function media(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  let suma = 0;
  for (const v of arr) suma += Number(v);
  return suma / arr.length;
}
// Función para calcular la mediana
function mediana(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  const a = [...arr].map(Number).sort((x,y) => x - y);
  const mid = Math.floor(a.length / 2);
  if (a.length % 2 === 0) {
    return (a[mid - 1] + a[mid]) / 2;
  } else {
    return a[mid];
  }
}
// Función para calcular la moda (puede haber múltiples)
function moda(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  const counts = {};
  let max = 0;
  for (const v of arr) {
    const k = String(v);
    counts[k] = (counts[k] || 0) + 1;
    if (counts[k] > max) max = counts[k];
  }
  // Recolectamos todas las claves con frecuencia igual a max
  const modos = Object.keys(counts).filter(k => counts[k] === max).map(k => isNaN(k) ? k : Number(k));
  return modos;
}

// --- Bloque para probar las funciones ---

const numeros = [5, 2, 7, 5, 1, 9, 3, 5, 4];
const numeros_pares = [2, 4, 1, 3];

console.log("Array:", numeros);
console.log("Media (Promedio):", media(numeros));      // Debería ser: 4.555...
console.log("Mediana (Impar):", mediana(numeros));     // Debería ser: 5
console.log("Moda:", moda(numeros));                   // Debería ser: [5]

console.log("\nArray Par:", numeros_pares);
console.log("Mediana (Par):", mediana(numeros_pares));  // Debería ser: 2.5 (promedio de 2 y 3)

