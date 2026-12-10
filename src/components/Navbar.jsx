function Navbar() {
  return (
    <header className="navbar">
      <div className="top-bar">
        ✧ ATELIER DE ACCESORIOS PARA EL CABELLO
      </div>

      <nav className="nav-content">
        <a href="#inicio" className="logo">
          ୨୧ Lazos Yoli's
        </a>

        <div className="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#contacto">Contacto</a>
        </div>

        <a href="https://wa.me/50585395491" className="whatsapp-nav">
          WhatsApp ↗
        </a>
      </nav>
    </header>
  );
}

export default Navbar;