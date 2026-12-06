package edu.fatec.projeto.dto;

public record AtualizarFornecedorDTO(
    String cnpj,
    String razaoSocial,
    String telefone,
    String email
) {

}
