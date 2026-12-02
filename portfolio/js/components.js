/* ==========================================================
   COMPOSANTS RÉUTILISABLES
   Chaque fonction renvoie un morceau de HTML.
   ========================================================== */

const Components = {

  // Boutons FR / EN et bouton menu (toujours visibles)
  controls() {
    const bouton = (code, nom) =>
      `<button type="button" data-lang="${code}" aria-pressed="${I18N.lang === code}" aria-label="${nom}">${code.toUpperCase()}</button>`;
    return `
      <div class="lang" role="group" aria-label="Langue / Language">
        ${bouton("fr", "Français")}${bouton("en", "English")}
      </div>
      <button type="button" class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="overlay" aria-label="${I18N.t(SITE.ui.menu)}">
        <svg class="i-open" viewBox="0 0 40 28" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M0 2H40M0 14H40M0 26H40"/></svg>
        <svg class="i-close" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M2 2L20 20M20 2L2 20"/></svg>
      </button>`;
  },

  // Menu plein écran ; `courant` est l'id de la page affichée
  overlay(courant) {
    const items = SITE.menu.map((it, i) => `
      <li><a href="${it.href}"${it.id === courant ? ' aria-current="page"' : ""}>
        <span class="n">${String(i + 1).padStart(2, "0")}</span>
        <span class="t">${I18N.t(it.label)}</span>
      </a></li>`).join("");
    return `
      <nav class="overlay" id="overlay" aria-label="Menu">
        <div class="bar"></div>
        <ul>${items}</ul>
        <p class="foot">${I18N.t(SITE.accueil.etiquette)}</p>
      </nav>`;
  },

  // Accueil : portrait à gauche, nom et présentation à droite
  hero(site) {
    const a = site.accueil;
    return `
      <section class="hero">
        <div class="portrait" data-label="${I18N.t(site.ui.portrait)}">
        <!-- 
          <img src="${a.portrait}" alt="${site.nom.join(" ")}" onerror="this.remove()">
        -->
        <img src="${a.portrait}" alt="${site.nom.join(" ")}" onload="this.parentNode.classList.add('charge')" onerror="this.remove()">
        </div>
        <div class="hero-text">
          <p class="label">${I18N.t(a.etiquette)}</p>
          <div class="bar"></div>
          <h1>${site.nom[0]}<br>${site.nom[1]}</h1>
          <hr>
          <p class="intro">${I18N.t(a.intro)}</p>
          <div class="cta-liste">
            ${(a.boutons || []).map((b) => `<a class="cta${b.principal ? "" : " cta-sec"}" href="${b.href}">${I18N.t(b.label)}
              <svg viewBox="0 0 28 14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M0 7H26M20 1L26 7L20 13"/></svg>
            </a>`).join("")}
          </div>
        </div>
      </section>`;
  },

  // En-tête de page : étiquette, barre rouge, grand titre
  entete(etiquette, titre) {
    return `
      <header class="page-head">
        <div class="page-top"><span class="label">${I18N.t(etiquette)}</span></div>
        <div class="bar"></div>
        <h1>${I18N.t(titre)}</h1>
        <div class="rule"></div>
      </header>`;
  },

  // Image ; si le fichier est absent, un bloc gris avec une étiquette s'affiche
  // `img` : un chemin ("assets/...") ou { src: "...", label: { fr, en } }
  visuel(img, classe = "") {
    const src = typeof img === "string" ? img : (img && img.src) || "";
    const label = img && img.label ? I18N.t(img.label) : I18N.t(SITE.ui.image);
    return `<figure class="ph ${classe}" data-label="${label}">${src ? `<img src="${src}" alt="" onerror="this.remove()">` : ""}</figure>`;
  },

  // Carte d'un projet dans la liste ; taille "s" = petite carte
  carte(p, taille = "") {
    const parties = [I18N.t(p.categorie)];
    if (!taille && p.periode) parties.push(p.periode);
    const enCours = p.statut === "en-cours"
      ? ` · <span class="enc">${I18N.t(SITE.ui.en_cours)}</span>` : "";
    return `
      <a class="card ${taille}" href="projet.html?id=${p.id}">
        ${Components.visuel(p.image)}
        <div class="card-t">
          <p class="lab">${parties.join(" · ")}${enCours}</p>
          <h3>${I18N.t(p.titre)}</h3>
          <p class="desc">${I18N.t(p.description)}</p>
        </div>
      </a>`;
  },

  // Bande de repères (période, rôle, outils...), sans titre
  reperes(liste) {
    const cellule = (r) => {
      const v = I18N.t(r.valeur);
      return `<div><dt>${I18N.t(r.label)}</dt><dd${v.startsWith("[") ? ' class="todo"' : ""}>${v}</dd></div>`;
    };
    return `<dl class="spec">${(liste || []).map(cellule).join("")}</dl>`;
  },

  // Bloc de la page projet : titre à gauche, texte et images à droite
  // Un retour à la ligne (\n) dans le texte crée un nouveau paragraphe
  bloc(b) {
    const paragraphes = I18N.t(b.texte).split("\n").filter(Boolean)
      .map((t) => `<p${t.trim().startsWith("[") ? ' class="todo"' : ""}>${t}</p>`).join("");
    const images = (b.images || []).length
      ? `<div class="imgs">${b.images.map((im) => Components.visuel(im)).join("")}</div>` : "";
      const lien = b.lien
      ? `<a class="cv-bouton bouton-doc" href="${I18N.t(b.lien.href)}" target="_blank" rel="noopener">${I18N.t(b.lien.label)}
          <svg viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 0V16M3 10L10 17L17 10M0 21H20"/></svg>
        </a>`
      : "";
    return `<section class="bloc"><h2>${I18N.t(b.titre)}</h2><div class="bloc-c">${paragraphes}${images}${lien}</div></section>`;
  },

  // Image avec repli : un bloc gris étiqueté s'affiche si le fichier n'existe pas
  media(src, legende, classe) {
    const l = I18N.t(legende);
    //return `<div class="media ${classe || ""}" data-label="${l}"><img src="${src}" alt="${l}" loading="lazy" onerror="this.remove()"></div>`;
    return `<div class="media ${classe || ""}" data-label="${l}"><img src="${src}" alt="${l}" loading="lazy" onload="this.parentNode.classList.add('charge')" onerror="this.remove()"></div>`;
  },

  // Un texte entre crochets est un espace à compléter : affiché en gris
  classeVide(texte) {
    return /^\s*\[/.test(texte) ? " vide" : "";
  },

  // En-tête des pages intérieures : numéro, barre rouge, grand titre
  entete(id) {
    const i = SITE.menu.findIndex((m) => m.id === id);
    const nom = I18N.t(SITE.menu[i].label);
    return `
      <div class="page-label">${String(i + 1).padStart(2, "0")} — ${nom}</div>
      <div class="bar"></div>
      <h1 class="page-titre">${nom}</h1>
      <hr class="page-trait">`;
  },

  // Ligne d'infos d'une carte : catégorie · période · En cours
  meta(p) {
    const parties = [I18N.t(p.categorie)];
    if (p.periode) parties.push(p.periode);
    let html = parties.join(" · ");
    if (p.encours) html += ` · <span class="encours">${I18N.t(SITE.ui.encours)}</span>`;
    return html;
  },

  // Carte d'un projet (liste des projets)
  carte(p) {
    return `
      <a class="carte" href="projet.html?id=${p.id}">
        ${this.media(p.miniature || p.image, SITE.ui.image)}
        <div class="carte-texte">
          <p class="meta">${this.meta(p)}</p>
          <h3>${I18N.t(p.titre)}</h3>
          <p class="carte-resume">${I18N.t(p.resume)}</p>
        </div>
      </a>`;
  },

  // Liste : projets phares en grand, puis les autres en plus petit
  listeProjets(projets) {
    const phares = projets.filter((p) => p.niveau === "phare");
    const autres = projets.filter((p) => p.niveau !== "phare");
    const grille = (liste, classe) => `<div class="grille ${classe}">${liste.map((p) => this.carte(p)).join("")}</div>`;
    return grille(phares, "grille-phares") + (autres.length
      ? `<div class="sous-titre">${I18N.t(SITE.ui.autres)}</div>` + grille(autres, "grille-autres")
      : "");
  },

  // Bande de repères : période, cadre, rôle, outils, résultat (sans titre ; une cellule absente est omise)
  reperes(p) {
    const u = SITE.ui, r = p.reperes || {};
    const cellules = [[u.periode, p.periode], [u.cadre, r.cadre], [u.role, r.role], [u.outils, r.outils], [u.resultat, r.resultat]]
      .filter((c) => c[1]);
    if (!cellules.length) return "";
    return `<div class="reperes" style="--n:${cellules.length}">${cellules.map(([lab, val]) => {
      const v = I18N.t(val);
      return `<div class="repere"><span class="repere-lab">${I18N.t(lab)}</span><span class="repere-val${this.classeVide(v)}">${v}</span></div>`;
    }).join("")}</div>`;
  },

  // Un bloc de la page projet : titre à gauche, texte et images à droite
  /*bloc(b) {
    const texte = I18N.t(b.texte);
    const images = (b.images || []).map((im) => this.media(im.src, im.legende)).join("");
    return `
      <section class="bloc">
        <h2>${I18N.t(b.titre)}</h2>
        <div class="bloc-corps">
          <p class="${this.classeVide(texte).trim()}">${texte}</p>
          ${images ? `<div class="galerie">${images}</div>` : ""}
        </div>
      </section>`;
  },*/
  bloc(b) {
    const texte = I18N.t(b.texte);
    const images = (b.images || []).map((im) => this.media(im.src, im.legende)).join("");
    const lien = b.lien
      ? `<a class="cv-bouton bouton-doc" href="${I18N.t(b.lien.href)}" target="_blank" rel="noopener">${I18N.t(b.lien.label)}
          <svg viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 0V16M3 10L10 17L17 10M0 21H20"/></svg>
        </a>`
      : "";
    return `
      <section class="bloc">
        <h2>${I18N.t(b.titre)}</h2>
        <div class="bloc-corps">
          <p class="${this.classeVide(texte).trim()}">${texte}</p>
          ${images ? `<div class="galerie">${images}</div>` : ""}
          ${lien}
        </div>
      </section>`;
  },

  // Bandeau d'images en haut de la page projet : une ou plusieurs images côte à côte
  bandeau(p) {
    const liste = p.bandeau && p.bandeau.length ? p.bandeau : [p.image];
    const alt = I18N.t(SITE.ui.image);
    return `<div class="bandeau">${liste.map((src) => `<div class="media" data-label="${alt}"><img src="${src}" alt="${alt}" onload="this.parentNode.style.flexGrow = (this.naturalWidth / this.naturalHeight) * 1000; this.parentNode.classList.add('charge')" onerror="this.remove()"></div>`).join("")}</div>`;
  },


  // Page projet complète : un seul modèle pour tous les projets
  pageProjet(p, suivant) {
    const projets = SITE.menu.find((m) => m.id === "projets");
    return `
      <article class="projet">
        <a class="retour" href="projets.html">← ${I18N.t(projets.label)}</a>
        <div class="bar"></div>
        <h1 class="page-titre projet-titre">${I18N.t(p.titre)}</h1>
        <p class="chapeau">${I18N.t(p.resume)}</p>
        ${this.bandeau(p)}
        ${this.reperes(p)}
        ${(p.blocs || []).map((b) => this.bloc(b)).join("")}
        <nav class="suite">
          <a class="suite-retour" href="projets.html"><span class="repere-lab">${I18N.t(SITE.ui.retour)}</span><strong>← ${I18N.t(SITE.ui.tous)}</strong></a>
          ${suivant ? `<a class="suite-suivant" href="projet.html?id=${suivant.id}"><span class="repere-lab">${I18N.t(SITE.ui.suivant)}</span><strong>${I18N.t(suivant.titre)} →</strong></a>` : ""}
        </nav>
      </article>`;
  },

  // Page À propos : présentation, enseignement et mentorat, compétences
  aPropos(a) {
    const perso = I18N.t(a.perso);
    const lead = I18N.t(a.enseignement.lead);
    const cartes = (liste, classe) => `<div class="cartes ${classe}">${liste.map((c) => `
      <div class="info">
        ${c.periode ? `<span class="repere-lab">${I18N.t(c.periode)}</span>` : ""}
        <h3>${I18N.t(c.titre)}</h3>
        <p>${I18N.t(c.texte)}</p>
      </div>`).join("")}</div>`;
    return `
      <div class="apropos-intro">
        ${this.media(a.portrait, a.legendePortrait, "apropos-portrait")}
        <div class="apropos-texte">
          <p class="grand">${I18N.t(a.intro)}</p>
          <p class="perso${this.classeVide(perso)}">${perso}</p>
        </div>
      </div>
      <section class="bloc">
        <h2>${I18N.t(a.enseignement.titre)}</h2>
        <div class="bloc-corps"><p class="${this.classeVide(lead).trim()}">${lead}</p>${cartes(a.enseignement.cartes, "cartes-3")}</div>
      </section>
      <section class="bloc">
        <h2>${I18N.t(a.competences.titre)}</h2>
        <div class="bloc-corps">${cartes(a.competences.items, "cartes-2")}</div>
        </section>
      <section class="bloc">
        <h2>${I18N.t(a.hobbies.titre)}</h2>
        <div class="bloc-corps">${cartes(a.hobbies.items, "cartes-2")}</div>
      </section>`;
  },

  // Page CV : lignes datées à gauche, aperçu et bouton de téléchargement à droite
  cv(cv) {
    const sections = cv.sections.map((s) => `
      <section class="cv-sec">
        <h2>${I18N.t(s.titre)}</h2>
        ${s.lignes.map((l) => {
          const titre = I18N.t(l.titre);
          return `<div class="ligne"><div class="ligne-date">${I18N.t(l.date)}</div><div>
            ${titre ? `<div class="ligne-titre">${titre}</div>` : ""}<div class="ligne-detail">${I18N.t(l.detail)}</div></div></div>`;
        }).join("")}
      </section>`).join("");
    return `
      <div class="cv-grille">
        <div class="cv-contenu">${sections}</div>
        <aside class="cv-aside">
                    ${this.media(I18N.t(cv.apercu), cv.legendeApercu, "cv-apercu")}
          <a class="cv-bouton" href="${I18N.t(cv.pdf)}" target="_blank" rel="noopener">${I18N.t(cv.bouton)}            <svg viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 0V16M3 10L10 17L17 10M0 21H20"/></svg>
          </a>
        </aside>
      </div>`;
  },

  // Page Contact : message et coordonnées (un champ entre crochets reste grisé et non cliquable)
  contact(c) {
    const fleche = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20L20 4M8 4H20V16"/></svg>`;
    const items = c.champs.map((ch) => {
      const vide = /^\s*\[/.test(ch.valeur);
      const corps = `<div><span class="repere-lab">${I18N.t(ch.label)}</span><strong${vide ? ' class="vide"' : ""}>${ch.valeur}</strong></div>${ch.externe ? fleche : ""}`;
      if (vide) return `<div class="contact-item">${corps}</div>`;
      const cible = ch.externe ? ' target="_blank" rel="noopener"' : "";
      return `<a class="contact-item" href="${(ch.prefixe || "") + ch.valeur}"${cible}>${corps}</a>`;
    }).join("");
    return `
      <div class="contact-grille">
        <p class="contact-message">${I18N.t(c.message)}</p>
        <div class="contact-liste">${items}</div>
      </div>`;
  },
};
