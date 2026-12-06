package edu.fatec.projeto.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import edu.fatec.projeto.dto.AtualizarNotaFiscalDTO;
import edu.fatec.projeto.dto.CadastrarNotaFiscalDTO;
import edu.fatec.projeto.model.NotaFiscal;
import jakarta.transaction.Transactional;

public interface NotaFiscalRepository extends JpaRepository<NotaFiscal, Integer> {
    @Query(value = "SELECT * FROM nota_fiscal ORDER BY numero, id_fornecedor", nativeQuery = true)
    List<NotaFiscal> listarTodos();


    @Modifying
    @Transactional 
    @Query(value = """
        CALL sp_inserir_nota_fiscal(
            :#{#dto.numero()},
            :#{#dto.dataEmissao()},
            :#{#dto.fornecedor()},
            :#{#dto.valorTotal()},
            :#{#dto.dataVencimento()},
            :#{#dto.observacao()}
        )
    """, nativeQuery = true)
    void cadastrar(@Param("dto") CadastrarNotaFiscalDTO dto);

    @Query(value = "SELECT * FROM nota_fiscal WHERE numero = :numero", nativeQuery = true)
    List<NotaFiscal> pesquisar(@Param("numero") Integer numero);

    @Modifying 
    @Transactional 
    @Query(value = "DELETE FROM nota_fiscal WHERE numero = :numero and id_fornecedor = :fornecedor", nativeQuery = true)
    void deletar(@Param("numero") Integer numero, @Param("fornecedor") Integer fornecedor);

    @Modifying 
    @Transactional 
    @Query(value = """
        UPDATE nota_fiscal SET
        numero          = COALESCE(:#{#dto.numero()},         numero),
        data_emissao    = COALESCE(:#{#dto.dataEmissao()},    data_emissao),
        id_fornecedor   = COALESCE(:#{#dto.fornecedor()},     id_fornecedor),
        valor_total     = COALESCE(:#{#dto.valorTotal()},     valor_total),
        data_vencimento = COALESCE(:#{#dto.dataVencimento()}, data_vencimento),
        observacao      = COALESCE(:#{#dto.observacao()},     observacao),
        status          = COALESCE(:#{#dto.status()?.name()}, status)
        WHERE id = :id
        """, nativeQuery = true)
    void atualizar(@Param("id") Integer id, @Param("dto") AtualizarNotaFiscalDTO dto);
}
