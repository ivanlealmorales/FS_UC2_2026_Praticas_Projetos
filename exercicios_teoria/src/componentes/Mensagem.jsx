function Mensagem(props) {
  return (
    <div>
      <h2>Olá, {props.nome}</h2>
      <p>Você recebeu uma mensagem usando Props.</p>
    </div>
  );
}

export default Mensagem;