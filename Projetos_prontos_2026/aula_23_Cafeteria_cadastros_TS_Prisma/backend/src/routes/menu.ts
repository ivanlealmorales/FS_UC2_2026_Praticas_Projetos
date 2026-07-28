import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { upload } from "../config/upload";

const router = Router();
const prisma = new PrismaClient();

// =============== LISTAR ===============
router.get("/", async (req, res) => {
  const itens = await prisma.menu.findMany();
  res.json(itens);
});

// =============== CRIAR ===============
router.post("/", upload.single("imagem"), async (req, res) => {
  try {
    const { nome, descricao } = req.body;

    const imagem = req.file
      ? `/imagens/${req.file.filename}`
      : null;

    const novo = await prisma.menu.create({
      data: { nome, descricao, imagem }
    });

    res.json(novo);
  } catch (error) {
    console.log(error);
    res.status(500).json({ erro: "Erro ao cadastrar item" });
  }
});

// =============== ATUALIZAR ===============
router.put("/:id", upload.single("imagem"), async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, descricao } = req.body;

    const imagem = req.file
      ? `/imagens/${req.file.filename}`
      : undefined; // undefined → não altera no banco

    const atualizado = await prisma.menu.update({
      where: { id: Number(id) },
      data: {
        nome,
        descricao,
        ...(imagem && { imagem })
      }
    });

    res.json(atualizado);
  } catch (error) {
    console.log(error);
    res.status(500).json({ erro: "Erro ao atualizar item" });
  }
});

// =============== DELETAR ===============
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.menu.delete({
      where: { id: Number(id) }
    });

    res.json({ mensagem: "Excluído com sucesso" });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao excluir item" });
  }
});

export default router;
