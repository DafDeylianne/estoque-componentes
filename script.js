
/* ========================================
   SELEÇÃO DOS ELEMENTOS
======================================== */

const menulateral = document.querySelector(".menu-lateral");
const botaoRecolher = document.querySelector("#botao-menu");

const pesquisar = document.querySelector(".pesquisa");
const filtro = document.querySelector(".filtro");

const botaoNovoComponente = document.querySelector(".botao-componente-cadastro");
const modalComponente = document.querySelector("#modal-componente");

const botaoCancelar = document.querySelector(".botao-cancelar-cadastro");
const botaoFechar = document.querySelector(".fechar-modal");

const formComponente = document.querySelector("#form-componente");
const corpoTabela = document.querySelector(".corpo-tabela");


/* ========================================
   ARRAY E RECUPERAÇÃO DOS COMPONENTES
======================================== */

// Array para armazenar os componentes
let componentes = [];

// Recupera os dados salvos no localStorage
const componentesSalvos = localStorage.getItem("componentes");

// Verifica se existem componentes salvos
if (componentesSalvos !== null) {

    componentes = JSON.parse(componentesSalvos);

}

let ultimoCodigo = 3;
const codigoSalvo = localStorage.getItem("ultimoCodigo");

if(codigoSalvo !== null) {
    ultimoCodigo = Math.max(Number(codigoSalvo));
}

componentes.forEach(function (componente) {

    const partes = componente.codigo.split("-");
    const numero = Number(partes[1]);

    if(numero > ultimoCodigo) {
        ultimoCodigo = numero;
    }

});



/* ========================================
   MENU LATERAL
======================================== */

// Recolhe ou expande o menu lateral
botaoRecolher.addEventListener("click", function () {

    menulateral.classList.toggle("recolhido");

});


/* ========================================
   PESQUISA E FILTRO DE COMPONENTES
======================================== */

// Atualiza a tabela de acordo com a pesquisa e o filtro
function atualizarTabela() {

    // Seleciona todas as linhas atuais da tabela
    const linhasTabela = document.querySelectorAll(".corpo-tabela tr");

    // Captura o texto pesquisado
    const textoPesquisado = pesquisar.value.toLowerCase();

    // Captura o valor selecionado no filtro
    const valorSelecionado = filtro.value;

    // Percorre todas as linhas da tabela
    linhasTabela.forEach(function (linha) {

        const textoLinha = linha.textContent.toLowerCase();

        // Captura o status da linha
        const statusLinha = linha.querySelector(".status").textContent;

        // Verifica se a linha corresponde à pesquisa e ao filtro
        if (
            textoLinha.includes(textoPesquisado) &&
            (
                valorSelecionado === "Todos" ||
                statusLinha === valorSelecionado
            )
        ) {

            linha.style.display = "table-row";

        } else {

            linha.style.display = "none";

        }

    });

}

// Atualiza a tabela ao digitar na pesquisa
pesquisar.addEventListener("input", function () {

    atualizarTabela();

});

// Atualiza a tabela ao alterar o filtro
filtro.addEventListener("change", function () {

    atualizarTabela();

});


/* ========================================
   MODAL DE CADASTRO
======================================== */

// Abre o modal de cadastro
botaoNovoComponente.addEventListener("click", function () {

    modalComponente.classList.add("ativo");

});

// Fecha o modal ao clicar em Cancelar
botaoCancelar.addEventListener("click", function () {

    modalComponente.classList.remove("ativo");

});

// Fecha o modal ao clicar no X
botaoFechar.addEventListener("click", function () {

    modalComponente.classList.remove("ativo");

});


/* ========================================
   CRIAÇÃO DA LINHA DO COMPONENTE
======================================== */

function criarLinhaComponente(componente) {

    /* ----------------------------------------
       STATUS AUTOMÁTICO
    ---------------------------------------- */

    let statusComponentes;

    // Verifica a quantidade disponível
    if (componente.quantidade === 0) {

        statusComponentes = "Sem estoque";

    } else if (componente.quantidade <= componente.estoque) {

        statusComponentes = "Estoque baixo";

    } else {

        statusComponentes = "Em estoque";

    }


    /* ----------------------------------------
       CRIAÇÃO DA LINHA E DAS CÉLULAS
    ---------------------------------------- */

    const novaLinha = document.createElement("tr");

    // Código
    const celulaCodigo = document.createElement("td");
    celulaCodigo.textContent = componente.codigo;

    // Nome
    const celulaNome = document.createElement("td");
    celulaNome.textContent = componente.nome;

    // Marca
    const celulaMarca = document.createElement("td");
    celulaMarca.textContent = componente.marca;

    // Tamanho
    const celulaTamanho = document.createElement("td");
    celulaTamanho.textContent = componente.tamanho;

    // Quantidade
    const celulaQuantidade = document.createElement("td");
    celulaQuantidade.textContent = componente.quantidade;

    // Estoque mínimo
    const celulaEstoque = document.createElement("td");
    celulaEstoque.textContent = componente.estoque;


    /* ----------------------------------------
       CRIAÇÃO DA CÉLULA DE STATUS
    ---------------------------------------- */

    const celulaStatus = document.createElement("td");

    const spanStatus = document.createElement("span");

    // Adiciona o texto do status
    spanStatus.textContent = statusComponentes;

    // Adiciona a classe principal
    spanStatus.classList.add("status");

    // Adiciona a classe de acordo com o status
    if (statusComponentes === "Sem estoque") {

        spanStatus.classList.add("status-sem-estoque");

    } else if (statusComponentes === "Estoque baixo") {

        spanStatus.classList.add("status-baixo");

    } else {

        spanStatus.classList.add("status");

    }

    // Adiciona o span dentro da célula
    celulaStatus.appendChild(spanStatus);


    /* ----------------------------------------
       CRIAÇÃO DA CÉLULA DE AÇÕES
    ---------------------------------------- */

    const celulaAcoes = document.createElement("td");

    // Adiciona a classe para estilizar a célula
    celulaAcoes.classList.add("celula-acoes");

    // Cria o ícone de editar
    const iconeEditar = document.createElement("i");

    iconeEditar.classList.add(
        "fa-solid",
        "fa-pen",
        "icone-editar"
    );

    // Cria o ícone de excluir
    const iconeExcluir = document.createElement("i");

    iconeExcluir.classList.add(
        "fa-solid",
        "fa-trash-can",
        "icone-excluir"
    );

    // Adiciona os ícones dentro da célula
    celulaAcoes.appendChild(iconeEditar);
    celulaAcoes.appendChild(iconeExcluir);


    /* ----------------------------------------
       ADICIONA AS CÉLULAS À LINHA
    ---------------------------------------- */

    novaLinha.appendChild(celulaCodigo);
    novaLinha.appendChild(celulaNome);
    novaLinha.appendChild(celulaMarca);
    novaLinha.appendChild(celulaTamanho);
    novaLinha.appendChild(celulaQuantidade);
    novaLinha.appendChild(celulaEstoque);
    novaLinha.appendChild(celulaStatus);
    novaLinha.appendChild(celulaAcoes);

    // Adiciona a linha à tabela
    corpoTabela.appendChild(novaLinha);

}


/* ========================================
   CADASTRO DE COMPONENTES
======================================== */

formComponente.addEventListener("submit", function (event) {

    // Impede que a página seja recarregada
    event.preventDefault();


    /* ----------------------------------------
       CAPTURA DOS DADOS DO FORMULÁRIO
    ---------------------------------------- */

    const nomeComponente = document.querySelector("#nome").value;

    const quantidadeComponente = Number(
        document.querySelector("#quantidade").value
    );

    const marcaComponente = document.querySelector("#marca").value;

    const tamanhoComponente = document.querySelector("#tamanho").value;

    const campoEstoqueMinimo = document.querySelector("#estoque-minimo");

    // Verifica se o campo existe no HTML
    if (!campoEstoqueMinimo) {

        console.error("Campo estoque-minimo não encontrado.");
        return;

    }

    const estoqueMinimo = Number(campoEstoqueMinimo.value);


    /* ----------------------------------------
       GERAÇÃO DO CÓDIGO DO COMPONENTE
    ---------------------------------------- */

    ultimoCodigo++;

    // Transforma o número em texto
    const texto = ultimoCodigo.toString();

    // Formata o número com zeros à esquerda
    const numeroFormatado = texto.padStart(3, "0");

    // Gera o código do componente
    const codigoComponente = "COMP-" + numeroFormatado;


    /* ----------------------------------------
       OBJETO DO COMPONENTE
    ---------------------------------------- */

    const componente = {

        codigo: codigoComponente,
        nome: nomeComponente,
        quantidade: quantidadeComponente,
        marca: marcaComponente,
        tamanho: tamanhoComponente,
        estoque: estoqueMinimo

    };


    /* ----------------------------------------
       ARMAZENAMENTO DOS COMPONENTES
    ---------------------------------------- */

    // Adiciona o objeto ao array
    componentes.push(componente);

    // Converte o array em texto JSON
    const componentesJSON = JSON.stringify(componentes);

    // Salva os componentes no localStorage
    localStorage.setItem("componentes", componentesJSON);

    localStorage.setItem("ultimocodigo", ultimoCodigo);


    /* ----------------------------------------
       FINALIZAÇÃO DO CADASTRO
    ---------------------------------------- */

    // Cria a linha do componente cadastrado
    criarLinhaComponente(componente);

    // Limpa os campos do formulário
    formComponente.reset();

    // Fecha o modal de cadastro
    modalComponente.classList.remove("ativo");

    // Atualiza a pesquisa e o filtro
    atualizarTabela();

});


/* ========================================
   EXIBIÇÃO DOS COMPONENTES SALVOS
======================================== */

// Percorre o array de componentes recuperados
componentes.forEach(function (componente) {

    // Cria uma linha para cada componente
    criarLinhaComponente(componente);

});

// Atualiza a tabela
atualizarTabela();
