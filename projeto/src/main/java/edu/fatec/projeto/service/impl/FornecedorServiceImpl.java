package edu.fatec.projeto.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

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
    
}
