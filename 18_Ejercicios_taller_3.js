// 89 - Manipulador de strings - Comentado línea por línea
// Conjunto de funciones útiles para operaciones con strings
const manipular = {
  // Invierte una cadena
  invertir: function(s) {
    if (typeof s !== 'string') return null;
    return s.split('').reverse().join('');
  },
  // Cuenta cuántas veces aparece un substring
  contarSubcadena: function(s, sub) {
    if (typeof s !== 'string' || typeof sub !== 'string') return 0;
    let count = 0;
    let pos = 0;
    while ((pos = s.indexOf(sub, pos)) !== -1) {
      count++;
      pos += sub.length;
    }
    return count;
  },
  // Reemplaza todas las apariciones de 'buscar' por 'reemplazar'
  reemplazarTodas: function(s, buscar, reemplazar) {
    if (typeof s !== 'string') return s;
    return s.split(buscar).join(reemplazar);
  }
};
// --- Bloque para probar las funciones ---

// 1. Probar Invertir
console.log("Invertir 'hola':", manipular.invertir('hola'));             // Debería ser: aloh

// 2. Probar Contar Subcadena
const texto = "oso y mariposa, oso grande";
console.log("Contar 'oso' en el texto:", manipular.contarSubcadena(texto, 'oso')); // Debería ser: 2

// 3. Probar Reemplazar Todas
console.log("Reemplazar 'gato' por 'perro':", manipular.reemplazarTodas("El gato es lindo, otro gato.", "gato", "perro"));
// Debería ser: El perro es lindo, otro perro.

