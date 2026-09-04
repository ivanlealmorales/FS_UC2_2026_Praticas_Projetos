function Header({ pagina, setPagina }) {
  return (
    <header>
      <h1>Loja de Informática</h1>
      <nav className="menu">
        <button
          type="button"
          className={pagina === "produtos" ? "menu-ativo" : ""}
          onClick={() => setPagina("produtos")}
        >
          Produtos
        </button>
        <button
          type="button"
          className={pagina === "clientes" ? "menu-ativo" : ""}
          onClick={() => setPagina("clientes")}
        >
          Cadastro de Cliente
        </button>
      </nav>
    </header>
  );
}

export default Header;
