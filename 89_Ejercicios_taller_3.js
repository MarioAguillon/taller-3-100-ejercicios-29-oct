// 57 - Frecuencia de Elementos: Cuenta cuántas veces aparece cada elemento en un array
function frecuencia(array) {
    let conteo = {};
    array.forEach(num => { // Recorre el array
        conteo[num] = (conteo[num] || 0) + 1; // Suma ocurrencias
    });
    return conteo;
}
console.log(frecuencia([1,2,2,3,3,3,4]));