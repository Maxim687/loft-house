const navBtn = document.querySelector(".nav-icon-btn");
const navIcon = document.querySelector(".nav-icon");
const nav = document.querySelector(".header__top-row");

navBtn.addEventListener("click", () => {
  navIcon.classList.toggle("nav-icon--active");
  nav.classList.toggle("header__top-row--mobile");
  document.body.classList.toggle("no-scroll");
});

//Phone Mask

mask("[data-tel-input]");

const phoneInputs = document.querySelectorAll("[data-tel-input]");

phoneInputs.forEach((input) => {
  input.addEventListener("input", () => {
    if (input.value == "+") input.value = "";
  });
  input.addEventListener("blur", () => {
    if (input.value == "+") input.value = "";
  });
});

const sr = ScrollReveal({
  origin: "bottom",
  distance: "100px",
  duration: 1500,
  delay: 200,
  reset: false,
  viewFactor: 0.3,
});

sr.reveal(".header__logo", { delay: 150, origin: "left" });
sr.reveal(".header__nav", { delay: 150, origin: "right" });
sr.reveal(".header__title", { delay: 300, origin: "top" });
sr.reveal(".header__footer", { delay: 600, origin: "bottom" });
if (window.innerWidth > 991) {
  sr.reveal(".benefits__item", {
    delay: 200,
    interval: 200,
    origin: "left",
  });
} else {
  sr.reveal(".benefits__row", {
    delay: 200,
    origin: "left",
  });
}

sr.reveal(".apartments__title", { delay: 200, origin: "top" });
sr.reveal(".card-left-animation", {
  delay: 200,
  interval: 200,
  origin: "left",
});
sr.reveal(".card-right-animation", {
  delay: 200,
  interval: 200,
  origin: "right",
});
sr.reveal(".cta__title", { delay: 200, origin: "left" });
sr.reveal(".cta__wrapper", { delay: 400, origin: "left" });
sr.reveal(".video", { delay: 300, origin: "top" });
sr.reveal(".section-map__title", { delay: 200, origin: "left" });
sr.reveal(".section-map__map", { delay: 400, origin: "left" });
sr.reveal(".feedback__title", { delay: 200, origin: "top" });
sr.reveal(".feedback__form", { delay: 400, origin: "bottom" });
sr.reveal(".footer__item", {
  delay: 200,
  interval: 200,
  origin: "left",
});

const refreshReveal = () => window.dispatchEvent(new Event("resize"));
window.addEventListener("load", refreshReveal);
if ("ResizeObserver" in window) {
  let lastHeight = document.body.offsetHeight;
  new ResizeObserver(() => {
    const h = document.body.offsetHeight;
    if (Math.abs(h - lastHeight) > 1) {
      lastHeight = h;
      refreshReveal();
    }
  }).observe(document.body);
}
