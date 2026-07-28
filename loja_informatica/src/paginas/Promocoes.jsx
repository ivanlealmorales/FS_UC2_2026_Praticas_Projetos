import "../assets/css/Promocoes.css";

import promo1 from "../assets/imagens/promo1.png";
import promo2 from "../assets/imagens/promo2.png";
import promo3 from "../assets/imagens/promo3.png";
import promo4 from "../assets/imagens/promo4.png";
import promo5 from "../assets/imagens/promo5.png";
import promo6 from "../assets/imagens/promo6.png";

function Promocoes() {
  return (
    <main className="promocoes">
      <h1>Promoções da Semana</h1>

      <div className="galeria">
        <img src={promo1} alt="Promoção 1" />
        <img src={promo2} alt="Promoção 2" />
        <img src={promo3} alt="Promoção 3" />
      </div>

      <div className="galeria">
        <img src={promo4} alt="Promoção 4" />
        <img src={promo5} alt="Promoção 5" />
        <img src={promo6} alt="Promoção 6" />
      </div>
    </main>
  );
}

export default Promocoes;