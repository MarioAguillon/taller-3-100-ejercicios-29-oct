// Ejercicio 30: Juego de Piedra, Papel o Tijera
// Comentario: Implementa el juego clásico entre dos jugadores usando switch.
// Comentario: Cambia 'jugador1' y 'jugador2' para simular otras partidas.

// Definimos la función principal
function piedraPapelTijera() {
  // Opciones posibles: 'piedra', 'papel', 'tijera'
  let jugador1 = 'piedra';
  let jugador2 = 'tijera';
  // Resultado final
  let resultado;
  // Si ambos eligen lo mismo -> empate
  if (jugador1 === jugador2) {
    // Mostramos empate
    resultado = 'Empate';
    console.log(resultado);
    return;
  }
  // Usamos switch con la elección del jugador1 para decidir
  switch (jugador1) {
    // Si jugador1 eligió piedra
    case 'piedra':
      // Piedra gana a tijera, pierde contra papel
      if (jugador2 === 'tijera') {
        resultado = 'Jugador 1 gana (piedra rompe tijera)';
      } else {
        resultado = 'Jugador 2 gana (papel envuelve piedra)';
      }
      break;
    // Si jugador1 eligió papel
    case 'papel':
      // Papel gana a piedra, pierde contra tijera
      if (jugador2 === 'piedra') {
        resultado = 'Jugador 1 gana (papel envuelve piedra)';
      } else {
        resultado = 'Jugador 2 gana (tijera corta papel)';
      }
      break;
    // Si jugador1 eligió tijera
    case 'tijera':
      // Tijera gana a papel, pierde contra piedra
      if (jugador2 === 'papel') {
        resultado = 'Jugador 1 gana (tijera corta papel)';
      } else {
        resultado = 'Jugador 2 gana (piedra rompe tijera)';
      }
      break;
    // Por defecto opción inválida para jugador1
    default:
      resultado = 'Opción inválida para jugador 1';
  }
  // Mostramos el resultado
  console.log(resultado);
}

// Ejecutamos la función
piedraPapelTijera();
