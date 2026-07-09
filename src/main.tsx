import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import { MatchesProvider } from "./context/MatchesContext";
import { ThemeProvider } from "./context/ThemeContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/global.css";

// HashRouter (URL con #) para evitar errores 404 al recargar en GitHub Pages,
// donde no hay servidor que resuelva rutas del lado del servidor.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <HashRouter>
        <MatchesProvider>
          <App />
        </MatchesProvider>
      </HashRouter>
    </ThemeProvider>
  </React.StrictMode>
);
