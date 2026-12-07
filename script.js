/* ==========================================================================
   Taquería Guadalajara — Odessa, TX
   Interacciones: menú, horario en vivo, navegación y animaciones
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     Datos del menú
     --------------------------------------------------------------------- */

  const $ = (value) => (value.startsWith("$") ? value : "$" + value);

  const MENU = [
    {
      key: "tacos",
      title: "Tacos",
      filter: "tacos",
      note: "Orden de 4 · tortilla de maíz suave o crujiente",
      items: [
        { n: "Pastor", p: "14.66", badge: true, d: "Cerdo marinado con piña, cebolla y cilantro." },
        { n: "Carne asada", p: "14.66", badge: true },
        { n: "Barbacoa", p: "14.66", badge: true },
        { n: "Carnitas", p: "14.66" },
        { n: "Buche", p: "14.66" },
        { n: "Alambre", p: "14.66", badge: true, d: "Carne con cebolla, jalapeño, tocino y queso." },
        { n: "Beef fajita", p: "14.66" },
        { n: "Deshebrada", p: "14.66" },
        { n: "Lengua", p: "15.66" },
        { n: "Carne molida", p: "14.66" },
        { n: "Chile verde", p: "14.66" },
        { n: "Chicken fajita", p: "14.66" },
        { n: "Pescado", p: "15.66" },
        { n: "Camarón", p: "15.66" },
        { n: "Estofado", p: "14.66" },
        { n: "Chile colorado", p: "14.66" },
        { n: "Asado", p: "14.66" }
      ]
    },
    {
      key: "burritos",
      title: "Burritos",
      filter: "burritos",
      note: "Servidos con frijoles, arroz y tus toppings",
      items: [
        { n: "Pastor", p: "7.00", badge: true },
        { n: "Carnitas", p: "7.00" },
        { n: "Barbacoa", p: "7.00", badge: true },
        { n: "Buche", p: "7.00" },
        { n: "Alambre", p: "7.00" },
        { n: "Carne asada", p: "7.00", badge: true },
        { n: "Beef fajita", p: "7.00" },
        { n: "Deshebrada", p: "7.00" },
        { n: "Lengua", p: "7.00" },
        { n: "Combinación", p: "7.00" },
        { n: "Chile verde", p: "7.00" },
        { n: "Chicken fajita", p: "7.00" },
        { n: "Chile colorado", p: "7.00" },
        { n: "Asado", p: "7.00" },
        { n: "Chicharrón", p: "7.00" },
        { n: "Estofado", p: "7.00" },
        { n: "Chile relleno", p: "7.00" },
        { n: "Frijol con queso", p: "2.75" }
      ]
    },
    {
      key: "tortas",
      title: "Tortas",
      filter: "tortas",
      note: "Con lechuga, tomate, aguacate y jalapeño",
      items: [
        { n: "Jamón", p: "12.32" },
        { n: "Deshebrada", p: "12.32" },
        { n: "Barbacoa", p: "12.32" },
        { n: "Carne asada", p: "12.32", badge: true },
        { n: "Pastor", p: "12.32" },
        { n: "Carnitas", p: "12.32" },
        { n: "Beef fajita", p: "12.32" },
        { n: "Chicken fajita", p: "12.32" },
        { n: "Chile verde", p: "12.32" },
        { n: "Estofado", p: "12.32", badge: true },
        { n: "Milanesa", p: "12.32" },
        { n: "Buche", p: "12.32" },
        { n: "Alambre", p: "13.98" },
        { n: "Lengua", p: "13.98" }
      ]
    },
    {
      key: "gorditas",
      title: "Gorditas",
      filter: "gorditas",
      note: "Orden de 3 · masa hecha a mano",
      items: [
        { n: "Pastor", p: "13.75", badge: true },
        { n: "Carnitas", p: "13.75" },
        { n: "Barbacoa", p: "13.75" },
        { n: "Buche", p: "13.75" },
        { n: "Carne asada", p: "13.75" },
        { n: "Beef fajita", p: "13.75" },
        { n: "Chicken fajita", p: "13.75" },
        { n: "Carne molida", p: "13.75" },
        { n: "Chile verde", p: "13.75" },
        { n: "Estofado", p: "13.75" },
        { n: "Asado", p: "13.75" },
        { n: "Deshebrada", p: "13.75" },
        { n: "Alambre", p: "15.41" },
        { n: "Lengua", p: "15.41" }
      ]
    },
    {
      key: "nachos",
      title: "Nachos",
      filter: "nachos-fries",
      note: "Con queso derretido · las carnes no incluyen alambre ni lengua",
      items: [
        { n: "Queso chico", p: "5.75" },
        { n: "Queso grande", p: "8.25" },
        { n: "Con carne chico", p: "9.24" },
        { n: "Con carne grande", p: "11.74", badge: true },
        { n: "Combo chico", p: "12.72", d: "Carne, frijoles, guacamole y jalapeño." },
        { n: "Combo grande", p: "15.22" },
        { n: "Deluxe chico", p: "15.38", d: "Carne, frijoles, guacamole, jalapeño, crema, lechuga y tomate." },
        { n: "Deluxe grande", p: "16.71", badge: true }
      ]
    },
    {
      key: "fries",
      title: "Cheese fries y papas",
      filter: "nachos-fries",
      note: "Papas con queso derretido · las carnes no incluyen alambre ni lengua",
      items: [
        { n: "Papas chicas", p: "3.25" },
        { n: "Papas grandes", p: "4.35" },
        { n: "Cheese fries chicas", p: "6.49" },
        { n: "Cheese fries grandes", p: "9.25" },
        { n: "Con carne chicas", p: "9.98" },
        { n: "Con carne grandes", p: "12.74", badge: true, d: "El favorito de la casa: papas, queso y carne asada." },
        { n: "Combo chicas", p: "14.57" },
        { n: "Combo grandes", p: "15.22" },
        { n: "Deluxe chicas", p: "14.95" },
        { n: "Deluxe grandes", p: "17.71" }
      ]
    },
    {
      key: "burgers",
      title: "Hamburguesas",
      filter: "burgers",
      note: "Estilo mexicano · con papas si las quieres aparte",
      items: [
        { n: "Hamburguesa", p: "6.00" },
        { n: "Cheeseburger", p: "6.50", badge: true },
        { n: "Jalapeño cheeseburger", p: "6.75" },
        { n: "Bacon cheeseburger", p: "9.00" },
        { n: "Doble cheeseburger", p: "9.00" },
        { n: "Doble bacon cheeseburger", p: "11.00" },
        { n: "Jamón cheeseburger", p: "9.00" },
        { n: "MX cheeseburger", p: "13.74", badge: true },
        { n: "Doble MX cheeseburger", p: "17.24" }
      ]
    },
    {
      key: "mariscos",
      title: "Mariscos",
      filter: "mariscos",
      note: "",
      items: [
        { n: "Coctel de camarón chico", p: "9.99" },
        { n: "Coctel de camarón grande", p: "19.99" },
        { n: "Plato de camarón empanizado", p: "20.30" },
        { n: "Plato de pescado frito", p: "20.30" }
      ]
    },
    {
      key: "platos",
      title: "Platos",
      filter: "platos",
      note: "Con arroz y frijoles",
      items: [
        { n: "Plato de tacos (3)", p: "13.99", badge: true, d: "Elige pastor, asada, barbacoa, carnitas, buche, fajita o más." },
        { n: "Plato de tacos de camarón", p: "15.74" },
        { n: "Plato de tacos de alambre", p: "15.74" },
        { n: "Plato de tacos de lengua", p: "15.74" },
        { n: "Plato de gorditas (3)", p: "16.73" },
        { n: "Plato de gorditas de alambre", p: "18.39" },
        { n: "Plato de gorditas de lengua", p: "18.39" },
        { n: "Plato de carne", p: "15.14", d: "Carne a elegir, arroz, frijoles y tortilla de maíz o harina." },
        { n: "Flautas de pollo (6)", p: "15.49" }
      ]
    },
    {
      key: "extras",
      title: "Extras y antojos",
      filter: "extras",
      note: "",
      items: [
        { n: "Taco de carne (1)", p: "3.67" },
        { n: "Taco de alambre (1)", p: "3.92" },
        { n: "Taco de lengua (1)", p: "3.92" },
        { n: "Gordita (1)", p: "4.58" },
        { n: "Gordita de alambre (1)", p: "5.13" },
        { n: "Gordita de lengua (1)", p: "5.13" },
        { n: "Cheese sticks", p: "4.99" },
        { n: "Corn dog con papas", p: "4.95" },
        { n: "Chicken nuggets con papas", p: "9.00" }
      ]
    }
  ];

  function menuItemMarkup(item) {
    return `
      <div class="menu-item">
        <div class="menu-item__row">
          <span class="menu-item__name">${item.n}${item.badge ? '<span class="menu-item__badge">Popular</span>' : ""}</span>
          <span class="menu-item__dots" aria-hidden="true"></span>
          <span class="menu-item__price">${$(item.p)}</span>
        </div>
        ${item.d ? `<p class="menu-item__desc">${item.d}</p>` : ""}
      </div>`;
  }

  function renderMenu() {
    const panel = document.getElementById("menu-panel");
    if (!panel) return;

    panel.innerHTML = MENU.map(
      (group) => `
      <section class="menu-group" data-group="${group.key}" data-filter="${group.filter}">
        <div class="menu-group__head">
          <h3>${group.title}</h3>
          ${group.note ? `<span class="menu-group__note">${group.note}</span>` : ""}
        </div>
        <div class="menu-list">
          ${group.items.map(menuItemMarkup).join("")}
        </div>
      </section>`
    ).join("");
  }

  function setupMenuTabs() {
    const tabs = Array.from(document.querySelectorAll(".tab[data-filter]"));
    const groups = Array.from(document.querySelectorAll(".menu-group"));
    if (!tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.dataset.filter;

        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });

        groups.forEach((group) => {
          const show = filter === "all" || group.dataset.filter === filter;
          group.hidden = !show;
        });
      });
    });
  }

  /* ---------------------------------------------------------------------
     Horario y estado en vivo (hora de Odessa, TX)
     --------------------------------------------------------------------- */

  const HOURS = {
    0: { open: 8 * 60, close: 22 * 60 },  // Domingo
    1: { open: 8 * 60, close: 22 * 60 },  // Lunes
    2: null,                              // Martes — cerrado
    3: { open: 8 * 60, close: 22 * 60 },  // Miércoles
    4: { open: 8 * 60, close: 22 * 60 },  // Jueves
    5: { open: 8 * 60, close: 23 * 60 },  // Viernes
    6: { open: 8 * 60, close: 23 * 60 }   // Sábado
  };

  const DAY_NAMES = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

  const TIME_FORMATTER = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  });

  const WEEKDAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function chicagoNow() {
    const parts = TIME_FORMATTER.formatToParts(new Date());
    const get = (type) => parts.find((part) => part.type === type)?.value ?? "0";
    return {
      day: WEEKDAY_INDEX[get("weekday")] ?? 0,
      minutes: Number(get("hour")) * 60 + Number(get("minute"))
    };
  }

  function prettyTime(minutes) {
    const hour24 = Math.floor(minutes / 60);
    const minute = minutes % 60;
    const suffix = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    return `${hour12}:${String(minute).padStart(2, "0")} ${suffix}`;
  }

  function nextOpening(day, minutes) {
    for (let offset = 0; offset < 8; offset += 1) {
      const candidate = (day + offset) % 7;
      const hours = HOURS[candidate];
      if (!hours) continue;
      if (offset === 0 && minutes >= hours.open) continue;
      return { day: candidate, minutes: hours.open, offset };
    }
    return null;
  }

  function statusInfo() {
    const now = chicagoNow();
    const hours = HOURS[now.day];

    if (hours && now.minutes >= hours.open && now.minutes < hours.close) {
      return {
        open: true,
        text: `Abierto ahora · cierra a las ${prettyTime(hours.close)}`,
        short: `Abierto · hasta las ${prettyTime(hours.close)}`
      };
    }

    if (hours && now.minutes < hours.open) {
      return {
        open: false,
        text: `Cerrado · abre hoy a las ${prettyTime(hours.open)}`,
        short: `Cerrado · abre hoy ${prettyTime(hours.open)}`
      };
    }

    const next = nextOpening(now.day, now.minutes);
    if (!next) {
      return { open: false, text: "Cerrado · consulta el horario", short: "Cerrado" };
    }

    const when = next.offset === 0 ? "hoy" : next.offset === 1 ? "mañana" : `el ${DAY_NAMES[next.day]}`;
    return {
      open: false,
      text: `Cerrado · abre ${when} a las ${prettyTime(next.minutes)}`,
      short: `Cerrado · abre ${when} ${prettyTime(next.minutes)}`
    };
  }

  function updateStatus() {
    const info = statusInfo();

    document.querySelectorAll("[data-status-text]").forEach((el) => {
      el.textContent = el.hasAttribute("data-short") ? info.short : info.text;
    });

    document.querySelectorAll("[data-status-dot]").forEach((dot) => {
      dot.classList.toggle("is-open", info.open);
      dot.classList.toggle("is-closed", !info.open);
    });

    const today = chicagoNow().day;
    document.querySelectorAll("[data-hours] tr[data-day]").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === today);
    });
  }

  /* ---------------------------------------------------------------------
     Navegación, header y utilidades
     --------------------------------------------------------------------- */

  function setupNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = document.querySelector("[data-nav]");
    if (!toggle || !nav) return;

    const close = () => {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
    };

    toggle.addEventListener("click", () => {
      const open = !document.body.classList.contains("nav-open");
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));

    document.addEventListener("click", (event) => {
      if (!document.body.classList.contains("nav-open")) return;
      if (!nav.contains(event.target) && !toggle.contains(event.target)) close();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }

  function setupHeader() {
    const header = document.querySelector("[data-header]");
    if (!header) return;

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function setupActiveNav() {
    const links = Array.from(document.querySelectorAll(".nav a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;

    const map = new Map();
    links.forEach((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) map.set(target, link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.classList.remove("is-active"));
          map.get(entry.target)?.classList.add("is-active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    map.forEach((_, section) => observer.observe(section));
  }

  function setupReveal() {
    const elements = Array.from(document.querySelectorAll(".reveal"));
    if (!elements.length) return;

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Lo que ya está en pantalla se muestra de inmediato, sin parpadeo.
    const viewport = window.innerHeight || 800;
    elements.forEach((el) => {
      if (el.getBoundingClientRect().top < viewport * 0.95) el.classList.add("is-visible");
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function setupYear() {
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ---------------------------------------------------------------------
     Arranque
     --------------------------------------------------------------------- */

  function init() {
    renderMenu();
    setupMenuTabs();
    updateStatus();
    setInterval(updateStatus, 60 * 1000);
    setupNav();
    setupHeader();
    setupActiveNav();
    setupReveal();
    setupYear();

    // Activa las animaciones solo cuando el script cargó correctamente.
    document.documentElement.classList.add("js-reveal");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
