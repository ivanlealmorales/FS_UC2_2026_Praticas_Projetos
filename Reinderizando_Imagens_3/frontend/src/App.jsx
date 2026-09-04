import { useEffect, useState } from "react";
import "./App.css";

function App() {

  // ========================================
  // IMAGENS DO CARROSSEL
  // ========================================

  const [imagensCarrossel, setImagensCarrossel] =
    useState([]);


  // Índice da imagem atual do carrossel

  const [imagemAtual, setImagemAtual] =
    useState(0);


  // ========================================
  // IMAGENS PARA ESCOLHA
  // ========================================

  const [imagensEscolha, setImagensEscolha] =
    useState([]);


  // Imagem escolhida pelo usuário

  const [imagemEscolhida, setImagemEscolhida] =
    useState(null);


  // ========================================
  // BUSCA AS IMAGENS DO CARROSSEL
  // ========================================

  useEffect(() => {

    fetch("http://localhost:3001/api/imagens")

      .then((resposta) => resposta.json())

      .then((dados) => {

        setImagensCarrossel(dados);

        setImagemAtual(0);

      })

      .catch((erro) => {

        console.log(
          "Erro ao buscar carrossel:",
          erro
        );

      });

  }, []);


  // ========================================
  // BUSCA AS IMAGENS PARA ESCOLHA
  // ========================================

  useEffect(() => {

    fetch(
      "http://localhost:3001/api/imagens-escolha"
    )

      .then((resposta) => resposta.json())

      .then((dados) => {

        setImagensEscolha(dados);

      })

      .catch((erro) => {

        console.log(
          "Erro ao buscar imagens:",
          erro
        );

      });

  }, []);


  // ========================================
  // ROTAÇÃO AUTOMÁTICA DO CARROSSEL
  // ========================================

  useEffect(() => {

    if (imagensCarrossel.length === 0) {

      return;

    }


    const intervalo = setInterval(() => {

      setImagemAtual((indiceAnterior) => {

        return (
          indiceAnterior + 1
        ) % imagensCarrossel.length;

      });

    }, 3000);


    return () => {

      clearInterval(intervalo);

    };

  }, [imagensCarrossel.length]);


  // ========================================
  // PRÓXIMA IMAGEM
  // ========================================

  function proximaImagem() {

    if (imagensCarrossel.length === 0) {

      return;

    }


    setImagemAtual((indiceAnterior) => {

      return (
        indiceAnterior + 1
      ) % imagensCarrossel.length;

    });

  }


  // ========================================
  // IMAGEM ANTERIOR
  // ========================================

  function imagemAnterior() {

    if (imagensCarrossel.length === 0) {

      return;

    }


    setImagemAtual((indiceAnterior) => {

      return (
        indiceAnterior -
        1 +
        imagensCarrossel.length
      ) % imagensCarrossel.length;

    });

  }


  return (

    <div className="container">


      {/* ====================================
          TEXTO DO CARROSSEL
      ==================================== */}

      <h1>Exemplo carrossel</h1>


      {/* ====================================
          CARROSSEL
      ==================================== */}

      {imagensCarrossel.length > 0 ? (

        <div className="carrossel">


          {/* BOTÃO ANTERIOR */}

          <button
            className="botao anterior"
            onClick={imagemAnterior}
          >
            ❮
          </button>


          {/* IMAGEM DO CARROSSEL */}

          <img
            src={
              `http://localhost:3001/assets/carrossel/${imagensCarrossel[imagemAtual].arquivo}`
            }
            alt={
              imagensCarrossel[imagemAtual].nome
            }
          />


          {/* BOTÃO PRÓXIMO */}

          <button
            className="botao proximo"
            onClick={proximaImagem}
          >
            ❯
          </button>


          {/* INDICADORES */}

          <div className="indicadores">

            {imagensCarrossel.map(
              (imagem, index) => (

                <button
                  key={imagem.id}

                  className={
                    index === imagemAtual
                      ? "indicador ativo"
                      : "indicador"
                  }

                  onClick={() =>
                    setImagemAtual(index)
                  }
                />

              )
            )}

          </div>


        </div>

      ) : (

        <p className="sem-imagens">

          Nenhuma imagem foi encontrada
          para o carrossel.

        </p>

      )}


      {/* ====================================
          TEXTO ABAIXO DO CARROSSEL
      ==================================== */}

      <p className="texto-inferior">

        As imagens estão dentro de asset\carrossel

      </p>


      {/* ====================================
          NOVO EXEMPLO
          ESCOLHA DE IMAGENS
      ==================================== */}

      <div className="area-escolha">


        <h2>Escolha uma imagem</h2>


        {/* IMAGEM ESCOLHIDA */}

        {imagemEscolhida && (

          <div className="imagem-escolhida">

            <img
              src={
                `http://localhost:3001/imagens/${imagemEscolhida.arquivo}`
              }

              alt={
                imagemEscolhida.nome
              }
            />

            <h3>
              {imagemEscolhida.nome}
            </h3>

          </div>

        )}


        {/* MINIATURAS */}

        <div className="miniaturas">

          {imagensEscolha.map(
            (imagem) => (

              <img
                key={imagem.id}

                src={
                  `http://localhost:3001/imagens/${imagem.arquivo}`
                }

                alt={imagem.nome}

                onClick={() =>
                  setImagemEscolhida(imagem)
                }

              />

            )
          )}

        </div>


      </div>


    </div>

  );

}

export default App;