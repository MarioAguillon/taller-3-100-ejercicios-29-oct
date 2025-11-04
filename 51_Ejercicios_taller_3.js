// Ejercicio 22: Día de la Semana
// Comentario: Muestra el nombre del día según un número del 1 al 7 usando switch.
// Comentario: Cambia el valor de 'dia' para probar otros días.

// Definimos la función principal
function diaSemana() {
  // Declaramos la variable 'dia' (1-7)
  let dia = 3;
  // Declaramos la variable 'nombreDia' para almacenar el resultado
  let nombreDia;
  // Usamos switch para mapear número -> nombre del día
  switch (dia) {
    // Caso 1 -> Lunes
    case 1:
      // Asignamos 'Lunes'
      nombreDia = 'Lunes';
      // Rompemos
      break;
    // Caso 2 -> Martes
    case 2:
      nombreDia = 'Martes';
      break;
    // Caso 3 -> Miércoles
    case 3:
      nombreDia = 'Miércoles';
      break;
    // Caso 4 -> Jueves
    case 4:
      nombreDia = 'Jueves';
      break;
    // Caso 5 -> Viernes
    case 5:
      nombreDia = 'Viernes';
      break;
    // Caso 6 -> Sábado
    case 6:
      nombreDia = 'Sábado';
      break;
    // Caso 7 -> Domingo
    case 7:
      nombreDia = 'Domingo';
      break;
    // Caso por defecto si el número está fuera de rango
    default:
      // Indicamos valor inválido
      nombreDia = 'Número inválido (debe ser 1-7)';
  }
  // Mostramos el nombre del día en consola
  console.log('Día seleccionado:', nombreDia);
}

// Ejecutamos la función
diaSemana();
