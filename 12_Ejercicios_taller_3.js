
// Función que genera una contraseña aleatoria segura con longitud dada
function generarContrasena(longitud = 12) {
  // Conjunto de caracteres: mayúsculas, minúsculas, números y símbolos
  const may = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const min = 'abcdefghijklmnopqrstuvwxyz';
  const nums = '0123456789';
  const sym = '!@#$%^&*()-_=+[]{};:<>?,.';
  const todos = may + min + nums + sym;
  // Resultado inicial vacío
  let pass = '';
  // Aseguramos que la longitud mínima sea 4 (una de cada tipo) para algo de seguridad
  const len = Math.max(4, Math.floor(longitud));
  // Añadimos al menos un carácter de cada tipo
  pass += may[Math.floor(Math.random() * may.length)];
  pass += min[Math.floor(Math.random() * min.length)];
  pass += nums[Math.floor(Math.random() * nums.length)];
  pass += sym[Math.floor(Math.random() * sym.length)];
  // Rellenamos el resto con caracteres aleatorios de 'todos'
  for (let i = 4; i < len; i++) {
    pass += todos[Math.floor(Math.random() * todos.length)];
  }
  // Mezclamos los caracteres para que no estén en orden predecible
  pass = pass.split('').sort(() => Math.random() - 0.5).join('');
  return pass;
}
console.log(generarContrasena(12));
module.exports = generarContrasena;