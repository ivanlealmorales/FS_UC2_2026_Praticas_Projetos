import { useState } from "react";
import { api } from "../../services/api";
import "./Padrao.css";

export default function CadastroClientes() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");

  const [ultimo, setUltimo] = useState(null);

  const salvar = async (e) => {
    e.preventDefault();

    if (!nome.trim() || !telefone.trim()) {
      alert("Preencha pelo menos Nome e Telefone!");
      return;
    }

    try {
      const res = await api.post("/pessoafisica", {
        nome,
        telefone,
        endereco,
        numero,
        bairro,
        cidade,
        estado,
      });

      setUltimo(res.data);

      // limpa os campos
      setNome("");
      setTelefone("");
      setEndereco("");
      setNumero("");
      setBairro("");
      setCidade("");
      setEstado("");

      // 🔥 AQUI ESTÁ O AVISO QUE FALTAVA
      alert("Cliente cadastrado com sucesso!");

    } catch (err) {
      console.error("Erro ao cadastrar cliente:", err);
      alert("Erro ao cadastrar cliente");
    }
  };

  return (
    <div className="container">
      <h1>Cadastrar Cliente</h1>

      <form onSubmit={salvar} className="card" style={{ padding: 20 }}>

        <input
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />

        <input
          placeholder="Endereço"
          value={endereco}
          onChange={(e) => setEndereco(e.target.value)}
        />

        <input
          placeholder="Número"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
        />

        <input
          placeholder="Bairro"
          value={bairro}
          onChange={(e) => setBairro(e.target.value)}
        />

        <input
          placeholder="Cidade"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
        />

        <input
          placeholder="Estado"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
        />

        <button className="btn-primary">Salvar</button>
      </form>

      {ultimo && (
        <>
          <h2>Último cliente cadastrado</h2>
          <div className="lista-grid">
            <div className="card">
              <h3>{ultimo.nome}</h3>
              <p><strong>Telefone:</strong> {ultimo.telefone}</p>
              <p><strong>Endereço:</strong> {ultimo.endereco}, {ultimo.numero}</p>
              <p><strong>Bairro:</strong> {ultimo.bairro}</p>
              <p><strong>Cidade:</strong> {ultimo.cidade}</p>
              <p><strong>Estado:</strong> {ultimo.estado}</p>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
