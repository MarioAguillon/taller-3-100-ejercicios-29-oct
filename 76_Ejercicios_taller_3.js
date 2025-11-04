// Ejercicio 45: Generar los primeros n números primos
function esPrimo(num) { // función auxiliar para verificar primo
  if (num < 2) return false; // descartar menores de 2
  for (let i = 2; i <= Math.sqrt(num); i++) { // bucle hasta raíz cuadrada
    if (num % i === 0) return false; // si es divisible no es primo
  } // fin for
  return true; // si no se encontró divisor es primo
} // fin función auxiliar

function numerosPrimos(n) { // función principal recibe n
  let encontrados = 0; // contar primos hallados
  let num = 2; // empezar desde 2
  while (encontrados < n) { // mientras no lleguemos a n
    if (esPrimo(num)) { // verificar si num es primo
      console.log(num); // imprimir primo
      encontrados++; // aumentar contador
    } // fin if
    num++; // siguiente número
  } // fin while
} // fin función
numerosPrimos(10); // ejemplo con n=10
