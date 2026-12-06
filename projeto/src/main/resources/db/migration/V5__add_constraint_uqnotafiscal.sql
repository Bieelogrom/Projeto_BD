ALTER TABLE nota_fiscal
    ADD CONSTRAINT uq_nota_fiscal UNIQUE (numero, id_fornecedor);