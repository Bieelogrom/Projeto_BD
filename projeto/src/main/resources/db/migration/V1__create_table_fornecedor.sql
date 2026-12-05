CREATE TABLE fornecedor (
    id            INTEGER          NOT NULL,
    cnpj          CHAR(14)     NOT NULL UNIQUE,  
    razao_social  VARCHAR(100) NOT NULL,
    telefone      VARCHAR(20),
    email         VARCHAR(100)
);

ALTER TABLE fornecedor
    ADD CONSTRAINT pk_fornecedor PRIMARY KEY (id);
ALTER TABLE fornecedor
    MODIFY id INTEGER NOT NULL AUTO_INCREMENT;