// Ejercicio 27: Menú de Restaurante
// Comentario: Simula un menú con opciones usando switch.
// Comentario: Cambia 'opcion' para elegir otro plato y ver el precio.

// Definimos la función principal
function menuRestaurante() {
  // Opción elegida por el usuario (1,2,3...)
  let opcion = 2;
  // Variable para almacenar descripción y precio
  let descripcion, precio;
  // Usamos switch para mapear opción -> plato
  switch (opcion) {
    // Opción 1
    case 1:
      descripcion = 'Sopa del día';
      precio = 12.50;
      break;
    // Opción 2
    case 2:
      descripcion = 'Pollo a la plancha con ensalada';
      precio = 22.00;
      break;
    // Opción 3
    case 3:
      descripcion = 'Pasta al pesto';
      precio = 18.75;
      break;
    // Opción 4
    case 4:
      descripcion = 'Ensalada César';
      precio = 15.00;
      break;
    // Por defecto opción inválida
    default:
      console.log('Opción no válida. Elija 1-4.');
      return;
  }
  // Mostramos el pedido y el precio
  console.log('Has elegido:', descripcion);
  console.log('Precio: $' + precio.toFixed(2));
}

// Ejecutamos la función
menuRestaurante();
