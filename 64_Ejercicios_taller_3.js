// Ejercicio 34: Calculadora Científica Básica
function calculadoraCientifica() { // función principal
  let opcion = 'sqrt'; // opciones: 'sqrt','pow','sin','cos','log'
  let resultado; // variable para guardar resultado
  switch (opcion) { // elegimos operación
    case 'sqrt': resultado = Math.sqrt(81); break; // raíz cuadrada de 81
    case 'pow': resultado = Math.pow(2, 8); break; // 2 elevado a 8
    case 'sin': resultado = Math.sin(Math.PI / 2); break; // seno de 90 grados
    case 'cos': resultado = Math.cos(0); break; // coseno de 0 grados
    case 'log': resultado = Math.log(10); break; // logaritmo natural de 10
    default: console.log('Operación no soportada'); return; // operación inválida
  } // fin switch
  console.log('Operación:', opcion, '-> Resultado:', resultado); // mostrar resultado
} // fin función
calculadoraCientifica(); // ejecutar ejemplo
