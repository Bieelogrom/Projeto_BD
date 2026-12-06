CREATE TABLE nota_fiscal (
    id               INTEGER           NOT NULL,
    numero           INTEGER           NOT NULL,
    id_fornecedor    INTEGER           NOT NULL,
    data_emissao     DATE          NOT NULL,
    data_vencimento  DATE          NOT NULL,
    valor_total      DECIMAL(12,2) NOT NULL,
    status VARCHAR(20),
    observacao       VARCHAR(255)
);

ALTER TABLE nota_fiscal
    ADD CONSTRAINT pk_nota_fiscal PRIMARY KEY (id);
ALTER TABLE nota_fiscal
    MODIFY id INTEGER NOT NULL AUTO_INCREMENT;
ALTER TABLE nota_fiscal
    MODIFY status VARCHAR(20) NOT NULL DEFAULT 'ABERTA';