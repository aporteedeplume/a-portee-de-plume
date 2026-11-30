/* Catalogue de produits — À portée de plume
   Fichier partagé entre catalogue.html, fiche-produit.html et commande.html (panier).

   Pour ajouter un article : dupliquer un objet ci-dessous et changer les valeurs.
   - id : identifiant unique, sans espace (utilisé dans les URL ?id=...)
   - category : voir CATEGORIES ci-dessous (utilisé par les filtres du catalogue)
   - theme : (optionnel) 'oiseaux' | 'insectes' | ... — permet un sous-filtre dans le catalogue
     dès qu'une catégorie contient des articles de plusieurs thèmes différents (actuellement
     utile pour "Autocollants" ; s'activera aussi pour "Illustrations à colorier" le jour où
     un lot non-oiseaux y sera ajouté).
   - price : prix en euros, ou null si le prix n'est pas encore fixé ("Prix à venir").
   - weight : poids en grammes (utilisé en arrière-plan pour calculer les frais de port,
     jamais affiché au client), ou null si inconnu pour le moment.
   - available : false = l'article est visible dans le catalogue mais ne peut pas être
     ajouté à la sélection. Le badge affiché est "Arrive prochainement" par défaut.
   - availabilityLabel : (optionnel, avec available: false) texte personnalisé affiché à la
     place de "Arrive prochainement" — utile par exemple pour une rupture de stock ponctuelle
     sur un article déjà commercialisé : availabilityLabel: "Rupture de stock".
   - priceLabel : (optionnel) texte affiché à la place du prix, ex. "0,18 € l'illustration".
   - customSet : (optionnel) transforme l'article en « set personnalisable » : le client coche des
     espèces (liste dans species.js) et choisit un papier ; le prix = nombre d'espèces × unitPrice.
     Voir l'article icoo0 ci-dessous.
   - speciesCount : (optionnel, carnets d'observation) nombre d'espèces présentées.
   - shortDesc : une phrase courte pour la vignette du catalogue.
   - longDesc : la description complète de la fiche produit. Peut être :
       • une simple chaîne de texte (un seul paragraphe), ou
       • un tableau, pour plusieurs paragraphes et un intertitre :
         [ "premier paragraphe", { heading: "Un intertitre" }, "paragraphe suivant", ... ]
   - specs : (optionnel) tableau de caractéristiques affiché sur la fiche produit,
     sous forme de paires [label, valeur] : [["Format", "A5"], ["Couverture", "souple"], ...]
   - icon : clé d'illustration de secours (utilisée tant qu'aucune vraie photo n'est disponible),
     voir ICONS dans icons.js
   - images : (optionnel) tableau de chemins vers les vraies photos du produit, dans l'ordre
     d'affichage — ex. ["images/coo1-a.png", "images/coo1-b.png"]. Dès qu'un produit a ce champ,
     ses vraies photos remplacent l'illustration de secours partout sur le site (catalogue, fiche
     produit avec galerie, panier). Pour ajouter une photo, dépose le fichier dans le dossier
     images/ et ajoute son chemin au tableau.
   - relatedAddonId : (optionnel, sur un carnet) id d'un lot d'illustrations à colorier
     compatible, affiché en suggestion sur la fiche du carnet.
   - relatedTo : (optionnel, sur un lot d'illustrations ou un autocollant) liste des id de
     carnets compatibles, affichée en suggestion sur la fiche de l'article.
*/
const PRODUCTS = [
  {
    id: "coo1",
    images: ["images/coo1-a.png", "images/coo1-b.jpg", "images/coo1-c.jpg", "images/coo1-d.jpg", "images/coo1-e.jpg", "images/coo1-f.jpg", "images/coo1-g.jpg", "images/coo1-h.jpg", "images/coo1-i.jpg"],
    ref: "COO1",
    name: "Mon carnet d'observation d'oiseaux : 20 espèces de France",
    category: "carnets-observation",
    theme: "oiseaux",
    price: 11,
    weight: 120,
    speciesCount: 20,
    available: true,
    shortDesc: "Un carnet pour découvrir les oiseaux, apprendre à les reconnaître et garder une trace de chaque observation.",
    longDesc: [
      "Pensé pour être accessible à tous, ce carnet vous accompagne à la découverte de 20 espèces d'oiseaux parmi les plus connues en France. Il convient aussi bien aux débutants qu'aux amateurs de nature, aux adultes comme aux enfants.",
      { heading: "Un carnet pour apprendre et observer" },
      "Chaque espèce est présentée sur une double page. À gauche, une fiche descriptive permet de mieux connaître l'oiseau : apparence, habitat, comportement, alimentation, chant ou encore période d'observation.",
      "À droite, une page est dédiée à votre propre rencontre avec l'espèce. Vous pouvez y noter la date, le lieu, vos observations personnelles et ajouter un dessin ou une photographie. Le nom de l'espèce est accompagné de mes illustrations originales en couleur du mâle et de la femelle.",
      "Un tableau de suivi permet de repérer facilement les espèces déjà observées et de conserver leur date d'observation.",
      "À la fin du carnet, plusieurs pages sont réservées aux notes, croquis et illustrations complémentaires, avec une partie lignée pour le texte et une zone libre pour les illustrations.",
      "Pour ceux qui n'ont pas la possibilité de dessiner ou d'imprimer des photos, des illustrations à colorier sont également disponibles séparément dans la boutique, à replacer sur la page de l'espèce correspondante.",
      "Le carnet devient ainsi, au fil des sorties, à la fois un outil de découverte et un souvenir personnel de vos rencontres avec les oiseaux."
    ],
    specs: [
      ["Format", "A5"],
      ["Couverture", "souple"],
      ["Contenu", "20 espèces d'oiseaux"],
      ["Illustrations", "originales et en couleur"],
      ["Public", "enfants et adultes, débutants comme amateurs d'oiseaux"]
    ],
    icon: "heron",
    relatedAddonId: "icoo1"
  },
  {
    id: "coo2",
    images: ["images/coo2-a.png", "images/coo2-b.jpg", "images/coo2-c.jpg", "images/coo2-d.jpg", "images/coo2-e.jpg", "images/coo2-f.jpg", "images/coo2-g.jpg", "images/coo2-h.jpg"],
    ref: "COO2",
    name: "Mon carnet d'observation d'oiseaux : 30 espèces de France",
    category: "carnets-observation",
    theme: "oiseaux",
    price: 13,
    weight: 150,
    speciesCount: 30,
    available: true,
    shortDesc: "Un carnet pour découvrir les oiseaux, apprendre à les reconnaître et garder une trace de chaque observation.",
    longDesc: [
      "Pensé pour être accessible à tous, ce carnet vous accompagne à la découverte de 30 espèces d'oiseaux de France. Il convient aussi bien aux débutants qu'aux amateurs de nature, aux adultes comme aux enfants.",
      { heading: "Un carnet pour apprendre et observer" },
      "Chaque espèce est présentée sur une double page. À gauche, une fiche descriptive permet de mieux connaître l'oiseau : apparence, habitat, comportement, alimentation, chant ou encore période d'observation.",
      "À droite, une page est dédiée à votre propre rencontre avec l'espèce. Vous pouvez y noter la date, le lieu, vos observations personnelles et ajouter un dessin ou une photographie. Le nom de l'espèce est accompagné de mes illustrations originales en couleur du mâle et de la femelle.",
      "Un tableau de suivi permet de repérer facilement les espèces déjà observées et de conserver leur date d'observation.",
      "À la fin du carnet, plusieurs pages sont réservées aux notes, croquis et illustrations complémentaires, avec une partie lignée pour écrire et une zone libre pour dessiner.",
      "Pour ceux qui n'ont pas la possibilité de dessiner ou d'imprimer des photos, des illustrations à colorier sont également disponibles séparément dans la boutique, à replacer sur la page de l'espèce correspondante.",
      "Le carnet devient ainsi, au fil des sorties, à la fois un outil de découverte et un souvenir personnel de vos rencontres avec les oiseaux."
    ],
    specs: [
      ["Format", "A5"],
      ["Couverture", "souple"],
      ["Contenu", "30 espèces d'oiseaux"],
      ["Illustrations", "originales et en couleur"],
      ["Public", "enfants et adultes, débutants comme amateurs d'oiseaux"]
    ],
    icon: "wader",
    relatedAddonId: "icoo2"
  },
  {
    id: "coo3",
    images: ["images/coo3-a.png", "images/coo3-b.jpg", "images/coo3-c.jpg", "images/coo3-d.jpg", "images/coo3-e.jpg", "images/coo3-f.jpg", "images/coo3-g.jpg", "images/coo3-h.jpg"],
    ref: "COO3",
    name: "Mon carnet d'observation d'oiseaux : 50 espèces de France",
    category: "carnets-observation",
    theme: "oiseaux",
    price: 15,
    weight: 200,
    speciesCount: 50,
    available: true,
    shortDesc: "Un carnet plus complet pour découvrir les oiseaux, apprendre à les reconnaître et garder une trace de chaque observation.",
    longDesc: [
      "Ce carnet réunit en un seul volume les espèces présentées dans les carnets 20 espèces de France et 30 espèces de France. Avec ses 50 espèces d'oiseaux de France, il constitue une version plus complète, idéale pour ceux qui souhaitent tout regrouper dans un seul carnet.",
      "Il convient aussi bien aux débutants qu'aux amateurs de nature, aux adultes comme aux enfants.",
      { heading: "Un carnet pour apprendre et observer" },
      "Chaque espèce est présentée sur une double page. À gauche, une fiche descriptive permet de mieux connaître l'oiseau : apparence, habitat, comportement, alimentation, chant ou encore période d'observation.",
      "À droite, une page est dédiée à votre propre rencontre avec l'espèce. Vous pouvez y noter la date, le lieu, vos observations personnelles et ajouter un dessin ou une photographie. Le nom de l'espèce est accompagné de mes illustrations originales en couleur du mâle et de la femelle.",
      "Un tableau de suivi permet de repérer facilement les espèces déjà observées et de conserver leur date d'observation.",
      "À la fin du carnet, plusieurs pages sont réservées aux notes, croquis et illustrations complémentaires, avec une partie lignée pour écrire et une zone libre pour dessiner.",
      "Pour ceux qui n'ont pas la possibilité de dessiner ou d'imprimer des photos, des illustrations à colorier sont également disponibles séparément dans la boutique, à replacer sur la page de l'espèce correspondante.",
      "Le carnet devient ainsi, au fil des sorties, à la fois un outil de découverte et un souvenir personnel de vos rencontres avec les oiseaux."
    ],
    specs: [
      ["Format", "A5"],
      ["Couverture", "souple"],
      ["Contenu", "50 espèces d'oiseaux"],
      ["Illustrations", "originales et en couleur"],
      ["Public", "enfants et adultes, débutants comme amateurs d'oiseaux"]
    ],
    icon: "ibis",
    relatedAddonId: "icoo3"
  },
  {
    id: "coo4",
    images: ["images/coo4-a.png", "images/coo4-b.jpg", "images/coo4-c.jpg", "images/coo4-d.jpg", "images/coo4-e.jpg", "images/coo4-f.jpg", "images/coo4-g.jpg", "images/coo4-h.jpg"],
    ref: "COO4",
    name: "Mon carnet d'observation d'oiseaux : 50 espèces de France, tome 2",
    category: "carnets-observation",
    theme: "oiseaux",
    price: 15,
    weight: 200,
    speciesCount: 50,
    available: true,
    shortDesc: "Un carnet pour poursuivre la découverte des oiseaux de France, apprendre à les reconnaître et garder une trace de chaque observation.",
    longDesc: [
      "Ce deuxième tome vous accompagne à la découverte de 50 nouvelles espèces d'oiseaux de France. Il prolonge la collection avec une nouvelle sélection d'espèces à observer et à apprendre à connaître.",
      "Il convient aussi bien aux débutants qu'aux amateurs de nature, aux adultes comme aux enfants.",
      { heading: "Un carnet pour apprendre et observer" },
      "Chaque espèce est présentée sur une double page. À gauche, une fiche descriptive permet de mieux connaître l'oiseau : apparence, habitat, comportement, alimentation, chant ou encore période d'observation.",
      "À droite, une page est dédiée à votre propre rencontre avec l'espèce. Vous pouvez y noter la date, le lieu, vos observations personnelles et ajouter un dessin ou une photographie. Le nom de l'espèce est accompagné de mes illustrations originales en couleur du mâle et de la femelle.",
      "Un tableau de suivi permet de repérer facilement les espèces déjà observées et de conserver leur date d'observation.",
      "À la fin du carnet, plusieurs pages sont réservées aux notes, croquis et illustrations complémentaires, avec une partie lignée pour écrire et une zone libre pour dessiner.",
      "Pour ceux qui n'ont pas la possibilité de dessiner ou d'imprimer des photos, des illustrations à colorier sont également disponibles séparément dans la boutique, à replacer sur la page de l'espèce correspondante.",
      "Le carnet devient ainsi, au fil des sorties, à la fois un outil de découverte et un souvenir personnel de vos rencontres avec les oiseaux."
    ],
    specs: [
      ["Format", "A5"],
      ["Couverture", "souple"],
      ["Contenu", "50 espèces d'oiseaux"],
      ["Illustrations", "originales et en couleur"],
      ["Public", "enfants et adultes, débutants comme amateurs d'oiseaux"]
    ],
    icon: "heron",
    relatedAddonId: "icoo4"
  },
  {
    id: "coo5",
    images: ["images/coo5-a.png"],
    ref: "COO5",
    name: "Mon carnet d'observation d'oiseaux : Les oiseaux de Camargue",
    category: "carnets-observation",
    theme: "oiseaux",
    price: 19,
    weight: null,
    speciesCount: 81,
    available: false,
    shortDesc: "Un carnet complet pour découvrir les oiseaux de Camargue, apprendre à les reconnaître et garder une trace de chaque observation.",
    longDesc: [
      "Cette version rassemble 81 espèces d'oiseaux de Camargue et s'adresse à celles et ceux qui souhaitent aller plus loin dans la découverte de l'avifaune locale.",
      "Plus complète que la version consacrée à 30 espèces, elle permet d'explorer une sélection beaucoup plus large d'oiseaux présents dans les paysages camarguais et de suivre ses observations au fil des sorties.",
      { heading: "Un carnet pour apprendre et observer" },
      "Chaque espèce est présentée sur une double page. À gauche, une fiche descriptive permet de mieux connaître l'oiseau : apparence, habitat, comportement, alimentation, chant ou encore période d'observation.",
      "À droite, une page est dédiée à votre propre rencontre avec l'espèce. Vous pouvez y noter la date, le lieu, vos observations personnelles et ajouter un dessin ou une photographie. Le nom de l'espèce est accompagné de mes illustrations originales en couleur du mâle et de la femelle.",
      "Un tableau de suivi permet de repérer facilement les espèces déjà observées et de conserver leur date d'observation.",
      "À la fin du carnet, plusieurs pages sont réservées aux notes, croquis et illustrations complémentaires, avec une partie lignée pour écrire et une zone libre pour dessiner.",
      "Pour ceux qui n'ont pas la possibilité de dessiner ou d'imprimer des photos, des illustrations à colorier sont également disponibles séparément dans la boutique, à replacer sur la page de l'espèce correspondante. Une version plus accessible consacrée à 30 espèces parmi les plus connues et les plus simples à identifier est également disponible",
      "Le carnet devient ainsi, au fil des sorties, à la fois un outil de découverte, un support d'apprentissage et un souvenir personnel de vos observations en Camargue."
    ],
    specs: [
      ["Format", "A5"],
      ["Couverture", "souple"],
      ["Contenu", "81 espèces d'oiseaux"],
      ["Illustrations", "originales et en couleur"],
      ["Public", "enfants et adultes, débutants comme amateurs d'oiseaux"]
    ],
    icon: "ibis",
    relatedAddonId: "icoo5"
  },
  {
    id: "coo6",
    images: ["images/coo6-a.png", "images/coo6-b.jpg", "images/coo6-c.jpg", "images/coo6-d.jpg", "images/coo6-e.jpg", "images/coo6-f.jpg", "images/coo6-g.jpg", "images/coo6-h.jpg"],
    ref: "COO6",
    name: "Mon carnet d'observation d'oiseaux : 30 espèces de Camargue",
    category: "carnets-observation",
    theme: "oiseaux",
    price: 13,
    weight: 150,
    speciesCount: 30,
    available: true,
    shortDesc: "Un carnet pour découvrir les oiseaux emblématiques de Camargue, apprendre à les reconnaître et garder une trace de chaque observation.",
    longDesc: [
      "Pensé pour les curieux, les débutants et tous ceux qui souhaitent découvrir l'avifaune camarguaise sans se lancer dans un guide trop complexe, ce carnet rassemble 30 espèces parmi les plus connues et les plus simples à identifier en Camargue.",
      "Il constitue une première approche idéale pour apprendre à reconnaître les oiseaux que l'on peut rencontrer au fil des balades, des étangs, des marais et des zones humides de la région.",
      { heading: "Un carnet pour apprendre et observer" },
      "Chaque espèce est présentée sur une double page. À gauche, une fiche descriptive permet de mieux connaître l'oiseau : apparence, habitat, comportement, alimentation, chant ou encore période d'observation.",
      "À droite, une page est dédiée à votre propre rencontre avec l'espèce. Vous pouvez y noter la date, le lieu, vos observations personnelles et ajouter un dessin ou une photographie. Le nom de l'espèce est accompagné de mes illustrations originales en couleur du mâle et de la femelle.",
      "Un tableau de suivi permet de repérer facilement les espèces déjà observées et de conserver leur date d'observation.",
      "À la fin du carnet, plusieurs pages sont réservées aux notes, croquis et illustrations complémentaires, avec une partie lignée pour écrire et une zone libre pour dessiner.",
      "Pour ceux qui n'ont pas la possibilité de dessiner ou d'imprimer des photos, des illustrations à colorier sont également disponibles séparément dans la boutique, à replacer sur la page de l'espèce correspondante. Une version plus complète, consacrée à l'ensemble des espèces de Camargue, est également disponible pour ceux qui souhaitent aller plus loin.",
      "Le carnet devient ainsi, au fil des sorties, à la fois un outil de découverte et un souvenir personnel de vos observations en Camargue."
    ],
    specs: [
      ["Format", "A5"],
      ["Couverture", "souple"],
      ["Contenu", "30 espèces d'oiseaux"],
      ["Illustrations", "originales et en couleur"],
      ["Public", "enfants et adultes, curieux, débutants et amateurs d'oiseaux"]
    ],
    icon: "wader",
    relatedAddonId: "icoo6"
  },
  {
    id: "bjf3",
    ref: "BJF3",
    name: "Mon journal illustré 2027 : Sur les chemins du vivant",
    category: "bullet-journal",
    images: ["images/bjf3-a.jpg", "images/bjf3-b.jpg", "images/bjf3-c.jpg", "images/bjf3-d.jpg", "images/bjf3-e.jpg", "images/bjf3-f.jpg", "images/bjf3-g.jpg", "images/bjf3-h.jpg", "images/bjf3-i.jpg", "images/bjf3-j.jpg", "images/bjf3-k.jpg"],
    price: 26,
    weight: 580,
    available: true,
    shortDesc: "Un journal illustré pour vivre 2027 au rythme de la nature : près de 300 espèces de saison à observer, un mois après l'autre.",
    longDesc: [
      "Vivez 2027 au rythme de la nature.",
      "Sur les chemins du vivant est un journal illustré pensé pour celles et ceux qui aiment observer le monde qui les entoure : un oiseau à la mangeoire, une fleur au bord du chemin, un champignon après la pluie… Mois après mois, il accompagne votre année tout en vous invitant à ralentir et à regarder autour de vous.",
      "Chaque mois, découvrez 16 animaux et 16 plantes de saison, tous illustrés à la main : près de 300 espèces au fil de l'année, choisies pour être observables partout en France, au jardin, en ville, en forêt ou en promenade. Notez la date et le lieu de chaque rencontre et constituez votre propre inventaire.",
      { heading: "Pour organiser votre année" },
      { list: [
        "calendrier annuel, objectifs, projets et wishlist",
        "check-list valise et 26 activités de l'alphabet",
        "suivi de vos livres, films, séries et musiques",
        "trackers annuels : sommeil, rêves, santé, humeur, états du ciel…"
      ] },
      { heading: "Pour vivre la nature" },
      { list: [
        "un calendrier du vivant : migrations, brame du cerf, floraisons, saison des champignons…",
        "vos envies nature et les espèces que vous aimeriez voir",
        "un inventaire naturaliste par milieu : jardins, forêts, prairies, mares, littoral, montagne…"
      ] },
      { heading: "Chaque mois" },
      { list: [
        "une double page d'ouverture illustrée et vos objectifs du mois",
        "un calendrier mensuel, un habit tracker et un budget tracker",
        "la faune et la flore du mois, et des pages « Mes observations »",
        "des pages pour noter le meilleur de chaque jour, votre culture du mois et vos notes"
      ] },
      "Un cadeau idéal pour les amoureux de la nature, les promeneurs, les jardiniers, les observateurs d'oiseaux… ou pour soi, pour garder une trace de chaque rencontre avec le vivant."
    ],
    specs: [
      ["Format", "15,8 × 22 cm"],
      ["Couverture", "souple"],
      ["Intérieur", "entièrement illustré en couleur"],
      ["Contenu", "16 animaux et 16 plantes de saison par mois"],
      ["Année", "2027"]
    ],
    icon: "butterfly"
  },
  {
    id: "bjf4",
    ref: "BJF4",
    name: "Mon journal illustré 2027 : Mon quotidien en couleur",
    category: "bullet-journal",
    images: ["images/bjf4-a.jpg", "images/bjf4-b.jpg", "images/bjf4-c.jpg", "images/bjf4-d.jpg", "images/bjf4-e.jpg", "images/bjf4-f.jpg", "images/bjf4-g.jpg", "images/bjf4-h.jpg", "images/bjf4-i.jpg", "images/bjf4-j.jpg"],
    price: 24,
    weight: 440,
    available: true,
    shortDesc: "Un journal illustré entièrement à colorier, avec un univers différent chaque mois au fil des saisons et de l'année 2027.",
    longDesc: [
      "Mon quotidien en couleur est un journal illustré pensé pour celles et ceux qui aiment autant organiser leur quotidien que prendre le temps de colorier. Chaque page est illustrée en noir et blanc, prête à être mise en couleur au fil de l'année 2027.",
      { heading: "Un thème à colorier chaque mois" },
      "Chaque mois a son propre univers, inspiré de la saison, d'une fête qui le marque et de la nature du moment : la plage en juillet, Noël en décembre... Quelques minutes de coloriage en remplissant son tracker ou en préparant le mois suivant, et un moment d'organisation devient un moment pour soi. À la fin de l'année, aucun exemplaire ne ressemble à un autre : il est devenu le vôtre.",
      { heading: "Tout pour suivre son année" },
      "À l'intérieur, vous retrouvez des trackers annuels (sommeil, rêves, santé, humeur, « Rate my day »), des pages mensuelles avec habit tracker, découvertes culturelles et budget, ainsi que des pages pour vos projets, vos objectifs, votre wishlist et une check-list de valise."
    ],
    specs: [
      ["Format", "A5"],
      ["Couverture", "souple"],
      ["Intérieur", "noir et blanc, entièrement à colorier"],
      ["Pages", "284"],
      ["Thèmes", "un univers par mois, entre saisons, fêtes et nature"],
      ["Année", "2027"]
    ],
    icon: "pencil"
  },
  {
    id: "bjf5",
    ref: "BJF5",
    name: "Mon journal illustré 2027 : Les traces de mon année",
    category: "bullet-journal",
    images: ["images/bjf5-a.jpg", "images/bjf5-b.jpg", "images/bjf5-c.jpg", "images/bjf5-d.jpg", "images/bjf5-e.jpg", "images/bjf5-f.jpg", "images/bjf5-g.jpg", "images/bjf5-h.jpg", "images/bjf5-i.jpg"],
    price: 22,
    weight: 350,
    available: true,
    shortDesc: "Un journal illustré poétique et coloré pour organiser son quotidien, suivre son évolution et garder une trace de tout ce qui fait son année 2027.",
    longDesc: [
      "Avec son univers doux inspiré de la nature, des fleurs et des papillons, Les traces de mon année accompagne toute l'année 2027. Pensé comme un mélange entre outil d'organisation et carnet personnel, il permet de suivre ses habitudes, ses projets, ses envies et les petits moments du quotidien.",
      { heading: "Une année à suivre, mois après mois" },
      "Des trackers annuels permettent d'observer son année dans son ensemble : sommeil, rêves, santé, humeur, ainsi qu'un tracker « Rate my day » pour garder une trace de son ressenti au fil des jours.",
      "Chaque mois s'ouvre sur une page de présentation illustrée, puis propose son habit tracker, des pages consacrées à vos découvertes culturelles, une page budget et des pages libres pour vos notes, souvenirs et idées.",
      { heading: "Un espace pour tout garder" },
      "Des pages supplémentaires sont dédiées à vos projets, vos objectifs, votre wishlist et une check-list de valise pour préparer vos voyages et escapades."
    ],
    specs: [
      ["Format", "A5"],
      ["Couverture", "souple"],
      ["Intérieur", "en couleur"],
      ["Pages", "255"],
      ["Année", "2027"]
    ],
    icon: "compass"
  },
  {
    id: "icoo0",
    ref: "ICOO0",
    name: "Set d'illustrations à colorier personnalisable – Oiseaux",
    category: "colorier",
    theme: "oiseaux",
    images: ["images/icoo0-a.jpg"],
    price: 0.18,
    priceLabel: "0,18 € l'illustration",
    available: true,
    customSet: {
      unitPrice: 0.18,
      papers: [
        { id: "simple", label: "Papier" },
        { id: "autocollant", label: "Papier autocollant" }
      ],
      speciesList: "oiseaux",            // clé de la liste dans species.js
      weightPerIllustration: 1.6        // grammes, estimation (basée sur les lots tout prêts) : sert au calcul des frais de port
    },
    shortDesc: "Composez votre propre set d'illustrations d'oiseaux à colorier.",
    longDesc: [
      "Ce set se compose à votre goût : parmi toutes les espèces disponibles, cochez celles que vous souhaitez colorier. Seules les illustrations choisies sont imprimées, avec un guide de correspondance pour retrouver chaque oiseau.",
      "Une fois coloriées, les illustrations peuvent être replacées sur la page de l'espèce correspondante dans vos carnets d'observation, ou servir pour toute autre création."
    ],
    specs: [
      ["Prix", "0,18 € l'illustration"],
      ["Papier au choix", "papier ou papier autocollant"],
      ["Contenu", "les espèces de votre choix"]
    ],
    icon: "pencil"
  },
  {
    id: "icoo1",
    ref: "ICOO1",
    name: "Illustrations à colorier – Carnet « Mon carnet d'observation d'oiseaux : 20 espèces de France »",
    category: "colorier",
    theme: "oiseaux",
    images: ["images/icoo1-a.jpg", "images/icoo1-b.jpg", "images/icoo1-c.jpg"],
    price: 3,
    weight: 35,
    available: true,
    shortDesc: "Un complément pensé pour personnaliser facilement votre carnet d'observation.",
    longDesc: [
      "Ce lot rassemble des illustrations à colorier correspondant aux 20 espèces présentes dans le carnet Mon carnet d'observation d'oiseaux : 20 espèces de France.",
      "Une fois coloriées, les illustrations peuvent être replacées sur la page de l'espèce correspondante. Elles offrent une alternative simple à ceux qui ne peuvent pas dessiner eux-mêmes ou imprimer des photographies.",
      "Les illustrations sont imprimées sur du papier autocollant, prêtes à être collées une fois coloriées. Un petit guide d'identification accompagne le lot, pour reconnaître plus facilement chaque espèce représentée."
    ],
    specs: [
      ["Compatibilité", "Mon carnet d'observation d'oiseaux : 20 espèces de France"],
      ["Contenu", "20 illustrations à colorier"],
      ["Support", "papier autocollant"]
    ],
    icon: "pencil",
    relatedTo: ["coo1"]
  },
  {
    id: "icoo2",
    ref: "ICOO2",
    name: "Illustrations à colorier – Carnet « Mon carnet d'observation d'oiseaux : 30 espèces de France »",
    category: "colorier",
    theme: "oiseaux",
    images: ["images/icoo2-a.jpg", "images/icoo2-b.jpg", "images/icoo2-c.jpg"],
    price: 4.5,
    weight: 48,
    available: true,
    shortDesc: "Un complément pensé pour personnaliser facilement votre carnet d'observation.",
    longDesc: [
      "Ce lot rassemble des illustrations à colorier correspondant aux 30 espèces présentes dans le carnet Mon carnet d'observation d'oiseaux : 30 espèces de France.",
      "Une fois coloriées, les illustrations peuvent être replacées sur la page de l'espèce correspondante. Elles offrent une alternative simple à ceux qui ne peuvent pas dessiner eux-mêmes ou imprimer des photographies.",
      "Les illustrations sont imprimées sur du papier autocollant, prêtes à être collées une fois coloriées. Un petit guide d'identification accompagne le lot, pour reconnaître plus facilement chaque espèce représentée."
    ],
    specs: [
      ["Compatibilité", "Mon carnet d'observation d'oiseaux : 30 espèces de France"],
      ["Contenu", "30 illustrations à colorier"],
      ["Support", "papier autocollant"]
    ],
    icon: "pencil",
    relatedTo: ["coo2"]
  },
  {
    id: "icoo3",
    ref: "ICOO3",
    name: "Illustrations à colorier – Carnet « Mon carnet d'observation d'oiseaux : 50 espèces de France »",
    category: "colorier",
    theme: "oiseaux",
    images: ["images/icoo3-a.jpg", "images/icoo3-b.jpg", "images/icoo3-c.jpg"],
    price: 7.5,
    weight: 74,
    available: true,
    shortDesc: "Un complément pensé pour personnaliser facilement votre carnet d'observation.",
    longDesc: [
      "Ce lot rassemble des illustrations à colorier correspondant aux 50 espèces présentes dans le carnet Mon carnet d'observation d'oiseaux : 50 espèces de France.",
      "Une fois coloriées, les illustrations peuvent être replacées sur la page de l'espèce correspondante. Elles offrent une alternative simple à ceux qui ne peuvent pas dessiner eux-mêmes ou imprimer des photographies.",
      "Les illustrations sont imprimées sur du papier autocollant, prêtes à être collées une fois coloriées. Un petit guide d'identification accompagne le lot, pour reconnaître plus facilement chaque espèce représentée."
    ],
    specs: [
      ["Compatibilité", "Mon carnet d'observation d'oiseaux : 50 espèces de France"],
      ["Contenu", "50 illustrations à colorier"],
      ["Support", "papier autocollant"]
    ],
    icon: "pencil",
    relatedTo: ["coo3"]
  },
  {
    id: "icoo4",
    ref: "ICOO4",
    name: "Illustrations à colorier – Carnet « Mon carnet d'observation d'oiseaux : 50 espèces de France, tome 2 »",
    category: "colorier",
    theme: "oiseaux",
    price: 7.5,
    weight: 74,
    available: false,
    shortDesc: "Un complément pensé pour personnaliser facilement votre carnet d'observation.",
    longDesc: [
      "Ce lot rassemble des illustrations à colorier correspondant aux 50 espèces présentes dans le carnet Mon carnet d'observation d'oiseaux : 50 espèces de France, tome 2.",
      "Une fois coloriées, les illustrations peuvent être replacées sur la page de l'espèce correspondante. Elles offrent une alternative simple à ceux qui ne peuvent pas dessiner eux-mêmes ou imprimer des photographies.",
      "Les illustrations sont imprimées sur du papier autocollant, prêtes à être collées une fois coloriées. Un petit guide d'identification accompagne le lot, pour reconnaître plus facilement chaque espèce représentée."
    ],
    specs: [
      ["Compatibilité", "Mon carnet d'observation d'oiseaux : 50 espèces de France, tome 2"],
      ["Contenu", "50 illustrations à colorier"],
      ["Support", "papier autocollant"]
    ],
    icon: "pencil",
    relatedTo: ["coo4"]
  },
  {
    id: "icoo5",
    ref: "ICOO5",
    name: "Illustrations à colorier – Carnet « Mon carnet d'observation d'oiseaux : Les oiseaux de Camargue »",
    category: "colorier",
    theme: "oiseaux",
    price: 12,
    weight: 115,
    available: false,
    shortDesc: "Un complément pensé pour personnaliser facilement votre carnet d'observation.",
    longDesc: [
      "Ce lot rassemble des illustrations à colorier correspondant aux 81 espèces présentes dans le carnet Mon carnet d'observation d'oiseaux : Les oiseaux de Camargue.",
      "Une fois coloriées, les illustrations peuvent être replacées sur la page de l'espèce correspondante. Elles offrent une alternative simple à ceux qui ne peuvent pas dessiner eux-mêmes ou imprimer des photographies.",
      "Les illustrations sont imprimées sur du papier autocollant, prêtes à être collées une fois coloriées. Un petit guide d'identification accompagne le lot, pour reconnaître plus facilement chaque espèce représentée."
    ],
    specs: [
      ["Compatibilité", "Mon carnet d'observation d'oiseaux : Les oiseaux de Camargue"],
      ["Contenu", "81 illustrations à colorier"],
      ["Support", "papier autocollant"]
    ],
    icon: "pencil",
    relatedTo: ["coo5"]
  },
  {
    id: "icoo6",
    ref: "ICOO6",
    name: "Illustrations à colorier – Carnet « Mon carnet d'observation d'oiseaux : 30 espèces de Camargue »",
    category: "colorier",
    theme: "oiseaux",
    price: 4.5,
    weight: 48,
    available: false,
    shortDesc: "Un complément pensé pour personnaliser facilement votre carnet d'observation.",
    longDesc: [
      "Ce lot rassemble des illustrations à colorier correspondant aux 30 espèces présentes dans le carnet Mon carnet d'observation d'oiseaux : 30 espèces de Camargue.",
      "Une fois coloriées, les illustrations peuvent être replacées sur la page de l'espèce correspondante. Elles offrent une alternative simple à ceux qui ne peuvent pas dessiner eux-mêmes ou imprimer des photographies.",
      "Les illustrations sont imprimées sur du papier autocollant, prêtes à être collées une fois coloriées. Un petit guide d'identification accompagne le lot, pour reconnaître plus facilement chaque espèce représentée."
    ],
    specs: [
      ["Compatibilité", "Mon carnet d'observation d'oiseaux : 30 espèces de Camargue"],
      ["Contenu", "30 illustrations à colorier"],
      ["Support", "papier autocollant"]
    ],
    icon: "pencil",
    relatedTo: ["coo6"]
  },
  {
    id: "auo1",
    ref: "AUO1",
    name: "10 autocollants d'oiseaux",
    category: "stickers",
    theme: "oiseaux",
    images: ["images/auo1-a.jpg", "images/auo1-b.jpg", "images/auo1-c.jpg"],
    price: 1,
    weight: 5,
    available: true,
    shortDesc: "Un petit lot coloré pour décorer carnets, agendas, lettres et créations.",
    longDesc: [
      "Ce lot contient 10 autocollants représentant différents oiseaux, à utiliser selon vos envies pour personnaliser vos supports du quotidien.",
      "Ils peuvent être collés dans un carnet d'observation, un journal illustré, un agenda, sur une carte ou dans toute autre création personnelle."
    ],
    specs: [
      ["Contenu", "10 autocollants d'oiseaux"],
      ["Thème", "oiseaux"]
    ],
    icon: "sticker"
  },
  {
    id: "aui1",
    ref: "AUI1",
    name: "10 autocollants d'insectes",
    category: "stickers",
    theme: "insectes",
    images: ["images/aui1-a.jpg", "images/aui1-b.jpg", "images/aui1-c.jpg"],
    price: 1,
    weight: 5,
    available: true,
    shortDesc: "Un petit lot coloré pour décorer carnets, agendas, lettres et créations.",
    longDesc: [
      "Ce lot contient 10 autocollants représentant différents insectes, à utiliser selon vos envies pour personnaliser vos supports du quotidien.",
      "Ils peuvent être collés dans un carnet d'observation, un journal illustré, un agenda, sur une carte ou dans toute autre création personnelle."
    ],
    specs: [
      ["Contenu", "10 autocollants d'insectes"],
      ["Thème", "insectes"]
    ],
    icon: "sticker"
  }
];

/* Catégories affichées comme filtres principaux dans le catalogue.
   "Carnets d'observation" regroupe tous les carnets par espèce (oiseaux, insectes...) :
   le thème (oiseaux/insectes) apparaît en sous-filtre automatiquement dès qu'un carnet
   d'un autre thème que "oiseaux" est ajouté au catalogue — même logique que pour "Autocollants". */
const CATEGORIES = [
  { id: "carnets-observation", label: "Carnets d'observation" },
  { id: "bullet-journal", label: "Journaux illustrés" },
  { id: "autres-carnets", label: "Autres carnets" },
  { id: "colorier", label: "Illustrations à colorier" },
  { id: "stickers", label: "Autocollants" }
];

function getProductById(id){
  return PRODUCTS.find(p => p.id === id) || null;
}

function getCategoryLabel(catId){
  const c = CATEGORIES.find(c => c.id === catId);
  return c ? c.label : catId;
}
