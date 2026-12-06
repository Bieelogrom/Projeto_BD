package edu.fatec.projeto.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import edu.fatec.projeto.dto.AtualizarFornecedorDTO;
import edu.fatec.projeto.dto.CadastrarFornecedorDTO;
import edu.fatec.projeto.model.Fornecedor;
import edu.fatec.projeto.repository.FornecedorRepository;
import edu.fatec.projeto.service.FornecedorService;

@Service
public class FornecedorServiceImpl implements FornecedorService {
    private final FornecedorRepository repository;

    public FornecedorServiceImpl(FornecedorRepository repository) {
        this.repository = repository;
    }

    @Override
    public List<Fornecedor> listarTodos() {
        return repository.listarTodos();
    }

    @Override
    public void cadastrar(CadastrarFornecedorDTO dto) {
        repository.cadastrar(dto);
    }

    @Override
    public List<Fornecedor> pesquisar(String razaoSocial) {
        return repository.pesquisar(razaoSocial);
    }

    @Override
    public void deletar(Integer id) {
        if (repository.contarNotasPorFornecedor(id) > 0) {
            throw new IllegalStateException("Não é possível excluir o fornecedor pois existem notas fiscais vinculadas a ele.");
        }
        repository.deletar(id);
    }

    @Override
    public void atualizar(Integer id, AtualizarFornecedorDTO dto) {
        repository.atualizar(id, dto);
    }
}
