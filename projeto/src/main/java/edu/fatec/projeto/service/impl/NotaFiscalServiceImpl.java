package edu.fatec.projeto.service.impl;

import java.sql.SQLException;
import java.util.List;

import org.springframework.stereotype.Service;

import edu.fatec.projeto.dto.AtualizarNotaFiscalDTO;
import edu.fatec.projeto.dto.CadastrarNotaFiscalDTO;
import edu.fatec.projeto.dto.DeletarNotaFiscalDTO;
import edu.fatec.projeto.model.NotaFiscal;
import edu.fatec.projeto.repository.NotaFiscalRepository;
import edu.fatec.projeto.service.NotaFiscalService;
import lombok.AllArgsConstructor;

@Service 
@AllArgsConstructor 
public class NotaFiscalServiceImpl implements NotaFiscalService{

    private final NotaFiscalRepository repository;


    @Override
    public List<NotaFiscal> listarTodos() {
        return repository.listarTodos();
    }

    @Override
    public void cadastrar(CadastrarNotaFiscalDTO dto) {
        repository.cadastrar(dto);
    }

    @Override
    public NotaFiscal pesquisar(Integer numero) {
        NotaFiscal nf = repository.pesquisar(numero);
        return nf;
    }

    @Override
    public void deletar(DeletarNotaFiscalDTO dto) {
        repository.deletar(dto.numero(), dto.fornecedor());
    }

    @Override
    public void atualizar(Integer id, AtualizarNotaFiscalDTO dto) {
        repository.atualizar(id, dto);
    }
    
}
