// main.js — página principal

const API_BASE = "http://localhost:3000/api";

// busca as poções assim que a página carregar
document.addEventListener("DOMContentLoaded", function () {
  carregarPocoes();
});

function carregarPocoes() {
  var container = document.getElementById("lista-pocoes");

  // fetch é AJAX moderno, funciona em todos os browsers modernos
  fetch(API_BASE + "/pocoes")
    .then(function (resposta) {
      if (!resposta.ok) {
        throw new Error("Erro ao buscar poções: " + resposta.status);
      }
      return resposta.json();
    })
    .then(function (pocoes) {
      if (pocoes.length === 0) {
        container.innerHTML = "<p class='carregando'>Nenhuma poção cadastrada ainda.</p>";
        return;
      }
      renderizarPocoes(pocoes, container);
    })
    .catch(function (erro) {
      console.error(erro);
      container.innerHTML = "<p class='erro-msg'>Não foi possível carregar as poções. Verifique se o servidor está rodando.</p>";
    });
}

function renderizarPocoes(pocoes, container) {
  container.innerHTML = "";

  pocoes.forEach(function (pocao) {
    var card = document.createElement("div");
    card.className = "pocao-card";

    // imagem com fallback
    var imgSrc = pocao.imagem || "https://via.placeholder.com/300x200?text=Sem+Imagem";

    card.innerHTML =
      '<div class="pocao-card-img"><img src="' + imgSrc + '" alt="' + pocao.nome + '" onerror="this.src=\'https://via.placeholder.com/300x200?text=Sem+Imagem\'" /></div>' +
      '<div class="pocao-card-body">' +
        '<h3>' + pocao.nome + '</h3>' +
        '<p>' + pocao.descricao + '</p>' +
        '<div class="pocao-preco">💰 ' + pocao.preco + ' moedas</div>' +
        '<button class="btn-comprar">Comprar</button>' +
      '</div>';

    // botão comprar (funcionalidade não implementada por enquanto)
    var btnComprar = card.querySelector(".btn-comprar");
    btnComprar.addEventListener("click", function () {
      alert("Funcionalidade de compra em breve! 🧪");
    });

    container.appendChild(card);
  });
}
