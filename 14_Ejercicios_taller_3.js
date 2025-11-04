// 85 - Formateador de fechas - Comentado línea por línea
// Función que convierte una fecha (Date o string) a varios formatos comunes
function formatearFecha(fecha, formato = 'YYYY-MM-DD') {
  // Si recibimos string intentamos convertir a Date
  const d = fecha instanceof Date ? fecha : new Date(fecha);
  // Si fecha no es válida devolvemos null
  if (isNaN(d)) return null;
  // Extraemos componentes
  const yyyy = d.getFullYear();
  // getMonth devuelve 0-11 por eso sumamos 1 y padStart para dos dígitos
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  // Soportamos algunos formatos básicos
  if (formato === 'YYYY-MM-DD') return `${yyyy}-${mm}-${dd}`;
  if (formato === 'DD/MM/YYYY') return `${dd}/${mm}/${yyyy}`;
  if (formato === 'DD-MM-YYYY HH:mm') return `${dd}-${mm}-${yyyy} ${hh}:${min}`;
  // Formato por defecto ISO corto
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}


console.log(formatearFecha('2025-09-29T15:00:00Z', 'DD/MM/YYYY'));
module.exports = formatearFecha;