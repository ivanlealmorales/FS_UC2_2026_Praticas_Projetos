import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./cabecalho/Header";
import Footer from "./rodape/Footer";

import Home from "./paginas/Home";
import Menu from "./paginas/Menu";
import Lanches from "./paginas/Lanches";
import Sucos from "./paginas/Sucos";
import Receitas from "./paginas/Receitas";

// TELAS DE CADASTROS GERAIS
import CadastroGeral from "./paginas/CadastroGeral/CadastroGeral";

import CadastroMenu from "./paginas/CadastroGeral/CadastroMenu";
import CadastroClientes from "./paginas/CadastroGeral/CadastroCliente";
import CadastroLanches from "./paginas/CadastroGeral/CadastroLanches";
import CadastroSucos from "./paginas/CadastroGeral/CadastroSucos";
import CadastroReceitas from "./paginas/CadastroGeral/CadastroReceitas";
import CadastroFornecedores from "./paginas/CadastroGeral/CadastroFornecedores";

import "./index.css";

function App() {
  return (
    <Router>
      <Header />

      <div className="container">
        <Routes>
          {/* ROTAS NORMAIS */}
          <Route path="/" element={<Home />} />
          <Route path="/lanches" element={<Lanches />} />
          <Route path="/sucos" element={<Sucos />} />
          <Route path="/menu" element={<Menu />} /> 
          <Route path="/receitas" element={<Receitas />} />

          {/* TELA PRINCIPAL DE CADASTROS */}
          <Route path="/cadastro-geral" element={<CadastroGeral />} />
          <Route path="/cadastro-menu" element={<CadastroMenu />} />
          {/* SUBTELAS DE CADASTRO */}
          <Route path="/cadastro-geral/menu" element={<CadastroMenu />} />
          <Route path="/cadastro-geral/lanches" element={<CadastroLanches />} />
          <Route path="/cadastro-geral/sucos" element={<CadastroSucos />} />
          <Route path="/cadastro-geral/receitas" element={<CadastroReceitas />} />
          <Route path="/cadastro-geral/clientes" element={<CadastroClientes />} />
          <Route path="/cadastro-geral/fornecedores" element={<CadastroFornecedores />} />
        </Routes>
      </div>

      <Footer />
    </Router>
  );
}

export default App;
