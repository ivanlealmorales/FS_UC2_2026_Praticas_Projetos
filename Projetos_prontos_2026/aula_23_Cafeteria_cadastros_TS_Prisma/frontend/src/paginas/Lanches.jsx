import { useEffect, useState } from "react";
import { api } from "../services/api";
import "./Menu.css";

export default function Lanches() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    api.get("/menu")
      .then((res) => setItens(res.data))
      .catch(() => alert("Erro ao carregar menu"));
  }, []);

  return (
    <div className="menu-container">
      <h1 className="menu-titulo">Nosso Menu</h1>

      <div className="menu-grid">
        {itens.map((item) => (
          <div key={item.id} className="menu-card">
            <img src={item.imagem} alt={item.nome} className="menu-img" />
            <h3>{item.nome}</h3>
            <p>{item.descricao}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
