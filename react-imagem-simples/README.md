# React + Backend - Exemplo Simples de Imagens

## O que este projeto demonstra?

- O Backend guarda qual imagem está ativa.
- O Frontend busca a imagem atual.
- `imagem` guarda o valor atual.
- `setImagem()` altera o valor.
- Quando o State muda, o React renderiza novamente a tela.

## Estrutura

react-imagem-simples/
├── backend/
│   ├── server.js
│   └── uploads/
│       ├── imagem1.svg
│       └── imagem2.svg
└── frontend/
    └── src/
        └── App.jsx

## Como executar

### 1 - Backend

Abra um terminal:

```bash
cd backend
npm install
npm run dev
```

O Backend ficará em:

http://localhost:3001

### 2 - Frontend

Abra outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite.

## Explicação principal

No Frontend:

```jsx
const [imagem, setImagem] = useState("");
```

- `imagem` guarda a imagem atual.
- `setImagem()` altera a imagem.

Exemplo:

```jsx
setImagem("imagem2.svg");
```

Quando `setImagem()` altera o State, o React renderiza novamente o componente.

A tag:

```jsx
<img src={`http://localhost:3001/uploads/${imagem}`} />
```

recebe o novo valor e mostra a nova imagem.
