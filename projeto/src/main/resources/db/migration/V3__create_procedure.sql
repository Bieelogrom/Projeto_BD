CREATE PROCEDURE sp_inserir_nota_fiscal(
    IN p_numero          INT,
    IN p_data_emissao    DATE,
    IN p_id_fornecedor   INT,
    IN p_valor_total     DECIMAL(12,2),
    IN p_data_vencimento DATE,
    IN p_observacao      VARCHAR(255)
)
BEGIN
    IF p_valor_total <= 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Valor total deve ser maior que zero';
    END IF;

    IF p_data_vencimento < p_data_emissao THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Vencimento não pode ser anterior à emissão';
    END IF;

    IF NOT EXISTS (SELECT 1 FROM fornecedor WHERE id = p_id_fornecedor) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Fornecedor não encontrado';
    END IF;

    IF EXISTS (SELECT 1 FROM nota_fiscal
               WHERE numero = p_numero AND id_fornecedor = p_id_fornecedor) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Nota já cadastrada para este fornecedor';
    END IF;

    INSERT INTO nota_fiscal (numero, data_emissao, id_fornecedor, valor_total, data_vencimento, observacao, status)
    VALUES (p_numero, p_data_emissao, p_id_fornecedor, p_valor_total, p_data_vencimento, p_observacao, 'ABERTA');
END;