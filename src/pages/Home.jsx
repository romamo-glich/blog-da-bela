import React from "react";


function Home() {
  return (
    <div className="blog-container">
      {/* Secção de Boas-Vindas */}
      <section className="blog-card bg-violeta text-center">

        <h1>🎀 ¡Bienvenidos a mi rincón especial! 🎀</h1>

        <img src="/images/porta.jpeg" className="imagen-portada" alt="portada" />

        <p className="blog-text">
          ¡Hola a todos mis amix! 🐺🐾 Encantada de tenerlos por aquí. Este es un espacio donde comparto mis pensamientos, mis pasiones y un poquito 
          de mi mundo.
          Aquí encontrarás desde mis aventuras artísticas hasta mis recetas favoritas y mis historias más locas. ¡Espero que profes de este blog tanto
           como yo disfruto creándolo! 🌈✨
          Pónganse cómodos, miren mis notas y recuerden dejar un saludo súper lindo abajo en el tablón! 🐟🦢
        </p>
      </section>

      <div className="video-container-wrapper">
        <video controls width="400">
          <source src="/video/home.mp4" type="video/mp4" />

        </video>
      </div>
      <footer className="blog-footer">
        ¡Gracias por visitar mi mundo 🎵🙌🌺
      </footer>
    </div>
  );
}

export default Home;
