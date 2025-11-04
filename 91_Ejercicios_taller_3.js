// 58 - Fibonacci con Array: Genera serie Fibonacci almacenando en array
function fibonacci(n) {
    let serie = [0,1]; // Primeros dos números
    for (let i = 2; i < n; i++) { // Genera el resto
        serie.push(serie[i-1] + serie[i-2]);
    }
    return serie.slice(0, n); // Retorna hasta n elementos
}
console.log(fibonacci(10));