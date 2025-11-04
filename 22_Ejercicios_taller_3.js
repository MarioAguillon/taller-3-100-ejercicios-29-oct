// 93 - Validador de tarjeta (algoritmo de Luhn) - Comentado línea por línea
// Función que valida un número de tarjeta usando el algoritmo de Luhn
function validarLuhn(numero) {
  // Convertimos a string y eliminamos espacios
  const s = String(numero).replace(/\s+/g, '');
  // Si no son solo dígitos devolvemos false
  if (!/^[0-9]+$/.test(s)) return false;
  let suma = 0;
  let doble = false;
  // Recorremos del final al inicio
  for (let i = s.length - 1; i >= 0; i--) {
    let dig = parseInt(s[i], 10);
    if (doble) {
      dig *= 2;
      if (dig > 9) dig -= 9; // sumar los dígitos equivalentes
    }
    suma += dig;
    doble = !doble;
  }
  // Si la suma es múltiplo de 10, es válida
  return suma % 10 === 0;
}
// Ejemplo:
console.log("Validación de tarjeta (Visa de ejemplo):", validarLuhn('4539 1488 0343 6467')); 
console.log("Validación de tarjeta (Falla de Luhn):", validarLuhn('4539 1488 0343 6468')); // Solo cambiamos el último dígito (6+1=7)

module.exports = validarLuhn;
 
