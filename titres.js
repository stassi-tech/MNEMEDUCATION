/* ============================================================
   TITRES EN ITALIQUE — v1 (30 déc. 2026, demande de Stéphane)
   « Il faut qu'on soit très rigoureux sur les titres : soit les guillemets, soit l'italique, et pareil partout. »
   Règle choisie : un titre d'œuvre (livre, film, tableau, sculpture, poème, chanson, texte comme la Déclaration des
   droits de l'homme) s'écrit en ITALIQUE, sans guillemets. Les guillemets restent pour les paroles et les mots cités.
   Comment : au moment de l'affichage, dans toutes les applis (et le super quiz), le texte visible est relu :
   - « Persepolis » (titre connu entre guillemets) devient Persepolis en italique ;
   - Persepolis (titre connu, sans rien) devient Persepolis en italique.
   Les questions elles-mêmes ne changent pas : leurs numéros et l'atelier restent les mêmes. Rien n'est touché dans
   l'atelier (?atelier=1), dans les champs à écrire, ni dans les dessins (jaquettes).
   Pour ajouter un titre : l'écrire dans TITRES (italique partout) ou, si le mot sert aussi à autre chose (un
   personnage, un monument…), dans ENTRE_GUILLEMETS (italique seulement quand il est entre guillemets).
   ============================================================ */
(function () {
  'use strict';
  if (/[?&]atelier=1\b/.test(location.search)) return;
  const TITRES = [
    /* textes */
    "Déclaration des droits de l'homme et du citoyen", "Déclaration universelle des droits de l'homme",
    "Déclaration des droits de la femme et de la citoyenne", 'Manifeste du Parti communiste', "De l'esprit des lois",
    'Du contrat social', 'Encyclopédie', 'Livre des morts', 'Lettres persanes', 'La Guerre des Gaules',
    'Remarques sur la langue françoise', "Dictionnaire de l'Académie française", 'Le Bon Usage', 'Le Bescherelle',
    "L'Origine des espèces", 'Le Gène égoïste', 'Le Messager des étoiles', 'Souvenirs entomologiques', 'Utopia',
    /* livres, contes, poèmes, pièces */
    'Germinal', 'Les Misérables', 'Exercices de style', 'Le Petit Prince', "L'Odyssée", 'Odyssée', "L'Iliade", 'Iliade',
    "L'Énéide", 'Le Bourgeois gentilhomme', 'Fahrenheit 451', 'La Machine à explorer le temps', 'Lettres de mon moulin',
    'La Disparition', 'Le Tour du monde en quatre-vingts jours', 'Le Horla', 'Les Fleurs du mal', "L'Avare",
    'Zazie dans le métro', 'Alice au pays des merveilles', 'Flatland', 'Vingt mille lieues sous les mers',
    'Le Médecin malgré lui', "L'Île au trésor", "L'Homme invisible", 'Les Contemplations', 'Le Roman de Renart',
    'Les Fourberies de Scapin', 'La Parure', 'La Cigale et la Fourmi', 'Alcools', 'Le Malade imaginaire',
    'Le Corbeau et le Renard', 'Le Dormeur du val', "Otto, autobiographie d'un ours en peluche", 'Le Voyage de Fanny',
    "À l'Ouest rien de nouveau", 'La Ferme des animaux', "Le Journal d'Anne Frank", 'Maus', 'La Couleur des sentiments',
    'Persepolis', "Ne tirez pas sur l'oiseau moqueur", 'No et moi', 'Les Mille et Une Nuits', 'Mille et Une Nuits',
    'De la Terre à la Lune', 'La Guerre des mondes', 'Ruy Blas', 'Les Malheurs de Sophie', 'Le Lièvre et la Tortue',
    'Les Trois Mousquetaires', 'Calligrammes', 'Voyage au centre de la Terre', 'Le Seigneur des anneaux',
    'Le Meilleur des mondes', 'La Grammaire est une chanson douce', 'Ali Baba et les quarante voleurs',
    'La Chanson de Roland', 'Yvain ou le Chevalier au lion', 'À la recherche du temps perdu', 'Moi, Malala',
    'Les Voyages de Gulliver', 'Le Démon des maths', 'Le Théorème du perroquet', "Peau d'Âne", 'Candide',
    'Cahier de Douai', "L'Île mystérieuse", 'Poèmes saturniens', "L'Ingénu", 'La Maison de Claudine',
    'Dialogues de bêtes', 'Arsène Lupin, gentleman-cambrioleur', 'Le Voyage de monsieur Perrichon',
    "Les Aventures de maître Renart et d'Ysengrin son compère", 'Histoire de Monsieur Jabot', "Demain, dès l'aube",
    'Le Pont Mirabeau', "Le Loup et l'Agneau", 'Le Livre de la jungle', 'Mateo Falcone', 'Cent mille milliards de poèmes',
    'La Grande Fabrique de mots', 'Moby Dick', 'La Dernière Classe', 'Le Géant de Zéralda', 'Sindbad le marin',
    'Cinq semaines en ballon', "Le Magicien d'Oz", "L'Étranger", 'Madame Bovary', 'Bel-Ami',
    'Le Tour de la France par deux enfants', 'Le Royaume de Kensuké', 'Le Merveilleux Voyage de Nils Holgersson',
    'Le Vieil Homme et la Mer', 'Les Raisins de la colère', 'Matin brun', 'Seul sur Mars', 'Charlie et la chocolaterie',
    'Vipère au poing', 'Des souris et des hommes', 'Le Vilain Petit Canard', 'Les Indes noires', 'Le Rayon vert',
    "Les Aventures de Tintin : Le Temple du Soleil", "Les Aventures de Tintin : L'Affaire Tournesol",
    'On a marché sur la Lune', 'Objectif Lune', 'Le Lorax', 'Hugo Cabret', 'Ready Player One', 'Le Cancre',
    'Le Grand Méchant Renard et autres contes', 'La Belle au bois dormant', 'La Belle et la Bête', 'Le Bonhomme de neige',
    'Le Robot sauvage', 'Le Livre de Kells', 'Les Très Riches Heures du duc de Berry', "L'Albatros", 'Le Lac',
    /* films */
    'Le Kid', 'Les Temps modernes', 'Les Aventures de Robin des Bois', 'Les Sentiers de la gloire', 'Le Dictateur',
    'Interstellar', 'Au revoir les enfants', 'Soleil vert', 'Fantasia', "Les Figures de l'ombre",
    "Chérie, j'ai rétréci les gosses", 'Jumanji', 'Vice-Versa', 'Imitation Game', "Un homme d'exception", 'Inception',
    'Donald au pays des mathémagiques', 'Retour vers le futur', 'Billy Elliot', 'Les Choristes', 'Metropolis',
    'Apollo 13', 'Gravity', "Maman, j'ai raté l'avion", 'Toy Story', 'Will Hunting', 'Forrest Gump',
    'Le Cercle des poètes disparus', 'Kirikou et la sorcière', "La Marche de l'empereur", 'Une vérité qui dérange',
    'Wall-E', 'Le Monde du silence', 'Mon voisin Totoro', "L'Homme qui plantait des arbres", 'Princesse Mononoké',
    'Le Voyage de Chihiro', "Le Roi et l'Oiseau", 'Les Quatre Cents Coups', 'Intouchables', 'La Reine des neiges',
    'Les Nouveaux Héros', 'Microcosmos', "L'Enfant et la rivière", 'Le Château dans le ciel', 'Les Indestructibles',
    'Le Voyage dans la Lune', 'Les Palmes de M. Schutz', 'Matrix', "E.T. l'extra-terrestre", 'Le Roi Lion', 'Encanto',
    'Vaiana', 'Matilda',
    /* tableaux, sculptures, chansons */
    'Le Cri', 'Guernica', 'La Persistance de la mémoire', 'La Liberté guidant le peuple', 'La Joconde', 'Le Penseur',
    'Les Moissonneurs', 'La Laitière', 'Les Tournesols', 'Les Nymphéas', 'Impression, soleil levant', 'La Ronde de nuit',
    'Melencolia I', 'Le Sacre de Napoléon', 'Pluie, vapeur et vitesse', 'Autoportrait en soldat',
    'Les Chasseurs dans la neige', 'La Nuit étoilée', "L'Astronome", 'La Cène', "L'Homme de Vitruve", 'La Vénus de Milo',
    'Le Radeau de la Méduse', "Les Demoiselles d'Avignon", 'La Trahison des images', "La Jeune Maîtresse d'école",
    'Vieille Femme lisant', 'Les Époux Arnolfini', 'Les Ambassadeurs', 'Les Glaneuses', 'Les Raboteurs de parquet',
    "La Leçon d'anatomie du docteur Tulp", "Les Hasards heureux de l'escarpolette", "L'Écureuse",
    'Femme tenant une balance', 'Les Tricheurs', 'La Serveuse de bocks', 'Vieille femme faisant frire des œufs',
    'Les Mains en prière', 'Carré noir sur fond blanc', "Les Jeux d'enfants", 'Ulysse se moquant de Polyphème',
    'Danse à la campagne', 'Le Discobole', "Le Fils de l'homme", 'Whaam!', 'La Liseuse', 'Femme lisant une lettre',
    'Le Trois Mai 1808', 'La Marseillaise',
    /* 2 janv. 2027 : titres relevés dans les explications de toutes les applis */
    "Chanson d'automne", 'Histoires ou contes du temps passé', 'Contes du temps passé', 'Des chiffres et des lettres', "Description de l'Égypte", 'Discours de la méthode', 'Grammaire générale et raisonnée', 'Grammaire nationale', "J'accuse…!", "L'Art de conjuguer", "L'Assommoir", "L'École d'Athènes", 'La Chèvre de monsieur Seguin', 'La Disme', "La Leçon d'anatomie", 'La Petite Fille aux allumettes', 'La Petite Sirène', 'La Plage de Trouville', 'Le Dénombrement de Bethléem', 'Le Petit Chose', 'Les Bourgeois de Calais', 'Les Proverbes flamands', 'Livre des merveilles', 'Micrographia', 'Principia', 'Questions pour un champion', 'Summa', "Traité d'optique", 'Traité sur la tolérance', 'Une saison en enfer', 'Voyages extraordinaires', 'Éloge de la folie', 'Le Lion ayant faim', 'Point de vue du Gras', 'Les 101 Dalmatiens', '101 Dalmatiens',
  ];
  /* titres qui sont aussi un personnage, un monument, un mot courant : en italique seulement entre guillemets */
  const ENTRE_GUILLEMETS = [
    'Notre-Dame de Paris', 'Robinson Crusoé', 'Cyrano de Bergerac', 'Harry Potter', 'Peter Pan', 'Le Petit Nicolas',
    'Le Petit Poucet', 'Le Chat botté', 'Le Petit Chaperon rouge', 'Les Trois Petits Cochons', 'Le Cid', 'Frankenstein',
    'Pinocchio', 'Aladin', 'Bambi', 'Heidi', 'Paddington', 'Elmer', 'Wonder', 'Avatar', 'Titanic', 'Coco', 'Oppenheimer',
    'Her', 'Home', 'Océans', 'Sans famille', 'Mon oncle', 'Une vie', 'Le Baiser', 'Les Fourmis', 'Les Robots',
    'Là-haut', 'Paroles', 'Fables', 'Les Fables', 'Contes', 'La Forge', 'Olympia', "J'accuse", "J'accuse…", "J'accuse… !",
    'La Vague', 'La Ville', 'Le Lièvre', 'Les Choses', 'Mary had a little lamb', 'Ophélie', 'Le Baiser',
    'Apollon et Daphné', 'Fort Boyard', 'Hamlet', "L'Aurore", "L'Escarpolette", "L'Humanité", 'La Divine Proportion', 'La Rue Montorgueil', 'La rue Montorgueil', 'Le Serment du Jeu de paume', 'Les Joueurs de football', 'Métamorphoses', 'Les Métamorphoses', 'Phèdre', 'Éléments', 'Les Éléments', 'Cendrillon', 'Cars', 'La Vie', 'Patients', 'Quelques cercles', 'Gulliver', '1984',
  ];
  const norm = (t) => t.replace(/[’]/g, "'");
  const esc = (t) => norm(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['’]").replace(/ /g, '[ \\u00a0]+');
  const parLongueur = (L) => [...new Set(L)].sort((a, b) => b.length - a.length).map(esc).join('|');
  const EN_PLUS = new Set();   /* v3 : les titres trouvés dans la question en cours (soulignés) valent aussi dans sa correction */
  let T, G, RE, EXACT;
  const L = "A-Za-zÀ-ÖØ-öø-ÿŒœ0-9";
  function construit() {
    const plus = [...EN_PLUS];
    T = parLongueur([...TITRES, ...plus]); G = parLongueur([...TITRES, ...ENTRE_GUILLEMETS, ...plus]);
    /* « Titre » (espaces normales ou insécables) — ou Titre seul, entre deux limites de mot ; aussi "Titre" et “Titre” (légendes) */
    RE = new RegExp(`(?:«[\\s\\u00a0\\u202f]*|["“])(${G})(?:[\\s\\u00a0\\u202f]*»|["”])|(?<![${L}'’-])(${T})(?![${L}-])`, 'g');
    EXACT = new RegExp(`^(?:${G})$`);
  }
  construit();
  /* « Titre » (espaces normales ou insécables) — ou Titre seul, entre deux limites de mot */
  const SAUTE = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'EM', 'I', 'CODE', 'svg', 'SVG', 'TITLE']);
  const aSauter = (n) => {
    for (let e = n.parentNode; e && e.nodeType === 1; e = e.parentNode) {
      if (SAUTE.has(e.nodeName) || e.isContentEditable || (e.namespaceURI && e.namespaceURI.includes('svg'))) return true;
      if (e.classList && (e.classList.contains('mnemo-titres-non') || e.classList.contains('mnemo-titre'))) return true;
    }
    return false;
  };
  const aSauter2 = (n) => { for (let e = n.parentNode; e && e.nodeType === 1; e = e.parentNode) { if (e.nodeName === 'TEXTAREA' || e.nodeName === 'INPUT' || e.isContentEditable) return true; } return false; };
  const GA = /«[\s\u00a0\u202f]*$/, GP = /^[\s\u00a0\u202f]*»/;
  /* v3 : un titre déjà en italique dans le texte de l'appli (<em>Summa</em>) est reconnu lui aussi, et mis entre guillemets */
  function traiteEm(el) {
    if (el.classList.contains('mnemo-titre') || el.dataset.titre || el.closest('svg, button:not(.nature-button), textarea, .mnemo-titres-non, .mm-cours, .mj-livre, .mj-bloc, .hg-jaquette')) return;
    const t = norm(el.textContent.trim()); if (!t || !EXACT.test(t)) return;
    el.classList.add('mnemo-titre');
    const av = el.previousSibling, ap = el.nextSibling;
    if (!(av && av.nodeType === 3 && GA.test(av.nodeValue)) && !(ap && ap.nodeType === 3 && GP.test(ap.nodeValue))) { el.before(document.createTextNode('«\u202f')); el.after(document.createTextNode('\u202f»')); }
  }
  /* v4 (2 janv. 2027, Stéphane : « les guillemets sont trop écartés du mot ») : dans un texte justifié, l'espace insécable
     ordinaire s'étire comme les autres espaces ; l'espace fine insécable, elle, garde toujours la même petite largeur */
  const FINE = /«[ \u00a0]+|[ \u00a0]+»/g;
  function traiteTexte(n) {
    if (n.nodeValue && FINE.test(n.nodeValue) && !aSauter2(n)) { FINE.lastIndex = 0; n.nodeValue = n.nodeValue.replace(FINE, (m) => (m[0] === '«' ? '«\u202f' : '\u202f»')); }
    FINE.lastIndex = 0;
    /* v6 (2 janv. 2027, Stéphane, G17 : « hiéroglyphes? ») : en français, un point d'interrogation ou d'exclamation collé au mot
       reçoit son espace fine insécable, au tableau et dans les boutons */
    if (n.nodeValue && /\p{L}[?!]/u.test(n.nodeValue) && n.parentNode && n.parentNode.closest && n.parentNode.closest('#nat-sentence, .nature-button') && !aSauter2(n)) n.nodeValue = n.nodeValue.replace(/(\p{L})([?!])/gu, '$1\u202f$2');
    const s = n.nodeValue; if (!s || s.length < 3) return;
    RE.lastIndex = 0; if (!RE.test(s)) return;
    if (aSauter(n)) return;
    RE.lastIndex = 0;
    const frag = document.createDocumentFragment(); let i = 0, m;
    while ((m = RE.exec(s))) {
      if (m.index > i) frag.appendChild(document.createTextNode(s.slice(i, m.index)));
      const em = document.createElement('em'); em.className = 'mnemo-titre'; em.textContent = m[1] || m[2];
      const dessin = n.parentNode.closest && n.parentNode.closest('.mj-livre, .mj-bloc, .hg-jaquette');
      const avant = frag.lastChild && frag.lastChild.nodeType === 3 ? frag.lastChild.nodeValue : s.slice(0, m.index);
      const guil = !dessin && !GA.test(avant);
      if (guil) frag.appendChild(document.createTextNode('«\u202f'));
      frag.appendChild(em);
      if (guil) frag.appendChild(document.createTextNode('\u202f»'));
      i = m.index + m[0].length;
    }
    if (i < s.length) frag.appendChild(document.createTextNode(s.slice(i)));
    n.parentNode.replaceChild(frag, n);
  }
  /* v5 (2 janv. 2027, Stéphane, T1406 : « dans les boutons aussi, il faut mettre des guillemets, souligner les titres ») :
     une réponse de la forme « Hamlet, de Shakespeare » ou « Le Cid, de Corneille » : le début est un titre d'œuvre. */
  const OEUVRE_DE = /^([A-ZÀ-ÖØ-Þ0-9][^,«»]{1,70}?), (de |d['’])(?=[A-ZÀ-ÖØ-Þ])/;
  function traiteBouton(b) {
    if (!b || b.dataset.titreBouton) return; b.dataset.titreBouton = '1';
    if (/\/ortho\//.test(location.pathname)) return;
    const n = [...b.childNodes].find((x) => x.nodeType === 3 && x.nodeValue.trim());
    if (!n || b.querySelector('.mnemo-titre')) return;
    const m = OEUVRE_DE.exec(n.nodeValue.replace(/^\s+/, '')); if (!m) return;
    const debut = n.nodeValue.match(/^\s*/)[0];
    const em = document.createElement('em'); em.className = 'mnemo-titre'; em.textContent = m[1];
    const frag = document.createDocumentFragment();
    frag.append(document.createTextNode(`${debut}«\u202f`), em, document.createTextNode(`\u202f»${n.nodeValue.slice(debut.length + m[1].length)}`));
    n.parentNode.replaceChild(frag, n);
  }
  function parcourt(racine) {
    if (!racine) return;
    if (racine.nodeType === 3) { traiteTexte(racine); return; }
    if (racine.nodeType !== 1 || SAUTE.has(racine.nodeName)) return;
    if (racine.matches && racine.matches('em, i, cite')) traiteEm(racine);
    if (racine.querySelectorAll) racine.querySelectorAll('em, i, cite').forEach(traiteEm);
    if (racine.querySelectorAll) { if (racine.matches && racine.matches('.nature-button')) traiteBouton(racine); racine.querySelectorAll('.nature-button').forEach(traiteBouton); }
    /* un bouton est une boîte « flex » : chaque morceau de texte y devient un bloc séparé par un grand écart ;
       on regroupe le texte du bouton dans un seul morceau, pour que les guillemets restent collés au titre */
    if (racine.querySelectorAll) [...(racine.matches && racine.matches('.nature-button') ? [racine] : []), ...racine.querySelectorAll('.nature-button')].forEach((b) => {
      if (!b.querySelector(':scope > em.mnemo-titre')) return;
      const sp = document.createElement('span'); sp.className = 'mm-bouton-texte';
      while (b.firstChild) sp.appendChild(b.firstChild);
      b.appendChild(sp);
    });
    const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
    const L2 = []; for (let n = w.nextNode(); n; n = w.nextNode()) L2.push(n);
    L2.forEach(traiteTexte);
  }
  let file = new Set(), prevu = false;
  const vide = () => { prevu = false; const L3 = [...file]; file = new Set(); L3.forEach((n) => { if (n.isConnected) parcourt(n); }); };
  const obs = new MutationObserver((ms) => {
    ms.forEach((m) => { if (m.type === 'characterData') file.add(m.target); else m.addedNodes.forEach((n) => file.add(n)); });
    if (!prevu) { prevu = true; (window.queueMicrotask || setTimeout)(vide); }
  });
  /* v2 (30 déc. 2026, Stéphane : « tous les mots de la question doivent être en bleu, le titre en italique ») : le titre garde
     la couleur du texte autour (bleu dans la question, blanc ou jaune dans la correction) et passe en italique, même là où
     l'appli donne une autre couleur ou une écriture droite à ses italiques */
  const st = document.createElement('style');
  /* v3 (2 janv. 2027, Stéphane : « les titres, on les met maintenant entre guillemets, et on les souligne ») : partout, question,
     correction, légendes des images ; seuls les dessins de livres (jaquettes) gardent leur italique */
  st.textContent = 'em.mnemo-titre{font-style:normal !important;text-decoration:underline;text-underline-offset:.18em;text-decoration-thickness:1px;color:inherit !important;font-weight:inherit !important;font-family:inherit !important;}'
    + ':is(.mj-livre,.mj-bloc,.hg-jaquette) em.mnemo-titre{font-style:italic !important;text-decoration:none}'
    + '.nature-button em.mnemo-titre{display:inline !important}';
  (document.head || document.documentElement).appendChild(st);
  const go = () => { parcourt(document.body); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  /* un titre de la question (souligné par affichage.js) est aussi reconnu dans la correction et les légendes */
  const ajoute = (t) => { t = norm(String(t || '').trim()); if (t.length < 2 || t.length > 90 || EN_PLUS.has(t) || EXACT.test(t)) return; EN_PLUS.add(t); construit(); };
  window.MNEMO_TITRES = { TITRES, ENTRE_GUILLEMETS, parcourt, ajoute, version: 'v6' };
})();
