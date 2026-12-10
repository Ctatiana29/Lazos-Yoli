function Contacto() {
  return (
    <section className="contact-section" id="contacto">

      <div className="contact-text">

        <span className="eyebrow">
          02 / CONTACTO
        </span>

        <h2>Hablemos de lazos.</h2>

        <p>
          ¿Quieres saber si un modelo está disponible o
          encargar un lazo personalizado?
          Escríbenos por WhatsApp.
        </p>

        <a
          href="https://wa.me/50585395491?text=Hola,%20quisiera%20información%20sobre%20sus%20lazos."
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          ☏ Consultar por WhatsApp
        </a>

      </div>

      <div className="contact-image">

        <img
          src={`${import.meta.env.BASE_URL}images/regalo.png`}
          alt="Caja de regalo decorada con un lazo"
          loading="lazy"
        />

      </div>

    </section>
  );
}

export default Contacto;