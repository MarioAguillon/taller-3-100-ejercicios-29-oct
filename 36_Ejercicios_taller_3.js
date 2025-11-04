// Ejercicio 7: Validación de Contraseña

function validarContrasena() {  // Función que valida si una coontraseña tiene al menos 8 caracteres
  let contrasena = "abc12345";  // Contraseña a validad

  if (contrasena.length >= 8) { // Si la longitud es mayor o igual a 8
    console.log("Contraseña válida"); // muestra que es válida
  } else { // si no
    console.log("Contraseña demasiado corta"); // muestra que es demasiado corta
  }
}

validarContrasena();  // Llama a la función para que se ejecute
