"use strict";
(() => {
  let language = "fr";
  try { language = localStorage.getItem("gm-site-lang") === "en" ? "en" : "fr"; } catch {}
  const lang = document.getElementById("lang");
  function translate() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-fr][data-en]").forEach(el => { el.textContent = el.dataset[language]; });
    lang.textContent = language === "fr" ? "EN" : "FR";
    lang.setAttribute("aria-label", language === "fr" ? "Switch to English" : "Passer en français");
    document.title = (language === "fr" ? document.documentElement.dataset.titleFr : document.documentElement.dataset.titleEn) || (language === "fr" ? "GM Tactical Tools — Votre monde, vos règles" : "GM Tactical Tools — Your world, your rules");
    updateSceneLabel();
    document.dispatchEvent(new CustomEvent("gm-language", {detail: language}));
    try { localStorage.setItem("gm-site-lang", language); } catch {}
  }
  lang.addEventListener("click", () => { language = language === "fr" ? "en" : "fr"; translate(); });
  const filters = [...document.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("[data-category]")];
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    cards.forEach(card => { card.hidden = button.dataset.filter !== "all" && button.dataset.filter !== card.dataset.category; });
  }));
  let turn = 0;
  let round = 3;
  const turns = [...document.querySelectorAll("[data-turn]")];
  document.getElementById("next-turn")?.addEventListener("click", () => {
    turn = (turn + 1) % turns.length;
    if (turn === 0) { round++; document.querySelector(".round b").textContent = String(round).padStart(2, "0"); }
    turns.forEach((el, i) => { el.classList.toggle("active", i === turn); if (i === turn) el.setAttribute("aria-current", "step"); else el.removeAttribute("aria-current"); });
  });
  const stage = document.getElementById("stage");
  function updateSceneLabel() {
    if (!stage) return;
    const night = stage.dataset.scene === "night";
    const label = document.getElementById("scene-label");
    label.textContent = language === "fr" ? (night ? "Nuit" : "Jour") : (night ? "Night" : "Day");
    document.getElementById("scene-toggle").setAttribute("aria-pressed", String(!night));
  }
  document.getElementById("scene-toggle")?.addEventListener("click", () => { stage.dataset.scene = stage.dataset.scene === "night" ? "day" : "night"; updateSceneLabel(); });
  let toastTimer;
  const toast = document.getElementById("toast");
  function notify(message) { toast.textContent = message; toast.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, 3500); }
  document.querySelectorAll(".copy").forEach(button => button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      notify(language === "fr" ? "URL du manifest copiée." : "Manifest URL copied.");
    } catch {
      window.prompt(language === "fr" ? "Copiez cette URL du manifest :" : "Copy this manifest URL:", value);
    }
  }));
  translate();
})();