import { useState, useEffect } from "react";
import { api } from "../services/api";
import "./CadastroLanches.css";

export default function CadastroLanches() {
  const [dados, setDados] = useState({ nome: "", descricao: "", imagem: "" });
  const [lista, setLista] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    carregarLanches();
  }, []);

  function carregarLanches() {
    api.get("/lanches")
      .then((res) => setLista(res.data))
      .catch(() => alert("Erro ao carregar lanches"));
  }

  function handleChange(e) {
    setDados({ ...dados, [e.target.name]: e.target.value });
  }

  function salvar(e) {
    e.preventDefault();

    if (editandoId === null) {
      api.post("/lanches", dados)
        .then(() => {
          alert("Lanche cadastrado!");
          setDados({ nome: "", descricao: "", imagem: "" });
          carregarLanches();
        })
        .catch(() => alert("Erro ao cadastrar"));
    } else {
      api.put(`/lanches/${editandoId}`, dados)
        .then(() => {
          alert("Lanche atualizado!");
          setDados({ nome: "", descricao: "", imagem: "" });
          setEditandoId(null);
          carregarLanches();
        })
        .catch(() => alert("Erro ao atualizar"));
    }
  }

  function editar(lanche) {
    setDados({
      nome: lanche.nome,
      descricao: lanche.descricao,
      imagem: lanche.imagem,
    });
    setEditandoId(lanche.id);
  }

  function deletar(id) {
    if (!confirm("Tem certeza que deseja excluir?")) return;

    api.delete(`/lanches/${id}`)
      .then(() => {
        alert("Lanche excluído!");
        carregarLanches();
      })
      .catch(() => alert("Erro ao excluir"));
  }

  return (
    <div className="lanches-container">
      <h1>Cadastro de Lanches</h1>

      <form className="lanches-form" onSubmit={salvar}>
        <input
          name="nome"
          placeholder="Nome"
          value={dados.nome}
          onChange={handleChange}
        />

        <input
          name="descricao"
          placeholder="Descrição"
          value={dados.descricao}
          onChange={handleChange}
        />

        <input
          name="imagem"
          placeholder="URL da Imagem"
          value={dados.imagem}
          onChange={handleChange}
        />

        <button type="submit">
          {editandoId === null ? "Salvar" : "Atualizar"}
        </button>
      </form>

      <h2>Lista de Lanches</h2>

      <table className="lanches-tabela">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Imagem</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {lista.map((lanche) => (
            <tr key={lanche.id}>
              <td>{lanche.id}</td>
              <td>{lanche.nome}</td>
              <td>{lanche.descricao}</td>
              <td>
                <img className="lanches-img" src={lanche.imagem} alt={lanche.nome} />
              </td>
              <td>
                <button onClick={() => editar(lanche)}>Editar</button>
                <button onClick={() => deletar(lanche.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
