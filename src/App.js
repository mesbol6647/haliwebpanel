import React from "react";
import { BrowserRouter } from "react-router-dom";
import  AppRouter  from "./router/AppRouter";

// Örnek auth context (basit stub). Kendi sisteminle değiştirebilirsin.
const AuthContext = React.createContext({ isAuthenticated: true });
export const useAuth = () => React.useContext(AuthContext);

export default function App() {
  // Buradan gerçek auth durumunu bağlayabilirsin (Firebase vs.)
  const authValue = { isAuthenticated: true }; // giriş yapıldı varsayımı
  return (
    <AuthContext.Provider value={authValue}>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AuthContext.Provider>
  );
}
