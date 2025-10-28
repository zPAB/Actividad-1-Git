// 3. pares-impares.js
var pares = "";
var impares = "";

for (var i = 1; i <= 30; i++) {
  if (i % 2 === 0) {
    if (pares === "") {
      pares = i;
    } else {
      pares = pares + ", " + i;
    }
  } else {
    if (impares === "") {
      impares = i;
    } else {
      impares = impares + ", " + i;
    }
  }
}

console.log("Pares 1-30: " + pares);
console.log("Impares 1-30: " + impares);
