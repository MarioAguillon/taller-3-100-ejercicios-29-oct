// Ejercicio 29: Sistema de Descuentos
// Comentario: Aplica descuentos según categoría de cliente usando switch.
// Comentario: Cambia 'categoria' y 'precio' para probar diferentes resultados.

// Definimos la función principal
function sistemaDescuentos() {
  // Categoría de cliente: 'premium', 'regular', 'nuevo'
  let categoria = 'regular';
  // Precio original
  let precio = 200;
  // Porcentaje de descuento (0..100)
  let descuento = 0;
  // Usamos switch para asignar descuentos según categoría
  switch (categoria) {
    // Clientes premium -> 20% de descuento
    case 'premium':
      descuento = 20;
      break;
    // Clientes regulares -> 10% de descuento
    case 'regular':
      descuento = 10;
      break;
    // Nuevos clientes -> 5% de descuento
    case 'nuevo':
      descuento = 5;
      break;
    // Por defecto sin descuento
    default:
      descuento = 0;
  }
  // Calculamos precio final aplicando el descuento
  let precioFinal = precio - (precio * descuento / 100);
  // Mostramos el detalle por consola
  console.log('Categoría:', categoria);
  console.log('Precio original: $' + precio);
  console.log('Descuento (%): ' + descuento);
  console.log('Precio final: $' + precioFinal.toFixed(2));
}

// Ejecutamos la función
sistemaDescuentos();
