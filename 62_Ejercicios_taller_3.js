// Ejercicio 32: Sistema de Transporte - calcula tarifa según medio y distancia
function sistemaTransporte() { // función principal
  let medio = 'bus'; // medio puede ser 'bus', 'taxi' o 'metro'
  let distancia = 12; // distancia en kilómetros
  let tarifa = 0; // tarifa resultante
  switch (medio) { // seleccionamos la fórmula según el medio
    case 'bus': tarifa = 1.5 + 0.1 * distancia; break; // tarifa base bus + por km
    case 'taxi': tarifa = 4 + 1.2 * distancia; break; // tarifa base taxi + por km
    case 'metro': tarifa = 2 + 0.08 * distancia; break; // tarifa base metro + por km
    default: console.log('Medio no reconocido'); return; // medio inválido
  } // fin switch
  console.log('Medio:', medio, 'Distancia:', distancia + ' km', '-> Tarifa: $' + tarifa.toFixed(2)); // mostrar tarifa
} // fin función
sistemaTransporte(); // ejecutar ejemplo
