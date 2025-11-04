// Ejercicio 6: Calculadora de IMC

function calcularIMC() {  // Función que calcula el índice de masa corporal (IMC)
  let peso = 70;   // en kg // Peso de la persona
  let altura = 1.75; // altura de la persona en metros en metros

  let imc = peso / (altura * altura); // Formula del IMC peso dividido entre la altura al cuadrado
  console.log("Tu IMC es:", imc); // Muestra el IMC

  if (imc < 18.5) { // Si el IMC es menor a 18.5
    console.log("Bajo peso"); // Muestra que tiene bajo peso
  } else if (imc >= 18.5 && imc < 24.9) { // Si el IMC está entre 18.5 y 24.9
    console.log("Peso normal"); // Muestra que tiene peso normal
  } else if (imc >= 25 && imc < 29.9) { // Si el IMC está entre 25 y 29.9
    console.log("Sobrepeso"); // Muestra que tiene sobrepeso
  } else { // Si el IMC es 30 o más
    console.log("Obesidad"); // Muestra que tiene obesidad
  }
}

calcularIMC(); // Llama a la función para ue se ejecute
