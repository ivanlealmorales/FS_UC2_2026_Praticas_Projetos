CREATE DATABASE IF NOT EXISTS Produtos
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE Produtos;

CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    imagem VARCHAR(255),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO produtos (nome, descricao, preco, imagem)
VALUES
('Teclado Mecânico', 'Teclado mecânico USB para computador.', 199.90, NULL),
('Mouse Gamer', 'Mouse óptico com conexão USB.', 89.90, NULL);
