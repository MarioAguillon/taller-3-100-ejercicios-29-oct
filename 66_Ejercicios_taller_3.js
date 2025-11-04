// Ejercicio 35: Clasificador de Triángulos por lados
function clasificadorTriangulos() { // función principal
  let a = 5; // lado a
  let b = 5; // lado b
  let c = 5; // lado c
  if (a + b <= c || a + c <= b || b + c <= a) { // verificar desigualdad triangular
    console.log('No es un triángulo válido'); // no cumple desigualdad
    return; // terminar ejecución
  } // fin verificación
  if (a === b && b === c) { // todos los lados iguales
    console.log('Triángulo equilátero'); // resultado
  } else if (a === b || a === c || b === c) { // dos lados iguales
    console.log('Triángulo isósceles'); // resultado
  } else { // ningún lado igual
    console.log('Triángulo escaleno'); // resultado
  } // fin clasificación
} // fin función
clasificadorTriangulos(); // ejecutar ejemplo
