// Blissful Bakes Website JavaScript
// Handles form submissions, interactions, and recipe navigation

document.addEventListener("DOMContentLoaded", () => {
  // ====== 1. Handle Recipe Form Submission ======
  const form = document.getElementById("recipeForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault(); // Stop page reload

      // Get form values
      const name = form.querySelector('input[type="text"]').value.trim();
      const email = form.querySelector('input[type="email"]').value.trim();
      const recipe = form.querySelector("textarea").value.trim();

      // If any field is empty
      if (!name || !email || !recipe) {
        alert("⚠️ Please fill in all fields before submitting.");
        return;
      }

      // Show thank-you popup
      alert(`Thank you, ${name}! 🎉\nYour recipe has been submitted.`);

      // Display the submitted recipe below the form
      const recipeDisplay = document.createElement("div");
      recipeDisplay.classList.add("submitted-recipe");
      recipeDisplay.innerHTML = `
        <h3>${name}'s Recipe ✨</h3>
        <p><b>Email:</b> ${email}</p>
        <p>${recipe}</p>
        <hr>
      `;
      document.getElementById("upload").appendChild(recipeDisplay);

      // Reset form
      form.reset();
    });
  }

  // ====== 2. Make Recipe Cards Clickable ======
  const recipeCards = document.querySelectorAll(".recipe-card");

  recipeCards.forEach(card => {
    card.addEventListener("click", function (e) {
      e.preventDefault();
      const link = this.getAttribute("href");

      // Navigate to recipe page
      if (link) {
        window.location.href = link;
      }
    });
  });

  // ====== 3. Smooth Scrolling for Navbar ======
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      if (this.hash) {
        e.preventDefault();
        const target = document.querySelector(this.hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
});
