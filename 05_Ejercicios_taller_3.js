// 73 - Array de objetos: ordenar por propiedad - Comentado línea por línea
// Función que ordena un arreglo de objetos por una propiedad (ascendente por defecto)
function ordenarPorPropiedad(arr, propiedad, orden = 'asc') {
  // Hacemos una copia para no mutar el arreglo original
  const copia = [...arr];
  // Ordenamos usando Array.prototype.sort con comparación personalizada
  copia.sort((a, b) => {
    // Extraemos los valores de la propiedad
    const va = a[propiedad];
    const vb = b[propiedad];
    // Si son strings, comparamos con localeCompare para mejor comportamiento
    if (typeof va === 'string' && typeof vb === 'string') {
      return orden === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
    }
    // Para números u otros tipos usamos comparación simple
    if (va < vb) return orden === 'asc' ? -1 : 1;
    if (va > vb) return orden === 'asc' ? 1 : -1;
    return 0;
  });
  // Devolvemos la copia ordenada
  return copia;
}

// Ejemplo
const personas = [{nombre:'Ana', edad:30},{nombre:'Luis', edad:25}];
console.log(ordenarPorPropiedad(personas, 'edad')); // orden ascendente por edad
module.exports = ordenarPorPropiedad;