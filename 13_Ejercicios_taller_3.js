
// Función que valida formato de email usando expresión regular
function validarEmail(email) {
  // Verificamos que sea cadena
  if (typeof email !== 'string') return false;
  // Expresión regular simple y práctica para la mayoría de los correos válidos
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email); // 
}

// Ejemplo
console.log(validarEmail('usuario@dominio.com')); // true
module.exports = validarEmail;