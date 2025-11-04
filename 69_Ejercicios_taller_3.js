// Ejercicio 39: Sistema de Puntos según monto de compra
function sistemaPuntos() { // función principal
  let monto = 178; // monto de la compra
  let puntos = Math.floor(monto / 10); // 1 punto por cada 10 unidades de moneda
  if (monto >= 500) { puntos += 50; } // bono extra por montos grandes
  console.log('Monto:', monto, '-> Puntos ganados:', puntos); // mostrar puntos
} // fin función
sistemaPuntos(); // ejecutar ejemplo
