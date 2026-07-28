import { useEffect, useState } from "react";
import { api } from "../services/api";
import "./Menu.css";

export default function Lanches() {
  const [lanches, setLanches] = useState([]);

  useEffect(() => {
    api.get("/lanches")
      .then(res => setLanches(res.data))
      .catch(err => console.error("Erro ao carregar lanches:", err));
  }, []);

  return (
    <div className="conteudo">
      <h1>Lanches</h1>

      <div className="lista-grid">
        {lanches.map(l => (
          <div key={l.id} className="card">

            {/* 🔵 PADRÃO IGUAL AO MENU */}
            <img
              src={`http://localhost:3001${l.imagem}`}
              alt={l.nome}
              className="menu-img"
            />

            <h3>{l.nome}</h3>
            <p>{l.descricao}</p>

          </div>
        ))}
      </div>
    </div>
  );
}
