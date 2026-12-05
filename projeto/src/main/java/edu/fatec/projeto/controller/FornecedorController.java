package edu.fatec.projeto.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.fatec.projeto.model.Fornecedor;
import edu.fatec.projeto.service.FornecedorService;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;



@RestController 
@RequestMapping ("/api/fornecedor")
public class FornecedorController {
    private final FornecedorService service;

    public FornecedorController(FornecedorService service) {
        this.service = service;
    }

    @GetMapping("/listar-todos")
    public ResponseEntity<List<Fornecedor>> listarTodosFornecedores() {
        List<Fornecedor> lista = service.listarTodos();
        return ResponseEntity.ok(lista);
    }
}
