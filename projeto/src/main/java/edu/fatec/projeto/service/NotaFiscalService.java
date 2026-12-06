package edu.fatec.projeto.service;

import java.util.List;

import edu.fatec.projeto.dto.AtualizarNotaFiscalDTO;
import edu.fatec.projeto.dto.CadastrarNotaFiscalDTO;
import edu.fatec.projeto.dto.DeletarNotaFiscalDTO;
import edu.fatec.projeto.model.NotaFiscal;

public interface NotaFiscalService {
    List<NotaFiscal> listarTodos();
    void cadastrar(CadastrarNotaFiscalDTO dto);
    List<NotaFiscal> pesquisar(Integer numero);
    void deletar(DeletarNotaFiscalDTO dto);
    void atualizar(Integer id, AtualizarNotaFiscalDTO dto);
}
