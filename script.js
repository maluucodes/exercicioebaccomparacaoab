const form = document.getElementById('formulario');
let formValido = false;

function validaValor(valor1,valor2) {
    return valor2 > valor1;
}


form.addEventListener('submit', function(e) {
    e.preventDefault();

    const inputCampoA = document.getElementById('campoA');
    const inputCampoB = document.getElementById('campoB');
    const mensagemSucesso = `Sucesso! o valor ${inputCampoB.value} é maior que ${inputCampoA.value}`;
    const mensagemErro = `Os valores ${inputCampoB.value} e ${inputCampoA.value} são inválidos`;
    const mensagem = document.getElementById('mensagem');

    formValido = validaValor(inputCampoA.value, inputCampoB.value);
    if(formValido) {
        mensagem.textContent = mensagemSucesso;
        mensagem.style.backgroundColor = 'rgb(200, 248, 128)';
        
    } else {
        mensagem.textContent = mensagemErro;
        mensagem.style.backgroundColor = 'rgb(231, 82, 82)';
    }
    })


