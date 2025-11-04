// Ejercicio 23: Estación del Año
// Comentario: Determina la estación según el mes (1-12) usando switch.
// Comentario: Atención: el mapeo es del hemisferio norte; ajusta si estás en el sur.

// Definimos la función principal
function estacionDelAnio() {
  // Declaramos la variable 'mes' (1-12)
  let mes = 7;
  // Declaramos la variable 'estacion' para el resultado
  let estacion;
  // Usamos switch con true para evaluar rangos de meses
  switch (true) {
    // Si mes es 12, 1 o 2 -> Invierno
    case (mes === 12 || mes === 1 || mes === 2):
      estacion = 'Invierno';
      break;
    // Si mes es 3,4,5 -> Primavera
    case (mes >= 3 && mes <= 5):
      estacion = 'Primavera';
      break;
    // Si mes es 6,7,8 -> Verano
    case (mes >= 6 && mes <= 8):
      estacion = 'Verano';
      break;
    // Si mes es 9,10,11 -> Otoño
    case (mes >= 9 && mes <= 11):
      estacion = 'Otoño';
      break;
    // Por defecto mes inválido
    default:
      estacion = 'Mes inválido (1-12)';
  }
  // Mostramos la estación por consola
  console.log('Mes:', mes, '-> Estación:', estacion);
}

// Ejecutamos la función
estacionDelAnio();
