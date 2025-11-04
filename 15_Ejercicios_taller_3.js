// 86 - Contador de palabras - Comentado línea por línea
// Función que cuenta palabras en un texto y devuelve un objeto { palabra: cuenta }
function contarPalabras(texto) {
  // Si no es string devolvemos objeto vacío
  if (typeof texto !== 'string') return {};
  // Eliminamos espacios extras y separamos por espacios
  const palabras = texto.trim().split(/\s+/);
  const cuenta = {};
  // Recorremos cada palabra normalizada (minúsculas) y contamos
  for (const p of palabras) {
    if (p === '') continue;
    const w = p.toLowerCase();
    cuenta[w] = (cuenta[w] || 0) + 1;
  }
  return cuenta;
}

console.log(contarPalabras('Hola hola mundo'));
module.exports = contarPalabras;