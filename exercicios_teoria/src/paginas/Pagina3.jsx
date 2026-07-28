import { useState } from "react";

function Pagina3() {
  const [numero1, setNumero1] = useState("");
  const [numero2, setNumero2] = useState("");
  const [resultado, setResultado] = useState(0);

  function somar() {
    setResultado(Number(numero1) + Number(numero2));
  }

  function subtrair() {
    setResultado(Number(numero1) - Number(numero2));
  }

  function multiplicar() {
    setResultado(Number(numero1) * Number(numero2));
  }

  function dividir() {
    if (Number(numero2) === 0) {
      alert("Não é possível dividir por zero.");
      return;
    }

    setResultado(Number(numero1) / Number(numero2));
  }

  function limpar() {
    setNumero1("");
    setNumero2("");
    setResultado(0);
  }

  return (
    <div>
      <h2>Página 3 - Calculadora com useState</h2>

      <p>Primeiro Número</p>

      <input
        type="number"
        value={numero1}
        onChange={(e) => setNumero1(e.target.value)}
      />

      <p>Segundo Número</p>

      <input
        type="number"
        value={numero2}
        onChange={(e) => setNumero2(e.target.value)}
      />

      <br />
      <br />

      <button onClick={somar}>Somar</button>
      <button onClick={subtrair}>Subtrair</button>
      <button onClick={multiplicar}>Multiplicar</button>
      <button onClick={dividir}>Dividir</button>
      <button onClick={limpar}>Limpar</button>

      <hr />

      <h3>Resultado: {resultado}</h3>
    </div>
  );
}

export default Pagina3;
