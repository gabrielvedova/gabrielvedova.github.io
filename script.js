// ==============================
// ALTERNÂNCIA DE TEMA
// ==============================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const body = document.body;

// Recupera o tema salvo
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  body.classList.add("dark-theme");
  themeIcon.className = "fa-regular fa-sun";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-theme");

  const isDark = body.classList.contains("dark-theme");

  themeIcon.className = isDark ? "fa-regular fa-sun" : "fa-regular fa-moon";

  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// ==============================
// MENU MOBILE
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const menuIcon = menuToggle.querySelector("i");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
  navMenu.classList.remove("active");
  menuIcon.className = "fa-solid fa-bars";
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");

  menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";

  menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// ==============================
// ANIMAÇÕES DE ENTRADA
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  },
);

revealElements.forEach((element) => {
  observer.observe(element);
});

// ==============================
// LINK ATIVO NA NAVEGAÇÃO
// ==============================

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`,
          );
        });
      }
    });
  },
  {
    rootMargin: "-30% 0px -60% 0px",
  },
);

sections.forEach((section) => {
  sectionObserver.observe(section);
});

// ==============================
// ANO AUTOMÁTICO NO FOOTER
// ==============================

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();
