import React from "react";

function Recetas() {
  return (
    <div className="blog-container">
      <h1 className="blog-title">🍨🎂🧁 Mini recetas... Mood Cocinita Activado ✌️</h1>
      <p className="blog-intro">
        ¡El que dice que cocinar es un rollo, no sabe lo divertido que és hacer comida buenísima y disfrutarla después!
        Cero complicaciones, 🥢🍮🍽 ¡Manos a la obra!
      </p>

      <hr className="blog-divider" />

      <div className="blog-grid-2col">

        <section className="blog-card bg-laranja blog-card-flex">
          <span className="blog-tag">Desayuno</span>
          <h2>1️⃣ Tortilla de Queso 🧀</h2>
          <img src="/images/tortilla.jpg" alt="Tortilla" className="blog-image" />
          <p className="blog-text">
            ¡Nivel dios! Bate 2 huevos con sal. Échalos en una sartén con mantequilla a fuego medio. Cuando empiece a cuajar,
            ponle todo el queso en el centro, dóblala y ¡listo para el plato rapidito!
          </p>
        </section>

        <section className="blog-card bg-azul blog-card-flex">
          <span className="blog-tag">🍟 Snack</span>
          <h2>2️⃣ Patatas Super Mega Buenas 😁🍠</h2>
          <img src="/images/patatas.jpg" alt="Patatas" className="blog-image" />
          <p className="blog-text">
            El snack crujiente perfecto y cero dramas. Pela tu patata, córtala en bastones con aceite de oliva,
            sal y ajo en polvo. Métela en tu freidora a 190°C unos 15-20 minutos. ¡A mover la cesta!
          </p>
        </section>

      </div>

      <section className="blog-card bg-verde blog-card-flex">
        <span className="blog-tag">🍰 Postre</span>
        <h2>3️⃣ Mousse de Limón 🍋</h2>
        <img src="/images/limon.jpg" alt="Mousse" className="blog-image" />
        <p className="blog-text">
          Para el postre, cero horno y todo el flow. Mezcla 1 bote de leche condensada con el zumo de 2 limones,
          hasta que espese mágicamente. Aparte, monta 200 ml de nata fría. Une todo con movimientos envolventes y
          enfría un par de horas.
        </p>
      </section>
    </div>
  );
}

export default Recetas;
