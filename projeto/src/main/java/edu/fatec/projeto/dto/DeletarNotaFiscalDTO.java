package edu.fatec.projeto.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record DeletarNotaFiscalDTO(
    @NotNull(message = "O número da nota é obrigatório")
    @Positive(message = "O número da nota deve ser maior que zero")
    Integer numero, 
    @NotNull(message = "O número de fornecedor é obrigatório")
    @Positive(message = "O número de fornecedor deve ser maior que zero")
    Integer fornecedor
) {

}
