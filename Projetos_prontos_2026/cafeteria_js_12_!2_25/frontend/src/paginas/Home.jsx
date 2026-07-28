import "./Home.css";
import { useEffect, useState } from "react";
export default function Home() {

  const [itensHome, setItensHome] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3001/home")
      .then((res) => res.json())
      .then((data) => setItensHome(data.home));

  }, []);

  return (
    <div className="home">
      <div className="historia-cafe">
        <h3>História do Café</h3>
        <p>
          O café tem origem nas montanhas da Etiópia, no século IX.
          Conta-se que o pastor
          Kaldi percebeu o vigor de suas cabras após comerem frutos
          vermelhos de um
          arbusto. Curioso, levou os grãos a um monge, que os utilizou
          para preparar uma
          bebida que o ajudava a permanecer desperto durante as longas
          orações noturnas.
        </p>
        <p>
          A partir daí, o café se espalhou pelo mundo árabe, tornando-se
          um elemento
          importante na vida social e religiosa. No século XVII, chegou à
          Europa, onde os
          cafés se transformaram em locais de debates e encontros
          culturais. No século XVIII,
          Aula_22_cafeteria_menu_json
          o cultivo chegou ao Brasil, tornando-se base da economia por
          décadas.
        </p>
        <p>
          Atualmente, o café é símbolo de energia e convivência, presente
          em lares,
          escritórios e cafeterias de todo o planeta. Ele continua
          representando tradição,
          acolhimento e um ritual diário de pausa e prazer.
        </p>
        <br />
      </div>
      <div className="historia-cafe">
        <h3>Produção e Cultura do Café</h3>
        <p>
          O cultivo do café exige clima tropical e altitude elevada,
          fatores que favorecem
          regiões como Minas Gerais, São Paulo e Espírito Santo. Cada
          etapa — do plantio à
          torrefação — influencia diretamente o aroma e o sabor final da
          bebida.
        </p>
        <p>
          A colheita pode ser manual ou mecanizada, e os grãos passam por
          processos de
          secagem, torra e moagem. A torra, em especial, define notas de
          sabor que variam do
          doce e achocolatado ao amargo e intenso, refletindo o estilo de
          cada produtor.
        </p>
        <p>
          Além de sua importância econômica, o café faz parte da cultura
          brasileira. Está
          presente em expressões populares, em reuniões de trabalho e no
          cotidiano das
          famílias, simbolizando hospitalidade, afeto e tradição
          nacional.
        </p>
        <p> Portanto, sinta prazer em tomar nosso café</p>
      </div>
      <div className="conteudo-principal">
        <h2>Bem-vindo à Cafeteria Aroma</h2>
        <p>Desfrute do melhor café da cidade.</p>
        <p>Feito com amor e grãos selecionados.</p>



        {itensHome.map((item) => (
          <div key={item.id} className="item-home">
            <img
              src={item.imagem}
              alt={item.nome}
              style={{
                width: "100%", maxWidth: "400px", margin: "10px 0"
              }}
            />
            <h3>{item.nome}</h3>
            <p>{item.descricao}</p>
          </div>
        ))}

      </div>
    </div>
  );
}