import express from "express";
import cors from "cors";
import { Sequelize, DataTypes } from "sequelize";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend/public")));

// -------- banco em memória (conforme exigido) --------
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: ":memory:",
  logging: false,
});

// -------- modelo Pocao --------
const Pocao = sequelize.define("Pocao", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  imagem: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  preco: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
}, {
  timestamps: false,
});

// -------- seed e sincronização --------
async function iniciarBanco() {
  await sequelize.sync();

  await Pocao.bulkCreate([
    {
      nome: "Poção Blue Sky",
      descricao: "Essa poção provê um surto de inspiração por 24 horas. Foi utilizada por John Lennon quando escreveu Lucy in the Sky with Diamonds.",
      imagem: "/images/rsz-sky.png",
      preco: 300,
    },
    {
      nome: "Poção do Perfume Misterioso",
      descricao: "Essa poção faz com que você fique cheirando lilás e groselha por 24 dias. Essência muito admirada pelos bruxos.",
      imagem: "/images/rsz-lilas.png",
      preco: 200,
    },
    {
      nome: "Poção de Pinus",
      descricao: "Essa poção faz com que você fique 10 cm mais alto! Observação: efeitos colaterais desconhecidos.",
      imagem: "/images/rsz-pinus.png",
      preco: 3000,
    },
    {
      nome: "Poção da Beleza Eterna",
      descricao: "Veneno que mata rápido.",
      imagem: "/images/rsz-1beleza.png",
      preco: 100,
    },
    {
      nome: "Poção do Arco Íro",
      descricao: "Traz felicidade momentânea. Pode durar de 10 minutos a 2 dias.",
      imagem: "/images/rsz-2unicornio.png",
      preco: 120,
    },
    {
      nome: "Caldeirão das Verdades Secretas",
      descricao: "As pessoas lhe dirão apenas verdades por 1 hora. É necessário beber os 5L.",
      imagem: "/images/rsz-verdades.png",
      preco: 150,
    },
  ]);
}

// -------- rotas da API --------

app.get("/api/pocoes", async (req, res) => {
  const pocoes = await Pocao.findAll();
  res.json(pocoes);
});

app.get("/api/pocoes/:id", async (req, res) => {
  const pocao = await Pocao.findByPk(req.params.id);
  if (!pocao) {
    return res.status(404).json({ erro: "Poção não encontrada" });
  }
  res.json(pocao);
});

app.post("/api/pocoes", async (req, res) => {
  const { nome, descricao, imagem, preco } = req.body;

  if (!nome || !descricao || preco === undefined) {
    return res.status(400).json({ erro: "nome, descricao e preco são obrigatórios" });
  }

  const novaPocao = await Pocao.create({ nome, descricao, imagem: imagem || "", preco });
  res.status(201).json(novaPocao);
});

app.delete("/api/pocoes/:id", async (req, res) => {
  const pocao = await Pocao.findByPk(req.params.id);
  if (!pocao) {
    return res.status(404).json({ erro: "Poção não encontrada" });
  }
  await pocao.destroy();
  res.json({ mensagem: "Poção removida com sucesso" });
});

app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/public/admin.html"));
});

// -------- iniciar --------
iniciarBanco().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
});
