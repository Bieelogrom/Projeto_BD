package edu.fatec.projeto.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.fatec.projeto.dto.CadastrarNotaFiscalDTO;
import edu.fatec.projeto.dto.DeletarNotaFiscalDTO;
import edu.fatec.projeto.model.NotaFiscal;
import edu.fatec.projeto.service.NotaFiscalService;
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



@RestController 
@RequestMapping("/api/nota-fiscal")
@AllArgsConstructor 
public class NotaFiscalController {
    private final NotaFiscalService service;

    @GetMapping("/listar-todas")
    public ResponseEntity<List<NotaFiscal>> listarTodasNotasFiscais() {
        return ResponseEntity.ok(service.listarTodos());
    }

    @PostMapping("/cadastrar")
    public ResponseEntity<Void> cadastrarNotaFiscalViaProcedure(@Valid @RequestBody CadastrarNotaFiscalDTO dto) {
        service.cadastrar(dto);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
    
    @GetMapping("/pesquisar/{numero}")
    public ResponseEntity<NotaFiscal> pesquisar(@PathVariable Integer numero) {
        NotaFiscal nf = service.pesquisar(numero);
        return ResponseEntity.ok(nf);
    }

    @DeleteMapping("/deletar")
    public ResponseEntity<Void> deletarNotaFiscal(@Valid @RequestBody DeletarNotaFiscalDTO dto){
        service.deletar(dto);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }
    
}
