// 60 - Criba de Eratóstenes: Encuentra todos los primos hasta un número n
function cribaEratostenes(n) {
    let primos = Array(n+1).fill(true);
    primos[0] = primos[1] = false;
    for (let i = 2; i * i <= n; i++) {
        if (primos[i]) {
            for (let j = i*i; j <= n; j += i) {
                primos[j] = false;
            }
        }
    }
    return primos.map((esPrimo, i) => esPrimo ? i : null).filter(x => x);
}
console.log(cribaEratostenes(50));