import { useEffect, useMemo, useState } from "react";
import "./Servicios.css";

const SERVICIOS_INICIALES = [
  {
    id: 1,
    icono: "🚚",
    nombre: "Envíos a domicilio",
    descripcion: "Entregamos tus productos de forma segura, rápida y con seguimiento.",
    categoria: "Logística",
    precio: 0,
    duracion: "24 - 48 h",
    destacado: true,
  },
  {
    id: 2,
    icono: "🔧",
    nombre: "Soporte técnico",
    descripcion: "Instalación, configuración, diagnóstico y acompañamiento para tus equipos.",
    categoria: "Soporte",
    precio: 80000,
    duracion: "1 - 2 h",
    destacado: true,
  },
  {
    id: 3,
    icono: "🛡️",
    nombre: "Garantía extendida",
    descripcion: "Amplía la protección de tus productos y compra con mayor tranquilidad.",
    categoria: "Protección",
    precio: 120000,
    duracion: "12 meses",
    destacado: false,
  },
  {
    id: 4,
    icono: "💳",
    nombre: "Pago seguro",
    descripcion: "Opciones de pago sencillas y protegidas para que compres sin preocupaciones.",
    categoria: "Pagos",
    precio: 0,
    duracion: "Inmediato",
    destacado: false,
  },
];

const FORM_VACIO = {
  nombre: "",
  descripcion: "",
  categoria: "Soporte",
  precio: "",
  duracion: "",
  icono: "✨",
  destacado: false,
};

function formatoPrecio(precio) {
  if (!precio) return "Gratis";
  return `$${Number(precio).toLocaleString("es-CO")} COP`;
}

export default function Servicios() {
  const [servicios, setServicios] = useState(() => {
    try {
      const guardados = localStorage.getItem("technova_servicios");
      return guardados ? JSON.parse(guardados) : SERVICIOS_INICIALES;
    } catch {
      return SERVICIOS_INICIALES;
    }
  });

  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todos");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [form, setForm] = useState(FORM_VACIO);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    localStorage.setItem("technova_servicios", JSON.stringify(servicios));
  }, [servicios]);

  const categorias = useMemo(
    () => ["Todos", ...new Set(servicios.map((servicio) => servicio.categoria))],
    [servicios]
  );

  const serviciosFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return servicios.filter((servicio) => {
      const coincideCategoria =
        categoria === "Todos" || servicio.categoria === categoria;
      const coincideBusqueda =
        !texto ||
        servicio.nombre.toLowerCase().includes(texto) ||
        servicio.descripcion.toLowerCase().includes(texto);

      return coincideCategoria && coincideBusqueda;
    });
  }, [servicios, busqueda, categoria]);

  const abrirNuevo = () => {
    setEditandoId(null);
    setForm(FORM_VACIO);
    setModalAbierto(true);
  };

  const abrirEditar = (servicio) => {
    setEditandoId(servicio.id);
    setForm({
      nombre: servicio.nombre,
      descripcion: servicio.descripcion,
      categoria: servicio.categoria,
      precio: servicio.precio || "",
      duracion: servicio.duracion,
      icono: servicio.icono,
      destacado: Boolean(servicio.destacado),
    });
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setEditandoId(null);
    setForm(FORM_VACIO);
  };

  const cambiarCampo = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((actual) => ({
      ...actual,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const guardarServicio = (e) => {
    e.preventDefault();

    const nuevoServicio = {
      ...form,
      id: editandoId ?? Date.now(),
      precio: Number(form.precio) || 0,
    };

    if (editandoId) {
      setServicios((actuales) =>
        actuales.map((servicio) =>
          servicio.id === editandoId ? nuevoServicio : servicio
        )
      );
      mostrarMensaje("Servicio actualizado correctamente.");
    } else {
      setServicios((actuales) => [nuevoServicio, ...actuales]);
      mostrarMensaje("Nuevo servicio añadido correctamente.");
    }

    cerrarModal();
  };

  const eliminarServicio = (id) => {
    const servicio = servicios.find((item) => item.id === id);
    if (!servicio) return;

    if (window.confirm(`¿Eliminar "${servicio.nombre}"?`)) {
      setServicios((actuales) => actuales.filter((item) => item.id !== id));
      mostrarMensaje("Servicio eliminado.");
    }
  };

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    window.setTimeout(() => setMensaje(""), 2500);
  };

  const contratar = (servicio) => {
    mostrarMensaje(
      servicio.precio
        ? `Solicitud iniciada para ${servicio.nombre}.`
        : `${servicio.nombre} está disponible sin costo adicional.`
    );
  };

  return (
    <main className="section servicios-page">
      <section className="servicios-hero">
        <div>
          <span className="eyebrow">TECHNOVA SERVICES</span>
          <h1>Servicios que hacen tu tecnología más simple.</h1>
          <p>
            Gestiona soporte, logística, protección y soluciones digitales
            desde un solo lugar.
          </p>
          <div className="servicios-hero-stats">
            <div>
              <strong>{servicios.length}</strong>
              <span>Servicios activos</span>
            </div>
            <div>
              <strong>{servicios.filter((s) => s.destacado).length}</strong>
              <span>Destacados</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Atención online</span>
            </div>
          </div>
        </div>
        <div className="servicios-hero-icon">
          <span>⚡</span>
          <small>TECH<br />CARE</small>
        </div>
      </section>

      <div className="servicios-toolbar">
        <div>
          <span className="eyebrow">CATÁLOGO DE SERVICIOS</span>
          <h2>Soluciones para cada necesidad</h2>
        </div>
        <button className="servicio-add-btn" onClick={abrirNuevo}>
          <span>＋</span> Añadir servicio
        </button>
      </div>

      <div className="servicios-filtros">
        <div className="servicio-search">
          <span>⌕</span>
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar un servicio..."
          />
          {busqueda && (
            <button onClick={() => setBusqueda("")} aria-label="Limpiar búsqueda">
              ×
            </button>
          )}
        </div>

        <div className="servicio-categorias">
          {categorias.map((cat) => (
            <button
              key={cat}
              className={categoria === cat ? "activo" : ""}
              onClick={() => setCategoria(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="servicios-grid">
        {serviciosFiltrados.map((servicio) => (
          <article className="servicio-pro-card" key={servicio.id}>
            <div className="servicio-card-top">
              <div className="servicio-icono">{servicio.icono}</div>
              <div className="servicio-card-actions">
                {servicio.destacado && <span className="badge-destacado">TOP</span>}
                <button
                  className="icon-action edit"
                  onClick={() => abrirEditar(servicio)}
                  title="Editar servicio"
                  aria-label={`Editar ${servicio.nombre}`}
                >
                  ✎
                </button>
                <button
                  className="icon-action delete"
                  onClick={() => eliminarServicio(servicio.id)}
                  title="Eliminar servicio"
                  aria-label={`Eliminar ${servicio.nombre}`}
                >
                  🗑
                </button>
              </div>
            </div>

            <span className="servicio-categoria">{servicio.categoria}</span>
            <h3>{servicio.nombre}</h3>
            <p>{servicio.descripcion}</p>

            <div className="servicio-meta">
              <div>
                <span>PRECIO</span>
                <strong>{formatoPrecio(servicio.precio)}</strong>
              </div>
              <div>
                <span>DURACIÓN</span>
                <strong>{servicio.duracion || "A convenir"}</strong>
              </div>
            </div>

            <button
              className="servicio-contratar"
              onClick={() => contratar(servicio)}
            >
              Solicitar servicio <span>→</span>
            </button>
          </article>
        ))}
      </div>

      {!serviciosFiltrados.length && (
        <div className="servicios-empty">
          <span>🔎</span>
          <h3>No encontramos servicios</h3>
          <p>Prueba otra búsqueda o crea un nuevo servicio.</p>
          <button onClick={abrirNuevo}>Añadir servicio</button>
        </div>
      )}

      {modalAbierto && (
        <div className="modal-overlay" onMouseDown={cerrarModal}>
          <div
            className="servicio-modal"
            onMouseDown={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-header">
              <div>
                <span className="eyebrow">
                  {editandoId ? "ADMINISTRACIÓN" : "NUEVO SERVICIO"}
                </span>
                <h2>{editandoId ? "Editar servicio" : "Añadir servicio"}</h2>
              </div>
              <button className="modal-close" onClick={cerrarModal} aria-label="Cerrar">
                ×
              </button>
            </div>

            <form onSubmit={guardarServicio} className="servicio-form">
              <div className="form-row">
                <label>
                  Nombre del servicio
                  <input
                    name="nombre"
                    value={form.nombre}
                    onChange={cambiarCampo}
                    placeholder="Ej. Mantenimiento preventivo"
                    required
                  />
                </label>
                <label>
                  Categoría
                  <select name="categoria" value={form.categoria} onChange={cambiarCampo}>
                    <option>Soporte</option>
                    <option>Logística</option>
                    <option>Protección</option>
                    <option>Pagos</option>
                    <option>Consultoría</option>
                    <option>Otros</option>
                  </select>
                </label>
              </div>

              <label>
                Descripción
                <textarea
                  name="descripcion"
                  value={form.descripcion}
                  onChange={cambiarCampo}
                  placeholder="Explica brevemente qué incluye..."
                  rows="3"
                  required
                />
              </label>

              <div className="form-row">
                <label>
                  Precio (COP)
                  <input
                    type="number"
                    min="0"
                    name="precio"
                    value={form.precio}
                    onChange={cambiarCampo}
                    placeholder="0"
                  />
                </label>
                <label>
                  Duración
                  <input
                    name="duracion"
                    value={form.duracion}
                    onChange={cambiarCampo}
                    placeholder="Ej. 2 horas"
                    required
                  />
                </label>
              </div>

              <div className="form-row form-final">
                <label>
                  Ícono
                  <input
                    name="icono"
                    value={form.icono}
                    onChange={cambiarCampo}
                    maxLength="4"
                    placeholder="🔧"
                  />
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="destacado"
                    checked={form.destacado}
                    onChange={cambiarCampo}
                  />
                  <span>Marcar como destacado</span>
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancelar" onClick={cerrarModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn-guardar">
                  {editandoId ? "Guardar cambios" : "Crear servicio"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {mensaje && <div className="servicio-toast">✓ {mensaje}</div>}
    </main>
  );
}
