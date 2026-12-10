
  import Navbar from "./Components/Navbar";
  import Hero from "./Components/Hero";
  import Catalogo from "./Components/Catalogo";
  import Contacto from "./Components/Contacto";
  import Footer from "./Components/Footer";

  import "./App.css";

  function App() {
    return (
      <>
        {/* ENCABEZADO */}
        <Navbar />

        {/* CONTENIDO PRINCIPAL */}
        <main>
          {/* PORTADA */}
          <Hero />

          {/* CATÁLOGO DE LAZOS */}
          <Catalogo />

          {/* CONTACTO POR WHATSAPP */}
          <Contacto />
        </main>

        {/* PIE DE PÁGINA */}
        <Footer />
      </>
    );
  }

  export default App;
