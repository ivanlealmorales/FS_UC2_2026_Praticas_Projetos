import { useState, useEffect } from "react";
import { api } from "../../services/api";
import "./CssCadastroGeral.css";

export default function CadastroMenu() {
  const [dados, setDados] = useState({ nome: "", descricao: "" });
  const [arquivoImagem, setArquivoImagem] = useState(null);
  const [lista, setLista] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  // Carrega itens ao iniciar
  useEffect(() => {
    carregarItens();
  }, []);

  function carregarItens() {
    api.get("/menu")
      .then((res) => setLista(res.data))
      .catch(() => alert("Erro ao carregar itens"));
  }

  function handleChange(e) {
    setDados({ ...dados, [e.target.name]: e.target.value });
  }

  function handleFileChange(e) {
    setArquivoImagem(e.target.files[0]);
  }

  function salvar(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nome", dados.nome);
    formData.append("descricao", dados.descricao);

    if (arquivoImagem) {
      formData.append("imagem", arquivoImagem);
    }

    const url = editandoId ? `/menu/${editandoId}` : "/menu";
    const metodo = editandoId ? api.put : api.post;

    metodo(url, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    })
      .then(() => {
        alert(editandoId ? "Item atualizado!" : "Item cadastrado!");

        setDados({ nome: "", descricao: "" });
        setArquivoImagem(null);
        setEditandoId(null);
        carregarItens();
      })
      .catch(() => alert("Erro ao salvar"));
  }

  function editar(item) {
    setDados({
      nome: item.nome,
      descricao: item.descricao
    });
    setEditandoId(item.id);
  }

  function deletar(id) {
    if (!confirm("Deseja realmente excluir?")) return;

    api.delete(`/menu/${id}`)
      .then(() => {
        alert("Item excluído!");
        carregarItens();
      })
      .catch(() => alert("Erro ao excluir"));
  }

  return (
    <div className="menu-container">
      <h1>Cadastro de Menu</h1>

      <form className="menu-form" onSubmit={salvar}>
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

        <input type="file" onChange={handleFileChange} />

        <button type="submit">
          {editandoId ? "Atualizar" : "Salvar"}
        </button>
      </form>

      <h2>Listagem do Menu</h2>

      <table className="menu-tabela">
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
          {lista.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.nome}</td>
              <td>{item.descricao}</td>

              <td>
                {item.imagem && (
                  <img
                    src={`http://localhost:3001${item.imagem}`}
                    alt={item.nome}
                    className="menu-img"
                  />
                )}
              </td>

              <td>
                <button onClick={() => editar(item)}>Editar</button>
                <button onClick={() => deletar(item.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
