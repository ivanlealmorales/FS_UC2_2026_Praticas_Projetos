# Loja de Informática — Produtos

Projeto simples com:
- Backend: Node.js + Express + MySQL
- Frontend: React + Vite
- Cadastro de produto com imagem
- Listagem dos produtos
- Exclusão de produto
- Upload das imagens para `backend/uploads`

## 1. Banco de dados

Execute no MySQL/phpMyAdmin o arquivo:

`database/Produtos.sql`

O banco se chama `Produtos`.

## 2. Backend

```bash
cd backend
npm install
npm run dev
```

Por padrão, a API roda em:

`http://localhost:3001`

## 3. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite, normalmente:

`http://localhost:5173`

## 4. Configuração do MySQL

No arquivo `backend/.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=Produtos
PORT=3001
```

Altere `DB_PASSWORD` caso seu MySQL tenha senha.

## 5. Fluxo

React -> API Express -> MySQL

A imagem é enviada para o backend e armazenada na pasta:

`backend/uploads`

No banco fica armazenado apenas o nome do arquivo.


## Cadastro de clientes

Foi acrescentado o menu de navegação no Header e o cadastro de clientes sem alterar as rotas existentes de produtos.

Execute `database/Clientes.sql` no MySQL/phpMyAdmin antes de cadastrar clientes.

O backend continua na porta 3001 e ganhou somente a rota `POST /api/clientes`.
