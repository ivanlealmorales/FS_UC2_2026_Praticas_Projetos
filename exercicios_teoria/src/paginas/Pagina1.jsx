import Mensagem from "../componentes/Mensagem";

function Pagina1() {
  return (
    <div>
      <h2>Página 1 - Props</h2>

      <p>
        <strong>Props</strong> (Properties) são informações enviadas de um
        componente pai para um componente filho. Elas permitem reutilizar o
        mesmo componente com dados diferentes, tornando o código mais organizado
        e reutilizável.
      </p>

      <h3>Como funciona?</h3>

      <ul>
        <li>O componente pai envia os dados.</li>
        <li>O componente filho recebe esses dados através das Props.</li>
        <li>As Props são somente para leitura (não podem ser alteradas pelo componente filho).</li>
      </ul>

      <hr />

      <h3>Exemplo</h3>

      <p>
        Abaixo, o componente <strong>Mensagem</strong> é utilizado três vezes.
        Em cada chamada é enviada uma Prop chamada <strong>nome</strong>. O
        componente exibe uma mensagem personalizada para cada pessoa.
      </p>

      <Mensagem nome="João" />
      <Mensagem nome="Maria" />
      <Mensagem nome="Carlos" />
    </div>
  );
}

export default Pagina1;