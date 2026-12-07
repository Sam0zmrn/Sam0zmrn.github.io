/* ==========================================================
   DONNÉES DU SITE
   Tout le texte visible se modifie ici. Règles :
   - un texte traduit s'écrit { fr: "...", en: "..." }
   - le texte est toujours entre guillemets
   - chaque élément se termine par une virgule
   ========================================================== */

const SITE = {
  // Prénom et nom (affichés en grand sur l'accueil)
  nom: ["Samuel", "Zimmermann"],

  // Entrées du menu, dans l'ordre. Pour ajouter un onglet :
  // créer la page HTML correspondante puis ajouter une ligne ici.
  menu: [
    { id: "accueil",  href: "index.html",    label: { fr: "Accueil",  en: "Home" } },
    { id: "projets",  href: "projets.html",  label: { fr: "Projets",  en: "Projects" } },
    { id: "a-propos", href: "a-propos.html", label: { fr: "À propos", en: "About" } },
    { id: "cv",       href: "cv.html",       label: { fr: "CV",       en: "CV" } },
    { id: "contact",  href: "contact.html",  label: { fr: "Contact",  en: "Contact" } },
  ],

  // Petits textes de l'interface
  ui: {
    periode:  { fr: "Période", en: "Period" },
    cadre:    { fr: "Cadre", en: "Context" },
    role:     { fr: "Rôle", en: "Role" },
    outils:   { fr: "Outils", en: "Tools" },
    resultat: { fr: "Résultat clé", en: "Key result" },
    autres:   { fr: "Autres projets", en: "Other projects" },
    encours:  { fr: "En cours", en: "In progress" },
    image:    { fr: "Image du projet", en: "Project image" },
    retour:   { fr: "Retour", en: "Back" },
    tous:     { fr: "Tous les projets", en: "All projects" },
    suivant:  { fr: "Projet suivant", en: "Next project" },
    introuvable: { fr: "Projet introuvable.", en: "Project not found." },
    menu:     { fr: "Menu", en: "Menu" },
    portrait: { fr: "Portrait noir et blanc", en: "Black and white portrait" },
    image: { fr: "Image du projet", en: "Project image" },
    projets_etiquette: { fr: "02 — Projets", en: "02 — Projects" },
    projets_titre: { fr: "Projets", en: "Projects" },
    autres_projets: { fr: "Autres projets", en: "Other projects" },
    retour_liste: { fr: "← Projets", en: "← Projects" },
    tous_projets: { fr: "← Tous les projets", en: "← All projects" },
    projet_suivant: { fr: "Projet suivant", en: "Next project" },
    retour: { fr: "Retour", en: "Back" },
    en_cours: { fr: "En cours", en: "In progress" },
    introuvable: { fr: "Projet introuvable", en: "Project not found" },
  },

  // Page d'accueil
  accueil: {
    portrait: "assets/images/portrait.jpg",
    etiquette: {
      fr: "Master en microtechnique · EPFL",
      en: "Master's in Microengineering · EPFL",
    },
    intro: {
      fr: "Étudiant en dernière année de master en microtechnique à l'EPFL. Je conçois, fabrique et teste des systèmes, de la microfabrication en salle blanche au prototype fonctionnel. Je recherche un stage de master de 6 mois en industrie, dans une équipe R&D, en mécatronique ou medtech, à partir de juillet ou septembre 2027.",
      en: "Final-year Master's student in Microengineering at EPFL. I design, build and test systems, from cleanroom microfabrication to functional prototypes. I am looking for a 6-month Master's internship in industry, within an R&D team, in mechatronics or medtech, starting in July or September 2027.",
    },
    boutons: [
      { href: "projets.html",  principal: true, label: { fr: "Voir mes projets", en: "View my projects" } },
      { href: "a-propos.html", label: { fr: "À propos de moi", en: "About me" } },
      { href: "cv.html",       label: { fr: "Mon CV", en: "My CV" } },
      { href: "contact.html",  label: { fr: "Me contacter", en: "Contact me" } },
    ],
  },

  // Page À propos
  aPropos: {
    portrait: "assets/images/a-propos.png",
    legendePortrait: { fr: "Portrait ou photo de travail", en: "Portrait or work photo" },
    intro: {
      fr: "Étudiant en dernière année de master en microtechnique à l'EPFL, avec une mineure en humanités digitales. Je recherche un stage de master de 6 mois, thèse intégrée, en mécatronique ou medtech.",
      en: "Final-year Master's student in Microengineering at EPFL, with a minor in Digital Humanities. I am looking for a 6-month Master's internship, thesis included, in mechatronics or medtech R&D team.",
    },
    perso: {
      fr: "Étudiant en master de micro-ingénierie, avec une mineure en humanités digitales axée sur l’analyse de données, je développe un profil polyvalent à la croisée de l’ingénierie et des données. Agile et orienté vers la recherche de solutions, j’aime analyser des systèmes complexes pour proposer des réponses efficaces. Doté d’un esprit analytique et soucieux du détail, je mêle pensée critique et résolution structurée de problèmes, tout en faisant preuve d’une grande adaptabilité et d’autonomie. Je recherche un environnement stimulant qui favorise l’innovation et l’apprentissage continu.",
      en: "MSc student in Microengineering, with a minor in Digital Humanities oriented Data Analysis, developing a versatile profile at the intersection of engineering and data. Agile and solution-oriented, I enjoy analysing complex systems to deliver effective solutions. Detail-oriented and analytical, I combine critical thinking and structured problem solving with strong adaptability and autonomy. I am seeking a stimulating environment hat fosters innovation and continuous learning.",
    },
    enseignement: {
      titre: { fr: "Enseignement et mentorat", en: "Teaching and mentoring" },
      lead: {
        fr: "Depuis 2020, je donne des cours particuliers à des élèves du secondaire (de la 9ème à la 11ème) et du gymnase. Je les suis tout au long de leurs années scolaires, au minimum 1 fois par semaine pour chaque étudiant. En fonction de leurs besoins, je leur explique les concepts du cours, les aide à faire leurs exercices et en créé de nouveaux si nécessaire. Le but des cours de répétitions est de redonner confiance aux élèves en leur donnant des clefs leurs montrant qu'ils sont capables de réussir seuls. Parvenir à leur faire rattraper leur lacunes et difficultés pour qu'ils remontent leur niveau général fait également parti de mes missions.",
        en: "Since 2020, I am giving private teaching lessons to students (from 14 to 18 years old). I work with them throughout their academic journey, meeting with each one at least once a week. Depending on their needs, I explain course concepts, provide assistance with exercises, and create new practice material when necessary. The goal of these tutoring sessions is to restore students' self-confidence by equipping them with the tools to succeed on their own, while also helping them address any gaps in their knowledge or specific difficulties, ultimately raising their overall academic level.",
      },
      cartes: [
        {
          periode: { fr: "02/2026 – Présent", en: "02/2026 – Present" },
          titre: { fr: "TA, Product Design & Systems Engineering", en: "TA, Product Design & Systems Engineering" },
          texte: {
            fr: "Cours de Master à l'EPFL, suivi du même groupe d'étudiants tout au long du semestre pour un seul et même projet. Accompagnement des étudiants dans leur projet de conception, prototypage et tests, en les guidant tout en rapportant régulièrement leur avancée aux professeurs. Membre du jury pour les diverses présentations notées au cours du semestre.",
            en: "Master’s-level course at EPFL, this time serving as a coach for a new group with a new project. I supported the students throughout their design, prototyping, and testing process, providing guidance while regularly reporting their progress to the professors. Member of the jury for the various graded presentations throughout the semester.",
          },
        },
        {
          periode: { fr: "02/2026 – 06/2026", en: "02/2026 – 06/2026" },
          titre: { fr: "TA, Manufacturing Technologies", en: "TA, Manufacturing Technologies" },
          texte: {
            fr: "Cours de Bachelor : explication des concepts, aide aux exercices. Suivi du projet des étudiants : conseil, aide et partage des mes expériences pour mieux les aiguiller. Essais mécaniques sur échantillons pour identifier des matériaux inconnus.",
            en: "Bachelor course: explaining concepts, helping with exercises. Student's project monitoring : advising, helping, and sharing of my experiences to better guide them. Running mechanical tests on samples so students can identify unknown materials.",
          },
        },
        {
          periode: { fr: "2020 – Présent", en: "2020 – Present" },
          titre: { fr: "Cours particuliers", en: "Private tutoring" },
          texte: {
            fr: "Cours de physique et mathématiques, en présentiel et à distance pour des étudiants en classe de 9ème jusqu'à fin du gymnase.",
            en: "Physics and mathematics classes, in person and remote for students from 14 to 18 years old.",
          },
        },
      ],
    },
    competences: {
      titre: { fr: "Compétences techniques", en: "Technical skills" },
      items: [
        { titre: { fr: "Conception", en: "Design" }, texte: { fr: "CAO sur Fusion 360", en: "CAD in Fusion 360" } },
        { titre: { fr: "Fabrication", en: "Fabrication" }, texte: { fr: "Impression 3D, travail du bois, découpe laser, usinage, fabrication en salle grise, soudure", en: "3D printing, woodworking, laser cutting, machining, cleanroom fabrication, soldering" } },
        { titre: { fr: "Test et analyse", en: "Testing and analysis" }, texte: { fr: "Tests paramétriques, analyse de données, comparaison quantitative de performances", en: "Parametric testing, data analysis, quantitative performance comparison" } },
        { titre: { fr: "Programmation", en: "Programming" }, texte: { fr: "Développement d'applications Android, analyse de données. Langages : C, C++, Python, Matlab", en: "Android app development, data analysis. Languages: C, C++, Python, Matlab" } },
        { titre: { fr: "Gestion de projet", en: "Project management" }, texte: { fr: "Cahier des charges, diagramme de Gantt, répartition des rôles, gestion du budget", en: "Specifications, Gantt chart, role distribution, budget management" } },
      ],
    },
    hobbies: {
      titre: { fr: "Hobbies", en: "Hobbies" },
      items: [
        { titre: { fr: "Triathlon", en: "Triathlon" }, texte: { fr: "Natation - Cyclisme - Course à pied | Compétitions", en: "Swimm - Cycle - Run | Competition" } },
        { titre: { fr: "Jeu de rôle sur table", en: "Tabletop Role-Playing Games" }, texte: { fr: "Jeux de stratégie et de narration collaboratifs fondés sur le travail d’équipe, l’improvisation, la prise de décision rapide et la résolution créative de problèmes. Rédaction de scénarios et animation de parties.", en: "Collaborative strategy and narrative games built on teamwork, improvisation, rapid decision-making and creative problem solving. Script writing and table mastering." } },
       ],
    },
  },

  // Page CV : un fichier PDF par langue, déposés dans assets/cv/
  cv: {
    pdf: { fr: "assets/cv/cv-fr.pdf", en: "assets/cv/cv-en.pdf" },
    apercu: { fr: "assets/cv/cv-apercu-fr.png", en: "assets/cv/cv-apercu.png" },
    legendeApercu: { fr: "Aperçu du CV en PDF", en: "CV preview (PDF)" },
    bouton: { fr: "Télécharger le CV (PDF)", en: "Download CV (PDF)" },
    sections: [
      {
        titre: { fr: "Formation", en: "Education" },
        lignes: [
          {
            date: { fr: "En cours", en: "Ongoing" },
            titre: { fr: "Master en Microtechnique, avec mineur en Humanités Digitales EPFL", en: "Master's in Microengineering with minor in Digital Humanities, EPFL" },
            //detail: { fr: "Mineure en humanités digitales", en: "Minor in Digital Humanities" },
          },
          {
            date: { fr: "2025", en: "2025" },
            titre: { fr: "Bachelor en Microtechnique, EPFL", en: "Bachelor in Microengineering, EPFL" },
            //detail: { fr: "Mineure en humanités digitales", en: "Minor in Digital Humanities" },
          },
          {
            date: { fr: "2020", en: "2020" },
            titre: { fr: "Baccalauréat Scientifique (Bac S)", en: "Scientific Baccalauréat (Bac S)" },
            //detail: { fr: "Mineure en humanités digitales", en: "Minor in Digital Humanities" },
          },
        ],
      },
      {
        titre: { fr: "Expériences", en: "Experience" },
        lignes: [
          {
            date: { fr: "02/2026 – Présent", en: "02/2026 – Present" },
            titre: { fr: "Teaching Assistant, EPFL", en: "Teaching Assistant, EPFL" },
            detail: { fr: "Product Design & Systems Engineering (cours de master), Manufacturing Technologies (cours de bachelor)", en: "Product Design & Systems Engineering (Master course), Manufacturing Technologies (Bachelor course)" },
          },
          {
            date: "09/2025 – 01/2026",
            titre: { fr: "Projet de recherche de semestre, Center for Artificial Muscles", en: "Semester research project, Center for Artificial Muscles" },
            detail: { fr: "Fabrication en salle grise d'actionneurs (DEAs), tests paramétriques et analyses", en: "Cleanroom fabrication of actuators (DEAs), parametric testing and analysis" },
          },
          {
            date: "09/2025 – 01/2026",
            titre: { fr: "Product Design and Systems Engineering, EPFL", en: "Product Design and Systems Engineering, EPFL" },
            detail: { fr: "Création d'un système de récupération des eaux grises, conception de produit et prototypage sous budget de 500.-", en: " Creation of a greywater recovery system, designing a product and prototying under a CHF 500 budget" },
          },
          {
            date: { fr: "2020 – Présent", en: "2020 – Present" },
            titre: { fr: "Cours particuliers de physique et mathématiques", en: "Private tutoring in physics and mathematics" },
            detail: { fr: "Canton de Vaud, en présentiel et à distance", en: "Canton of Vaud, in person and remote" },
          },
          {
            date: { fr: "Été 2024", en: "Summer 2024" },
            titre: { fr: "Stage d'usinage, ETML, Lausanne", en: "Machining internship, ETML, Lausanne" },
            detail: { fr: "2 semaines pour apprendre à manipuler des outils et machines (tours, fraiseuses, assemblage)", en: "2 weeks to learn how to use tools and machines (lathe, mill, assembly)" },
          },
        ],
      },
      {
        titre: { fr: "Compétences", en: "Skills" },
        lignes: [
          {
            date: "",
            titre: "",
            detail: { fr: "Langage de programmation et analyse de données : C, C++, Python, Matlab", en: "Programming languages & Data Analysis: C, C++, Python, Matlab" },
          },
          {
            date: "",
            titre: "",
            detail: { fr: "CAD et Design : Fusion360.", en: "CAD & Design: Fusion360" },
          },
          {
            date: "",
            titre: "",
            detail: { fr: "Microfabrication: fabrication en salle grise (ISO 6)", en: "Microfabrication: cleanroom fabrication (ISO 6)" },
          },
          {
            date: "",
            titre: "",
            detail: { fr: "Travail d'équipe et communication", en: "Teamwork and communication" },
          },
        ],
      },
      {
        titre: { fr: "Langues", en: "Languages" },
        lignes: [
          {
            date: "",
            titre: "",
            detail: { fr: "Français : langue maternelle", en: "French: mother tongue" },
          },
          {
            date: "",
            titre: "",
            detail: { fr: "Anglais : niveau C1", en: "English: C1 level" },
          },
          {
            date: "",
            titre: "",
            detail: { fr: "Allemand : niveau B1", en: "German: B1 level" },
          },
        ],
      },
    ],
  },

  // Page Contact. Remplacer les valeurs entre crochets par les vraies.
  contact: {
    message: {
      fr: "N'hésitez pas à me contacter pour un stage de master de 6 mois en industrie, en mécatronique ou medtech, ou pour échanger sur un projet de conception, de prototypage ou de R&D.",
      en: "Feel free to get in touch about a 6-month Master's internship in industry, in mechatronics or medtech, or to discuss a design, prototyping or R&D project.",
    },
    champs: [
      { label: { fr: "Email", en: "Email" }, valeur: "samuel.aj.zimmermann@gmail.com", prefixe: "mailto:" },
      { label: { fr: "Téléphone", en: "Phone" }, valeur: "+33 7 82 72 26 43", prefixe: "tel:" },
      { label: { fr: "LinkedIn", en: "LinkedIn" }, valeur: "https://www.linkedin.com/in/samuel-zimmermann-05a933278/", prefixe: "", externe: true },
    ],
  },
};
