// Ejercicio 26: Sistema de Calificaciones
// Comentario: Convierte nota numérica a letra (A,B,C...) usando switch con rangos.
// Comentario: Cambia 'nota' para probar diferentes resultados.

// Definimos la función principal
function sistemaCalificaciones() {
  // Nota numérica entre 0 y 100
  let nota = 87;
  // Letra resultante
  let letra;
  // Usamos switch(true) para evaluar rangos
  switch (true) {
    // 90-100 -> A
    case (nota >= 90 && nota <= 100):
      letra = 'A';
      break;
    // 80-89 -> B
    case (nota >= 80 && nota < 90):
      letra = 'B';
      break;
    // 70-79 -> C
    case (nota >= 70 && nota < 80):
      letra = 'C';
      break;
    // 60-69 -> D
    case (nota >= 60 && nota < 70):
      letra = 'D';
      break;
    // 0-59 -> F
    case (nota >= 0 && nota < 60):
      letra = 'F';
      break;
    // Por defecto nota inválida
    default:
      letra = 'Nota inválida';
  }
  // Mostramos la calificación por consola
  console.log('Nota numérica:', nota, '→ Letra:', letra);
}

// Ejecutamos la función
sistemaCalificaciones();
