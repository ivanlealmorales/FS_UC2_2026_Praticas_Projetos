const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mysql = require("mysql2/promise");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(uploadDir));

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, name);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);

    if (ext && mime) {
      cb(null, true);
    } else {
      cb(new Error("Apenas imagens JPG, PNG, WEBP ou GIF são permitidas."));
    }
  }
});

app.get("/", (req, res) => {
  res.json({
    mensagem: "API da Loja de Informática funcionando!"
  });
});

app.get("/api/produtos", async (req, res) => {
  try {
    const [produtos] = await pool.query(
      "SELECT * FROM produtos ORDER BY id DESC"
    );

    res.json(produtos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao buscar produtos." });
  }
});

app.post("/api/produtos", upload.single("imagem"), async (req, res) => {
  try {
    const { nome, descricao, preco } = req.body;

    if (!nome || !preco) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }

      return res.status(400).json({
        erro: "Nome e preço são obrigatórios."
      });
    }

    const imagem = req.file ? req.file.filename : null;

    const [resultado] = await pool.query(
      `INSERT INTO produtos (nome, descricao, preco, imagem)
       VALUES (?, ?, ?, ?)`,
      [nome, descricao || null, preco, imagem]
    );

    res.status(201).json({
      mensagem: "Produto cadastrado com sucesso.",
      id: resultado.insertId
    });
  } catch (error) {
    console.error(error);

    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      erro: "Erro ao cadastrar produto."
    });
  }
});

app.delete("/api/produtos/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [produtos] = await pool.query(
      "SELECT imagem FROM produtos WHERE id = ?",
      [id]
    );

    if (produtos.length === 0) {
      return res.status(404).json({
        erro: "Produto não encontrado."
      });
    }

    const imagem = produtos[0].imagem;

    await pool.query(
      "DELETE FROM produtos WHERE id = ?",
      [id]
    );

    if (imagem) {
      const caminhoImagem = path.join(uploadDir, imagem);

      if (fs.existsSync(caminhoImagem)) {
        fs.unlinkSync(caminhoImagem);
      }
    }

    res.json({
      mensagem: "Produto excluído com sucesso."
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      erro: "Erro ao excluir produto."
    });
  }
});

app.post("/api/clientes", async (req, res) => {
  try {
    const { nome, cpf, telefone, email, endereco } = req.body;

    if (!nome || !cpf) {
      return res.status(400).json({
        erro: "Nome e CPF são obrigatórios."
      });
    }

    const [existentes] = await pool.query(
      "SELECT id FROM clientes WHERE cpf = ?",
      [cpf]
    );

    if (existentes.length > 0) {
      return res.status(400).json({
        erro: "Já existe um cliente cadastrado com este CPF."
      });
    }

    const [resultado] = await pool.query(
      `INSERT INTO clientes (nome, cpf, telefone, email, endereco)
       VALUES (?, ?, ?, ?, ?)`,
      [nome, cpf, telefone || null, email || null, endereco || null]
    );

    res.status(201).json({
      mensagem: "Cliente cadastrado com sucesso.",
      id: resultado.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      erro: "Erro ao cadastrar cliente."
    });
  }
});

app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      erro: "Erro no upload da imagem. O arquivo pode ter mais de 5 MB."
    });
  }

  if (error) {
    return res.status(400).json({
      erro: error.message
    });
  }

  next();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
