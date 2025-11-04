// 100 - Sistema de autenticación (simulado) - Comentado línea por línea
// Simulamos un sistema de login básico en memoria con usuarios y contraseñas
const usuarios = {
  'admin': 'admin123', // ejemplo de usuario
};

// Función para registrar (agregar) un usuario (si no existe)
function registrar(usuario, contrasena) {
  if (usuarios[usuario]) return false; // ya existe
  usuarios[usuario] = String(contrasena);
  return true;
}
// Función para validar credenciales (login)
function login(usuario, contrasena) {
  return usuarios[usuario] === String(contrasena);
}
// Función para cambiar contraseña (si usuario existe y antigua coincide)
function cambiarContrasena(usuario, antigua, nueva) {
  if (usuarios[usuario] && usuarios[usuario] === String(antigua)) {
    usuarios[usuario] = String(nueva);
    return true;
  }
  return false;
}


// 1. Intentar hacer login con el usuario inicial
console.log("1. Login inicial (admin, admin123):", login('admin', 'admin123')); // Esperamos: true
console.log("   Login fallido (admin, 123):", login('admin', '123'));           // Esperamos: false

// 2. Registrar un nuevo usuario
console.log("\n2. Registrando nuevo usuario 'user1' (pass1):", registrar('user1', 'pass1')); // Esperamos: true
console.log("   Intentar registrar 'user1' de nuevo:", registrar('user1', 'otra'));       // Esperamos: false
console.log("   Usuarios actuales:", Object.keys(usuarios)); // Verificamos la lista

// 3. Cambiar la contraseña del usuario 'admin'
console.log("\n3. Cambiando contraseña de 'admin' a 'newpass'...");
console.log("   Cambio exitoso:", cambiarContrasena('admin', 'admin123', 'newpass')); // Esperamos: true
console.log("   Login con antigua contraseña:", login('admin', 'admin123'));     // Esperamos: false
console.log("   Login con nueva contraseña:", login('admin', 'newpass'));         // Esperamos: true

// 4. Intentar cambiar contraseña con credenciales incorrectas
console.log("   Cambio fallido:", cambiarContrasena('user1', 'incorrecta', 'nueva')); // Esperamos: false

