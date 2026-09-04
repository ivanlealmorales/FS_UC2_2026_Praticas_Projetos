import { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";

const API = "http://localhost:3001";

function App() {
  const [pagina, setPagina] = useState("produtos");
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [imagem, setImagem] = useState(null);
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  const [clienteNome, setClienteNome] = useState("");
  const [clienteCpf, setClienteCpf] = useState("");
  const [clienteTelefone, setClienteTelefone] = useState("");
  const [clienteEmail, setClienteEmail] = useState("");
  const [clienteEndereco, setClienteEndereco] = useState("");
  const [mensagemCliente, setMensagemCliente] = useState("");
  const [carregandoCliente, setCarregandoCliente] = useState(false);

  async function carregarProdutos() {
    try {
      const resposta = await axios.get(`${API}/api/produtos`);
      setProdutos(resposta.data);
    } catch (error) {
      setMensagem("Não foi possível carregar os produtos.");
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function cadastrarProduto(event) {
    event.preventDefault();

    if (!nome || !preco) {
      setMensagem("Informe o nome e o preço.");
      return;
    }

    const formData = new FormData();

    formData.append("nome", nome);
    formData.append("descricao", descricao);
    formData.append("preco", preco);

    if (imagem) {
      formData.append("imagem", imagem);
    }

    try {
      setCarregando(true);
      setMensagem("");

      await axios.post(`${API}/api/produtos`, formData);

      setNome("");
      setDescricao("");
      setPreco("");
      setImagem(null);

      document.getElementById("imagem").value = "";

      setMensagem("Produto cadastrado com sucesso!");

      carregarProdutos();
    } catch (error) {
      setMensagem(
        error.response?.data?.erro || "Erro ao cadastrar produto."
      );
    } finally {
      setCarregando(false);
    }
  }

  async function excluirProduto(id) {
    const confirmar = window.confirm(
      "Deseja realmente excluir este produto?"
    );

    if (!confirmar) return;

    try {
      await axios.delete(`${API}/api/produtos/${id}`);
      setMensagem("Produto excluído com sucesso.");
      carregarProdutos();
    } catch (error) {
      setMensagem(
        error.response?.data?.erro || "Erro ao excluir produto."
      );
    }
  }

  async function cadastrarCliente(event) {
    event.preventDefault();

    if (!clienteNome || !clienteCpf) {
      setMensagemCliente("Informe o nome e o CPF.");
      return;
    }

    try {
      setCarregandoCliente(true);
      setMensagemCliente("");

      await axios.post(`${API}/api/clientes`, {
        nome: clienteNome,
        cpf: clienteCpf,
        telefone: clienteTelefone,
        email: clienteEmail,
        endereco: clienteEndereco
      });

      setClienteNome("");
      setClienteCpf("");
      setClienteTelefone("");
      setClienteEmail("");
      setClienteEndereco("");

      setMensagemCliente("Cliente cadastrado com sucesso!");
    } catch (error) {
      setMensagemCliente(
        error.response?.data?.erro || "Erro ao cadastrar cliente."
      );
    } finally {
      setCarregandoCliente(false);
    }
  }

  function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  return (
    <div className="container">
      <Header pagina={pagina} setPagina={setPagina} />

      {pagina === "produtos" ? (
        <>
          <main>
            <section className="cadastro">
              <h2>Novo Produto</h2>

              <form onSubmit={cadastrarProduto}>
                <label>Nome do produto</label>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: Notebook Dell"
                />

                <label>Descrição</label>
                <textarea
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Descrição do produto"
                />

                <label>Preço</label>
                <input
                  type="number"
                  step="0.01"
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)}
                  placeholder="Ex.: 2500.00"
                />

                <label>Imagem</label>
                <input
                  id="imagem"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={(e) => setImagem(e.target.files[0])}
                />

                <button type="submit" disabled={carregando}>
                  {carregando ? "Cadastrando..." : "Cadastrar Produto"}
                </button>
              </form>

              {mensagem && <p className="mensagem">{mensagem}</p>}
            </section>

            <section className="lista">
              <h2>Produtos cadastrados</h2>

              {produtos.length === 0 ? (
                <p>Nenhum produto cadastrado.</p>
              ) : (
                <div className="produtos">
                  {produtos.map((produto) => (
                    <article className="produto" key={produto.id}>
                      {produto.imagem ? (
                        <img
                          src={`${API}/uploads/${produto.imagem}`}
                          alt={produto.nome}
                        />
                      ) : (
                        <div className="sem-imagem">
                          Sem imagem
                        </div>
                      )}

                      <div className="produto-info">
                        <h3>{produto.nome}</h3>
                        <p>{produto.descricao}</p>
                        <strong>{formatarPreco(produto.preco)}</strong>

                        <button
                          className="excluir"
                          onClick={() => excluirProduto(produto.id)}
                        >
                          Excluir
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </main>
        </>
      ) : (
        <main>
          <section className="cadastro cliente-cadastro">
            <h2>Cadastro de Cliente</h2>

            <form onSubmit={cadastrarCliente}>
              <label>Nome do cliente</label>
              <input
                type="text"
                value={clienteNome}
                onChange={(e) => setClienteNome(e.target.value)}
                placeholder="Nome completo"
              />

              <label>CPF</label>
              <input
                type="text"
                value={clienteCpf}
                onChange={(e) => setClienteCpf(e.target.value)}
                placeholder="000.000.000-00"
              />

              <label>Telefone</label>
              <input
                type="text"
                value={clienteTelefone}
                onChange={(e) => setClienteTelefone(e.target.value)}
                placeholder="(14) 99999-9999"
              />

              <label>E-mail</label>
              <input
                type="email"
                value={clienteEmail}
                onChange={(e) => setClienteEmail(e.target.value)}
                placeholder="cliente@email.com"
              />

              <label>Endereço</label>
              <textarea
                value={clienteEndereco}
                onChange={(e) => setClienteEndereco(e.target.value)}
                placeholder="Endereço completo"
              />

              <button type="submit" disabled={carregandoCliente}>
                {carregandoCliente ? "Cadastrando..." : "Cadastrar Cliente"}
              </button>
            </form>

            {mensagemCliente && (
              <p className="mensagem">{mensagemCliente}</p>
            )}
          </section>
        </main>
      )}
    </div>
  );
}

export default App;
