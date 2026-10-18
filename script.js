const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");
const themeColor = document.querySelector('meta[name="theme-color"]');
const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");
const navigation = document.getElementById("primary-navigation");
const backToTop = document.getElementById("backToTop");
const currentYear = document.getElementById("currentYear");

function setTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light", isLight);
  themeIcon.textContent = isLight ? "☾" : "☀";
  themeToggle.setAttribute(
    "aria-label",
    `Switch to ${isLight ? "dark" : "light"} theme`,
  );
  themeToggle.setAttribute(
    "title",
    `Switch to ${isLight ? "dark" : "light"} theme`,
  );
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeColor.setAttribute("content", isLight ? "#f5f6f2" : "#0b0c10");
}

function setMenuOpen(isOpen) {
  navbar.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu",
  );
}

setTheme(localStorage.getItem("theme") === "light" ? "light" : "dark");
currentYear.textContent = new Date().getFullYear();

function updateBackToTopVisibility() {
  backToTop.classList.toggle("is-visible", window.scrollY > 500);
}

updateBackToTopVisibility();

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("light") ? "dark" : "light";
  localStorage.setItem("theme", nextTheme);
  setTheme(nextTheme);
});

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("click", (event) => {
  if (!navbar.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuToggle.getAttribute("aria-expanded") === "true"
  ) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    setMenuOpen(false);
  }
});

window.addEventListener(
  "scroll",
  updateBackToTopVisibility,
  { passive: true },
);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visibleSection = entries
      .filter((entry) => entry.isIntersecting)
      .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

    if (!visibleSection) {
      return;
    }

    navigation.querySelectorAll('a[href^="#"]').forEach((link) => {
      if (link.getAttribute("href") === `#${visibleSection.target.id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  },
  {
    rootMargin: "-25% 0px -60% 0px",
    threshold: [0, 0.25, 0.5, 0.75, 1],
  },
);

document.querySelectorAll("main section[id]").forEach((section) => {
  sectionObserver.observe(section);
});
