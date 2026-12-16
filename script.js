/* =========================================================
   EDIT YOUR CONTENT HERE
   ========================================================= */

// 1. PHOTOGRAPHY — put your own photos in the /images folder and
//    change `src` to e.g. "images/my-photo.jpg".
const PHOTOS = [
  { src: "https://picsum.photos/seed/tp1/900/1200", title: "First Light",       place: "Sahyadri · 2025",   cat: "landscape" },
  { src: "https://picsum.photos/seed/tp2/900/650",  title: "Monsoon Crossing",  place: "Mumbai · 2025",     cat: "street" },
  { src: "https://picsum.photos/seed/tp3/900/1100", title: "Still Waters",      place: "Konkan · 2024",     cat: "landscape" },
  { src: "https://picsum.photos/seed/tp4/900/900",  title: "Old City Lines",    place: "Pune · 2024",       cat: "architecture" },
  { src: "https://picsum.photos/seed/tp5/900/1250", title: "The Watchmaker",    place: "Portrait · 2024",   cat: "portrait" },
  { src: "https://picsum.photos/seed/tp6/900/600",  title: "Golden Hour Market",place: "Nashik · 2023",     cat: "street" },
  { src: "https://picsum.photos/seed/tp7/900/1150", title: "Concrete & Sky",    place: "Bengaluru · 2023",  cat: "architecture" },
  { src: "https://picsum.photos/seed/tp8/900/700",  title: "Fog Valley",        place: "Lonavala · 2023",   cat: "landscape" },
  { src: "https://picsum.photos/seed/tp9/900/1000", title: "Grandmother",       place: "Portrait · 2022",   cat: "portrait" },
];

// 2. ENGINEERING PROJECTS — your IT / software work.
//    Leave `github` or `live` as "" to hide that link.
const PROJECTS = [
  {
    type: "AIOps · Event management",
    title: "Intelligent Event Automation",
    desc: "AIOps solution on Digitate ignio covering event correlation, alert-driven incident triage, root-cause analysis and automated remediation for business-critical IT operations. Reached up to 25% event-management automation.",
    stack: ["Digitate ignio", "ServiceNow ITOM", "Python"],
    github: "",
    live: "",
  },
  {
    type: "Integration · Monitoring",
    title: "Monitoring-to-Remediation Workflows",
    desc: "Event-driven orchestration that connects ServiceNow ITSM/ITOM, Dynatrace and Grafana over REST APIs to diagnose and fix incidents automatically and improve operational visibility.",
    stack: ["REST APIs", "Dynatrace", "Grafana", "ServiceNow"],
    github: "",
    live: "",
  },
  {
    type: "Reusable components",
    title: "Automation & API Toolkit",
    desc: "A library of reusable automation and API components that connect enterprise applications with AI capabilities, tested with Postman and RestAssured before every release.",
    stack: ["Python", "Bash", "PowerShell", "Groovy"],
    github: "",
    live: "",
  },
  {
    type: "Web platform",
    title: "SMB CRM Platform",
    desc: "Led development of a customer-facing CRM platform used by 100+ small and mid-sized businesses, backed by RESTful Java microservices.",
    stack: ["Angular", "Java", "Spring Boot", "SQL Server"],
    github: "",
    live: "",
  },
];

// 3. TOOLKIT — skills on one side, camera gear on the other.
const TOOLKIT = {
  code: {
    "AIOps & ITOM": ["Digitate ignio", "ServiceNow ITSM/ITOM", "Event Correlation", "RCA", "Auto-remediation"],
    "Languages & scripting": ["Python", "Java 11", "Spring Boot", "Groovy", "Bash", "PowerShell", "Angular", "SQL"],
    "Cloud, DevOps & monitoring": ["Azure", "AWS", "Docker", "Kubernetes", "Jenkins", "Dynatrace", "Grafana", "Splunk"],
    "APIs & testing": ["REST", "Postman", "RestAssured", "JUnit", "Mockito", "Cucumber BDD"],
  },
  lens: {
    "Camera": ["Your camera body"],
    "Lenses": ["35mm f/1.8", "70–200mm"],
    "Editing": ["Lightroom", "Photoshop"],
  },
};

// 4. WORK EXPERIENCE — newest first.
const EXPERIENCE = [
  {
    date: "Oct 2023 — Jun 2026",
    role: "Automation Engineer",
    company: "Tata Consultancy Services (Digitate) · Mumbai",
    points: [
      "Designed AIOps, ITOM and intelligent-automation solutions on Digitate ignio — event correlation, incident triage, RCA and auto-remediation — reaching up to 25% event-management automation.",
      "Built event-driven workflows integrating ServiceNow ITSM/ITOM, Dynatrace and Grafana through REST APIs.",
      "Led 5+ enterprise automation implementations end to end: requirements, solution design, POC, integration, testing, deployment and production support.",
      "Built business cases and ROI assessments showing 25–40% potential ROI from automation initiatives.",
    ],
    tags: ["Digitate ignio", "ServiceNow", "Python", "Groovy", "Dynatrace"],
  },
  {
    date: "Oct 2019 — Sep 2023",
    role: "Product Engineer",
    company: "Tata Consultancy Services · Mumbai",
    points: [
      "Designed RESTful APIs and microservices in Java and Spring Boot for data ingestion, validation, transformation and publishing.",
      "Led development of a CRM platform on Angular, Java and Spring Boot serving 100+ SMB clients.",
      "Ran SQL-based data validation and ETL with SQL Server and Pentaho.",
      "Improved reliability through unit, functional and security testing, performance tuning and code reviews in Agile/Scrum teams.",
    ],
    tags: ["Java", "Spring Boot", "Angular", "SQL Server", "Pentaho"],
  },
  {
    date: "Alongside",
    role: "Photographer",
    company: "Independent · @visualsbytanvesh",
    points: [
      "Landscape, street and portrait photography around Mumbai and on the road.",
      "Open to portrait sessions and photo collaborations.",
    ],
    tags: ["Landscape", "Street", "Portrait"],
  },
];

// 4b. EDUCATION & CERTIFICATIONS
const EDUCATION = [
  { title: "M.Sc. Information Technology", where: "University of Mumbai (CDOE)", when: "2024 — 2026 (expected)", note: "CGPA 7.6" },
  { title: "B.Sc. Information Technology", where: "Jai Hind College, University of Mumbai", when: "2016 — 2019", note: "CGPA 9.0" },
];
const CERTIFICATIONS = [
  "Microsoft Certified: Azure Fundamentals (AZ-900)",
  "Microsoft Technology Associate: Security Fundamentals",
  "NPTEL — Project Management",
];

// 5. SOCIAL MEDIA & CONTACT — delete any entry you don't use.
const SOCIALS = [
  { name: "Instagram", handle: "@visualsbytanvesh",        url: "https://instagram.com/visualsbytanvesh", icon: "instagram" },
  { name: "LinkedIn",  handle: "in/tanveshpatil",          url: "https://linkedin.com/in/tanveshpatil",   icon: "linkedin" },
  { name: "GitHub",    handle: "@tanvesh1234",             url: "https://github.com/tanvesh1234",         icon: "github" },
  { name: "Email",     handle: "tanveshpatil45@gmail.com", url: "mailto:tanveshpatil45@gmail.com",        icon: "mail" },
  { name: "Phone",     handle: "+91-9870930011",           url: "tel:+919870930011",                      icon: "phone" },
];

// 6. QUOTES — one is picked per calendar day, so everyone sees the same
//    quote today and a new one tomorrow. Add as many as you like.
const QUOTES = [
  ["Photography is the story I fail to put into words.", "Destin Sparks"],
  ["The best camera is the one that's with you.", "Chase Jarvis"],
  ["Light makes photography. Embrace light.", "George Eastman"],
  ["Done is better than perfect.", "Sheryl Sandberg"],
  ["Simplicity is the ultimate sophistication.", "Leonardo da Vinci"],
  ["What we do in life echoes in eternity.", "Marcus Aurelius"],
  ["Look and think before opening the shutter.", "Yousuf Karsh"],
  ["Stay hungry, stay foolish.", "Stewart Brand"],
  ["The earth has music for those who listen.", "George Santayana"],
  ["Well done is better than well said.", "Benjamin Franklin"],
  ["To see, we must forget the name of the thing we are looking at.", "Claude Monet"],
  ["Quality is not an act, it is a habit.", "Will Durant"],
  ["In the middle of difficulty lies opportunity.", "Albert Einstein"],
  ["You don't take a photograph, you make it.", "Ansel Adams"],
  ["First, solve the problem. Then, write the code.", "John Johnson"],
  ["Simplicity is prerequisite for reliability.", "Edsger Dijkstra"],
  ["Make it work, make it right, make it fast.", "Kent Beck"],
  ["Programs must be written for people to read.", "Harold Abelson"],
];

// 7. HERO TERMINAL — the little code snippet typed on the right half.
const TERMINAL = [
  ["c", "// tanvesh.config.js"],
  ["", "const "], ["k", "tanvesh"], ["", " = {\n"],
  ["", "  role: "], ["s", "'Automation Engineer'"], ["", ",\n"],
  ["", "  years: "], ["k", "6"], ["", ",\n"],
  ["", "  builds: ["], ["s", "'AIOps'"], ["", ", "], ["s", "'ITOM'"], ["", ", "], ["s", "'APIs'"], ["", "],\n"],
  ["", "  exploring: ["], ["s", "'GenAI'"], ["", ", "], ["s", "'Agentic AI'"], ["", "],\n"],
  ["", "  alsoA: "], ["s", "'Photographer'"], ["", ",\n"],
  ["", "  basedIn: "], ["s", "'Mumbai'"], ["", ",\n};"],
];

/* =========================================================
   CODE BELOW — no need to edit
   ========================================================= */

const ICONS = {
  instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/>',
  linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>',
  github: '<path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/>',
  x: '<path d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.3h7l4.8 6.4 5.6-6.4zm-1.2 17.9h1.9L7 4.2H5l12 16z"/>',
  phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/>',
  mail: '<path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v.5l10 6.3 10-6.3V6H2zm20 2.9-10 6.3L2 8.9V18h20V8.9z"/>',
};

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---- Gallery ----
const gallery = $("#gallery");
gallery.innerHTML = PHOTOS.map((p, i) => `
  <figure class="card" data-cat="${p.cat}" data-i="${i}" tabindex="0">
    <div class="frame"><img src="${p.src}" alt="${esc(p.title)} — ${esc(p.place)}" loading="lazy"></div>
    <figcaption><h3>${esc(p.title)}</h3><span>${esc(p.place)}</span></figcaption>
  </figure>`).join("");

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".card").forEach((c) => io.observe(c));

// Filters
document.querySelectorAll(".filters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".card").forEach((c) => {
      c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f);
      c.classList.add("visible");
    });
  });
});

// ---- Lightbox ----
const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let current = 0;
const visibleIdx = () => [...document.querySelectorAll(".card:not(.hide)")].map((c) => +c.dataset.i);
function openLb(i) {
  current = i;
  const p = PHOTOS[i];
  lbImg.src = p.src; lbImg.alt = `${p.title} — ${p.place}`;
  lbCap.textContent = `${p.title} · ${p.place}`;
  lb.hidden = false; document.body.style.overflow = "hidden";
}
function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
function step(d) { const v = visibleIdx(); openLb(v[(v.indexOf(current) + d + v.length) % v.length]); }
gallery.addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) openLb(+c.dataset.i); });
gallery.addEventListener("keydown", (e) => { const c = e.target.closest(".card"); if (c && e.key === "Enter") openLb(+c.dataset.i); });
$(".lb-close").onclick = closeLb;
$(".lb-prev").onclick = () => step(-1);
$(".lb-next").onclick = () => step(1);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

// ---- Hero terminal (typed effect) ----
(function typeTerminal() {
  const el = $("#typed");
  TERMINAL[0][1] += "\n"; // newline after the comment line
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const render = (n) => {
    let left = n, html = "";
    for (const [cls, text] of TERMINAL) {
      if (left <= 0) break;
      const part = text.slice(0, left); left -= part.length;
      html += cls ? `<span class="${cls}">${esc(part)}</span>` : esc(part);
    }
    el.innerHTML = html;
  };
  const total = TERMINAL.reduce((n, [, t]) => n + t.length, 0);
  if (reduce) return render(total);
  let i = 0;
  const tick = () => { render(++i); if (i < total) setTimeout(tick, 22 + Math.random() * 40); };
  setTimeout(tick, 600);
})();

// ---- Projects ----
$("#projectList").innerHTML = PROJECTS.map((p, i) => `
  <article class="project">
    <div class="project-top">
      <span class="mono">${String(i + 1).padStart(2, "0")}</span>
      <span class="project-type">${esc(p.type)}</span>
    </div>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.desc)}</p>
    <div class="stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
    ${(p.github || p.live) ? `<div class="project-links">
      ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
      ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live site ↗</a>` : ""}
    </div>` : ""}
  </article>`).join("");

// ---- Toolkit ----
const kitHTML = (groups) => Object.entries(groups).map(([name, items]) => `
  <div class="kit-group"><h4>${esc(name)}</h4>
    <div class="chips">${items.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
  </div>`).join("");
$("#kitCode").innerHTML = kitHTML(TOOLKIT.code);
$("#kitLens").innerHTML = kitHTML(TOOLKIT.lens);

// ---- Experience ----
$("#timeline").innerHTML = EXPERIENCE.map((j) => `
  <li class="job">
    <div class="job-date">${esc(j.date)}</div>
    <div>
      <h3>${esc(j.role)}</h3>
      <p class="company">${esc(j.company)}</p>
      <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      <div class="tags">${j.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    </div>
  </li>`).join("");

// ---- Education & certifications ----
$("#eduList").innerHTML = EDUCATION.map((e) => `
  <li><span class="mono">${esc(e.when)}</span><strong>${esc(e.title)}</strong><small>${esc(e.where)} · ${esc(e.note)}</small></li>`).join("");
$("#certList").innerHTML = CERTIFICATIONS.map((c) => `<li><strong>${esc(c)}</strong></li>`).join("");

// ---- Socials ----
$("#socials").innerHTML = SOCIALS.map((s) => `
  <li><a href="${s.url}"${/^(mailto|tel):/.test(s.url) ? "" : ' target="_blank" rel="noopener"'}>
    <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.icon] || ""}</svg>
    <span><strong>${esc(s.name)}</strong><small>${esc(s.handle)}</small></span>
  </a></li>`).join("");

// ---- Quote of the day ----
const today = new Date();
const dayNumber = Math.floor((Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
const [quote, author] = QUOTES[dayNumber % QUOTES.length];
$("#noteQuote").textContent = `“${quote}”`;
$("#noteAuthor").textContent = `— ${author}`;

const note = $("#note"), noteToggle = $("#noteToggle");
function setNoteMin(min) {
  note.classList.toggle("min", min);
  noteToggle.textContent = min ? "+" : "–";
  noteToggle.setAttribute("aria-label", min ? "Show quote" : "Minimise quote");
  try { localStorage.setItem("noteMin", min ? "1" : "0"); } catch {}
}
let savedMin = null;
try { savedMin = localStorage.getItem("noteMin"); } catch {}
// Phones start minimised (the note would cover content); otherwise respect the visitor's last choice.
if (savedMin === "1" || (savedMin === null && window.innerWidth < 760)) {
  note.classList.add("min"); noteToggle.textContent = "+"; noteToggle.setAttribute("aria-label", "Show quote");
}
noteToggle.addEventListener("click", (e) => { e.stopPropagation(); setNoteMin(!note.classList.contains("min")); });
note.addEventListener("click", () => { if (note.classList.contains("min")) setNoteMin(false); });

// ---- Header & menu ----
const header = $(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

const toggle = $(".menu-toggle"), nav = $("#nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
  header.classList.add("scrolled");
});
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); } });

$("#year").textContent = today.getFullYear();
