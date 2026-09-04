// Importa o React e os recursos useEffect e useState
import React, { useEffect, useState } from "react";


// Cria o componente principal da aplicação
function App() {

  // Cria o State da imagem.
  // imagem guarda o nome da imagem atual.
  // setImagem é utilizado para alterar o valor da imagem.
  // Inicialmente a imagem começa vazia.
  const [imagem, setImagem] = useState("");


  // useEffect executa uma ação quando o componente é iniciado.
  // Neste caso, chama a função buscarImagem().
  // O [] significa que será executado apenas uma vez
  // quando a página for carregada.
  useEffect(() => {
    buscarImagem();
  }, []);


  // Função responsável por buscar a imagem atual no Backend.
  // async permite trabalhar com respostas que podem demorar.
  async function buscarImagem() {

    // Faz uma solicitação para o Backend.
    // O Backend retorna qual imagem está atualmente selecionada.
    const resposta = await fetch(
      "http://localhost:3001/api/imagem"
    );

    // Converte a resposta recebida para JSON.
    const dados = await resposta.json();

    // Atualiza o State com o nome da imagem recebido do Backend.
    // Quando setImagem altera o State, o React renderiza
    // novamente o componente.
    setImagem(dados.imagem);
  }


  // Função responsável por trocar a imagem.
  // novaImagem recebe o nome da imagem escolhida.
  async function trocarImagem(novaImagem) {

    // Envia a nova imagem escolhida para o Backend.
    await fetch(
      "http://localhost:3001/api/imagem",
      {

        // POST indica que estamos enviando uma informação
        // para o Backend.
        method: "POST",

        // Informa que os dados enviados estão no formato JSON.
        headers: {
          "Content-Type": "application/json"
        },

        // Envia o nome da nova imagem.
        // JSON.stringify transforma o objeto JavaScript em JSON.
        body: JSON.stringify({
          imagem: novaImagem
        })
      }
    );


    // Atualiza o State no Frontend.
    // imagem passa a guardar a nova imagem.
    // O React percebe a alteração e renderiza novamente a tela.
    setImagem(novaImagem);
  }


  // Define os elementos que serão mostrados na tela.
  return (

    // Área principal da página.
    <main>

      {/* Título principal */}
      <h1>Exemplo simples de Renderização</h1>


      {/* Texto explicativo */}
      <p>
        A imagem atual está guardada no State.
      </p>


      {/* 
          Só mostra a imagem se a variável imagem possuir um valor.
          Se imagem estiver vazia, a tag <img> não será mostrada.
      */}
      {imagem && (

        <img

          // Cria o endereço completo da imagem.
          // Exemplo:
          // http://localhost:3001/uploads/imagem1.svg
          src={`http://localhost:3001/uploads/${imagem}`}

          // Texto alternativo da imagem.
          alt="Imagem"
        />
      )}


      {/* 
          Mostra na tela o nome da imagem atualmente
          armazenada na variável imagem.
      */}
      <h2>Imagem atual: {imagem}</h2>


      {/* Área que contém os botões */}
      <div>

        {/* 
            Quando o botão é clicado, chama a função trocarImagem.
            Neste caso, envia o nome imagem1.svg.
        */}
        <button onClick={() => trocarImagem("imagem1.svg")}>
          Mostrar Imagem 1
        </button>


        {/* 
            Quando o botão é clicado, chama a função trocarImagem.
            Neste caso, envia o nome imagem2.svg.
        */}
        <button onClick={() => trocarImagem("imagem2.svg")}>
          Mostrar Imagem 2
        </button>

      </div>

    </main>
  );
}


// Exporta o componente App.
// Isso permite que ele seja utilizado em outros arquivos,
// como o main.jsx.
export default App;