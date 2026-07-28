import { Request, Response } from "express";
import { LancheService } from "../services/LancheService";

export const LancheController = {
  listar: async (req: Request, res: Response) => {
    const itens = await LancheService.listar();
    res.json(itens);
  },

  buscarPorId: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const item = await LancheService.buscarPorId(id);

    if (!item) {
      return res.status(404).json({ mensagem: "Item não encontrado" });
    }

    res.json(item);
  },

  criar: async (req: Request, res: Response) => {
    const { nome, descricao, imagem } = req.body;
    const novo = await LancheService.criar({ nome, descricao, imagem });
    res.status(201).json(novo);
  },

  atualizar: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { nome, descricao, imagem } = req.body;

    const atualizado = await LancheService.atualizar(id, {
      nome,
      descricao,
      imagem,
    });

    res.json(atualizado);
  },

  deletar: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await LancheService.deletar(id);
    res.status(204).send();
  },
};
