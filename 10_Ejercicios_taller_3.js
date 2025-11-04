
// Función que valida diferentes tipos de datos según el 'tipo' solicitado
function validar(valor, tipo) {
  // Si piden 'numero' verificamos que sea un número finito
  if (tipo === 'numero') return typeof valor === 'number' && isFinite(valor);
  // Si piden 'entero' verificamos que sea número y entero
  if (tipo === 'entero') return Number.isInteger(valor);
  // Si piden 'string' verificamos que sea cadena
  if (tipo === 'string') return typeof valor === 'string';
  // Si piden 'email' usamos una expresión regular simple para formato de email
  if (tipo === 'email') {
    // Esta regex cubre la mayoría de emails comunes (pero no todos los casos RFC)
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return typeof valor === 'string' && re.test(valor);
  }
  // Si piden 'boolean' verificamos tipo booleano
  if (tipo === 'boolean') return typeof valor === 'boolean';
  // Si piden 'array' usamos Array.isArray
  if (tipo === 'array') return Array.isArray(valor);
  // Si piden 'objeto' verificamos que sea objeto y no sea null ni array
  if (tipo === 'objeto') return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
  // Si no reconocemos el tipo devolvemos false
  return false;
}

// Ejemplo
console.log(validar('hola', 'string')); // true
console.log(validar(10, 'entero')); // true
module.exports = validar;