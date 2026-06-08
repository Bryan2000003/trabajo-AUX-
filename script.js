//**==========================primer ejercicio============================= */
function sumarDigitos(numero) {
    let digitos = [];
    let suma = 0;

    while (numero > 0) {
        let digito = numero % 10;
        digitos.push(digito);
        suma += digito;

        numero = Math.floor(numero / 10);
    }

    return {
        digitos: digitos,
        suma: suma
    };
}
function probarFuncion() {
    let numero = parseInt(document.getElementById("numero").value);

    let resultado = sumarDigitos(numero);

    document.getElementById("resultado").innerHTML =
        "Dígitos extraídos: " + resultado.digitos +
        "<br>Suma de dígitos: " + resultado.suma;
}

/**
 * ====================segundo ejercicio====================================
 */

let elementos = [];

function agregarElemento() {

    let texto = document.getElementById("texto").value;

    if (texto !== "") {

        elementos.push(texto);

        let lista = document.getElementById("lista");
        lista.innerHTML = "";

        for (let i = 0; i < elementos.length; i++) {
            lista.innerHTML += "<li>" + elementos[i] + "</li>";
        }

        document.getElementById("texto").value = "";
    }
}