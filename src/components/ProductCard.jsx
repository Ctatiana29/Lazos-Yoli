function ProductCard({ producto }) {
  return (
    <article className="product-card">

      <div className="product-image-container">

        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="product-image"
          loading="lazy"
        />

      </div>

      <div className="product-info">

        <span className="product-category">
          {producto.categoria}
        </span>

        <div className="product-heading">

          <h3>{producto.nombre}</h3>

          <span className="product-price">
            C${producto.precio}
          </span>

        </div>

        <p>{producto.descripcion}</p>

      </div>

    </article>
  );
}

export default ProductCard;