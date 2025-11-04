// Ejercicio 33: Conversor de Tiempo
function conversorTiempo() { // función principal
  let segundos = 3670; // cantidad total de segundos a convertir
  let horas = Math.floor(segundos / 3600); // calcular horas completas
  let minutos = Math.floor((segundos % 3600) / 60); // calcular minutos restantes
  let s = segundos % 60; // calcular segundos restantes
  console.log(segundos + 's = ' + horas + 'h ' + minutos + 'm ' + s + 's'); // mostrar conversión
} // fin función
conversorTiempo(); // ejecutar ejemplo
