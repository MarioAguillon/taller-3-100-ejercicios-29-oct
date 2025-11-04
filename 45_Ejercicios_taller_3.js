// 16. Contar vocales en una palabra
let palabra = "javascript"; // palabra a analizar
let contador = 0; // contador de vocales
for (let letra of palabra) { // recorre cada letra de la palabra
  if ("aeiou".includes(letra)) {  // verifica si la letra es una vocal
    contador++;  // incrementa el contador
  }
}
console.log("La palabra tiene " + contador + " vocales"); // muestra el número de vocales
