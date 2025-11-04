// 68 - Buscar y Reemplazar: Busca un valor en array y lo reemplaza por otro
function buscarReemplazar(array, buscar, reemplazar) {
    return array.map(x => x === buscar ? reemplazar : x); // Reemplaza coincidencias
}
console.log(buscarReemplazar([1,2,3,2,4], 2, 9));