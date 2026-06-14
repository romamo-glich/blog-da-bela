import React, { useState, useEffect } from "react";
import { notasPublico } from "../data/blog";

const URL_NOTAS = "https://6a146e656c7db8aac0548488.mockapi.io/Api/notas";

function Tumundo() {
  const [notas, setNotas] = useState([]);
  const [nombre, setNombre] = useState("");
  const [texto, setTexto] = useState("");

  // Carrega as notas da API ao abrir a página
  useEffect(() => {
    fetch(URL_NOTAS)
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao carregar");
        return res.json();
      })
      .then((data) => setNotas(data))
      .catch(() => setNotas(notasPublico)); // Se a API falhar, usa os dados locais
  }, []);

  // Envia uma nova nota para a API
  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !texto.trim()) {
      return alert("¡Por favor, completa ambos campos!");
    }

    const nuevaNota = { nombre, texto };

    fetch(URL_NOTAS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevaNota),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao enviar");
        return res.json();
      })
      .then((notaCreada) => {
        setNotas([notaCreada, ...notas]); // Adiciona a nova nota no topo da lista
        setNombre("");
        setTexto("");
      })
      .catch((error) => console.error("Error al crear la nota:", error));
  };

  // Elimina uma nota da API e do ecrã
  const eliminarNota = (id) => {
    fetch(`${URL_NOTAS}/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao eliminar");
        setNotas(notas.filter((nota) => nota.id !== id));
      })
      .catch((error) => console.error("Error al eliminar la nota:", error));
  };

  return (
    <div className="blog-container">
      <h1 className="blog-title">🚀 ¡Tu Mundo en mi Tablón!</h1>
      <p className="blog-intro text-center">Déjame un mensaje bonito para saber que estuviste aquí ✨</p>
      
      <hr className="blog-divider" />

      {/* Formulário de Envio */}
      <section className="blog-card bg-violeta">
        <form onSubmit={manejarEnvio} className="blog-form">
          <input 
            type="text" 
            placeholder="Tu nombre..." 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
            className="blog-input" 
          />
          <textarea 
            placeholder="Déjame una nota en mi tablón! ..." 
            value={texto} 
            onChange={(e) => setTexto(e.target.value)} 
            className="blog-textarea"
          ></textarea>
          <button type="submit" className="blog-btn-primary">
            Pegar Nota en el tablón 📌
          </button>
        </form>
      </section>

      {/* Listagem das Notas Criadas */}
      <section className="blog-card">
        <h4 className="blog-title">Notas en el Tablón ({notas.length}):</h4>
        
        <div className="blog-grid-notas">
          {notas.map((nota) => (
            <div key={nota.id} className="blog-nota-item">
              <div className="blog-nota-conteudo">
                <strong>{(nota.nombre || nota.name) || "Anónimo"}:</strong>{" "}
                {nota.texto || nota.text}
              </div>
              <button onClick={() => eliminarNota(nota.id)} className="blog-btn-delete">
                ✖ Borrar ✖
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className="blog-footer">
        ¡Gracias por visitar mi mundo 🎵🙌🌺
        <img src="/images/final.jpeg" alt="adios" />
      </footer>
    </div>
  );
}

export default Tumundo;
