INSERT INTO fornecedor (cnpj, razao_social, telefone, email) VALUES
('11222333000181', 'Papelaria Central LTDA',    '(11) 3333-1000', 'vendas@papelariacentral.com.br'),
('44555666000172', 'TechParts Informática ME',  '(11) 4444-2000', 'contato@techparts.com.br'),
('77888999000163', 'Limpa Bem Distribuidora',   '(11) 5555-3000', 'financeiro@limpabem.com.br');

INSERT INTO nota_fiscal (numero, id_fornecedor, data_emissao, data_vencimento, valor_total, status, observacao) VALUES
(1001, 1, '2026-10-01', '2026-10-31',  850.00, 'PAGA',   'Material de escritório'),
(1002, 1, '2026-11-05', '2026-12-05',  420.50, 'ABERTA', NULL),
(5530, 2, '2026-09-15', '2026-10-15', 3200.00, 'ABERTA', 'Notebooks - pago em parte'),
(5531, 2, '2026-11-10', '2026-12-10', 1290.90, 'ABERTA', 'Peças de reposição'),
(  77, 3, '2026-10-20', '2026-11-19',  610.00, 'ABERTA', 'Produtos de limpeza');