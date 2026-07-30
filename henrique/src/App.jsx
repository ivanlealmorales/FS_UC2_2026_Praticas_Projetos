import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./Paginas/Home";
import Produtos from "./Paginas/Produtos";
import Promocoes from "./Paginas/Promocoes";
import Contato from "./Paginas/Contato";
import Carrossel from "./Paginas/Carrossel";

import logoGil from "./assets/imagens/logoGil.png";


function App() {
  return (
    <BrowserRouter>

      <header className="logo">
        <img src={logoGil} alt="Gil Confeitaria" className="logo" />
      </header>

      <nav className="menu">
        <Link to="/">Início</Link>
        <Link to="/produtos">Produtos</Link>
        <Link to="/promocoes">Promoções</Link>
        <Link to="/carrossel">Carrossel</Link>
        <Link to="/contato">Contato</Link>
      </nav>


      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/" element={<Produtos />} />
        <Route path="/promocoes" element={<Promocoes />} />
         //<Route path="/carrossel" element={<Carrossel />} />
        <Route path="/contato" element={<Contato />} />

      </Routes>


    </BrowserRouter>
  );
}

export default App;