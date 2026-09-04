import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Disponibiliza as imagens da pasta uploads
app.use("/uploads", express.static("uploads"));

// Guarda qual imagem está ativa
let imagemAtual = "imagem1.svg";

// Envia o nome da imagem atual
app.get("/api/imagem", (req, res) => {
  res.json({
    imagem: imagemAtual
  });
});

// Altera a imagem atual
app.post("/api/imagem", (req, res) => {
  const { imagem } = req.body;

  imagemAtual = imagem;

  res.json({
    mensagem: "Imagem alterada com sucesso",
    imagem: imagemAtual
  });
});

app.listen(3001, () => {
  console.log("Backend rodando em http://localhost:3001");
});
