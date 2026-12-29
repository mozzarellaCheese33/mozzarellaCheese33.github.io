// ===== EDIT THESE =====
const LINKS = { instagram: "", facebook: "" };   // paste your profile URLs
const FORMSPREE = "";                             // e.g. "https://formspree.io/f/xxxx"

document.documentElement.classList.add("js");

// Social links: fill in URLs, hide any still empty
document.querySelectorAll("[data-social]").forEach(a => {
  const key = a.dataset.social;
  if (!(key in LINKS)) return;
  if (LINKS[key]) a.href = LINKS[key]; else a.style.display = "none";
});

// Mobile menu
const burger = document.querySelector(".burger");
burger.addEventListener("click", () => {
  const open = document.getElementById("menu").classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});

// Project filter
const buttons = document.querySelectorAll("[data-f]");
buttons.forEach(btn => btn.addEventListener("click", () => {
  buttons.forEach(b => b.setAttribute("aria-pressed", b === btn));
  document.querySelectorAll("[data-cat]").forEach(card => {
    card.hidden = btn.dataset.f !== "all" && card.dataset.cat !== btn.dataset.f;
  });
}));

// Contact form
const form = document.getElementById("form");
if (form) form.addEventListener("submit", async e => {
  e.preventDefault();
  const status = document.getElementById("status");
  let firstBad = null;
  form.querySelectorAll("input, textarea").forEach(field => {
    let msg = "";
    if (!field.value.trim()) msg = "Enter your " + field.name + ".";
    else if (field.type === "email" && !/^\S+@\S+\.\S+$/.test(field.value.trim())) msg = "Enter an email like name@example.com.";
    field.setAttribute("aria-invalid", !!msg);
    field.nextElementSibling.textContent = msg;
    if (msg) firstBad = firstBad || field;
  });
  if (firstBad) return firstBad.focus();

  const data = new FormData(form);
  if (!FORMSPREE) {
    // Fallback: open the visitor's email app
    const body = `${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`;
    location.href = "mailto:mamatabhattarai.it@gmail.com?subject=" +
      encodeURIComponent("Portfolio message from " + data.get("name")) + "&body=" + encodeURIComponent(body);
    status.textContent = "Your email app should open. Press send there to finish.";
    return;
  }
  try {
    const res = await fetch(FORMSPREE, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = "Message sent.";
  } catch {
    status.textContent = "Message not sent. Please email mamatabhattarai.it@gmail.com.";
  }
});
