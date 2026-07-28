import "./Footer.css"; // Importa o CSS correspondente

export default function Footer() {
  return (
    <footer className="footer">
      {/* A classe .footer define o fundo, padding e borda superior */}
      <div className="footer-content">
        {/* .footer-content usa display: flex para distribuir as seções lado a lado */}

        <div className="footer-section">
          {/* Cada bloco usa .footer-section (largura e espaçamento padronizados) */}
          <h2 className="footer-title">Sobre Nós</h2>
          {/* .footer-title estiliza o título com cor marrom e fonte maior */}
          <p>
            A Cafeteria Aroma oferece o melhor café artesanal, em um ambiente
            acolhedor e moderno.
          </p>
        </div>

        <div className="footer-section">
          <h2 className="footer-title">Contato</h2>
          <p>📞 (11) 9999-9999</p>
          <p>✉️ contato@cafearoma.com</p>
        </div>

        <div className="footer-section">
          <h2 className="footer-title">Endereço</h2>
          <p>Rua dos Grãos, 123</p>
          <p>São Paulo - SP</p>
        </div>

        <div className="footer-section">
          <h2 className="footer-title">Desevolvimento</h2>
          <p>SENAC - Curso FullStack</p>
          <p>São Paulo - Bauru</p>
        </div>


        <div className="footer-section">
          <h2 className="footer-title">Siga-nos</h2>
          <div className="social-links">
            {/* .social-links organiza os links sociais em coluna */}
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </div>

      
    </footer>
  );
}
