import prisma from "../prisma/client";

export interface SucoInput {
  nome: string;
  descricao: string;
  imagem: string;
}

export interface SucoUpdateInput {
  nome?: string;
  descricao?: string;
  imagem?: string;
}

export const SucoService = {
  listar: () => {
    return prisma.suco.findMany();
  },

  buscarPorId: (id: number) => {
    return prisma.suco.findUnique({
      where: { id },
    });
  },

  criar: (data: SucoInput) => {
    return prisma.suco.create({ data });
  },

  atualizar: (id: number, data: SucoUpdateInput) => {
    return prisma.suco.update({
      where: { id },
      data,
    });
  },

  deletar: (id: number) => {
    return prisma.suco.delete({
      where: { id },
    });
  },
};
