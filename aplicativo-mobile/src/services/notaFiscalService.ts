import type { NotaFiscal } from '@/types';

export async function listarTodas(): Promise<NotaFiscal[]> {
  return [];
}

export async function pesquisar(numero: number): Promise<NotaFiscal[]> {
  return [];
}

export function validarCampos(nota: NotaFiscal): string {
  return '';
}

export async function notaExiste(nota: NotaFiscal): Promise<boolean> {
  return false;
}

export async function adicionar(nota: NotaFiscal): Promise<void> {}

export async function adicionarViaProcedure(nota: NotaFiscal): Promise<string> {
  return '';
}

export async function atualizar(nota: NotaFiscal, numeroOriginal: number, fornecedorOriginal: string): Promise<void> {}

export async function deletar(numero: number, fornecedor: string): Promise<void> {}
