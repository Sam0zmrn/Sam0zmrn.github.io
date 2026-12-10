/* ==========================================================
   DONNÉES DES PROJETS
   Un objet par projet. Pour ajouter un projet : copier un objet
   existant, changer l'id et les textes, puis déposer les images
   dans assets/images/<id>/.
   Règles : texte entre guillemets, virgule après chaque élément,
   textes traduits sous la forme { fr: "...", en: "..." }.

   niveau : "phare" (grande carte) ou "autre" (petite carte)
   Un texte qui commence par [ s'affiche en gris : c'est un espace
   à compléter. Les blocs de texte sont facultatifs et libres.
   ========================================================== */

const PROJECTS = [

  {
    id: "cam",
    niveau: "phare",
    categorie: { fr: "Recherche · Microfabrication", en: "Research · Microfabrication" },
    periode: "09/2025 – 01/2026",
    titre: { fr: "Fabrication et caractérisation d'actionneurs à élastomère diélectrique", en: "Manufacturing and characterizing dielectric elastomer actuators" },
    resume: {
      fr: "Projet de semestre à Neuchâtel, au Centre pour Muscles Artificiels. Fabrication en salle blanche et caractérisation d'actionneurs (DEAs) pour réanimation faciale.",
      en: "Semester project in Neuchâtel, at the Center for Artificial Muscles. Cleanroom fabrication and characterisation of dielectric elastomer actuators (DEAs) for facial reanimation.",
    },
    image: "assets/images/cam/crane.jpeg",
    miniature: "assets/images/cam/miniature.jpeg",
    bandeau: [
      "assets/images/cam/crane.jpeg",
      "assets/images/cam/miniature.jpeg",
      "assets/images/cam/sallegrise.jpeg",
    ],
    reperes: {
      cadre: { fr: "Projet de semestre de recherche, EPFL - Centre pour Muscles Artificiels, Neuchâtel.", en: "Semester research project, EPFL - Center for Artificial Muscles, Neuchâtel." },
      role: { fr: "Fabrication en autonomie en salle blanche et laboratoire, tests et analyse", en: "Independent fabrication in cleanroom and lab, testing and analysis" },
      outils: { fr: "Découpeuse laser, Équipements salle-grise, Matlab, LabView", en: "Laser cutting, Grey-room equipment, Matlab, LabView" },
      resultat: { fr: "Fabrication et caractérisation réussies. Identification des problèmes de connexion et mise en place de solutions pour y remédier.", en: "Successful fabrication and characterization. Effectively found connection issues and ways to solve them." },
    },
    blocs: [
      {
        titre: { fr: "Contexte et problème", en: "Context and challenge" },
        texte: {
          fr: "La paralysie du visage touche 3.5 millions de personnes par an et les ressources actuelles pour les soigner ne sont pas satisfaisantes. Dans ce contexte, le CAM aborde le problème de réanimation faciale grâce aux DEAs. Le but du projet était de fabriquer des DEAs avec différents paramètres (biais mécaniques, tailles) et de trouver la configuration la plus optimale pour la réanimation faciale.",
          en: "Facial paralysis affects 3.5 million people annually, and current treatment resources are inadequate. Against this backdrop, the CAM is addressing the challenge of facial reanimation using DEAs. The project’s objective was to fabricate DEAs with varying parameters (mechanical biasing, size) and to determine the optimal configuration for facial reanimation.",
        },
      },
      {
        titre: { fr: "Ma contribution", en: "My contribution" },
        texte: {
          fr: "J'ai géré la fabrication en salle grise des actionneurs. J'ai ensuite réalisé en autonomie des tests paramétriques puis me suis occuper de l'analyse des résultats et leurs interprétations. J'ai également mené des tests électriques pour comprendre et corriger des problèmes de connexion pouvant survenir.",
          en: "I managed the fabrication of actuators in a cleanroom environment. I subsequently independently conducted parametric tests, followed by an analysis and interpretation of the results. I also performed electrical tests to identify and resolve potential connection issues.",
        },
      },
      {
        titre: { fr: "Méthodes et analyse", en: "Methods and analysis" },
        texte: {
          fr: "J'ai participé au design et fabrication en salle grise avec des DEAS. Une fois fabriqués, j'ai effectué une caractérisation des DEAs construits avec différents paramètres. Tout au long du semestre différents matériels, équipements et logiciels ont été utilisés (masques, applicateur de films, centrifugeuse, transformateur électrique, câblage, connexion, Matlab, Labview, Inkscape). Les données des tests ont été analysées avec Matlab pour identifier les configurations optimales. Ce travail s'accompagnait de la rédaction d'un rapport scientifique et d'une présentation orale devant l'ensemble du laboratoire.",
          en: "I participated in the design and fabrication of DEAs in a cleanroom environment. Once fabricated, I characterized the DEAs by evaluating various parameters. Throughout the semester, a range of materials, equipment, and software were utilized (masks, film applicators, a centrifuge, power supply units, wiring, connectors, Matlab, LabVIEW, and Inkscape). The test data were analyzed using Matlab to identify optimal configurations through a quantitative comparison of performance. This work was accompanied by the preparation of a scientific report and an oral presentation before the entire laboratory.",
        },
        images: [
          { src: "assets/images/cam/procede.png", legende: { fr: "Procédé de fabrication", en: "Fabrication process" } },
          { src: "assets/images/cam/set-up.png", legende: { fr: "Banc de test", en: "Test setup" } },
          { src: "assets/images/cam/exp.jpeg", legende: { fr: "exp", en: "exp" } },
        ],
      },
      {
        titre: { fr: "Résultats", en: "Results" },
        texte: {
          fr: "Les résulats quantitatifs appartiennent au laboratoire et ne sont pas publiques. Cependant, le projet s'est très bien déroulé, les objectifs posés en début de semestre avec mon superviseur ont été atteint. Une lettre de recommandation m'a été donnée pour mon travail et mes résultats.",
          en: "The quantitative results belong to the laboratory and are not public. However, the project went very well, and the objectives set at the beginning of the semester with my supervisor were met. I received a recommendation letter in recognition of my work and results.",
        },
        images: [
          { src: "assets/images/cam/resultats1.jpeg", legende: { fr: "Comparaison des configurations", en: "Configuration comparison" } },
          { src: "assets/images/cam/PdS-beaux-DEAs.png", legende: { fr: "Comparaison des configurations", en: "Configuration comparison" } },
          //{ src: "assets/images/cam/PdS-DEA1.jpg", legende: { fr: "Comparaison des configurations", en: "Configuration comparison" } },
        ],
        lien: {
          label: { fr: "Ma lettre de recommandation", en: "My recommendation letter" },
          href: "assets/docs/Reco-letter.pdf",
        },
      },
      {
        titre: { fr: "Bilan", en: "Takeaways" },
        texte: {
          fr: "Ce projet était complet et polyvalent, mené dès le début de mon master. J’ai présenté mon travail à plusieurs reprises devant l’ensemble des membres du laboratoire, tenu les délais et géré les imprévus du labo pour m’adapter à l’équipe. Cela m’a offert un premier contact concret avec le monde académique et professionnel, et m’a permis d’acquérir de nouvelles compétences en microfabrication et en analyse de données.",
          en: "A complete and versatile project, carried out at the very start of my master’s. I presented my work several times to the entire laboratory team, met deadlines, and handled unexpected lab constraints to adapt to the team. It gave me my first hands-on experience of the academic and professional world, and allowed me to develop new skills in microfabrication and data analysis.",
        },
      },
    ],
  },

  {
    id: "aquabend",
    niveau: "phare",
    categorie: { fr: "Design · Prototypage", en: "Design · Prototyping" },
    periode: "09/2025 – 01/2026",
    titre: { fr: "Products Design and Systems Engineering: système de récupération d'eau", en: "Products Design and Systems Engineering: reuse water system" },
    resume: {
      fr: "Conception et intégration d'un système de récupération des eaux grises de douche et réinjection dans le réservoire WC. Création d'un prototype fonctionnel sous contrainte de budget et de temps.",
      en: "has to learn relevant methods to the actual implementation in a hands-on practice of product development. Shower greywater recovery system, functional prototype built under a strict budget and hard deadlines.",
    },
    image: "assets/images/aquabend/group.jpg",
    miniature: "assets/images/aquabend/minia.jpg",
    bandeau: [
      "assets/images/aquabend/protoled.jpeg",
      "assets/images/aquabend/group.jpg",
      "assets/images/aquabend/PDSE-backplate.png",
    ],
    reperes: {
      cadre: { fr: "Cours et projet Products Design & Systems Engineering, EPFL", en: "Product Design & Systems Engineering course and project, EPFL" },
      role: { fr: "Gestion de projet, conception de systèmes, implémentation et prototypage", en: "Project management, system design and prototyping" },
      outils: { fr: "Fusion 360, impression 3D, travail du bois, découpe laser", en: "Fusion 360, 3D printing, woodworking, laser cutting" },
      resultat: { fr: "Prototype 100% fonctionnel avec un taux d'erreur de 0% dans le système - Jusqu'à 60 % de l'eau de douche récupérée", en: "Up to 60% of shower water recovered" },
    },
    blocs: [
      {
        titre: { fr: "Contexte et problème", en: "Context and challenge" },
        texte: {
          fr: "Ce projet intervient dans le cadre du cours Products Design & Systems Engineering. Le but de ce cours est de définir une problématique, de concevoir une solution microtechnique répondant aux besoins de différents stakeholders puis d'en fabriquer le prototype avec une contrainte de budget de 500 CHF. Notre projet répond au problème du gaspillage d'eau domestique grâce à un système de récupération des eaux grises. Il comprend une analyse de marché, la définition des besoins des utilisateurs et une évaluation de la faisabilité d'un produit domestique durable.",
          en: "This project is part of the Product Design & Systems Engineering course. The goal of the course is to define a problem, design a micro-technical solution that meets the needs of various stakeholders and the market, and manufacture a prototype within a budget of CHF500. Our project addresses domestic water waste through a greywater recovery system. It includes a market analysis, a definition of user needs, and a feasibility assessment for a sustainable household product.",
        },
      },
      {
        titre: { fr: "Ma contribution", en: "My contribution" },
        texte: {
          fr: "Au sein d'une équipe de 5 personnes, j'ai été impliqué dans le choix de la problématique, à l'étude du marché et ai participé à la définition du concept du produit. J'ai rédigé le cahier des charges et réalisé l'analyse de risques du produit. J'ai établi le diagramme de Gantt, réparti les rôles et participé à la gestion du budget. Enfin, j'ai contribué à la conception, à la construction et à l'assemblage du prototype puis ai participé à la réalisation des tests de validation du produit.",
          en: "As part of a 5-member team, I participated in defining the project scope, conducting market research, and developing the product concept. I drafted the requirements and made the risks analysis. I created the Gantt chart, defined role assignments, and managed the budget. Finally, I contributed to the design, construction, and assembly of the prototype and conducted product validation tests.",
        },
      },
      {
        titre: { fr: "Démarche", en: "Approach" },
        texte: {
          fr: "Le projet s'est déroulé en 4 étapes : choisir une problématique, développer une idée de produit viable sur le marché actuel, la concevoir puis créer un prototype. Le prototype fonctionnel a été conçu sur Fusion 360, puis fabriqué grâce au travail du bois, à l'impression 3D, et à la découpe laser, au câblage électrique et à l'assemblage de composants sous une contrainte stricte de 500 CHF de budget. Les principaux défis étaient l'étanchéité et le réglage des paramètres pour atteindre un taux de réussite maximal.",
          en: "The project was strutured around four stages: selecting a problem to address, developing a product idea viable in the current market, designing the product, and creating a prototype. The functional prototype was designed using Fusion 360 and manufactured through woodworking, 3D printing, laser cutting, electrical assembly, and hardware integration, all within a strict budget of CHF500. The main challenges involved ensuring watertightness and fine-tuning parameters to achieve the highest possible success rate.",
        },
        images: [
          { src: "assets/images/aquabend/conception2.png", legende: { fr: "Conception sur Fusion 360", en: "Design in Fusion 360" } },
          { src: "assets/images/aquabend/elec.png", legende: { fr: "Elec", en: "Elec" } },
          //{ src: "assets/images/aquabend/PDSE-Proto.png", legende: { fr: "Prototype", en: "Prototype" } },
        ],
      },
      {
        titre: { fr: "Résultats", en: "Results" },
        texte: {
          fr: "Projet terminé avec succès : le prototype livré dans les temps et sous le budget. Aucune fuite d'eau détectée, récupération d'eau de douche avec un taux de 100 % d'exactitude de tri entre eau claire et eau savonneuse. Dans des conditions d'usage typiques, cela représente environ 22 L d'eau réutilisée par personne et pour une douche par jour, soit environ 50 % des besoins de chasse d'eau.",
          en: "Project successfully completed: prototype delivered under budget. No water leaks detected; shower water recovery system achieves 100% accuracy in distinguishing between greywater and soapy water. Under typical usage conditions, this translates to approximately 22 liters of water reused per person per day, enough to cover about 50% of the water required for toilet flushing.",
        },
      },
      {
        titre: { fr: "Bilan", en: "Takeaways" },
        texte: {
          fr: "Ce projet a été extrêmement enrichissant sur plusieurs niveaux : c'était un jeu de « start-up simulation », il y avait une sensation de compétition avec d'autres groupes aux problématiques similaires, et ce projet a permis des découvertes et expérimentations de beaucoup d'aspects de l'industrie (hard deadlines, Concept of Operations (ConOps), Critical Design Review, rush de fin). Une telle expérience a été réalisée à grande échelle pour un cours de l'EPFL car le projet s'effectuait sur tout le semestre et valait 10 ECTS. J'ai pu développer mes compétences en gestion de projet, conception de systèmes et prototypage, ainsi que ma capacité à travailler en équipe et à communiquer efficacement.",
          en: "This project was extremely enriching on several levels: it functioned as a « start up simulation », complete with a sense of competition against other groups tackling similar challenges. It offered the opportunity to explore and experiment with many facets of the industry, such as strict deadlines, Concepts of Operations (ConOps), Critical Design Reviews (CDR), and the intense final rush to completion. As an EPFL course, this experience was conducted on a large scale, spanning the entire semester and carrying a value of 10 ECTS credits. Through it, I was able to develop my skills in project management, systems design, and prototyping, as well as my ability to work effectively within a team and communicate with others.",
        },
      },
    ],
  },

  {
    id: "android",
    niveau: "autre",
    categorie: { fr: "Application mobile", en: "Mobile app" },
    periode: "09/2025 – 01/2026",
    titre: { fr: "Duels de pas sur carte", en: "Step duels on a map" },
    resume: {
      fr: "Application Android multi-utilisateurs avec tracé en direct sur Google Maps.",
      en: "Multi-user Android app with live route drawing on Google Maps.",
    },
    image: "assets/images/kotlin/group.jpg",
    miniature: "assets/images/kotlin/minia2222.png",
    bandeau: [
      "assets/images/kotlin/écran-accueil.png",
      "assets/images/kotlin/google-maps.png",
      "assets/images/kotlin/duel2.png",
    ],
    reperes: {
      cadre: { fr: "Projet pour le cours : Travaux pratiques de développement d'applications pour tablettes et smartphones", en: "Project for the course: Lab on app development for tablets and smartphones" },
      role: { fr: "Création de profil et connexion, Ajout d’amis et liste d’amis,  Intégration de la carte (Google Maps)", en: "Profile creation and login, Adding friends and friends list, Map integration (Google Maps)" },
      outils: { fr: "Kotlin, Android, API Google Maps", en: "Kotlin, Android, Google Maps API" },
      resultat: "",
    },
    blocs: [
      {
        titre: { fr: "Contexte et problème", en: "Context and challenge" },
        texte: {
          fr: "Ce projet a été réalisé dans le cadre du cours Lab on apps development for tablets, smartphones and smartwatches à l’EPFL, consacré à la programmation d’applications Android et à la gestion de l’énergie au niveau système, avec pour objectif de développer des applications à faible consommation. Notre équipe de 3 étudiants a développé une application où plusieurs utilisateurs se lancent des duels de pas, sur une durée qu’ils définissent. Elle a été conçue pour smartphone et tablette, ainsi que pour smartwatch.",
          en: "This project was carried out as part of the course Lab on apps development for tablets, smartphones and smartwatches at EPFL, which covers Android application programming and system-level power management, with the aim of building low-power applications. Our team (3 membres) developed an app in which several users challenge each other to step duels over a duration they set themselves. It was designed for smartphones and tablets, as well as for smartwatches.",
        },
      },
      {
        titre: { fr: "Ma contribution", en: "My contribution" },
        texte: {
          fr: "Au sein d'un groupe de 3, j'ai développé les fonctionnalités suivantes : la création de profil et la connexion, l’ajout d’amis avec la liste d’amis, et l’intégration de la carte (Google Maps) avec l'affichage et la mémorisation des positions de l'utilisateur en direct.",
          en: "Within a group of 3, I developed the following features: profile creation and login, friend management (adding friends and the friends list), and map integration (Google Maps) to display and save the user's real-time location.",
        },
      },
      {
        titre: { fr: "Démarche", en: "Approach" },
        texte: {
          fr: "L'application suit une organisation en couches : des repositories pour l'accès aux données Firestore, des ViewModels pour la logique et des écrans pour l'affichage. Le profil repose sur une collection d'utilisateurs avec une classe de données définie ; il valide les données saisies et détecte une session déjà ouverte au lancement. La partie amis permet de lire et de modifier les utilisateurs, de les rechercher et de changer de pseudo. Les positions quotidiennes sont stockées dans une collection dédiée : la carte écoute les mises à jour du tracé et affiche les positions en direct grâce à l'API Google Maps.",
          en: "The application follows a layered architecture: repositories for accessing Firestore data, ViewModels for business logic, and screens for the user interface. The profile module manages user data using a defined data class, validates user input, and detects existing sessions upon launch. The Friends feature enables users to search for others, update their own display names, and manage their friend connections. The map feature utilizes a dedicated collection for daily location data; it listens for updates to the user's path and displays these positions in real time on a Google Maps interface, integrated via an API.",
        },
        images: [
          { src: "assets/images/kotlin/Kotlin Architecture.png", legende: { fr: "Captures d'écran", en: "Screenshots" } },
          { src: "assets/images/kotlin/Kotlin High Level Overview.png", legende: { fr: "Schéma d'architecture", en: "Architecture diagram" } },
        ],
      },
      {
        titre: { fr: "Résultats", en: "Results" },
        texte: {
          fr: "L'application permet de créer un profil, de se connecter et de retrouver directement sa session à l’ouverture. Les utilisateurs peuvent chercher des amis, les ajouter, suivre leur liste en direct et changer de pseudo sans casser leurs liens, grâce à la lecture en direct de l’identifiant. Sur la carte, le tracé de toutes les positions enregistrées depuis le début de la journée s’affiche sous forme de polyligne et se met à jour en temps réel. Chaque utilisateur peut créer un duel avec n’importe lequel de ses amis et en choisit la durée. Son adversaire reçoit une notification et la compétition démarre dès que le duel est accepté. Celui ou celle qui fera le plus grand nombre de pas à la fin du temps imparti remportera le duel.",
          en: "The application allows users to create a profile, log in, and resume their session immediately upon opening the app. Users can search for and add friends, follow their activity in real time, and change their username without breaking existing connections, thanks to a system that dynamically tracks their unique identifier. On the map, the path of all locations recorded since the start of the day is displayed as a polyline, which updates in real time. Users can initiate a duel with any of their friends and specify its duration. The opponent receives a notification, and the competition begins as soon as the challenge is accepted. The person with the highest number of steps at the end of the set time wins the duel.",
        },
        /*images: [
          { src: "assets/images/android/demo.jpg", legende: { fr: "Démonstration", en: "Demo" } },
        ],*/
      },
      {
        titre: { fr: "Bilan", en: "Takeaways" },
        texte: {
          fr: "Ce projet m'a donné l'occasion de travailler sur plusieurs briques et de me familiariser avec la création d'une application mobile Android. Une première expérience avec Firebase et l'API Google Maps m'a permis de comprendre les enjeux liées à la gestion des données en temps réel et à l'intégration de services externes.",
          en: "This project allowed me to work across several layers and familiarize myself with the creation of an Android mobile application. My initial experience with Firebase and the Google Maps API gave me insight into the challenges involved in managing real-time data and integrating external services.",
        },
      },
    ],
  },

  {
    id: "reddit",
    niveau: "autre",
    categorie: { fr: "Data · Humanités digitales", en: "Data · Digital humanities" },
    periode: "03/2026 – 06/2026",
    titre: { fr: "Cybersécurité sur Reddit", en: "Cybersecurity on Reddit" },
    resume: {
      fr: "Étude sur les réactions des utilisateurs de la plateforme après des incidents informatiques.",
      en: "Study of users reactions after cybersecurity incidents.",
    },
    miniature: "assets/images/DH/Reddit.png",
    image: "assets/images/DH/Reddit.png",
    reperes: {
      cadre: { fr: "Projet pour le cours : Computational Social Media", en: "Project for the course: Computational Social Media" },
      role: { fr: "Méthodologie et pipeline creation, TF-IDF", en: "Methodology and pipeline creation, TF-IDF" },
      outils: { fr: "Python", en: "Python" },
      resultat: "",
    },
    blocs: [
      {
        titre: { fr: "Contexte et problème", en: "Context and challenge" },
        texte: {
          fr: "Projet de groupe réalisé dans le cadre du cours Computational Social Media. Les fuites de données reviennent régulièrement, et une large majorité d’Américains se dit inquiète de l’usage de ses données par les entreprises et le gouvernement. Question posée pour cette étude : comment les communautés Reddit consacrées à la cybersécurité et à la vie privée réagissent-elles aux grandes fuites de données, et cette réaction évolue-t-elle d’un incident à l’autre ? Nous avons étudié quatre fuites majeures, une par année de 2023 à 2026.",
          en: "A group project carried out as part of the Computational Social Media course. Data breaches occur regularly, and a large majority of Americans express concern regarding how their data is used by companies and the government. The research question for this study is: how do Reddit communities focused on cybersecurity and privacy respond to major data breaches, and does this response evolve from one incident to the next? We examined four major breaches, one for each year from 2023 to 2026.",
        },
      },
      {
        titre: { fr: "Ma contribution", en: "My contribution" },
        texte: {
          fr: "Au sein d'un groupe de 4, je me suis occupé de définir la méthodologie et la pipeline, puis de l'analyse TF-IDF : pour chaque fuite, j’ai entraîné un vectoriseur sur le corpus correspondant et comparé les scores sur trois périodes, soit les deux semaines précédant l'incident, la semaine suivant son annonce et les trois semaines d'après.",
          en: "As part of a four-person team, I was responsible for establishing the methodology and the pipeline. I then took charge of the TF-IDF analysis: for each leak, I trained a vectorizer on the corresponding corpus and compared the scores from the week before the incident, the week following the incident, and the three weeks thereafter.",
        },
      },
      {
        titre: { fr: "Démarche", en: "Approach" },
        texte: {
          fr: "Deux approches menées en parallèle. En top-down, nous avons sélectionné quatre fuites majeures (T-Mobile, Change Healthcare, Aflac, Conduent) et comparé le discours sur Reddit avant (2 semaines), pendant (1 semaine) et après (3 semaines). En bottom-up, nous sommes partis des pics de fréquences des mots « leak » et « breach » pour retrouver les événements correspondants. Les données (posts et commentaires de six subreddits, anonymisés) ont été analysées au moyen de statistiques générales, d'une analyse de sentiment, de TF-IDF et d'une modélisation de sujets (LDA).",
          en: "Two parallel approaches were employed. In a top-down approach, we selected four major data breaches (T-Mobile, Change Healthcare, Aflac, and Conduent) and compared the discourse on Reddit before (2 weeks), during (1 week), and after (3 weeks) each event. In a bottom-up approach, we identified spikes in the use of the terms « leak » and « breach » to trace them back to the corresponding events. The data (consisting of anonymized posts and comments from six subreddits) were analyzed using general statistics, sentiment analysis, TF-IDF, and topic modeling (LDA).",
        },
      },
      {
        titre: { fr: "Résultats", en: "Results" },
        texte: {
          fr: "Les fuites ne provoquent pas de hausse mesurable de l’activité : le volume de posts reste stable dans les grands subreddits, et les variations de sentiment restent localisées dans quelques communautés de niche. En TF-IDF, seule la fuite T-Mobile fait émerger un vocabulaire propre, qui évolue vers la protection (« help », « protect », « secure »). Pour les trois autres, soit le discours est noyé par des événements extérieurs, comme CrowdStrike ou la vérification d'âge sur Discord, soit aucun terme spécifique n'apparaît. Les communautés semblent donc davantage réagir aux débats politiques qu'aux fuites elles-mêmes.",
          en: "The leaks do not trigger any measurable surge in activity: the volume of posts remains stable across major subreddits, and shifts in sentiment stay confined to a few niche communities. In terms of TF-IDF analysis, only the T-Mobile leak gives rise to a distinct vocabulary, one that gravitates toward protection-related terms (e.g., « help », « protect », « secure »). For the other three cases, the discourse is either drowned out by external events, such as the CrowdStrike incident or age-verification policies on Discord, or simply lacks any specific, recurring terminology. Consequently, these communities respond more to political debates than to the leaks themselves.",
        },
      },
      {
        titre: { fr: "Bilan", en: "Takeaways" },
        texte: {
          fr: "Ce projet montre que Reddit offre une vision partielle de la réaction du public aux cyberattaques, davantage guidée par l'actualité politique que par les fuites de données elles-mêmes. Il m'a permis de mettre en pratique l'analyse de texte (TF-IDF) sur un vrai corpus, et d'en mesurer les limites : jargon, ironie et petits subreddits dont le vocabulaire trop pauvre pour être exploité. Avec seulement quatre incidents, les résultats manquent de puissance statistique, d'où des pistes d'amélioration : varier la taille des fenêtres temporelles et ajouter des périodes de contrôle.",
          en: "This project demonstrates that Reddit offers a partial view of the public reaction to cyberattacks, one driven more by political current events than by the leaks themselves. It provided an opportunity to apply text analysis (TF-IDF) to a real-world corpus and to gauge its limitations, such as the challenges posed by jargon, irony, and smaller subreddits with vocabularies too limited for meaningful analysis. Given that the study covers only four incidents, the results lack statistical power; potential improvements include varying the duration of the time windows and incorporating control periods.",
        },
      },
    ],
  },
/*
  {
    id: "time-atlas",
    niveau: "autre",
    encours: true,
    categorie: { fr: "Data · Humanités digitales", en: "Data · Digital humanities" },
    titre: { fr: "Time Atlas : généalogie computationnelle", en: "Time Atlas: computational genealogy" },
    resume: {
      fr: "Projet de master : couche personnes et parenté du Time Atlas, par la généalogie computationnelle pour l'histoire numérique.",
      en: "Master's project: the people and kinship layer of the Time Atlas, using computational genealogy for digital history.",
    },
    image: "assets/images/time-atlas/principale.jpg",
    blocs: [
      {
        titre: { fr: "Contexte", en: "Context" },
        texte: {
          fr: "Projet de master en cours : conception de la couche personnes et parenté du Time Atlas, par la généalogie computationnelle pour l'histoire numérique.",
          en: "Ongoing Master's project: designing the people and kinship layer of the Time Atlas, using computational genealogy for digital history.",
        },
      },
    ],
  },*/

];
