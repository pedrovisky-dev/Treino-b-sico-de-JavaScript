let input = document.getElementById("input-principal")
let button = document.getElementById("botao-adicionar")
let listacompleta = document.getElementById("tarefas")

let arraydetarefas = []


function mostrarnatela(){
    let novaLista = ""

    arraydetarefas.forEach( tarefa => { //explicação: para cada tarefa dentro do arraydetarefas ele vai executar o codigo dentro do forEach que no caso é adicionar a tarefa dentro da variavel novaLista
novaLista = novaLista + `               
    <li class="item-tarefa">
        <p>${tarefa}</p> 
    </li>
    `
    
    })
    
    listacompleta.innerHTML = (novaLista)
}



function cliqueinobutton(){
    arraydetarefas.push(input.value) //adiciona o valor digitado no input dentro do array de tarefas
    mostrarnatela()
}


button.addEventListener("click", cliqueinobutton) //quando clicar no botao o comando addeventlistener avisa e chama a funcao cliqueinobutton)
