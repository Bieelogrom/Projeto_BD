package edu.fatec.projeto.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.fatec.projeto.dto.AtualizarFornecedorDTO;
import edu.fatec.projeto.dto.CadastrarFornecedorDTO;
import edu.fatec.projeto.model.Fornecedor;
import edu.fatec.projeto.service.FornecedorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;



@Tag(name = "Fornecedor", description = "Operações sobre fornecedores")
@RestController
@RequestMapping("/api/fornecedor")
@AllArgsConstructor
public class FornecedorController {
    private final FornecedorService service;

    @Operation(
        summary = "Listar todos os fornecedores",
        description = "Lista todos os fornecedores cadastrados."
    )
    @GetMapping("/listar-todos")
    public ResponseEntity<List<Fornecedor>> listarTodosFornecedores() {
        return ResponseEntity.ok(service.listarTodos());
    }

    @Operation(
        summary = "Cadastrar o fornecedor",
        description = "Insere um novo fornecedor com CNPJ, razão social, telefone e e-mail."
    )
    @ApiResponses({
        @ApiResponse(responseCode = "201", description = "Fornecedor cadastrado"),
        @ApiResponse(responseCode = "400", description = "Dados inválidos", content = @Content)
    })
    @PostMapping("/cadastrar")
    public ResponseEntity<Void> cadastrarFornecedor(@Valid @RequestBody CadastrarFornecedorDTO dto) {
        service.cadastrar(dto);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @Operation(
        summary = "Pesquisar fornecedor pela razão social",
        description = "Busca um fornecedor pela sua razão social (ou parte dela)."
    )
    @GetMapping("/pesquisar/{razaoSocial}")
    public ResponseEntity<List<Fornecedor>> pesquisar(@PathVariable String razaoSocial) {
        List<Fornecedor> fr = service.pesquisar(razaoSocial);
        return ResponseEntity.ok(fr);
    }

    @Operation(
        summary = "Deletar fornecedor pelo id",
        description = "Deleta um fornecedor pelo seu id."
    )
    @DeleteMapping("/deletar/{id}")
    public ResponseEntity<Void> deletarFornecedor(@PathVariable Integer id) {
        service.deletar(id);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }

    @Operation(
        summary = "Atualizar o fornecedor",
        description = "Faz atualização de um fornecedor e seus dados. Campos não enviados permanecem inalterados."
    )
    @PutMapping("/atualizar/{id}")
    public ResponseEntity<Void> atualizarFornecedor(@PathVariable Integer id, @RequestBody AtualizarFornecedorDTO dto) {
        service.atualizar(id, dto);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }

}
