/*Lógica de programação
    - Falar a lingua do computador

Algoritimo
    - Receita de bolo, os passos a seguir para chegar a um resultado

JavaScript
    -variáveis- armazena informações
    -funções - conjunto de instruções que executam uma tarefa quando eu chamo
    -como se comunicar com o HTML
        manipular a DOM
    console.log() - mostrar informações no console do navegador

    [] saber quando o botao foi clicado
    [] pegar o texto digitado
    [] traduzir o texto
    [] receber o texto traduzido
    [] colocar o texto traduzido na tela

    // JavaScript - scripts
    // html - document
    queryselector - selecionar um elemento do HTML
    value - valor do elemento selecionado

    padrao = https://api.mymemory.translated.net/get?q=Hello World!&langpair=en|it
    trauzir = hello world!
    idioma = &langpair=pt-BR|en
    fetch /  ferramenta do JavaScript para entrar em contato com servidores
    await - esperar a resposta do servidor async&await
    .then - o que fazer quando receber a resposta
    .json() - transformar a resposta em um objeto JSON
    console.log(data) - mostrar o objeto no console
    data.responseData.translatedText - pegar o texto traduzido do objeto
*/


let inputTexto = document.querySelector(".input-texto")


async function traduzir(){

    let endereco = "https://api.mymemory.translated.net/get?q=" 
    + inputTexto.value
    + "&langpair=pt-BR|en"

    let resposta = await fetch(endereco)

    let dados = await resposta.json()
    
    let elementoTraduzido = document.querySelector(".tradução")
    elementoTraduzido.innerText = dados.responseData.translatedText

}
// clicou no botao -> chama a função->  monto o endereco -> chamo o servidor -> peço para esperar -> e o servidor me responde
