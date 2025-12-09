const inputNumero = document.getElementById("inputNumero");
const btnCalcular = document.getElementById("btnCalcular");
const form = document.getElementById("formFactorial");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // 

    let numero = inputNumero.value.trim();

    // Validación
    if (numero === "" || isNaN(numero) || !Number.isInteger(Number(numero)) || numero < 0) {
        Swal.fire({
            icon: "error",
            title: "Dato inválido",
            text: "Escribe un número entero positivo."
        });
        return;
    }

    numero = Number(numero);

    // Calcular factorial
    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }

    // Mostrar resultado
    Swal.fire({
        title: "Resultado",
        text: "El factorial de " + numero + " es: " + factorial,
        icon: "success"
    });
});
