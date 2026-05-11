/* ============================================
   iStore Concept — CS DigitalPro
   Main JavaScript v2.0 — Premium Edition
   ============================================ */

/* ===== CONFIG ===== */
const WA_NUMBER = "5491100000000"; // Reemplaza con tu número real (código país + número, sin +)

/* ===== PRODUCTS DATA ===== */
const PRODUCTS = [
  {
    id: 1,
    model: 'iPhone 17 Pro',
    name: 'iPhone 17 Pro Max',
    desc: 'Chip A19 Pro. Pantalla Super Retina XDR 6.9". Titanio aeroespacial. Sistema de cámaras Pro de 48 MP.',
    price: 'u$d 1,599',
    badge: 'Nuevo',
    badgeClass: 'badge-new',
    image: 'assets/images/iPhoneStore.webp',
    colors: [
      { name: 'Titanio Natural', hex: '#d4b896' },
      { name: 'Titanio Negro', hex: '#2d2c2c' },
      { name: 'Titanio Blanco', hex: '#f0ece6' },
      { name: 'Titanio Desierto', hex: '#c8a97e' },
    ],
    storage: ['256 GB', '512 GB', '1 TB'],
  },
  {
    id: 2,
    model: 'iPhone 17 Pro',
    name: 'iPhone 17 Pro',
    desc: 'Chip A19 Pro. Pantalla Super Retina XDR 6.3". Action Button. Titanio aeroespacial.',
    price: 'u$d 1,299',
    badge: 'Nuevo',
    badgeClass: 'badge-new',
    image: 'assets/images/iPhoneStore.webp',
    colors: [
      { name: 'Titanio Negro', hex: '#2d2c2c' },
      { name: 'Titanio Natural', hex: '#d4b896' },
      { name: 'Titanio Blanco', hex: '#f0ece6' },
      { name: 'Titanio Desierto', hex: '#c8a97e' },
    ],
    storage: ['128 GB', '256 GB', '512 GB', '1 TB'],
  },
  {
    id: 3,
    model: 'iPhone 17',
    name: 'iPhone 17 Plus',
    desc: 'Chip A18. Pantalla 6.7" OLED. Cámara Fusion 48 MP. Apple Intelligence integrado.',
    price: 'u$d 1,099',
    badge: 'Nuevo',
    badgeClass: 'badge-new',
    image: 'assets/images/iPhoneStore.webp',
    colors: [
      { name: 'Rosa', hex: '#f5cdd3' },
      { name: 'Ultramarino', hex: '#3a4e8c' },
      { name: 'Verde Menta', hex: '#b8d4c0' },
      { name: 'Blanco Estelar', hex: '#f5f0e8' },
      { name: 'Medianoche', hex: '#1c1c1e' },
    ],
    storage: ['128 GB', '256 GB', '512 GB'],
  },
  {
    id: 4,
    model: 'iPhone 17',
    name: 'iPhone 17',
    desc: 'Chip A18. Pantalla 6.1" OLED. Dynamic Island. Apple Intelligence nativo.',
    price: 'u$d 999',
    badge: 'Nuevo',
    badgeClass: 'badge-new',
    image: 'assets/images/iPhoneStore.webp',
    colors: [
      { name: 'Ultramarino', hex: '#3a4e8c' },
      { name: 'Rosa', hex: '#f5cdd3' },
      { name: 'Verde Menta', hex: '#b8d4c0' },
      { name: 'Blanco Estelar', hex: '#f5f0e8' },
      { name: 'Medianoche', hex: '#1c1c1e' },
    ],
    storage: ['128 GB', '256 GB', '512 GB'],
  },
  {
    id: 5,
    model: 'iPhone 16 Pro',
    name: 'iPhone 16 Pro Max',
    desc: 'Chip A18 Pro. Pantalla 6.9". Control de Cámara. USB-C de alta velocidad.',
    price: 'u$d 1,199',
    badge: 'Popular',
    badgeClass: '',
    image: 'assets/images/iPhoneStore.webp',
    colors: [
      { name: 'Titanio Desierto', hex: '#c8a97e' },
      { name: 'Titanio Negro', hex: '#2d2c2c' },
      { name: 'Titanio Blanco', hex: '#f0ece6' },
      { name: 'Titanio Natural', hex: '#d4b896' },
    ],
    storage: ['256 GB', '512 GB', '1 TB'],
  },
  {
    id: 6,
    model: 'iPhone 16 Pro',
    name: 'iPhone 16 Pro',
    desc: 'Chip A18 Pro. Pantalla 6.3". Dynamic Island. Control de Cámara integrado.',
    price: 'u$d 999',
    badge: 'Oferta',
    badgeClass: 'badge-sale',
    image: 'assets/images/iPhoneStore.webp',
    colors: [
      { name: 'Titanio Negro', hex: '#2d2c2c' },
      { name: 'Titanio Desierto', hex: '#c8a97e' },
      { name: 'Titanio Blanco', hex: '#f0ece6' },
      { name: 'Titanio Natural', hex: '#d4b896' },
    ],
    storage: ['128 GB', '256 GB', '512 GB', '1 TB'],
  },
  {
    id: 7,
    model: 'iPhone 16',
    name: 'iPhone 16',
    desc: 'Chip A18. Dynamic Island. Control de Cámara. USB-C. Cámara 48 MP.',
    price: 'u$d 799',
    badge: 'Oferta',
    badgeClass: 'badge-sale',
    image: 'assets/images/iPhoneStore.webp',
    colors: [
      { name: 'Azul Ultramar', hex: '#3a4e8c' },
      { name: 'Rosa', hex: '#f5cdd3' },
      { name: 'Blanco', hex: '#f5f5f7' },
      { name: 'Negro', hex: '#1c1c1e' },
      { name: 'Verde Grisáceo', hex: '#a8b5a0' },
    ],
    storage: ['128 GB', '256 GB', '512 GB'],
  },
  {
    id: 8,
    model: 'iPhone 15 Pro',
    name: 'iPhone 15 Pro',
    desc: 'Chip A17 Pro. Titanio. Action Button. USB-C de alta velocidad. Cámara 48 MP.',
    price: 'u$d 899',
    badge: '',
    badgeClass: '',
    image: 'assets/images/iPhoneStore.webp',
    colors: [
      { name: 'Titanio Negro', hex: '#2d2c2c' },
      { name: 'Titanio Natural', hex: '#d4b896' },
      { name: 'Titanio Blanco', hex: '#f0ece6' },
      { name: 'Titanio Azul', hex: '#5f7e9e' },
    ],
    storage: ['128 GB', '256 GB', '512 GB', '1 TB'],
  },
  {
    id: 9,
    model: 'iPhone 15',
    name: 'iPhone 15',
    desc: 'Chip A16. Dynamic Island. Cámara principal 48 MP. USB-C por primera vez.',
    price: 'u$d 699',
    badge: 'Oferta',
    badgeClass: 'badge-sale',
    image: 'assets/images/iPhoneStore.webp',
    colors: [
      { name: 'Rosa', hex: '#f5cdd3' },
      { name: 'Amarillo', hex: '#f9e07a' },
      { name: 'Verde', hex: '#b5d4b0' },
      { name: 'Azul', hex: '#8ab0c8' },
      { name: 'Negro', hex: '#1c1c1e' },
    ],
    storage: ['128 GB', '256 GB', '512 GB'],
  },
  {
    id: 10,
    model: 'iPhone SE',
    name: 'iPhone SE',
    desc: 'Chip A16. Diseño compacto 4.7". Touch ID. El iPhone más asequible de la gama.',
    price: 'u$d 499',
    badge: 'Desde',
    badgeClass: '',
    image: 'assets/images/iPhoneStore.webp',
    colors: [
      { name: 'Medianoche', hex: '#1c1c1e' },
      { name: 'Blanco Estelar', hex: '#f5f0e8' },
      { name: 'Rojo', hex: '#c0392b' },
    ],
    storage: ['64 GB', '128 GB', '256 GB'],
  },
];

/* ===== STATE ===== */
let selectedProduct = null;
let selectedColor   = null;
let selectedStorage = null;
let wasDragging     = false;

/* ===== INIT ===== */
document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initDropdowns();
  initMobileMenu();
  initScrollReveal();
  initFilterChips();
  initSlider();
  initModal();
});

/* ===== HEADER (glassmorphism toggle on hero) ===== */
function initHeader() {
  const header = document.getElementById("header");
  if (!header) return;
  const hero = document.querySelector(".hero");
  if (!hero) return;

  header.classList.add("dark");

  function onScroll() {
    const pastHero = window.scrollY > hero.offsetHeight - 100;
    header.classList.toggle("dark", !pastHero);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ===== DROPDOWNS (close on outside click / ESC) ===== */
function initDropdowns() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".nav-item.has-dropdown").forEach(item => {
        item.blur();
        item.querySelector("a")?.blur();
      });
    }
  });
  // Clicking outside closes any focused dropdown
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-item.has-dropdown")) {
      document.activeElement?.blur();
    }
  });
}

/* ===== MOBILE MENU ===== */
function initMobileMenu() {
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("navDrawer");
  if (!toggle || !drawer) return;

  toggle.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  drawer.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      drawer.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

/* ===== SCROLL REVEAL ===== */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  els.forEach(el => obs.observe(el));
}

/* ===== FILTER CHIPS ===== */
function initFilterChips() {
  const chips = document.querySelectorAll(".filter-chip");
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
    });
  });
}

/* ===== SLIDER ===== */
function initSlider() {
  const wrapper = document.getElementById("sliderWrapper");
  if (!wrapper) return;

  // Render cards
  PRODUCTS.forEach((p, i) => wrapper.appendChild(createCard(p, i)));

  // Progress bar
  const progress = document.getElementById("sliderProgress");
  function updateProgress() {
    if (!progress) return;
    const max = wrapper.scrollWidth - wrapper.clientWidth;
    const pct = max > 0 ? (wrapper.scrollLeft / max) * 80 + 10 : 10;
    progress.style.width = pct + "%";
  }
  wrapper.addEventListener("scroll", updateProgress, { passive: true });

  // Arrows
  initSliderArrows(wrapper);

  // Drag (desktop)
  initDrag(wrapper);
}

function createCard(product, index) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.setAttribute("role", "listitem");

  const colors = product.colors.slice(0, 4).map(c =>
    `<span class="color-dot" style="background:${c.hex}" title="${c.name}"></span>`
  ).join("");

  const badge = product.badge
    ? `<span class="card-badge ${product.badgeClass}">${product.badge}</span>` : "";

  card.innerHTML = `
    ${badge}
    <img class="card-image" src="${product.image}" alt="${product.name}"
      width="160" height="200"
      onerror="this.style.cssText='width:160px;height:200px;background:linear-gradient(160deg,#e8e8ed,#d1d1d6);border-radius:32px';this.removeAttribute('src')">
    <span class="card-model">${product.model}</span>
    <h3 class="card-name">${product.name}</h3>
    <p class="card-desc">${product.desc}</p>
    <p class="card-price">${product.price}</p>
    <p class="card-price-from">Desde / mes con financiación</p>
    <div class="card-colors">${colors}</div>
    <button class="card-btn">Ver detalles</button>
  `;

  card.addEventListener("click", () => {
    if (wasDragging) return;
    openModal(product);
  });

  return card;
}

/* ===== SLIDER ARROWS ===== */
function initSliderArrows(wrapper) {
  const prevBtn = document.getElementById("sliderPrev");
  const nextBtn = document.getElementById("sliderNext");
  if (!prevBtn || !nextBtn) return;

  const SCROLL_AMOUNT = 310;

  function updateArrows() {
    const atStart = wrapper.scrollLeft <= 2;
    const atEnd   = wrapper.scrollLeft >= wrapper.scrollWidth - wrapper.clientWidth - 2;
    prevBtn.disabled = atStart;
    nextBtn.disabled = atEnd;
  }

  prevBtn.addEventListener("click", () => {
    wrapper.scrollBy({ left: -SCROLL_AMOUNT, behavior: "smooth" });
  });
  nextBtn.addEventListener("click", () => {
    wrapper.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });
  });

  wrapper.addEventListener("scroll", updateArrows, { passive: true });
  updateArrows();
}

/* ===== DRAG (DESKTOP) ===== */
function initDrag(wrapper) {
  let isDown    = false;
  let startX    = 0;
  let scrollLeft = 0;
  let dragMoved = 0;

  wrapper.addEventListener("mousedown", (e) => {
    isDown    = true;
    dragMoved = 0;
    startX    = e.pageX - wrapper.offsetLeft;
    scrollLeft = wrapper.scrollLeft;
    wrapper.classList.add("grabbing");
  });

  const endDrag = () => {
    if (!isDown) return;
    isDown = false;
    wrapper.classList.remove("grabbing");
    wasDragging = dragMoved > 6;
    // Clear flag after click event fires (50ms after mouseup)
    setTimeout(() => { wasDragging = false; }, 60);
  };

  wrapper.addEventListener("mouseleave", endDrag);
  wrapper.addEventListener("mouseup", endDrag);

  wrapper.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x    = e.pageX - wrapper.offsetLeft;
    const walk = (x - startX) * 1.4;
    dragMoved  = Math.abs(walk);
    wrapper.scrollLeft = scrollLeft - walk;
  });
}

/* ===== MODAL ===== */
function initModal() {
  const overlay = document.getElementById("modalOverlay");
  if (!overlay) return;

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  document.getElementById("modalClose")?.addEventListener("click", closeModal);
  document.getElementById("modalWhatsapp")?.addEventListener("click", sendWhatsApp);
}

function openModal(product) {
  selectedProduct = product;
  selectedColor   = product.colors[0];
  selectedStorage = product.storage[0];

  const overlay    = document.getElementById("modalOverlay");
  const img        = document.getElementById("modalImg");
  const modelEl    = document.getElementById("modalModel");
  const nameEl     = document.getElementById("modalName");
  const descEl     = document.getElementById("modalDesc");
  const priceEl    = document.getElementById("modalPrice");
  const colorsWrap = document.getElementById("modalColors");
  const storageWrap = document.getElementById("modalStorage");

  if (img) {
    img.src = product.image;
    img.alt = product.name;
    img.onerror = function () {
      this.style.cssText = "width:220px;height:280px;background:linear-gradient(160deg,#e8e8ed,#d1d1d6);border-radius:40px";
      this.removeAttribute("src");
    };
  }
  if (modelEl)  modelEl.textContent  = product.model;
  if (nameEl)   nameEl.textContent   = product.name;
  if (descEl)   descEl.textContent   = product.desc;
  if (priceEl)  priceEl.textContent  = product.price;

  // Color buttons
  if (colorsWrap) {
    colorsWrap.innerHTML = "";
    product.colors.forEach((c, i) => {
      const btn = document.createElement("button");
      btn.className = "modal-color-btn" + (i === 0 ? " active" : "");
      btn.setAttribute("aria-label", c.name);
      btn.setAttribute("title", c.name);
      btn.innerHTML = `
        <span class="modal-color-swatch" style="background:${c.hex};border-color:${c.hex}"></span>
        <span class="modal-color-name">${c.name}</span>
      `;
      btn.addEventListener("click", () => {
        colorsWrap.querySelectorAll(".modal-color-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedColor = c;
        // Subtle image pulse
        if (img) {
          img.style.transform = "scale(0.9)";
          setTimeout(() => { img.style.transform = ""; }, 320);
        }
      });
      colorsWrap.appendChild(btn);
    });
  }

  // Storage buttons
  if (storageWrap) {
    storageWrap.innerHTML = "";
    product.storage.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.className = "storage-btn" + (i === 0 ? " active" : "");
      btn.textContent = s;
      btn.addEventListener("click", () => {
        storageWrap.querySelectorAll(".storage-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedStorage = s;
      });
      storageWrap.appendChild(btn);
    });
  }

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";

  // Scroll modal info panel to top
  setTimeout(() => {
    document.getElementById("modal")?.querySelector(".modal-col-info")?.scrollTo({ top: 0 });
  }, 50);
}

function closeModal() {
  const overlay = document.getElementById("modalOverlay");
  if (!overlay) return;
  overlay.classList.remove("active");
  document.body.style.overflow = "";
  selectedProduct = null;
}

function sendWhatsApp() {
  if (!selectedProduct) return;
  const color   = selectedColor   ? selectedColor.name   : "No especificado";
  const storage = selectedStorage || "No especificado";
  const msg = `Hola! 👋 Me interesa el *${selectedProduct.name}* en color *${color}* con almacenamiento *${storage}*. Precio: *${selectedProduct.price}*. ¿Me podés dar más información?`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}
