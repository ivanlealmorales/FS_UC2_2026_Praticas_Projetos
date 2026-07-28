import { Routes, Route } from "react-router-dom";

import Header from "./cabecalho/Header";
import Footer from "./rodape/Footer";

import Home from "./paginas/Home";
import Menu from "./paginas/Menu";  // LISTAGEM CORRETA
import CadastroMenu from "./paginas/CadastroGeral/CadastroMenu";
import CadastroLanches from "./paginas/CadastroLanches";
import CadastroSucos from "./paginas/CadastroGeral/CadastroSucos";
import CadastroGeral from "./paginas/CadastroGeral/CadastroGeral";

export default function App() {
  return (
    <>
      <Header />

      <div className="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* LISTAGEM */}
          <Route path="/menu" element={<Menu />} />

          {/* CADASTROS */}
          <Route path="/cadastro-geral" element={<CadastroGeral />} />
          <Route path="/cadastro-geral/lanches" element={<CadastroLanches />} />
          <Route path="/cadastro-geral/sucos" element={<CadastroSucos />} />
          <Route path="/cadastro-geral/menu" element={<CadastroMenu />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
}
