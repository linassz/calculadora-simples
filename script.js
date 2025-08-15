function calcular() {
    const v1 = parseFloat(document.getElementById('valor1').value);
    const v2 = parseFloat(document.getElementById('valor2').value);
    const resultadoInput =  document.getElementById('resultados');

    const operacao = document.querySelector('input[name="operacao"]:checked');

    if (isNaN(v1) || isNaN(v2)) {
         alert("Por favor, digite dois valores numéricos válidos!");
        return;
    }

    if (!operacao) {
        alert(" Por favor, selecione uma operação!");
        return;
    }

    let resultado;

    switch (operacao.value) {
        case "soma":
            resultado = v1 + v2;
            break;
        case "subtracao":
            resultado = v1 - v2;
            break;
        case "multiplicacao":
            resultado = v1 * v2;
            break;
        case "divisao":
            if (v2 === 0) {
                alert("Infelizente a ciência ainda não descobriu como se divide por zero!");
                return;
            }
            resultado = v1 / v2;
            break;
    }

    resultadoInput.value = resultado;

}