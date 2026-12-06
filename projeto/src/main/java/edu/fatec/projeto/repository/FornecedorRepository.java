package edu.fatec.projeto.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import edu.fatec.projeto.dto.AtualizarFornecedorDTO;
import edu.fatec.projeto.dto.CadastrarFornecedorDTO;
import edu.fatec.projeto.model.Fornecedor;
import jakarta.transaction.Transactional;

public interface FornecedorRepository extends JpaRepository<Fornecedor, Integer> {
    @Query(value = "SELECT * FROM fornecedor", nativeQuery = true)
    List<Fornecedor> listarTodos();

    @Modifying 
    @Transactional 
    @Query(value = """
        INSERT INTO fornecedor (cnpj, razao_social, telefone, email)
        VALUES (
            :#{#dto.cnpj()},
            :#{#dto.razaoSocial()},
            :#{#dto.telefone()},
            :#{#dto.email()}
        )
    """, nativeQuery = true)
    void cadastrar(@Param("dto") CadastrarFornecedorDTO dto);

    @Query(value = "SELECT COUNT(*) FROM nota_fiscal WHERE id_fornecedor = :id", nativeQuery = true)
    long contarNotasPorFornecedor(@Param("id") Integer id);

    @Modifying 
    @Transactional 
    @Query(value = """
        DELETE FROM fornecedor WHERE id = :id
    """, nativeQuery = true)
    void deletar(@Param("id") Integer id);

    @Query(value = """
            SELECT * FROM fornecedor WHERE razao_social LIKE CONCAT('%', :razaoSocial,'%')
        """, nativeQuery = true)
    List<Fornecedor> pesquisar(@Param("razaoSocial") String razao_social);

    @Modifying 
    @Transactional 
    @Query(value = """
        UPDATE fornecedor SET
        cnpj = COALESCE(:#{#dto.cnpj()}, cnpj),
        razao_social = COALESCE(:#{#dto.razaoSocial()}, razao_social),
        telefone = COALESCE(:#{#dto.telefone()}, telefone),
        email = COALESCE(:#{#dto.email()}, email)
        WHERE id = :id
    """, nativeQuery = true)
    void atualizar(@Param("id") Integer id, @Param("dto") AtualizarFornecedorDTO dto);
}
