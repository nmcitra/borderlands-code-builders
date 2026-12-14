const I18N = {
  en: {
    nav_event: "Jan 6 Meetup",
    nav_locations: "Locations",
    nav_rsvp: "RSVP ↗",
    hero_title: "Build Real Projects With Any AI Tool.",
    hero_lead:
      "Tips, tricks, and practical how-tos from beginners to advanced. Free community meetups in Las Cruces and online.",
    hero_cta_primary: "RSVP Free · Jan 6 at NMSU ↗",
    s1_eyebrow: "Session #01 · Las Cruces",
    s1_heading: "Jan 6 Kickoff at NMSU",
    s1_card_title: "Build Real Projects with Any AI Tool",
    tools_eyebrow: "Any AI Tool · All Levels",
    tools_heading: "Bring Whatever You Build With",
    compact_title: "Local Tables + Year-Round ChileSec Slack",
    compact_desc:
      "We pair hands-on campus sessions with daily tips and how-to threads in the ChileSec Community Slack alongside sister group Claude Code ABQ. Your Slack invite arrives automatically when you RSVP on Luma.",
    loc_title: "Locations & Regional Chapters",
    loc_lead:
      "Online collaboration spans the entire Borderlands today in the ChileSec Community Slack, with in-person tables hosted where local co-stewards are active."
  },
  es: {
    nav_event: "Reunión 6 Ene",
    nav_locations: "Ubicaciones",
    nav_rsvp: "Registro ↗",
    hero_title: "Construye Proyectos Reales Con Cualquier Herramienta de IA.",
    hero_lead:
      "Consejos, trucos y guías prácticas desde principiantes hasta avanzados. Reuniones gratuitas en Las Cruces y en línea.",
    hero_cta_primary: "Registro Gratis · 6 Ene en NMSU ↗",
    s1_eyebrow: "Sesión #01 · Las Cruces",
    s1_heading: "Inicio el 6 de Enero en NMSU",
    s1_card_title: "Construye Proyectos Reales con Cualquier Herramienta de IA",
    tools_eyebrow: "Cualquier Herramienta de IA · Todos los Niveles",
    tools_heading: "Trae la Herramienta con la que Construyes",
    compact_title: "Mesas Locales + Slack de ChileSec Todo el Año",
    compact_desc:
      "Combinamos sesiones prácticas en el campus con hilos diarios de consejos en el Slack de ChileSec junto a Claude Code ABQ. Recibirás la invitación a Slack automáticamente al registrarte en Luma.",
    loc_title: "Ubicaciones y Capítulos Regionales",
    loc_lead:
      "La colaboración en línea abarca toda la región fronteriza hoy en el Slack de ChileSec, con mesas presenciales donde hay co-organizadores locales activos."
  }
};

let currentLang = "en";

function renderLang() {
  document.documentElement.lang = currentLang;
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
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
