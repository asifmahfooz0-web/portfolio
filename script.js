// ===== CONTACT FORM SETTINGS =====
// 1) Create a free form at https://formspree.io  2) Paste your form URL below.
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
const MY_EMAIL = "asifmahfooz0@gmail.com";
// ===== RESUME DATA =====
const ROLES = ["Frontend Developer", "PHP & MySQL Developer", "Web Designer", "AI-Assisted Coder"];
const SKILLS = [
  ["</>", "Frontend", ["HTML5", "CSS3", "JavaScript ES6", "jQuery", "Bootstrap", "Mobile-First", "Cross-Browser"]],
  ["{ }", "Backend & Database", ["Core PHP", "MySQL", "CRUD", "AJAX", "API Integration"]],
  ["WP", "CMS & Tools", ["WordPress", "VS Code", "Photoshop", "Canva"]],
  ["AI", "AI-Assisted Dev", ["Claude AI", "ChatGPT", "Arena.ai", "Debugging", "Code Review", "Docs"]],
  ["UI", "Design", ["UI/UX Principles", "Wireframe to Pixel-Perfect"]]
];
const WORK = [
  ["Team Management System", "PHP · MySQL · CMS Panel", "A custom CMS admin panel connected to the website frontend. Administrators can add, edit and delete team member entries, and every change appears on the live site automatically."],
  ["Image Gallery System", "PHP · MySQL · CMS Panel", "A CMS-driven gallery where admins upload images, assign names and organise them into categories. The frontend displays them dynamically with category-wise browsing."],
  ["Multi-Step AJAX Forms", "JavaScript · AJAX · PHP", "Forms that submit data at every step using AJAX, so users move through each stage without a page reload. Includes client-side validation and real-time backend processing."],
  ["Responsive Websites & Landing Pages", "HTML · CSS · Bootstrap · jQuery", "Responsive, mobile-first websites and landing pages built from UI/UX designs, optimised for SEO, performance and consistent display across browsers and devices."]
];
const JOBS = [
  ["Jan 2025 - Mar 2026", "Frontend Developer", "TechArchie", ["Built responsive, SEO-friendly pages with HTML, CSS, JavaScript, Bootstrap and jQuery", "Converted UI/UX wireframes into pixel-accurate layouts", "Created navigation menus, sliders, tabs, forms and modals", "Ensured cross-browser compatibility and improved page performance"]],
  ["Jan 2024 - Dec 2024", "Frontend & Backend Developer", "Modulation Digital Pvt. Ltd.", ["Developed a Team Management System with admin panel (CRUD) in PHP and MySQL", "Built a database-driven Image Gallery System", "Created AJAX enquiry forms with validation and live submission", "Applied mobile-first design with the Bootstrap grid"]],
  ["Jul 2023 - Dec 2023", "Web Designer & Developer (Intern)", "", ["Designed responsive websites with HTML, CSS and JavaScript", "Integrated MySQL databases using PHP; made graphics in Photoshop", "Tested sites for performance, usability and cross-browser support"]],
  ["6 Years", "Cyber Cafe Owner", "Self-Employed", ["Ran the business independently: customers, billing, records and daily operations"]]
];
const $ = id => document.getElementById(id);

// side menu
const tg = $("toggle"), side = $("side");
const setMenu = o => { tg.classList.toggle("open", o); side.classList.toggle("open", o); tg.setAttribute("aria-expanded", o); side.querySelectorAll("a").forEach((a, i) => a.style.transitionDelay = o ? (200 + i * 70) + "ms" : "0ms"); };
tg.onclick = () => setMenu(!side.classList.contains("open"));
side.querySelectorAll("a").forEach(a => a.onclick = () => setMenu(false));

// typing roles
let r = 0, c = 0, del = false; const el = $("role");
(function tick() {
  const w = ROLES[r]; c += del ? -1 : 1; el.textContent = w.slice(0, c);
  let d = del ? 40 : 90;
  if (!del && c === w.length) { del = true; d = 1400; }
  else if (del && c === 0) { del = false; r = (r + 1) % ROLES.length; d = 350; }
  setTimeout(tick, d);
})();

// render sections
$("cards").innerHTML = SKILLS.map(([i, t, l]) => `<div class="card rev"><div class="ico">${i}</div><h3>${t}</h3><div class="chips">${l.map(s => `<span>${s}</span>`).join("")}</div></div>`).join("");
$("grid").innerHTML = WORK.map(([t, s, d], i) => `<div class="tile t${i + 1} rev"><em>0${i + 1}</em><div><h3>${t}</h3><p>${s}</p><p>${d}</p></div></div>`).join("");
$("tl").innerHTML = JOBS.map(([w, t, c, p]) => `<div class="job rev"><small>${w}</small><h3>${t}${c ? ` <span>@ ${c}</span>` : ""}</h3><ul>${p.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("");
const words = ["HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap", "PHP", "MySQL", "AJAX", "WordPress", "Photoshop"].join("  ✦  ") + "  ✦  ";
$("mq").textContent = words + words;

// reveal + counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll("[data-n]").forEach(n => { let v = 0, t = +n.dataset.n; const s = setInterval(() => { n.textContent = ++v; if (v >= t) clearInterval(s); }, 300); });
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll(".rev,.stats").forEach(x => io.observe(x));

// scroll-to-top + parallax blobs
const up = $("up");
addEventListener("scroll", () => { up.classList.toggle("show", scrollY > 500); document.querySelectorAll(".blob").forEach((b, i) => b.style.marginTop = (scrollY * (i ? -.15 : .2)) + "px"); }, { passive: true });

// footer year
$("yr").textContent = new Date().getFullYear();

// contact form (static site: sends via Formspree, falls back to the visitor's email app)
const form = $("cform"), flash = $("flash"), btn = $("sendbtn");
const show = (type, text) => { flash.innerHTML = `<div class="msg ${type}"></div>`; flash.firstChild.textContent = text; };
form.addEventListener("submit", async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (d._gotcha) return show("ok", "Message sent. Thank you!");
  if (FORM_ENDPOINT.includes("YOUR_FORM_ID")) {
    location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + "\n\nFrom: " + d.name + " (" + d.email + ")")}`;
    return show("ok", "Opening your email app to send the message.");
  }
  btn.disabled = true; btn.textContent = "Sending...";
  try {
    const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
    if (!res.ok) throw new Error();
    form.reset(); show("ok", "Message sent. Thank you, I will reply soon.");
  } catch { show("err", "Could not send your message. Please email " + MY_EMAIL + " directly."); }
  btn.disabled = false; btn.textContent = "Send message";
});
