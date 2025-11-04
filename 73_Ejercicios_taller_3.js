// Ejercicio 42: Suma de los primeros n números naturales
function sumaNumeros(n) { // función recibe número n
  let suma = 0; // acumulador inicial
  for (let i = 1; i <= n; i++) { // bucle de 1 a n
    suma += i; // sumamos el valor de i
  } // fin for
  console.log('Suma de 1 a ' + n + ' = ' + suma); // mostrar resultado
} // fin función
sumaNumeros(10); // ejemplo con n=10
