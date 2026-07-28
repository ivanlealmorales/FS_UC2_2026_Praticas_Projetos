import { useState, useRef } from "react";
import { api } from "../../services/api";
import "./Padrao.css";

export default function CadastroLanches() {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState(null);
  const [nomeArquivo, setNomeArquivo] = useState("Nenhum arquivo selecionado");

  const inputFile = useRef(null);

  function escolherArquivo() {
    inputFile.current.click();
  }

  function salvar(e) {
    e.preventDefault();

    if (!imagem) {
      alert("Selecione uma imagem!");
      return;
    }

    const formData = new FormData();
    formData.append("nome", nome);
    formData.append("descricao", descricao);
    formData.append("imagem", imagem);

    api.post("/lanches", formData)
      .then(() => {
        alert("Lanche cadastrado!");

        setNome("");
        setDescricao("");
        setImagem(null);
        setNomeArquivo("Nenhum arquivo selecionado");
        inputFile.current.value = "";
      })
      .catch(() => alert("Erro ao cadastrar lanche"));
  }

  return (
    <div className="container">
      <h1>Cadastrar Lanche</h1>

      <form onSubmit={salvar} className="card form-lanche">

        <input
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
        />

        <input
          type="file"
          accept="image/*"
          ref={inputFile}
          style={{ display: "none" }}
          onChange={(e) => {
            setImagem(e.target.files[0]);
            setNomeArquivo(e.target.files[0]?.name || "Nenhum arquivo selecionado");
          }}
        />

        <div className="upload-area">
          <button type="button" className="btn-upload" onClick={escolherArquivo}>
            Selecionar imagem
          </button>
          <span className="nome-arquivo">{nomeArquivo}</span>
        </div>

        <button type="submit" className="btn-primary">Salvar</button>
      </form>
    </div>
  );
}
