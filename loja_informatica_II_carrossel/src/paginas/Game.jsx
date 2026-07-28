import { useState, useEffect } from "react";
import "../assets/css/Game.css";

import img01 from "../assets/imagens/img01.png";
import img02 from "../assets/imagens/img02.png";
import img03 from "../assets/imagens/img03.png";
import img04 from "../assets/imagens/img04.png";
import img05 from "../assets/imagens/img05.png";

export default function Game() {
  const slides = [
    {
      imagem: img01,
      titulo: "Mundo Fantástico",
      descricao:
        "Explore paisagens incríveis, castelos e montanhas em uma aventura inesquecível.",
      botao: "Saiba mais",
    },

    {
      imagem: img02,
      titulo: "Floresta Encantada",
      descricao:
        "Descubra um lugar mágico repleto de natureza, mistérios e beleza.",
      botao: "Explorar",
    },

    {
      imagem: img03,
      titulo: "Cidade do Futuro",
      descricao:
        "Tecnologia, inovação e sustentabilidade caminhando juntas.",
      botao: "Conhecer",
    },

    {
      imagem: img04,
      titulo: "Novo Horizonte",
      descricao:
        "Imagine um novo mundo cheio de possibilidades e descobertas.",
      botao: "Viajar",
    },

    {
      imagem: img05,
      titulo: "Natureza Viva",
      descricao:
        "A beleza das florestas e a tranquilidade da natureza em um só lugar.",
      botao: "Entrar",
    },
  ];

  const [slideAtual, setSlideAtual] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      proximoSlide();
    }, 5000);

    return () => clearInterval(intervalo);
  });

  function proximoSlide() {
    setSlideAtual((anterior) =>
      anterior === slides.length - 1 ? 0 : anterior + 1
    );
  }

  function slideAnterior() {
    setSlideAtual((anterior) =>
      anterior === 0 ? slides.length - 1 : anterior - 1
    );
  }

  return (
    <div className="carrossel">

      <div className="carrosselImagem">

        <div
          className="carrosselSlides"
          style={{
            transform: `translateX(-${slideAtual * 100}%)`,
          }}
        >
          {slides.map((item, indice) => (
            <div className="carrosselSlide" key={indice}>
              <img src={item.imagem} alt={item.titulo} />
            </div>
          ))}
        </div>

        <button
          className="seta esquerda"
          onClick={slideAnterior}
        >
          ❮
        </button>

        <button
          className="seta direita"
          onClick={proximoSlide}
        >
          ❯
        </button>

      </div>

      <div className="texto">

        <h2>{slides[slideAtual].titulo}</h2>

        <p>{slides[slideAtual].descricao}</p>

        <button className="botao">
          {slides[slideAtual].botao}
        </button>

      </div>

      <div className="indicadores">

        {slides.map((_, indice) => (
          <span
            key={indice}
            className={
              slideAtual === indice
                ? "indicador ativo"
                : "indicador"
            }
            onClick={() => setSlideAtual(indice)}
          />
        ))}

      </div>

    </div>
  );
}