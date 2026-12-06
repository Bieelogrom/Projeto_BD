import { request } from '@/services/api';
import type { Fornecedor } from '@/types';
import { somenteNumeros } from '@/utils/formatacao';

export async function listarTodos(): Promise<Fornecedor[]> {
  const lista = await request<Fornecedor[]>('/fornecedor/listar-todos');
  return Array.isArray(lista) ? lista : [];
}

export async function pesquisarPorNome(trecho: string): Promise<Fornecedor[]> {
  const termo = trecho.trim();
  if (!termo) {
    return listarTodos();
  }

  try {
    const resultado = await request<Fornecedor | Fornecedor[] | null>(
      `/fornecedor/pesquisar/${encodeURIComponent(termo)}`
    );
    if (!resultado) {
      return [];
    }
    return Array.isArray(resultado) ? resultado : [resultado];
  } catch {
    return [];
  }
}

export function validarCampos(cnpj: string, razaoSocial: string, email: string): string {
  const cnpjLimpo = somenteNumeros(cnpj);
  if (cnpjLimpo.length !== 14) {
    return 'O CNPJ deve conter 14 dígitos numéricos.';
  }
  if (!razaoSocial.trim()) {
    return 'A razão social é obrigatória.';
  }
  if (email.trim() && !email.includes('@')) {
    return 'Informe um e-mail válido.';
  }
  return '';
}

export async function cnpjExiste(cnpj: string, idIgnorar: number): Promise<boolean> {
  const cnpjLimpo = somenteNumeros(cnpj);
  const lista: Fornecedor[] = await listarTodos();
  return lista.some((f: Fornecedor) => somenteNumeros(f.cnpj) === cnpjLimpo && f.id !== idIgnorar);
}

export async function adicionar(fornecedor: Fornecedor): Promise<void> {
  await request<void>('/fornecedor/cadastrar', {
    method: 'POST',
    body: {
      cnpj: somenteNumeros(fornecedor.cnpj),
      razaoSocial: fornecedor.razaoSocial.trim(),
      telefone: fornecedor.telefone.trim(),
      email: fornecedor.email.trim(),
    },
  });
}

export async function atualizar(fornecedor: Fornecedor): Promise<void> {
  await request<void>(`/fornecedor/atualizar/${fornecedor.id}`, {
    method: 'PUT',
    body: {
      cnpj: somenteNumeros(fornecedor.cnpj),
      razaoSocial: fornecedor.razaoSocial.trim(),
      telefone: fornecedor.telefone.trim(),
      email: fornecedor.email.trim(),
    },
  });
}

export async function deletar(id: number): Promise<void> {
  await request<void>(`/fornecedor/deletar/${id}`, {
    method: 'DELETE',
  });
}
