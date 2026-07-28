import "../assets/css/Home.css";

import ia from "../assets/imagens/ia.jpg";
import robotica from "../assets/imagens/robotica.jpg";
import nuvem from "../assets/imagens/nuvem.jpg";

function Home() {
  return (
    <main className="content home-content">

       <section className="tecnologias">

        <div className="card-horizontal">
          <img src={ia} alt="Inteligência Artificial" />

          <div className="texto-card">
            <h2>Inteligência Artificial</h2>

            <p>
              A Inteligência Artificial (IA) é uma área da computação dedicada
              ao desenvolvimento de sistemas capazes de simular características
              da inteligência humana, como aprendizagem, raciocínio e tomada
              de decisões.
            </p>

            <p>
              Atualmente a IA está presente em assistentes virtuais,
              mecanismos de busca, redes sociais, sistemas de recomendação,
              diagnósticos médicos e veículos autônomos. Sua capacidade de
              analisar grandes volumes de dados permite identificar padrões
              e gerar soluções de forma rápida e eficiente.
            </p>

            <p>
              Nos próximos anos, espera-se que a Inteligência Artificial tenha
              um papel ainda mais importante na educação, indústria, saúde e
              segurança, transformando a maneira como as pessoas vivem e
              trabalham.
            </p>
          </div>
        </div>

        <div className="card-horizontal">
          <img src={robotica} alt="Robótica" />

          <div className="texto-card">
            <h2>Robótica</h2>

            <p>
              A Robótica combina conhecimentos de mecânica, eletrônica e
              programação para criar máquinas capazes de executar tarefas
              de forma automática ou semiautomática.
            </p>

            <p>
              Os robôs já são amplamente utilizados em linhas de produção
              industrial, hospitais, centros logísticos e até mesmo em
              missões espaciais. Esses equipamentos aumentam a produtividade,
              reduzem erros e realizam atividades que podem oferecer riscos
              aos seres humanos.
            </p>

            <p>
              Com os avanços da Inteligência Artificial, os robôs estão se
              tornando cada vez mais inteligentes, capazes de aprender com o
              ambiente e interagir de forma mais natural com as pessoas.
            </p>
          </div>
        </div>

        <div className="card-horizontal">
          <img src={nuvem} alt="Computação em Nuvem" />

          <div className="texto-card">
            <h2>Computação em Nuvem</h2>

            <p>
              A Computação em Nuvem permite armazenar, processar e compartilhar
              dados pela internet, eliminando a necessidade de grandes
              infraestruturas locais.
            </p>

            <p>
              Serviços como armazenamento online, videoconferências, sistemas
              empresariais e plataformas de streaming utilizam essa tecnologia
              para oferecer acesso rápido e seguro às informações em qualquer
              lugar do mundo.
            </p>

            <p>
              Além da praticidade, a computação em nuvem proporciona
              escalabilidade, redução de custos e maior disponibilidade dos
              serviços, tornando-se uma das principais bases da transformação
              digital das organizações.
            </p>
          </div>
        </div>

      </section>

    </main>
  );
}

export default Home;