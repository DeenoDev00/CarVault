// Hämta ID från URL
const params = new URLSearchParams(window.location.search);
const carId = params.get("id");

if (!carId) {
  document.getElementById("car-detail").innerHTML = "<p>Ingen bil vald.</p>";
} else {
  fetch("data/cars.json")
    .then(res => res.json())
    .then(cars => {
      const car = cars.find(c => c.id === carId);

      if (!car) {
        document.getElementById("car-detail").innerHTML = "<p>Bil hittades inte.</p>";
        return;
      }

      // HTML för bilens detaljer
      document.getElementById("car-detail").innerHTML = `
        <section class="car-detail-card">
          <img src="${car.image}" alt="${car.name}">
          <h1>${car.name}</h1>
          <p class="short-desc">${car.description}</p>
          <div class="specs">
            <dl>
              <dt>Årsmodell</dt><dd>${car.year}</dd>
              <dt>Motor</dt><dd>${car.engine}</dd>
              <dt>Effekt</dt><dd>${car.power}</dd>
              <dt>Drivning</dt><dd>${car.drivetrain}</dd>
            </dl>
          </div>
          <div class="detail-actions">
            <button id="favBtn" class="btn">Lägg till favorit</button>
            <a class="btn" href="index.html">Tillbaka</a>
          </div>
        </section>
      `;

      // Lägge till favoriter
      const favBtn = document.getElementById("favBtn");
      favBtn.addEventListener("click", () => {
        let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

        // Feltkontroll för dubbletter
        if (!favorites.find(f => f.id === car.id)) {
          favorites.push(car);
          localStorage.setItem("favorites", JSON.stringify(favorites));
          alert(`${car.name} har lagts till i dina favoriter!`);
        } else {
          alert(`${car.name} finns redan i dina favoriter.`);
        }
      });
    })
    .catch(err => {
      console.error("Fel vid hämtning av JSON:", err);
      document.getElementById("car-detail").innerHTML =
        "<p>Kunde inte läsa in bilens information.</p>";
    });
}
