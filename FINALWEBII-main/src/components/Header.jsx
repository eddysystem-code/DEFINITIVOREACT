import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCarrito } from '../context/CarritoContext';
export default function Header(){
 const {usuario,logout}=useAuth(); const {totalItems}=useCarrito(); const nav=useNavigate();
 return <header className="site-header"><div className="header-inner"><Link className="brand" to="/"><span className="brand-mark">TN</span><span>TechNova</span></Link>
 <nav className="main-nav">{[['/','Inicio'],['/productos','Catálogo'],['/categorias','Categorías'],['/servicios','Servicios']].map(([to,t])=><NavLink key={to} to={to} end={to==='/' }>{t}</NavLink>)}</nav>
 <div className="header-actions"><Link className="cart-link" to="/carrito">🛒 <span>Carrito</span>{totalItems>0&&<b>{totalItems}</b>}</Link>{usuario?<button className="user-pill" onClick={logout}>👤 {usuario.nombre} · Salir</button>:<button className="login-btn" onClick={()=>nav('/login')}>Iniciar sesión</button>}</div></div></header>
}
