// Ejercicio 4: Calculadora de Edad

function calcularEdad() {  // Función que clcula la edad basandose en el año de nacimiento 
  let anioNacimiento = 1995; // Año de nacimiento
  let anioActual = new Date().getFullYear(); // Obtiene el año actual

  let edad = anioActual - anioNacimiento; // Calcula la edad restando el año actual menos el de nacimiento
  console.log("Tu edad es:", edad); // Muestra la edad
}

calcularEdad(); // Llama a la función para que se ejecute
