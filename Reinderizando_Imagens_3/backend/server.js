const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(cors());


// ========================================
// PASTA DO CARROSSEL
// ========================================

const pastaCarrossel = path.join(
  __dirname,
  "assets",
  "carrossel"
);


// ========================================
// PASTA DAS IMAGENS PARA ESCOLHA
// ========================================

const pastaImagens = path.join(
  __dirname,
  "imagens"
);


// ========================================
// ACESSO ÀS IMAGENS DO CARROSSEL
// ========================================

app.use(
  "/assets/carrossel",
  express.static(pastaCarrossel)
);


// ========================================
// ACESSO ÀS IMAGENS DA PASTA IMAGENS
// ========================================

app.use(
  "/imagens",
  express.static(pastaImagens)
);


// ========================================
// API DO CARROSSEL
// ========================================

app.get("/api/imagens", (req, res) => {

  fs.readdir(pastaCarrossel, (erro, arquivos) => {

    if (erro) {

      return res.status(500).json({
        erro: "Erro ao ler a pasta do carrossel"
      });

    }


    const imagens = arquivos

      .filter((arquivo) => {

        const extensao = path
          .extname(arquivo)
          .toLowerCase();

        return [
          ".jpg",
          ".jpeg",
          ".png",
          ".gif",
          ".webp"
        ].includes(extensao);

      })

      .map((arquivo, index) => {

        return {
          id: index + 1,
          nome: arquivo,
          arquivo: arquivo
        };

      });


    res.json(imagens);

  });

});


// ========================================
// NOVA API
// IMAGENS DA PASTA backend/imagens
// ========================================

app.get("/api/imagens-escolha", (req, res) => {

  fs.readdir(pastaImagens, (erro, arquivos) => {

    if (erro) {

      return res.status(500).json({
        erro: "Erro ao ler a pasta de imagens"
      });

    }


    const imagens = arquivos

      .filter((arquivo) => {

        const extensao = path
          .extname(arquivo)
          .toLowerCase();

        return [
          ".jpg",
          ".jpeg",
          ".png",
          ".gif",
          ".webp"
        ].includes(extensao);

      })

      .map((arquivo, index) => {

        return {
          id: index + 1,
          nome: arquivo,
          arquivo: arquivo
        };

      });


    res.json(imagens);

  });

});


// ========================================
// SERVIDOR
// ========================================

app.listen(3001, () => {

  console.log("Backend rodando!");
  console.log("http://localhost:3001");

});