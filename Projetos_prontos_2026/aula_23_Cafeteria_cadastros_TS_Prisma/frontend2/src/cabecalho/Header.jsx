import { Link, useLocation } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Início" },
    { path: "/menu", label: "Menu" },
    { path: "/lanches", label: "Lanches" },
    { path: "/sucos", label: "Sucos" },
    { path: "/receitas", label: "Receitas" },
    { path: "/cadastro-geral", label: "Cadastros" } // Será aberto menu de opções para cadastro geral
  ];

  return (
    <header className="header">
      <h1 className="logo">☕ Cafeteria Aroma</h1>

      <nav className="nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-link ${
              location.pathname.startsWith(item.path) ? "active" : ""
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
