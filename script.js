/**
 * BERK BAKIR HAIR DESIGN — Vanilla JS Etkileşim Katmanı
 * config.js içindeki SITE_CONFIG verilerini DOM'a basar,
 * akıllı WhatsApp randevu mesajı üretir ve mobil menüyü yönetir.
 */

(function () {
  "use strict";

  const ICONS = {
    scissors:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    razor:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17L16.5 4.5a2.12 2.12 0 0 1 3 3L7 20l-4 1 1-4z"/><line x1="14" y1="7" x2="17" y2="10"/><line x1="9" y1="12" x2="12" y2="15"/></svg>',
    combo:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L14.8 8.2L21.5 9L16.5 13.7L17.9 20.5L12 17.1L6.1 20.5L7.5 13.7L2.5 9L9.2 8.2L12 2Z"/></svg>',
    sparkle:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>',
    wave:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 7c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/></svg>',
    crown:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18l2-11 5 4 2-6 2 6 5-4 2 11H3z"/><line x1="3" y1="21" x2="21" y2="21"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'
  };

  function sanitizePhoneDigits(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function buildWhatsAppUrl(config, message) {
    const digits = sanitizePhoneDigits(config.contact.whatsappNumber);
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
  }

  function getTodayLocalIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function formatTurkishDate(isoDate) {
    const parts = String(isoDate || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) {
      return isoDate;
    }
    const localDate = new Date(parts[0], parts[1] - 1, parts[2]);
    try {
      return new Intl.DateTimeFormat("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        weekday: "long"
      }).format(localDate);
    } catch (_err) {
      return isoDate;
    }
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function setHref(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.setAttribute("href", value);
    }
  }

  function hydrateBrandAndContact(config) {
    const brand = config.brand || {};
    const contact = config.contact || {};

    const fullBrandName = brand.fullName || [brand.name, brand.subtitle].filter(Boolean).join(" ");
    setText("navBrandName", brand.name);
    setText("heroBrandName", brand.name);
    setText("heroSubtitle", brand.subtitle);
    setText("heroSlogan", brand.slogan);
    setText("heroSignature", brand.signature);
    setText("footerBrandName", fullBrandName.toUpperCase());
    setText("footerSlogan", brand.slogan);

    const year = new Date().getFullYear();
    setText("footerCopyright", "© " + year + " " + fullBrandName + ". Tüm hakları saklıdır.");

    // Telefon bağlantıları
    const telHref = "tel:" + (contact.phoneHref || sanitizePhoneDigits(contact.phoneDisplay));
    setHref("stickyCallBtn", telHref);
    setHref("contactPhoneLink", telHref);
    setText("contactPhoneDisplay", contact.phoneDisplay);

    // Doğrudan WhatsApp bağlantıları
    const defaultWaUrl = buildWhatsAppUrl(
      config,
      contact.whatsappDefaultMessage || "Merhaba, randevu almak istiyorum."
    );
    setHref("heroWhatsappBtn", defaultWaUrl);
    setHref("stickyWhatsappBtn", defaultWaUrl);
    setHref("contactWhatsappLink", defaultWaUrl);

    // Instagram & Adres & Harita
    setHref("contactInstagramLink", contact.instagramUrl);
    setText("contactInstagramHandle", contact.instagramHandle);
    setText("contactAddress", contact.address);
    setHref("directionsBtn", contact.googleMapsUrl);

    // Çalışma Saatleri
    const hoursList = document.getElementById("workingHoursList");
    if (hoursList && Array.isArray(config.workingHours)) {
      hoursList.textContent = "";
      config.workingHours.forEach(function (entry) {
        const li = document.createElement("li");
        li.className = "hours-item";

        const daysSpan = document.createElement("span");
        daysSpan.className = "hours-days";
        daysSpan.textContent = entry.days;

        const timeSpan = document.createElement("span");
        timeSpan.className = "hours-time" + (entry.isOpen === false ? " is-closed" : "");
        timeSpan.textContent = entry.hours;

        li.appendChild(daysSpan);
        li.appendChild(timeSpan);
        hoursList.appendChild(li);
      });
    }

    // Harita Alanı (iframe veya şık koyu yer tutucu)
    const mapContainer = document.getElementById("mapContainer");
    if (mapContainer) {
      mapContainer.textContent = "";
      const embedUrl = String(contact.mapEmbedUrl || "").trim();
      if (embedUrl) {
        const iframe = document.createElement("iframe");
        iframe.className = "map-iframe";
        iframe.src = embedUrl;
        iframe.loading = "lazy";
        iframe.referrerPolicy = "no-referrer-when-downgrade";
        iframe.title = fullBrandName + " Konum Haritası";
        iframe.setAttribute("allowfullscreen", "");
        mapContainer.appendChild(iframe);
      } else {
        const fallback = document.createElement("div");
        fallback.className = "map-fallback";

        const iconWrap = document.createElement("div");
        iconWrap.className = "map-fallback-icon";
        iconWrap.innerHTML = ICONS.pin;

        const title = document.createElement("p");
        title.className = "map-fallback-title";
        title.textContent = brand.name + " " + (brand.subtitle || "");

        const text = document.createElement("p");
        text.className = "map-fallback-text";
        text.textContent = contact.address || "";

        const link = document.createElement("a");
        link.className = "btn btn-gold";
        link.href = contact.googleMapsUrl || "#";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Haritada Aç";

        fallback.appendChild(iconWrap);
        fallback.appendChild(title);
        fallback.appendChild(text);
        fallback.appendChild(link);
        mapContainer.appendChild(fallback);
      }
    }
  }

  function renderServices(config) {
    const grid = document.getElementById("servicesGrid");
    const serviceSelect = document.getElementById("serviceSelect");
    const services = Array.isArray(config.services) ? config.services : [];

    if (grid) {
      grid.textContent = "";
    }

    services.forEach(function (service) {
      const cleanPrice = service.price !== undefined && service.price !== null ? String(service.price).trim() : "";

      // Randevu formundaki <select> alanına ekle
      if (serviceSelect) {
        const option = document.createElement("option");
        option.value = service.name;
        option.textContent = cleanPrice ? service.name + " (" + cleanPrice + ")" : service.name;
        serviceSelect.appendChild(option);
      }

      if (!grid) {
        return;
      }

      const card = document.createElement("article");
      card.className = "service-card reveal";

      const top = document.createElement("div");
      top.className = "service-card-top";

      const iconBox = document.createElement("div");
      iconBox.className = "service-icon-box";
      iconBox.innerHTML = ICONS[service.icon] || ICONS.scissors;
      top.appendChild(iconBox);

      // Fiyat alanı boş bırakılırsa otomatik gizlenir
      if (cleanPrice !== "") {
        const priceEl = document.createElement("span");
        priceEl.className = "service-price";
        priceEl.textContent = cleanPrice;
        top.appendChild(priceEl);
      }

      const title = document.createElement("h3");
      title.className = "service-title";
      title.textContent = service.name;

      const desc = document.createElement("p");
      desc.className = "service-desc";
      desc.textContent = service.description || "";

      const footer = document.createElement("div");
      footer.className = "service-footer";

      const duration = document.createElement("span");
      duration.className = "service-duration";
      duration.innerHTML = ICONS.clock;
      const durationText = document.createElement("span");
      durationText.textContent = service.duration || "Esnek süre";
      duration.appendChild(durationText);

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = "service-select-btn";
      selectBtn.textContent = "Randevu Seç →";
      selectBtn.addEventListener("click", function () {
        if (serviceSelect) {
          serviceSelect.value = service.name;
        }
        const bookingSection = document.getElementById("booking");
        if (bookingSection) {
          bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        const nameInput = document.getElementById("customerName");
        if (nameInput) {
          window.setTimeout(function () {
            nameInput.focus({ preventScroll: true });
          }, 420);
        }
      });

      footer.appendChild(duration);
      footer.appendChild(selectBtn);

      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(footer);
      grid.appendChild(card);
    });
  }

  function renderGallery(config) {
    const grid = document.getElementById("galleryGrid");
    if (!grid) {
      return;
    }

    const items = Array.isArray(config.gallery) ? config.gallery : [];
    grid.textContent = "";

    items.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "gallery-card reveal";

      const imgSrc = String(item.image || "").trim();
      if (imgSrc) {
        card.classList.add("has-image");
        const img = document.createElement("img");
        img.className = "gallery-image";
        img.src = imgSrc;
        img.alt = item.title || "Berk Bakır Hair Design Çalışma";
        img.loading = "lazy";
        card.appendChild(img);
      } else {
        ["tl", "tr", "bl", "br"].forEach(function (pos) {
          const corner = document.createElement("span");
          corner.className = "gallery-corner gallery-corner-" + pos;
          corner.setAttribute("aria-hidden", "true");
          card.appendChild(corner);
        });

        const center = document.createElement("div");
        center.className = "gallery-placeholder-center";
        center.setAttribute("aria-hidden", "true");
        center.innerHTML =
          '<svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M52 24 H76 C86 24 92 30 92 39.5 C92 48.5 86 54.5 76 54.5 H52 M52 54.5 H79 C90 54.5 96 60.5 96 70 C96 80 90 86 79 86 H52 V24" stroke="currentColor" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="round"/>' +
          '<path d="M24 14 H48 C58 14 64 20 64 29.5 C64 38.5 58 44.5 48 44.5 H24 M24 44.5 H51 C62 44.5 68 50.5 68 60 C68 70 62 76 51 76 H24 V14" stroke="currentColor" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="round"/>' +
          "</svg>";

        const badge = document.createElement("span");
        badge.className = "gallery-placeholder-badge";
        badge.textContent = "Yakında Görsel";
        center.appendChild(badge);
        card.appendChild(center);
      }

      const info = document.createElement("div");
      info.className = "gallery-info";

      const category = document.createElement("span");
      category.className = "gallery-category";
      category.textContent = item.category || "Hair Design";

      const title = document.createElement("h3");
      title.className = "gallery-title";
      title.textContent = item.title || "Stil Konsepti";

      info.appendChild(category);
      info.appendChild(title);
      card.appendChild(info);
      grid.appendChild(card);
    });
  }

  function setupBookingForm(config) {
    const form = document.getElementById("bookingForm");
    const nameInput = document.getElementById("customerName");
    const serviceSelect = document.getElementById("serviceSelect");
    const dateInput = document.getElementById("bookingDate");
    const timeSelect = document.getElementById("timeSlot");
    const feedback = document.getElementById("formFeedback");

    if (!form) {
      return;
    }

    // Saat aralıklarını config.js'ten doldur
    if (timeSelect && Array.isArray(config.timeSlots)) {
      config.timeSlots.forEach(function (slot) {
        const option = document.createElement("option");
        option.value = slot;
        option.textContent = slot;
        timeSelect.appendChild(option);
      });
    }

    // Tarihi bugünden başlat ve geçmiş tarihleri engelle
    if (dateInput) {
      const todayIso = getTodayLocalIso();
      dateInput.min = todayIso;
      dateInput.value = todayIso;
    }

    function showFeedback(message, type, fallbackUrl) {
      if (!feedback) {
        return;
      }
      feedback.textContent = "";
      feedback.className = "form-feedback " + (type === "error" ? "is-error" : "is-success");

      const p = document.createElement("p");
      p.textContent = message;
      feedback.appendChild(p);

      if (fallbackUrl) {
        const link = document.createElement("a");
        link.href = fallbackUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "WhatsApp açılmadıysa buraya dokunun →";
        feedback.appendChild(link);
      }

      feedback.hidden = false;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const customerName = nameInput ? nameInput.value.trim() : "";
      const service = serviceSelect ? serviceSelect.value.trim() : "";
      const bookingDate = dateInput ? dateInput.value.trim() : "";
      const timeSlot = timeSelect ? timeSelect.value.trim() : "";

      if (customerName.length < 2) {
        showFeedback("Lütfen adınızı ve soyadınızı giriniz.", "error");
        if (nameInput) nameInput.focus();
        return;
      }
      if (!service) {
        showFeedback("Lütfen almak istediğiniz hizmeti seçiniz.", "error");
        if (serviceSelect) serviceSelect.focus();
        return;
      }
      if (!bookingDate) {
        showFeedback("Lütfen randevu tarihini seçiniz.", "error");
        if (dateInput) dateInput.focus();
        return;
      }
      if (!timeSlot) {
        showFeedback("Lütfen uygun bir saat aralığı seçiniz.", "error");
        if (timeSelect) timeSelect.focus();
        return;
      }

      const formattedDate = formatTurkishDate(bookingDate);
      const message = [
        "Merhaba " + (config.brand.fullName || "Berk Bakır Erkek Kuaförü") + ",",
        "Randevu oluşturmak istiyorum.",
        "",
        "• Ad Soyad: " + customerName,
        "• Hizmet: " + service,
        "• Tarih: " + formattedDate,
        "• Saat Aralığı: " + timeSlot,
        "",
        "Uygunluk bilgisini rica ederim. Teşekkürler."
      ].join("\n");

      const whatsappUrl = buildWhatsAppUrl(config, message);
      showFeedback("Randevu mesajınız hazırlandı ve WhatsApp açılıyor.", "success", whatsappUrl);
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  function setupNavigation() {
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");

    function setMenuOpen(open) {
      if (!menuToggle || !mobileNav) {
        return;
      }
      menuToggle.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      mobileNav.hidden = !open;
    }

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", function () {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
      });

      mobileNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setMenuOpen(false);
        });
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          setMenuOpen(false);
        }
      });

      document.addEventListener("click", function (event) {
        if (
          header &&
          !header.contains(event.target) &&
          menuToggle.getAttribute("aria-expanded") === "true"
        ) {
          setMenuOpen(false);
        }
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth >= 768) {
          setMenuOpen(false);
        }
      });
    }

    if (header) {
      const onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  function setupScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) {
      return;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (typeof SITE_CONFIG === "undefined") {
      return;
    }
    hydrateBrandAndContact(SITE_CONFIG);
    renderServices(SITE_CONFIG);
    renderGallery(SITE_CONFIG);
    setupBookingForm(SITE_CONFIG);
    setupNavigation();
    setupScrollReveal();
  });
})();
