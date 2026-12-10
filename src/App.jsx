import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Catalogo from "./components/Catalogo";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";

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
