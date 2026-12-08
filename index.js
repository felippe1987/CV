<<<<<<< HEAD
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const backToTop = document.getElementById("backToTop");
const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    primaryNav.classList.toggle("open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    }
  });
}

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
=======
document.getElementById("menuIcon").addEventListener("click", function () {
  const menuList = document.querySelector(".menu-list");
  menuList.classList.toggle("active");
});

function smoothScroll(target) {
  const element = document.querySelector(target);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

document.querySelectorAll(".menu-list a").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = this.getAttribute("href");
    smoothScroll(target);
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const projectItems = document.querySelectorAll(".project-item");

  projectItems.forEach((item) => {
    const projectCard = item.querySelector(".project-card");

    item.addEventListener("click", function () {
      projectCard.classList.toggle("active");
    });

    document.addEventListener("click", function (e) {
      if (!item.contains(e.target)) {
        projectCard.classList.remove("active");
      }
    });
  });
});

//Função para voltar ao topo
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}
document.getElementById("backToTop").addEventListener("click", scrollToTop);
// Função para exibir o modal de contato
function showContactModal() {
  const modal = document.getElementById("contactModal");
  modal.style.display = "block";
>>>>>>> cv-public/main
}
