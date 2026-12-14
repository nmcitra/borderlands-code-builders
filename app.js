// Configuration: swap SLACK_INVITE_URL anytime if you want a direct public ChileSec invite link.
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
        "Dot #1 is live. Hosted by NMCITRA.org with in-person tips, tricks, and how-to sessions on the NMSU campus plus ongoing async collaboration in ChileSec Slack.",
      bullets: [
        "Session #01: Wed, Jan 6, 2027 (4:00–6:00 PM MST) at NMSU Hardman & Jacobs Bldg, Room 206",
        "All skill levels welcome: NMSU & DACC students, working devs, researchers, and first-time builders",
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
        "El Paso builders participate today in our ChileSec Slack channel and virtual how-to calls. Local in-person table sessions flip from grey to green as El Paso co-stewards step forward.",
      bullets: [
        "Join async tip exchanges and virtual tool comparisons right now with zero I-10 drive",
        "How to light up El Paso: 2 local co-stewards + 1 welcoming room (UTEP, EPCC, library, or coworking) + 3 laptops",
        "Backed by NMCITRA.org's playbook, Luma calendar, and shared community hallway"
      ],
      ctaText: "Raise Your Hand to Co-Host El Paso →",
      ctaHref: CONFIG.cohostMailto
    },
    cjz: {
      badgeClass: "status-badge future",
      badgeText: "◌ FUTURE IN-PERSON NODE · ONLINE TODAY",
      title: "Ciudad Juárez, Chihuahua",
      summary:
        "Async-first collaboration means builders across Juárez join every tip thread and virtual session without bridge waits. Local tabletop sessions light up when Juárez co-hosts step up.",
      bullets: [
        "Collaborate in English or Spanish across async how-to threads and shared repos today",
        "Welcome to builders across UACJ, ITCJ, Tec de Monterrey, industry, and independent makers",
        "How to light up Cd. Juárez: 2 local co-stewards + 1 public table + shared Borderlands banner"
      ],
      ctaText: "Raise Your Hand to Co-Host Cd. Juárez →",
      ctaHref: CONFIG.cohostMailto
    }
  },
  es: {
    lc: {
      badgeClass: "status-badge live",
      badgeText: "● NODO ACTIVO · ORGANIZADO POR NMCITRA.ORG",
      title: "Las Cruces, Nuevo México",
      summary:
        "El Punto #1 está activo. Organizado por NMCITRA.org con sesiones prácticas presenciales en el campus de NMSU y colaboración asíncrona en el Slack de ChileSec.",
      bullets: [
        "Sesión #01: Miércoles 6 de enero de 2027 (4:00–6:00 PM MST) en NMSU Hardman & Jacobs, Salón 206",
        "Todos los niveles: estudiantes, desarrolladores, investigadores y principiantes curiosos",
        "Conectado con nuestra comunidad hermana Claude Code ABQ en ChileSec Slack"
      ],
      ctaText: "Confirmar asistencia en Luma ↗",
      ctaHref: CONFIG.session01Url
    },
    ep: {
      badgeClass: "status-badge future",
      badgeText: "◌ PRÓXIMO NODO PRESENCIAL · ACTIVO EN LÍNEA HOY",
      title: "El Paso, Texas",
      summary:
        "Constructores de El Paso ya participan en línea en ChileSec Slack y sesiones virtuales. Las mesas presenciales se encenderán con co-organizadores locales.",
      bullets: [
        "Participa hoy en guías prácticas y sesiones virtuales sin manejar por la I-10",
        "Cómo encender El Paso: 2 co-organizadores locales + 1 espacio abierto (UTEP, EPCC, biblioteca o coworking) + 3 laptops",
        "Respaldado por NMCITRA.org y nuestro calendario compartido en Luma"
      ],
      ctaText: "Quiero co-organizar el nodo de El Paso →",
      ctaHref: CONFIG.cohostMailto
    },
    cjz: {
      badgeClass: "status-badge future",
      badgeText: "◌ PRÓXIMO NODO PRESENCIAL · ACTIVO EN LÍNEA HOY",
      title: "Ciudad Juárez, Chihuahua",
      summary:
        "Gracias al formato asíncrono y virtual, la comunidad de Juárez participa hoy sin filas en el puente. El nodo presencial se activa cuando co-anfitriones locales levanten la mano.",
      bullets: [
        "Comparte consejos, trucos y tutoriales en español o inglés desde hoy",
        "Abierto a estudiantes y profesionales de UACJ, ITCJ, Tec de Monterrey, industria y creadores independientes",
        "Cómo encender Cd. Juárez: 2 co-organizadores locales + 1 mesa abierta a la comunidad"
      ],
      ctaText: "Quiero co-organizar el nodo de Cd. Juárez →",
      ctaHref: CONFIG.cohostMailto
    }
  }
};

const I18N = {
  en: {
    nav_nodes: "3-City Map",
    nav_event: "Jan 6 Kickoff",
    nav_tools: "Any AI Tool",
    nav_async: "Async Slack",
    nav_host: "NMCITRA",
    nav_rsvp: "RSVP on Luma ↗",
    hero_eyebrow: "Hosted by NMCITRA.org · Beginners to Advanced · Free Community Effort",
    hero_title: "Build Real Projects With Any AI Tool.",
    hero_lead:
      "Neighbors across the Borderlands trading tips, tricks, and practical how-tos for building software with AI. First-time builders sit alongside working engineers. Zero sales pitches, zero vendor lock-in.",
    hero_cta_primary: "Join Session #01 · Jan 6 at NMSU",
    hero_cta_luma: "Subscribe on Luma ↗",
    s1_eyebrow: "Session #01 · Dot #1 Lights Up at NMSU",
    s1_heading: "Kickoff Meetup in Las Cruces",
    s1_desc:
      "Hosted by NMCITRA.org on the New Mexico State University campus. Bring a laptop to follow along or show a tip, or walk in with your questions and see how builders use AI tools step by step.",
    map_eyebrow: "Three Cities · One Corridor · Honest Scale",
    map_heading: "Three Dots on the Map. One Lit Today.",
    map_desc:
      "We run online and asynchronously across the entire Paso del Norte region right now, and host in-person table sessions in cities with active local stewards. Click any city node below.",
    tools_eyebrow: "Zero Vendor Allegiance · Plain English",
    tools_heading: 'What "Any AI Tool" Means in Practice',
    tools_desc:
      "AI tools change every month, so locking a community to one company shuts people out. Bring whichever tool fits your budget and comfort level, and compare notes openly.",
    rhythm_eyebrow: "Async by Default · In-Person When Lit",
    rhythm_heading: "Built Across ChileSec Slack & Local Tables",
    rhythm_desc:
      "Nobody gets shut out by an I-10 night drive or a wait at the international bridge. Most of our learning happens asynchronously all month, backed by virtual calls and local meetups."
  },
  es: {
    nav_nodes: "Mapa 3 Ciudades",
    nav_event: "6 Ene · Inicio",
    nav_tools: "Cualquier IA",
    nav_async: "Slack Asíncrono",
    nav_host: "NMCITRA",
    nav_rsvp: "Registro en Luma ↗",
    hero_eyebrow: "Organizado por NMCITRA.org · Principiantes a Avanzados · Comunidad Gratuita",
    hero_title: "Construye Proyectos Reales Con Cualquier Herramienta de IA.",
    hero_lead:
      "Vecinos de toda la región fronteriza compartiendo consejos, trucos y guías prácticas para crear software con IA. Principiantes aprenden junto a ingenieros con experiencia. Sin ventas ni ataduras a una sola marca.",
    hero_cta_primary: "Sesión #01 · 6 de Enero en NMSU",
    hero_cta_luma: "Suscribirse en Luma ↗",
    s1_eyebrow: "Sesión #01 · Se Enciende el Punto #1 en NMSU",
    s1_heading: "Primera Reunión en Las Cruces",
    s1_desc:
      "Organizado por NMCITRA.org en el campus de New Mexico State University. Trae tu laptop para practicar o mostrar un truco, o ven con tus preguntas para aprender paso a paso.",
    map_eyebrow: "Tres Ciudades · Un Corredor · Escala Honesta",
    map_heading: "Tres Puntos en el Mapa. Uno Encendido Hoy.",
    map_desc:
      "Colaboramos en línea de forma asíncrona en toda la región Paso del Norte hoy mismo, y abrimos sesiones presenciales conforme cada ciudad suma co-organizadores locales.",
    tools_eyebrow: "Sin Ataduras de Marca · Lenguaje Claro",
    tools_heading: 'Qué Significa "Cualquier Herramienta de IA"',
    tools_desc:
      "Las herramientas cambian cada mes. Trae la plataforma que mejor se ajuste a ti y comparemos resultados reales lado a lado.",
    rhythm_eyebrow: "Asíncrono por Defecto · Presencial en Nodos Activos",
    rhythm_heading: "Conectados en ChileSec Slack y Mesas Locales",
    rhythm_desc:
      "Nadie queda fuera por el tráfico en la I-10 ni por las filas del puente internacional. Aprendemos juntos todo el mes en Slack, llamadas virtuales y mesas locales."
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
  // Wed Jan 6, 2027 4:00 PM - 6:00 PM MST (UTC-7 => 23:00Z to Jan 7 01:00Z)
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
