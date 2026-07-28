import { useState } from "react";

function Pagina2() {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <h2>Página 2 - useState</h2>

      <p>
        <strong>useState</strong> é um Hook do React utilizado para criar e
        controlar estados dentro de um componente. Um estado representa uma
        informação que pode ser alterada durante a execução da aplicação.
      </p>

      <h3>Como funciona?</h3>

      <ul>
        <li>Cria uma variável de estado.</li>
        <li>Cria uma função responsável por atualizar esse estado.</li>
        <li>
          Sempre que o estado é alterado, o React renderiza novamente o
          componente exibindo o novo valor.
        </li>
      </ul>

      <p>
        Sintaxe:
      </p>


      <ul>
        <li><strong>contador</strong> → armazena o valor atual.</li>
        <li><strong>setContador()</strong> → altera o valor do estado.</li>
        <li><strong>0</strong> → valor inicial do estado.</li>
      </ul>

      <hr />

      <h3>Exemplo</h3>

      <p>
        Clique nos botões para incrementar ou decrementar o contador. Observe
        que o valor é atualizado automaticamente sem recarregar a página.
      </p>

      <h2>Contador: {contador}</h2>

      <button onClick={() => setContador(contador + 1)}>
        Somar
      </button>

      {" "}

      <button onClick={() => setContador(contador - 1)}>
        Subtrair
      </button>
    </div>
  );
}

export default Pagina2;