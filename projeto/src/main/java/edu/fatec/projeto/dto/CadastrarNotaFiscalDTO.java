package edu.fatec.projeto.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import edu.fatec.projeto.model.NotaFiscalStatusEnum;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record CadastrarNotaFiscalDTO(
    @NotNull(message = "O número da nota é obrigatório")
    @Positive(message = "O número da nota deve ser maior que zero")
    Integer numero,

    @NotNull(message = "A data de emissão é obrigatória")
    @PastOrPresent(message = "A data de emissão não pode ser futura")
    LocalDate dataEmissao,

    @NotNull(message = "O fornecedor é obrigatório")
    @Positive(message = "O id do fornecedor deve ser maior que zero")
    Integer fornecedor,

    @NotNull(message = "O valor total é obrigatório")
    @DecimalMin(value = "0.01", message = "O valor total deve ser maior que zero")
    @Digits(integer = 10, fraction = 2, message = "O valor total deve ter no máximo 10 dígitos inteiros e 2 casas decimais")
    BigDecimal valorTotal,

    @NotNull(message = "A data de vencimento é obrigatória")
    LocalDate dataVencimento,

    @Size(max = 255, message = "A observação deve ter no máximo 255 caracteres")
    String observacao,

    NotaFiscalStatusEnum status
) {

    @AssertTrue(message = "A data de vencimento não pode ser anterior à data de emissão")
    public boolean isVencimentoPosteriorOuIgualEmissao() {
        if (dataEmissao == null || dataVencimento == null) {
            return true; // já tratado pelo @NotNull
        }
        return !dataVencimento.isBefore(dataEmissao);
    }
}
