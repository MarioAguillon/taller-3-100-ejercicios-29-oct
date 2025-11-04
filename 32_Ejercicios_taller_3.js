// Ejercicio 3: Mayor de Tres Números

function mayorDeTres() { // Función que se encarga de encontrar el moyoe de tres números 
  let a = 8, b = 15, c = 12; // Tres números a comparar

  if (a >= b && a >= c) { //si es mayor o igual que b o c
    console.log("El mayor es:", a); // muestra que es el mayor
  } else if (b >= a && b >= c) { // si b es mayor p igual que a o c
    console.log("El mayor es:", b); // muestra que es el mayor
  } else { // si no es ni a ni b entonces es c
    console.log("El mayor es:", c); // muestra que es el mayor
  }
}

mayorDeTres(); // Llama a la función para que se ejecute
