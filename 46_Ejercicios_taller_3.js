// 17. Verificar si un número es primo
let n = 7; // número a verificar
let esPrimo = true; // asume que es primo
for (let i = 2; i < n; i++) {// bucle desde 2 hasta n-1
  if (n % i === 0) { // si es n es divisible por i
    esPrimo = false; // no es primo
    break; // sale del bucle
  }
}
console.log(esPrimo ? "Es primo" : "No es primo");  // muestra si es primo o no
