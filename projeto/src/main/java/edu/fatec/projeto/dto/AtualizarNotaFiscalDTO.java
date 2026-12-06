package edu.fatec.projeto.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import edu.fatec.projeto.model.NotaFiscalStatusEnum;

public record AtualizarNotaFiscalDTO(
    Integer numero,
    LocalDate dataEmissao,
    Integer fornecedor,
    BigDecimal valorTotal,
    LocalDate dataVencimento,
    String observacao,
    NotaFiscalStatusEnum status
) {

}
