package edu.fatec.projeto.model;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumeratedValue;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity 
@Table(name = "nota_fiscal")
@AllArgsConstructor 
@NoArgsConstructor 
@Getter 
@Setter 
public class NotaFiscal {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @Column(name = "numero", nullable = false)
    private Integer numero;
    @Column(name = "data_emissao", nullable = false)
    private LocalDate dataEmissao;
    @ManyToOne 
    @JoinColumn(name = "id_fornecedor", nullable = false)
    private Fornecedor fornecedor;
    @Column(name = "valor_total", nullable = false)
    private BigDecimal valorTotal;
    @Column(name = "data_vencimento", nullable = false)
    private LocalDate dataVencimento;
    @Column(name = "observacao", nullable = false)
    private String observacao;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    private NotaFiscalStatusEnum status;
}
