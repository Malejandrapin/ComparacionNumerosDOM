
const boton = document.getElementById("btnOrdenar");

boton.addEventListener("click", function () {
    let numero1 = parseFloat(document.getElementById("primerNumero").value);
    let numero2 = parseFloat(document.getElementById("segundoNumero").value);
    let numero3 = parseFloat(document.getElementById("tercerNumero").value);
    let resultado = document.getElementById("resultado");

    if (isNaN(numero1) || isNaN(numero2) || isNaN(numero3)) {
        resultado.innerHTML = `<p>Debes ingresar los tres números</p>`
    } else {
        if (numero1 === numero2 && numero2 === numero3) {
            resultado.innerHTML = `<p>Los tres números son iguales ${numero1},${numero2},${numero3}</p>`;
        } else {
            let numeros = [numero1, numero2, numero3];

            numeros.sort((a, b) => a - b);
            resultado.innerHTML = ` <strong>El número menor es:</strong> ${numeros[0]} <br>
        <strong>El número del centro: es</strong> ${numeros[1]} <br>
            <strong>El número mayor es:</strong> ${numeros[2]} <br><br> 
        <strong>Números ordenados de mayor a menor: </strong> ${numeros.slice().reverse().join(", ")}
        <strong>Números ordenados de menor a mayor:</strong> ${numeros.join(", ")} 
       
            `
        }
    }

});
