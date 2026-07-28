import {
  BrowserRouter,
  Link,
  Routes,
  Route
} from "react-router-dom";

import Pagina1 from "./paginas/Pagina1";
import Pagina2 from "./paginas/Pagina2";
import Pagina3 from "./paginas/Pagina3";
import Pagina4 from "./paginas/Pagina4";


function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>Exemplos de Funções</h1>

        <nav>
          <Link to="/">Página 1</Link> |{" "}
          <Link to="/pagina2">Página 2</Link> |{" "}
          <Link to="/pagina3">Página 3</Link>
          <Link to="/pagina4">Página 4</Link>         
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Pagina1 />} />
          <Route path="/pagina2" element={<Pagina2 />} />
          <Route path="/pagina3" element={<Pagina3 />} />
          <Route path="/pagina4" element={<Pagina4 />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;