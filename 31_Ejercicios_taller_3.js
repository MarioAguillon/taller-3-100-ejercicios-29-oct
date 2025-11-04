// Ejercicio 2: Número Par o Impar

function parImpar() { // función determina si un número e par o impar
  let numero = 7; // Número a evaluar

  if (numero % 2 === 0) {  // si el residuo de dividir entre 2 es 0 es par
    console.log(numero, "es par"); // muestra que es par
  } else { // si no es par es impar
    console.log(numero, "es impar"); // muestra que es impar 
  }
}

parImpar(); // llama a la función para que se ejecute
