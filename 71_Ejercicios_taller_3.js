// Ejercicio 40: Simulador de Cajero Automático (operaciones básicas)
function simuladorCajero() { // función principal
  let saldo = 1000; // saldo inicial en la cuenta
  let accion = 'retirar'; // 'retirar','depositar','consultar'
  let cantidad = 200; // cantidad a retirar o depositar
  switch (accion) { // evaluar acción solicitada
    case 'retirar': // si el usuario quiere retirar
      if (cantidad > saldo) { console.log('Saldo insuficiente'); } else { saldo -= cantidad; console.log('Retiro OK. Nuevo saldo:', saldo); } // procesar retiro
      break; // fin retirar
    case 'depositar': saldo += cantidad; console.log('Depósito OK. Nuevo saldo:', saldo); break; // procesar depósito
    case 'consultar': console.log('Saldo actual:', saldo); break; // consultar saldo
    default: console.log('Acción no válida'); // acción inválida
  } // fin switch
} // fin función
simuladorCajero(); // ejecutar ejemplo
