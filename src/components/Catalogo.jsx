import { useState } from "react";
import { productos } from "../data/productos";
import ProductCard from "./ProductCard";

function Catalogo() {

  const categorias = [
    "Todos",
    "Clásicos",
    "Grandes",
    "Pequeños",
    "Elegantes",
    "Personalizados",
    "Colecciones especiales"
  ];

  const [categoriaActiva, setCategoriaActiva] = useState("Todos");

  const productosFiltrados =
    categoriaActiva === "Todos"
      ? productos
      : productos.filter(
          (producto) => producto.categoria === categoriaActiva
        );

  return (
    <section className="catalog-section" id="catalogo">

      <div className="catalog-heading">

        <span className="eyebrow">
          01 / EL CATÁLOGO
        </span>

        <h2>Encuentra tu lazo</h2>

        <p>
          Elige un estilo y descubre los modelos de la colección.
        </p>

      </div>

      <div className="category-filters">

        {categorias.map((categoria) => (

          <button
            key={categoria}
            className={
              categoriaActiva === categoria
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() => setCategoriaActiva(categoria)}
          >
            {categoria}
          </button>

        ))}

      </div>

      <div className="catalog-meta">
        <span>{productosFiltrados.length} MODELOS</span>
        <span>PRECIOS EN NIO</span>
      </div>

      <div className="products-grid">

        {productosFiltrados.map((producto) => (

          <ProductCard
            key={producto.id}
            producto={producto}
          />

        ))}

      </div>

    </section>
  );
}

export default Catalogo;