import { useState } from "react";
import { api } from "../../../services/api";

export default function CadastroMenu() {
  const [dados, setDados] = useState({ nome: "", descricao: "", imagem: "" });

  function handleChange(e) {
    setDados({ ...dados, [e.target.name]: e.target.value });
  }

  function salvar(e) {
    e.preventDefault();
    api.post("/menu", dados)
      .then(() => alert("Café cadastrado com sucesso!"))
      .catch(() => alert("Erro ao cadastrar"));
  }

  return (
    <div>
      <h1>Cadastrar Café</h1>
      <form onSubmit={salvar}>
        <input name="nome" placeholder="Nome" onChange={handleChange} />
        <input name="descricao" placeholder="Descrição" onChange={handleChange} />
        <input name="imagem" placeholder="URL da Imagem" onChange={handleChange} />
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
