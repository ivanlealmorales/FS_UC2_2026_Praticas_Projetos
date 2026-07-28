import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./paginas/Home";
import Produtos from "./paginas/Produtos";
import Promocoes from "./paginas/Promocoes";
import Contato from "./paginas/Contato";
import Game from "./paginas/Game";
import Footer from "./paginas/Footer";



function App() {
  return (
    <BrowserRouter>

      <header className="cabecalho">
        <h1>Loja de Informática</h1>
      </header>

      <nav className="menu">
        <Link to="/">Início</Link>
        <Link to="/produtos">Produtos</Link>
        <Link to="/promocoes">Promoções</Link>
        <Link to="/contato">Contato</Link>
         <Link to="/game">Games</Link>    
      </nav>

      <main> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/promocoes" element={<Promocoes />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/game" element={<Game />} />
      </Routes>
      </main>

    <Footer />
    </BrowserRouter>
  );
}

export default App;