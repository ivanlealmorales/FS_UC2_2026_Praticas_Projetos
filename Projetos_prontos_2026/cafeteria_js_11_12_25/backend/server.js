// ===============================================
// 📌 IMPORTAÇÕES PRINCIPAIS
// ===============================================
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const mysql = require("mysql2/promise");

// ===============================================
// 📌 CONFIGURAÇÃO DO APP
// ===============================================
const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

let db;

// ===============================================
// 🚀 INICIALIZA SERVIDOR + CRIA TABELAS
// ===============================================
async function startServer() {
  try {
    db = await mysql.createPool({
      host: "localhost",
      user: "root",
      password: "",
      database: "cafeteria",
    });

    console.log("MySQL conectado!");

    // TABELA MENU
    await db.query(`
      CREATE TABLE IF NOT EXISTS menu (
        id VARCHAR(255) PRIMARY KEY,
        nome VARCHAR(255),
        descricao TEXT,
        imagem VARCHAR(255)
      )
    `);

    // TABELA LANCHES
    await db.query(`
      CREATE TABLE IF NOT EXISTS lanches (
        id VARCHAR(255) PRIMARY KEY,
        nome VARCHAR(255),
        descricao TEXT,
        imagem VARCHAR(255)
      )
    `);

    // TABELA SUCOS
    await db.query(`
      CREATE TABLE IF NOT EXISTS sucos (
        id VARCHAR(255) PRIMARY KEY,
        nome VARCHAR(255),
        descricao TEXT,
        imagem VARCHAR(255)
      )
    `);

    // TABELA RECEITAS (sem imagem)
    await db.query(`
      CREATE TABLE IF NOT EXISTS receitas (
        id VARCHAR(255) PRIMARY KEY,
        nome VARCHAR(255),
        descricao TEXT
      )
    `);

    // TABELA CLIENTES (omitida - usaremos pessoafisica)
    // TABELA PESSOA FISICA
    await db.query(`
      CREATE TABLE IF NOT EXISTS pessoafisica (
        id VARCHAR(255) PRIMARY KEY,
        nome VARCHAR(255),
        telefone VARCHAR(255),
        endereco VARCHAR(255),
        numero VARCHAR(50),
        bairro VARCHAR(255),
        cidade VARCHAR(255),
        estado VARCHAR(255)
      )
    `);

    console.log("Tabelas verificadas!");

    const PORT = 3001;
    app.listen(PORT, () => console.log(`Backend rodando na porta ${PORT}`));

  } catch (err) {
    console.error("Erro ao iniciar servidor:", err);
  }
}

startServer();


// =====================================================
// 📁 CONFIGURAÇÃO DE UPLOAD (PASTAS E MULTER) — MENU/LANCHES/SUCOS
// =====================================================

// -------- MENU --------
const uploadMenuDir = path.join(__dirname, "uploads", "menu");
if (!fs.existsSync(uploadMenuDir)) fs.mkdirSync(uploadMenuDir, { recursive: true });

const storageMenu = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadMenuDir),
  filename: (req, file, cb) => cb(null, uuidv4() + path.extname(file.originalname)),
});
const uploadMenu = multer({ storage: storageMenu });

// -------- LANCHES --------
const uploadLanchesDir = path.join(__dirname, "uploads", "lanches");
if (!fs.existsSync(uploadLanchesDir)) fs.mkdirSync(uploadLanchesDir, { recursive: true });

const storageLanches = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadLanchesDir),
  filename: (req, file, cb) => cb(null, uuidv4() + path.extname(file.originalname)),
});
const uploadLanches = multer({ storage: storageLanches });

// -------- SUCOS --------
const uploadSucosDir = path.join(__dirname, "uploads", "sucos");
if (!fs.existsSync(uploadSucosDir)) fs.mkdirSync(uploadSucosDir, { recursive: true });

const storageSucos = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadSucosDir),
  filename: (req, file, cb) => cb(null, uuidv4() + path.extname(file.originalname)),
});
const uploadSucos = multer({ storage: storageSucos });


// =====================================================
// 📌 ROTAS MENU
// =====================================================
app.get("/menu", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM menu");
  res.json(rows);
});

app.post("/menu", uploadMenu.single("imagem"), async (req, res) => {
  try {
    const { nome, descricao } = req.body;
    const id = uuidv4();
    const imagemPath = req.file ? `/uploads/menu/${req.file.filename}` : null;

    await db.query(
      "INSERT INTO menu (id, nome, descricao, imagem) VALUES (?, ?, ?, ?)",
      [id, nome, descricao, imagemPath]
    );

    const [rows] = await db.query("SELECT * FROM menu WHERE id = ?", [id]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Erro no POST /menu:", err);
    res.status(500).json({ error: "Erro ao cadastrar menu" });
  }
});

// UPDATE MENU
app.put("/menu/:id", async (req, res) => {
  try {
    const { nome, descricao } = req.body;

    await db.query(
      "UPDATE menu SET nome = ?, descricao = ? WHERE id = ?",
      [nome, descricao, req.params.id]
    );

    res.json({ message: "Menu atualizado!" });
  } catch (err) {
    console.error("Erro ao atualizar menu:", err);
    res.status(500).json({ error: "Erro ao atualizar menu" });
  }
});

// DELETE MENU
app.delete("/menu/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query("SELECT imagem FROM menu WHERE id = ?", [id]);

    // remove imagem
    if (rows.length > 0 && rows[0].imagem) {
      const imgPath = path.join(__dirname, rows[0].imagem);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await db.query("DELETE FROM menu WHERE id = ?", [id]);

    res.json({ message: "Menu excluído!" });
  } catch (err) {
    console.error("Erro ao excluir menu:", err);
    res.status(500).json({ error: "Erro ao excluir menu" });
  }
});


// =====================================================
// 📌 ROTAS LANCHES
// =====================================================
app.get("/lanches", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM lanches");
  res.json(rows);
});

app.post("/lanches", uploadLanches.single("imagem"), async (req, res) => {
  try {
    const { nome, descricao } = req.body;
    const id = uuidv4();
    const imagemPath = req.file ? `/uploads/lanches/${req.file.filename}` : null;

    await db.query(
      "INSERT INTO lanches (id, nome, descricao, imagem) VALUES (?, ?, ?, ?)",
      [id, nome, descricao, imagemPath]
    );

    const [rows] = await db.query("SELECT * FROM lanches WHERE id = ?", [id]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Erro no POST /lanches:", err);
    res.status(500).json({ error: "Erro ao cadastrar lanche" });
  }
});

// UPDATE LANCHES
app.put("/lanches/:id", async (req, res) => {
  try {
    const { nome, descricao } = req.body;

    await db.query(
      "UPDATE lanches SET nome = ?, descricao = ? WHERE id = ?",
      [nome, descricao, req.params.id]
    );

    res.json({ message: "Lanche atualizado!" });
  } catch (err) {
    console.error("Erro ao atualizar lanche:", err);
    res.status(500).json({ error: "Erro ao atualizar lanche" });
  }
});

// DELETE LANCHES
app.delete("/lanches/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query("SELECT imagem FROM lanches WHERE id = ?", [id]);

    if (rows.length > 0 && rows[0].imagem) {
      const imgPath = path.join(__dirname, rows[0].imagem);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await db.query("DELETE FROM lanches WHERE id = ?", [id]);

    res.json({ message: "Lanche excluído!" });
  } catch (err) {
    console.error("Erro ao excluir lanche:", err);
    res.status(500).json({ error: "Erro ao excluir lanche" });
  }
});


// =====================================================
// 📌 ROTAS SUCOS
// =====================================================
app.get("/sucos", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM sucos");
  res.json(rows);
});

app.post("/sucos", uploadSucos.single("imagem"), async (req, res) => {
  try {
    const { nome, descricao } = req.body;
    const id = uuidv4();
    const imagemPath = req.file ? `/uploads/sucos/${req.file.filename}` : null;

    await db.query(
      "INSERT INTO sucos (id, nome, descricao, imagem) VALUES (?, ?, ?, ?)",
      [id, nome, descricao, imagemPath]
    );

    const [rows] = await db.query("SELECT * FROM sucos WHERE id = ?", [id]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Erro no POST /sucos:", err);
    res.status(500).json({ error: "Erro ao cadastrar suco" });
  }
});

// UPDATE SUCOS
app.put("/sucos/:id", async (req, res) => {
  try {
    const { nome, descricao } = req.body;

    await db.query(
      "UPDATE sucos SET nome = ?, descricao = ? WHERE id = ?",
      [nome, descricao, req.params.id]
    );

    res.json({ message: "Suco atualizado!" });
  } catch (err) {
    console.error("Erro ao atualizar suco:", err);
    res.status(500).json({ error: "Erro ao atualizar suco" });
  }
});

// DELETE SUCOS
app.delete("/sucos/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query("SELECT imagem FROM sucos WHERE id = ?", [id]);

    if (rows.length > 0 && rows[0].imagem) {
      const imgPath = path.join(__dirname, rows[0].imagem);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await db.query("DELETE FROM sucos WHERE id = ?", [id]);

    res.json({ message: "Suco excluído!" });
  } catch (err) {
    console.error("Erro ao excluir suco:", err);
    res.status(500).json({ error: "Erro ao excluir suco" });
  }
});


// =====================================================
// 📌 ROTAS RECEITAS
// =====================================================
app.get("/receitas", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM receitas");
  res.json(rows);
});

app.post("/receitas", async (req, res) => {
  try {
    const { nome, descricao } = req.body;
    const id = uuidv4();

    await db.query(
      "INSERT INTO receitas (id, nome, descricao) VALUES (?, ?, ?)",
      [id, nome, descricao]
    );

    const [rows] = await db.query("SELECT * FROM receitas WHERE id = ?", [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error("Erro ao cadastrar receita:", err);
    res.status(500).json({ error: "Erro ao cadastrar receita" });
  }
});

app.put("/receitas/:id", async (req, res) => {
  try {
    const { nome, descricao } = req.body;

    await db.query(
      "UPDATE receitas SET nome = ?, descricao = ? WHERE id = ?",
      [nome, descricao, req.params.id]
    );

    res.json({ message: "Receita atualizada!" });
  } catch (err) {
    console.error("Erro ao atualizar receita:", err);
    res.status(500).json({ error: "Erro ao atualizar receita" });
  }
});

app.delete("/receitas/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM receitas WHERE id = ?", [req.params.id]);
    res.json({ message: "Receita excluída!" });
  } catch (err) {
    console.error("Erro ao excluir receita:", err);
    res.status(500).json({ error: "Erro ao excluir receita" });
  }
});


// =====================================================
// 📌 ROTAS PESSOA FÍSICA (clientes)
// =====================================================
app.get("/pessoafisica", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM pessoafisica");
  res.json(rows);
});

app.post("/pessoafisica", async (req, res) => {
  try {
    const { nome, telefone, endereco, numero, bairro, cidade, estado } = req.body;
    const id = uuidv4();

    await db.query(
      "INSERT INTO pessoafisica (id, nome, telefone, endereco, numero, bairro, cidade, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [id, nome, telefone, endereco, numero, bairro, cidade, estado]
    );

    const [rows] = await db.query("SELECT * FROM pessoafisica WHERE id = ?", [id]);
    res.status(201).json(rows[0]);

  } catch (err) {
    console.error("Erro /pessoafisica POST:", err);
    res.status(500).json({ error: "Erro ao cadastrar pessoa física" });
  }
});

app.put("/pessoafisica/:id", async (req, res) => {
  try {
    const { nome, telefone, endereco, numero, bairro, cidade, estado } = req.body;
    const { id } = req.params;

    await db.query(
      "UPDATE pessoafisica SET nome=?, telefone=?, endereco=?, numero=?, bairro=?, cidade=?, estado=? WHERE id=?",
      [nome, telefone, endereco, numero, bairro, cidade, estado, id]
    );

    res.json({ message: "Pessoa física atualizada!" });
  } catch (err) {
    console.error("Erro PUT /pessoafisica:", err);
    res.status(500).json({ error: "Erro ao atualizar pessoa física" });
  }
});

app.delete("/pessoafisica/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM pessoafisica WHERE id=?", [req.params.id]);
    res.json({ message: "Pessoa física excluída!" });
  } catch (err) {
    console.error("Erro DELETE /pessoafisica:", err);
    res.status(500).json({ error: "Erro ao excluir pessoa física" });
  }
});
