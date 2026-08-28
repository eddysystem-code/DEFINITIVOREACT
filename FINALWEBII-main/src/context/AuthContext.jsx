import { createContext, useContext, useState } from 'react';
const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({children}) {
  const [usuario, setUsuario] = useState(() => JSON.parse(localStorage.getItem('technova-user') || 'null'));
  const login = (correo) => { const nuevo = {nombre: correo.split('@')[0] || 'Cliente', correo}; setUsuario(nuevo); localStorage.setItem('technova-user', JSON.stringify(nuevo)); };
  const logout = () => { setUsuario(null); localStorage.removeItem('technova-user'); };
  return <AuthContext.Provider value={{usuario, login, logout}}>{children}</AuthContext.Provider>;
}
