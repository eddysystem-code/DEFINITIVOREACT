import { createContext, useContext, useEffect, useState } from 'react';

const CarritoContext = createContext();
export const useCarrito = () => useContext(CarritoContext);

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState(() => JSON.parse(localStorage.getItem('technova-carrito') || '[]'));
  useEffect(() => localStorage.setItem('technova-carrito', JSON.stringify(carrito)), [carrito]);

  const agregar = (producto) => setCarrito(actual => {
    const existe = actual.find(p => p.id === producto.id);
    return existe ? actual.map(p => p.id === producto.id ? {...p, cantidad: p.cantidad + 1} : p) : [...actual, {...producto, cantidad: 1}];
  });
  const quitar = (id) => setCarrito(actual => actual.filter(p => p.id !== id));
  const cambiarCantidad = (id, cantidad) => setCarrito(actual => cantidad < 1 ? actual.filter(p => p.id !== id) : actual.map(p => p.id === id ? {...p, cantidad} : p));
  const vaciar = () => setCarrito([]);
  const totalItems = carrito.reduce((s,p) => s + p.cantidad, 0);
  const total = carrito.reduce((s,p) => s + p.precio * p.cantidad, 0);
  return <CarritoContext.Provider value={{carrito, agregar, quitar, cambiarCantidad, vaciar, totalItems, total}}>{children}</CarritoContext.Provider>;
}
