import { useState } from "react";
import { api } from "../../services/api";
import { Link } from "react-router-dom";
import "./CadastroGeral.css";

export default function CadastroGeral() {
  const [categoria, setCategoria] = useState(null); // e.g. "menu", "lanches", "sucos", "receitas", "pessoafisica"
  const [mostrarBusca, setMostrarBusca] = useState(false);

  const [busca, setBusca] = useState("");
  const [dadosCategoria, setDadosCategoria] = useState([]);
  const [resultados, setResultados] = useState([]);

  const [editingItem, setEditingItem] = useState(null);

  // campos genéricos (nome/descricao)
  const [editNome, setEditNome] = useState("");
  const [editDescricao, setEditDescricao] = useState("");

  // campos para pessoafisica
  const [editTelefone, setEditTelefone] = useState("");
  const [editEndereco, setEditEndereco] = useState("");
  const [editNumero, setEditNumero] = useState("");
  const [editBairro, setEditBairro] = useState("");
  const [editCidade, setEditCidade] = useState("");
  const [editEstado, setEditEstado] = useState("");

  // Abre a pesquisa para um tipo/categoria (carrega os dados)
  async function abrirPesquisa(tipo) {
    setCategoria(tipo);
    setMostrarBusca(true);
    setBusca("");
    setResultados([]);
    setEditingItem(null);

    try {
      const res = await api.get(`/${tipo}`);
      setDadosCategoria(res.data || []);
    } catch (err) {
      console.error("Erro ao carregar dados:", err);
      setDadosCategoria([]);
    }
  }

  // Pesquisar (só mostra lista quando digitar)
  function pesquisar(texto) {
    setBusca(texto);

    if (!texto.trim()) {
      setResultados([]);
      return;
    }

    const filtrados = dadosCategoria.filter((item) =>
      (item.nome || "").toLowerCase().includes(texto.toLowerCase())
    );

    setResultados(filtrados);
  }

  // handle keys: TAB/ENTER selects first
  function handleKeyDown(e) {
    if ((e.key === "Tab" || e.key === "Enter") && resultados.length > 0) {
      e.preventDefault();
      selecionarItem(resultados[0]);
    }
  }

  // Ao selecionar item: abre formulário com campos corretos
  function selecionarItem(item) {
    setEditingItem(item);

    if (categoria === "pessoafisica") {
      setEditNome(item.nome || "");
      setEditTelefone(item.telefone || "");
      setEditEndereco(item.endereco || "");
      setEditNumero(item.numero || "");
      setEditBairro(item.bairro || "");
      setEditCidade(item.cidade || "");
      setEditEstado(item.estado || "");
    } else {
      setEditNome(item.nome || "");
      setEditDescricao(item.descricao || "");
    }

    setResultados([]); // oculta lista
    setBusca(item.nome || "");
  }

  // cancelar edição
  function cancelar() {
    setEditingItem(null);
    setEditNome("");
    setEditDescricao("");
    setEditTelefone("");
    setEditEndereco("");
    setEditNumero("");
    setEditBairro("");
    setEditCidade("");
    setEditEstado("");
    setBusca("");
    setResultados([]);
  }

  // salvar edição (dinâmico conforme categoria)
  async function salvarEdicao() {
    if (!editingItem || !categoria) return;

    try {
      if (categoria === "pessoafisica") {
        await api.put(`/pessoafisica/${editingItem.id}`, {
          nome: editNome,
          telefone: editTelefone,
          endereco: editEndereco,
          numero: editNumero,
          bairro: editBairro,
          cidade: editCidade,
          estado: editEstado,
        });

        const res = await api.get("/pessoafisica");
        setDadosCategoria(res.data || []);
      } else {
        // padrão nome + descricao
        await api.put(`/${categoria}/${editingItem.id}`, {
          nome: editNome,
          descricao: editDescricao,
        });

        const res = await api.get(`/${categoria}`);
        setDadosCategoria(res.data || []);
      }

      alert("Item atualizado com sucesso!");
      cancelar();
    } catch (err) {
      console.error("Erro ao salvar edição:", err);
      alert("Erro ao atualizar item");
    }
  }

  // excluir (dinâmico)
  async function excluir(id) {
    if (!confirm("Deseja realmente excluir?")) return;

    try {
      if (categoria === "pessoafisica") {
        await api.delete(`/pessoafisica/${id}`);
        const res = await api.get("/pessoafisica");
        setDadosCategoria(res.data || []);
      } else {
        await api.delete(`/${categoria}/${id}`);
        const res = await api.get(`/${categoria}`);
        setDadosCategoria(res.data || []);
      }

      alert("Item excluído!");
      cancelar();
    } catch (err) {
      console.error("Erro ao excluir:", err);
      alert("Erro ao excluir item");
    }
  }

  return (
    <div className="cadastro-geral">
      <h2>Central de Cadastros</h2>

      <ul className="lista-opcoes">
        <li className="item-linha">
          <Link to="/cadastro-geral/menu">Cadastro de Menu</Link>
          <button className="btn-pesquisar" onClick={() => abrirPesquisa("menu")}>
            Pesquisar
          </button>
        </li>

        <li className="item-linha">
          <Link to="/cadastro-geral/lanches">Cadastro de Lanches</Link>
          <button className="btn-pesquisar" onClick={() => abrirPesquisa("lanches")}>
            Pesquisar
          </button>
        </li>

        <li className="item-linha">
          <Link to="/cadastro-geral/sucos">Cadastro de Sucos</Link>
          <button className="btn-pesquisar" onClick={() => abrirPesquisa("sucos")}>
            Pesquisar
          </button>
        </li>

        <li className="item-linha">
          <Link to="/cadastro-geral/receitas">Cadastro de Receitas</Link>
          <button className="btn-pesquisar" onClick={() => abrirPesquisa("receitas")}>
            Pesquisar
          </button>
        </li>

        <li className="item-linha">
          <Link to="/cadastro-geral/clientes">Cadastro de Clientes</Link>
          <button className="btn-pesquisar" onClick={() => abrirPesquisa("pessoafisica")}>
            Pesquisar
          </button>
        </li>
      </ul>

      {mostrarBusca && (
        <div className="area-pesquisa">
          <h3>Pesquisar em {categoria?.toUpperCase()}</h3>

          <input
            type="text"
            className="input-pesquisa"
            placeholder="Digite para pesquisar..."
            value={busca}
            onChange={(e) => pesquisar(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          {/* lista aparece apenas quando digitar e tiver resultados */}
          {resultados.length > 0 && !editingItem && (
            <div className="resultados-container">
              {resultados.map((item) => (
                <div
                  key={item.id}
                  className="resultado-item"
                  onClick={() => selecionarItem(item)}
                >
                  <strong>{item.nome}</strong>
                </div>
              ))}
            </div>
          )}

          {/* FORMULÁRIO DE EDIÇÃO - pessoa física (clientes) */}
          {editingItem && categoria === "pessoafisica" && (
            <div className="card-edicao">
              <h3>Editar Pessoa Física</h3>

              <input type="text" value={editNome} placeholder="Nome" onChange={(e)=>setEditNome(e.target.value)} />
              <input type="text" value={editTelefone} placeholder="Telefone" onChange={(e)=>setEditTelefone(e.target.value)} />
              <input type="text" value={editEndereco} placeholder="Endereço" onChange={(e)=>setEditEndereco(e.target.value)} />
              <input type="text" value={editNumero} placeholder="Número" onChange={(e)=>setEditNumero(e.target.value)} />
              <input type="text" value={editBairro} placeholder="Bairro" onChange={(e)=>setEditBairro(e.target.value)} />
              <input type="text" value={editCidade} placeholder="Cidade" onChange={(e)=>setEditCidade(e.target.value)} />
              <input type="text" value={editEstado} placeholder="Estado" onChange={(e)=>setEditEstado(e.target.value)} />

              <button className="btn-primary" onClick={salvarEdicao}>Salvar</button>
              <button className="btn-secondary" onClick={cancelar}>Cancelar</button>
              <button className="btn-delete" onClick={() => excluir(editingItem.id)}>Excluir</button>
            </div>
          )}

          {/* FORMULÁRIO DE EDIÇÃO - padrão (nome + descricao) */}
          {editingItem && categoria !== "pessoafisica" && (
            <div className="card-edicao">
              <h3>Editar Item</h3>

              <input type="text" value={editNome} placeholder="Nome" onChange={(e)=>setEditNome(e.target.value)} />
              <input type="text" value={editDescricao} placeholder="Descrição" onChange={(e)=>setEditDescricao(e.target.value)} />

              <button className="btn-primary" onClick={salvarEdicao}>Salvar</button>
              <button className="btn-secondary" onClick={cancelar}>Cancelar</button>
              <button className="btn-delete" onClick={() => excluir(editingItem.id)}>Excluir</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
