package edu.fatec.projeto.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import edu.fatec.projeto.dto.AtualizarFornecedorDTO;
import edu.fatec.projeto.dto.CadastrarFornecedorDTO;
import edu.fatec.projeto.model.Fornecedor;
import edu.fatec.projeto.repository.FornecedorRepository;
import edu.fatec.projeto.service.FornecedorService;
import lombok.AllArgsConstructor;

@Service 
@AllArgsConstructor 
public class FornecedorServiceImpl implements FornecedorService {
    private final FornecedorRepository repository;

    @Override
    public List<Fornecedor> listarTodos() {
        return repository.listarTodos();
    }

    @Override
    public void cadastrar(CadastrarFornecedorDTO dto) {
        repository.cadastrar(dto);
    }

    @Override
    public Fornecedor pesquisar(String razaoSocial) {
        Fornecedor fr = repository.pesquisar(razaoSocial);
        return fr;
    }

    @Override
    public void deletar(Integer id) {
        repository.deletar(id);
    }

    @Override
    public void atualizar(Integer id, AtualizarFornecedorDTO dto) {
       repository.atualizar(id, dto);
    }
    
}
