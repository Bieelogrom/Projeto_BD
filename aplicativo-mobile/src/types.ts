export interface NotaFiscal {
  numero: number;
  dataEmissao: string;
  fornecedor: string;
  valorTotal: number;
  dataVencimento: string;
  observacao: string;
}

export interface Fornecedor {
  id: number;
  cnpj: string;
  razaoSocial: string;
  telefone: string;
  email: string;
}
