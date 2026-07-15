// Kings Hotel & Bar — minimal vanilla JS: nav toggle, FAQ is native <details>,
// gallery lightbox, contact form -> WhatsApp composer.

(function () {
  "use strict";

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Gallery lightbox
  var thumbs = Array.prototype.slice.call(
    document.querySelectorAll("[data-lightbox]")
  );
  if (thumbs.length) {
    var lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Photo viewer");
    lightbox.innerHTML =
      '<button class="lb-close" aria-label="Close photo">&#10005;</button>' +
      '<button class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lb-next" aria-label="Next photo">&#8250;</button>';
    document.body.appendChild(lightbox);

    var lbImg = lightbox.querySelector("img");
    var lbCap = lightbox.querySelector("figcaption");
    var current = 0;

    function show(i) {
      current = (i + thumbs.length) % thumbs.length;
      var t = thumbs[current].querySelector("img");
      lbImg.src = t.currentSrc || t.src;
      lbImg.alt = t.alt;
      lbCap.textContent = t.alt;
    }
    function open(i) {
      show(i);
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
      lightbox.querySelector(".lb-close").focus();
    }
    function close() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }

    thumbs.forEach(function (btn, i) {
      btn.addEventListener("click", function () { open(i); });
    });
    lightbox.querySelector(".lb-close").addEventListener("click", close);
    lightbox.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    lightbox.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  // Contact enquiry form -> WhatsApp (no backend)
  var form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#f-name").value.trim();
      var dates = form.querySelector("#f-dates").value.trim();
      var room = form.querySelector("#f-room").value;
      var msg = form.querySelector("#f-message").value.trim();

      var text = "Hello Kings Hotel, my name is " + (name || "...") + ".";
      if (room) text += " I'm interested in the " + room + ".";
      if (dates) text += " Dates: " + dates + ".";
      if (msg) text += " " + msg;

      window.open(
        "https://wa.me/2349011434406?text=" + encodeURIComponent(text),
        "_blank",
        "noopener"
      );
    });
  }
})();
