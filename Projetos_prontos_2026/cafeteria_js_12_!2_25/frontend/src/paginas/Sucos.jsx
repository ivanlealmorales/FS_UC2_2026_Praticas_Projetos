import { useEffect, useState } from "react";
import { api } from "../services/api";
import "./Menu.css";

export default function Sucos() {
  const [sucos, setSucos] = useState([]);

  useEffect(() => {
    api.get("/sucos")
      .then(res => setSucos(res.data))
      .catch(err => console.error("Erro ao carregar sucos:", err));
  }, []);

  return (
    <div className="conteudo">
      <h1>Sucos</h1>

      <div className="lista-grid">
        {sucos.map(s => (
          <div key={s.id} className="card">

            {/* 🔵 PADRÃO IGUAL AO MENU E LANCHES */}
            <img
              src={`http://localhost:3001${s.imagem}`}
              alt={s.nome}
              className="menu-img"
            />

            <h3>{s.nome}</h3>
            <p>{s.descricao}</p>

          </div>
        ))}
      </div>
    </div>
  );
}
