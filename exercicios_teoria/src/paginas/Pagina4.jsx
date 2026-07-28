import { useState, useEffect } from "react";

function Pagina4() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    document.title = `Contador: ${contador}`;
  }, [contador]);

  return (
    <div>
      <h2>Página 4 - useEffect</h2>

      <p>
        <strong>useEffect</strong> é um Hook do React utilizado para executar
        ações automaticamente durante o ciclo de vida de um componente. Essas
        ações são chamadas de <strong>efeitos colaterais (Side Effects)</strong>.
      </p>

      <p>

      <strong>O que é um Hook? </strong> Um Hook é um recurso do React que permite usar funcionalidades do React, 
      como estado, ciclo de vida e contexto, dentro de componentes funcionais.

      Antes dos Hooks, essas funcionalidades só podiam ser utilizadas em componentes de classe. 
      Com os Hooks, o código fica mais simples e organizado.

      </p>

      <h3>Quando utilizar?</h3>

      <ul>
        <li>Buscar dados de uma API.</li>
        <li>Alterar o título da página.</li>
        <li>Executar temporizadores (setInterval e setTimeout).</li>
        <li>Salvar dados no LocalStorage.</li>
        <li>Executar uma ação sempre que um estado for alterado.</li>
      </ul>

      <h3>Como funciona?</h3>

      <p>
        O useEffect recebe dois parâmetros:
      </p>

      <ul>
        <li>
          Uma <strong>função</strong> que será executada.
        </li>
        <li>
          Um <strong>vetor de dependências</strong>, que informa quando essa
          função deverá ser executada novamente.
        </li>
      </ul>

      <p><strong>Sintaxe:</strong></p>

      <pre>
        <code>
{`useEffect(() => {
   // Código executado automaticamente
}, [dependencias]);`}
        </code>
      </pre>

      <p>
        Sempre que uma dependência for alterada, o React executará novamente o
        código dentro do useEffect.
      </p>

      <hr />

      <h3>Exemplo</h3>

      <p>
        Neste exemplo existe um contador. Sempre que o valor do contador é
        alterado, o <strong>useEffect</strong> modifica automaticamente o título
        da aba do navegador.
      </p>

      <h2>Contador: {contador}</h2>

      <button onClick={() => setContador(contador + 1)}>
        Incrementar
      </button>

      {" "}

      <button onClick={() => setContador(0)}>
        Zerar
      </button>

      <hr />

      <h3>O que aconteceu?</h3>

      <ol>
        <li>O usuário clicou no botão.</li>
        <li>O estado <strong>contador</strong> foi alterado.</li>
        <li>O React renderizou novamente o componente.</li>
        <li>
          O <strong>useEffect</strong> detectou a alteração do contador.
        </li>
        <li>
          O título da aba do navegador foi atualizado automaticamente.
        </li>
      </ol>

      <p>
        <strong>Observe:</strong> a cada clique no botão, veja que o título da
        aba do navegador muda para mostrar o valor atual do contador. Esse é um
        exemplo simples do funcionamento do Hook <strong>useEffect</strong>.
      </p>
    </div>
  );
}

export default Pagina4;