function Hero() {
  return (
    <section className="hero" id="inicio">

      <div className="hero-text">

        <span className="eyebrow">
          ─ DETALLES QUE SE LLEVAN
        </span>

        <h1>
          Un lazo para
          <em> cada momento.</em>
        </h1>

        <p>
          De los días sencillos a las grandes ocasiones:
          encuentra el lazo que va contigo.
        </p>

        <a href="#catalogo" className="primary-button">
          Explorar catálogo <span>→</span>
        </a>

      </div>

      <div className="hero-image-container">

        <img
          src="/images/portada.jpg"
          alt="Lazo de satén en el cabello"
          className="hero-image"
        />

        <div className="image-caption">
          <span>EL SATÉN, NUESTRO CLÁSICO</span>
          <span>01 / LOOKBOOK</span>
        </div>

      </div>

    </section>
  );
}

export default Hero;