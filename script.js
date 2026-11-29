const portrait = "/images/anuj-portrait-cutout.png";
const projects = [
  {
    slug: "christmas-at-kristu-jayanti",
    title: "Christmas at Kristu Jayanti University",
    src: "/videos/moments.of.kju-11-12-2025-0001.mp4",
    id: "FILM / 001",
  },
  {
    slug: "ethnic-day",
    title: "Ethnic Day at Kristu Jayanti University",
    src: "/videos/VID_20251019132640.mp4",
    id: "FILM / 002",
  },
  {
    slug: "chamundi-hills",
    title: "Chamundi Hills",
    src: "/videos/lv_0_20260125135123.mp4",
    id: "FILM / 003",
  },
  {
    slug: "mysuru-palace",
    title: "Mysuru Palace",
    src: "/videos/lv_0_20260128174755.mp4",
    id: "FILM / 004",
  },
  {
    slug: "maha-shivaratri",
    title: "Maha Shivaratri",
    src: "/videos/lv_0_20260215205932.mp4",
    id: "FILM / 005",
  },
  {
    slug: "motocross-racing",
    title: "Motocross Racing",
    src: "/videos/motocross-racing.mp4",
    description: "Dirt-track motocross racing captured in motion.",
    id: "FILM / 006",
  },
  {
    slug: "kristu-jayanti-campus",
    title: "Glimpses of Kristu Jayanti",
    src: "/videos/kristu-jayanti-campus.mp4",
    description: "A visual look around the Kristu Jayanti campus.",
    id: "FILM / 007",
  },
  {
    slug: "campus-sports-day",
    title: "Campus Sports Highlights",
    src: "/videos/campus-sports-day.mp4",
    description: "Highlights from a campus basketball and sports event.",
    id: "FILM / 008",
  },
];
const certificates = [
  "1-800549af-7f01-4298-87d3-6cfd0c6c1317.jpg",
  "anuj-dm-3d51f6b2-e61c-4915-b4f9-0e24c8084e2e-certificate.jpg",
  "anuj-dm-a8cb24fd-8176-4af7-bf3b-77c715354000-certificate (1).jpg",
  "UC-1d1902c0-cde0-48bf-9a6c-017805e86f05 (1).jpg",
  "UC-4d5040f7-2673-4808-a48b-7dd9c909a8fd (1).jpg",
  "ANUJ+D+M_152118534-images-0.jpg",
  "25BCAA12_page-0001.jpg",
];
const certificateDetails = {
  "1-800549af-7f01-4298-87d3-6cfd0c6c1317.jpg": {
    title: "Front End Web Developer Certification",
    detail: "Infosys · Dec 31, 2025",
  },
  "ANUJ+D+M_152118534-images-0.jpg": {
    title: "Digital Engineering",
    detail: "FutureSkills Prime · NASSCOM · Oct 16, 2025",
  },
  "anuj-dm-3d51f6b2-e61c-4915-b4f9-0e24c8084e2e-certificate.jpg": {
    title: "MongoDB Database Admin Path (Self-Managed)",
    detail: "MongoDB · Dec 31, 2025",
  },
  "anuj-dm-a8cb24fd-8176-4af7-bf3b-77c715354000-certificate (1).jpg": {
    title: "Introduction to MongoDB (For Students)",
    detail: "MongoDB · Dec 30, 2025",
  },
  "UC-1d1902c0-cde0-48bf-9a6c-017805e86f05 (1).jpg": {
    title: "The Complete Git Guide: Understand and Master Git and GitHub",
    detail: "Udemy",
  },
  "UC-4d5040f7-2673-4808-a48b-7dd9c909a8fd (1).jpg": {
    title: "Node JS: Advanced Concepts",
    detail: "Udemy · Dec 31, 2025",
  },
  "25BCAA12_page-0001.jpg": {
    title: "Programming in Java",
    detail: "NPTEL · IIT Kharagpur · Jul–Oct 2026",
  },
};
const app = document.querySelector("#app");
const nav = document.querySelector(".nav-links");
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const eyebrow = (label, code) =>
  `<div class="eyebrow">${label}<span> / ${code}</span></div>`;
const pageHero = (label, code, title, lead = "") =>
  `<section class="page-hero reveal">${eyebrow(label, code)}<h1 class="page-title">${title}</h1>${lead ? `<p class="page-lead">${lead}</p>` : ""}</section>`;
function home() {
  return `<section class="hero"><div class="hero-copy reveal">${eyebrow("INDEPENDENT CREATIVE", "ANUJ DM")}<h1><span>CREATING</span><span>BEYOND THE</span><span class="accent">FRAME.</span></h1><p class="hero-description">I create cinematic visual experiences through filmmaking, cinematography, video editing and creative technology.</p><div class="actions"><a class="button button-primary" href="/works" data-link>EXPLORE WORKS <span>↗</span></a><a class="button button-secondary" href="/about" data-link>DISCOVER MY STORY</a></div></div><div class="portrait-wrap"><img src="${portrait}" alt="Portrait of Anuj DM"><span class="portrait-tag">VISUAL STORYTELLER · INDIA</span><span class="portrait-particles" aria-hidden="true"></span></div><div class="hero-bottom"><div class="availability"><i class="status-dot"></i><b>STATUS:</b> FILMMAKER · EDITOR</div><div class="bottom-line"></div><a class="scroll-cue" href="/works" data-link>SCROLL TO EXPLORE <b>⌄</b></a></div></section><section class="section intro-grid reveal"><div><span class="section-kicker">ABOUT THE CREATOR / 001</span><h2 class="section-heading">STORIES IN<br><span class="accent">MOTION.</span></h2></div><div><p class="intro-text">A filmmaker and editor studying Bachelor of Computer Applications at Kristu Jayanti University. I bring together visual storytelling and technology to make moments feel memorable.</p><div class="meta-row"><span>01 — FILMMAKING</span><span>02 — CINEMATOGRAPHY</span><span>03 — EDITING</span></div><a class="text-link" href="/about" data-link>MORE ABOUT ME ↗</a></div></section><section class="section reveal"><span class="section-kicker">VISUAL ARCHIVE / 002</span><h2 class="section-heading">SELECTED <span class="accent">WORKS.</span></h2>${projectList(projects.slice(-2))}<a class="text-link" href="/works" data-link>OPEN FULL ARCHIVE ↗</a></section>`;
}
function projectList(list) {
  return `<div class="project-list">${list.map((p) => `<a class="project-row" href="/works/${p.slug}" data-link><div class="project-media"><video src="${p.src}" muted playsinline preload="metadata" aria-label="Preview: ${esc(p.title)}"></video></div><div class="project-info"><span class="project-id">${p.id}</span><h2>${esc(p.title)}</h2><p>${esc(p.description || "Original video preserved from the existing portfolio archive.")}</p><span class="text-link">VIEW PROJECT ↗</span></div></a>`).join("")}</div>`;
}
function about() {
  return `${pageHero("PERSONAL PROFILE", "001", 'BEYOND THE<br><span class="accent">CREATIVE FRAME.</span>', "A creative practice shaped by curiosity, visual storytelling and technology.")}<section class="section about-layout"><div class="about-photo"><img src="${portrait}" alt="Anuj DM"></div><div class="bio-copy"><span class="section-kicker">THE PERSON BEHIND THE CAMERA</span><h2 class="section-heading">HELLO, I’M <span class="accent">ANUJ.</span></h2><p>I am pursuing a Bachelor of Computer Applications (BCA) at Kristu Jayanti University. I have a strong interest in technology, videography and editing.</p><p>I enjoy capturing moments, telling stories through visuals and transforming raw footage into meaningful cinematic content. My goal is to combine creativity and technology to build powerful digital storytelling experiences.</p><div class="timeline"><div><strong>EDUCATION</strong><p>Bachelor of Computer Applications · Kristu Jayanti University</p></div><div><strong>CREATIVE PRACTICE</strong><p>Filmmaking · Cinematography · Video editing</p></div><div><strong>TECHNOLOGY</strong><p>Creative development · Programming</p></div></div></div></section>`;
}
function works() {
  return `${pageHero("VISUAL ARCHIVE", "002", 'SELECTED<br><span class="accent">WORKS.</span>', "A collection of moments, places and celebrations seen through my lens. Select a film to explore.")}<section class="section">${projectList(projects)}</section>`;
}
function detail(slug) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return notFound();
  const p = projects[i],
    prev = projects[(i - 1 + projects.length) % projects.length],
    next = projects[(i + 1) % projects.length];
  const projectDescription =
    p.description ||
    "Original video preserved from the existing portfolio archive.";
  return `<section class="detail-hero">${eyebrow(p.id, "PROJECT FILE")}<h1 class="page-title">${esc(p.title).toUpperCase()}</h1><p class="page-lead">${esc(projectDescription)}</p></section><video class="detail-video" src="${p.src}" controls playsinline preload="metadata" aria-label="${esc(p.title)} film"></video><section class="detail-meta"><div><span class="section-kicker">PROJECT NOTES</span><div class="meta-row"><span>FORMAT / VIDEO</span><span>ROLE / FILMMAKING · EDITING</span></div></div><p>${esc(projectDescription)}</p></section><nav class="project-nav"><a class="text-link" href="/works/${prev.slug}" data-link>← ${esc(prev.title)}</a><a class="text-link" href="/works/${next.slug}" data-link>${esc(next.title)} →</a></nav>`;
}
function skills() {
  const groups = [
    ["FILMMAKING", ["Visual storytelling", "Storyboarding", "Production"]],
    [
      "CINEMATOGRAPHY",
      ["Camera handling", "Lighting basics", "Shot composition"],
    ],
    [
      "VIDEO EDITING",
      ["Video editing", "Motion effects", "Sound sync", "Reels editing"],
    ],
    [
      "CREATIVE DEVELOPMENT",
      ["HTML", "CSS", "JavaScript", "Web development", "Logical thinking"],
    ],
  ];
  return `${pageHero("CAPABILITIES", "003", 'TOOLS OF<br><span class="accent">THE CRAFT.</span>', "Creative and technical skills developed across visual storytelling and digital work.")}<section class="section"><div class="skill-groups">${groups.map(([name, items]) => `<details class="skill-group" open><summary>${name}</summary><ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul></details>`).join("")}</div></section>`;
}
function certs() {
  return `${pageHero("DIGITAL RECORDS", "004", 'VERIFIED<br><span class="accent">ACHIEVEMENTS.</span>', "Certificate archive. Open any record to view the original document.")}<section class="section"><div class="cert-grid">${certificates
    .map((file, i) => {
      const record = certificateDetails[file] || {
        title: `RECORD / ${String(i + 1).padStart(3, "0")}`,
        detail: "Original certificate image",
      };
      return `<button class="cert-item" data-preview="/images/${encodeURIComponent(file).replaceAll("%2F", "/")}" aria-label="Open ${esc(record.title)} certificate"><div class="cert-image"><img loading="lazy" src="/images/${esc(file)}" alt="${esc(record.title)} certificate"></div><h3>${esc(record.title)}</h3><p>${esc(record.detail)}</p></button>`;
    })
    .join("")}</div></section>`;
}
function contact() {
  return `${pageHero("COMMUNICATION TERMINAL", "005", 'LET’S CREATE<br><span class="accent">SOMETHING</span><br>EXTRAORDINARY.', "Have a film, edit or creative project in mind? Send me a message.")}<section class="contact-layout"><div class="contact-links"><span class="section-kicker">DIRECT CHANNELS</span><a href="https://instagram.com/anujj_dm" target="_blank" rel="noreferrer">INSTAGRAM ↗<span>@anujj_dm</span></a><a href="https://github.com/anujdm12" target="_blank" rel="noreferrer">GITHUB ↗<span>github.com/anujdm12</span></a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LINKEDIN ↗<span>linkedin.com</span></a><a href="https://instagram.com/trinetra_studioss" target="_blank" rel="noreferrer">TRINETRA STUDIOS ↗<span>@trinetra_studioss</span></a><p class="section-kicker"><i class="status-dot"></i> TERMINAL READY</p></div><form id="contactForm" class="contact-form"><div class="field"><label for="name">YOUR NAME</label><input id="name" name="name" autocomplete="name" required></div><div class="field"><label for="email">EMAIL ADDRESS</label><input id="email" name="email" type="email" autocomplete="email" required></div><div class="field"><label for="message">PROJECT DETAILS</label><textarea id="message" name="message" rows="5" required></textarea></div><button class="button button-primary" type="submit">TRANSMIT MESSAGE ↗</button><p class="form-status" aria-live="polite"></p></form></section>`;
}
function notFound() {
  return `${pageHero("SIGNAL LOST", "404", 'PAGE NOT<br><span class="accent">FOUND.</span>', "This address is outside the current portfolio archive.")}<a class="button button-primary" href="/" data-link>RETURN HOME ↗</a>`;
}
function route() {
  const path = decodeURI(location.pathname).replace(/\/$/, "") || "/";
  let html;
  if (path === "/") html = home();
  else if (path === "/about") html = about();
  else if (path === "/works") html = works();
  else if (path.startsWith("/works/")) html = detail(path.slice(7));
  else if (path === "/skills") html = skills();
  else if (path === "/certificates") html = certs();
  else if (path === "/contact") html = contact();
  else html = notFound();
  app.innerHTML = html;
  document.title = `${path === "/" ? "ANUJ DM" : path.split("/").filter(Boolean).at(-1).replaceAll("-", " ").toUpperCase() + " — ANUJ DM"}`;
  document
    .querySelectorAll(".nav-links a")
    .forEach((a) =>
      a.classList.toggle(
        "active",
        a.getAttribute("href") === path ||
          (path.startsWith("/works/") && a.getAttribute("href") === "/works"),
      ),
    );
  nav.classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  window.scrollTo({
    top: 0,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  document.querySelectorAll(".project-row video").forEach((v) => {
    const play = () => v.play().catch(() => {});
    const stop = () => {
      v.pause();
      v.currentTime = 0;
    };
    v.closest(".project-row").addEventListener("mouseenter", play);
    v.closest(".project-row").addEventListener("mouseleave", stop);
  });
}
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-link]");
  if (link) {
    e.preventDefault();
    if (location.pathname !== link.pathname)
      history.pushState({}, "", link.pathname);
    route();
    return;
  }
  const preview = e.target.closest("[data-preview]");
  if (preview) {
    const modal = document.querySelector("#previewModal");
    modal.querySelector("img").src = preview.dataset.preview;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
});
window.addEventListener("popstate", route);
document.querySelector(".menu-toggle").addEventListener("click", (e) => {
  const open = nav.classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelector(".modal-close").addEventListener("click", () => {
  document.querySelector("#previewModal").hidden = true;
  document.body.style.overflow = "";
});
document.querySelector("#previewModal").addEventListener("click", (e) => {
  if (e.target.id === "previewModal") {
    e.currentTarget.hidden = true;
    document.body.style.overflow = "";
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelector("#previewModal").hidden = true;
    document.body.style.overflow = "";
  }
});
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "contactForm") return;
  e.preventDefault();
  const form = e.target;
  const button = form.querySelector("button");
  const status = form.querySelector(".form-status");
  button.disabled = true;
  button.textContent = "TRANSMITTING…";
  status.textContent = "";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const data = await response.json();
    if (!response.ok)
      throw new Error(data.error || "Message could not be sent.");
    status.textContent = "MESSAGE RECEIVED. THANK YOU — I’LL BE IN TOUCH.";
    form.reset();
  } catch (error) {
    status.textContent =
      error.message === "Failed to fetch"
        ? "CONNECTION ERROR. PLEASE TRY AGAIN."
        : error.message;
  } finally {
    button.disabled = false;
    button.textContent = "TRANSMIT MESSAGE ↗";
  }
});
window.addEventListener(
  "scroll",
  () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.querySelector("#scrollProgress").style.transform =
      `scaleX(${max > 0 ? scrollY / max : 0})`;
  },
  { passive: true },
);
document.querySelector("#year").textContent = new Date().getFullYear();
route();
