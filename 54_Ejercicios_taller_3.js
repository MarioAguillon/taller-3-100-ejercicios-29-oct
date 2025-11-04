// Ejercicio 25: Conversor de Unidades
// Comentario: Convierte entre unidades de medida usando switch.
// Comentario: Cambia 'tipo' y 'valor' para probar otras conversiones.

// Definimos la función principal
function conversorUnidades() {
  // Tipo de conversión: 'km-m', 'm-cm', 'cm-m', 'm-km'
  let tipo = 'km-m';
  // Valor a convertir
  let valor = 2.5;
  // Resultado de la conversión
  let resultado;
  // Usamos switch para elegir la conversión
  switch (tipo) {
    // Kilómetros a metros
    case 'km-m':
      resultado = valor * 1000;
      break;
    // Metros a centímetros
    case 'm-cm':
      resultado = valor * 100;
      break;
    // Centímetros a metros
    case 'cm-m':
      resultado = valor / 100;
      break;
    // Metros a kilómetros
    case 'm-km':
      resultado = valor / 1000;
      break;
    // Por defecto tipo no soportado
    default:
      console.log('Tipo de conversión no soportado.');
      return;
  }
  // Mostramos el resultado por consola
  console.log('Conversión', tipo, ':', valor, '→', resultado);
}

// Ejecutamos la función
conversorUnidades();
