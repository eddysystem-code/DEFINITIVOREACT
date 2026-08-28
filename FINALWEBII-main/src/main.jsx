import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { CarritoProvider } from './context/CarritoContext.jsx';
import { FavoritosProvider } from './context/FavoritosContext.jsx';
createRoot(document.getElementById('root')).render(<StrictMode><AuthProvider><CarritoProvider><FavoritosProvider><BrowserRouter><App/></BrowserRouter></FavoritosProvider></CarritoProvider></AuthProvider></StrictMode>);
