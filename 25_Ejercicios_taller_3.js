// 96 - Manipulador de archivos (simulado) - Comentado línea por línea
// Simulamos un sistema de archivos en memoria con operaciones básicas: crear, leer, escribir, borrar
const sistemaArchivos = {};

// Crea o sobrescribe un archivo con contenido
function crearArchivo(ruta, contenido) {
  sistemaArchivos[ruta] = String(contenido);
  return true;
}
// Lee un archivo (o devuelve null si no existe)
function leerArchivo(ruta) {
  return sistemaArchivos.hasOwnProperty(ruta) ? sistemaArchivos[ruta] : null;
}
// Borra un archivo (devuelve true si fue borrado)
function borrarArchivo(ruta) {
  if (sistemaArchivos.hasOwnProperty(ruta)) {
    delete sistemaArchivos[ruta];
    return true;
  }
  return false;
}
// Lista archivos (claves)
function listarArchivos() {
  return Object.keys(sistemaArchivos);
}

// --- Bloque de Prueba para la Consola ---

// 1. Crear archivos
console.log("1. Creando 'prueba.txt'...");
crearArchivo('prueba.txt', 'Contenido inicial.'); // Crea el archivo
crearArchivo('ejemplo.log', 'Log de prueba.');    // Crea otro archivo
console.log("Archivos creados. Lista actual:", listarArchivos());

// 2. Leer un archivo existente
console.log("\n2. Leyendo 'prueba.txt':", leerArchivo('prueba.txt')); // Esperamos: Contenido inicial.

// 3. Leer un archivo que no existe
console.log("3. Leyendo 'inexistente.txt':", leerArchivo('inexistente.txt')); // Esperamos: null

// 4. Borrar un archivo
console.log("\n4. Borrando 'ejemplo.log'...");
console.log("Borrado exitoso:", borrarArchivo('ejemplo.log')); // Esperamos: true
console.log("Lista después del borrado:", listarArchivos());

// 5. Intentar borrar un archivo que no existe
console.log("5. Intentando borrar 'ejemplo.log' nuevamente:");
console.log("Borrado exitoso:", borrarArchivo('ejemplo.log')); // Esperamos: false

