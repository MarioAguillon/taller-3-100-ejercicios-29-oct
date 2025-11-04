// Ejercicio 5: Conversor de Temperatura

function conversorTemp() { // Función que convierte celcius a fahrenheit y viceversa
  let celsius = 30; // Temperatura en Celsius
  let fahrenheit = (celsius * 9/5) + 32; // Concierte Celsius a farenheit
  console.log(celsius + "°C son " + fahrenheit + "°F"); // Muestra la conversión

  let f = 86; // Temperatura en Fahrenheit
  let c = (f - 32) * 5/9; // Cinvierte fahrenheit a celsius
  console.log(f + "°F son " + c + "°C"); // Muestra la conversión
}

conversorTemp(); // Llama a la función para que se ejecute
