function calcular() {
    const preco = parseFloat(document.getElementById('preco').value);
    const taxa = parseFloat(document.getElementById('taxa').value);
    const desconto = parseFloat(document.getElementById('desconto').value);

    const valorTaxa = preco * (taxa / 100);
    const lucroBruto = (preco - desconto) - valorTaxa;

    const lucroArredondado = Math.ceil(lucroBruto);

    document.getElementById('out-taxa').innerText =
        "R$ " + valorTaxa.toFixed(2);

    document.getElementById('out-lucro').innerText =
        "R$ " + lucroArredondado.toFixed(2);

    const lucroElemento = document.getElementById('out-lucro');

    if (lucroArredondado < 50) {
        lucroElemento.style.color = 'red';
    } else {
        lucroElemento.style.color = 'green';
    }

    document.getElementById('resultado').classList.remove('hidden');
}