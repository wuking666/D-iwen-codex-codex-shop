const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const reserveForm = document.querySelector(".reserve-form");

const syncHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  header.classList.toggle("is-open", isOpen);
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("is-open");
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

reserveForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = reserveForm.querySelector("button");
  button.textContent = "已收到预订";
  button.disabled = true;

  window.setTimeout(() => {
    button.textContent = "提交预订";
    button.disabled = false;
    reserveForm.reset();
  }, 2200);
});
