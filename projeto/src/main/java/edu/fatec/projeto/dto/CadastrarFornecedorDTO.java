package edu.fatec.projeto.dto;

import jakarta.validation.constraints.NotBlank;

public record CadastrarFornecedorDTO(
    @NotBlank(message = "Você precisa definir um CNPJ!")
    String cnpj,
    @NotBlank(message = "Você precisa definir uma razão social!")
    String razaoSocial,
    @NotBlank(message = "Você precisa definir um número telefone!")
    String telefone,
    @NotBlank(message = "Você precisa definir um e-mail!")
    String email
) {

}
