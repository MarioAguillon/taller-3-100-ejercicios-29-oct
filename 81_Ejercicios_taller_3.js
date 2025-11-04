// Ejercicio 49: Inversor de Número
function inversorNumero(num) { // función recibe número
  let invertido = 0; // inicializar resultado
  let original = num; // guardar copia
  while (num > 0) { // mientras haya dígitos
    let digito = num % 10; // extraer último dígito
    invertido = invertido * 10 + digito; // agregar dígito al invertido
    num = Math.floor(num / 10); // quitar último dígito
  } // fin while
  console.log(original + ' invertido es ' + invertido); // mostrar resultado
} // fin función
inversorNumero(123); // ejemplo
