import { useEffect, useState } from "react";
import { api } from "../services/api";
import "./Menu.css";

export default function Menu() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    api.get("/menu")
      .then((res) => setItens(res.data))
      .catch((err) => console.error("Erro ao carregar menu:", err));
  }, []);

  return (
    <div className="conteudo">
      <h1>Menu de Cafés</h1>

      <div className="lista-grid">
        {itens.map((item) => (
          <div key={item.id} className="card">

            {/* 🔵 URL CORRETA DA IMAGEM */}
            <img
              src={`http://localhost:3001${item.imagem}`}
              alt={item.name}
              className="menu-img"
            />

            {/* 🔵 CAMPOS CORRETOS */}
            <h3>{item.nome}</h3>
            <p>{item.descricao}</p>

          </div>
        ))}
      </div>
    </div>
  );
}
