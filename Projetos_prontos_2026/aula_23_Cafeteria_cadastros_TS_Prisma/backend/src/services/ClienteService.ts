
import prisma from "../prisma/client";

export interface ClienteInput {
  nome: string;
  cpf: string;
  datanascimento: Date;
}

export interface ClienteUpdateInput {
  nome?: string;
  cpf?: string;
  datanascimento?: Date;
}

export const ClienteService = {
  listar: () => {
    return prisma.cliente.findMany();
  },

  buscarPorId: (id: number) => {
    return prisma.cliente.findUnique({
      where: { id },
    });
  },

  criar: (data: ClienteInput) => {
    return prisma.cliente.create({ data });
  },

  atualizar: (id: number, data: ClienteUpdateInput) => {
    return prisma.cliente.update({
      where: { id },
      data,
    });
  },

  deletar: (id: number) => {
    return prisma.cliente.delete({
      where: { id },
    });
  },
};
