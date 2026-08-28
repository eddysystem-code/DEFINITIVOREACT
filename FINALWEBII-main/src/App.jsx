import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Header from './components/Header';
import Inicio from './pages/Inicio';
import Productos from './pages/Productos';
import Servicios from './pages/Servicios';
import Categorias from './pages/Categorias';
import Carrito from './pages/Carrito';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

function Protegida({children}) { return useAuth().usuario ? children : <Navigate to="/login" replace />; }
function App() {
 return <div className="app-shell"><Header/><Routes>
   <Route path="/" element={<Inicio/>}/><Route path="/productos" element={<Productos/>}/>
   <Route path="/categorias" element={<Categorias/>}/><Route path="/servicios" element={<Servicios/>}/>
   <Route path="/carrito" element={<Carrito/>}/><Route path="/login" element={<Login/>}/>
   <Route path="/checkout" element={<Protegida><Carrito checkout/></Protegida>}/>
   <Route path="*" element={<NotFound/>}/>
 </Routes></div>;
}
export default App;
