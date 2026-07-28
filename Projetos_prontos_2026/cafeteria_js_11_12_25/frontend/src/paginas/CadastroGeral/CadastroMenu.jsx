import { useState } from "react";
import { api } from "../../services/api";
import "./Padrao.css";

export default function CadastroMenu() {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState(null);

  const [ultimo, setUltimo] = useState(null);

  const salvar = (e) => {
    e.preventDefault();

    if (!nome.trim() || !descricao.trim() || !imagem) {
      alert("Preencha todos os campos!");
      return;
    }

    const form = new FormData();
    form.append("nome", nome);
    form.append("descricao", descricao);
    form.append("imagem", imagem);

    api.post("/menu", form).then((res) => {
      setUltimo(res.data);

      setNome("");
      setDescricao("");
      setImagem(null);
      document.getElementById("imgMenu").value = "";
      alert("Item do menu cadastrado!");
    }).catch((err) => {
      console.error(err);
      alert("Erro ao cadastrar item do menu");
    });
  };

  return (
    <div className="container">
      <h1>Cadastrar Item do Menu</h1>

      <form onSubmit={salvar} className="card" style={{ padding: 20 }}>
        <input
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />

        <input
          id="imgMenu"
          type="file"
          accept="image/*"
          onChange={(e) => setImagem(e.target.files[0])}
        />

        <button className="btn-primary">Salvar</button>
      </form>

      {ultimo && (
        <>
          <h2>Último item cadastrado</h2>
          <div className="lista-grid">
            <div className="card">
              <img src={`http://localhost:3001${ultimo.imagem}`} alt={ultimo.nome} />
              <h3>{ultimo.nome}</h3>
              <p>{ultimo.descricao}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
