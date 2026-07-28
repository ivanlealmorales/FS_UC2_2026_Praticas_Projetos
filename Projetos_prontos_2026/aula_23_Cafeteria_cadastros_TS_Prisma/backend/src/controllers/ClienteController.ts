import { Request, Response } from "express";
import { ClienteService } from "../services/ClienteService";

export const ClienteController = {
  listar: async (req: Request, res: Response) => {
    const itens = await ClienteService.listar();
    res.json(itens);
  },

  buscarPorId: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const item = await ClienteService.buscarPorId(id);

    if (!item) {
      return res.status(404).json({ mensagem: "Cliente não encontrado" });
    }

    res.json(item);
  },

  criar: async (req: Request, res: Response) => {
    const { nome, cpf, datanascimento } = req.body;

    const dataNascimentoDate = new Date(datanascimento);

    const novo = await ClienteService.criar({
      nome,
      cpf,
      datanascimento: dataNascimentoDate,
    });

    res.status(201).json(novo);
  },

  atualizar: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { nome, cpf, datanascimento } = req.body;

    const dataNascimentoDate = datanascimento
      ? new Date(datanascimento)
      : undefined;

    const atualizado = await ClienteService.atualizar(id, {
      nome,
      cpf,
      datanascimento: dataNascimentoDate,
    });

    res.json(atualizado);
  },

  deletar: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await ClienteService.deletar(id);
    res.status(204).send();
  },
};
