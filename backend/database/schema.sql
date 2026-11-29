DROP DATABASE IF EXISTS gestao_vendas;
CREATE DATABASE gestao_vendas;
USE gestao_vendas;

CREATE TABLE usuarios (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nome        VARCHAR(100) NOT NULL,
  email       VARCHAR(150) NOT NULL UNIQUE,
  senha_hash  VARCHAR(60)  NOT NULL,
  papel       ENUM('vendedor', 'admin') NOT NULL DEFAULT 'vendedor'
);

CREATE TABLE vendas (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  cliente      VARCHAR(100)  NOT NULL,
  valor        DECIMAL(10,2) NOT NULL,
  data         DATE          NOT NULL,
  vendedor_id  INT           NOT NULL,
  FOREIGN KEY (vendedor_id) REFERENCES usuarios(id)
);

USE gestao_vendas;
SELECT id, nome, email, papel, senha_hash FROM usuarios;
SELECT * FROM vendas;