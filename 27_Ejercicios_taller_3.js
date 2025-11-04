// 98 - Generador de reportes - Comentado línea por línea
// Función que genera un reporte simple (resumen) de un arreglo de objetos
function generarReporte(datos, campos) {
  // Si no hay datos devolvemos un string vacío
  if (!Array.isArray(datos) || datos.length === 0) return '';
  // Si no se indican campos, usamos todas las claves del primer objeto
  const keys = Array.isArray(campos) && campos.length ? campos : Object.keys(datos[0]);
  // Construimos líneas: cabecera y luego cada fila
  const lineas = [];
  lineas.push(keys.join(' | ')); // cabecera
  lineas.push(keys.map(() => '---').join(' | ')); // separador
  for (const item of datos) {
    const fila = keys.map(k => (item[k] !== undefined ? String(item[k]) : '')).join(' | ');
    lineas.push(fila);
  }
  // Devolvemos el reporte como texto con saltos de línea
  return lineas.join('\n');
}

// Ejemplo:
const datosDePrueba = [
    { nombre: 'Ana', edad: 30, ciudad: 'Madrid' },
    { nombre: 'Luis', edad: 25, ciudad: 'Barcelona' },
    { nombre: 'Marta', edad: 35, ciudad: 'Sevilla' }
];

// Generar el reporte con todos los campos
console.log("--- REPORTE COMPLETO ---");
console.log(generarReporte(datosDePrueba));

// Generar el reporte solo con nombre y edad
console.log("\n--- REPORTE PARCIAL (Nombre, Edad) ---");
console.log(generarReporte(datosDePrueba, ['nombre', 'edad']));

module.exports = generarReporte;