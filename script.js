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


      /* PAGE ROUTING */
  const home = document.getElementById("homeView");
  const tax = document.getElementById("taxView");
  const certificate = document.getElementById("certificateView");
  function route() {
    const hash = location.hash;
    if (home) home.hidden =
      hash === "#kar-bhara" || hash === "#dakhale";
  if (tax) tax.hidden = hash !== "#kar-bhara";
    if (certificate) certificate.hidden = hash !== "#dakhale";
    if (hash === "#kar-bhara" || hash === "#dakhale") {
      window.scrollTo(0, 0);
    }
  }
  window.addEventListener("hashchange", route);
  route();

/* TAX QR POPUP + WHATSAPP */
(function () {
  var WA_NUMBER = "919403666866"; // 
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

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" +
      String(d.getMonth() + 1).padStart(2, "0") + "-" +
      String(d.getDate()).padStart(2, "0");
  }
  function niceDate(s) {
    var p = s.split("-");
    return p[2] + "/" + p[1] + "/" + p[0];
  }
  function isValid() {
    return nameEl.value.trim().length >= 3 &&
           houseEl.value.trim().length >= 1 &&
           Number(amountEl.value) >= 1 &&
           dateEl.value !== "" && dateEl.value <= todayStr() &&
           /^[0-9]{12}$/.test(utrEl.value);
  }
  function check() { submitBtn.disabled = !isValid(); }
  function close() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".tax-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      qr.src = btn.dataset.qr;
      title.textContent = btn.dataset.title;
      form.reset();
      dateEl.max = todayStr();
      dateEl.value = todayStr();
      check();
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  utrEl.addEventListener("input", function () {
    utrEl.value = utrEl.value.replace(/\D/g, "");
  });
  form.addEventListener("input", check);
  form.addEventListener("change", check);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!isValid()) return;
    var msg =
      "नमस्कार, मी कर भरला आहे.\n\n" +
      "कर प्रकार: " + title.textContent + "\n" +
      "नाव: " + nameEl.value.trim() + "\n" +
      "घर/मिळकत क्र.: " + houseEl.value.trim() + "\n" +
      "रक्कम: ₹" + amountEl.value + "\n" +
      "कर भरणा दिनांक: " + niceDate(dateEl.value) + "\n" +
      "UPI Transaction ID: " + utrEl.value + "\n\n" +
      "पेमेंटचा स्क्रीनशॉट सोबत पाठवत आहे.";
    window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
  });

  document.getElementById("taxClose").addEventListener("click", close);
  modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();

// CERTIFICATE DOCUMENT POPUP
const certificateData = {
    "जन्म प्रमाणपत्र": [
        "पालकांचे आधार कार्ड",
        "रुग्णालयाचा जन्म अहवाल",
        "आई-वडिलांचा पत्ता पुरावा",
        "अर्जदाराचा अर्ज"
    ],
    "मृत्यू प्रमाणपत्र": [
        "मृत व्यक्तीचे आधार कार्ड (उपलब्ध असल्यास)",
        "रुग्णालयाचा मृत्यू अहवाल",
        "मृत्यूची नोंद / संबंधित पुरावा",
        "अर्जदाराचे आधार कार्ड",
        "अर्ज"
    ],
    "विवाह प्रमाणपत्र": [
        "पती-पत्नीचे आधार कार्ड",
        "वयाचा पुरावा",
        "पत्त्याचा पुरावा",
        "विवाहाचे फोटो",
        "विवाह झाल्याचा पुरावा",
        "साक्षीदारांचे ओळखपत्र"
    ],
    "अधिवास प्रमाणपत्र": [
        "आधार कार्ड",
        "रहिवासी पत्त्याचा पुरावा",
        "जन्मतारखेचा पुरावा",
        "शाळा सोडल्याचा दाखला (लागू असल्यास)",
        "अर्ज"
    ],
    "नॉन-क्रिमिलियर प्रमाणपत्र": [
        "आधार कार्ड",
        "जात प्रमाणपत्र",
        "उत्पन्नाचा पुरावा",
        "रहिवासी पुरावा",
        "रेशन कार्ड",
        "पालकांचे उत्पन्न प्रमाणपत्र"
    ],
    "उत्पन्नाचा दाखला": [
        "आधार कार्ड",
        "रेशन कार्ड",
        "रहिवासी पुरावा",
        "उत्पन्नाचा पुरावा",
        "शेती असल्यास 7/12 उतारा",
        "अर्ज"
    ],
    "7/12 उतारा व मिळकत प्रमाणपत्र": [
        "आधार कार्ड",
        "जमिनीचा 7/12 उतारा",
        "8-अ उतारा (लागू असल्यास)",
        "मिळकत संबंधित कागदपत्रे",
        "अर्ज"
    ],
    "ज्येष्ठ नागरिक प्रमाणपत्र": [
        "आधार कार्ड",
        "वयाचा पुरावा",
        "रेशन कार्ड",
        "रहिवासी पुरावा",
        "पासपोर्ट आकाराचा फोटो"
    ],
    "रेशन कार्ड": [
        "कुटुंबातील सदस्यांचे आधार कार्ड",
        "पत्त्याचा पुरावा",
        "कुटुंबाचा फोटो",
        "जुने रेशन कार्ड (असल्यास)",
        "अर्ज"
    ]
};
function openCertificate(name) {

    const modal = document.getElementById("certificateModal");
    const title = document.getElementById("certificateTitle");
    const list = document.getElementById("certificateDocuments");
    title.textContent = name;
    list.innerHTML = "";
    const documents = certificateData[name] || [];
    documents.forEach(function(doc) {
        const li = document.createElement("li");
        const bullet = document.createElement("span");
        bullet.className = "doc-bullet";
        bullet.textContent = "*";
        const text = document.createElement("span");
        text.textContent = doc;
        li.appendChild(bullet);
        li.appendChild(text);
        list.appendChild(li);
    });
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
}
function closeCertificate() {
    const modal = document.getElementById("certificateModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}
// Popup ke bahar click karne par close
document.getElementById("certificateModal")
.addEventListener("click", function(e) {
    if (e.target === this) {
        closeCertificate();
  }
});
    /* GALLERY VIEW MORE */
    (function () {
      var btn = document.getElementById("galleryMore");
      var grid = document.querySelector(".gallery-grid");
      btn.addEventListener("click", function () {
        var open = grid.classList.toggle("show-all");
        btn.textContent = open ? "कमी फोटो पहा ↑" : "अधिक फोटो पहा ↓";
      });
    })();

    /* GALLERY LIGHTBOX */
    (function () {
      var lb = document.getElementById("lightbox");
      var lbImg = document.getElementById("lbImg");
      var lbCount = document.getElementById("lbCount");
      var grid = document.querySelector(".gallery-grid");
      var list = [], cur = 0, startX = 0;

      function visibleImages() {
        return Array.prototype.filter.call(grid.querySelectorAll("img"), function (i) {
          return i.offsetParent !== null;
        });
      }
      function show(i) {
        cur = (i + list.length) % list.length;
        lbImg.src = list[cur].src;
        lbImg.alt = list[cur].alt;
        lbCount.textContent = (cur + 1) + " / " + list.length;
        lb.classList.add("open");
        lb.setAttribute("aria-hidden", "false");
      }
      function close() {
        lb.classList.remove("open");
        lb.setAttribute("aria-hidden", "true");
      }

      grid.addEventListener("click", function (e) {
        if (e.target.tagName !== "IMG") return;
        list = visibleImages();
        show(list.indexOf(e.target));
      });
      document.getElementById("lbClose").addEventListener("click", close);
      document.getElementById("lbPrev").addEventListener("click", function () { show(cur - 1); });
      document.getElementById("lbNext").addEventListener("click", function () { show(cur + 1); });
      lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
      lb.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; });
      lb.addEventListener("touchend", function (e) {
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) show(dx < 0 ? cur + 1 : cur - 1);
      });
      document.addEventListener("keydown", function (e) {
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") show(cur - 1);
        if (e.key === "ArrowRight") show(cur + 1);
      });
    })();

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
