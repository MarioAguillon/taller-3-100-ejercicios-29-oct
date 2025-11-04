// Ejercicio 46: Patrón de Asteriscos
function patronAsteriscos(n) { // función recibe n
  for (let i = 1; i <= n; i++) { // bucle de 1 a n
    let linea = ''; // línea vacía
    for (let j = 1; j <= i; j++) { // bucle interno hasta i
      linea += '*'; // agregar asterisco
    } // fin for interno
    console.log(linea); // imprimir línea
  } // fin for externo
} // fin función
patronAsteriscos(5); // ejemplo con n=5
