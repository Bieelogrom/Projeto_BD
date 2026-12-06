package edu.fatec.projeto.service.impl;

import java.util.List;

import edu.fatec.projeto.dto.CadastrarNotaFiscalDTO;
import edu.fatec.projeto.model.NotaFiscal;
import edu.fatec.projeto.repository.NotaFiscalRepository;
import edu.fatec.projeto.service.NotaFiscalService;
import lombok.AllArgsConstructor;

@AllArgsConstructor 
public class NotaFiscalServiceImpl implements NotaFiscalService{

    private final NotaFiscalRepository repository;


    @Override
    public List<NotaFiscal> listarTodos() {
        return repository.listarTodos();
    }

    @Override
    public void cadastrar(CadastrarNotaFiscalDTO dto) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'cadastrar'");
    }

    @Override
    public NotaFiscal pesquisar(Integer numero) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'pesquisar'");
    }

    @Override
    public void deletar(Integer numero, Integer fornecedor) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'deletar'");
    }
    
}
