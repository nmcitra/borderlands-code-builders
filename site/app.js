const STORAGE_KEY = "bcb_lang";

const I18N = {
  en: {
    status_text: "Next meetup is Jan. 6, 2027",
    status_rsvp: "RSVP",
    nav_meetups: "Meetups",
    nav_locations: "Locations",
    nav_about: "About",
    nav_rsvp: "RSVP ↗",
    hero_title: "Build Real Projects With Any AI Tool.",
    hero_lead:
      "Walk away with practical AI tips, working workflows, and local builders to trade notes with. Free for first-time beginners and experienced developers alike.",
    hero_cta_primary: "RSVP Free · Jan 6 at NMSU ↗",
    s1_eyebrow: "Next Meetup · Las Cruces",
    s1_heading: "Jan. 6 Kickoff at NMSU",
    s1_card_title: "Build Real Projects with Any AI Tool",
    prep_eyebrow: "Before You Arrive",
    prep_heading: "Best Ways to Prepare",
    prep_note: "All Optional · Free Tiers Welcome",
    prep_1_title: "Free GitHub Account",
    prep_1_desc:
      "Sign up at github.com so you can grab starter kits, save shared notes, and submit tips or demos.",
    prep_2_title: "Any AI Tool Account",
    prep_2_desc:
      "Free accounts are completely fine. Log into Claude, ChatGPT, Gemini, Manus, Copilot, Cursor, or a local model.",
    prep_3_title: "Laptop & Charger",
    prep_3_desc:
      "Bring whatever machine you like to build on. Browser-only works great, or bring your preferred code editor.",
    prep_4_title: "One Small Idea to Try",
    prep_4_desc:
      "A quick script, simple webpage, workflow, or half-finished project you want to build or speed up.",
    tools_eyebrow: "Any AI Tool · All Levels",
    tools_heading: "Bring Whatever You Build With",
    compact_title: "Local Tables + Shared GitHub Hub",
    compact_desc:
      "Hands-on campus sessions backed by shared notes, starter kits, and demo proposals on GitHub alongside sister group Claude Code ABQ. Our local chat invite is shared in person during meetups.",
    about_eyebrow: "About",
    about_heading: "Honest Building, Zero Vendor Lock-In",
    about_body:
      "Borderlands Code Builders brings students, working developers, small-business owners, and curious newcomers around the same table to share what actually works with AI tools and what breaks. No slideware, no sales pitches, and no loyalty to a single company's tool or any particular product.",
    loc_title: "Locations & Regional Chapters",
    loc_lead:
      "Open to builders across Las Cruces, the Borderlands, and anywhere else in New Mexico, West Texas, or Arizona through our shared GitHub hub, virtual sessions, and active local tables."
  },
  es: {
    status_text: "Próxima reunión: 6 de ene. de 2027",
    status_rsvp: "Registro",
    nav_meetups: "Reuniones",
    nav_locations: "Ubicaciones",
    nav_about: "Acerca de",
    nav_rsvp: "Registro ↗",
    hero_title: "Construye Proyectos Reales Con Cualquier Herramienta de IA.",
    hero_lead:
      "Llévate consejos prácticos de IA, flujos de trabajo reales y vecinos con quienes compartir trucos. Gratis para principiantes y desarrolladores con experiencia.",
    hero_cta_primary: "Registro Gratis · 6 Ene en NMSU ↗",
    s1_eyebrow: "Próxima Reunión · Las Cruces",
    s1_heading: "Inicio el 6 de Enero en NMSU",
    s1_card_title: "Construye Proyectos Reales con Cualquier Herramienta de IA",
    prep_eyebrow: "Antes de Llegar",
    prep_heading: "Cómo Prepararte Mejor",
    prep_note: "Todo Opcional · Cuentas Gratis Bienvenidas",
    prep_1_title: "Cuenta Gratis de GitHub",
    prep_1_desc:
      "Crea una cuenta en github.com para descargar guías base, guardar notas compartidas y proponer demos.",
    prep_2_title: "Cuenta en Cualquier IA",
    prep_2_desc:
      "Las cuentas gratuitas funcionan perfecto. Entra a Claude, ChatGPT, Gemini, Manus, Copilot, Cursor o un modelo local.",
    prep_3_title: "Laptop y Cargador",
    prep_3_desc:
      "Trae el equipo con el que construyas. Solo el navegador funciona bien, o trae tu editor de código favorito.",
    prep_4_title: "Una Idea Pequeña",
    prep_4_desc:
      "Un script corto, página sencilla, flujo de trabajo o proyecto a medias que quieras avanzar.",
    tools_eyebrow: "Cualquier Herramienta de IA · Todos los Niveles",
    tools_heading: "Trae la Herramienta con la que Construyes",
    compact_title: "Mesas Locales + Repositorio en GitHub",
    compact_desc:
      "Sesiones prácticas en el campus combinadas con guías, demos y consejos abiertos en GitHub junto a Claude Code ABQ. La invitación al chat local se comparte en persona durante las reuniones.",
    about_eyebrow: "Acerca de",
    about_heading: "Práctica Honesta, Sin Ataduras a Una Marca",
    about_body:
      "Borderlands Code Builders reúne a estudiantes, desarrolladores, emprendedores y personas curiosas en la misma mesa para compartir lo que realmente funciona con herramientas de IA y lo que falla. Sin ventas ni lealtad a la herramienta de una sola empresa ni a ningún producto en particular.",
    loc_title: "Ubicaciones y Capítulos Regionales",
    loc_lead:
      "Abierto a constructores en Las Cruces, la región fronteriza y cualquier lugar de Nuevo México, el oeste de Texas o Arizona mediante nuestro repositorio en GitHub, sesiones virtuales y mesas locales activas."
  }
};

function readSavedLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "es" || saved === "en" ? saved : "en";
  } catch {
    return "en";
  }
}

function saveLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors in private browsing modes
  }
}

let currentLang = readSavedLang();

function renderLang() {
  document.documentElement.lang = currentLang;
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.setAttribute("aria-pressed", String(currentLang === "es"));
  }
}

function downloadSession01Ics() {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Borderlands Code Builders//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:bcb-session-01-20270106@borderlandscode.org",
    "DTSTAMP:20261214T030000Z",
    "DTSTART:20270106T230000Z",
    "DTEND:20270107T010000Z",
    "SUMMARY:Borderlands Code Builders #01: Build Real Projects with Any AI Tool",
    "LOCATION:NMSU Hardman & Jacobs Undergraduate Learning Center\\, Room 206\\, 2902 McFie Circle\\, Las Cruces\\, NM 88003",
    "DESCRIPTION:Practical tips\\, live walkthroughs\\, and honest comparisons for building with any AI tool. Beginners to advanced. RSVP: https://lu.ma/pgav3n52",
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
  renderLang();

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "es" : "en";
      saveLang(currentLang);
      renderLang();
    });
  }

  const icsBtn = document.getElementById("downloadIcsBtn");
  if (icsBtn) {
    icsBtn.addEventListener("click", downloadSession01Ics);
  }
});
