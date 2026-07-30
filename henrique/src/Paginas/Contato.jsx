import "../assets/css/Contato.css";

function Contato() {
  return (
    <main className="contato">
      <div className="contato-container">
        <h1>Entre em Contato</h1>
        <p>
          Ficaremos felizes em atender você. Envie sua mensagem através do
          formulário abaixo.
        </p>

        <form className="contato-form">
          <label>Nome</label>
          <input type="text" placeholder="Digite seu nome" />

          <label>E-mail</label>
          <input type="email" placeholder="Digite seu e-mail" />

          <label>Telefone</label>
          <input type="tel" placeholder="(14) 99999-9999" />

          <label>Mensagem</label>
          <textarea
            rows="5"
            placeholder="Digite sua mensagem"
          ></textarea>

          <button type="submit">Enviar Mensagem</button>
        </form>
      </div>
    </main>
  );
}


export default Contato;