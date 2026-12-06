import type { Fornecedor } from '@/types';

export async function listarTodos(): Promise<Fornecedor[]> {
  return [];
}

export async function pesquisarPorNome(trecho: string): Promise<Fornecedor[]> {
  return [];
}

export function validarCampos(cnpj: string, razaoSocial: string, email: string): string {
  return '';
}

export async function cnpjExiste(cnpj: string, idIgnorar: number): Promise<boolean> {
  return false;
}

export async function adicionar(fornecedor: Fornecedor): Promise<void> {}

export async function atualizar(fornecedor: Fornecedor): Promise<void> {}

export async function deletar(id: number): Promise<void> {}
