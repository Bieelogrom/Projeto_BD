package edu.fatec.projeto.model;

import jakarta.persistence.EnumeratedValue;

public enum NotaFiscalStatusEnum {
    ABERTA("ABERTA"),
    PAGA("PAGA");

    @EnumeratedValue 
    private final String codigo;

    NotaFiscalStatusEnum(String codigo){this.codigo = codigo;}
}
