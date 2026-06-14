
import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (              
    <header className="blog-header-container">
      
      <div className="blog-header-hero">
        <h2>🧠✨ ¿Qué hay dentro de la cabeza de Bebela?</h2>
        <p>Mi mundo... ARTE.. 🌈 <strong>¡Bienvenidos!</strong></p>         
      </div>
      
      <nav className="blog-nav">  
        <Link to="/" className="blog-link">🏠 Inicio</Link>
        <Link to="/historias" className="blog-link">📚 Historias</Link>
        <Link to="/arte" className="blog-link">🎨 Arte</Link>
        <Link to="/recetas" className="blog-link">🧁 Recetas</Link>
        <Link to="/deportes" className="blog-link">🚴‍♂️ Deportes</Link>
        <Link to="/tumundo" className="blog-link">🚀 Tu Mundo</Link>
      </nav>
    </header>
  );
}

export default Header;
