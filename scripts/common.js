// =========================
// SHARED UTILS
// =========================
const THEME_STORAGE_KEY = "pd-timer-theme";
const THEMES = [
  { id: "normal", label: "Normal" },
  { id: "christmas", label: "Navidad" },
  { id: "halloween", label: "Halloween" },
  { id: "carnival", label: "Carnaval" }
];

const CHRISTMAS_DECORATIONS = [
  // { id: "garland", file: "guirnalda.png" },
  { id: "tree", file: "arbol.png" },
  { id: "bells", file: "campanas.png" }
  // { id: "santa", file: "papa-noel.png" },
  // { id: "wise-men", file: "reyes-magos.png" }
];

const THEME_PARTICLES = [
  { x: 2, snowX: 4, y: 7, duration: 18, delay: -6, drift: -1, size: 0.65, spin: 280 },
  { x: 98, snowX: 11, y: 14, duration: 27, delay: -18, drift: 1.5, size: 0.9, spin: 420 },
  { x: 1, snowX: 18, y: 19, duration: 23, delay: -11, drift: 2, size: 0.75, spin: 360 },
  { x: 99, snowX: 24, y: 82, duration: 32, delay: -25, drift: -2, size: 1.1, spin: 540 },
  { x: 3, snowX: 31, y: 89, duration: 21, delay: -9, drift: 1, size: 0.55, spin: 310 },
  { x: 97, snowX: 37, y: 95, duration: 29, delay: -21, drift: -1, size: 0.85, spin: 470 },
  { x: 2, snowX: 44, y: 9, duration: 25, delay: -14, drift: 1.5, size: 1.2, spin: 390 },
  { x: 98, snowX: 50, y: 92, duration: 34, delay: -28, drift: -1.5, size: 0.7, spin: 610 },
  { x: 4, snowX: 57, y: 23, duration: 20, delay: -8, drift: 1, size: 0.8, spin: 330 },
  { x: 96, snowX: 63, y: 78, duration: 31, delay: -23, drift: -1, size: 1.35, spin: 500 },
  { x: 1, snowX: 70, y: 86, duration: 26, delay: -16, drift: 2, size: 0.95, spin: 440 },
  { x: 99, snowX: 76, y: 12, duration: 22, delay: -12, drift: -2, size: 0.6, spin: 350 },
  { x: 3, snowX: 83, y: 5, duration: 30, delay: -19, drift: -1.5, size: 1.05, spin: 480 },
  { x: 97, snowX: 89, y: 96, duration: 24, delay: -10, drift: 1.5, size: 0.72, spin: 320 },
  { x: 2, snowX: 95, y: 79, duration: 28, delay: -17, drift: -1, size: 1.25, spin: 560 },
  { x: 98, snowX: 97, y: 20, duration: 19, delay: -7, drift: 2, size: 0.58, spin: 300 },
  { x: 1, snowX: 1, y: 16, duration: 14, delay: -26, drift: 1.3, size: 0.58, spin: 350, seasonalExtra: true },
  { x: 8, snowX: 8, y: 31, duration: 23, delay: -3, drift: -1.2, size: 0.82, spin: 470, seasonalExtra: true },
  { x: 15, snowX: 15, y: 48, duration: 17, delay: -18, drift: 1.8, size: 0.48, spin: 300, seasonalExtra: true },
  { x: 21, snowX: 21, y: 63, duration: 26, delay: -11, drift: -0.8, size: 0.92, spin: 560, seasonalExtra: true },
  { x: 27, snowX: 27, y: 79, duration: 15, delay: -30, drift: 1.1, size: 0.66, spin: 390, seasonalExtra: true },
  { x: 34, snowX: 34, y: 92, duration: 21, delay: -7, drift: -1.7, size: 0.76, spin: 520, seasonalExtra: true },
  { x: 40, snowX: 40, y: 11, duration: 13, delay: -15, drift: 1.5, size: 0.52, spin: 330, seasonalExtra: true },
  { x: 47, snowX: 47, y: 27, duration: 25, delay: -24, drift: -1, size: 0.88, spin: 590, seasonalExtra: true },
  { x: 53, snowX: 53, y: 43, duration: 16, delay: -5, drift: 1.9, size: 0.62, spin: 370, seasonalExtra: true },
  { x: 60, snowX: 60, y: 58, duration: 22, delay: -20, drift: -1.4, size: 0.72, spin: 510, seasonalExtra: true },
  { x: 67, snowX: 67, y: 74, duration: 14, delay: -9, drift: 1.2, size: 0.56, spin: 340, seasonalExtra: true },
  { x: 73, snowX: 73, y: 88, duration: 27, delay: -28, drift: -1.8, size: 0.98, spin: 610, seasonalExtra: true },
  { x: 80, snowX: 80, y: 4, duration: 18, delay: -14, drift: 1.6, size: 0.68, spin: 420, seasonalExtra: true },
  { x: 86, snowX: 86, y: 37, duration: 24, delay: -2, drift: -1.1, size: 0.84, spin: 540, seasonalExtra: true },
  { x: 92, snowX: 92, y: 69, duration: 12, delay: -23, drift: 1.4, size: 0.5, spin: 310, seasonalExtra: true },
  { x: 98, snowX: 98, y: 54, duration: 20, delay: -12, drift: -1.6, size: 0.74, spin: 490, seasonalExtra: true }
];

function getSavedTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return THEMES.some((theme) => theme.id === savedTheme) ? savedTheme : "normal";
  } catch (error) {
    console.warn("Unable to read saved timer theme:", error);
    return "normal";
  }
}

function applyTheme(themeId) {
  const theme = THEMES.find((item) => item.id === themeId) ? themeId : "normal";
  document.documentElement.dataset.theme = theme;

  document.querySelectorAll(".theme-option").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.theme === theme));
  });

  const summary = document.querySelector(".theme-selector summary");
  if (summary) {
    const selected = THEMES.find((item) => item.id === theme);
    summary.setAttribute("aria-label", `Tema actual: ${selected.label}. Abrir selector de temas`);
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error("Unable to save timer theme:", error);
  }
}

function setupThemeSelector() {
  const selector = document.createElement("details");
  selector.className = "theme-selector";

  const summary = document.createElement("summary");
  summary.setAttribute("aria-label", "Seleccionar tema visual");
  const icon = document.createElement("span");
  icon.className = "theme-selector-icon";
  icon.setAttribute("aria-hidden", "true");
  summary.appendChild(icon);
  selector.appendChild(summary);

  const menu = document.createElement("div");
  menu.className = "theme-menu";
  menu.setAttribute("role", "group");
  menu.setAttribute("aria-label", "Temas visuales");

  THEMES.forEach((theme) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-option";
    button.dataset.theme = theme.id;
    button.setAttribute("aria-pressed", "false");

    const label = document.createElement("span");
    label.textContent = theme.label;
    button.appendChild(label);
    button.addEventListener("click", () => {
      applyTheme(theme.id);
      selector.open = false;
      summary.focus();
    });
    menu.appendChild(button);
  });

  selector.appendChild(menu);
  document.body.appendChild(selector);
  applyTheme(getSavedTheme());

  selector.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && selector.open) {
      selector.open = false;
      summary.focus();
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (!selector.contains(event.target)) {
      selector.open = false;
    }
  });
}

function setupThemeEffects() {
  const effects = document.createElement("div");
  effects.className = "theme-effects";
  effects.setAttribute("aria-hidden", "true");

  ["one", "two", "three"].forEach((decoration) => {
    const art = document.createElement("span");
    art.className = `theme-art theme-art--${decoration}`;
    effects.appendChild(art);
  });

  CHRISTMAS_DECORATIONS.forEach((decoration) => {
    const image = document.createElement("img");
    image.className = `christmas-art christmas-art--${decoration.id}`;
    image.src = new URL(`../images/navidad/${decoration.file}`, document.currentScript.src).href;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    effects.appendChild(image);
  });

  THEME_PARTICLES.forEach((particleSettings) => {
    const particle = document.createElement("span");
    particle.className = particleSettings.seasonalExtra
      ? "theme-particle theme-particle--extra"
      : "theme-particle";
    particle.style.setProperty("--x", `${particleSettings.x}vw`);
    particle.style.setProperty("--snow-x", `${particleSettings.snowX}vw`);
    particle.style.setProperty("--y", `${particleSettings.y}vh`);
    particle.style.setProperty("--duration", `${particleSettings.duration}s`);
    particle.style.setProperty("--delay", `${particleSettings.delay}s`);
    particle.style.setProperty("--drift", `${particleSettings.drift}vw`);
    particle.style.setProperty("--size", `${particleSettings.size}rem`);
    particle.style.setProperty("--spin", `${particleSettings.spin}deg`);
    effects.appendChild(particle);
  });

  document.body.appendChild(effects);
}

if (document.body) {
  document.body.classList.toggle("home-page", /(?:^|\/)(?:index\.html)?$/.test(location.pathname));
  setupThemeEffects();
  setupThemeSelector();
}

function setupFullscreen(buttonId = "fullscreenBtn") {
  const btn = document.getElementById(buttonId);
  if (!btn) return;

  const frame = window.frameElement;
  const fullscreenTarget = frame || document.documentElement;
  const fullscreenDocument = frame ? window.parent.document : document;
  const updateButton = () => {
    btn.textContent = fullscreenDocument.fullscreenElement ? "❐" : "⛶";
  };

  fullscreenDocument.addEventListener("fullscreenchange", updateButton);
  window.addEventListener("pagehide", () => {
    fullscreenDocument.removeEventListener("fullscreenchange", updateButton);
  }, { once: true });
  updateButton();

  btn.addEventListener("click", () => {
    if (!fullscreenDocument.fullscreenElement) {
      fullscreenTarget.requestFullscreen().catch((error) => {
        console.error("Unable to enter fullscreen mode:", error);
      });
    } else {
      fullscreenDocument.exitFullscreen().catch((error) => {
        console.error("Unable to exit fullscreen mode:", error);
      });
    }
  });
}

function unlockAudio(sounds) {
  Object.values(sounds).forEach((sound) => {
    sound.muted = true;
    sound.play()
      .then(() => {
        sound.pause();
        sound.currentTime = 0;
        sound.muted = false;
      })
      .catch((error) => {
        sound.muted = false;
        console.error("Unable to enable timer audio:", error);
      });
  });
}

function playSound(sound) {
  sound.currentTime = 0;
  sound.play().catch((error) => {
    console.error("Unable to play timer audio:", error);
  });
}

function formatTime(h, m, s) {
  const seconds = String(s).padStart(2, "0");

  if (h > 0) {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${seconds}`;
  }

  if (m > 0) {
    return `${String(m).padStart(2, "0")}:${seconds}`;
  }

  return String(s);
}

function formatCountdownValue(value, pad = false) {
  const text = String(value);
  return pad ? text.padStart(2, "0") : text;
}

function normalizeTime(h, m, s) {
  let total = h * 3600 + m * 60 + s;
  const hours = Math.floor(total / 3600);
  total %= 3600;
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return { hours, minutes, seconds };
}

function isValid(value, required = false) {
  if (!Number.isInteger(value)) return false;
  return required ? value > 0 : value >= 0;
}

document
  .querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])')
  .forEach((element) => {
    element.tabIndex = 0;
  });

document.querySelectorAll(".mode-selector").forEach((selector) => {
  const summary = selector.querySelector("summary");

  selector.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && selector.open) {
      selector.open = false;
      summary.focus();
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (!selector.contains(event.target)) {
      selector.open = false;
    }
  });
});
