# Poções e Soluções 🧪

**SCC0219 — Introdução ao Desenvolvimento Web**  
Atividade Prática 2

---

## Descrição

Site de vendas para a loja **Poções e Soluções**, de Annabelle Merigold.

Dividido em:
- **Backend**: Node.js + Express + Sequelize + SQLite em memória
- **Frontend**: HTML/CSS/JS

---

## Requisitos

- Node.js v18 ou superior
- npm

---

## Como rodar

### 1. Instalar dependências

```bash
cd backend
npm install sequelize sqlite3
```

### 2. Iniciar o servidor

```bash
npm start
```

O servidor sobe em **http://localhost:3000**.  
O frontend é servido pelo próprio Express como arquivos estáticos.

### 3. Acessar

- **Loja:** http://localhost:3000
- **Administração:** http://localhost:3000/admin

---

## Estrutura

```
.
├── backend/
│   ├── server.js       # Express + Sequelize + rotas da API
│   └── package.json
└── frontend/
    └── public/
        ├── index.html  # página da loja (comprador)
        ├── admin.html  # painel de administração
        ├── css/style.css
        └── js/
            ├── main.js   # AJAX (fetch) para listar poções
            └── admin.js  # cadastrar, listar e remover
```

---

## Rotas da API

| Método | Rota              | Descrição               |
|--------|-------------------|-------------------------|
| GET    | `/api/pocoes`     | Lista todas as poções   |
| GET    | `/api/pocoes/:id` | Retorna uma poção por id|
| POST   | `/api/pocoes`     | Cadastra nova poção     |
| DELETE | `/api/pocoes/:id` | Remove uma poção        |

### Campos de uma poção

```json
{
  "id": 1,
  "nome": "Poção Blue Sky",
  "descricao": "...",
  "imagem": "https://url-da-imagem.com/foto.jpg",
  "preco": 300
}
```

---

## Observações

- Banco de dados **SQLite em memória** via Sequelize (dados resetam ao reiniciar).
- Populado automaticamente com as 6 poções do enunciado.
- Botão "Comprar" não implementado nesta entrega (exibe alert).
- Frontend usa `fetch()` para AJAX com a API.
