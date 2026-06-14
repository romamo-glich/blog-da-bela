import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Historias from "./pages/Historias";
import Arte from "./pages/Arte";
import Recetas from "./pages/Recetas";
import Deportes from "./pages/Deportes";
import Tumundo from "./pages/Tumundo";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="main-content">
        <Routes>
          {/* Rota Inicial (Home) */}
          <Route path="/" element={<Home />} />
          {/* Outras Rotas do Blog */}
          <Route path="/historias" element={<Historias />} />
          <Route path="/arte" element={<Arte />} />
          <Route path="/recetas" element={<Recetas />} />
          <Route path="/deportes" element={<Deportes />} />
          {/* Rota para o formulário no final */}
          <Route path="/tumundo" element={<Tumundo />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
