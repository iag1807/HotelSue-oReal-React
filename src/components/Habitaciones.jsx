import React from "react";

const habitaciones = [
  {
    nombre: "Sencilla",
    imagen: "../../public/img/sencilla.jpeg",
    detalles: ["Cama semidoble, baño privado, televisor", "Internet gratuito"],
    link: "../../habitaciones/sencilla.php",
  },
  {
    nombre: "Con bañera",
    imagen: "../../public/img/bañera.jpeg",
    detalles: [
      "Cama semidoble, baño privado, bañera, televisor",
      "Internet gratuito",
    ],
    link: "../../habitaciones/bañera.php",
  },
  {
    nombre: "Con jacuzzi",
    imagen: "../../public/img/jacuzzi.jpeg",
    detalles: [
      "Cama semidoble, baño privado, jacuzzi, televisor",
      "Internet gratuito",
    ],
    link: "../../habitaciones/jacuzzi.php",
  },
  {
    nombre: "Doble",
    imagen: "../../public/img/doble.jpeg",
    detalles: [
      "Dos camas semidobles, baño privado, televisor",
      "Internet gratuito",
    ],
    link: "habitaciones/doble.php",
  },
  {
    nombre: "Triple",
    imagen: "../../public/img/triple.jpeg",
    detalles: [
      "Una cama semidoble, un camarote, baño privado, televisor",
      "Internet gratuito",
    ],
    link: "../../habitaciones/triple.php",
  },
  {
    nombre: "Multiple",
    imagen: "../../public/img/multiple.jpeg",
    detalles: [
      "Dos camarotes, una cama de un metro, baño privado, televisor",
      "Internet gratuito",
    ],
    link: "../../habitaciones/multiple.php",
  },
];

export const Habitaciones = () => {
  return (
    <>
      <div id="habitaciones"></div>
      <section className="habitaciones-section">
        <div className="section-header">
          <p className="section-subtitle">Conoce</p>
          <h1 className="section-title">
            NUESTRAS <span>HABITACIONES</span>
          </h1>
        </div>

        <div className="habitaciones-grid">
          {habitaciones.map((hab, index) => (
            <div className="habitacion-card" key={index}>
              <img
                className="habitacion-imagen"
                src={hab.imagen}
                alt={hab.nombre}
              />
              <div className="habitacion-content">
                <h3 className="habitacion-nombre">{hab.nombre}</h3>
                {hab.detalles.map((detalle, i) => (
                  <p className="habitacion-detalles" key={i}>
                    {detalle}
                  </p>
                ))}
                <a href={hab.link} className="btn-reservar">
                  Ver detalles
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};