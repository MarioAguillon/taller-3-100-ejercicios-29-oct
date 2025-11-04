// 19. Serie de Fibonacci hasta el décimo término
let a = 0, b = 1; // primero dos terminos de la serie
console.log(a); // muestra el primer término
console.log(b); // muestra el segundo término
for (let i = 3; i <= 10; i++) { // bucle desde el tercer t´rmino hasta el décimo
  let c = a + b; // siguiente término es la suma de los dos anteriores
  console.log(c); // muestra el siguiente término
  a = b; // actualiza a y b para el siguiente término
  b = c; 
}
