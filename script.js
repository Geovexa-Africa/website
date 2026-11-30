(() => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* =========================================
     1. Theme Persistence & Toggle
     ========================================= */
  const savedTheme = localStorage.getItem("geovexa-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  htmlEl.setAttribute("data-theme", initialTheme);

  /* =========================================
     2. Mobile Navigation
     ========================================= */
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* =========================================
     3. Interactive Leaflet.js Coverage Map
     ========================================= */
  const mapEl = document.getElementById("coverageMap");
  let map = null;
  let tileLayer = null;

  const tileConfigs = {
    dark: {
      url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      attribution: "&copy; OpenStreetMap contributors &copy; CARTO",
    },
    light: {
      url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      attribution: "&copy; OpenStreetMap contributors &copy; CARTO",
    },
  };

  function setMapTiles(theme) {
    if (!map) return;
    if (tileLayer) {
      map.removeLayer(tileLayer);
    }
    const cfg = tileConfigs[theme] || tileConfigs.dark;
    tileLayer = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      subdomains: "abcd",
      maxZoom: 18,
    }).addTo(map);
  }

  if (mapEl && typeof L !== "undefined") {
    map = L.map("coverageMap", {
      center: [-0.45, 36.85],
      zoom: 7,
      scrollWheelZoom: false,
    });

    setMapTiles(initialTheme);

    const locations = [
      {
        name: "Geovexa Africa HQ",
        coords: [-1.2921, 36.8219],
        detail: "Nairobi, Kenya — Operations & Spatial Lab",
        color: "#D49B35",
        radius: 9,
      },
      {
        name: "Perkerra Irrigation Scheme",
        coords: [0.4667, 35.9833],
        detail: "Featured Agriculture Project: RF Flood Risk & Sentinel-1 SAR (2,877.3 ac)",
        color: "#7FA67A",
        radius: 8,
      },
      {
        name: "Central & Rift Valley Corridor",
        coords: [-0.3031, 36.08],
        detail: "Active Surveying, Topographic & Engineering Support",
        color: "#7FA67A",
        radius: 7,
      },
    ];

    locations.forEach((loc) => {
      L.circleMarker(loc.coords, {
        radius: loc.radius,
        fillColor: loc.color,
        color: "#F1EFE7",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9,
      })
        .addTo(map)
        .bindPopup(`<strong>${loc.name}</strong><br>${loc.detail}`);
    });
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("geovexa-theme", nextTheme);
    setMapTiles(nextTheme);
  });

  /* =========================================
     4. WhatsApp Quick-Inquiry Builder
     ========================================= */
  const waForm = document.getElementById("whatsappForm");
  waForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const service = document.getElementById("waService").value;
    const location = document.getElementById("waLocation").value.trim();
    const details = document.getElementById("waDetails").value.trim();

    const message = [
      "Hello Geovexa Africa,",
      `Service: ${service}`,
      `Location: ${location}`,
      details ? `Details: ${details}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/254708228111?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  /* =========================================
     5. Scroll Reveal Animations
     ========================================= */
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
})();
