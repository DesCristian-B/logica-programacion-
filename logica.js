const prompt = require("prompt-sync")();

let num1 = Number(prompt("Ingresa el primer número❗:"));
let num2 = Number(prompt("Ingresa el segundo número❗:"));
let num3 = Number(prompt("Ingresa el tercer número❗:"));

if (num1 === num2 && num2 === num3) {
    console.log("Los tres números son iguales:", num1, num2, num3);
} else {

    let numeros = [num1, num2, num3];

    let mayorAMenor = [...numeros].sort((a, b) => b - a);
    console.log("De mayor a menor:", mayorAMenor.join(", "));

    let menorAMayor = [...numeros].sort((a, b) => a - b);
    console.log("De menor a mayor:", menorAMayor.join(", "));
};
