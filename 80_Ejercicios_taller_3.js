// Ejercicio 48: Contador de Vocales
function contadorVocales(texto) { // función recibe cadena
  let contador = 0; // inicializar contador
  let vocales = 'aeiouAEIOU'; // caracteres válidos
  for (let i = 0; i < texto.length; i++) { // recorrer texto
    if (vocales.includes(texto[i])) { // verificar si es vocal
      contador++; // aumentar contador
    } // fin if
  } // fin for
  console.log('Texto:', texto, '-> Vocales:', contador); // mostrar resultado
} // fin función
contadorVocales('Hola Mundo'); // ejemplo
