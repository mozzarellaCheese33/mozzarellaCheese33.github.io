// ===== EDIT THESE =====
const LINKS = { instagram: "", facebook: "" }; // paste your profile URLs
const FORMSPREE = ""; // e.g. "https://formspree.io/f/abcdwxyz"

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Instagram and Facebook stay hidden until a URL is added
$$("[data-s]").forEach((a) => (LINKS[a.dataset.s] ? (a.href = LINKS[a.dataset.s]) : a.remove()));
$("#year").textContent = new Date().getFullYear();

// Mobile menu
const burger = $(".burger");
burger.onclick = () => burger.setAttribute("aria-expanded", $("#menu").classList.toggle("open"));

// Falling petals
if (!calm) for (let i = 0; i < 16; i++) {
  const p = document.createElement("i");
  p.className = "petal";
  p.style.cssText = `left:${Math.random() * 95}vw;animation-duration:${9 + Math.random() * 10}s;animation-delay:-${Math.random() * 15}s`;
  document.body.append(p);
}

// Typing search bar on the home page
if ($("#type") && !calm) {
  const words = ["keyword research", "technical SEO audit", "Power BI dashboard", "SEO analyst in Dubai"];
  let w = 0, n = 0, step = 1;
  setInterval(() => {
    n += step;
    $("#type").textContent = words[w].slice(0, Math.max(n, 0));
    if (n > words[w].length + 10) step = -1;
    if (n < 0) { step = 1; w = (w + 1) % words.length; }
  }, 90);
}

// Project filters
$$("[data-f]").forEach((btn) => (btn.onclick = () => {
  $$("[data-f]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
  let shown = 0;
  $$("[data-c]").forEach((c) => {
    c.hidden = btn.dataset.f !== "all" && c.dataset.c !== btn.dataset.f;
    if (!c.hidden) shown++;
  });
  $("#count").textContent = `${shown} projects shown`;
}));

// Contact form: validation, then Formspree or email app
const form = $("#form");
if (form) form.onsubmit = async (e) => {
  e.preventDefault();
  let firstBad;
  ["name", "email", "message"].forEach((id) => {
    const f = $("#" + id), v = f.value.trim();
    let msg = v ? "" : `Please enter your ${id}.`;
    if (id === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = "Enter an email like name@example.com.";
    $("#e-" + id).textContent = msg;
    f.setAttribute("aria-invalid", !!msg);
    if (msg && !firstBad) firstBad = f;
  });
  if (firstBad) return firstBad.focus();
  const status = $("#status"), d = new FormData(form);
  if (!FORMSPREE) {
    status.textContent = "Opening your email app. Press send there to finish.";
    location.href = `mailto:mamatabhattarai.it@gmail.com?subject=${encodeURIComponent("Portfolio message from " + d.get("name"))}&body=${encodeURIComponent(d.get("message") + "\n\nReply to: " + d.get("email"))}`;
    return;
  }
  try {
    const r = await fetch(FORMSPREE, { method: "POST", body: d, headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error();
    status.textContent = "Message sent. Thank you!";
    form.reset();
  } catch {
    status.textContent = "Message not sent. Please email me directly instead.";
  }
};
