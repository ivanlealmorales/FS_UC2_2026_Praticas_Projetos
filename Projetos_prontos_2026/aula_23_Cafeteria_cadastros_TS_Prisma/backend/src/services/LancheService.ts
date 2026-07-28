import prisma from "../prisma/client";

export interface LancheInput {
  nome: string;
  descricao: string;
  imagem: string;
}

export interface LancheUpdateInput {
  nome?: string;
  descricao?: string;
  imagem?: string;
}

export const LancheService = {
  listar: () => {
    return prisma.lanche.findMany();
  },

  buscarPorId: (id: number) => {
    return prisma.lanche.findUnique({
      where: { id },
    });
  },

  criar: (data: LancheInput) => {
    return prisma.lanche.create({ data });
  },

  atualizar: (id: number, data: LancheUpdateInput) => {
    return prisma.lanche.update({
      where: { id },
      data,
    });
  },

  deletar: (id: number) => {
    return prisma.lanche.delete({
      where: { id },
    });
  },
};
