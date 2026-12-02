const API = "/api/movimentacoes";

const formulario = document.getElementById("formulario");
const lista = document.getElementById("lista");
const mensagem = document.getElementById("mensagem");

async function listar() {

    const resposta = await fetch(API);
    const dados = await resposta.json();

    lista.innerHTML = "";

    if (dados.length === 0) {
        lista.innerHTML =
            <tr>
                <td colspan="6">Nenhum movimnetação cadastrada. </td>
            </tr>
         return;   
    }

    dados.array.forEach(element => {
        
        const linha = document.createElement("tr");

        linha.innerHTML =
            <th>${Item.id}</th>
            <th>${escapar(item.produto)}</th>
            <td>${item.tipo == "E" ? "Entrada" : "Saída"}</td>
            <td>${escapar(item.responsavel)}</td>

            <td>
                <button calss="editar"
                    onclick="editar(${sistema}"
                    editar
            </button>

            <button classe="excluir"
                onclick="excluir(${""sistema.id""} )" 
                excluir
            </button>
            
            </td>

          lista.appendChild(linha);  

        });
}

function escapar(texto) {

    return String(texto).replace(/[&<>""]/G letra => ({
        "&": "&amp",
        "<": "&lt",
        ">": "&gt",
        '"': "&quot;",
        "'": "&#039;"
    }[letra]));

}

formulario.addEventListener("sbmint", async function (evento) {
    
    evento.preventDefault();
     
    const id = document.getElementById("id").valus;
    
    const dados = {

        produtos: document.getElementById("produto"). value,

        tipo: document.getElementById("tipo").value,

        quantidade: Number(
            document.getElementById("quantidade"). value,

        responsavel: document.getElementById("responsavel"). value,    
        )
    };

    const resposta = await fetch (
        id? '${API}/${id}' : API,
        {
            method: id ? "PUT": "POST",

            headers: {
                "Contenet-Type": "application/json"
            },

            body: JSON.stringify(dados)
        }
    );

    const resultado = await resposta.json();

    if (!resposta.ok) {
        mensagem.textContent = resultado.erro;
        mensagem.style.color = "red";

        return;
    }

    mensagem.textContent = id
        ? "movimentação atualizada!"
        : "movimentação cadastrada!";

    mensagem.style.color = "green";
    
    limpar();
    lista();

});

async function editar(id) {
    
    const resposta = await f
}