import prisma from "../prisma/client";
// Importa o Prisma, que é o responsável por fazer operações no banco de dados.
export interface MenuInput {
  nome: string;
  descricao: string;
  imagem: string;
}
// Define os campos obrigatórios para criar um item do menu.
// Todos os campos são necessários.

export interface MenuUpdateInput {
  nome?: string;
  descricao?: string;
  imagem?: string;
}
// Define os campos opcionais usados para atualizar um item do menu.
// O ponto de interrogação (?) significa que o campo é opcional na atualização.
export const MenuService = {
// Inicia o objeto que contém todas as funções de serviço (CRUD do menu).
  listar: () => {
    return prisma.menu.findMany();
  },
// Busca e retorna todos os itens do menu no banco de dados.

  buscarPorId: (id: number) => {
    return prisma.menu.findUnique({
      where: { id },
    });
  },
// Busca um único item do menu pelo seu ID.

  criar: (data: MenuInput) => {
    return prisma.menu.create({ data });
  },
// Cria um novo item no menu usando os dados obrigatórios definidos em MenuInput.

  atualizar: (id: number, data: MenuUpdateInput) => {
    return prisma.menu.update({
      where: { id },
      data,
    });
  },
// Atualiza um item existente no menu usando o ID.
// Apenas os campos enviados serão modificados, pois são opcionais.

  deletar: (id: number) => {
    return prisma.menu.delete({
      where: { id },
    });
  },
// Remove um item do menu pelo ID.

};
// Finaliza o objeto com todas as funções do serviço.
