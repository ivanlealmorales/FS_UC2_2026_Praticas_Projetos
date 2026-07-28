import { Request, Response } from "express";
import { SucoService } from "../services/SucoService";

export const SucoController = {
  listar: async (req: Request, res: Response) => {
    const itens = await SucoService.listar();
    res.json(itens);
  },

  buscarPorId: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const item = await SucoService.buscarPorId(id);

    if (!item) {
      return res.status(404).json({ mensagem: "Item não encontrado" });
    }

    res.json(item);
  },

  criar: async (req: Request, res: Response) => {
    const { nome, descricao, imagem } = req.body;
    const novo = await SucoService.criar({ nome, descricao, imagem });
    res.status(201).json(novo);
  },

  atualizar: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { nome, descricao, imagem } = req.body;

    const atualizado = await SucoService.atualizar(id, {
      nome,
      descricao,
      imagem,
    });

    res.json(atualizado);
  },

  deletar: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await SucoService.deletar(id);
    res.status(204).send();
  },
};
