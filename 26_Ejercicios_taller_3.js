// 97 - Calculadora científica - Comentado línea por línea
// Funciones trigonométricas, exponenciales y logaritmos simples
const rad = (grados) => (Number(grados) * Math.PI) / 180; // convierte grados a radianes
function sin(grados) { return Math.sin(rad(grados)); }
function cos(grados) { return Math.cos(rad(grados)); }
function tan(grados) { return Math.tan(rad(grados)); }
function logBase10(x) { return Math.log10(Number(x)); }
function ln(x) { return Math.log(Number(x)); }
function potencia(a, b) { return Math.pow(Number(a), Number(b)); }
function raiz(x, n = 2) { return Math.pow(Number(x), 1 / Number(n)); }


// 1. Funciones Trigonométricas (ej. 90 grados)
console.log("Seno de 90 grados:", sin(90));         // Esperamos un valor cercano a 1
console.log("Coseno de 0 grados:", cos(0));         // Esperamos un valor cercano a 1
console.log("Tangente de 45 grados:", tan(45));     // Esperamos un valor cercano a 1

// 2. Logaritmos
console.log("\nLogaritmo base 10 de 100:", logBase10(100)); // Esperamos: 2
console.log("Logaritmo natural (ln) de 2.718 (e):", ln(Math.E)); // Esperamos un valor cercano a 1

// 3. Potencias y Raíces
console.log("\nPotencia de 2 elevado a 5:", potencia(2, 5)); // Esperamos: 32
console.log("Raíz cúbica de 8 (raíz n=3 de 8):", raiz(8, 3)); // Esperamos: 2

// --- Fin del Bloque de Prueba ---