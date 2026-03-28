
const boton = document.getElementById("btnOrdenar");

boton.addEventListener("click", function () {
    let numero1 = parseFloat(document.getElementById("primerNumero").value);
    let numero2 = parseFloat(document.getElementById("segundoNumero").value);
    let numero3 = parseFloat(document.getElementById("tercerNumero").value);
    let resultado = document.getElementById("resultado");

    if (numero1 === numero2 && numero2 === numero3) {
        resultado.innerHTML = `<p>Los tres números son iguales ${numero1},${numero2},${numero3}</p>`;
    }

});



