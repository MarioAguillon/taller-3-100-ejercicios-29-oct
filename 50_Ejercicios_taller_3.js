// Ejercicio 21: Calculadora con Switch
// Comentario: Implementa una calculadora básica usando switch.
// Comentario: Cambia los valores de entrada para probar diferentes casos.

// Definimos la función principal de la calculadora
function calculadoraSwitch() {  // Declaramos la variable 'a' (primer número)
  let a = 12;  // Declaramos la variable 'b' (segundo número)
  let b = 4;  // Declaramos la variable 'operacion' que define la operación a realizar: '+', '-', '*', '/'
  let operacion = '/'; // Declaramos la variable 'resultado' para almacenar el resultado final
  let resultado;// Usamos switch sobre la variable 'operacion' para seleccionar la operación
  switch (operacion) { // Caso suma
    case '+': // Realizamos la suma y lo guardamos en 'resultado'
      resultado = a + b;// Rompemos para no caer en otros casos
      break;    // Caso resta
    case '-':      // Realizamos la resta
      resultado = a - b;      // Rompemos
      break;    // Caso multiplicación
    case '*':      // Realizamos la multiplicación
      resultado = a * b;      // Rompemos
      break;    // Caso división
    case '/':      // Verificamos división por cero
      if (b === 0) {        // Mostramos error si b es 0
        console.log('Error: división por cero');        // Rompemos
        break;
      }
      // Realizamos la división
      resultado = a / b;
      // Rompemos
      break;
    // Caso por defecto si la operación no coincide
    default:
      // Informamos operación inválida
      console.log('Operación no válida: usa +, -, * o /');
      // Salimos de la función
      return;
  }
  // Mostramos el resultado por consola
  console.log('Resultado:', resultado);
}

// Ejecutamos la función para ver el resultado
calculadoraSwitch();
