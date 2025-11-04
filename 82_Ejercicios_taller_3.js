// Ejercicio 50: Verificar Palíndromo
function esPalindromo(texto) { // función recibe texto o número
  let cadena = texto.toString(); // convertir a cadena
  let invertida = cadena.split('').reverse().join(''); // invertir cadena
  if (cadena === invertida) { // comparar original e invertida
    console.log(texto + ' es un palíndromo'); // es palíndromo
  } else { // si no son iguales
    console.log(texto + ' no es un palíndromo'); // no es palíndromo
  } // fin if
} // fin función
esPalindromo('oso'); // ejemplo palabra
esPalindromo(12321); // ejemplo número
