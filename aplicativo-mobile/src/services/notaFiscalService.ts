import { request } from '@/services/api';
import * as fornecedorService from '@/services/fornecedorService';
import type { Fornecedor, NotaFiscal } from '@/types';

interface NotaFiscalApiResponse {
  id: number;
  numero: number;
  dataEmissao: string;
  fornecedor: Fornecedor | number | string | null;
  valorTotal: number;
  dataVencimento: string;
  observacao: string | null;
  status?: string;
}

const mapaIdsNotas = new Map<string, number>();

function chaveNota(numero: number, fornecedor: string): string {
  return `${numero}-${fornecedor.trim().toLowerCase()}`;
}

function extrairNomeFornecedor(fornecedor: NotaFiscalApiResponse['fornecedor']): string {
  if (typeof fornecedor === 'object' && fornecedor !== null && 'razaoSocial' in fornecedor) {
    return fornecedor.razaoSocial ?? '';
  }
  return fornecedor !== null && fornecedor !== undefined ? String(fornecedor) : '';
}

function mapearNotaParaFront(item: NotaFiscalApiResponse): NotaFiscal {
  const nomeFornecedor = extrairNomeFornecedor(item.fornecedor);
  if (typeof item.id === 'number') {
    mapaIdsNotas.set(chaveNota(item.numero, nomeFornecedor), item.id);
  }
  return {
    numero: item.numero,
    dataEmissao: item.dataEmissao,
    fornecedor: nomeFornecedor,
    valorTotal: Number(item.valorTotal),
    dataVencimento: item.dataVencimento,
    observacao: item.observacao ?? '',
  };
}

async function resolverIdFornecedor(fornecedorInput: string): Promise<number> {
  const texto = fornecedorInput.trim();
  const fornecedores: Fornecedor[] = await fornecedorService.listarTodos();

  if (/^\d+$/.test(texto)) {
    const idNum = Number(texto);
    const porId = fornecedores.find((f: Fornecedor) => f.id === idNum);
    if (porId) {
      return porId.id;
    }
  }

  const porRazao = fornecedores.find(
    (f: Fornecedor) => f.razaoSocial.trim().toLowerCase() === texto.toLowerCase()
  );
  if (porRazao) {
    return porRazao.id;
  }

  const parcial = fornecedores.find((f: Fornecedor) =>
    f.razaoSocial.toLowerCase().includes(texto.toLowerCase())
  );
  if (parcial) {
    return parcial.id;
  }

  throw new Error(`Fornecedor "${texto}" não encontrado no cadastro.`);
}

async function resolverIdNota(numero: number, fornecedor: string): Promise<number> {
  const chave = chaveNota(numero, fornecedor);
  const cacheado = mapaIdsNotas.get(chave);
  if (cacheado !== undefined) {
    return cacheado;
  }

  const todas = await request<NotaFiscalApiResponse[]>('/nota-fiscal/listar-todas');
  const encontrada = todas.find(
    (item: NotaFiscalApiResponse) =>
      item.numero === numero &&
      extrairNomeFornecedor(item.fornecedor).trim().toLowerCase() === fornecedor.trim().toLowerCase()
  );

  if (!encontrada) {
    throw new Error('Não foi possível localizar o ID da nota fiscal para atualizar.');
  }

  return encontrada.id;
}

export async function listarTodas(): Promise<NotaFiscal[]> {
  const lista = await request<NotaFiscalApiResponse[]>('/nota-fiscal/listar-todas');
  mapaIdsNotas.clear();
  return Array.isArray(lista) ? lista.map(mapearNotaParaFront) : [];
}

export async function pesquisar(numero: number): Promise<NotaFiscal[]> {
  try {
    const item = await request<NotaFiscalApiResponse | NotaFiscalApiResponse[] | null>(
      `/nota-fiscal/pesquisar/${numero}`
    );
    if (!item) {
      return [];
    }
    if (Array.isArray(item)) {
      return item.map(mapearNotaParaFront);
    }
    return [mapearNotaParaFront(item)];
  } catch {
    return [];
  }
}

export function validarCampos(nota: NotaFiscal): string {
  if (!nota.numero || nota.numero <= 0) {
    return 'O número da nota deve ser maior que zero.';
  }
  if (!nota.fornecedor.trim()) {
    return 'O fornecedor é obrigatório.';
  }
  if (!nota.valorTotal || nota.valorTotal <= 0) {
    return 'O valor total deve ser maior que zero.';
  }
  if (nota.dataVencimento < nota.dataEmissao) {
    return 'A data de vencimento não pode ser anterior à data de emissão.';
  }
  if (nota.observacao && nota.observacao.length > 255) {
    return 'A observação deve ter no máximo 255 caracteres.';
  }
  return '';
}

export async function notaExiste(nota: NotaFiscal): Promise<boolean> {
  const lista: NotaFiscal[] = await listarTodas();
  return lista.some(
    (item: NotaFiscal) =>
      item.numero === nota.numero &&
      item.fornecedor.trim().toLowerCase() === nota.fornecedor.trim().toLowerCase()
  );
}

export async function adicionar(nota: NotaFiscal): Promise<void> {
  const idFornecedor = await resolverIdFornecedor(nota.fornecedor);

  await request<void>('/nota-fiscal/cadastrar', {
    method: 'POST',
    body: {
      numero: nota.numero,
      dataEmissao: nota.dataEmissao,
      fornecedor: idFornecedor,
      valorTotal: nota.valorTotal,
      dataVencimento: nota.dataVencimento,
      observacao: nota.observacao.trim(),
      status: 'ABERTA',
    },
  });
}

export async function adicionarViaProcedure(nota: NotaFiscal): Promise<string> {
  try {
    await adicionar(nota);
    return '';
  } catch (e) {
    return e instanceof Error ? e.message : 'Erro ao cadastrar nota fiscal via procedure.';
  }
}

export async function atualizar(
  nota: NotaFiscal,
  numeroOriginal: number,
  fornecedorOriginal: string
): Promise<void> {
  const idNota = await resolverIdNota(numeroOriginal, fornecedorOriginal);
  const idFornecedor = await resolverIdFornecedor(nota.fornecedor);

  await request<void>(`/nota-fiscal/atualizar/${idNota}`, {
    method: 'PUT',
    body: {
      numero: nota.numero,
      dataEmissao: nota.dataEmissao,
      fornecedor: idFornecedor,
      valorTotal: nota.valorTotal,
      dataVencimento: nota.dataVencimento,
      observacao: nota.observacao.trim(),
      status: 'ABERTA',
    },
  });
}

export async function deletar(numero: number, fornecedor: string): Promise<void> {
  const idFornecedor = await resolverIdFornecedor(fornecedor);

  await request<void>('/nota-fiscal/deletar', {
    method: 'DELETE',
    body: {
      numero,
      fornecedor: idFornecedor,
    },
  });
}
