// Ejercicio 10: Año Bisiesto

function esBisiesto() { // puedes cambiar el valor de año para probar otros casos
  let anio = 2024; // Año a verificar

  if ((anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0)) { // Condición de año bisiesto
    console.log(anio, "es bisiesto"); // imprime si es bisiesto
  } else { // si no es bisiesto
    console.log(anio, "no es bisiesto"); // imprime si no es bisiesto
  }
}

esBisiesto(); // Llama a la función para ejecutarse y verificar el año
