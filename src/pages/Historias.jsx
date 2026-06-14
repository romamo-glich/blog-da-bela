import React from "react";

function Historias() {
  return (
    <div className="blog-container">

      <h1 className="blog-title">💥 Mis Historias y Aventuras ✨</h1>
      <p className="blog-intro text-center">¡Buenas! Bienvenidos a mi rincón de creatividad al 1000%.
        Por mi cabeza pasan historias increíbles e imprevistos épicos jajaja. Pónganse cómodos, que se
        viene una buena aventura.</p>

      <hr className="blog-divider" />

      <div className="blog-grid-2col">

        <section className="blog-card bg-azul blog-card-flex">
          <h2>El ingrediente secreto</h2>
          <span className="blog-tag">Clan de los Gatos 🐈‍</span>
          <img src="images/tigre.jpeg" alt="gato" className="blog-image" />
          <p className="blog-text">
            Manto de Tormenta era el curandero más respetado del clan. Un día, su aprendiza
            Zarpas de Fuego lo espió e vio que recolectaba menta, caléndula y... ¿una bolsa
            de patatas fritas de los humanos?
            El viejo gato masticó una patata crujiente y maulló: —Esto cura el aburrimiento.
            ¡Si no te callas, limpiarás el nido de los veteranos toda la luna!
            <br /><br />
            <strong>Moraleja:</strong> ¡Los curanderos también tienen sus pequeños placeres!
          </p>
        </section>


        <section className="blog-card bg-laranja blog-card-flex">
          <h2>El salto del miedo</h2>
          <span className="blog-tag">Mundo Lobo / Wildcraft 🐺</span>
          <img src="images/lobo.jpeg" alt="lobo" className="blog-image" />
          <p className="blog-text">
            Colmillo de Plata era el lobo alfa más imponente, pero tenía un secreto terrible:
            le daban pánico las alturas. Persiguiendo a un ciervo blanco, el animal saltó un enorme
            desfiladero. Cerró los ojos con fuerza y... ¡saltó! Estaba al otro lado sano y salvo. Lo que
            ellos no sabían es que Colmillo de Plata pasó todo el salto gritando como un cachorro que vio una araña.
            <br /><br />
            <strong>Moraleja:</strong> ¡El honor de la manada se mantuvo intacto por los pelos!
          </p>
        </section>

      </div>

      <section className="blog-card bg-verde blog-card-flex">
        <h2>El gato que intentó cazar un dragón</h2>
        <span className="blog-tag">Aventura Fantástica 🐉</span>
        <img src="images/tigre.jpeg" alt="tigre" className="blog-image" tabIndex="0" />
        <p className="blog-text">
          Garra de Ceniza era un guerrero orgulloso. Una noche llegó a la cima de la Montaña Helada
          y vio un gigantesco dragón de escarcha. Pensó: "Si cazo esto, seré el líder del clan mañana mismo".
          Saltó con las garras por delante hacia la cola del dragón. El dragón usó su cola como catapulta y lo
          mandó volando de regreso a su campamento. El gato aterrizó sobre un ratón y murmuró...
          <br /><br />
          <strong>Moraleja:</strong> Definitivamente... hoy prefiero comer ave.
        </p>
      </section>
    </div>
  );
}

export default Historias;
