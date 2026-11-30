
/* ========================================
   PORTFÓLIO PESSOAL - CRISTINA ROCHA
   Arquivo responsável pelas interações
   e funcionalidades do cartão digital.
======================================== */


/* ========================================
   01. CONFIGURAÇÕES DO WHATSAPP
   Define o endereço utilizado na geração
   do QR Code de contato.
======================================== */

// Link de acesso direto à conversa no WhatsApp
const whatsappLink =
    "https://wa.me/5585999203459?text=" +
    encodeURIComponent(
        "Olá, Cristina! Conheci seu portfólio e gostaria de conversar com você."
    );


/* ========================================
   02. ELEMENTOS DO HTML
   Captura os elementos utilizados
   pelas funcionalidades do portfólio.
======================================== */

// Área onde o QR Code será exibido
const areaQRCode = document.getElementById("qrcode");


/* ========================================
   03. GERAÇÃO DO QR CODE
   Cria um código para acessar diretamente
   a conversa no WhatsApp.
======================================== */

/**
 * Gera o QR Code de contato.
 *
 * Verifica se a área de exibição e a biblioteca
 * QRCode.js estão disponíveis antes da geração.
 */
function gerarQRCode() {

    // Verifica se o elemento existe no HTML
    if (!areaQRCode) {
        console.error("Elemento do QR Code não encontrado.");
        return;
    }

    // Verifica se a biblioteca QRCode.js foi carregada
    if (typeof QRCode === "undefined") {
        console.error("Biblioteca QRCode.js não foi carregada.");
        return;
    }

    // Evita gerar o mesmo QR Code mais de uma vez
    if (areaQRCode.dataset.gerado === "true") {
        return;
    }

    // Cria o QR Code com o endereço do WhatsApp
    new QRCode(areaQRCode, {
        text: whatsappLink,
        width: 180,
        height: 180,
        colorDark: "#202820",
        colorLight: "#FFFFFF",
        correctLevel: QRCode.CorrectLevel.H
    });

    // Registra que o QR Code já foi gerado
    areaQRCode.dataset.gerado = "true";

    console.log("QR Code gerado com sucesso!");
}


/* ========================================
   04. FILTROS DE PROJETOS
   Permite visualizar os projetos de acordo
   com a categoria selecionada.
======================================== */

/**
 * Configura os filtros da seção de projetos.
 *
 * Cada botão possui um atributo data-filter.
 * Cada projeto possui um atributo data-category.
 *
 * Quando o usuário seleciona uma categoria,
 * somente os projetos correspondentes são exibidos.
 */
function configurarFiltrosProjetos() {

    // Captura todos os botões de filtro
    const botoesFiltro = document.querySelectorAll(
        ".filtros-projetos .filtro-btn"
    );

    // Captura todos os cartões de projetos
    const projetos = document.querySelectorAll(
        ".projetos .projeto"
    );

    // Captura a mensagem exibida quando não há resultados
    const mensagemVazia = document.querySelector(
        ".projetos .mensagem-vazia"
    );

    // Verifica se os elementos necessários existem
    if (!botoesFiltro.length || !projetos.length) {
        console.warn("Elementos dos filtros ou projetos não encontrados.");
        return;
    }

    /**
     * Aplica o filtro selecionado aos projetos.
     *
     * @param {string} categoriaSelecionada - Categoria escolhida.
     */
    function filtrarProjetos(categoriaSelecionada) {

        // Controla quantos projetos correspondem ao filtro
        let projetosEncontrados = 0;

        // Percorre todos os projetos cadastrados
        projetos.forEach(function (projeto) {

            // Lê as categorias cadastradas no HTML
            const categoriasProjeto = (
                projeto.dataset.category || ""
            ).split(/\s+/);

            // O filtro "todos" permite visualizar qualquer projeto
            const corresponde =
                categoriaSelecionada === "todos" ||
                categoriasProjeto.includes(categoriaSelecionada);

            // Exibe ou oculta o cartão conforme a categoria
            projeto.style.display = corresponde ? "" : "none";

            // Conta os projetos encontrados
            if (corresponde) {
                projetosEncontrados++;
            }

        });

        // Exibe uma mensagem quando não existem projetos na categoria
        if (mensagemVazia) {
            mensagemVazia.style.display =
                projetosEncontrados === 0 ? "block" : "none";
        }

        // Atualiza o destaque visual dos botões
        botoesFiltro.forEach(function (botao) {

            const selecionado =
                botao.dataset.filter === categoriaSelecionada;

            // Adiciona ou remove a classe de botão ativo
            botao.classList.toggle("ativo", selecionado);

            // Atualiza o estado para leitores de tela
            botao.setAttribute(
                "aria-pressed",
                selecionado ? "true" : "false"
            );

        });

        console.log(
            `Filtro "${categoriaSelecionada}": ${projetosEncontrados} projeto(s).`
        );
    }

    // Adiciona um evento de clique a cada botão
    botoesFiltro.forEach(function (botao) {

        botao.addEventListener("click", function () {

            // Identifica a categoria do botão selecionado
            const categoriaSelecionada = botao.dataset.filter;

            // Executa a filtragem
            filtrarProjetos(categoriaSelecionada);

        });

    });

    // Inicia a seção exibindo todos os projetos
    filtrarProjetos("todos");

    console.log("Filtros de projetos configurados com sucesso!");
}


/* ========================================
   05. INICIALIZAÇÃO DO PORTFÓLIO
   Aguarda o carregamento do HTML para
   executar as funcionalidades da página.
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Gera o QR Code de contato
    gerarQRCode();

    // Configura os filtros dos projetos
    configurarFiltrosProjetos();

});
