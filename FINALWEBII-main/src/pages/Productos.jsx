import { useMemo, useState } from "react";
import productos from "../data/productos.json";
import ProductoCard from "../components/ProductoCard";

export default function Productos() {
    const [busqueda, setBusqueda] = useState("");
    const [categoria, setCategoria] = useState("Todas");

    const categorias = [
        "Todas",
        ...new Set(productos.map((producto) => producto.categoria))
    ];

    const productosFiltrados = useMemo(() => {
        return productos.filter((producto) => {
            const coincideCategoria =
                categoria === "Todas" ||
                producto.categoria === categoria;

            const coincideBusqueda =
                producto.nombre
                    .toLowerCase()
                    .includes(busqueda.toLowerCase());

            return coincideCategoria && coincideBusqueda;
        });
    }, [busqueda, categoria]);

    return (
        <main className="section catalog">

            <div className="page-title">
                <span className="eyebrow">CATÁLOGO</span>

                <h1>
                    Encuentra tu próximo producto
                </h1>

                <p>
                    Explora nuestro catálogo y agrega tus productos al carrito.
                </p>
            </div>

            <div className="filters">

                <input
                    type="text"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="🔎 Buscar producto..."
                />

                {categorias.map((cat) => (
                    <button
                        key={cat}
                        className={categoria === cat ? "active" : ""}
                        onClick={() => setCategoria(cat)}
                    >
                        {cat}
                    </button>
                ))}

            </div>

            <div className="products-grid">

                {productosFiltrados.map((producto) => (
                    <ProductoCard
                        key={producto.id}
                        producto={producto}
                    />
                ))}

            </div>

            {productosFiltrados.length === 0 && (
                <div className="empty-state">
                    No encontramos productos con esa búsqueda.
                </div>
            )}

        </main>
    );
}