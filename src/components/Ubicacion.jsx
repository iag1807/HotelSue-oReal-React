import React from "react";

export const Ubicacion = () => {
  return (
    <>
      <div id="ubicacion"></div>
      <section className="ubicacion-section">
        <div className="section-header">
          <p className="section-subtitle-2">Conoce</p>
          <h1 className="section-title-2">
            NUESTRA <span>UBICACIÓN</span>
          </h1>
        </div>

        <div className="content-wrapper">
          <div className="info-section">
            <div className="info-item">
              <div className="info-label">Dirección</div>
              <div className="info-value">
                Autopista Medellín-Bogotá #45-132
                <br />
                La Ciudadela, Marinilla
                <br />
                Antioquia, Colombia
              </div>
            </div>

            <div className="info-item">
              <div className="info-label">Ubicación</div>
              <div className="info-value">
                Km 39, Autopista Medellín-Bogotá
                <br />
                (A 0.8 km del centro de Marinilla)
              </div>
            </div>

            <div className="info-item">
              <div className="info-label">Teléfono</div>
              <div className="info-value">
                <a href="tel:+573226483067">+57 3226483067</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-label">Capacidad</div>
              <div className="info-value">
                52 habitaciones
                <br />
                Capacidad hasta 180 personas
              </div>
            </div>

            <div className="contact-icons">
              <a href="tel:+573226483067" className="icon-btn" title="Llamar">
                <img src="../../public/img/icono-telefono.png" alt="Llamar" />
              </a>
              <a
                href="https://wa.me/573226483067"
                className="icon-btn"
                title="WhatsApp"
                target="_blank"
                rel="noreferrer"
              >
                <img src="../../public/img/icono-mensaje.png" alt="WhatsApp" />
              </a>
              <a
                href="https://www.google.com/maps/dir//6.174262875693272,-75.34788140181657"
                className="icon-btn"
                title="Cómo llegar"
                target="_blank"
                rel="noreferrer"
              >
                <img src="../../public/img/icono-ubicacion.png" alt="Ubicación" />
              </a>
            </div>
          </div>

          <div className="map-container">
            <iframe
              src="https://www.google.com/maps?q=6.174262875693272,-75.34788140181657&hl=es&z=15&output=embed"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa Hotel Sueño Real"
            />
          </div>
        </div>
      </section>
    </>
  );
};