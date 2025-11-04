// Ejercicio 9: Número Positivo, Negativo o Cero

function positivoNegativo() { // Función que determina si un úmero es positivo, negativo o cero
  let numero = -8; // Número a evaluar

  if (numero > 0) { // si es mayor que es 0 es positivo
    console.log(numero, "es positivo"); // muestra que es positivo
  } else if (numero < 0) { // si es menor que 0 es negativo
    console.log(numero, "es negativo"); // muestra que es negativo
  } else { // si no es ni positivo ni negativo es cero
    console.log("El número es cero"); // muestra que es cero
  }
}

positivoNegativo(); // Llama a la función para qque se e jecute
