import { Link } from "react-router-dom";
import "./CadastroGeral.css";

export default function CadastroGeral() {
  return (
    <div className="cadastro-geral">
      <h2>Central de Cadastros</h2>

      <ul className="lista-opcoes">
        <li><Link to="/cadastro-geral/menu">Cadastro de Menu</Link></li>
        <li><Link to="/cadastro-geral/lanches">Cadastro de Lanches</Link></li>
        <li><Link to="/cadastro-geral/sucos">Cadastro de Sucos</Link></li>
        <li><Link to="/cadastro-geral/receitas">Cadastro de Receitas</Link></li>
        <li><Link to="/cadastro-geral/clientes">Cadastro de Clientes</Link></li>
        <li><Link to="/cadastro-geral/fornecedores">Cadastro de Fornecedores</Link></li>
      </ul>
    </div>
  );
}
