// 94 - Cifrado César - Comentado línea por línea
// Función que aplica cifrado César simple a un texto (solo letras latinas)
// 'desplazamiento' puede ser positivo (cifrar) o negativo (descifrar)
function cifradoCesar(texto, desplazamiento = 3) {
  // Normalizamos desplazamiento entre 0 y 25
  const d = ((desplazamiento % 26) + 26) % 26;
  let resultado = '';
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    // Si es letra mayúscula
    if (c >= 'A' && c <= 'Z') {
      const code = ((c.charCodeAt(0) - 65 + d) % 26) + 65;
      resultado += String.fromCharCode(code);
    }
    // Si es letra minúscula
    else if (c >= 'a' && c <= 'z') {
      const code = ((c.charCodeAt(0) - 97 + d) % 26) + 97;
      resultado += String.fromCharCode(code);
    } else {
      // Otros caracteres los dejamos igual
      resultado += c;
    }
  }
  return resultado;
}
// Ejemplo:
console.log("Cifrar 'hola' con desplazamiento 3:", cifradoCesar('hola', 3)); // Esperamos: krod
console.log("Descifrar 'krod' con desplazamiento -3:", cifradoCesar('krod', -3)); // Esperamos: hola

module.exports = cifradoCesar;