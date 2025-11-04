
// Función que convierte un número (en base 10 o string en otra base) entre diferentes bases
function convertirBase(valor, baseOrigen = 10, baseDestino = 10) {
  // Si la entrada es cadena la interpretamos según la baseOrigen
  const numeroBase10 = typeof valor === 'string'
    ? parseInt(valor, baseOrigen)
    : Number(valor);
  // Si no es un número válido devolvemos null
  if (isNaN(numeroBase10)) return null;
  // Convertimos el número en base 10 a la baseDestino usando toString
  return numeroBase10.toString(baseDestino).toUpperCase();
}

// Ejemplos:
console.log("FF (Base 16) a Base 10:", convertirBase('FF', 16, 10)); // Esperamos: 255
console.log("10 (Base 10) a Base 2:", convertirBase(10, 10, 2));   // Esperamos: 1010

module.exports = convertirBase;