document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Feature 1: Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Feature 2: Saved theme preference (localStorage)
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("voltPixelTheme");

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    if (themeToggle) {
      themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
  }

  applyTheme(savedTheme === "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextDark = !document.body.classList.contains("dark-theme");
      localStorage.setItem("voltPixelTheme", nextDark ? "dark" : "light");
      applyTheme(nextDark);
    });
  }

  // Feature 3: Product category filter (index.html)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".menu-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      productCards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Feature 4: Form validation & confirmation (contact.html)
  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("fullName");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const messageError = document.getElementById("messageError");
      const statusEl = document.getElementById("formStatus");

      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      statusEl.textContent = "";

      let valid = true;

      if (!nameInput.value.trim()) {
        nameError.textContent = "Please enter your name.";
        valid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
      }

      if (!messageInput.value.trim()) {
        messageError.textContent = "Please specify the product or question.";
        valid = false;
      }

      if (valid) {
        statusEl.textContent = `Thanks, ${nameInput.value.trim()}! Your reservation inquiry has been logged.`;
        orderForm.reset();
      }
    });
  }
});