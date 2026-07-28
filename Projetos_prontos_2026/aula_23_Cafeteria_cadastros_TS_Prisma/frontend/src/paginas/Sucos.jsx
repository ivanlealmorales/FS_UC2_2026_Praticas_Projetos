import { useEffect, useState } from "react";
import { api } from "../services/api";
import "./Sucos.css";

export default function Sucos() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    api.get("/sucos")
      .then(res => setItens(res.data))
      .catch(err => console.error("Erro ao carregar sucos:", err));
  }, []);

  return (
    <div className="conteudo">
      <h1>Sucos</h1>
      <div className="lista-grid">
        {itens.map((item) => (
          <div key={item.id} className="card">
            <img src={item.imagem} alt={item.nome} />
            <h3>{item.nome}</h3>
            <p>{item.descricao}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
