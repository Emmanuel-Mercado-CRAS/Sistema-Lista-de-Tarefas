// Seleciona elementos da página
const form = document.querySelector("#formTarefa")
const lista = document.querySelector("#listaTarefas")
const campoBusca = document.querySelector("#buscar")

// Array onde as tarefas serão armazenadas
let tarefas = []


// ------------------------------
// FUNÇÃO PARA SALVAR NO LOCALSTORAGE
// ------------------------------

function salvarLocalStorage(){

    // Converte o array em JSON
    localStorage.setItem("tarefas", JSON.stringify(tarefas))

}



// ------------------------------
// FUNÇÃO PARA CARREGAR DADOS SALVOS
// ------------------------------

function carregarLocalStorage(){

    const dados = localStorage.getItem("tarefas")

    if(dados){

        tarefas = JSON.parse(dados)

        mostrarTarefas()

    }

}



// ------------------------------
// FUNÇÃO PARA EXIBIR AS TAREFAS
// ------------------------------

function mostrarTarefas(){

    // Limpa lista antes de atualizar
    lista.innerHTML = ""

    tarefas.forEach((tarefa, index) => {

        const li = document.createElement("li")

        li.innerHTML = `
        <strong>${tarefa.titulo}</strong><br>
        ${tarefa.descricao}<br>
        Prioridade: ${tarefa.prioridade}<br>
        Status: ${tarefa.status}

        <div class="botoes">
            <button onclick="concluirTarefa(${index})">Concluir</button>
            <button onclick="excluirTarefa(${index})">Excluir</button>
        </div>
        `

        lista.appendChild(li)

    })

}



// ------------------------------
// CADASTRAR NOVA TAREFA
// ------------------------------

form.addEventListener("submit", function(event){

    event.preventDefault()

    const titulo = document.querySelector("#titulo").value
    const descricao = document.querySelector("#descricao").value
    const prioridade = document.querySelector("#prioridade").value

    // Validação simples
    if(titulo === "" || descricao === ""){
        alert("Preencha todos os campos")
        return
    }

    const novaTarefa = {

        titulo: titulo,
        descricao: descricao,
        prioridade: prioridade,
        status: "Pendente"

    }

    tarefas.push(novaTarefa)

    salvarLocalStorage()

    mostrarTarefas()

    form.reset()

})



// ------------------------------
// MARCAR COMO CONCLUÍDA
// ------------------------------

function concluirTarefa(index){

    tarefas[index].status = "Concluída"

    salvarLocalStorage()

    mostrarTarefas()

}



// ------------------------------
// EXCLUIR TAREFA
// ------------------------------

function excluirTarefa(index){

    tarefas.splice(index,1)

    salvarLocalStorage()

    mostrarTarefas()

}



// ------------------------------
// PESQUISAR TAREFA
// ------------------------------

campoBusca.addEventListener("input", function(){

    const texto = campoBusca.value.toLowerCase()

    const tarefasFiltradas = tarefas.filter(tarefa =>
        tarefa.titulo.toLowerCase().includes(texto)
    )

    lista.innerHTML=""

    tarefasFiltradas.forEach((tarefa) => {

        const li = document.createElement("li")

        li.innerHTML = `
        <strong>${tarefa.titulo}</strong><br>
        ${tarefa.descricao}<br>
        Prioridade: ${tarefa.prioridade}<br>
        Status: ${tarefa.status}
        `

        lista.appendChild(li)

    })

})



// Carrega tarefas quando a página abre
carregarLocalStorage()
