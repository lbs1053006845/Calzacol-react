import React, { useState } from "react";
import "./home_style.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaTimes } from "react-icons/fa";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  });
  const [registros, setRegistros] = useState([]); // aquí guardamos todo lo enviado

  // Manejo de cambios en inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

// Enviar formulario
const handleSubmit = (e) => {
  e.preventDefault();

  // Validación
  if (!formData.nombre || !formData.email || !formData.mensaje) {
    toast.error("⚠️ Por favor completa todos los campos");
    return;
  }

  // Guardar en arreglo (mini-backend en React)
  setRegistros([...registros, formData]);

  // Mostrar en consola 
  console.log("Formulario enviado:", formData);

  // Notificación de éxito
  toast.success("✅ Mensaje enviado con éxito");

  // Limpiar campos
  setFormData({ nombre: "", email: "", telefono: "", mensaje: "" });

  // Cerrar modal
  setIsOpen(false);
};

  return (
    <div>
      <h1>Bienvenidos a CalzaCol</h1>

      {/* Nav */}
      <nav className="nav">
        <div className="nav_logo">
          <img src="/imagenes/logo_calzacol.png" alt="Logo Calzacol" />
        </div>

        <div>
          <a href="#" className="nav__link">
            <i className="fas fa-search"></i>
          </a>
        </div>

        <div className="nav_center">
          <a href="#" className="nav__link nav__link--active">
            Inicio
          </a>

          <div className="dropdown">
            <a href="#" className="nav__link">
              Categorías
            </a>
            <div className="dropdown-content">
              <a href="#">Caballero</a>
              <a href="#">Dama</a>
              <a href="#">Niño</a>
            </div>
          </div>

          <a href="#" className="nav__link">
            Promociones
          </a>

          {/* Link de Contáctanos que abre el modal */}
          <a
            href="#"
            className="nav__link"
            onClick={(e) => {
              e.preventDefault();
              setIsOpen(true);
            }}
          >
            Contáctanos
          </a>
        </div>

        <div className="nav_left">
          <a href="#" className="nav__link nav__link--active_login">
            <i className="fa-solid fa-user"></i>
          </a>
          <a href="#" className="nav__link nav__link--active_comprar">
            <i className="fa-solid fa-cart-shopping"></i>
          </a>
        </div>
      </nav>

      {/* Carrusel */}
      <section id="carrusel">
        <h2 id="carrusel_home">Nuestros productos</h2>

        <div className="carrusel-contenedor">
          <ul className="carrusel">
            <li className="carrusel_item">
              <img
                src="/imagenes/Casual.jpg"
                alt="Zapatos casuales"
                className="carrusel-img"
              />
              <p>
                Comodidad y estilo para todos los días. Zapatos casuales que se
                adaptan a tu ritmo de vida.
              </p>
            </li>
            <li className="carrusel_item">
              <img
                src="/imagenes/Clasico.jpg"
                alt="Zapatos clásicos"
                className="carrusel-img"
              />
              <p>
                Elegancia atemporal. Zapatos clásicos que combinan con todo y
                nunca pasan de moda.
              </p>
            </li>
            <li className="carrusel_item">
              <img
                src="/imagenes/Deportivo.jpg"
                alt="Zapatos deportivos"
                className="carrusel-img"
              />
              <p>
                Estilo y comodidad en cada paso. Descubre nuestros zapatos
                deportivos ideales para tu día a día o entrenamientos.
              </p>
            </li>
            <li className="carrusel_item">
              <img
                src="/imagenes/Urbano.jpg"
                alt="Zapatos urbanos"
                className="carrusel-img"
              />
              <p>
                Diseño urbano que marca la diferencia. Perfectos para destacar tu
                estilo en cualquier ocasión.
              </p>
            </li>
          </ul>
        </div>

        <a
          className="contacto_flotante"
          href="https://wa.me/573006040672"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contáctanos por WhatsApp"
        >
          <img src="/imagenes/logo_wp.webp" alt="contacto" />
        </a>
      </section>

      {/* Footer */}
      <footer>
        <p>
          ¿Necesitas información?{" "}
          <button onClick={() => setIsOpen(true)} className="link-button">
            Contáctanos
          </button>
        </p>
        <p className="derechos_autor">
          Todos los derechos reservados | 2025 | CalzaCol.
        </p>
      </footer>

      {/* Modal */}
      {isOpen && (
        <div className="modal">
          <form onSubmit={handleSubmit}>
            <h3>Contáctanos</h3>

            <label htmlFor="nombre_completo">Nombre completo:</label>
            <input
              type="text"
              id="nombre_completo"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Juan Meza"
              required
            />

            <label htmlFor="correo">Email:</label>
            <input
              type="email"
              name="email"
              id="correo"
              value={formData.email}
              onChange={handleChange}
              placeholder="juan_meza@ejemplo.com"
              required
            />

            <label htmlFor="telefono">Teléfono:</label>
            <input
              type="text"
              name="telefono"
              id="telefono"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="xxx-xxx-xxxx"
              maxLength="10"
              required
            />

            <label htmlFor="mensaje">Mensaje:</label>
            <textarea
              name="mensaje"
              id="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              placeholder="Escriba su mensaje..."
            ></textarea>

            <p>
              Para dudas e inquietudes completa este formulario y te responderemos
              en un plazo máximo de 24 horas hábiles!
            </p>

            <input type="submit" className="enviar" value="Enviar" />
            <button type="button" onClick={() => setIsOpen(false)} className="close-btn">
  <FaTimes />
</button>
          </form>
        </div>
      )}

      {/* Lista de registros guardados */}
      <section>
        <h3>Mensajes recibidos (simulación backend):</h3>
        <ul>
          {registros.map((r, index) => (
            <li key={index}>
              <strong>{r.nombre}</strong> - {r.email} - {r.telefono} <br />
              {r.mensaje}
            </li>
          ))}
        </ul>
      </section>
        <ToastContainer position="top-right" autoClose={3000}/>
    </div>
  );
}

export default App;

