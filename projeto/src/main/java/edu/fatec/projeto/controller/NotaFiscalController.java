package edu.fatec.projeto.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.fatec.projeto.dto.AtualizarNotaFiscalDTO;
import edu.fatec.projeto.dto.CadastrarNotaFiscalDTO;
import edu.fatec.projeto.dto.DeletarNotaFiscalDTO;
import edu.fatec.projeto.model.NotaFiscal;
import edu.fatec.projeto.service.NotaFiscalService;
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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;



@Tag(name = "Nota Fiscal", description = "Operações sobre notas fiscais")
@RestController 
@RequestMapping("/api/nota-fiscal")
@AllArgsConstructor 
public class NotaFiscalController {
    private final NotaFiscalService service;

    @Operation(
        summary = "Listar todas as notas fiscais",
        description = "Lista todas as notas fiscais cadastradas."
    )
    @GetMapping("/listar-todas")
    public ResponseEntity<List<NotaFiscal>> listarTodasNotasFiscais() {
        return ResponseEntity.ok(service.listarTodos());
    }

    @Operation(
        summary = "Cadastrar a nota fiscal",
        description = "Insere a nota via stored procedure, que valida fornecedor e duplicidade."
    )
    @ApiResponses({
        @ApiResponse(responseCode = "201", description = "Nota cadastrada"),
        @ApiResponse(responseCode = "400", description = "Dados inválidos", content = @Content),
        @ApiResponse(responseCode = "409", description = "Nota já existe para o fornecedor", content = @Content)
    })
    @PostMapping("/cadastrar")
    public ResponseEntity<Void> cadastrarNotaFiscalViaProcedure(@Valid @RequestBody CadastrarNotaFiscalDTO dto) {
        service.cadastrar(dto);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }


    @Operation(
        summary = "Pesquisar nota fiscal pelo número dela",
        description = "Busca uma nota fiscal pela sua numeração."
    )
    @GetMapping("/pesquisar/{numero}")
    public ResponseEntity<List<NotaFiscal>> pesquisar(@PathVariable Integer numero) {
        List<NotaFiscal> nf = service.pesquisar(numero);
        return ResponseEntity.ok(nf);
    }

    @Operation(
        summary = "Deletar nota fiscal pelo número dela e seu fornecedor",
        description = "Deleta uma nota fiscal pela sua numeração e seu fornecedor."
    )
    @DeleteMapping("/deletar")
    public ResponseEntity<Void> deletarNotaFiscal(@Valid @RequestBody DeletarNotaFiscalDTO dto){
        service.deletar(dto);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }

    @Operation(
        summary = "Atualizar a nota fiscal",
        description = "Faz atualização de uma nota fiscal e suas valores."
    )
    @PutMapping("/atualizar/{id}")
    public ResponseEntity<Void> atualizarNotaFiscal(@PathVariable Integer id, @RequestBody AtualizarNotaFiscalDTO dto) {
        service.atualizar(id, dto);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }
    
}
