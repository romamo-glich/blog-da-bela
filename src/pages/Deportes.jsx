import React from "react";

function Deportes() {
  return (
    <div className="blog-container">
      {/* Cabeçalho da Página */}
      <h1 className="blog-title">¡Bienvenidos a mi zona de movimiento! 🛸</h1>
      <p className="blog-intro">
        Si pensaban que solo me gustaba cocinar, ¡se equivocaron! 🤪 Aquí les cuento cómo gasto toda mi energía (que es mucha, la verdad).
      </p>
      
      <hr className="blog-divider" />

      {/* Grelha de Desportos (Kárate e Bici lado a lado) */}
      <div className="blog-grid-2col">
        
        {/* Desporto 1: Kárate */}
        <section className="blog-card bg-azul blog-card-flex">
          <h2>🥋🥇 ¡El kárate!</h2>
          <img src="/images/karateB.jpeg" alt="Karate" className="blog-image" tabIndex="0" />
          <p className="blog-text">
            ¡Hi-ya! 💥 Sí, practico kárate, pero lo mío son las katas. No se trata solo de dar golpes por dar golpes, ¡es como una coreografía súper poderosa! Me encanta concentrarme, respirar hondo y hacer cada movimiento perfecto. Siento que soy una guerrera de película. ¡Es genial para descargar el estrés de los exámenes!
          </p>
        </section>

        {/* Desporto 2: Bici */}
        <section className="blog-card bg-laranja blog-card-flex">
          <h2>🚲 En mi bici</h2>
          <img src="/images/belaBick.jpeg" alt="Bici" className="blog-image" tabIndex="0" />
          <p className="blog-text">
            Cuando quiero desconectar del mundo, agarro mi bici y ¡adiós! Me encanta sentir el viento en la cara y pedalear súper rápido. A veces voy con mi familia, escuchando música para pensar en mis cosas... (ya saben, imaginación a mil por hora... pensar, pensar..., jeje). ¡Es la mejor forma de explorar y tener micro-aventuras!
          </p>
        </section>

      </div>

      {/* Desporto 3: Futebol (Ocupa a largura total abaixo) */}
      <section className="blog-card bg-verde">
        <h2>⚽ Jugar por diversión</h2>
        <p className="blog-text">
          A ver, no soy la próxima estrella del Mundial, pero ¡cómo me divierte jugar al fútbol! 🎯 Me encanta juntarme con mis compañeros en el cole a patear un balón, o en el parque con mi padre. También juego al voley a veces en la playa. No me importan mucho las reglas estrictas ni ganar, lo mejor es correr, reírme cuando fallo un gol clarísimo y pasarla bomba con mis amigos.
        </p>
      </section>
    </div>
  );
}

export default Deportes;
