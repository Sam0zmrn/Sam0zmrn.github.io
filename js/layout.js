/* ==========================================================
   MISE EN PAGE COMMUNE
   Construit le menu et le sélecteur de langue sur chaque page,
   puis affiche le contenu de la page courante.
   ========================================================== */

(function () {
  const page = document.body.dataset.page;
  const controls = document.getElementById("controls");
  const app = document.getElementById("app");

  function menuOuvert() {
    return document.body.classList.contains("menu-open");
  }

  function setMenu(ouvert) {
    document.body.classList.toggle("menu-open", ouvert);
    const bouton = document.getElementById("menu-btn");
    if (bouton) bouton.setAttribute("aria-expanded", String(ouvert));
  }

  function lier() {
    controls.querySelectorAll("[data-lang]").forEach((b) =>
      b.addEventListener("click", () => {
        I18N.set(b.dataset.lang);
        afficher();
      })
    );
    document.getElementById("menu-btn").addEventListener("click", () => setMenu(!menuOuvert()));
    controls.querySelectorAll(".overlay a").forEach((a) =>
      a.addEventListener("click", () => setMenu(false))
    );
    setMenu(menuOuvert());
  }

  function afficher() {
    controls.innerHTML = Components.controls() + Components.overlay(page);
    const titre = PAGE_TITRES[page] ? PAGE_TITRES[page]() : "";
    document.title = (titre ? titre + " – " : "") + SITE.nom.join(" ");
    app.innerHTML = PAGES[page] ? PAGES[page]() : "";
    lier();
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  afficher();
})();
