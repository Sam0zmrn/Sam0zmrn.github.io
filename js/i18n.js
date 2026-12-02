/* ==========================================================
   LANGUE (FR / EN)
   - I18N.t(objet) renvoie le texte dans la langue courante
   - la langue choisie est mémorisée dans le navigateur
   ========================================================== */

const I18N = {
  lang: "fr",

  init() {
    let saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) { /* stockage indisponible */ }
    if (saved === "fr" || saved === "en") {
      this.lang = saved;
    } else {
      // Sans choix mémorisé : français si le navigateur est en français, sinon anglais
      this.lang = (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
    }
    this.apply();
  },

  set(lang) {
    this.lang = lang;
    try { localStorage.setItem("lang", lang); } catch (e) { /* ignoré */ }
    this.apply();
  },

  apply() {
    document.documentElement.lang = this.lang;
  },

  // Texte dans la langue courante ; replie sur le français si la version anglaise manque
  t(valeur) {
    if (valeur && typeof valeur === "object") {
      return valeur[this.lang] || valeur.fr || "";
    }
    return valeur == null ? "" : String(valeur);
  },
};

I18N.init();
