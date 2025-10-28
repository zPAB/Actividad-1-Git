// 2. notas.js
var nombre = "Tu Nombre";
var nota1 = 4.0;
var nota2 = 3.2;
var nota3 = 3.8;

var suma = nota1 + nota2 + nota3;
var promedio = suma / 3;

console.log("Estudiante: " + nombre);
console.log("Nota 1: " + nota1);
console.log("Nota 2: " + nota2);
console.log("Nota 3: " + nota3);
console.log("Promedio: " + promedio);

if (promedio >= 3.5) {
  console.log("Resultado: Aprobó");
} else {
  console.log("Resultado: No aprobó");
}
