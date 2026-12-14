const CONFIG = {
  lumaUrl: "https://lu.ma/borderlands-code-builders",
  session01Url: "https://lu.ma/pgav3n52",
  nmcitraUrl: "https://nmcitra.org",
  cohostMailto:
    "mailto:cperkins@nmcitra.org?subject=Light%20Up%20a%20Borderlands%20Code%20Builders%20Node"
};

const NODE_DATA = {
  en: {
    lc: {
      badgeClass: "status-badge live",
      badgeText: "● ACTIVE NODE · HOSTED BY NMCITRA.ORG",
      title: "Las Cruces, New Mexico",
      summary:
        "Dot #1 is live. Hosted by NMCITRA.org with in-person tips, tricks, and how-to sessions at NMSU plus async collaboration in ChileSec Slack.",
      bullets: [
        "Session #01: Wed, Jan 6, 2027 (4:00–6:00 PM MST) at NMSU Hardman & Jacobs Bldg, Room 206",
        "All skill levels welcome: students, working devs, researchers, and first-time builders",
        "Connected north to sister community Claude Code ABQ inside ChileSec Slack"
      ],
      ctaText: "RSVP for Las Cruces Session #01 ↗",
      ctaHref: CONFIG.session01Url
    },
    ep: {
      badgeClass: "status-badge future",
      badgeText: "◌ FUTURE IN-PERSON NODE · ONLINE TODAY",
      title: "El Paso, Texas",
      summary:
        "El Paso builders participate today in ChileSec Slack and virtual how-to calls. Local table sessions flip to live as El Paso co-stewards step forward.",
      bullets: [
        "Join async tip exchanges and virtual tool comparisons today with zero I-10 drive",
        "To light up El Paso: 2 local co-stewards + 1 welcoming room (UTEP, EPCC, library, or coworking) + 3 laptops",
        "Backed by NMCITRA.org's playbook and shared Luma calendar"
      ],
      ctaText: "Co-Host the El Paso Node →",
      ctaHref: CONFIG.cohostMailto
    },
    cjz: {
      badgeClass: "status-badge future",
      badgeText: "◌ FUTURE IN-PERSON NODE · ONLINE TODAY",
      title: "Ciudad Juárez, Chihuahua",
      summary:
        "Async collaboration lets builders across Juárez join every tip thread and virtual session without bridge waits. Local tables light up with Juárez co-hosts.",
      bullets: [
        "Collaborate in English or Spanish across async how-to threads today",
        "Open to builders across UACJ, ITCJ, Tec de Monterrey, industry, and independent makers",
        "To light up Cd. Juárez: 2 local co-stewards + 1 public table + shared Borderlands banner"
      ],
      ctaText: "Co-Host the Cd. Juárez Node →",
      ctaHref: CONFIG.cohostMailto
    }
  },
  es: {
    lc: {
      badgeClass: "status-badge live",
      badgeText: "● NODO ACTIVO · ORGANIZADO POR NMCITRA.ORG",
      title: "Las Cruces, Nuevo México",
      summary:
        "El Punto #1 está activo. Organizado por NMCITRA.org con sesiones prácticas en NMSU y colaboración asíncrona en ChileSec Slack.",
      bullets: [
        "Sesión #01: Miércoles 6 de enero de 2027 (4:00–6:00 PM MST) en NMSU Hardman & Jacobs, Salón 206",
        "Todos los niveles: estudiantes, desarrolladores, investigadores y principiantes",
        "Conectado con nuestra comunidad hermana Claude Code ABQ en ChileSec Slack"
      ],
      ctaText: "Confirmar asistencia en Luma ↗",
      ctaHref: CONFIG.session01Url
    },
    ep: {
      badgeClass: "status-badge future",
      badgeText: "◌ PRÓXIMO NODO PRESENCIAL · EN LÍNEA HOY",
      title: "El Paso, Texas",
      summary:
        "Constructores de El Paso ya participan en línea en ChileSec Slack. Las mesas presenciales se activan con co-organizadores locales.",
      bullets: [
        "Participa hoy en guías prácticas y sesiones virtuales sin manejar por la I-10",
        "Para encender El Paso: 2 co-organizadores locales + 1 espacio abierto + 3 laptops",
        "Respaldado por NMCITRA.org y nuestro calendario compartido en Luma"
      ],
      ctaText: "Co-organizar el nodo de El Paso →",
      ctaHref: CONFIG.cohostMailto
    },
    cjz: {
      badgeClass: "status-badge future",
      badgeText: "◌ PRÓXIMO NODO PRESENCIAL · EN LÍNEA HOY",
      title: "Ciudad Juárez, Chihuahua",
      summary:
        "La comunidad de Juárez participa hoy en línea sin filas en el puente. El nodo presencial se activa con co-anfitriones locales.",
      bullets: [
        "Comparte consejos, trucos y tutoriales en español o inglés desde hoy",
        "Abierto a estudiantes y profesionales de UACJ, ITCJ, Tec de Monterrey e independientes",
        "Para encender Cd. Juárez: 2 co-organizadores locales + 1 mesa abierta"
      ],
      ctaText: "Co-organizar el nodo de Cd. Juárez →",
      ctaHref: CONFIG.cohostMailto
    }
  }
};

const I18N = {
  en: {
    nav_event: "Jan 6 Meetup",
    nav_nodes: "3-City Map",
    nav_rsvp: "RSVP ↗",
    hero_title: "Build Real Projects With Any AI Tool.",
    hero_lead:
      "Tips, tricks, and practical how-tos from beginners to advanced. Free and open across the Borderlands.",
    hero_cta_primary: "RSVP Free · Jan 6 at NMSU ↗",
    s1_eyebrow: "Session #01 · Las Cruces",
    s1_heading: "Jan 6 Kickoff at NMSU",
    map_eyebrow: "Three Cities · Async + Local",
    map_heading: "Three Dots on the Map. One Lit Today.",
    map_desc:
      "We collaborate online every week in the ChileSec Community Slack (alongside sister group Claude Code ABQ) and meet in person as each city lights up.",
    tools_eyebrow: "Any AI Tool · All Levels",
    tools_heading: "Bring Whatever You Build With"
  },
  es: {
    nav_event: "Reunión 6 Ene",
    nav_nodes: "Mapa 3 Ciudades",
    nav_rsvp: "Registro ↗",
    hero_title: "Construye Proyectos Reales Con Cualquier Herramienta de IA.",
    hero_lead:
      "Consejos, trucos y guías prácticas desde principiantes hasta avanzados. Gratuito y abierto en toda la frontera.",
    hero_cta_primary: "Registro Gratis · 6 Ene en NMSU ↗",
    s1_eyebrow: "Sesión #01 · Las Cruces",
    s1_heading: "Inicio el 6 de Enero en NMSU",
    map_eyebrow: "Tres Ciudades · En Línea y Local",
    map_heading: "Tres Puntos en el Mapa. Uno Encendido Hoy.",
    map_desc:
      "Colaboramos cada semana en ChileSec Slack (junto a Claude Code ABQ) y nos reunimos en persona conforme cada ciudad se activa.",
    tools_eyebrow: "Cualquier Herramienta de IA · Todos los Niveles",
    tools_heading: "Trae la Herramienta con la que Construyes"
  }
};

let currentLang = "en";
let currentNode = "lc";

function renderNode() {
  const data = NODE_DATA[currentLang][currentNode];
  if (!data) return;

  const badge = document.getElementById("nodeBadge");
  const title = document.getElementById("nodeTitle");
  const summary = document.getElementById("nodeSummary");
  const bullets = document.getElementById("nodeBullets");
  const cta = document.getElementById("nodeCta");

  badge.className = data.badgeClass;
  badge.textContent = data.badgeText;
  title.textContent = data.title;
  summary.textContent = data.summary;
  bullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
  cta.textContent = data.ctaText;
  cta.setAttribute("href", data.ctaHref);
  if (data.ctaHref.startsWith("mailto:")) {
    cta.removeAttribute("target");
  } else {
    cta.setAttribute("target", "_blank");
  }

  document.querySelectorAll(".node-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-select-node") === currentNode);
  });
}

function renderLang() {
  document.documentElement.lang = currentLang;
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  renderNode();
}

function downloadSession01Ics() {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//NMCITRA.org//Borderlands Code Builders//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:bcb-session-01-20270106@nmcitra.org",
    "DTSTAMP:20261214T030000Z",
    "DTSTART:20270106T230000Z",
    "DTEND:20270107T010000Z",
    "SUMMARY:Borderlands Code Builders #01: Build Real Projects with Any AI Tool",
    "LOCATION:NMSU Hardman & Jacobs Building Room 206\\, 2902 McFie Circle\\, Las Cruces\\, NM 88003",
    "DESCRIPTION:Hosted by NMCITRA.org. Tips\\, tricks\\, and practical how-tos for building with any AI tool — beginners to advanced. RSVP & updates: https://lu.ma/pgav3n52",
    "URL:https://lu.ma/pgav3n52",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "borderlands-code-builders-01.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-select-node]").forEach((el) => {
    el.addEventListener("click", () => {
      currentNode = el.getAttribute("data-select-node");
      renderNode();
      const panel = document.getElementById("nodeDetailPanel");
      if (el.closest(".hero") && panel) {
        panel.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "es" : "en";
      renderLang();
    });
  }

  const icsBtn = document.getElementById("downloadIcsBtn");
  if (icsBtn) {
    icsBtn.addEventListener("click", downloadSession01Ics);
  }
});
