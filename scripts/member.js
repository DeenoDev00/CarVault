// Hämta formulär och feedback-div
const form = document.getElementById("memberForm");
const feedback = document.getElementById("feedback");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();

  if (username.length < 3) {
    feedback.textContent = "Användarnamnet måste vara minst 3 tecken.";
    return;
  }

  if (!email.includes("@")) {
    feedback.textContent = "Ogiltig e-postadress.";
    return;
  }

  // Spara användarnamn i localStorage
  localStorage.setItem("username", username);

  // Meddelande till användaren
  feedback.textContent = `Välkommen ${username}! Ditt konto har skapats.`;

  // Rensa formuläret
  form.reset();

  // Omdirigera till startsidan efter 1.5 sekunder
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
});
