// admin.js — painel de administração

var API_BASE = "http://localhost:3000/api";

document.addEventListener("DOMContentLoaded", function () {
  carregarPocoes();

  var btnCadastrar = document.getElementById("btn-cadastrar");
  btnCadastrar.addEventListener("click", cadastrarPocao);
});

function carregarPocoes() {
  var container = document.getElementById("admin-lista");

  fetch(API_BASE + "/pocoes")
    .then(function (res) {
      if (!res.ok) throw new Error("Falha na requisição");
      return res.json();
    })
    .then(function (pocoes) {
      if (pocoes.length === 0) {
        container.innerHTML = "<p class='carregando'>Nenhuma poção cadastrada.</p>";
        return;
      }
      renderizarTabela(pocoes, container);
    })
    .catch(function (err) {
      console.error(err);
      container.innerHTML = "<p class='erro-msg'>Erro ao carregar poções. Servidor offline?</p>";
    });
}

function renderizarTabela(pocoes, container) {
  var tabela = document.createElement("table");
  tabela.className = "admin-table";

  tabela.innerHTML =
    "<thead><tr>" +
      "<th>Imagem</th>" +
      "<th>Nome</th>" +
      "<th>Preço</th>" +
      "<th>Ação</th>" +
    "</tr></thead>";

  var tbody = document.createElement("tbody");

  pocoes.forEach(function (pocao) {
    var tr = document.createElement("tr");

    var imgSrc = pocao.imagem || "https://via.placeholder.com/50?text=?";

    tr.innerHTML =
      '<td><img class="img-thumb" src="' + imgSrc + '" alt="' + pocao.nome + '" onerror="this.src=\'https://via.placeholder.com/50?text=?\'" /></td>' +
      "<td>" + pocao.nome + "</td>" +
      "<td>" + pocao.preco + " moedas</td>" +
      '<td><button class="btn-remover" data-id="' + pocao.id + '">Remover</button></td>';

    tbody.appendChild(tr);
  });

  tabela.appendChild(tbody);
  container.innerHTML = "";
  container.appendChild(tabela);

  // eventos dos botões de remover
  var botoesRemover = container.querySelectorAll(".btn-remover");
  botoesRemover.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-id");
      removerPocao(id);
    });
  });
}

function cadastrarPocao() {
  var nome = document.getElementById("nome").value.trim();
  var descricao = document.getElementById("descricao").value.trim();
  var imagem = document.getElementById("imagem").value.trim();
  var preco = document.getElementById("preco").value.trim();
  var erroDiv = document.getElementById("form-erro");

  // validação simples
  if (!nome || !descricao || !preco) {
    erroDiv.style.display = "block";
    erroDiv.textContent = "Por favor, preencha todos os campos obrigatórios.";
    return;
  }

  if (isNaN(Number(preco)) || Number(preco) < 0) {
    erroDiv.style.display = "block";
    erroDiv.textContent = "O preço deve ser um número válido.";
    return;
  }

  erroDiv.style.display = "none";

  var dados = {
    nome: nome,
    descricao: descricao,
    imagem: imagem,
    preco: Number(preco)
  };

  fetch(API_BASE + "/pocoes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dados)
  })
    .then(function (res) {
      if (!res.ok) throw new Error("Erro ao cadastrar");
      return res.json();
    })
    .then(function () {
      // limpa o formulário
      document.getElementById("nome").value = "";
      document.getElementById("descricao").value = "";
      document.getElementById("imagem").value = "";
      document.getElementById("preco").value = "";

      // recarrega a lista
      carregarPocoes();
    })
    .catch(function (err) {
      console.error(err);
      erroDiv.style.display = "block";
      erroDiv.textContent = "Erro ao cadastrar a poção. Tente novamente.";
    });
}

function removerPocao(id) {
  if (!confirm("Tem certeza que deseja remover esta poção?")) {
    return;
  }

  fetch(API_BASE + "/pocoes/" + id, {
    method: "DELETE"
  })
    .then(function (res) {
      if (!res.ok) throw new Error("Erro ao remover");
      return res.json();
    })
    .then(function () {
      carregarPocoes();
    })
    .catch(function (err) {
      console.error(err);
      alert("Erro ao remover a poção.");
    });
}
