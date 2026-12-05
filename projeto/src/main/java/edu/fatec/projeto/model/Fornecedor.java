package edu.fatec.projeto.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity 
@Table(name = "fornecedor")
@NoArgsConstructor 
@AllArgsConstructor 
@Getter 
@Setter 
public class Fornecedor {

    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @Column(name = "cnpj", unique = true, length = 14)
    private String cnpj;
    @Column(name = "razao_social", length = 100, nullable = false)
    private String razaoSocial;
    @Column(name = "telefone", length = 20)
    private String telefone;
    @Column(name = "email", length = 100)
    private String email;

    @Override
    public String toString() {
        return razaoSocial;
    }
}
