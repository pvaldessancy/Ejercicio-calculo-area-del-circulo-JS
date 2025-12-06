// 1. Pedir el diámetro al usuario
let diametro = prompt("Ingresa el diámetro del círculo:");

// 2. Calcular el radio (la mitad del diámetro)
let radio = diametro / 2;

// 3. Calcular el área (pi * radio al cuadrado)
let area = Math.PI * Math.pow(radio, 2);

// 4. Mostrar resultados
console.log("El área es: " + area);
alert("El área es: " + area);
document.getElementById("resultado").innerHTML = "El área es: " + area;
