package edu.fatec.projeto.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import edu.fatec.projeto.model.Fornecedor;

public interface FornecedorRepository extends JpaRepository<Fornecedor, Integer> {
    @Query(value = "SELECT * FROM fornecedor", nativeQuery = true)
    List<Fornecedor> listarTodos();
}
