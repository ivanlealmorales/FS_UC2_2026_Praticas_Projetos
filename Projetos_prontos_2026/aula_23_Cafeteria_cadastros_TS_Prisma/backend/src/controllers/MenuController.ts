
import { Request, Response } from "express";
// Importa os tipos Request e Response usados pelo Express para lidar com requisições e respostas.
import { MenuService } from "../services/MenuService";


// Importa o MenuService, que contém as funções que acessam o banco de dados.
export const MenuController = {
// Cria um objeto que guarda todas as funções de controle (listar, criar, atualizar etc).
  listar: async (req: Request, res: Response) => {
// Define a função que será chamada quando alguém pedir para listar os itens do menu.
    const itens = await MenuService.listar();
// Chama o service para buscar todos os itens do banco.
    res.json(itens);
  },

// Envia os itens encontrados como resposta em formato JSON.
  buscarPorId: async (req: Request, res: Response) => {

// Define a função que busca um único item pelo ID.
    const id = Number(req.params.id);
// Pega o ID enviado na URL e converte para número.
    const item = await MenuService.buscarPorId(id);
// Chama o service para procurar esse item no banco.
    if (!item) {
      return res.status(404).json({ mensagem: "Item não encontrado" });
    }
// Se o item não existir, responde com erro 404.
    res.json(item);
  },
// Se existir, envia o item encontrado como resposta.
  criar: async (req: Request, res: Response) => {
// Define a função que cria um novo item no menu.
    const { nome, descricao, imagem } = req.body;
// Recebe do corpo da requisição os dados que serão usados para criar o item.
    const novo = await MenuService.criar({ nome, descricao, imagem });
// Chama o service para salvar o novo item no banco.
    res.status(201).json(novo);
  },
// Envia resposta 201 (criado) junto com o item novo.
  atualizar: async (req: Request, res: Response) => {

// Define a função que atualiza um item já existente.
    const id = Number(req.params.id);

// Pega o ID do item que deve ser atualizado.
    const { nome, descricao, imagem } = req.body;

// Recebe apenas os dados que serão alterados.
    const atualizado = await MenuService.atualizar(id, {
      nome,
      descricao,
      imagem,
    });
// Chama o service para atualizar o item no banco.
    res.json(atualizado);
  },


// Envia o item atualizado como resposta.
  deletar: async (req: Request, res: Response) => {

// Define a função que será responsável por excluir um item.
    const id = Number(req.params.id);

// Pega o ID do item que será deletado.
    await MenuService.deletar(id);

// Chama o service para excluir o item do banco.
    res.status(204).send();
  },
}
// Envia resposta 204 (sem conteúdo), indicando que a remoção foi concluída