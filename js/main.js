/**
 * EL NAUFRAGIO - MAIN JAVASCRIPT
 * Lógica centralizada de Interfaz y Funcionalidad
 */

// ==========================================
// 1. SISTEMA DE NOTIFICACIONES (TOAST)
// ==========================================
function showToast(message, isError = false) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${isError ? "toast-error" : ""}`;
  toast.innerHTML = message;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("show"));

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// ==========================================
// 2. LÓGICA DE PESTAÑAS (TABS DEL MENÚ)
// ==========================================
// Integrado aquí para evitar la duplicidad con tabs-menu.js
function switchTab(id, btn) {
  document
    .querySelectorAll(".menu-panel")
    .forEach((p) => p.classList.remove("active"));
  document.querySelectorAll(".tab").forEach((t) => {
    t.classList.remove("active");
    t.setAttribute("aria-selected", "false"); // Accesibilidad
  });

  const targetPanel = document.getElementById("panel-" + id);
  if (targetPanel) targetPanel.classList.add("active");

  if (btn) {
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
  }
}

// ==========================================
// 3. MENÚ MÓVIL (HAMBURGUESA)
// ==========================================
function toggleMenu() {
  const ham = document.getElementById("ham");
  const mm = document.getElementById("mobileMenu");
  if (!ham || !mm) return;

  ham.classList.toggle("open");
  mm.classList.toggle("open");

  const isOpen = mm.classList.contains("open");
  document.body.style.overflow = isOpen ? "hidden" : "";
  ham.setAttribute("aria-expanded", isOpen);
}

function closeMobile() {
  const ham = document.getElementById("ham");
  const mm = document.getElementById("mobileMenu");
  if (ham) {
    ham.classList.remove("open");
    ham.setAttribute("aria-expanded", "false");
  }
  if (mm) mm.classList.remove("open");
  document.body.style.overflow = "";
}

// ==========================================
// 4. INICIALIZACIÓN PRINCIPAL (AL CARGAR EL DOM)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  /* --- A. MAPA INTERACTIVO (LEAFLET) --- */
  const mapElement = document.getElementById("map");
  if (mapElement && typeof L !== "undefined") {
    const lat = 23.2655;
    const lng = -106.46;
    const map = L.map("map", { scrollWheelZoom: false }).setView(
      [lat, lng],
      15,
    );
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution: "&copy; OSM contributors &copy; CARTO",
        subdomains: "abcd",
        maxZoom: 20,
      },
    ).addTo(map);

    const marker = L.marker([lat, lng]).addTo(map);
    marker
      .bindPopup(
        "<b>El Naufragio</b><br>Food & Drinks<br><span class='map-popup-loc'>Marina Mazatlán</span>",
      )
      .openPopup();
  }

  /* --- B. FORMULARIO DE RESERVAS --- */
  const bookingForm = document.getElementById("booking-form");
  const inputFecha = document.getElementById("res-date");

  // Bloquear fechas pasadas
  if (inputFecha) {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");
    inputFecha.min = `${anio}-${mes}-${dia}`;
  }

  // Validación y envío del formulario
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let esValido = true;

      // Limpiar errores previos
      document
        .querySelectorAll(".error-msg")
        .forEach((msg) => msg.classList.remove("visible"));
      document
        .querySelectorAll(
          ".form-box input, .form-box textarea, .form-box select",
        )
        .forEach((el) => el.classList.remove("invalid"));

      function marcarInvalido(inputElement, idError) {
        inputElement.classList.add("invalid");
        const msgElement = document.getElementById(idError);
        if (msgElement) msgElement.classList.add("visible");
      }

      // Validar Nombre
      const nombre = document.getElementById("res-name");
      if (!nombre.value.trim()) {
        marcarInvalido(nombre, "err-name");
        esValido = false;
      }

      // Validar Teléfono (10 dígitos)
      const telefono = document.getElementById("res-phone");
      const numLimpio = telefono.value.replace(/\D/g, "");
      if (numLimpio.length !== 10) {
        marcarInvalido(telefono, "err-phone");
        esValido = false;
      }

      // Validar Fecha
      const fecha = document.getElementById("res-date");
      if (!fecha.value) {
        marcarInvalido(fecha, "err-date");
        esValido = false;
      }

      // Validar Hora
      const hora = document.getElementById("res-time");
      if (!hora.value || hora.value < "08:00" || hora.value > "23:00") {
        marcarInvalido(hora, "err-time");
        esValido = false;
      }

      // Validar Comensales
      const invitados = document.getElementById("res-guests");
      const cantInvitados = parseInt(invitados.value, 10);
      if (isNaN(cantInvitados) || cantInvitados < 1 || cantInvitados > 20) {
        marcarInvalido(invitados, "err-guests");
        esValido = false;
      }

      // Procesar SOLO si es válido
      if (esValido) {
        const nombreVal = nombre.value.trim();
        const telefonoVal = numLimpio;
        const fechaVal = fecha.value;
        const horaVal = hora.value;
        const personasVal = cantInvitados;

        // CORRECCIÓN: getElementById bien escrito
        const selectZona = document.getElementById("res-zone"); // Asegúrate de que el ID en el HTML sea res-zone o res-area
        const zonaVal = selectZona.options[selectZona.selectedIndex].text;
        const notasVal = document.getElementById("res-notes").value.trim();

        const numeroRestaurante = "6692708827"; // Ojo: Agrega el código de país (52) si Google/WhatsApp te lo exige (ej. 526692708827)

        let mensaje = `*⚓ Nueva Reserva - El Naufragio ⚓*\n\n`;
        mensaje += `👤 *Nombre:* ${nombreVal}\n`;
        mensaje += `📞 *Teléfono:* ${telefonoVal}\n`;
        mensaje += `📅 *Fecha:* ${fechaVal}\n`;
        mensaje += `⏰ *Hora:* ${horaVal} hrs\n`;
        mensaje += `👥 *Comensales:* ${personasVal} personas\n`;
        mensaje += `📍 *Zona preferida:* ${zonaVal}\n`;

        if (notasVal) {
          mensaje += `📝 *Notas especiales:* ${notasVal}\n`;
        }

        const urlWhatsapp = `https://api.whatsapp.com/send?phone=${numeroRestaurante}&text=${encodeURIComponent(mensaje)}`;

        if (typeof showToast === "function") {
          showToast("⚓ ¡Redirigiendo a WhatsApp para procesar tu reserva!");
        }

        setTimeout(() => {
          window.open(urlWhatsapp, "_blank");
        }, 1200);

        // CORRECCIÓN: El reset se hace estrictamente dentro de la validación exitosa
        bookingForm.reset();
      }
    });
  }
  /* --- C. EFECTOS VISUALES Y ANIMACIONES --- */

  // Nav Scroll
  const navEl = document.getElementById("nav");
  if (navEl) {
    window.addEventListener(
      "scroll",
      () => navEl.classList.toggle("scrolled", window.scrollY > 60),
      { passive: true },
    );
  }

  // Partículas de fondo
  const pc = document.getElementById("particles");
  if (pc) {
    for (let i = 0; i < 22; i++) {
      const p = document.createElement("div");
      p.className = "p";
      p.style.cssText = `left:${Math.random() * 100}%;width:${Math.random() * 3 + 1}px;height:${Math.random() * 3 + 1}px;animation-duration:${Math.random() * 14 + 10}s;animation-delay:${Math.random() * 10}s;background:${Math.random() > 0.5 ? "var(--cyan)" : "var(--burnt)"}`;
      pc.appendChild(p);
    }
  }

  // Animación de Contadores numéricos
  function animCount(el) {
    const t = +el.dataset.target;
    let c = 0,
      step = t / 45;
    const iv = setInterval(() => {
      c = Math.min(c + step, t);
      if (t === 5) el.textContent = "5★";
      else el.textContent = Math.round(c) + "+";
      if (c >= t) clearInterval(iv);
    }, 38);
  }

  // Intersection Observer para revelar elementos al hacer scroll
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          e.target.querySelectorAll("[data-target]").forEach(animCount);
        }
      });
    },
    { threshold: 0.1 },
  );

  document
    .querySelectorAll(".reveal,.reveal-l,.reveal-r")
    .forEach((el) => obs.observe(el));

  // Cursor personalizado (Solo Desktop)
  if (window.matchMedia("(pointer:fine)").matches) {
    const cur = document.getElementById("cur");
    const ring = document.getElementById("curRing");
    if (cur && ring) {
      let mx = 0,
        my = 0,
        rx = 0,
        ry = 0;
      document.addEventListener("mousemove", (e) => {
        mx = e.clientX;
        my = e.clientY;
        cur.style.left = mx + "px";
        cur.style.top = my + "px";
      });
      (function animRing() {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.left = rx + "px";
        ring.style.top = ry + "px";
        requestAnimationFrame(animRing);
      })();
      document.querySelectorAll("a,button,.m-card,.g-item").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          ring.style.width = "56px";
          ring.style.height = "56px";
          ring.style.opacity = ".5";
        });
        el.addEventListener("mouseleave", () => {
          ring.style.width = "36px";
          ring.style.height = "36px";
          ring.style.opacity = "1";
        });
      });
    }
  }
});
