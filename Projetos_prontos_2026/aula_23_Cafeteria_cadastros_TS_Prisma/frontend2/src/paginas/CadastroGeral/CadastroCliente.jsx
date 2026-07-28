import { useState } from "react";
import { api } from "../../../services/api";

export default function CadastroCliente() {
  const [dados, setDados] = useState({ nome: "", cpf: "", datanascimento: "" });

  function handleChange(e) {
    setDados({ ...dados, [e.target.name]: e.target.value });
  }

  function salvar(e) {
    e.preventDefault();
    api.post("/clientes", dados)
      .then(() => alert("Cliente cadastrado!"))
      .catch(() => alert("Erro ao cadastrar cliente"));
  }

  return (
    <div>
      <h1>Cadastrar Cliente</h1>
      <form onSubmit={salvar}>
        <input name="nome" placeholder="Nome" onChange={handleChange} />
        <input name="cpf" placeholder="CPF" onChange={handleChange} />
        <input type="date" name="datanascimento" onChange={handleChange} />
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
