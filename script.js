   /* MOBILE MENU */
    var menuButton = document.querySelector(".menu-toggle");
    var nav = document.querySelector(".main-nav");
    menuButton.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "मेन्यू बंद करा" : "मेन्यू उघडा");
    });
    document.querySelectorAll(".main-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });

    /* HERO IMAGE AUTO SLIDER */
    (function () {
      var slider = document.querySelector(".hero-visual");
      if (!slider) return;
      var slides = slider.querySelectorAll(".slide");
      var dotsContainer = slider.querySelector(".slider-dots");
      if (!slides.length || !dotsContainer) return;
      var currentSlide = 0;
      var slideInterval;

      slides.forEach(function (slide, index) {
        var dot = document.createElement("button");
        dot.setAttribute("aria-label", "Go to slide " + (index + 1));
        if (index === 0) dot.classList.add("active");
        dot.addEventListener("click", function () { showSlide(index); startSlider(); });
        dotsContainer.appendChild(dot);
      });
      var dots = dotsContainer.querySelectorAll("button");

      function showSlide(index) {
        slides[currentSlide].classList.remove("active");
        dots[currentSlide].classList.remove("active");
        currentSlide = index;
        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
      }
      function startSlider() {
        clearInterval(slideInterval);
        slideInterval = setInterval(function () {
          showSlide((currentSlide + 1) % slides.length);
        }, 4000);
      }
      slider.addEventListener("mouseenter", function () { clearInterval(slideInterval); });
      slider.addEventListener("mouseleave", startSlider);
      startSlider();
    })();

    /* HOME <-> TAX VIEW */
    (function () {
      var home = document.getElementById("homeView");
      var tax = document.getElementById("taxView");
      function route() {
        var isTax = location.hash === "#kar-bhara";
        tax.hidden = !isTax;
        home.hidden = isTax;
        if (isTax) {
          window.scrollTo(0, 0);
        } else if (location.hash) {
          try {
            var el = document.querySelector(location.hash);
            if (el) el.scrollIntoView();
          } catch (e) {}
        }
      }
      window.addEventListener("hashchange", route);
      route();
    })();

/* TAX QR POPUP + WHATSAPP */

(function () {

  var WA_NUMBER = "918806095533"; // 

  var modal = document.getElementById("taxModal");
  var qr = document.getElementById("taxQr");
  var title = document.getElementById("taxTitle");
  var form = document.getElementById("taxForm");

  var nameEl = document.getElementById("payName");
  var houseEl = document.getElementById("payHouse");
  var amountEl = document.getElementById("payAmount");
  var dateEl = document.getElementById("payDate");
  var utrEl = document.getElementById("payUtr");

  var submitBtn = form.querySelector("button[type=submit]");

  // सर्व माहिती तपासणे
  function isValid() {
    return nameEl.value.trim().length >= 3 &&
           houseEl.value.trim().length >= 1 &&
           Number(amountEl.value) >= 1 &&
           dateEl.value !== "" &&
           /^[0-9]{12}$/.test(utrEl.value);
  }

  function check() {
    submitBtn.disabled = !isValid();
  }

  // Popup बंद करणे
  function close() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  // Tax Button क्लिक
  document.querySelectorAll(".tax-btn").forEach(function (btn) {

    btn.addEventListener("click", function () {

      qr.src = btn.dataset.qr;
      title.textContent = btn.dataset.title;

      form.reset();
      check();

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");

    });

  });

  // UTR मध्ये फक्त अंक
  utrEl.addEventListener("input", function () {
    utrEl.value = utrEl.value.replace(/\D/g, "");
  });

  // माहिती बदलल्यावर तपासणी
  form.addEventListener("input", check);
  form.addEventListener("change", check);

  // WhatsApp वर पावती पाठवणे
  form.addEventListener("submit", function (e) {

    e.preventDefault();

    if (!isValid()) return;

    var msg =
      "नमस्कार, मी कर भरला आहे.\n\n" +

      "कर प्रकार: " + title.textContent + "\n" +

      "नाव: " + nameEl.value.trim() + "\n" +

      "घर/मिळकत क्र.: " + houseEl.value.trim() + "\n" +

      "रक्कम: ₹" + amountEl.value + "\n" +

      "कर भरल्याची तारीख: " + dateEl.value + "\n" +

      "UPI Transaction ID: " + utrEl.value + "\n\n" +

      "पेमेंटचा स्क्रीनशॉट सोबत पाठवत आहे.";

    window.open(
      "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg),
      "_blank"
    );

  });

  // Close Button
  document.getElementById("taxClose").addEventListener("click", close);

  // बाहेर क्लिक केल्यास बंद
  modal.addEventListener("click", function (e) {
    if (e.target === modal) close();
  });

  // Escape Key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });

})();
var dateHint = document.getElementById("dateHint");

dateEl.addEventListener("change", function () {
  dateHint.style.display = dateEl.value ? "none" : "block";
});
    /* LANGUAGE (Google Translate) */
    function googleTranslateElementInit() {
      new google.translate.TranslateElement(
        { pageLanguage: "mr", includedLanguages: "mr,en,hi", autoDisplay: false },
        "google_translate_element"
      );
    }
    function setLang(lang) {
      var host = location.hostname;
      var past = "expires=Thu, 01 Jan 1970 00:00:00 GMT;";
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
      var sel = document.getElementById("langSelect");
      var m = document.cookie.match(/googtrans=\/mr\/(\w+)/);
      if (m) sel.value = m[1];
      sel.addEventListener("change", function (e) { setLang(e.target.value); });
    })();
