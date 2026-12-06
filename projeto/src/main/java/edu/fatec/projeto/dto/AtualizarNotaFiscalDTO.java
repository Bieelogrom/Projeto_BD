package edu.fatec.projeto.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import edu.fatec.projeto.model.NotaFiscalStatusEnum;
import jakarta.validation.constraints.NotNull;

public record AtualizarNotaFiscalDTO(
    @NotNull(message = "Necessário ID para modificação.")
    Integer id,
    Integer numero,
    LocalDate dataEmissao,
    Integer fornecedor,
    BigDecimal valorTotal,
    LocalDate dataVencimento,
    String observacao,
    NotaFiscalStatusEnum status
) {

}
