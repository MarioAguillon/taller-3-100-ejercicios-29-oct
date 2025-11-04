// Ejercicio 24: Calculadora de Figuras
// Comentario: Calcula área y perímetro de figuras básicas usando switch.
// Comentario: Cambia la 'figura' y las dimensiones para probar otros casos.

// Definimos la función principal
function calculadoraFiguras() {
  // Declaramos la figura: 'cuadrado', 'rectangulo', 'circulo'
  let figura = 'rectangulo';
  // Declaramos variables para las dimensiones
  let a = 5; // lado o base
  let b = 3; // altura (si aplica)
  // Variables para resultados
  let area, perimetro;
  // Usamos switch para seleccionar la figura
  switch (figura) {
    // Caso cuadrado
    case 'cuadrado':
      // Área = lado^2
      area = a * a;
      // Perímetro = 4 * lado
      perimetro = 4 * a;
      break;
    // Caso rectángulo
    case 'rectangulo':
      // Área = base * altura
      area = a * b;
      // Perímetro = 2*(base+altura)
      perimetro = 2 * (a + b);
      break;
    // Caso círculo
    case 'circulo':
      // Área = π * r^2
      area = Math.PI * a * a;
      // Perímetro (circunferencia) = 2 * π * r
      perimetro = 2 * Math.PI * a;
      break;
    // Caso por defecto figura no reconocida
    default:
      console.log('Figura no soportada. Usa cuadrado, rectangulo o circulo.');
      return;
  }
  // Mostramos los resultados por consola
  console.log('Figura:', figura);
  console.log('Área:', area);
  console.log('Perímetro:', perimetro);
}

// Ejecutamos la función
calculadoraFiguras();
