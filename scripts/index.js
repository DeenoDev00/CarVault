
// Användarnamn från localStorage
const username = localStorage.getItem("username") || "Dina";
const favTitle = document.querySelector(".favorites h2");
favTitle.textContent = `${username} favoriter`;

// Favoritbilar från localStorage
const favoritesContainer = document.getElementById("favorites");
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if (favorites.length === 0) {
  favoritesContainer.innerHTML = "<p>Du har inga favoriter än ⭐</p>";
} else {
  favoritesContainer.innerHTML = "";
  favorites.forEach(car => {
    favoritesContainer.innerHTML += `
      <article class="car-card">
        <img src="${car.image}" alt="${car.name}">
        <h3>${car.name}</h3>
        <p>Årsmodell: ${car.year} · ${car.power}</p>
        <a class="btn" href="car.html?id=${car.id}">Mer info</a>
      </article>
    `;
  });
}
