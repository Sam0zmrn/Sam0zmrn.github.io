/* ==========================================================
   PAGES
   Associe l'identifiant d'une page (data-page dans le HTML)
   à la fonction qui construit son contenu.
   ========================================================== */

// Projet demandé dans l'adresse : projet.html?id=cam
function projetCourant() {
  const id = new URLSearchParams(location.search).get("id");
  return PROJECTS.find((p) => p.id === id) || null;
}

const PAGES = {
  accueil: () => Components.hero(SITE),

  projets: () => `<div class="page">${Components.entete("projets")}${Components.listeProjets(PROJECTS)}</div>`,

  projet: () => {
    const p = projetCourant();
    if (!p) {
      return `<div class="page"><p class="chapeau">${I18N.t(SITE.ui.introuvable)}</p>
        <a class="retour" href="projets.html">← ${I18N.t(SITE.ui.tous)}</a></div>`;
    }
    const suivant = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    return `<div class="page">${Components.pageProjet(p, suivant === p ? null : suivant)}</div>`;
  },

  "a-propos": () => `<div class="page">${Components.entete("a-propos")}${Components.aPropos(SITE.aPropos)}</div>`,

  cv: () => `<div class="page">${Components.entete("cv")}${Components.cv(SITE.cv)}</div>`,

  contact: () => `<div class="page">${Components.entete("contact")}${Components.contact(SITE.contact)}</div>`,
};

// Titre de l'onglet du navigateur, propre à certaines pages
const PAGE_TITRES = {
  projets: () => I18N.t(SITE.menu.find((m) => m.id === "projets").label),
  projet: () => { const p = projetCourant(); return p ? I18N.t(p.titre) : ""; },
};

// Les pages À propos, CV et Contact prennent le nom de leur entrée de menu
["a-propos", "cv", "contact"].forEach((id) => {
  PAGE_TITRES[id] = () => I18N.t(SITE.menu.find((m) => m.id === id).label);
});
