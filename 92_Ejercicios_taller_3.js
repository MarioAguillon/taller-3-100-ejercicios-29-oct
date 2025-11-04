// 59 - Números Perfectos: Encuentra números perfectos hasta un límite
function numerosPerfectos(limite) {
    let perfectos = [];
    for (let num = 2; num <= limite; num++) {
        let suma = 1;
        for (let i = 2; i <= num/2; i++) {
            if (num % i === 0) suma += i; // Suma divisores propios
        }
        if (suma === num) perfectos.push(num);
    }
    return perfectos;
}
console.log(numerosPerfectos(1000));