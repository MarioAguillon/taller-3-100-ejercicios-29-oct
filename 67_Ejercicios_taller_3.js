// Ejercicio 36: Calculadora de Calorías quemadas según actividad y tiempo
function calculadoraCalorias() { // función principal
  let peso = 70; // peso en kilogramos
  let actividad = 'correr'; // actividad: 'caminar','correr','bicicleta'
  let minutos = 30; // tiempo en minutos
  let met = 0; // valor MET aproximado según actividad
  switch (actividad) { // asignar MET según actividad
    case 'caminar': met = 3.5; break; // MET caminar
    case 'correr': met = 9.8; break; // MET correr
    case 'bicicleta': met = 7.5; break; // MET bicicleta
    default: console.log('Actividad no reconocida'); return; // actividad inválida
  } // fin switch
  let calorias = (met * 3.5 * peso / 200) * minutos; // fórmula aproximada de calorías
  console.log('Actividad:', actividad, 'Minutos:', minutos, '-> Calorías:' , Math.round(calorias)); // mostrar resultado
} // fin función
calculadoraCalorias(); // ejecutar ejemplo
