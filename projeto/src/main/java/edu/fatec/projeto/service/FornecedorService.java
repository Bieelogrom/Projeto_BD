package edu.fatec.projeto.service;

import java.util.List;

import edu.fatec.projeto.dto.AtualizarFornecedorDTO;
import edu.fatec.projeto.dto.CadastrarFornecedorDTO;
import edu.fatec.projeto.model.Fornecedor;

public interface FornecedorService {
    List<Fornecedor> listarTodos();
    void cadastrar(CadastrarFornecedorDTO dto);
    List<Fornecedor> pesquisar(String razaoSocial);
    void deletar(Integer id);
    void atualizar(Integer id, AtualizarFornecedorDTO dto);
}
