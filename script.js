const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "मेन्यू बंद करा" : "मेन्यू उघडा");
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

/* HERO IMAGE AUTO SLIDER */
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".hero-visual");
  if (!slider) return;

  const slides = slider.querySelectorAll(".slide");
  const dotsContainer = slider.querySelector(".slider-dots");
  if (!slides.length || !dotsContainer) return;

  let currentSlide = 0;
  let slideInterval;

  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      showSlide(index);
      startSlider();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll("button");

  function showSlide(index) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");
    currentSlide = index;
    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % slides.length);
  }

  function startSlider() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 4000);
  }

  slider.addEventListener("mouseenter", () => clearInterval(slideInterval));
  slider.addEventListener("mouseleave", startSlider);

  startSlider();
});

/* LANGUAGE (Google Translate) */
function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    { pageLanguage: "mr", includedLanguages: "mr,en,hi", autoDisplay: false },
    "google_translate_element"
  );
}

function setLang(lang) {
  const host = location.hostname;
  const past = "expires=Thu, 01 Jan 1970 00:00:00 GMT;";
  if (lang === "mr") {
    document.cookie = "googtrans=;path=/;" + past;
    document.cookie = "googtrans=;path=/;domain=" + host + ";" + past;
  } else {
    document.cookie = "googtrans=/mr/" + lang + ";path=/";
    document.cookie = "googtrans=/mr/" + lang + ";path=/;domain=" + host;
  }
  location.reload();
}

(function () {
  const sel = document.getElementById("langSelect");
  const m = document.cookie.match(/googtrans=\/mr\/(\w+)/);
  if (m) sel.value = m[1];
  sel.addEventListener("change", (e) => setLang(e.target.value));
})();
/* GALLERY VIEW MORE */
(function () {
  const btn = document.getElementById("galleryMore");
  const grid = document.querySelector(".gallery-grid");
  if (!btn || !grid) return;
  btn.addEventListener("click", () => {
    const open = grid.classList.toggle("show-all");
    btn.textContent = open ? "कमी फोटो पहा ↑" : "अधिक फोटो पहा ↓";
  });
})();
/* SINGLE PAGE VIEW SWITCH */
(function () {
  const home = document.getElementById("homeView");
  const tax = document.getElementById("taxView");
  if (!home || !tax) return;

  function route() {
    const hash = location.hash;
    const isTax = hash === "#Paytax";
    tax.hidden = !isTax;
    home.hidden = isTax;
    if (isTax) {
      window.scrollTo(0, 0);
    } else if (hash) {
      try {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView();
      } catch (e) {}
    } else {
      window.scrollTo(0, 0);
    }
  }

  window.addEventListener("hashchange", route);
  route();
})();
