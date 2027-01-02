/* MNEMOMATHS v49 — app.js (assemblé) */
/* ============================================================
   MNEMOMATHS — programme de l'application
   Les mathématiques à travers la mémoire, du CE1 à la 3e.
   Même ossature que MNEMOGRAM (bandeau, ambiances, comptes, scores, bilan),
   mais les exercices sont des questions de mathématiques fabriquées à chaque partie :
   on ne rejoue jamais deux fois exactement la même série.
   ============================================================ */
'use strict';

/* Numéro de version affiché à l'écran (bandeau du haut) : à augmenter à chaque modification.
   v9 : après une erreur, le sorcier s'efface au bout de 3 secondes (ou dès qu'on répond) pour laisser voir la figure.
   v10 : sur smartphone, le bandeau ne garde que ←, 🏠, le volume et ☰ ; les autres icônes passent dans le menu ☰.
   v11 : la voix utilise aussi les écritures publiées par l'atelier de prononciation (commun aux trois applications).
   v12 : l'explication s'écrit sur le tableau ; les sorciers parlent dans la marge de droite ; option gaucher (marge à gauche).
   v13 : Mon compte prend le même chemin que dans Mnemart (accueil du compte, paramètres techniques, personnalisation, fiche du joueur, scores).
   v14 : le pavé devient une petite calculatrice (+ − × ÷, =, C), sauf dans les exercices où l'on apprend à calculer.
   v15 : nouvelle adresse : mnemeducation.fr/maths (le portail MNEMÉDUCATION).
   v16 : mentions légales et contact de MNEMÉDUCATION (contact@mnemeducation.fr), case d'accord de l'adulte à la création du compte. 
   v17 : les diaporamas des savants (bouton 🎬 en haut) : la liste par niveau et le film, avec le rideau noir qui s'ouvre et se referme, comme dans Mnemart. 
   v18 : diaporamas : même mise en scène que Mnemart (volets qui s'ouvrent et se referment, texte qui monte avec la voix). 
   v19 : les diaporamas des savants du CE entrent dans la progression : après l'exercice qui leur correspond, une case 🎬 Diaporama + ❓ Questions ; l'écran des résultats invite à voir le diaporama ; à la fin du film, le rideau propose les questions ; les questions comptent dans le bilan et les plus importantes rejoignent le quiz de cours. 
   v20 : les diaporamas des savants du CM (Gerbert, Stevin, Ératosthène, Archimède / Copernic, Galilée, Harvey, Volta) entrent dans la progression, avec leurs questions. 
   v21 : quatre nouveaux diaporamas au CE pour les grandeurs (Huygens et l'horloge, Delambre et le mètre) et la géométrie (Dürer, la règle et le compas ; Monge et les solides) ; priorité des opérations : « les multiplications et les divisions » (la voix lisait « multiplications » à l'anglaise). 
   v22 : « La séance… à quelle heure finit-elle ? » (et non finit-il) ; la calculatrice (4 opérations) apparaît partout où il y a le pavé de chiffres, y compris dans « Nombres et calculs » et pour écrire une heure. 
   v23 : diaporamas des savants de 6e – 5e, répartis dans les trois domaines (Brahmagupta, Descartes / Pacioli, Florence Nightingale / Euclide, Hypatie). 
   v24 : diaporamas des savants de 4e – 3e (Pythagore, Thalès, Euler / Fermat / Sophie Germain, Ada Lovelace), avec leurs questions. 
   v25 : les réalisations qui parlent à la première personne, à côté des savants (« Je suis la carte de Cassini », « Je suis la tour Eiffel », « Je suis l'ordinateur ») : deux colonnes dans la liste 🎬, un bouton 🏗 dans la progression, leurs questions s'ajoutent à celles du savant. 
   v26 : les réalisations des savants du CE à la 5e : la calculatrice (Pascal), la règle à calcul (Napier), l'horloge de précision (Huygens), le mètre (Delambre), le dessin technique (Monge), la vis d'Archimède, l'écran (Descartes), l'hôpital moderne (Nightingale). 
   v27 : Platon et les solides parfaits, au CM après « Les solides » (la géométrie du CM a enfin son savant). 
   v28 : correction de la voix : « 4 côtés » n'est plus lu « 4 centimes ôtés » (et « 4 h » suivi d'une lettre n'est plus lu « heures ») ; le bouton « Écouter la question » ne recouvre plus la fin de l'explication sur téléphone ; la voix lit aussi chaque question dès qu'elle s'affiche.
   v28 : dans la case du savant, l'ordre des boutons est : le diaporama, la réalisation, puis les questions
   (elles portent sur les deux films ; à la fin du 1er film, on propose d'abord la réalisation)
   v28 : guillemets et ? ! : ; insécables partout (un « ne reste plus seul en bout de ligne) ;
   le texte des diaporamas est justifié
   v29 : calcul mental : dans les exercices du CE et ceux de « Nombres et calculs », les touches + − × ÷ = sont grisées ;
   v30 : calcul mental, suite : trois essais ; la fausse réponse s'affiche en rouge puis s'efface ; après la 1re, « donne une autre
   réponse » ; après la 2e, la calculette s'allume pour le 3e essai, puis s'éteint à la question suivante ;
   tables : pas de rappel « 2 × 2 = 2 × 2 » quand les deux nombres sont pareils, et « changer l'ordre » au lieu de « retourner » ;
   « Comparer les nombres » (CE) posait des questions de vitesse : son générateur était écrasé par celui de 4e – 3e
   v31 : « Dire les tables à voix haute 🎤 » (CE et CM) : j'écoute, je répète (la voix dit le début, l'enfant dit le résultat
   au micro), je récite tout seul (l'application suit, arrête à la première erreur et fait répéter la ligne)
   v32 : bouton 🏫 « En classe : sans compte, sans risque » dans le bandeau (aussi visible sur téléphone) : ce que l'ordinateur garde,
   ce qui n'est gardé nulle part, la règle pour l'enseignant (ne pas se connecter sur les ordinateurs de la classe), et quoi dire aux enfants
   v33 : tables à voix haute : un raté de la reconnaissance vocale (« network », fréquent sur ordinateur) ne bloque plus,
   le micro se rouvre tout seul ; bouton 🔄 Recommencer, et « ▶ Reprendre où j'en étais » quand ça bloque vraiment
   v34 : tables à voix haute, « Je répète » : on dit toute la ligne (« 2 fois 3 égale 6 ») et le micro écoute en continu,
   comme dans « Je récite » ; un nombre dit seul et déformé (« si » pour six, « dis » pour dix, « oui » pour huit) est compris
   v35 : « Bilan » et « Quiz » sans numéro quand il n'y en a qu'un ; quiz de culture (Quiz 2) sur les films de chaque page ;
   « Savoir ses tables par cœur 🎤 » passe des exercices au Bilan 2 (CE et CM)
   v36 : la voix ne coupe plus un mot mis en couleur (« l'air » n'est plus lu « elle, air »)
   v37 : voix : « est-il », « reçoit-il », « dure-t-il » ne sont plus lus « était-il » ni « té-il » ; liaisons de « cent ans », « un an » ;
   « mœurs », « multiplications », « logarithmes » ; compliments variés et « Dommage » au lieu de « Grrr… Raté » ;
   les signes (> < × ≤ ² ³) et les conversions se disent en mots ; tableau de conversion 📏 ; cercle : plus de trait jaune pour le centre ;
   quadrillage : « le dessin du trèfle » ; « L'atelier… dure-t-il »
   v38 : bilan de progression simplifié : par domaine, la réussite aux exercices d'entraînement, au bilan d'application,
   au bilan de connaissance et au bilan de culture ;
   des conseils précis (« tu réussis très bien…, moins bien… ») et deux questions à poser (« Est-ce que je progresse en… ? », « Où dois-je travailler ? »)    v39 : nouvelle page pour se connecter ou s'inscrire, avec trois choix : « Vous avez un compte », « Créer un compte en tant qu'adulte » (e-mail, mot de passe, prénom), « Créer un compte pour votre enfant » (la fiche complète).
   v40 : pour les conversions, plus de calculette : un tableau de conversion où l'on écrit les chiffres (1 case par unité, 2 pour les aires, 3 pour les volumes ; toucher une unité place la virgule) ; la voix dit les unités en entier (« de décimètre à mètre », listes d'unités), et « 22 × 100 » n'est plus lu « fois 10 puissance 0 » (les puissances 10<sup>4</sup> sont dites « 10 puissance 4 »).
   v41 : nouvel exercice en géométrie CE, juste après « Les solides » : « Le métier d'architecte : les formes des bâtiments » (de vraies photos de monuments : pyramides de Khéops, de Chichén Itzá et du Louvre, coupole du Panthéon, Géode, Atomium, Palais Bulles, Maison carrée, Parthénon, Grande Arche, tour de Pise, château Saint-Ange, trulli ; et des questions sur le métier d'architecte)
   v42 : la voix ne dit plus « combien » pour des points de suspension en fin de phrase (« La plupart des maisons ont la forme… »)
   v43 : métier d'architecte : la photo de la Maison carrée montre maintenant tout le temple (avant, un détail des colonnes)
   v44 : « Le métier d'architecte » devient un prolongement : une case noire comme les savants, avec « Répondre au questionnaire » (ce n'est plus un exercice numéroté) ; question « De quel solide l'architecte s'est-il inspiré ? » ; nouvelles photos (Parthénon, trulli, maisons-cubes de Rotterdam à la place de la Grande Arche), la coupole de Florence de Brunelleschi ; le quiz de culture s'appelle « savants, métiers, œuvres d'art… » et reprend aussi les questions des prolongements
   v45 : nouveau prolongement en géométrie CE, après « Se repérer sur un quadrillage » : « La bataille navale : un jeu de repérage » (histoire et règles, puis à l'eau / touché / coulé sur une grille) ; sur les boutons de l'accueil, en petit : combien de fois l'exercice a été fait et la moyenne (avec un compte)
   v46 : nouveau prolongement en grandeurs et mesures CE, avant le film sur Huygens : « Lire l'heure avant les horloges » (cadran solaire, clepsydre, bougie graduée, sablier ; photos Wikimedia Commons, un cadran solaire dessiné dont on lit l'heure d'après l'ombre, une bougie qui fond)
   v47 : sur tablette (écran de 600 à 900 de large), le tableau noir n'a plus de hauteur imposée : il prend la taille de ce qu'il contient, pour que la zone de réponse et la calculette restent visibles
*/
/* v48 : quiz de culture et quiz de cours : quand une question d'un film ne nomme pas le savant, son nom est mis devant (« Brahmagupta : dans quelle ville son livre a-t-il été traduit en arabe ? »). */
const APP_VERSION = 'v102';
/* v66 (22 déc. 2026) : « Écris sous forme décimale : 10 puissance −4 » donnait 0 (le nombre était arrondi au millième) : on garde tous les chiffres après la virgule. */
/* v2 à v4 : la case « Écris ta réponse » n'est plus prise pour un identifiant par le navigateur.
   v5 : les exercices du CM1 – CM2, et un quiz de cours à la fin de chaque domaine (CE et CM).
   v6 : les exercices et les quiz de cours du 6e – 5e (relatifs, calcul littéral, π, statistiques, probabilités, symétrie centrale…).
   v7 : le 4e – 3e (puissances, identités remarquables, équations, fonctions, Pythagore, Thalès, trigonométrie, homothéties…) : tout le programme est construit.
   v8 : utilisable hors connexion (sw.js garde une copie de l'application ; les scores attendent le retour d'internet). */

const $ = (id) => document.getElementById(id);
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const fmtPts = (n) => String(Math.round((n || 0) * 10) / 10).replace('.', ',');
const capitalize = (t) => t.charAt(0).toUpperCase() + t.slice(1);
/* espaces insécables à la française (guillemets, ! ? : ;) */
const nbspFr = (h) => String(h).replace(/« /g, '« ').replace(/ »/g, ' »').replace(/ ([!?:;])/g, ' $1');

/* ------------------------------------------------------------
   LES QUATRE PERSONNAGES (dessins originaux, dans l'esprit d'une école de sorciers)
   Deux gentils : Maître Compas et Dame Équerre. Deux grincheux : Maître Retenue et Dame Bévue.
   Trois sortes de messages par personnage :
   - « messages » : pour tout le monde (joueur sans compte) ;
   - « perso » : avec le prénom de l'enfant ({E}) ;
   - « famille » : avec un adulte de la fiche ({adulte} = « ton papa Marc », {Adulte} = « Ton papa Marc »,
     {fier} = fier / fière selon l'adulte).
   {rep} = la bonne réponse, dite en mots (« 56 », « un carré »).
   ------------------------------------------------------------ */
const CHARACTERS = {
  compas: {
    nom: 'Maître Compas', camp: 'good', voix: 'homme',
    messages: [
      'Bravo ! C\'est bien {rep} !',
      'Magnifique ! Ton compas magique fait des étincelles !',
      'Exactement ! {Rep}, tu l\'as trouvé !',
      'Quelle mémoire ! Je suis fier de toi.',
      'Parfait ! Le compte est bon !',
    ],
    perso: [
      '{E}, c\'est parfait, tu as réussi !',
      '{E}, tu es un génie des mathématiques !',
      'Bravo {E} ! C\'est bien {rep} !',
      'Bien calculé, {E} !',
    ],
    famille: [
      'Bravo {E} ! {Adulte} sera {fier} de toi !',
      '{Adulte} sera très {fier} de toi, {E} !',
    ],
  },
  equerre: {
    nom: 'Dame Équerre', camp: 'good', voix: 'femme',
    messages: [
      'Bravo ! C\'est bien {rep} !',
      'Formidable ! Tu deviens un vrai petit sorcier des nombres !',
      'Oui ! {Rep} ! Tu as tout compris.',
      'Superbe ! Continue comme ça !',
      'Excellent ! C\'est juste, au millimètre près !',
    ],
    perso: [
      '{E}, c\'est parfait, tu as réussi !',
      'Formidable, {E} ! C\'est bien {rep} !',
      '{E}, tu es un vrai petit sorcier des nombres !',
      'Superbe, {E} ! Continue comme ça !',
    ],
    famille: [
      '{Adulte} sera très {fier} de toi, {E} !',
      'Bravo {E} ! Il faudra raconter ça à {adulte} !',
    ],
  },
  retenue: {
    nom: 'Maître Retenue', camp: 'bad', voix: 'homme',
    messages: [
      'Hum… Ce n\'est pas ça. Refais ton calcul et recommence.',
      'Dommage ! Ce n\'est pas la bonne réponse, mais je suis sûr que tu peux trouver.',
      'Pas tout à fait… Allez, encore un petit effort !',
      'Tss tss… Réfléchis encore un peu, tu vas y arriver.',
    ],
    perso: [
      'Hum… Ce n\'est pas ça, {E}. Refais ton calcul et recommence.',
      'Dommage, {E} ! Ce n\'est pas la bonne réponse, mais je suis sûr que tu peux trouver.',
      'Allez {E}, encore un petit effort !',
    ],
    famille: [
      'Pas tout à fait, {E}… {Adulte} sait que tu peux trouver !',
    ],
  },
  bevue: {
    nom: 'Dame Bévue', camp: 'bad', voix: 'femme',
    messages: [
      'Oh là là… Ce n\'est pas la bonne réponse. Recommence !',
      'Perdu ! Mais ne te décourage pas, essaie encore.',
      'Hmm… Relis bien la question, et réessaie.',
      'Dommage ! Courage, la bonne réponse n\'est pas loin.',
    ],
    perso: [
      'Oh là là, {E}… Ce n\'est pas la bonne réponse. Recommence !',
      'Perdu, {E} ! Mais ne te décourage pas, essaie encore.',
      'Courage {E}, la bonne réponse n\'est pas loin !',
    ],
    famille: [
      'Dommage, {E}… Mais {adulte} compte sur toi : essaie encore !',
    ],
  },
};

/* Dessins en SVG : un sorcier et une sorcière gentils, un sorcier et une sorcière grincheux.
   Sur leurs robes, des signes de calcul à la place des étoiles. */
function characterSvg(id) {
  const peauClaire = '#f6cfa8', peauPale = '#efe2cf';
  const signe = (x, y, t, s, c) => `<text x="${x}" y="${y}" font-family="Georgia,serif" font-weight="700" font-size="${s}" fill="${c}" text-anchor="middle">${t}</text>`;
  if (id === 'compas') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Maître Compas">
      <path d="M60 165 Q40 240 34 318 H186 Q180 240 160 165 Z" fill="#284b8f"/>
      <path d="M100 168 L110 318 H120 L114 168Z" fill="#1f3b72"/>
      ${signe(64, 258, '+', 30, '#f2c94c')}${signe(150, 228, '×', 26, '#f2c94c')}${signe(142, 298, 'π', 26, '#f2c94c')}${signe(78, 306, '7', 22, '#f2c94c')}
      <path d="M150 190 Q178 205 186 180" stroke="#284b8f" stroke-width="20" fill="none" stroke-linecap="round"/>
      <circle cx="188" cy="178" r="10" fill="${peauClaire}"/>
      <g stroke-linecap="round"><line x1="204" y1="112" x2="192" y2="176" stroke="#b9bec6" stroke-width="5"/><line x1="204" y1="112" x2="214" y2="174" stroke="#b9bec6" stroke-width="5"/>
      <line x1="214" y1="174" x2="215" y2="184" stroke="#3a2a20" stroke-width="3"/><circle cx="204" cy="110" r="6" fill="#f2c94c" stroke="#8a6d1f" stroke-width="2"/></g>
      <path d="M196 196 A22 22 0 0 0 218 190" fill="none" stroke="#ffe066" stroke-width="2.5" stroke-dasharray="4 4"/>
      <circle cx="110" cy="128" r="34" fill="${peauClaire}"/>
      <path d="M78 132 Q74 210 110 236 Q146 210 142 132 Q132 160 110 160 Q88 160 78 132Z" fill="#fbfbf7" stroke="#e2e2da" stroke-width="2"/>
      <path d="M92 150 Q110 140 128 150 Q118 158 110 152 Q102 158 92 150Z" fill="#fbfbf7" stroke="#e2e2da" stroke-width="1.5"/>
      <path d="M100 163 Q110 170 120 163" stroke="#b5544a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="97" cy="126" r="11" fill="none" stroke="#c9a227" stroke-width="3"/><circle cx="123" cy="126" r="11" fill="none" stroke="#c9a227" stroke-width="3"/>
      <line x1="108" y1="126" x2="112" y2="126" stroke="#c9a227" stroke-width="3"/>
      <path d="M92 127 Q97 122 102 127" stroke="#3a2a20" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M118 127 Q123 122 128 127" stroke="#3a2a20" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M88 112 Q96 106 104 110" stroke="#e8e8e0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M116 110 Q124 106 132 112" stroke="#e8e8e0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="110" cy="138" rx="5" ry="6" fill="#eab08a"/>
      <circle cx="88" cy="142" r="5" fill="#f4a3a3" opacity=".6"/><circle cx="132" cy="142" r="5" fill="#f4a3a3" opacity=".6"/>
      <ellipse cx="110" cy="100" rx="62" ry="12" fill="#1f3b72"/>
      <path d="M68 98 Q90 60 104 20 Q112 2 140 6 Q122 12 120 34 Q132 70 152 98Z" fill="#284b8f"/>
      <path d="M72 92 Q110 82 150 92 L148 99 Q110 89 74 99Z" fill="#f2c94c"/>
      ${signe(110, 70, '∞', 24, '#f2c94c')}${signe(126, 38, '÷', 16, '#f2c94c')}
    </svg>`;
  }
  if (id === 'equerre') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Dame Équerre">
      <path d="M58 175 Q40 250 30 318 H190 Q180 250 162 175 Z" fill="#8a3f8f"/>
      <path d="M86 175 L110 230 L134 175Z" fill="#f2e6c9"/>
      <path d="M30 318 Q110 300 190 318" stroke="#f2c94c" stroke-width="5" fill="none"/>
      ${signe(62, 268, '½', 24, '#f2c94c')}${signe(152, 280, '=', 26, '#f2c94c')}
      <path d="M150 200 Q180 210 190 184" stroke="#8a3f8f" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M172 104 L172 178 L214 178 Z M180 128 L180 170 L198 170 Z" fill="#f2c94c" fill-rule="evenodd" stroke="#8a6d1f" stroke-width="2" stroke-linejoin="round"/>
      <path d="M172 166 h12 v12" fill="none" stroke="#8a6d1f" stroke-width="1.5"/>
      <circle cx="191" cy="182" r="9" fill="${peauClaire}"/>
      <path d="M72 120 Q66 190 84 200 L136 200 Q154 190 148 120Z" fill="#2b2118"/>
      <circle cx="110" cy="132" r="33" fill="${peauClaire}"/>
      <path d="M78 122 Q90 98 112 104 Q132 100 142 124 Q128 112 110 114 Q92 112 78 122Z" fill="#2b2118"/>
      <path d="M95 130 Q100 124 105 130" stroke="#3a2a20" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M115 130 Q120 124 125 130" stroke="#3a2a20" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M93 125 l-3 -3 M127 125 l3 -3" stroke="#3a2a20" stroke-width="2" stroke-linecap="round"/>
      <path d="M100 148 Q110 158 120 148" stroke="#c0392b" stroke-width="3.5" fill="#e8746a" stroke-linecap="round"/>
      <circle cx="90" cy="142" r="6" fill="#f4a3a3" opacity=".7"/><circle cx="130" cy="142" r="6" fill="#f4a3a3" opacity=".7"/>
      <ellipse cx="110" cy="104" rx="64" ry="12" fill="#5e2a63"/>
      <path d="M70 102 Q92 66 104 28 Q110 10 136 16 Q118 22 120 40 Q130 74 150 102Z" fill="#8a3f8f"/>
      <path d="M74 96 Q110 86 148 96 L147 104 Q110 94 75 104Z" fill="#1f8a7a"/>
      <path d="M104 101 L104 89 L118 101 Z" fill="none" stroke="#f2c94c" stroke-width="2.5" stroke-linejoin="round"/>
      ${signe(122, 66, '+', 20, '#f2c94c')}
    </svg>`;
  }
  if (id === 'retenue') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Maître Retenue">
      <path d="M62 165 Q44 240 36 318 H184 Q176 240 158 165 Z" fill="#23272d"/>
      <path d="M92 165 L110 200 L128 165Z" fill="#7a2e2e"/>
      <path d="M70 200 Q110 230 150 200 Q140 220 110 226 Q80 220 70 200Z" fill="#1a1d22"/>
      <path d="M150 210 Q120 222 100 214" stroke="#23272d" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M70 210 Q100 222 120 214" stroke="#2b3037" stroke-width="18" fill="none" stroke-linecap="round"/>
      <rect x="128" y="238" width="78" height="52" rx="4" fill="#22352b" stroke="#7a5530" stroke-width="5"/>
      ${signe(167, 270, '9+4=12', 15, '#f4f1e6')}<path d="M136 252 L198 280" stroke="#e74c3c" stroke-width="3" stroke-linecap="round"/>
      <path d="M76 118 Q70 175 80 182 L92 182 L92 130Z M144 118 Q150 175 140 182 L128 182 L128 130Z" fill="#15171a"/>
      <circle cx="110" cy="130" r="32" fill="${peauPale}"/>
      <path d="M78 128 Q80 96 110 96 Q140 96 142 128 Q132 108 110 108 Q88 108 78 128Z" fill="#15171a"/>
      <path d="M92 120 L106 126 M128 120 L114 126" stroke="#15171a" stroke-width="4" stroke-linecap="round"/>
      <circle cx="99" cy="131" r="3.5" fill="#15171a"/><circle cx="121" cy="131" r="3.5" fill="#15171a"/>
      <path d="M110 128 Q118 146 108 150" stroke="#c9b59a" stroke-width="3" fill="#e6d3bb" stroke-linejoin="round"/>
      <path d="M99 160 Q110 153 121 160" stroke="#6b3a34" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="110" cy="100" rx="56" ry="10" fill="#15171a"/>
      <path d="M74 98 Q94 64 106 26 Q112 10 150 30 Q124 28 122 44 Q130 74 146 98Z" fill="#23272d"/>
      <path d="M76 92 Q110 84 144 92 L143 98 Q110 90 77 98Z" fill="#7a2e2e"/>
      ${signe(112, 70, '−1', 16, '#9aa0a6')}
    </svg>`;
  }
  /* bevue */
  return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Dame Bévue">
      <path d="M60 172 Q42 248 32 318 H188 Q178 248 160 172 Z" fill="#3f4a23"/>
      <path d="M88 172 L110 196 L132 172Z" fill="#2a3117"/>
      <path d="M32 318 Q110 304 188 318" stroke="#7a8a3f" stroke-width="5" fill="none"/>
      ${signe(70, 262, '?', 26, '#c9b46a')}${signe(148, 296, '0', 22, '#c9b46a')}
      <path d="M152 200 Q176 196 178 164" stroke="#3f4a23" stroke-width="18" fill="none" stroke-linecap="round"/>
      <g transform="rotate(-20 180 140)"><rect x="174" y="96" width="12" height="38" fill="#f2c94c" stroke="#8a6d1f" stroke-width="1.5"/><path d="M174 104 h5 M174 112 h7 M174 120 h5 M174 128 h7" stroke="#8a6d1f" stroke-width="1.2"/></g>
      <g transform="rotate(25 196 84)"><rect x="190" y="62" width="12" height="30" fill="#f2c94c" stroke="#8a6d1f" stroke-width="1.5"/><path d="M190 70 h5 M190 78 h7 M190 86 h5" stroke="#8a6d1f" stroke-width="1.2"/></g>
      <circle cx="178" cy="160" r="9" fill="${peauPale}"/>
      <path d="M72 128 Q66 176 82 182 L138 182 Q154 176 148 128Z" fill="#9aa0a6"/>
      <circle cx="110" cy="132" r="32" fill="${peauPale}"/>
      <path d="M78 126 Q86 100 110 102 Q134 100 142 126 Q128 112 110 114 Q92 112 78 126Z" fill="#b3b8bd"/>
      <path d="M92 120 L106 124 M128 120 L114 124" stroke="#5e6266" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="99" cy="131" r="3.5" fill="#2a3117"/><circle cx="121" cy="131" r="3.5" fill="#2a3117"/>
      <path d="M110 130 Q126 148 112 152" stroke="#c9b59a" stroke-width="3" fill="#e6d3bb" stroke-linejoin="round"/>
      <circle cx="120" cy="146" r="2.6" fill="#a08a6a"/>
      <path d="M100 162 Q110 156 120 162" stroke="#6b3a54" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="110" cy="104" rx="60" ry="11" fill="#2a3117"/>
      <path d="M72 102 Q90 70 100 40 Q104 24 96 8 Q120 14 120 40 Q128 76 148 102Z" fill="#3f4a23"/>
      <path d="M76 96 Q110 88 146 96 L145 103 Q110 95 77 103Z" fill="#7a8a3f"/>
      ${signe(112, 74, '≠', 18, '#c9b46a')}
    </svg>`;
}

/* ------------------------------------------------------------
   VOIX DE SYNTHÈSE (5 niveaux de volume, 0 = muet), réglage gardé d'une visite à l'autre
   ------------------------------------------------------------ */
let volumeLevel = 3;
try { const v = localStorage.getItem('mnemomaths-volume'); if (v !== null) volumeLevel = Number(v); } catch (e) {}
function refreshVolumeBars() {
  document.querySelectorAll('.volume-bar').forEach((b) => b.classList.toggle('on', Number(b.dataset.level) <= volumeLevel));
}
document.querySelectorAll('.volume-bar').forEach((b) => b.addEventListener('click', () => {
  const lvl = Number(b.dataset.level);
  volumeLevel = (lvl === volumeLevel) ? lvl - 1 : lvl;   /* un clic sur la dernière barre allumée baisse d'un cran (jusqu'à muet) */
  try { localStorage.setItem('mnemomaths-volume', String(volumeLevel)); } catch (e) {}
  refreshVolumeBars();
  if (volumeLevel === 0 && 'speechSynthesis' in window) speechSynthesis.cancel();
}));
refreshVolumeBars();

function pickFrenchVoice(prefer) {
  if (!('speechSynthesis' in window)) return null;
  const voices = speechSynthesis.getVoices().filter((v) => /^fr/i.test(v.lang));
  if (!voices.length) return null;
  const fr = voices.filter((v) => /fr[-_]FR/i.test(v.lang));
  const pool = fr.length ? fr : voices;
  const femmes = /(amélie|amelie|audrey|aurélie|aurelie|julie|marie|denise|hortense|virginie|céline|celine|léa|lea|female|femme)/i;
  const hommes = /(thomas|paul|henri|claude|nicolas|mathieu|daniel|male|homme)/i;
  const re = prefer === 'femme' ? femmes : hommes;
  return pool.find((v) => re.test(v.name)) || pool[0];
}
/* ------------------------------------------------------------
   PRONONCIATION (v6) : même principe que Mnemart et son atelier phonétique.
   PRON_COMMUNE : écritures valables pour toutes les voix (« sœur » → « seur », sinon certaines voix disent « sourd »).
   PRON_PAR_VOIX : écritures propres à une voix, repérée par un morceau de son nom ; '' = lire le mot tel quel.
   Point de départ : les réglages de l'atelier de Mnemart pour les mots que MNEMOGRAM utilise. Les exports de
   l'atelier MNEMOGRAM (bouton « Copier pour Claude ») viendront compléter ces deux tables.
   Un nom commun se dit pareil au singulier et au pluriel : régler « sœur » règle aussi « sœurs ».
   ------------------------------------------------------------ */
const PRON_COMMUNE = {
  /* 29 déc. 2026 (Stéphane) : pas de liaison « océan nIndien » ; la virgule la coupe */
  'océan indien': 'océan, Indien',
  'sœur': 'seur',
  /* 2 janv. 2027 (Stéphane, M155 : « disparaît » était lu « disaraît ») */
  'disparaît': 'dispa-raît', 'disparaissent': 'dispa-raissent', 'disparaissait': 'dispa-raissait', 'disparaissaient': 'dispa-raissaient', 'disparaître': 'dispa-raître', 'disparaissant': 'dispa-raissant', 'disparu': 'dispa-ru', 'disparue': 'dispa-rue', 'disparus': 'dispa-rus', 'disparues': 'dispa-rues', 'disparition': 'dispa-rition', 'disparitions': 'dispa-ritions',
  'soeur': 'seur',
  'poisson': 'Pouasson',
  'paul': 'pol',
  /* v104 : export de l'atelier de prononciation du 25 novembre */
  'claquaient': 'clakè', 'claquais': 'clakè', 'claquait': 'clakè',
  'colomb': 'colon', 'gizeh': 'guizé', 'juteuses': 'jutt-euse',
  'moyen âge': 'moyen-âge', 'oeuf': 'euf', 'oeufs': 'eux', 'œuf': 'euf', 'œufs': 'eux',
  'sandwich': 'sand-witch', 'semer': 'semé', 'trampoline': 'tranpoline',
  /* v104 : liaisons oubliées ou fautives signalées par Stéphane, et mots mal lus */
  'sommes allés': 'sommes zallés', 'sommes allées': 'sommes zallées',
  "s'est assis": "s'est tassis", "s'est assise": "s'est tassise",
  'vont à': 'von ta', 'fait un': 'fè tun', 'en amérique': 'en nAmérique',
  'nez orange': 'né orange', 'chacun aura': 'chacun, aura',
  'chassent': 'chasse', 'gardent': 'garde', 'montons': 'mon-tons', 'gelaient': 'jelè', 'levons': 'leuvons',
  'les os': 'lé zo', 'des os': 'dé zo', 'ses os': 'sé zo',
  /* 1er janv. 2027 (Stéphane) : h aspiré de hiéroglyphe (« les zhiéroglyphes ») ; pas de liaison après l'adverbe bon */
  'les hiéroglyphes': 'lé iéroglyphes', 'des hiéroglyphes': 'dé iéroglyphes', 'ces hiéroglyphes': 'cé iéroglyphes', 'ses hiéroglyphes': 'sé iéroglyphes',
  'un hiéroglyphe': 'un, iéroglyphe', 'aux hiéroglyphes': 'o iéroglyphes', 'en hiéroglyphes': 'en, iéroglyphes',
  'bon employé': 'bon, employé', 'bon est': 'bon, est', 'bon et': 'bon, et',
  /* 1er janv. 2027 (Stéphane, H1960) : liaison en z de « grandes écoles » */
  'grandes écoles': 'grande zécoles', 'grandes école': 'grande zécole', 'grandes entreprises': 'grande zentreprises', 'grandes étapes': 'grande zétapes', 'grandes inventions': 'grande zinventions', 'grandes îles': 'grande zîles', 'grandes idées': 'grande zidées',
  /* 1er janv. 2027 (Stéphane, H1162 « c'est pour cela qu'on a appelé… » : la liaison en n après « on » ne se faisait pas) */
  'on a': 'on na', "qu'on a": "qu'on na", 'on avait': 'on navait', "qu'on avait": "qu'on navait",
  /* 7 déc. 2026 : signalés par Stéphane (mots lus à l'anglaise, liaisons oubliées) */
  'mœurs': 'meurs', 'moeurs': 'meurs', 'multiplications': 'multiplicassion', 'logarithmes': 'logaritme', 'logarithme': 'logaritme',
  'cent ans': 'sen tan', 'cents ans': 'sen zan', 'un an': 'un nan',
};
const PRON_PAR_VOIX = {
  'français france': { 'paul': '' },
  'français canada': { 'paul': '' },
  'hortense': { 'paul': '', 'sandwich': 'sandwitch' },
  'julie': { 'paul': '', 'sandwich': 'sandwitch' },
  'paul': { 'paul': '', 'sandwich': 'sandwitch' },
  'vivienne': { 'poisson': 'Poisson', 'juteuses': 'juteuse' },
  'rémy': { 'poisson': 'Poisson', 'juteuses': 'juteuse' },
  'jean': { 'juteuses': 'juteuse' }, 'antoine': { 'juteuses': 'juteuse' }, 'thierry': { 'juteuses': 'juteuse' },
  'denise': { 'juteuses': 'juteuse' }, 'henri': { 'juteuses': 'juteuse' }, 'eloise': { 'juteuses': 'juteuse' },
};
const sansAccents = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[()\-_]+/g, ' ').replace(/\s+/g, ' ').trim();
function pronOverrides(voice) {
  const name = sansAccents(voice?.name);
  if (!name) return null;
  /* toutes les entrées qui correspondent à cette voix, de la plus vague (« hortense ») à la plus précise
     (« Microsoft Hortense - French (France) », nom complet donné par l'atelier) : la plus précise l'emporte */
  const hits = Object.keys(PRON_PAR_VOIX).filter((part) => name.includes(sansAccents(part))).sort((a, b) => a.length - b.length);
  return hits.length ? Object.assign({}, ...hits.map((h) => PRON_PAR_VOIX[h])) : null;
}
/* ATELIER DE PRONONCIATION COMMUN AUX TROIS APPLICATIONS (MNEMOGRAM, MNEMOMATHS, MNEMOSCIENCES)
   Quand Stéphane règle un mot dans l'atelier, l'atelier publie ses écritures dans Firebase
   (document public prononciations/commun). Chaque application les ajoute à ses propres tables :
   d'abord la copie gardée sur l'appareil (pour le hors connexion), puis la version à jour dès que
   Firebase répond. Pas besoin de passer par une nouvelle version de l'application. */
const PRON_CLE_LOCALE = 'mnemo-prononciations-publiees';
function appliquePronPubliee(d) {
  if (!d || typeof d !== 'object') return;
  Object.assign(PRON_COMMUNE, d.c || {});
  Object.entries(d.v || {}).forEach(([voix, table]) => { PRON_PAR_VOIX[voix] = Object.assign({}, PRON_PAR_VOIX[voix] || {}, table); });
}
try { appliquePronPubliee(JSON.parse(localStorage.getItem(PRON_CLE_LOCALE) || 'null')); } catch (e) {}
function chargePronPubliee(base) {
  if (!base) return;
  base.collection('prononciations').doc('commun').get().then((s) => {
    if (!s.exists) return;
    const d = s.data(), garde = { c: d.c || {}, v: d.v || {} };
    appliquePronPubliee(garde);
    try { localStorage.setItem(PRON_CLE_LOCALE, JSON.stringify(garde)); } catch (e) {}
  }).catch((e) => console.warn('Prononciations publiées', e.code || e));
}
const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/* v104 : quelques règles générales, valables pour tous les textes, avant la table des mots */
const LETTRE_DITE = { a: 'a', b: 'bé', c: 'sé', d: 'dé', e: 'eu', é: 'é', è: 'è', ê: 'ê', f: 'èf', g: 'jé', h: 'ache', i: 'i', î: 'i', j: 'ji', k: 'ka', l: 'èl', m: 'èm', n: 'èn', o: 'o', ô: 'ô', p: 'pé', q: 'ku', r: 'èr', s: 'èss', t: 'té', u: 'u', û: 'u', v: 'vé', w: 'double vé', x: 'iks', y: 'i grec', z: 'zèd', ç: 'sé cédille', â: 'â' };
const GENT_NOMS = new Set(['argent', 'agent', 'agents', 'urgent', 'sergent', 'régent', 'négligent', 'intelligent', 'diligent', 'indulgent', 'émergent', 'gent', 'entregent', 'contingent', 'tangent', 'convergent', 'divergent']);
function reglesPrononciation(out) {
  /* 28 déc. 2026 (Stéphane : « certains acquis », « deux ans » lus sans liaison, « deux anes ») : liaison en z obligatoire */
  out = String(out).replace(/(?<![\p{L}])(deux|trois|certains|certaines|plusieurs|quelques)\s+(?=[aeiouyàâéèêîïôûœ])(?!(?:a|à|est|était|avait|ont|eut|fut)(?![\p{L}])|a-t-|est-)/giu, (m, d) => `${({ deux: 'deu', trois: 'troi', certains: 'certain', certaines: 'certaine', plusieurs: 'plusieur', quelques: 'quelque' })[d.toLowerCase()] || d} z`);
  out = String(out).replace(/(^|[\s'’]|\p{Ll})z(\p{Lu})/gu, (m, a1, b) => a1 + 'z' + b.toLowerCase());   /* 2 janv. 2027 (T1381) : « zArdennes » était lu en épelant le z */
  out = String(out).replace(/(\d)[\s\u00a0\u202f]+([smlgthc])(['’])/g, '$1, $2$3');   /* 2 janv. 2027 (Stéphane, O1429 : « 305 s'écrit » était lu « 305 secondes ») : un nombre suivi de s', m', l'… était pris pour une unité ; une virgule l'en sépare */
  /* 26 déc. 2026 (Stéphane, question S33 : « il « disparaît » » se lisait « il… disparaît ») : la voix marque un silence à chaque
     guillemet. Autour d'un mot ou de quelques mots, ce silence coupe la phrase au mauvais endroit : on retire ces guillemets de ce
     qui est lu (l'écran ne change pas). Les longues citations gardent les leurs. */
  out = String(out).replace(/«[\s\u00a0\u202f]*([^«»]{1,60}?)[\s\u00a0\u202f]*»/g, (m, t) => (t.trim().split(/\s+/).length <= 4 ? t : m));
  /* une terminaison écrite seule (-ez, -ons, -ent, -er) se lit lettre par lettre : « e, z » et non « é » */
  out = out.replace(/(^|[\s«(])-([a-zàâçéèêîôûœ]{1,5})(?=[\s»,.;:)!?]|$)/giu, (m, a, t) => `${a}${[...t.toLowerCase()].map((l) => LETTRE_DITE[l] || l).join(', ')}`);
  /* futur et conditionnel en -rr- (courir, mourir, pouvoir, voir, envoyer, acquérir) : on fait entendre le double r */
  out = out.replace(/(?<![\p{L}])(\p{L}*?(?:cour|mour|pour|ver|enver|acquer))r(ai|as|a|ons|ez|ont|ais|ait|ions|iez|aient)(?![\p{L}])/giu, '$1-r$2');
  /* les verbes en -ger au pluriel (rangent, rechargent) : la voix les lisait comme des participes (« rangeant ») */
  out = out.replace(/(?<![\p{L}])(\p{L}+)gent(?![\p{L}])/giu, (m, b) => (GENT_NOMS.has(m.toLowerCase()) ? m : `${b}ge`));
  /* dix et six : « di » devant une consonne, « diz » devant une voyelle, « disse » en fin de groupe */
  /* MNEMOMATHS : devant « plus, moins, fois, divisé, égale, et demi », on dit « disse », « sisse » (six plus quatre) */
  out = out.replace(/(?<![\p{L}\p{N}-])(dix|six|10|6)(?![\p{L}\p{N},.-])(\s+)?(\p{L})?/giu, (m, n, sp, l, pos, all) => {
    const base = /^(dix|10)$/i.test(n) ? 'di' : 'si';
    if (sp && l && /^(plus|moins|fois|divis|égal|egal|font|fait|et demi)/i.test(all.slice(pos + n.length + sp.length))) return `${base}sse${sp}${l}`;
    if (!sp || !l) return `${base}sse${sp || ''}${l || ''}`;
    if (/[aeiouyéèêàâîôûœh]/i.test(l)) return `${base}z ${l}`;
    return `${base} ${l}`;
  });
  /* sigles des classes */
  out = out.replace(/(?<![\p{L}])(CP|CE1|CE2|CM1|CM2)(?![\p{L}\p{N}])/gu, (m) => ({ CP: 'cé-pé', CE1: 'cé-eu un', CE2: 'cé-eu deux', CM1: 'cé-èm un', CM2: 'cé-èm deux' }[m]));
  /* le point d'interrogation collé au dernier mot : certaines voix montent alors mieux le ton */
  out = out.replace(/\s+([?!])/g, '$1');
  return out;
}
/* 2 janv. 2027 (Stéphane, O1379 : « en latin, il n'y a pas de e, il n'y a que des é » : « sufflare » était lu « sufflar ») :
   un mot cité après « latin » se lit à la latine, chaque e se dit é (sufflare → sufflaré, mittere → mittéré) */
function latinDit(t) {
  const ecl = (w) => String(w || '').replace(/e/g, 'é');
  return String(t || '').replace(/((?:^|[\s(])(?:du|en|le|mot|verbe|nom|adjectif|expression|radical|racine|préfixe|suffixe)\s+latin(?:e|s|es)?(?:\s+(?:populaire|classique|médiéval|tardif))?\s*,?\s*[«"“]?[\s\u00a0\u202f]*(?:<[^>]+>)*)([a-zœæ]+)((?:(?:<\/[^>]+>)*[\s\u00a0\u202f]*»?\s*,\s*[«"“]?[\s\u00a0\u202f]*(?:<[^>]+>)*)[a-zœæ]+(?:is|i|ae|orum|us|um|onis|oris|atis)(?![a-zœæ]))?/giu, (m, a, w, r) => (/^(et|est|était|qui|que|de|des|du|le|la|les|et|ou|se|en|a|ont|sont|veut|signifie|avec|pour|par|dans|comme|mais|donc|aussi|populaire|classique)$/i.test(w) ? m : a + ecl(w) + (r ? r.replace(/([a-zœæ]+)$/i, (x) => ecl(x)) : '')));
}
function fixPronunciation(text, voice) {
  text = latinDit(text);
  let out = reglesPrononciation(String(text || ''));
  const NB = '(?<![\\p{L}\\p{N}])', NA = '(?![\\p{L}\\p{N}])';
  const vo = pronOverrides(voice) || {};
  const keys = [...new Set([...Object.keys(PRON_COMMUNE), ...Object.keys(vo)])].sort((a, b) => b.length - a.length);   /* expressions avant les mots seuls */
  keys.forEach((k) => {
    const right = Object.prototype.hasOwnProperty.call(vo, k) ? vo[k] : PRON_COMMUNE[k];
    if (right === '' || right === undefined) return;
    const pluriel = /\s/.test(k) ? '' : '(?:s|x)?';
    /* 1er janv. 2027 (Stéphane : « chef-d'œuvre » réglé dans l'atelier de prononciation, mais le f restait dit) : l'atelier écrit
       « oe » (chef-d'oeuvre) quand le texte écrit « œ » ; les deux se reconnaissent, comme l'apostrophe droite et la courbe */
    const souple = reEsc(k).replace(/oe|œ/gi, '(?:oe|œ)').replace(/ae|æ/gi, '(?:ae|æ)').replace(/['’]/g, "['’]");
    out = out.replace(new RegExp(`${NB}${souple}${pluriel}${NA}`, 'giu'), right);
  });
  /* v102 : les sigles se lisent lettre par lettre (COD et non « code », COI et non « quoi ») */
  const SIGLES = { COD: 'cé-o-dé', COI: 'cé-o-i', COS: 'cé-o-èss', CC: 'cé-cé', CCL: 'cé-cé-èl', GN: 'gé-ène', GNS: 'gé-ène-èss', GV: 'gé-vé', CDN: 'cé-dé-ène' };
  out = out.replace(/(?<![\p{L}])(COD|COI|COS|CCL|CC|GNS|GN|GV|CDN)(?![\p{L}])/gu, (m) => SIGLES[m]);
  /* v92 : sujet inversé après un verbe en -t ou -d : on écrit la liaison pour la voix (répondit-elle → répondi-t-elle) */
  /* 7 déc. 2026 : le sujet inversé (« est-il », « reçoit-il », « rend-on », « dure-t-il ») : la voix lisait « es-t-il »
     comme « était-il », et « -t-il » comme « té-il ». On écrit ce qu'on entend : « è til », « reçoi til », « ren ton », « dure til ». */
  out = out.replace(/-t-(il|elle|on|ils|elles)(?![\p{L}])/giu, ' t$1');
  /* 16 déc. 2026 : « è » tout seul était lu « è accent grave » par certaines voix : on colle la liaison (« ètelle », « ètil »). */
  out = out.replace(/(?<![\p{L}])est-(il|elle|on|ils|elles)(?![\p{L}])/giu, 'èt$1');
  out = out.replace(/(\p{L}{2,}?)[td]-(il|elle|on|ils|elles)(?![\p{L}])/giu, '$1 t$2');
  return out;
}

/* v5 : voix plus dynamiques. Les sorciers parlent vite et avec entrain (débit 1,25 ; voix un peu plus aiguë
   pour les gentils, un peu plus grave pour les grincheux). La phrase de l'exercice, elle, reste lue à un débit
   normal (1,05), pour que l'enfant ait le temps de suivre les mots. */
const VOICE_STYLES = {
  good: { rate: 1.25, pitch: 1.2 },
  bad: { rate: 1.2, pitch: 0.9 },
  phrase: { rate: 1.05, pitch: 1 },
};
function speak(text, prefer, style = 'good', enchaine = false) {
  if (!volumeLevel || !('speechSynthesis' in window)) return;
  if (!enchaine) speechSynthesis.cancel();   /* enchaine = true : se dit après la phrase en cours, sans la couper */
  const v = pickFrenchVoice(prefer);
  const u = new SpeechSynthesisUtterance(fixPronunciation(text, v).replace(/…/g, ', '));
  u.lang = 'fr-FR';
  if (v) u.voice = v;
  const st = VOICE_STYLES[style] || VOICE_STYLES.good;
  u.volume = volumeLevel / 5;
  u.rate = st.rate;
  u.pitch = st.pitch;
  speechSynthesis.speak(u);
}
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};


/* ------------------------------------------------------------
   LA VOIX ET LES MATHÉMATIQUES
   La voix lit mal les signes et les abréviations : on les écrit en toutes lettres avant de la faire parler.
   « 7 × 8 = ? » → « 7 fois 8 égale combien ? » ; « 3 cm » → « 3 centimètres » ; « 3 h 15 » → « 3 heures 15 ».
   ------------------------------------------------------------ */
const UNITES_DITES = { mm: 'millimètres', cm: 'centimètres', dm: 'décimètres', m: 'mètres', dam: 'décamètres', hm: 'hectomètres', km: 'kilomètres', mg: 'milligrammes', cg: 'centigrammes', dg: 'décigrammes', g: 'grammes', dag: 'décagrammes', hg: 'hectogrammes', kg: 'kilogrammes', mL: 'millilitres', cL: 'centilitres', dL: 'décilitres', L: 'litres', daL: 'décalitres', hL: 'hectolitres', kL: 'kilolitres', min: 'minutes', s: 'secondes', h: 'heures' };
const UNITES_RE = '(?:dam|daL|dag|hm|hg|hL|kL|km|kg|mm|mg|mL|cm|cg|cL|dm|dg|dL|min|m|g|L|s)';
function voixMaths(t) {
  /* 3 déc. 2026 : une balise de mise en forme ne coupe pas un mot (« l'<strong>air</strong> » était lu « elle, air ») */
  let s = String(t || '').replace(/<sup>\s*([^<]*?)\s*<\/sup>/gi, (m, e) => ` puissance ${e.replace(/[−-]/g, 'moins ').replace(/\?/g, 'combien')} `)   /* 8 déc. 2026 : 10<sup>4</sup> se dit « 10 puissance 4 » (avant, il devenait « 104 ») */
    .replace(/<\/?(?:strong|em|b|i|u|span|mark|sup|sub|small)\b[^>]*>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/[  ]/g, ' ');
  /* 7 déc. 2026 : les signes écrits en code HTML (« &gt; », « &times; »…) n'étaient pas lus : on les remet en signes,
     puis on dit les signes en mots (> < ≤ ≥ ≠ ≈ × ÷ √ π, les puissances ² ³) */
  s = s.replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/&times;/g, '×').replace(/&divide;/g, '÷').replace(/&minus;/g, '−')
    .replace(/&le;/g, '≤').replace(/&ge;/g, '≥').replace(/&ne;/g, '≠').replace(/&asymp;/g, '≈').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&[a-z]+;/gi, ' ');
  s = s.replace(/≤/g, ' est plus petit ou égal à ').replace(/≥/g, ' est plus grand ou égal à ').replace(/≠/g, ' est différent de ').replace(/≈/g, ' environ ')
    .replace(/√\s*/g, ' racine carrée de ').replace(/π/g, ' pi ').replace(/(\d)\s*×\s*10\s*\^\s*(-?\d+)/g, '$1 fois 10 puissance $2')   /* 8 déc. 2026 : seulement avec ^ (« 22 × 100 » était lu « 22 fois 10 puissance 0 ») */
    .replace(/(\d|\))²/g, '$1 au carré').replace(/(\d|\))³/g, '$1 au cube').replace(/(\d) ?°(?!C)/g, '$1 degrés');
  s = s.replace(/(\d) (?=\d{3}\b)/g, '$1');
  /* 7 déc. 2026 (Stéphane) : « Convertis : 50 cm³ = … mL » se dit « Combien font 50 centimètres cubes en millilitres ? » */
  s = s.replace(/(?:Convertis|Complète)\s*:?\s*([\d,]+(?:\s\d{3})*)\s*([\p{L}³²]+(?:\/[\p{L}]+)?)\s*=\s*…\s*([\p{L}³²]+(?:\/[\p{L}]+)?)\.?/u, (m, n, u1, u2) => `Combien font ${n} ${u1} en ${u2} ?`);
  s = s.replace(/m\/s(?![\p{L}])/gu, 'mètres par seconde');
  s = s.replace(new RegExp(`(?<![\\p{L}])en (${UNITES_RE}|h)(?![\\p{L}\\p{N}²³])`, 'gu'), (m, u) => `en ${UNITES_DITES[u]}`);   /* 8 déc. 2026 : « en h » → « en heures » */                     /* 3 452 → 3452 : la voix lit le nombre entier */
  s = s.replace(/(\d+)\s*\/\s*(\d+)/g, (m, a, b) => fracMots(Number(a), Number(b)));
  const nb = (n, mot) => `${n} ${n === '1' ? mot.replace(/s$/, '') : mot}`;
  s = s.replace(/(\d+) h (\d+)/g, (m, h, mi) => `${nb(h, 'heures')} ${mi}`).replace(/(\d+) h(?![\p{L}\p{N}])/gu, (m, h) => nb(h, 'heures'));   /* 3 déc. 2026 : pas de lettre juste après (« 4 hélices » ne devient pas « 4 heures élices ») */
  s = s.replace(/(\d+(?:,\d+)?) ?€/g, (m, n) => nb(n, 'euros')).replace(/(\d+) c(?![\p{L}\p{N}])/gu, (m, n) => nb(n, 'centimes'));   /* 3 déc. 2026 : « 4 côtés » n'est plus lu « 4 centimes ôtés » */
  s = s.replace(/(\d+(?:,\d+)?) ?(cm|dm|m)²/g, (m, n, u) => `${nb(n, UNITES_DITES[u])} carrés`).replace(/(\d+(?:,\d+)?) ?(cm|dm|m)³/g, (m, n, u) => `${nb(n, UNITES_DITES[u])} cubes`);
  s = s.replace(/(?<![\p{L}])(cm|dm|m)²/gu, (m, u) => `${UNITES_DITES[u]} carrés`).replace(/(?<![\p{L}])(cm|dm|m)³/gu, (m, u) => `${UNITES_DITES[u]} cubes`).replace(/km\/h/g, 'kilomètres par heure').replace(/(\d+) %/g, '$1 pour cent');
  /* 8 déc. 2026 (Stéphane) : à l'oral, les unités se disent en entier : « de dm à m » → « de décimètres à mètres » ;
     de même dans une liste d'unités (km, hm, dam…) ou « kg… mg » */
  s = s.replace(new RegExp(`(?<![\\p{L}])(de|d'|à|vers|du|des|les|aux|par|en) (${UNITES_RE}|h)(?![\\p{L}\\p{N}²³])`, 'gu'), (m, d, u) => `${d} ${/^(des|les|aux|en)$/.test(d) ? UNITES_DITES[u] : UNITES_DITES[u].replace(/s$/, '')}`);   /* « de décimètre à mètre » : au singulier */
  s = s.replace(new RegExp(`(?<![\\p{L}])(${UNITES_RE})…\\s*(${UNITES_RE})(?![\\p{L}\\p{N}])`, 'gu'), (m, a, b) => `des ${UNITES_DITES[a]} aux ${UNITES_DITES[b]}`);
  for (let k = 0; k < 2; k += 1) s = s.replace(new RegExp(`([(,]\\s*)(${UNITES_RE})(?=\\s*[,)])`, 'gu'), (m, a, u) => `${a}${UNITES_DITES[u]}`);
  /* une abréviation n'est remplacée que si elle est isolée : pas de lettre juste après (le « m » de « mètres » reste tel quel) */
  const fin = "(?![\\p{L}\\p{N}'’])";   /* 2 janv. 2027 (O1429) : pas d'unité devant une apostrophe (« 12 l'ont vu ») */
  s = s.replace(new RegExp(`(\\d+(?:,\\d+)?) ?(${UNITES_RE})${fin}`, 'gu'), (m, n, u) => nb(n, UNITES_DITES[u]));
  s = s.replace(new RegExp(`…\\s*(${UNITES_RE})${fin}`, 'gu'), (m, u) => `combien de ${UNITES_DITES[u]}`);
  s = s.replace(new RegExp(`combien de (${UNITES_RE})${fin}`, 'gu'), (m, u) => `combien de ${UNITES_DITES[u]}`);
  s = s.replace(/(\p{L})\s*…(?=\s*$|\s*[.?!;:])/gu, '$1.');   /* 8 déc. 2026 : « ont la forme… » (phrase à compléter) : pas de « combien », juste une pause */
  s = s.replace(/…\s*(?=[a-zàâéèêîôûç])(?!de\b)/gi, 'combien de ');
  s = s.replace(/×/g, ' fois ').replace(/÷/g, ' divisé par ').replace(/\+/g, ' plus ').replace(/−/g, ' moins ').replace(/ - /g, ' moins ');
  s = s.replace(/= ?\?/g, ' égale combien ?').replace(/=/g, ' égale ').replace(/</g, ' est plus petit que ').replace(/>/g, ' est plus grand que ');
  s = s.replace(/…/g, ' combien ').replace(/\?/g, ' ?').replace(/\s+/g, ' ').trim();
  return s;
}

/* ------------------------------------------------------------
   LES NOMBRES EN LETTRES (orthographe traditionnelle, celle des manuels de CE)
   ------------------------------------------------------------ */
const U_MOTS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const D_MOTS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
function moins100(n) {
  if (n < 17) return U_MOTS[n];
  if (n < 20) return `dix-${U_MOTS[n - 10]}`;
  const d = Math.floor(n / 10), u = n % 10;
  if (d === 7) return u === 1 ? 'soixante et onze' : `soixante-${moins100(10 + u)}`;
  if (d === 8) return u === 0 ? 'quatre-vingts' : `quatre-vingt-${U_MOTS[u]}`;
  if (d === 9) return `quatre-vingt-${moins100(10 + u)}`;
  return D_MOTS[d] + (u === 0 ? '' : u === 1 ? ' et un' : `-${U_MOTS[u]}`);
}
function moins1000(n, devantMille) {
  const c = Math.floor(n / 100), r = n % 100;
  let s = '';
  if (c) s = (c > 1 ? `${U_MOTS[c]} ` : '') + 'cent' + (c > 1 && r === 0 && !devantMille ? 's' : '');
  if (r) {
    let m = moins100(r);
    if (devantMille && m === 'quatre-vingts') m = 'quatre-vingt';
    s += (s ? ' ' : '') + m;
  }
  return s;
}
function enLettres(n) {
  if (n === 0) return 'zéro';
  const mi = Math.floor(n / 1000), r = n % 1000;
  return [mi ? (mi === 1 ? 'mille' : `${moins1000(mi, true)} mille`) : '', r ? moins1000(r, false) : ''].filter(Boolean).join(' ');
}
/* les fractions en mots : « un quart », « trois cinquièmes » */
const FRAC_NOMS = { 2: 'demi', 3: 'tiers', 4: 'quart', 5: 'cinquième', 6: 'sixième', 7: 'septième', 8: 'huitième', 9: 'neuvième', 10: 'dixième', 12: 'douzième' };
function fracMots(n, d) {
  const nom = FRAC_NOMS[d] || `${enLettres(d)}ième`;
  return `${n === 1 ? 'un' : enLettres(n)} ${nom}${n > 1 && !/s$/.test(nom) ? 's' : ''}`;
}
const fracHtml = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;

/* ------------------------------------------------------------
   ÉCRIRE ET LIRE LES NOMBRES
   À l'écran : espace fine entre les classes (3 452), virgule pour les décimaux (4,50).
   L'élève peut écrire « 3452 », « 3 452 », « 4.5 » ou « 4,50 » : on compare la valeur.
   ------------------------------------------------------------ */
const NNBSP = ' ';
function fmtN(x, dec) {
  let s = dec != null ? Number(x).toFixed(dec) : String(Math.round(x * 1000) / 1000);
  let [ent, frac] = s.split('.');
  const neg = ent.startsWith('-'); if (neg) ent = ent.slice(1);
  if (ent.length > 3) ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP);
  return (neg ? '−' : '') + ent + (frac ? `,${frac}` : '');
}
const fmtEuros = (c) => (c % 100 ? `${fmtN(c / 100, 2)} €` : `${fmtN(c / 100)} €`);
const fmtHeure = (min) => { const h = Math.floor(min / 60) % 24, m = min % 60; return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`; };
const fmtDuree = (min) => { const h = Math.floor(min / 60), m = min % 60; return h && m ? `${h} h ${m} min` : h ? `${h} h` : `${m} min`; };
function lisNombre(s) {
  /* v6 : le signe moins peut être tapé « - » ou « − » (touche du clavier de l'écran) */
  const t = String(s || '').replace(/[\s\u202f\u00a0]/g, '').replace(/[−–]/g, '-').replace(',', '.').replace(/(€|°|[a-zA-Zé²³]+)$/, '');
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}
/* une heure ou une durée écrite par l'élève : « 15 h 45 », « 15h45 », « 15:45 », « 1 h 15 min », « 90 min » */
function lisMinutes(s) {
  const t = String(s || '').toLowerCase().replace(/[\s  ]/g, '');
  let m = t.match(/^(\d{1,2})(?:h|:)(\d{1,2})?(?:min)?$/); if (m) return Number(m[1]) * 60 + Number(m[2] || 0);
  m = t.match(/^(\d+)min$/); if (m) return Number(m[1]);
  return NaN;
}
const normTexte = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s  ]/g, '');

/* ------------------------------------------------------------
   LE PORTAIL DES NIVEAUX (comme dans MNEMOGRAM)
   Quatre onglets au-dessus des trois parties. Les trois parties suivent les trois domaines du programme officiel.
   « avenir » : un exercice prévu dans la progression, pas encore construit (bouton grisé « bientôt »).
   gen : le nom du fabricant de questions (voir GEN plus bas) ; n : le nombre de questions d'une partie.
   ------------------------------------------------------------ */
const CLASSES = [
  { id: 'ce', nom: 'CE1 – CE2', cycle: 'cycle 2' },
  { id: 'cm', nom: 'CM1 – CM2', cycle: 'cycle 3' },
  { id: '65', nom: '6e – 5e', cycle: 'fin du cycle 3, début du cycle 4' },
  { id: '43', nom: '4e – 3e', cycle: 'cycle 4' },
];
const PARTIES = ['nombres', 'grandeurs', 'geometrie'];
const PARTIES_NOM = { nombres: 'Nombres et calculs', grandeurs: 'Grandeurs et mesures', geometrie: 'Espace et géométrie' };
const regle = '<strong>Si tu te trompes, tu as droit à un deuxième essai.</strong> Chaque bonne réponse du premier coup vaut 1 point.';
const PARCOURS = {
  nombres: [
    { jeu: 'ce-num', gen: 'num', titre: 'Lire et écrire les nombres', classes: ['ce'],
      consigne: `Écris des nombres en chiffres, trouve le chiffre des unités, des dizaines, des centaines ou des milliers, et recompose des nombres. On commence avec les nombres jusqu'à 1 000, puis on va jusqu'à 10 000. ${regle}` },
    { jeu: 'ce-comp', gen: 'comp', titre: 'Comparer les nombres', classes: ['ce'],
      consigne: `Compare deux nombres avec les signes <strong>&lt;</strong> (plus petit que), <strong>&gt;</strong> (plus grand que) ou <strong>=</strong> (égal à), et trouve le plus grand nombre d'une liste. Astuce : on compare d'abord le nombre de chiffres, puis les chiffres un par un, en partant de la gauche. ${regle}` },
    { jeu: 'ce-addsous', gen: 'addsous', titre: 'Additions et soustractions', classes: ['ce'],
      consigne: `Calcule des additions et des soustractions, d'abord de tête, puis en posant l'opération (sur ton ardoise ou sur une feuille). Après chaque réponse, tu verras comment faire le calcul. ${regle}` },
    { jeu: 'ce-tables', gen: 'tables', titre: 'Les tables de multiplication', classes: ['ce'],
      consigne: `Des questions sur les tables de multiplication, à savoir <strong>par cœur</strong> : d'abord les tables de 2, 3, 4 et 5 (CE1), puis celles de 6, 7, 8 et 9 (CE2). Après chaque réponse, une astuce t'aide à t'en souvenir. ${regle}` },
    { jeu: 'ce-mult', gen: 'mult', titre: 'Multiplier et partager', classes: ['ce'],
      consigne: `Multiplie par 10 et par 100, cherche le double et la moitié, calcule des multiplications posées, et partage en parts égales. ${regle}` },
    { jeu: 'ce-frac', gen: 'frac', titre: 'Les fractions', classes: ['ce'],
      consigne: `Une figure est partagée en <strong>parts égales</strong>, et certaines parts sont coloriées. Choisis la fraction qui correspond : le nombre du bas dit en combien de parts on a partagé, le nombre du haut dit combien de parts on a prises. ${regle}` },
    { jeu: 'ce-pb', gen: 'pb', titre: 'Résoudre des problèmes', classes: ['ce'],
      consigne: `Lis bien chaque petit problème. Demande-toi : est-ce qu'on ajoute, est-ce qu'on enlève, est-ce qu'on cherche ce qui manque, est-ce qu'il y a plusieurs fois la même quantité, ou est-ce qu'on partage ? Puis calcule et écris la réponse. ${regle}` },
    { jeu: 'ce-bilan-nb', mix: ['num', 'comp', 'addsous', 'tables', 'mult', 'frac', 'pb'], n: 14, titre: 'Tout sur les nombres et les calculs', classes: ['ce'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris sur les nombres et les calculs, mélangé. Quatorze questions, de plus en plus difficiles. ${regle}` },
    { jeu: 'ce-quiz-nb', quiz: 'ce-nombres', n: 12, titre: 'Quiz de cours : nombres et calculs', classes: ['ce'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les égalités à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
    { jeu: 'cm-grands', gen: 'cmgrands', titre: 'Les grands nombres', classes: ['cm'],
      consigne: `Lis et écris des nombres jusqu'aux milliards. On les écrit par <strong>classes de trois chiffres</strong> : les unités, les mille, les millions, les milliards. Attention à ne pas confondre le <strong>chiffre</strong> des milliers et le <strong>nombre</strong> de milliers ! ${regle}` },
    { jeu: 'cm-dec', gen: 'cmdec', titre: 'Les nombres décimaux', classes: ['cm'],
      consigne: `Après la virgule viennent les <strong>dixièmes</strong>, les <strong>centièmes</strong>, puis les <strong>millièmes</strong>. Trouve un chiffre, écris une fraction décimale sous forme de nombre décimal, encadre et compare. ${regle}` },
    { jeu: 'cm-frac', gen: 'cmfrac', titre: 'Les fractions', classes: ['cm'],
      consigne: `Compare une fraction à 1, complète des égalités de fractions, calcule la fraction d'une quantité, et passe d'une fraction à un nombre décimal. ${regle}` },
    { jeu: 'cm-calc', gen: 'cmcalc', titre: 'Calculer avec les décimaux', classes: ['cm'],
      consigne: `Additionne et soustrais des décimaux (en alignant les virgules), multiplie et divise par 10, 100, 1 000, multiplie un décimal par un entier, puis deux décimaux entre eux. ${regle}` },
    { jeu: 'cm-div', gen: 'cmdiv', titre: 'La division euclidienne', classes: ['cm'],
      consigne: `Trouve le <strong>quotient</strong> et le <strong>reste</strong> d'une division, puis résous des problèmes de partage et de groupement. Rappel : dividende = diviseur × quotient + reste, et le reste est plus petit que le diviseur. ${regle}` },
    { jeu: 'cm-pb', gen: 'cmpb', titre: 'Résoudre des problèmes', classes: ['cm'],
      consigne: `Des problèmes en une ou plusieurs étapes, avec des nombres entiers et décimaux. Lis bien, cherche les étapes, puis calcule. ${regle}` },
    { jeu: 'cm-bilan-nb', mix: ['cmgrands', 'cmdec', 'cmfrac', 'cmcalc', 'cmdiv', 'cmpb'], n: 14, titre: 'Tout sur les nombres et les calculs', classes: ['cm'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris au CM sur les nombres et les calculs, mélangé. Quatorze questions. ${regle}` },
    { jeu: 'cm-quiz-nb', quiz: 'cm-nombres', n: 12, titre: 'Quiz de cours : nombres et calculs', classes: ['cm'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les égalités à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
    { jeu: '65-prio', gen: 'prio', titre: 'La priorité des opérations', classes: ['65'],
      consigne: `D'abord les <strong>parenthèses</strong>, puis les <strong>multiplications et les divisions</strong>, enfin les <strong>additions et les soustractions</strong>. Calcule sans te laisser piéger par l'ordre d'écriture ! ${regle}` },
    { jeu: '65-divis', gen: 'divis', titre: 'Les critères de divisibilité', classes: ['65'],
      consigne: `Divisible par 2, 5, 10 : regarde le chiffre des unités. Par 3 ou 9 : additionne les chiffres. Par 4 : regarde les deux derniers chiffres. ${regle}` },
    { jeu: '65-frac', gen: 'frac65', titre: 'Les fractions', classes: ['65'],
      consigne: `La fraction comme quotient (3/4 = 3 ÷ 4), les fractions égales, la simplification, puis (en 5e) la comparaison et l'addition de fractions. ${regle}` },
    { jeu: '65-rel', gen: 'rel', titre: 'Les nombres relatifs (5e)', classes: ['65'],
      consigne: `Compare, additionne et soustrais des nombres positifs et négatifs. Pour écrire un nombre négatif, utilise la touche <strong>−</strong> du clavier. ${regle}` },
    { jeu: '65-litt', gen: 'litt', titre: 'Le calcul littéral (5e)', classes: ['65'],
      consigne: `Une lettre remplace un nombre : calcule une expression pour une valeur donnée, teste une égalité, réduis une expression. Rappel : 3x veut dire 3 × x. ${regle}` },
    { jeu: '65-bilan-nb', mix: ['prio', 'divis', 'frac65', 'rel', 'litt'], n: 12, titre: 'Tout sur les nombres et les calculs', classes: ['65'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris en 6e et en 5e sur les nombres et les calculs, mélangé. ${regle}` },
    { jeu: '65-quiz-nb', quiz: '65-nombres', n: 12, titre: 'Quiz de cours : nombres et calculs', classes: ['65'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les formules à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
    { jeu: '43-mul', gen: 'mul43', titre: 'Multiplier et diviser les relatifs et les fractions', classes: ['43'],
      consigne: `La règle des signes pour × et ÷, puis multiplier deux fractions et diviser par une fraction (multiplier par son inverse). Pour un nombre négatif, utilise la touche <strong>−</strong>. ${regle}` },
    { jeu: '43-puis', gen: 'puis', titre: 'Les puissances et la notation scientifique', classes: ['43'],
      consigne: `Calcule des puissances, écris les puissances de 10 sous forme décimale, applique les règles de calcul sur les exposants, puis écris des nombres en notation scientifique. ${regle}` },
    { jeu: '43-dev', gen: 'dev', titre: 'Développer, factoriser, les identités remarquables', classes: ['43'],
      consigne: `Choisis la bonne expression : distributivité simple, double distributivité, identités remarquables (3e) et factorisation. ${regle}` },
    { jeu: '43-equ', gen: 'equ', titre: 'Les équations et les inéquations', classes: ['43'],
      consigne: `Résous des équations du premier degré, puis (en 3e) des équations produit nul et des inéquations. Vérifie ta réponse en remplaçant x ! ${regle}` },
    { jeu: '43-arith', gen: 'arith', titre: 'Les nombres premiers', classes: ['43'],
      consigne: `Reconnais les nombres premiers, décompose un nombre en facteurs premiers, rends une fraction irréductible et résous des problèmes de partage. ${regle}` },
    { jeu: '43-fonc', gen: 'fonc', titre: 'Les fonctions linéaires et affines', classes: ['43'],
      consigne: `Calcule une image, un antécédent, reconnais une fonction linéaire ou affine et trouve un coefficient directeur. ${regle}` },
    { jeu: '43-bilan-nb', mix: ['mul43', 'puis', 'dev', 'equ', 'arith', 'fonc'], n: 12, titre: 'Tout sur les nombres et les calculs', classes: ['43'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris en 4e et en 3e sur les nombres et les calculs, mélangé. ${regle}` },
    { jeu: '43-quiz-nb', quiz: '43-nombres', n: 12, titre: 'Quiz de cours : nombres et calculs', classes: ['43'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les formules à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
    /* 3 déc. 2026 : dire les tables à voix haute, au micro (voir x-tables-orales.js) ; d'abord un exercice, puis, à la
       demande de Stéphane, un bilan (« c'est plus qu'un exercice ») : Bilan 2 au CE et au CM */
    { jeu: 'ce-tables-dire', oral: true, bilan: true, titre: 'Savoir ses tables par cœur 🎤 : les dire à voix haute', classes: ['ce', 'cm'] },
  ],
  grandeurs: [
    { jeu: 'ce-heure', gen: 'heure', titre: 'Lire l\'heure', classes: ['ce'],
      consigne: `Regarde l'horloge et choisis l'heure qu'elle indique. La <strong>petite aiguille</strong> montre les heures, la <strong>grande aiguille</strong> montre les minutes. On commence par les heures et les demi-heures, puis les quarts d'heure, puis les minutes. ${regle}` },
    { jeu: 'ce-temps-ancien', gen: 'tempsAncien', prolongement: true, avantSavant: true, quizCulture: 'prol-temps', icone: '⏳', vignette: 'Cadran solaire (Herrlisheim-près-Colmar).jpg', titre: 'Lire l\'heure avant les horloges : cadran solaire, clepsydre, bougie, sablier', classes: ['ce'],
      consigne: `Avant les horloges et les montres, comment savait-on l'heure ? Il y a plus de 3 000 ans, les Égyptiens regardaient l'<strong>ombre d'un bâton</strong> : c'est le <strong>cadran solaire</strong>. La nuit, on utilisait la <strong>clepsydre</strong>, une horloge à eau : l'eau s'écoule par un petit trou, toujours à la même vitesse. Au Moyen Âge, on brûlait aussi des <strong>bougies graduées</strong>, et on retournait des <strong>sabliers</strong>. Puis, en 1656, Christiaan Huygens a inventé l'horloge à pendule. ${regle}` },
    { jeu: 'ce-durees', gen: 'durees', titre: 'Les durées et le calendrier', classes: ['ce'],
      consigne: `Combien de minutes dans une heure ? À quelle heure finit le film ? Quel jour serons-nous dans trois jours ? Pour écrire une heure, tape par exemple <strong>15 h 45</strong> (la touche « h » est sur le clavier). ${regle}` },
    { jeu: 'ce-long', gen: 'long', titre: 'Les longueurs', classes: ['ce'],
      consigne: `Choisis la bonne unité (millimètre, centimètre, mètre, kilomètre), convertis des longueurs et compare-les. Retiens bien : <strong>1 m = 100 cm</strong>, <strong>1 km = 1 000 m</strong>, <strong>1 cm = 10 mm</strong>. ${regle}` },
    { jeu: 'ce-masse', gen: 'masse', titre: 'Les masses et les contenances', classes: ['ce'],
      consigne: `Choisis la bonne unité pour peser (gramme, kilogramme) ou pour dire ce que contient un récipient (litre, centilitre), et convertis. Retiens bien : <strong>1 kg = 1 000 g</strong> et <strong>1 L = 100 cL</strong>. ${regle}` },
    { jeu: 'ce-monnaie', gen: 'monnaie', titre: 'La monnaie', classes: ['ce'],
      consigne: `Compte les billets et les pièces, puis calcule combien on te rend. Commence toujours par les billets, puis les grosses pièces. Retiens bien : <strong>1 € = 100 centimes</strong>. Pour écrire 4 euros 50, tape <strong>4,50</strong>. ${regle}` },
    { jeu: 'ce-perim', gen: 'perim', titre: 'Le périmètre', classes: ['ce'],
      consigne: `Le <strong>périmètre</strong> d'une figure, c'est la longueur de son tour. Pour le calculer, on additionne les longueurs de tous ses côtés. ${regle}` },
    { jeu: 'ce-bilan-gr', mix: ['heure', 'durees', 'long', 'masse', 'monnaie', 'perim'], n: 12, titre: 'Tout sur les grandeurs et les mesures', classes: ['ce'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris sur les grandeurs et les mesures, mélangé. Douze questions, de plus en plus difficiles. ${regle}` },
    { jeu: 'ce-quiz-gr', quiz: 'ce-grandeurs', n: 12, titre: 'Quiz de cours : grandeurs et mesures', classes: ['ce'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les égalités à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
    { jeu: 'cm-aire', gen: 'cmaire', titre: 'Aire et périmètre', classes: ['cm'],
      consigne: `L'<strong>aire</strong>, c'est la place occupée par une figure ; le <strong>périmètre</strong>, c'est la longueur de son tour. Compte des carreaux, calcule l'aire du carré et du rectangle, et ne confonds plus les deux ! ${regle}` },
    { jeu: 'cm-angle', gen: 'cmangle', titre: 'Les angles', classes: ['cm'],
      consigne: `Un angle est <strong>aigu</strong> (plus petit qu'un angle droit), <strong>droit</strong> (90°), <strong>obtus</strong> (entre 90° et 180°) ou <strong>plat</strong> (180°). Reconnais-les, puis estime leur mesure en degrés. ${regle}` },
    { jeu: 'cm-prop', gen: 'cmprop', titre: 'La proportionnalité', classes: ['cm'],
      consigne: `Reconnais une situation de <strong>proportionnalité</strong>, calcule en passant par l'unité, et complète des tableaux. ${regle}` },
    { jeu: 'cm-pct', gen: 'cmpct', titre: 'Pourcentages, échelles et vitesses', classes: ['cm'],
      consigne: `50 % c'est la moitié, 25 % le quart, 10 % le dixième. Sur un plan, 1 cm représente une longueur réelle. À 60 km/h, on parcourt 60 km en 1 heure. ${regle}` },
    { jeu: 'cm-conv', gen: 'cmconv', titre: 'Les conversions', classes: ['cm'],
      consigne: `Convertis des longueurs (km, hm, dam, m, dm, cm, mm), des masses (kg… mg), des contenances (kL… mL) et des durées. Dans le tableau de conversion, chaque colonne, c'est 10 fois plus ou 10 fois moins. ${regle}` },
    { jeu: 'cm-vol', gen: 'cmvol', titre: 'Le volume du pavé droit', classes: ['cm'],
      consigne: `Compte les petits cubes d'un pavé droit, étage par étage, puis utilise la formule : volume = longueur × largeur × hauteur. Le volume s'exprime en <strong>cm³</strong>. ${regle}` },
    { jeu: 'cm-bilan-gr', mix: ['cmaire', 'cmangle', 'cmprop', 'cmpct', 'cmconv', 'cmvol'], n: 12, titre: 'Tout sur les grandeurs et les mesures', classes: ['cm'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris au CM sur les grandeurs et les mesures, mélangé. Douze questions. ${regle}` },
    { jeu: 'cm-quiz-gr', quiz: 'cm-grandeurs', n: 12, titre: 'Quiz de cours : grandeurs et mesures', classes: ['cm'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les égalités à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
    { jeu: '65-cercle', gen: 'cercle65', titre: 'Longueur du cercle et aire du disque', classes: ['65'],
      consigne: `Longueur du cercle = 2 × π × R ; aire du disque = π × R × R. Prends π ≈ 3,14 ; tu peux utiliser la calculatrice, et arrondir au dixième. ${regle}` },
    { jeu: '65-aires', gen: 'aires65', titre: 'L\'aire du triangle et du parallélogramme', classes: ['65'],
      consigne: `Triangle : base × hauteur ÷ 2. Parallélogramme (5e) : base × hauteur. La hauteur est toujours perpendiculaire à la base. ${regle}` },
    { jeu: '65-vol', gen: 'vol65', titre: 'Les volumes', classes: ['65'],
      consigne: `Cube, pavé droit, puis (en 5e) prisme droit et cylindre : volume = aire de la base × hauteur. Et retiens : 1 L = 1 dm³, 1 mL = 1 cm³. ${regle}` },
    { jeu: '65-prop', gen: 'prop65', titre: 'Proportionnalité et pourcentages', classes: ['65'],
      consigne: `Coefficient de proportionnalité, pourcentages, réductions, quatrième proportionnelle et ratios. ${regle}` },
    { jeu: '65-stat', gen: 'stat', titre: 'Les statistiques', classes: ['65'],
      consigne: `Lis un tableau de données : effectif total, fréquence en pourcentage, moyenne. ${regle}` },
    { jeu: '65-proba', gen: 'proba', titre: 'Les probabilités (5e)', classes: ['65'],
      consigne: `Une probabilité est entre 0 (impossible) et 1 (certain). Quand toutes les issues ont la même chance : probabilité = cas favorables ÷ cas possibles. ${regle}` },
    { jeu: '65-bilan-gr', mix: ['cercle65', 'aires65', 'vol65', 'prop65', 'stat', 'proba'], n: 12, titre: 'Tout sur les grandeurs et les mesures', classes: ['65'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris en 6e et en 5e sur les grandeurs et les mesures, mélangé. ${regle}` },
    { jeu: '65-quiz-gr', quiz: '65-grandeurs', n: 12, titre: 'Quiz de cours : grandeurs et mesures', classes: ['65'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les formules à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
    { jeu: '43-proba', gen: 'proba43', titre: 'Les probabilités', classes: ['43'],
      consigne: `Événement contraire, deux épreuves (pièces, dés, tirages avec ou sans remise) : pense à l\'arbre et multiplie le long des branches. ${regle}` },
    { jeu: '43-stat', gen: 'stat43', titre: 'Médiane, étendue et moyenne pondérée', classes: ['43'],
      consigne: `Range les valeurs pour trouver la médiane, calcule l\'étendue et la moyenne avec des coefficients. ${regle}` },
    { jeu: '43-comp', gen: 'comp43', titre: 'Les grandeurs composées : vitesse, débit, masse volumique', classes: ['43'],
      consigne: `Vitesse = distance ÷ durée (la durée en heures !), conversions entre km/h et m/s, débit et masse volumique. ${regle}` },
    { jeu: '43-vol', gen: 'vol43', titre: 'Volumes de la pyramide, du cône et de la boule', classes: ['43'],
      consigne: `Pyramide et cône : un tiers de la base × la hauteur. Boule : 4/3 × π × r³. Prends π ≈ 3,14 et arrondis au dixième quand on te le demande. ${regle}` },
    { jeu: '43-pct', gen: 'pct43', titre: 'Les évolutions en pourcentage', classes: ['43'],
      consigne: `Le coefficient multiplicateur : augmenter de 20 %, c\'est multiplier par 1,2 ; baisser de 20 %, par 0,8. ${regle}` },
    { jeu: '43-bilan-gr', mix: ['proba43', 'stat43', 'comp43', 'vol43', 'pct43'], n: 12, titre: 'Tout sur les grandeurs et les mesures', classes: ['43'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris en 4e et en 3e sur les grandeurs, les statistiques et les probabilités, mélangé. ${regle}` },
    { jeu: '43-quiz-gr', quiz: '43-grandeurs', n: 12, titre: 'Quiz de cours : grandeurs et mesures', classes: ['43'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les formules à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
  ],
  geometrie: [
    { jeu: 'ce-figures', gen: 'figures', titre: 'Reconnaître les figures planes', classes: ['ce'],
      consigne: `Regarde la figure dessinée sur l'ardoise et choisis son nom. Compte ses côtés, regarde s'ils ont la même longueur et si ses angles sont droits. Choisis toujours le <strong>nom le plus précis</strong> : un carré est aussi un rectangle, mais on l'appelle carré ! ${regle}` },
    { jeu: 'ce-solides', gen: 'solides', titre: 'Les solides', classes: ['ce'],
      consigne: `Reconnais le cube, le pavé droit, la boule, le cylindre, le cône et la pyramide, et compte leurs faces et leurs sommets. Les traits en pointillés sont les arêtes cachées, celles qu'on ne verrait pas. ${regle}` },
    { jeu: 'ce-archi', gen: 'archi', prolongement: true, quizCulture: 'prol-archi', vignette: 'Great Pyramid of Giza.jpg', titre: 'Le métier d\'architecte : les formes des bâtiments', classes: ['ce'],
      consigne: `L'<strong>architecte</strong> imagine les bâtiments et dessine leurs plans. Depuis toujours, les hommes ont donné des formes de solides à leurs lieux sacrés : des <strong>pyramides</strong> (en Égypte, chez les Mayas), des <strong>coupoles</strong> en forme de demi-boule, des temples en <strong>pavé droit</strong>. Nos maisons sont souvent des pavés droits ou des cubes, mais la <strong>boule</strong> peut aussi inspirer un architecte. Regarde la photo et trouve le solide dont l'architecte s'est inspiré. ${regle}` },
    { jeu: 'ce-angle', gen: 'angle', titre: 'L\'angle droit', classes: ['ce'],
      consigne: `Est-ce un <strong>angle droit</strong> ? Imagine que tu poses le coin de ton équerre sur le sommet de l'angle. Si l'angle est plus fermé que l'équerre, il est plus petit qu'un angle droit ; s'il est plus ouvert, il est plus grand. ${regle}` },
    { jeu: 'ce-sym', gen: 'sym', titre: 'La symétrie', classes: ['ce'],
      consigne: `Une figure est dessinée sur un quadrillage, avec une droite en pointillés. Imagine que tu plies la feuille le long de cette droite : si les deux moitiés se recouvrent exactement, case par case, la droite est un <strong>axe de symétrie</strong>. ${regle}` },
    { jeu: 'ce-cercle', gen: 'cercle', titre: 'Le cercle et les instruments', classes: ['ce'],
      consigne: `Reconnais le <strong>centre</strong>, un <strong>rayon</strong> et un <strong>diamètre</strong> du cercle, et choisis le bon instrument : la règle, l'équerre ou le compas. ${regle}` },
    { jeu: 'ce-repere', gen: 'repere', titre: 'Se repérer sur un quadrillage', classes: ['ce'],
      consigne: `Pour nommer une case, on donne d'abord la <strong>lettre de sa colonne</strong>, puis le <strong>numéro de sa ligne</strong> : B3, c'est la colonne B et la ligne 3. Ensuite, suis les déplacements du robot. ${regle}` },
    { jeu: 'ce-bataille', gen: 'bataille', prolongement: true, quizCulture: 'prol-bataille', icone: '🚢', genre: 'Un loisir', titre: 'La bataille navale : un jeu de repérage', classes: ['ce'],
      consigne: `La <strong>bataille navale</strong> se joue sur du papier quadrillé depuis plus de cent ans. Chaque joueur cache ses bateaux sur sa grille, en ligne ou en colonne, sans qu'ils se touchent. À tour de rôle, on annonce une case, avec une <strong>lettre</strong> et un <strong>nombre</strong>, comme <strong>B4</strong>. L'adversaire répond « <strong>à l'eau</strong> » s'il n'y a rien, « <strong>touché</strong> » si un bateau est sur la case, et « <strong>coulé</strong> » quand toutes les cases du bateau ont été touchées. Le premier qui coule toute la flotte de l'autre a gagné ! ${regle}` },
    { jeu: 'ce-bilan-geo', mix: ['figures', 'solides', 'angle', 'sym', 'cercle', 'repere'], n: 12, titre: 'Tout sur l\'espace et la géométrie', classes: ['ce'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris sur l'espace et la géométrie, mélangé. Douze questions. ${regle}` },
    { jeu: 'ce-quiz-geo', quiz: 'ce-geometrie', n: 12, titre: 'Quiz de cours : espace et géométrie', classes: ['ce'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les égalités à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
    { jeu: 'cm-droites', gen: 'cmdroites', titre: 'Droites perpendiculaires et parallèles', classes: ['cm'],
      consigne: `Deux droites <strong>perpendiculaires</strong> se coupent en formant un angle droit ; deux droites <strong>parallèles</strong> ne se coupent jamais ; deux droites <strong>sécantes</strong> se coupent. ${regle}` },
    { jeu: 'cm-poly', gen: 'cmpoly', titre: 'Triangles et quadrilatères', classes: ['cm'],
      consigne: `Lis le <strong>codage</strong> : les petits traits montrent les côtés de même longueur, le petit carré montre un angle droit. Puis nomme la figure : triangle équilatéral, isocèle, rectangle, carré, rectangle, losange. ${regle}` },
    { jeu: 'cm-patron', gen: 'cmpatron', titre: 'Les patrons du cube', classes: ['cm'],
      consigne: `Un <strong>patron</strong> est une figure qu'on peut découper et plier pour fabriquer un solide. Imagine le pliage : ces six carrés forment-ils un cube ? ${regle}` },
    { jeu: 'cm-sym', gen: 'cmsym', titre: 'Les axes de symétrie', classes: ['cm'],
      consigne: `Combien d'<strong>axes de symétrie</strong> a cette figure ? Imagine tous les pliages possibles qui font se superposer les deux moitiés. ${regle}` },
    { jeu: 'cm-solides', gen: 'cmsolides', titre: 'Les solides : faces, arêtes, sommets', classes: ['cm'],
      consigne: `Compte les <strong>faces</strong> (surfaces planes), les <strong>arêtes</strong> (les segments où deux faces se rencontrent) et les <strong>sommets</strong> (les pointes) du cube, du pavé, de la pyramide et du prisme. ${regle}` },
    { jeu: 'cm-prog', gen: 'cmprog', titre: 'Programmer les déplacements d\'un lutin', classes: ['cm'],
      consigne: `Le lutin suit un <strong>programme</strong> : « avancer de 2 », « tourner à droite »… Attention : il tourne par rapport à <strong>sa</strong> direction. Mets-toi à sa place ! ${regle}` },
    { jeu: 'cm-bilan-geo', mix: ['cmdroites', 'cmpoly', 'cmpatron', 'cmsym', 'cmsolides', 'cmprog'], n: 12, titre: 'Tout sur l\'espace et la géométrie', classes: ['cm'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris au CM sur l'espace et la géométrie, mélangé. Douze questions. ${regle}` },
    { jeu: 'cm-quiz-geo', quiz: 'cm-geometrie', n: 12, titre: 'Quiz de cours : espace et géométrie', classes: ['cm'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les égalités à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
    { jeu: '65-nota', gen: 'nota', titre: 'Les notations', classes: ['65'],
      consigne: `[AB] le segment, (AB) la droite, [AB) la demi-droite, AB la longueur, ∈ « appartient à ». ${regle}` },
    { jeu: '65-medi', gen: 'medi', titre: 'La médiatrice', classes: ['65'],
      consigne: `La médiatrice d'un segment est la droite perpendiculaire à ce segment en son milieu ; chacun de ses points est à égale distance des deux extrémités. ${regle}` },
    { jeu: '65-sym', gen: 'symc', titre: 'Les symétries', classes: ['65'],
      consigne: `Symétrie axiale et symétrie centrale (5e) : elles conservent les longueurs, les angles et les aires. Dans la symétrie de centre O, O est le milieu entre un point et son symétrique. ${regle}` },
    { jeu: '65-angles', gen: 'angles65', titre: 'Les angles', classes: ['65'],
      consigne: `La somme des angles d'un triangle vaut 180°. Avec deux droites parallèles, les angles alternes-internes et correspondants sont égaux (5e). ${regle}` },
    { jeu: '65-para', gen: 'para', titre: 'Les parallélogrammes (5e)', classes: ['65'],
      consigne: `Côtés opposés parallèles et de même longueur, diagonales qui se coupent en leur milieu, angles opposés égaux. ${regle}` },
    { jeu: '65-bilan-geo', mix: ['nota', 'medi', 'symc', 'angles65', 'para'], n: 12, titre: 'Tout sur l\'espace et la géométrie', classes: ['65'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris en 6e et en 5e sur l'espace et la géométrie, mélangé. ${regle}` },
    { jeu: '65-quiz-geo', quiz: '65-geometrie', n: 12, titre: 'Quiz de cours : espace et géométrie', classes: ['65'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les formules à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
    { jeu: '43-pyth', gen: 'pyth', titre: 'Le théorème de Pythagore', classes: ['43'],
      consigne: `Calcule une longueur dans un triangle rectangle, puis (avec la réciproque) dis si un triangle est rectangle. Repère d\'abord l\'hypoténuse, en face de l\'angle droit. ${regle}` },
    { jeu: '43-transl', gen: 'transl', titre: 'Translations et rotations', classes: ['43'],
      consigne: `Reconnais les transformations et trouve l\'image d\'un point dans un repère par une translation ou un quart de tour. ${regle}` },
    { jeu: '43-thales', gen: 'thales', titre: 'Le théorème de Thalès', classes: ['43'],
      consigne: `Deux droites parallèles coupent deux droites sécantes : les longueurs sont proportionnelles. Calcule une longueur, puis dis si deux droites sont parallèles. ${regle}` },
    { jeu: '43-trigo', gen: 'trigo', titre: 'La trigonométrie dans le triangle rectangle', classes: ['43'],
      consigne: `SOH CAH TOA : choisis le bon rapport, puis calcule une longueur ou un angle. Ta calculatrice doit être en degrés. ${regle}` },
    { jeu: '43-homo', gen: 'homo', titre: 'Homothéties, agrandissements et réductions', classes: ['43'],
      consigne: `Longueurs × k, aires × k², volumes × k³. Trouve aussi le rapport d\'une homothétie (négatif si l\'image est de l\'autre côté du centre). ${regle}` },
    { jeu: '43-bilan-geo', mix: ['pyth', 'transl', 'thales', 'trigo', 'homo'], n: 12, titre: 'Tout sur l\'espace et la géométrie', classes: ['43'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris en 4e et en 3e sur l\'espace et la géométrie, mélangé. ${regle}` },
    { jeu: '43-quiz-geo', quiz: '43-geometrie', n: 12, titre: 'Quiz de cours : espace et géométrie', classes: ['43'], quizCours: true, consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les définitions, les propriétés et les formules à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` },
  ],
};


/* ------------------------------------------------------------
   LES FIGURES, DESSINÉES À LA CRAIE SUR L'ARDOISE
   Craie blanche pour les traits, craies de couleur pour ce qu'on regarde.
   ------------------------------------------------------------ */
const CRAIE = '#f4f1e6', JAUNE = '#ffe066', ROSE = '#ff9ec7', BLEU = '#8fd3ff', VERT = '#9be59b', ROUGE = '#ff7a6b';
const svgArdoise = (w, h, corps, label) => `<svg class="mm-svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || ''}">${corps}</svg>`;
const txt = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.ancre || 'middle'}" dominant-baseline="middle" font-family="Comic Sans MS, Chalkboard SE, cursive" font-size="${o.taille || 16}" font-weight="${o.gras ? 700 : 400}" fill="${o.c || CRAIE}">${t}</text>`;
const pts = (P) => P.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
function tourne(P, deg, cx, cy) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return P.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
}
/* une marque d'angle droit (petit carré) au sommet B, entre les côtés BA et BC */
function marqueDroit(A, B, C, t = 12, c = JAUNE) {
  const u = (P) => { const dx = P[0] - B[0], dy = P[1] - B[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
  const [ax, ay] = u(A), [cx, cy] = u(C);
  return `<path d="M${B[0] + ax * t} ${B[1] + ay * t} L${B[0] + (ax + cx) * t} ${B[1] + (ay + cy) * t} L${B[0] + cx * t} ${B[1] + cy * t}" fill="none" stroke="${c}" stroke-width="2"/>`;
}

/* --- l'horloge : la petite aiguille avance aussi avec les minutes --- */
function figHorloge(h, m) {
  const cx = 110, cy = 110, R = 92;
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(255,255,255,.06)" stroke="${CRAIE}" stroke-width="4"/>`;
  for (let i = 0; i < 60; i += 1) {
    const a = (i * 6 * Math.PI) / 180, l = i % 5 ? 5 : 11;
    s += `<line x1="${cx + Math.sin(a) * (R - 3)}" y1="${cy - Math.cos(a) * (R - 3)}" x2="${cx + Math.sin(a) * (R - 3 - l)}" y2="${cy - Math.cos(a) * (R - 3 - l)}" stroke="${CRAIE}" stroke-width="${i % 5 ? 1.2 : 2.5}"/>`;
  }
  for (let k = 1; k <= 12; k += 1) { const a = (k * 30 * Math.PI) / 180; s += txt(cx + Math.sin(a) * (R - 26), cy - Math.cos(a) * (R - 26) + 1, k, { taille: 18, gras: true }); }
  const ah = (((h % 12) + m / 60) * 30 * Math.PI) / 180, am = (m * 6 * Math.PI) / 180;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(ah) * 50}" y2="${cy - Math.cos(ah) * 50}" stroke="${ROSE}" stroke-width="8" stroke-linecap="round"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(am) * 76}" y2="${cy - Math.cos(am) * 76}" stroke="${BLEU}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="6" fill="${CRAIE}"/>`;
  return svgArdoise(220, 220, s, 'Une horloge à aiguilles');
}

/* --- une fraction : disque en secteurs, ou bande en parts --- */
function figFraction(n, d, forme) {
  let s = '';
  if (forme === 'disque') {
    const cx = 110, cy = 100, R = 80;
    for (let i = 0; i < d; i += 1) {
      const a0 = (i / d) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / d) * 2 * Math.PI - Math.PI / 2;
      const p0 = [cx + R * Math.cos(a0), cy + R * Math.sin(a0)], p1 = [cx + R * Math.cos(a1), cy + R * Math.sin(a1)];
      s += `<path d="M${cx} ${cy} L${p0[0]} ${p0[1]} A${R} ${R} 0 ${1 / d > 0.5 ? 1 : 0} 1 ${p1[0]} ${p1[1]} Z" fill="${i < n ? JAUNE : 'rgba(255,255,255,.05)'}" fill-opacity="${i < n ? 0.92 : 1}" stroke="${CRAIE}" stroke-width="3"/>`;
    }
    return svgArdoise(220, 200, s, 'Un disque partagé en parts égales');
  }
  const W = 300, x0 = 10, h = 70, y0 = 40, w = W / d;
  for (let i = 0; i < d; i += 1) s += `<rect x="${x0 + i * w}" y="${y0}" width="${w}" height="${h}" fill="${i < n ? JAUNE : 'rgba(255,255,255,.05)'}" fill-opacity="${i < n ? 0.92 : 1}" stroke="${CRAIE}" stroke-width="3"/>`;
  return svgArdoise(320, 150, s, 'Une bande partagée en parts égales');
}

/* --- les billets et les pièces --- */
function figMonnaie(valeurs) {
  let s = '', x = 14, y = 16, hLigne = 0;
  const W = 340;
  valeurs.forEach((v) => {
    if (v >= 500) {
      const w = 96, h = 52; if (x + w > W) { x = 14; y += hLigne + 12; hLigne = 0; }
      const c = { 500: '#9aa7b1', 1000: '#e8908a', 2000: '#7fa6d8', 5000: '#e3a35f' }[v];
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" stroke="${CRAIE}" stroke-width="2.5"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="3" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.2"/>${txt(x + w / 2, y + h / 2 + 1, `${v / 100} €`, { taille: 20, gras: true, c: '#1b2a22' })}`;
      x += w + 10; hLigne = Math.max(hLigne, h);
    } else {
      const r = { 1: 13, 2: 14, 5: 16, 10: 15, 20: 17, 50: 19, 100: 21, 200: 23 }[v];
      if (x + 2 * r > W) { x = 14; y += hLigne + 12; hLigne = 0; }
      const cuivre = v < 10, euro = v >= 100;
      const fond = cuivre ? '#c8774a' : euro ? '#d9c37a' : '#e2c24f';
      s += `<circle cx="${x + r}" cy="${y + r}" r="${r}" fill="${fond}" stroke="${CRAIE}" stroke-width="2"/>${euro ? `<circle cx="${x + r}" cy="${y + r}" r="${r - 6}" fill="${v === 100 ? '#c9cfd4' : '#d9c37a'}" stroke="${v === 100 ? '#d9c37a' : '#c9cfd4'}" stroke-width="3"/>` : ''}${txt(x + r, y + r + 1, euro ? `${v / 100} €` : `${v} c`, { taille: euro ? 13 : 11, gras: true, c: '#2b2118' })}`;
      x += 2 * r + 10; hLigne = Math.max(hLigne, 2 * r);
    }
  });
  return svgArdoise(W + 14, y + hLigne + 16, s, 'Des billets et des pièces');
}

/* --- un polygone avec la longueur de ses côtés --- */
function figPolygone(P, longueurs, o = {}) {
  const cx = P.reduce((t, p) => t + p[0], 0) / P.length, cy = P.reduce((t, p) => t + p[1], 0) / P.length;
  let s = `<polygon points="${pts(P)}" fill="rgba(255,255,255,.06)" stroke="${CRAIE}" stroke-width="3.5" stroke-linejoin="round"/>`;
  if (longueurs) P.forEach((A, i) => {
    const B = P[(i + 1) % P.length], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2;
    const dx = mx - cx, dy = my - cy, l = Math.hypot(dx, dy) || 1;
    if (longueurs[i] != null) s += txt(mx + (dx / l) * 22, my + (dy / l) * 16, longueurs[i], { taille: 16, gras: true, c: JAUNE });
  });
  (o.droits || []).forEach((k) => { s += marqueDroit(P[(k + P.length - 1) % P.length], P[k], P[(k + 1) % P.length], 12, o.couleurDroit || CRAIE); });
  return svgArdoise(o.w || 320, o.h || 240, s, o.label || 'Une figure');
}
/* un triangle dont les côtés mesurent a, b, c (en cm), dessiné à l'échelle */
function pointsTriangle(a, b, c, echelle) {
  /* A en (0,0), B en (c,0), C trouvé par la loi des cosinus */
  const x = (b * b + c * c - a * a) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x));
  return [[0, 0], [c * echelle, 0], [x * echelle, -y * echelle]];
}
function centre(P, W, H) {
  const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
  const dx = (W - (Math.max(...xs) + Math.min(...xs))) / 2, dy = (H - (Math.max(...ys) + Math.min(...ys))) / 2;
  return P.map(([x, y]) => [x + dx, y + dy]);
}

/* --- les solides, en perspective (les arêtes cachées en pointillés) --- */
function figSolide(type) {
  const cache = `stroke="${CRAIE}" stroke-width="2" stroke-dasharray="6 6" fill="none"`;
  const vu = `stroke="${CRAIE}" stroke-width="3.5" fill="rgba(255,255,255,.07)" stroke-linejoin="round"`;
  let s = '';
  if (type === 'cube' || type === 'pave') {
    const w = type === 'cube' ? 110 : 170, h = 110, p = type === 'cube' ? 110 : 70, dx = p * 0.45, dy = p * 0.4;
    const x0 = 160 - (w + dx) / 2, y0 = 70 + (110 - h) / 2 + dy / 2 - 20;
    const A = [x0, y0 + dy], B = [x0 + w, y0 + dy], C = [x0 + w, y0 + dy + h], D = [x0, y0 + dy + h];
    const E = [x0 + dx, y0], F = [x0 + w + dx, y0], G = [x0 + w + dx, y0 + h], Hh = [x0 + dx, y0 + h];
    s += `<path d="M${Hh} L${E} M${Hh} L${G} M${Hh} L${D}" ${cache}/>`;
    s += `<polygon points="${pts([A, B, C, D])}" ${vu}/><polygon points="${pts([A, E, F, B])}" ${vu}/><polygon points="${pts([B, F, G, C])}" ${vu}/>`;
  } else if (type === 'boule') {
    s += `<circle cx="160" cy="110" r="80" ${vu}/><path d="M80 110 A80 24 0 0 0 240 110" stroke="${CRAIE}" stroke-width="2.5" fill="none"/><path d="M80 110 A80 24 0 0 1 240 110" ${cache}/>`;
    s += `<ellipse cx="128" cy="78" rx="18" ry="10" fill="rgba(255,255,255,.25)" transform="rotate(-30 128 78)"/>`;
  } else if (type === 'cylindre') {
    s += `<path d="M95 50 L95 170 A65 20 0 0 0 225 170 L225 50" ${vu}/><ellipse cx="160" cy="50" rx="65" ry="20" ${vu}/><path d="M95 170 A65 20 0 0 1 225 170" ${cache}/>`;
  } else if (type === 'cone') {
    s += `<path d="M160 30 L92 170 A68 20 0 0 0 228 170 Z" ${vu}/><path d="M92 170 A68 20 0 0 1 228 170" ${cache}/>`;
  } else if (type === 'pyramide') {
    const S = [160, 28], A = [90, 175], B = [205, 185], C = [240, 150], D = [125, 140];
    s += `<path d="M${D} L${A} M${D} L${C} M${D} L${S}" ${cache}/>`;
    s += `<polygon points="${pts([S, A, B])}" ${vu}/><polygon points="${pts([S, B, C])}" ${vu}/>`;
  }
  return svgArdoise(320, 220, s, 'Un solide');
}

/* --- un angle : deux demi-droites de même origine ; avec l'équerre en pointillés pour la correction --- */
function figAngle(deg, rot, avecEquerre) {
  const O = [130, 165], L = 150;
  const bout = (a) => [O[0] + L * Math.cos((a * Math.PI) / 180), O[1] - L * Math.sin((a * Math.PI) / 180)];
  const A = bout(rot), B = bout(rot + deg);
  let s = `<path d="M${A[0]} ${A[1]} L${O[0]} ${O[1]} L${B[0]} ${B[1]}" fill="none" stroke="${CRAIE}" stroke-width="4" stroke-linecap="round"/>`;
  const r = 30, a0 = (rot * Math.PI) / 180, a1 = ((rot + deg) * Math.PI) / 180;
  s += `<path d="M${O[0] + r * Math.cos(a0)} ${O[1] - r * Math.sin(a0)} A${r} ${r} 0 0 0 ${O[0] + r * Math.cos(a1)} ${O[1] - r * Math.sin(a1)}" fill="none" stroke="${JAUNE}" stroke-width="3"/>`;
  s += `<circle cx="${O[0]}" cy="${O[1]}" r="4" fill="${CRAIE}"/>`;
  if (avecEquerre) {
    const E1 = [O[0] + 95 * Math.cos(a0), O[1] - 95 * Math.sin(a0)], E2 = [O[0] + 95 * Math.cos(a0 + Math.PI / 2), O[1] - 95 * Math.sin(a0 + Math.PI / 2)];
    s += `<polygon points="${pts([O, E1, E2])}" fill="rgba(143,211,255,.18)" stroke="${BLEU}" stroke-width="2.5" stroke-dasharray="7 5"/>${marqueDroit(E1, O, E2, 14, BLEU)}`;
  }
  return svgArdoise(300, 200, s, 'Un angle');
}

/* --- le quadrillage : cases coloriées et axe en pointillés --- */
function figQuadrillage(nc, nl, cases, o = {}) {
  const t = Math.min(34, Math.floor(300 / nc)), W = nc * t + 2 * 30, H = nl * t + 2 * 30, x0 = 30, y0 = 24;
  let s = '';
  for (let i = 0; i <= nc; i += 1) s += `<line x1="${x0 + i * t}" y1="${y0}" x2="${x0 + i * t}" y2="${y0 + nl * t}" stroke="rgba(244,241,230,.35)" stroke-width="1.2"/>`;
  for (let j = 0; j <= nl; j += 1) s += `<line x1="${x0}" y1="${y0 + j * t}" x2="${x0 + nc * t}" y2="${y0 + j * t}" stroke="rgba(244,241,230,.35)" stroke-width="1.2"/>`;
  cases.forEach(([c, l, coul]) => { s += `<rect x="${x0 + c * t + 2}" y="${y0 + l * t + 2}" width="${t - 4}" height="${t - 4}" rx="3" fill="${coul || JAUNE}" fill-opacity=".8"/>`; });
  (o.erreurs || []).forEach(([c, l]) => { s += `<rect x="${x0 + c * t + 1}" y="${y0 + l * t + 1}" width="${t - 2}" height="${t - 2}" rx="3" fill="none" stroke="${ROUGE}" stroke-width="3.5"/>`; });
  if (o.axeV != null) s += `<line x1="${x0 + o.axeV * t}" y1="${y0 - 14}" x2="${x0 + o.axeV * t}" y2="${y0 + nl * t + 14}" stroke="${ROSE}" stroke-width="3.5" stroke-dasharray="9 6"/>`;
  if (o.axeH != null) s += `<line x1="${x0 - 14}" y1="${y0 + o.axeH * t}" x2="${x0 + nc * t + 14}" y2="${y0 + o.axeH * t}" stroke="${ROSE}" stroke-width="3.5" stroke-dasharray="9 6"/>`;
  if (o.reperes) {
    for (let i = 0; i < nc; i += 1) s += txt(x0 + i * t + t / 2, y0 + nl * t + 15, 'ABCDEFGH'[i], { taille: 15, gras: true, c: JAUNE });
    for (let j = 0; j < nl; j += 1) s += txt(x0 - 14, y0 + j * t + t / 2, nl - j, { taille: 15, gras: true, c: JAUNE });
  }
  (o.icones || []).forEach(([c, l, ic]) => { s += txt(x0 + c * t + t / 2, y0 + l * t + t / 2 + 1, ic, { taille: t * 0.62 }); });
  (o.chemin || []).length > 1 && (s += `<polyline points="${o.chemin.map(([c, l]) => `${x0 + c * t + t / 2},${y0 + l * t + t / 2}`).join(' ')}" fill="none" stroke="${VERT}" stroke-width="3.5" stroke-dasharray="6 5" stroke-linecap="round"/>`);
  return svgArdoise(W, H + 6, s, 'Un quadrillage');
}

/* --- le cercle : centre, rayon, diamètre --- */
function figCercle(element, rot) {
  const cx = 150, cy = 110, R = 85, a = (rot * Math.PI) / 180;
  const P = [cx + R * Math.cos(a), cy - R * Math.sin(a)], Q = [cx - R * Math.cos(a), cy + R * Math.sin(a)];
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(255,255,255,.05)" stroke="${CRAIE}" stroke-width="3.5"/>`;
  if (element === 'rayon') s += `<line x1="${cx}" y1="${cy}" x2="${P[0]}" y2="${P[1]}" stroke="${JAUNE}" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="3" fill="${CRAIE}"/>`;
  if (element === 'diametre') s += `<line x1="${Q[0]}" y1="${Q[1]}" x2="${P[0]}" y2="${P[1]}" stroke="${JAUNE}" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="3" fill="${CRAIE}"/>`;
  if (element === 'centre') s += `<circle cx="${cx}" cy="${cy}" r="8" fill="${JAUNE}"/>`;   /* 7 déc. 2026 : sans le petit trait jaune, qu'on prenait pour un rayon */
  return svgArdoise(300, 220, s, 'Un cercle');
}

/* 2 janv. 2027 (Stéphane, M584 : « il faut un schéma ») : la médiatrice d'un segment [AB] — la droite perpendiculaire
   qui passe par le milieu I ; un point M de la médiatrice est à égale distance de A et de B (MA = MB). */
function figMediatrice() {
  const A = [60, 165], B = [260, 165], I = [160, 165], M = [160, 55];
  const t = (x, y, txt, c = CRAIE, taille = 17, ancre = 'middle') => `<text x="${x}" y="${y}" text-anchor="${ancre}" dominant-baseline="middle" font-family="Comic Sans MS, Chalkboard SE, cursive" font-size="${taille}" font-weight="700" fill="${c}">${txt}</text>`;
  const trait = (x, y) => `<line x1="${x - 4}" y1="${y + 7}" x2="${x + 4}" y2="${y - 7}" stroke="${CRAIE}" stroke-width="2.5"/>`;
  let s = `<line x1="${I[0]}" y1="18" x2="${I[0]}" y2="205" stroke="${JAUNE}" stroke-width="4" stroke-linecap="round"/>`;
  s += `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${CRAIE}" stroke-width="3.5" stroke-linecap="round"/>`;
  s += `<path d="M${I[0]} ${I[1] - 14} h14 v14" fill="none" stroke="${JAUNE}" stroke-width="2.5"/>`;   /* l'angle droit */
  s += trait((A[0] + I[0]) / 2, A[1]) + trait((I[0] + B[0]) / 2, B[1]);   /* deux moitiés égales */
  s += `<line x1="${M[0]}" y1="${M[1]}" x2="${A[0]}" y2="${A[1]}" stroke="${BLEU}" stroke-width="2.5" stroke-dasharray="7 6"/><line x1="${M[0]}" y1="${M[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${BLEU}" stroke-width="2.5" stroke-dasharray="7 6"/>`;
  s += `<text x="${(M[0] + A[0]) / 2 - 8}" y="${(M[1] + A[1]) / 2}" text-anchor="middle" font-size="16" fill="${BLEU}">//</text><text x="${(M[0] + B[0]) / 2 + 8}" y="${(M[1] + B[1]) / 2}" text-anchor="middle" font-size="16" fill="${BLEU}">//</text>`;
  [A, B, I, M].forEach((p) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${CRAIE}"/>`; });
  s += t(A[0] - 14, A[1], 'A') + t(B[0] + 14, B[1], 'B') + t(I[0] - 14, I[1] + 18, 'I') + t(M[0] - 16, M[1] - 4, 'M');
  s += t(I[0] + 10, 24, 'médiatrice', JAUNE, 15, 'start');
  return svgArdoise(320, 220, s, 'La médiatrice du segment [AB] : elle est perpendiculaire à [AB] et passe par son milieu I ; MA = MB');
}

/* --- les instruments de géométrie (pour les choix) --- */
const INSTRUMENTS = {
  'la règle': `<svg class="mm-ico" viewBox="0 0 120 40"><rect x="4" y="10" width="112" height="22" rx="3" fill="#f2c94c" stroke="#8a6d1f" stroke-width="2"/>${[...Array(11)].map((_, i) => `<line x1="${10 + i * 10}" y1="10" x2="${10 + i * 10}" y2="${i % 5 ? 17 : 21}" stroke="#8a6d1f" stroke-width="1.5"/>`).join('')}</svg>`,
  'l\'équerre': `<svg class="mm-ico" viewBox="0 0 60 60"><path d="M6 6 L6 54 L54 54 Z M14 24 L14 46 L36 46 Z" fill="#8fd3ff" fill-rule="evenodd" stroke="#2c6f96" stroke-width="2" stroke-linejoin="round"/></svg>`,
  'le compas': `<svg class="mm-ico" viewBox="0 0 60 60"><line x1="30" y1="10" x2="16" y2="54" stroke="#7f8a94" stroke-width="4" stroke-linecap="round"/><line x1="30" y1="10" x2="44" y2="54" stroke="#7f8a94" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="9" r="5" fill="#f2c94c" stroke="#8a6d1f" stroke-width="1.5"/></svg>`,
};

/* --- une petite opération posée, pour les explications --- */
function opPosee(a, b, signe, res, retenues) {
  const L = Math.max(String(a).length, String(b).length + 1, String(res).length);
  const ligne = (s, pre = '') => `<tr><td class="op-signe">${pre}</td>${String(s).padStart(L, ' ').split('').map((c) => `<td>${c.trim()}</td>`).join('')}</tr>`;
  const ret = retenues ? `<tr class="op-ret"><td></td>${retenues.padStart(L, ' ').split('').map((c) => `<td>${c.trim()}</td>`).join('')}</tr>` : '';
  return `<table class="op-posee">${ret}${ligne(a)}${ligne(b, signe)}<tr class="op-trait"><td colspan="${L + 1}"></td></tr>${ligne(res)}</table>`;
}
/* --- le tableau des milliers, centaines, dizaines, unités --- */
function tableauNum(x, surligne) {
  const ch = String(x).padStart(4, '0').split(''), noms = ['milliers', 'centaines', 'dizaines', 'unités'];
  const debut = String(x).length >= 4 ? 0 : 4 - String(x).length;
  return `<table class="tab-num"><tr>${noms.slice(debut).map((n, i) => `<th class="${surligne === i + debut ? 'on' : ''}">${n}</th>`).join('')}</tr><tr>${ch.slice(debut).map((c, i) => `<td class="${surligne === i + debut ? 'on' : ''}">${c}</td>`).join('')}</tr></table>`;
}


/* ------------------------------------------------------------
   LES FABRICANTS DE QUESTIONS
   Chaque fabricant reçoit p, qui va de 0 (première question) à 1 (dernière) : les questions deviennent
   plus difficiles au fil de la partie (CE1 au début, CE2 à la fin).
   Une question = {
     enonce   : ce qui s'écrit sur l'ardoise (HTML) ;
     figure   : un dessin à la craie (facultatif) ;
     saisie   : { type: 'nombre' | 'minutes', bonne, unite } pour une réponse à écrire ;
     choix    : [{ v, html }] et bonne : v, pour une réponse à choisir ;
     aussi    : des réponses vraies mais moins précises (pas d'erreur comptée, on demande le nom le plus précis) ;
     explication : ce qui s'affiche après la réponse, et que la voix lit ;
     rep      : la bonne réponse, dite par le sorcier (« C'est bien 56 ! ») ;
     notion   : pour le bilan de progression.
   }
   ------------------------------------------------------------ */
const GEN = {};
const PRENOMS = ['Léo', 'Lina', 'Tom', 'Inès', 'Hugo', 'Zoé', 'Sacha', 'Nina', 'Malik', 'Jade', 'Noah', 'Chloé'];
const FILLES = new Set(['Lina', 'Inès', 'Zoé', 'Nina', 'Jade', 'Chloé']);
const il = (P) => (FILLES.has(P) ? 'elle' : 'il');
const RANGS = ['milliers', 'centaines', 'dizaines', 'unités'];
const RANG_SING = { milliers: 'millier', centaines: 'centaine', dizaines: 'dizaine', unités: 'unité' };
const plur = (n, mot) => `${fmtN(n)} ${mot}${n > 1 ? 's' : ''}`;
const choixNombres = (L) => L.map((v) => ({ v: String(v), html: fmtN(v) }));
/* trois mauvaises réponses plausibles autour d'un nombre */
function voisins(x, ecarts) {
  const s = new Set();
  shuffle(ecarts).forEach((e) => { if (s.size < 3 && x + e > 0 && x + e !== x) s.add(x + e); });
  while (s.size < 3) { const v = x + rnd(-9, 9); if (v > 0 && v !== x) s.add(v); }
  return [...s];
}

/* --- Lire et écrire les nombres --- */
GEN.num = (p) => {
  const grand = p >= 0.4, x = grand ? rnd(1001, 9999) : rnd(101, 999);
  const ch = String(x).split(''), off = 4 - ch.length;
  const type = pick(p < 0.15 ? [0] : [0, 1, 2]);
  const notion = 'Lire et écrire les nombres';
  if (type === 0) return {
    enonce: `Écris ce nombre en chiffres :<br><span class="mm-lettres">${enLettres(x)}</span>`,
    saisie: { type: 'nombre', bonne: x }, rep: fmtN(x), notion,
    explication: `On l'écrit <strong>${fmtN(x)}</strong>.${tableauNum(x)}Quand un rang est vide, on écrit un <strong>0</strong> : il ne faut pas l'oublier !`,
    voix: `Écris ce nombre en chiffres : ${enLettres(x)}.`,
  };
  if (type === 1) {
    const choixRangs = RANGS.slice(off).filter((r) => r !== 'unités' || p < 0.3);
    const r = pick(choixRangs), k = RANGS.indexOf(r), c = Number(ch[k - off]);
    return {
      enonce: `Dans le nombre <strong>${fmtN(x)}</strong>, quel est le <strong>chiffre des ${r}</strong> ?`,
      saisie: { type: 'nombre', bonne: c }, rep: String(c), notion,
      explication: `Le chiffre des ${r} de ${fmtN(x)} est <strong>${c}</strong>.${tableauNum(x, k)}Les rangs se lisent de droite à gauche : les unités, puis les dizaines, les centaines, les milliers.`,
    };
  }
  /* type 2 : décomposer, puis recomposer */
  const parts = ch.map((c, i) => Number(c) * 10 ** (ch.length - 1 - i)).filter(Boolean);
  const enMots = p >= 0.7;
  const dec = enMots
    ? ch.map((c, i) => (Number(c) ? plur(Number(c), RANG_SING[RANGS[i + off]]) : null)).filter(Boolean).join(' + ')
    : shuffle(parts).map((v) => fmtN(v)).join(' + ');
  return {
    enonce: `Quel nombre fait :<br><strong>${dec}</strong> ?`, saisie: { type: 'nombre', bonne: x }, rep: fmtN(x), notion,
    explication: `${dec} = <strong>${fmtN(x)}</strong>.${tableauNum(x)}On range chaque chiffre dans sa colonne ; s'il manque un rang, on écrit 0.`,
  };
};

/* --- Comparer les nombres --- */
function expliqueComparaison(a, b) {
  const sa = String(a), sb = String(b);
  if (a === b) return `Les deux nombres sont <strong>égaux</strong> : ${fmtN(a)} = ${fmtN(b)}.`;
  const g = a > b ? a : b, pt = a > b ? b : a;
  if (sa.length !== sb.length) return `${fmtN(g)} a ${String(g).length} chiffres et ${fmtN(pt)} n'en a que ${String(pt).length} : c'est donc ${fmtN(g)} le plus grand.`;
  const off = 4 - sa.length;
  let i = 0; while (sa[i] === sb[i]) i += 1;
  const egaux = RANGS.slice(off, off + i);
  return `Les deux nombres ont ${sa.length} chiffres. On compare chiffre par chiffre, en partant de la gauche${egaux.length ? ` : les ${egaux.join(', les ')} sont les mêmes ; mais` : ' :'} pour les ${RANGS[off + i]}, ${String(g)[i]} est plus grand que ${String(pt)[i]}. Donc <strong>${fmtN(g)}</strong> est le plus grand.`;
}
GEN.comp = (p) => {
  const notion = 'Comparer les nombres';
  const taille = p < 0.35 ? [10, 99] : p < 0.7 ? [100, 999] : [1000, 9999];
  const a = rnd(...taille);
  if (p >= 0.5 && Math.random() < 0.4) {
    /* le plus grand d'une liste de quatre nombres qui se ressemblent */
    const s = String(a).split('');
    const L = new Set([a]);
    while (L.size < 4) { const t = s.slice(); const i = rnd(0, t.length - 1), j = rnd(0, t.length - 1); [t[i], t[j]] = [t[j], t[i]]; if (Math.random() < 0.5) t[rnd(1, t.length - 1)] = String(rnd(0, 9)); const v = Number(t.join('')); if (v >= taille[0] && v <= taille[1]) L.add(v); else L.add(rnd(...taille)); }
    const liste = shuffle([...L]), g = Math.max(...liste), second = liste.filter((x) => x !== g).sort((u, v) => v - u)[0];
    return {
      enonce: 'Quel est le <strong>plus grand</strong> de ces nombres ?', choix: choixNombres(liste), bonne: String(g), rep: fmtN(g), notion,
      explication: `${expliqueComparaison(g, second)}`,
    };
  }
  let b;
  const r = Math.random();
  if (r < 0.12) b = a;
  else if (r < 0.55) { const t = String(a).split(''); const i = rnd(0, t.length - 1); let c; do { c = rnd(i === 0 ? 1 : 0, 9); } while (String(c) === t[i]); t[i] = String(c); b = Number(t.join('')); }
  else if (r < 0.8) { const t = String(a).split(''); const i = rnd(0, t.length - 2); [t[i], t[i + 1]] = [t[i + 1], t[i]]; b = Number(t.join('')); if (b === a || String(b).length !== t.length) b = a + rnd(1, 9) * pick([1, -1]); }
  else b = Math.random() < 0.5 ? Math.floor(a / 10) : a + rnd(1, 20);
  const signe = a < b ? '<' : a > b ? '>' : '=';
  const mots = { '<': 'plus petit que', '>': 'plus grand que', '=': 'égal à' };
  return {
    enonce: `Compare ces deux nombres :<br><strong>${fmtN(a)}</strong> <span class="mm-trou">…</span> <strong>${fmtN(b)}</strong>`,
    choix: ['<', '>', '='].map((v) => ({ v, html: `<span class="mm-signe">${v.replace('<', '&lt;').replace('>', '&gt;')}</span> ${mots[v]}` })),
    bonne: signe, rep: `« ${mots[signe]} »`, notion,
    explication: `${expliqueComparaison(a, b)}<br>On écrit : <strong>${fmtN(a)} ${signe.replace('<', '&lt;').replace('>', '&gt;')} ${fmtN(b)}</strong>. Astuce : la pointe du signe montre toujours le plus petit nombre.`,
    voix: `Compare ces deux nombres : ${a} et ${b}.`,
  };
};

/* --- Additions et soustractions --- */
function retenuesAddition(a, b) {
  const A = String(a).split('').reverse(), B = String(b).split('').reverse(); let r = 0, ret = '', etapes = [];
  const noms = ['unités', 'dizaines', 'centaines', 'milliers'];
  for (let i = 0; i < Math.max(A.length, B.length); i += 1) {
    const x = Number(A[i] || 0), y = Number(B[i] || 0), s = x + y + r;
    etapes.push(`${noms[i]} : ${x} + ${y}${r ? ' + 1 (la retenue)' : ''} = ${s}${s >= 10 ? ` : j'écris ${s % 10} et je retiens 1` : ''}`);
    ret = (r ? '1' : ' ') + ret; r = s >= 10 ? 1 : 0;
  }
  return { ret: (r ? '1' : ' ') + ret, etapes };
}
GEN.addsous = (p) => {
  const notion = 'Additions et soustractions';
  const plus = Math.random() < 0.55;
  let a, b;
  if (p < 0.3) { /* de tête, sans retenue */
    if (plus) do { a = rnd(11, 80); b = rnd(1, 9) + (Math.random() < 0.4 ? 10 : 0); } while (a % 10 + b % 10 > 9);
    else do { a = rnd(25, 99); b = rnd(1, 9) + (Math.random() < 0.4 ? 10 : 0); } while (b % 10 > a % 10 || b >= a);
  } else if (p < 0.6) { /* de tête, avec passage de la dizaine */
    if (plus) do { a = rnd(15, 68); b = rnd(3, 9) + 10 * rnd(0, 2); } while (a % 10 + b % 10 < 10);
    else do { a = rnd(31, 95); b = rnd(2, 9) + 10 * rnd(0, 2); } while (b % 10 <= a % 10 || b >= a);
  } else if (p < 0.85) { a = rnd(120, 680); b = rnd(110, 320); if (!plus && b >= a) [a, b] = [b + 150, a]; }
  else { a = rnd(1200, 6800); b = rnd(350, 2900); if (!plus && b >= a) [a, b] = [b + 900, a]; }
  const r = plus ? a + b : a - b;
  let exp;
  if (p < 0.6) {
    const d = Math.floor(b / 10) * 10, u = b % 10;
    exp = d && u
      ? `${a} ${plus ? '+' : '−'} ${b} = ${a} ${plus ? '+' : '−'} ${d} ${plus ? '+' : '−'} ${u}. On fait d'abord les dizaines : ${a} ${plus ? '+' : '−'} ${d} = ${plus ? a + d : a - d}, puis les unités : ${plus ? a + d : a - d} ${plus ? '+' : '−'} ${u} = <strong>${r}</strong>.`
      : `${a} ${plus ? '+' : '−'} ${b} = <strong>${r}</strong>.`;
    if (p >= 0.3 && u && plus) exp += ` On passe la dizaine : ${a % 10} + ${u} = ${(a % 10) + u}, cela fait une dizaine de plus.`;
  } else if (plus) {
    const R = retenuesAddition(a, b);
    exp = `On pose l'addition en alignant les unités sous les unités :${opPosee(a, b, '+', r, R.ret.replace(/^ /, ' '))}${R.etapes.map((e) => `• ${e}`).join('<br>')}<br>Résultat : <strong>${fmtN(r)}</strong>.`;
  } else {
    exp = `On pose la soustraction en alignant les unités sous les unités :${opPosee(a, b, '−', r)}Résultat : <strong>${fmtN(r)}</strong>. Pour vérifier, on fait l'addition : ${fmtN(r)} + ${fmtN(b)} = ${fmtN(a)}.`;
  }
  return { enonce: `Calcule :<br><strong>${fmtN(a)} ${plus ? '+' : '−'} ${fmtN(b)} = ?</strong>`, saisie: { type: 'nombre', bonne: r }, rep: fmtN(r), notion, explication: exp, court: `${fmtN(a)} ${plus ? '+' : '−'} ${fmtN(b)}` };
};

/* --- Les tables de multiplication (à savoir par cœur) --- */
function astuceTable(a, b) {
  const g = Math.max(a, b), q = Math.min(a, b), r = a * b;
  if (q === 1) return `Multiplier par 1 ne change rien : ${g} × 1 = ${g}.`;
  if (q === 10 || g === 10) return `Multiplier par 10 : on écrit un 0 à droite. ${q === 10 ? g : q} × 10 = ${r}.`;
  if (q === 2) return `Multiplier par 2, c'est prendre le double : ${g} + ${g} = ${r}.`;
  if (q === 5) return `Multiplier par 5, c'est la moitié de multiplier par 10 : ${g} × 10 = ${g * 10}, et la moitié de ${g * 10}, c'est ${r}.`;
  if (q === 4) return `Multiplier par 4, c'est doubler deux fois : ${g} × 2 = ${g * 2}, puis ${g * 2} × 2 = ${r}.`;
  if (g === 9) return `Multiplier par 9, c'est multiplier par 10, puis enlever une fois le nombre : ${q} × 10 = ${q * 10}, et ${q * 10} − ${q} = ${r}.`;
  if (q === 3) return `Multiplier par 3 : on prend le double, puis on ajoute le nombre encore une fois : ${g} × 2 = ${g * 2}, et ${g * 2} + ${g} = ${r}.`;
  if (a === 7 && b === 8 || a === 8 && b === 7) return 'Une petite comptine pour s\'en souvenir : « 5, 6, 7, 8 » : 56 = 7 × 8 !';
  if (g % 2 === 0) return `${q} × ${g}, c'est le double de ${q} × ${g / 2} : ${q} × ${g / 2} = ${q * g / 2}, et le double de ${q * g / 2}, c'est ${r}.`;
  return `${q} × ${g}, c'est ${q} × ${g - 1} plus encore ${q} : ${q * (g - 1)} + ${q} = ${r}.`;
}
GEN.tables = (p) => {
  const notion = 'Les tables de multiplication';
  const table = pick(p < 0.5 ? [2, 3, 4, 5] : [6, 7, 8, 9]), autre = rnd(p < 0.2 ? 1 : 2, 10);
  const [a, b] = Math.random() < 0.5 ? [table, autre] : [autre, table];
  const r = a * b;
  /* 3 déc. 2026 : pas de rappel « 2 × 2 = 2 × 2 » quand les deux nombres sont pareils ; « retourner » devient « changer l'ordre » */
  const rappel = a === b ? astuceTable(a, b) : `${astuceTable(a, b)}<br>N'oublie pas : ${a} × ${b} = ${b} × ${a}. On peut changer l'ordre des deux nombres, le résultat est le même.`;
  if (p >= 0.7 && Math.random() < 0.5) return {
    enonce: `Complète :<br><strong>${a} × <span class="mm-trou">…</span> = ${r}</strong>`, saisie: { type: 'nombre', bonne: b }, rep: String(b), notion,
    explication: `${a} × <strong>${b}</strong> = ${r}. ${rappel}`, court: `${a} × … = ${r}`, voix: `Complète : ${a} fois combien égale ${r} ?`,
  };
  return { enonce: `<strong>${a} × ${b} = ?</strong>`, saisie: { type: 'nombre', bonne: r }, rep: String(r), notion, explication: `${a} × ${b} = <strong>${r}</strong>. ${rappel}`, court: `${a} × ${b}` };
};

/* --- Multiplier et partager --- */
GEN.mult = (p) => {
  const notion = 'Multiplier et partager';
  const type = p < 0.25 ? pick([0, 1]) : p < 0.55 ? pick([1, 3]) : pick([2, 3, 4]);
  if (type === 0) {
    const n = rnd(2, 99), k = p < 0.12 || n > 50 ? 10 : pick([10, 100]);
    return { enonce: `<strong>${n} × ${k} = ?</strong>`, saisie: { type: 'nombre', bonne: n * k }, rep: fmtN(n * k), notion, court: `${n} × ${k}`,
      explication: `${n} × ${k} = <strong>${fmtN(n * k)}</strong>. Multiplier par ${k}, c'est écrire ${k === 10 ? 'un zéro' : 'deux zéros'} à droite du nombre : les unités deviennent des ${k === 10 ? 'dizaines' : 'centaines'}.` };
  }
  if (type === 1) {
    const double = Math.random() < 0.5, n = double ? rnd(6, 49) : 2 * rnd(4, 49);
    const r = double ? 2 * n : n / 2, d = Math.floor(n / 10) * 10, u = n % 10;
    return { enonce: `Quel est ${double ? 'le <strong>double</strong>' : 'la <strong>moitié</strong>'} de <strong>${n}</strong> ?`, saisie: { type: 'nombre', bonne: r }, rep: String(r), notion,
      explication: double
        ? `Le double de ${n}, c'est ${n} + ${n} = <strong>${r}</strong>.${d && u ? ` On peut doubler les dizaines puis les unités : le double de ${d}, c'est ${2 * d} ; le double de ${u}, c'est ${2 * u} ; ${2 * d} + ${2 * u} = ${r}.` : ''}`
        : `La moitié de ${n}, c'est <strong>${r}</strong>, car ${r} + ${r} = ${n}. Prendre la moitié, c'est partager en deux parts égales.` };
  }
  if (type === 2) {
    const a = rnd(12, 89), b = rnd(3, 9), r = a * b, d = Math.floor(a / 10) * 10, u = a % 10;
    return { enonce: `Calcule :<br><strong>${a} × ${b} = ?</strong>`, saisie: { type: 'nombre', bonne: r }, rep: fmtN(r), notion, court: `${a} × ${b}`,
      explication: `On multiplie les dizaines, puis les unités : ${a} × ${b} = ${d} × ${b} + ${u} × ${b} = ${d * b} + ${u * b} = <strong>${fmtN(r)}</strong>.${opPosee(a, b, '×', r)}` };
  }
  const nb = rnd(2, p < 0.7 ? 5 : 9), chacun = rnd(2, p < 0.7 ? 6 : 9), total = nb * chacun, P = pick(PRENOMS);
  if (type === 3) {
    const obj = pick([['bonbons', 'enfants'], ['images', 'amis'], ['billes', 'copains'], ['crayons', 'pots']]);
    return { enonce: `${P} partage <strong>${total} ${obj[0]}</strong> en parts égales entre <strong>${nb} ${obj[1]}</strong>. Combien chacun en reçoit-il ?`, saisie: { type: 'nombre', bonne: chacun, unite: obj[0] }, rep: String(chacun), notion,
      explication: `On cherche combien de fois ${nb} dans ${total} : ${nb} × ${chacun} = ${total}. Donc chacun reçoit <strong>${chacun} ${obj[0]}</strong>. On écrit aussi : ${total} ÷ ${nb} = ${chacun}.` };
  }
  return { enonce: `On range <strong>${total} œufs</strong> dans des boîtes de <strong>${chacun}</strong>. Combien de boîtes remplit-on ?`, saisie: { type: 'nombre', bonne: nb, unite: 'boîtes' }, rep: String(nb), notion,
    explication: `On cherche combien de paquets de ${chacun} il y a dans ${total} : ${nb} × ${chacun} = ${total}. On remplit donc <strong>${nb} boîtes</strong>.` };
};

/* --- Les fractions --- */
GEN.frac = (p) => {
  const notion = 'Les fractions';
  const d = pick(p < 0.35 ? [2, 3, 4] : p < 0.7 ? [3, 4, 5, 6, 8] : [5, 6, 8, 10]), n = d === 2 ? 1 : rnd(1, d - 1);
  const candidats = [[n, d], [d - n, d], [n, d + 1], [n, d - 1], [n + 1, d], [d, n]].filter(([x, y]) => x >= 1 && y >= 2 && x < y && !(x === n && y === d));
  const vus = new Set([`${n}/${d}`]), choix = [[n, d]];
  shuffle(candidats).forEach(([x, y]) => { const k = `${x}/${y}`; if (choix.length < 4 && !vus.has(k)) { vus.add(k); choix.push([x, y]); } });
  const options = shuffle(choix).map(([x, y]) => ({ v: `${x}/${y}`, html: `${fracHtml(x, y)} <span class="mm-petit">${fracMots(x, y)}</span>` }));
  if (p >= 0.6 && Math.random() < 0.35) {
    const P = pick(PRENOMS), obj = pick(['une pizza', 'une tarte', 'un gâteau', 'une tablette de chocolat']);
    return { enonce: `On coupe ${obj} en <strong>${d} parts égales</strong>. ${P} en mange <strong>${n}</strong>. Quelle fraction ${obj.startsWith('un ') ? 'du' : 'de la'} ${obj.replace(/^une? /, '')} a-t-${il(P)} mangée ?`,
      choix: options, bonne: `${n}/${d}`, rep: fracMots(n, d), notion,
      explication: `Il y a ${d} parts égales : ce sont des <strong>${FRAC_NOMS[d]}${/s$/.test(FRAC_NOMS[d]) ? '' : 's'}</strong>. ${P} en mange ${n} : ${fracHtml(n, d)}, ${fracMots(n, d)}.` };
  }
  const forme = d <= 8 && Math.random() < 0.6 ? 'disque' : 'bande';
  return {
    enonce: 'Quelle fraction de la figure est <strong>coloriée</strong> ?', figure: figFraction(n, d, forme), choix: options, bonne: `${n}/${d}`, rep: fracMots(n, d), notion,
    explication: `La figure est partagée en <strong>${d} parts égales</strong> : le nombre du bas est ${d}. <strong>${n}</strong> part${n > 1 ? 's sont coloriées' : ' est coloriée'} : le nombre du haut est ${n}. C'est ${fracHtml(n, d)}, <strong>${fracMots(n, d)}</strong>.`,
  };
};

/* --- Les problèmes (du plus simple au plus long) --- */
const PROBLEMES = [
  { niv: 0, f: () => { const P = pick(PRENOMS), a = rnd(12, 45), b = rnd(5, 30); return { t: `${P} a <strong>${a} billes</strong>. À la récréation, ${il(P)} en gagne <strong>${b}</strong>. Combien de billes a-t-${il(P)} maintenant ?`, r: a + b, u: 'billes', e: `${capitalize(il(P))} gagne des billes : il en a plus qu'avant. On ajoute : ${a} + ${b} = <strong>${a + b}</strong>. ${P} a maintenant ${a + b} billes.` }; } },
  { niv: 0, f: () => { const P = pick(PRENOMS), a = rnd(15, 40), b = rnd(3, a - 5); return { t: `${P} a <strong>${a} €</strong>. ${capitalize(il(P))} achète un livre qui coûte <strong>${b} €</strong>. Combien d'argent lui reste-t-il ?`, r: a - b, u: '€', e: `${capitalize(il(P))} dépense de l'argent : il lui en reste moins. On enlève : ${a} − ${b} = <strong>${a - b}</strong>. Il lui reste ${a - b} €.` }; } },
  { niv: 0, f: () => { const P = pick(PRENOMS), a = rnd(12, 60), b = rnd(10, 45); return { t: `Le matin, ${P} fait <strong>${a} km</strong> à vélo. L'après-midi, ${il(P)} en fait <strong>${b}</strong>. Combien de kilomètres a-t-${il(P)} faits dans la journée ?`, r: a + b, u: 'km', e: `On cherche le total de la journée : on ajoute les deux distances. ${a} + ${b} = <strong>${a + b}</strong>. ${capitalize(il(P))} a fait ${a + b} km.` }; } },
  { niv: 0, f: () => { const P = pick(PRENOMS), a = rnd(6, 10), b = rnd(2, 6); return { t: `${P} a <strong>${a} ans</strong>. Sa sœur a <strong>${b} ans de plus</strong> ${FILLES.has(P) ? 'qu\'elle' : 'que lui'}. Quel âge a-t-elle ?`, r: a + b, u: 'ans', e: `Elle a ${b} ans de plus : on ajoute. ${a} + ${b} = <strong>${a + b}</strong>. Sa sœur a ${a + b} ans.` }; } },
  { niv: 1, f: () => { const a = rnd(20, 45), b = rnd(5, 15), c = rnd(3, 12); return { t: `Dans l'autobus, il y a <strong>${a} passagers</strong>. À l'arrêt, <strong>${b}</strong> descendent et <strong>${c}</strong> montent. Combien y a-t-il de passagers maintenant ?`, r: a - b + c, u: 'passagers', e: `Deux étapes. D'abord, ${b} descendent : ${a} − ${b} = ${a - b}. Ensuite, ${c} montent : ${a - b} + ${c} = <strong>${a - b + c}</strong>.` }; } },
  { niv: 1, f: () => { const P = pick(PRENOMS), a = rnd(15, 60), t = a + rnd(8, 40); return { t: `${P} a <strong>${a} images</strong> dans son album. L'album complet en contient <strong>${t}</strong>. Combien d'images lui manque-t-il ?`, r: t - a, u: 'images', e: `On cherche ce qu'il faut ajouter à ${a} pour arriver à ${t} : ${t} − ${a} = <strong>${t - a}</strong>. Vérifie : ${a} + ${t - a} = ${t}.` }; } },
  { niv: 1, f: () => { const a = rnd(3, 9), b = pick([6, 10, 12]); return { t: `Une boîte contient <strong>${b} œufs</strong>. Combien y a-t-il d'œufs dans <strong>${a} boîtes</strong> ?`, r: a * b, u: 'œufs', e: `Il y a ${a} fois la même quantité : on multiplie. ${a} × ${b} = <strong>${a * b}</strong>. Il y a ${a * b} œufs.` }; } },
  { niv: 1, f: () => { const a = rnd(3, 8), b = rnd(3, 9); return { t: `Un ticket de manège coûte <strong>${b} €</strong>. Combien coûtent <strong>${a} tickets</strong> ?`, r: a * b, u: '€', e: `${a} tickets à ${b} € : on multiplie. ${a} × ${b} = <strong>${a * b}</strong>. Ils coûtent ${a * b} €.` }; } },
  { niv: 1, f: () => { const a = rnd(4, 9), b = rnd(5, 10); return { t: `Dans la salle, il y a <strong>${a} rangées</strong> de <strong>${b} chaises</strong>. Combien y a-t-il de chaises ?`, r: a * b, u: 'chaises', e: `${a} rangées de ${b} chaises : ${a} × ${b} = <strong>${a * b}</strong> chaises.` }; } },
  { niv: 2, f: () => { const a = rnd(3, 6), c = rnd(4, 9), t = a * c; return { t: `La maîtresse range <strong>${t} livres</strong> en <strong>${a} piles</strong> égales. Combien de livres y a-t-il dans chaque pile ?`, r: c, u: 'livres', e: `On partage en ${a} parts égales. On cherche ${a} × … = ${t} : ${a} × ${c} = ${t}. Chaque pile a <strong>${c} livres</strong>.` }; } },
  { niv: 2, f: () => { const P = pick(PRENOMS), n = rnd(2, 4), b = rnd(5, 10), e = rnd(2, 6); return { t: `${P} a <strong>${n} paquets de ${b} cartes</strong> et encore <strong>${e} cartes</strong> en plus. Combien de cartes a-t-${il(P)} en tout ?`, r: n * b + e, u: 'cartes', e: `Deux étapes. D'abord les paquets : ${n} × ${b} = ${n * b}. Puis on ajoute les cartes en plus : ${n * b} + ${e} = <strong>${n * b + e}</strong>.` }; } },
  { niv: 2, f: () => { const a = rnd(80, 150), b = rnd(20, a - 30); return { t: `Une ficelle mesure <strong>${a} cm</strong>. On en coupe un morceau de <strong>${b} cm</strong>. Quelle longueur reste-t-il ?`, r: a - b, u: 'cm', e: `On enlève le morceau coupé : ${a} − ${b} = <strong>${a - b}</strong>. Il reste ${a - b} cm.` }; } },
  { niv: 2, f: () => { const P = pick(PRENOMS), prix = rnd(3, 8), n = rnd(2, 4), tot = prix * n, billet = tot < 20 ? 20 : 50; return { t: `${P} achète <strong>${n} cahiers</strong> à <strong>${prix} €</strong> l'un. ${capitalize(il(P))} paie avec un billet de <strong>${billet} €</strong>. Combien lui rend-on ?`, r: billet - tot, u: '€', e: `Deux étapes. Le prix des cahiers : ${n} × ${prix} = ${tot} €. La monnaie rendue : ${billet} − ${tot} = <strong>${billet - tot}</strong> €.` }; } },
];
GEN.pb = (p) => {
  const niv = p < 0.3 ? 0 : p < 0.65 ? 1 : 2;
  const P = pick(PROBLEMES.filter((x) => x.niv === niv)).f();
  return { enonce: `<span class="mm-pb">${P.t}</span>`, saisie: { type: 'nombre', bonne: P.r, unite: P.u }, rep: `${fmtN(P.r)} ${P.u}`, notion: 'Résoudre des problèmes', explication: P.e, court: P.t.replace(/<[^>]+>/g, '').slice(0, 60) + '…' };
};


/* --- Lire l'heure --- */
function heureDite(h, m) { return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`; }
GEN.heure = (p) => {
  const notion = 'Lire l\'heure';
  const h = rnd(1, 12), m = p < 0.3 ? pick([0, 0, 30]) : p < 0.6 ? pick([0, 15, 30, 45]) : 5 * rnd(1, 11);
  const bonne = heureDite(h, m), opts = new Set([bonne]);
  const h2 = m ? (m / 5) % 12 || 12 : null;
  if (h2 && (h * 5) % 60 !== m) opts.add(heureDite(h2, (h * 5) % 60));      /* les aiguilles inversées */
  const essais = [heureDite(h % 12 + 1, m), heureDite(h === 1 ? 12 : h - 1, m), heureDite(h, (m + 30) % 60), heureDite(h, m === 0 ? 30 : m === 30 ? 0 : (m + 15) % 60), heureDite(h, (m + 5) % 60)];
  shuffle(essais).forEach((x) => { if (opts.size < 4) opts.add(x); });
  const pAig = m === 0 ? `elle est <strong>sur le ${h}</strong>` : m === 30 ? `elle est <strong>à mi-chemin entre le ${h} et le ${h % 12 + 1}</strong> : il est ${h} heures passées` : `elle a dépassé le ${h}, mais elle n'est pas encore sur le ${h % 12 + 1} : il est ${h} heures passées`;
  const gAig = m === 0 ? 'elle est <strong>sur le 12</strong> : 0 minute, l\'heure est pile' : `elle est <strong>sur le ${m / 5}</strong> : ${m / 5} × 5 = <strong>${m} minutes</strong>${m === 15 ? ' (un quart d\'heure)' : m === 30 ? ' (une demi-heure)' : m === 45 ? ' (trois quarts d\'heure)' : ''}`;
  return {
    enonce: 'Quelle heure indique l\'horloge ?', figure: figHorloge(h, m), choix: shuffle([...opts]).map((v) => ({ v, html: v })), bonne, rep: bonne, notion,
    explication: `La <strong style="color:#c2185b">petite aiguille</strong> montre les heures : ${pAig}. La <strong style="color:#1f6fa8">grande aiguille</strong> montre les minutes : ${gAig}. Il est <strong>${bonne}</strong>.`,
  };
};

/* --- Les durées et le calendrier --- */
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
GEN.durees = (p) => {
  const notion = 'Les durées et le calendrier';
  const type = p < 0.3 ? pick([0, 3]) : p < 0.6 ? pick([0, 1, 3]) : pick([1, 2]);
  if (type === 0) {
    const F = pick([
      { q: '1 heure = … minutes', r: 60, u: 'min', e: 'Une heure dure <strong>60 minutes</strong> : la grande aiguille fait un tour complet du cadran.' },
      { q: '1 jour = … heures', r: 24, u: 'h', e: 'Un jour dure <strong>24 heures</strong> : la petite aiguille fait deux fois le tour du cadran.' },
      { q: '1 semaine = … jours', r: 7, u: 'jours', e: 'Une semaine a <strong>7 jours</strong> : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.' },
      { q: '1 année = … mois', r: 12, u: 'mois', e: 'Une année a <strong>12 mois</strong>, de janvier à décembre.' },
      { q: '1 minute = … secondes', r: 60, u: 's', e: 'Une minute dure <strong>60 secondes</strong>.' },
      { q: '1 h 30 min = … minutes', r: 90, u: 'min', e: '1 h = 60 min, donc 1 h 30 min = 60 + 30 = <strong>90 minutes</strong>.' },
      { q: '2 heures = … minutes', r: 120, u: 'min', e: '1 h = 60 min, donc 2 h = 60 + 60 = <strong>120 minutes</strong>.' },
      { q: 'Une demi-heure = … minutes', r: 30, u: 'min', e: 'Une heure = 60 minutes, et la moitié de 60, c\'est <strong>30</strong>.' },
      { q: 'Un quart d\'heure = … minutes', r: 15, u: 'min', e: 'On partage l\'heure en 4 : 60 = 15 + 15 + 15 + 15. Un quart d\'heure dure <strong>15 minutes</strong>.' },
      { q: '2 semaines = … jours', r: 14, u: 'jours', e: '1 semaine = 7 jours, donc 2 semaines = 7 + 7 = <strong>14 jours</strong>.' },
    ]);
    return { enonce: `Complète :<br><strong>${F.q.replace('…', '<span class="mm-trou">…</span>')}</strong>`, saisie: { type: 'nombre', bonne: F.r, unite: F.u }, rep: String(F.r), notion, explication: F.e, court: F.q };
  }
  if (type === 1) {
    const debut = rnd(8, 17) * 60 + pick(p < 0.8 ? [0, 15, 30, 45] : [0, 10, 20, 30, 40, 50]), duree = p < 0.8 ? pick([15, 30, 45, 60, 75, 90]) : pick([20, 35, 40, 50, 70, 85]);
    const fin = debut + duree, ev = pick(['Le film', 'Le match', 'La séance de piscine', 'Le spectacle', 'La leçon de musique']);
    const dh = Math.floor(duree / 60), dm = duree % 60;
    let e = `${fmtHeure(debut)}`;
    if (dh) e += ` + ${dh} h → ${fmtHeure(debut + 60 * dh)}`;
    if (dm) { const avant = debut + 60 * dh, jusqua = 60 - (avant % 60); e += (avant % 60) + dm >= 60 && avant % 60 ? `, puis ${jusqua} min pour arriver à ${fmtHeure(avant + jusqua)}, et encore ${dm - jusqua} min → ${fmtHeure(fin)}` : ` + ${dm} min → ${fmtHeure(fin)}`; }
    return { enonce: `${ev} commence à <strong>${fmtHeure(debut)}</strong> et dure <strong>${fmtDuree(duree)}</strong>. À quelle heure finit-${/^La /.test(ev) ? 'elle' : 'il'} ?`, saisie: { type: 'minutes', bonne: fin, h: true }, rep: fmtHeure(fin), notion,
      explication: `On avance d'abord les heures, puis les minutes : ${e}. Il finit à <strong>${fmtHeure(fin)}</strong>.` };
  }
  if (type === 2) {
    const debut = rnd(8, 16) * 60 + pick([0, 15, 30]), duree = pick([15, 20, 30, 40, 45, 50, 60, 75, 90]), fin = debut + duree;
    return { enonce: `La récréation des grands commence à <strong>${fmtHeure(debut)}</strong> et finit à <strong>${fmtHeure(fin)}</strong>. Combien de <strong>minutes</strong> dure-t-elle ?`.replace(/^La récréation des grands([\s\S]*)dure-t-elle/, (m, milieu) => { const [nom, il] = pick([['La récréation', 'elle'], ['L\'atelier de peinture', 'il'], ['La sortie au parc', 'elle'], ['Le goûter', 'il']]); return `${nom}${milieu}dure-t-${il}`; }),   /* 7 déc. 2026 : « l'atelier… dure-t-il », pas « dure-t-elle » */
      saisie: { type: 'nombre', bonne: duree, unite: 'min' }, rep: `${duree} minutes`, notion,
      explication: `On compte de ${fmtHeure(debut)} à ${fmtHeure(fin)} : ${duree >= 60 ? `1 heure (60 min)${duree > 60 ? ` et encore ${duree - 60} min` : ''}` : `${duree} minutes`}. Cela dure <strong>${duree} minutes</strong>.` };
  }
  if (Math.random() < 0.55) {
    const j = rnd(0, 6), k = rnd(1, 6), r = JOURS[(j + k) % 7];
    return { enonce: `Aujourd'hui, nous sommes <strong>${JOURS[j]}</strong>. Quel jour serons-nous dans <strong>${k} jour${k > 1 ? 's' : ''}</strong> ?`,
      choix: shuffle([r, JOURS[(j + k + 1) % 7], JOURS[(j + k + 6) % 7], JOURS[(j + k + 2) % 7]]).map((v) => ({ v, html: v })), bonne: r, rep: r, notion,
      explication: `On compte ${k} jour${k > 1 ? 's' : ''} après ${JOURS[j]} : ${Array.from({ length: k }, (_, i) => JOURS[(j + i + 1) % 7]).join(', ')}. Nous serons <strong>${r}</strong>.` };
  }
  const mi = rnd(0, 11), apres = Math.random() < 0.6, r = MOIS[(mi + (apres ? 1 : 11)) % 12];
  return { enonce: `Quel mois vient juste <strong>${apres ? 'après' : 'avant'}</strong> ${MOIS[mi]} ?`, choix: shuffle([r, MOIS[(mi + (apres ? 2 : 10)) % 12], MOIS[(mi + (apres ? 11 : 1)) % 12], MOIS[(mi + 6) % 12]]).map((v) => ({ v, html: v })), bonne: r, rep: r, notion,
    explication: `Les douze mois de l'année : ${MOIS.join(', ')}. ${capitalize(apres ? `après ${MOIS[mi]} vient` : `avant ${MOIS[mi]} vient`)} <strong>${r}</strong>.` };
};

/* --- Choisir la bonne unité, et convertir (longueurs, masses, contenances) --- */
function questionUnite(liste, unites, notion) {
  const o = pick(liste);
  return { enonce: `${o[0].replace('…', '<span class="mm-trou">…</span>')}<br>Quelle est la bonne unité ?`, choix: unites.map((u) => ({ v: u, html: `${u} <span class="mm-petit">(${UNITES_DITES[u].replace(/s$/, '')})</span>` })), bonne: o[1], rep: UNITES_DITES[o[1]], notion, voix: `${o[0].replace(/\s*…/, ', quelque chose,')} Quelle est la bonne unité ?`,
    explication: `${o[0].replace('…', `<strong>${o[1]}</strong>`)} ${o[2]}`, court: o[0] };
}
function questionConversion(F, notion) {
  return { enonce: `Complète :<br><strong>${F.q.replace('…', '<span class="mm-trou">…</span>')}</strong>`, saisie: { type: 'nombre', bonne: F.r, unite: F.u }, rep: `${fmtN(F.r)} ${UNITES_DITES[F.u] || F.u}`, notion, explication: F.e, court: F.q };
}
const OBJETS_LONG = [
  ['Un crayon mesure 15 …', 'cm', 'On mesure les petits objets en centimètres.'],
  ['Une porte mesure 2 … de haut.', 'm', 'Une porte est plus haute qu\'un adulte : on la mesure en mètres.'],
  ['De Paris à Lyon, il y a 465 …', 'km', 'Pour les grandes distances, entre deux villes, on utilise le kilomètre.'],
  ['Une fourmi mesure 5 …', 'mm', 'Une fourmi est toute petite : on la mesure en millimètres.'],
  ['Un cahier mesure 30 … de long.', 'cm', 'On mesure un cahier en centimètres, avec la règle.'],
  ['La piscine mesure 25 … de long.', 'm', 'Une piscine est grande : on la mesure en mètres.'],
  ['Pour aller à l\'école, je marche 2 …', 'km', 'Pour un trajet, on compte en kilomètres : 1 km = 1 000 m.'],
  ['Une gomme mesure 4 …', 'cm', 'Une gomme tient dans la main : on la mesure en centimètres.'],
  ['Un grain de riz mesure 6 …', 'mm', 'Un grain de riz est minuscule : on le mesure en millimètres.'],
  ['Un arbre du jardin mesure 8 … de haut.', 'm', 'Un arbre est bien plus haut qu\'un enfant : on le mesure en mètres.'],
  ['Le marathon est une course de 42 …', 'km', 'C\'est une très longue course : on compte en kilomètres.'],
];
GEN.long = (p) => {
  const notion = 'Les longueurs';
  const type = p < 0.3 ? 0 : p < 0.75 ? pick([0, 1, 1]) : pick([1, 2]);
  if (type === 0) return questionUnite(OBJETS_LONG.filter((o) => p >= 0.3 || o[1] !== 'mm'), p < 0.3 ? ['cm', 'm', 'km'] : ['mm', 'cm', 'm', 'km'], notion);
  if (type === 1) {
    const a = rnd(2, 9), b = rnd(2, 9), c = rnd(10, 95);
    return questionConversion(pick([
      { q: `${a} m = … cm`, r: a * 100, u: 'cm', e: `1 m = 100 cm, donc ${a} m = ${a} × 100 cm = <strong>${a * 100} cm</strong>.` },
      { q: `${a * 100} cm = … m`, r: a, u: 'm', e: `100 cm = 1 m, donc ${a * 100} cm = <strong>${a} m</strong>.` },
      { q: `${a} km = … m`, r: a * 1000, u: 'm', e: `1 km = 1 000 m, donc ${a} km = ${a} × 1 000 m = <strong>${fmtN(a * 1000)} m</strong>.` },
      { q: `${b} cm = … mm`, r: b * 10, u: 'mm', e: `1 cm = 10 mm, donc ${b} cm = ${b} × 10 mm = <strong>${b * 10} mm</strong>.` },
      { q: `${b * 10} mm = … cm`, r: b, u: 'cm', e: `10 mm = 1 cm, donc ${b * 10} mm = <strong>${b} cm</strong>.` },
      { q: `1 m ${c} cm = … cm`, r: 100 + c, u: 'cm', e: `1 m = 100 cm, donc 1 m ${c} cm = 100 + ${c} = <strong>${100 + c} cm</strong>.` },
      { q: `${a} m ${c} cm = … cm`, r: a * 100 + c, u: 'cm', e: `${a} m = ${a * 100} cm, donc ${a} m ${c} cm = ${a * 100} + ${c} = <strong>${a * 100 + c} cm</strong>.` },
    ].filter((F, i) => p >= 0.5 || i < 3)), notion);
  }
  const a = rnd(1, 4), x = a * 100 + pick([-30, -10, 20, 40, 50]);
  const r = x > a * 100 ? `${x} cm` : `${a} m`;
  return { enonce: `Qu'est-ce qui est le <strong>plus long</strong> ?`, choix: shuffle([`${a} m`, `${x} cm`]).map((v) => ({ v, html: v })), bonne: r, rep: r, notion,
    explication: `On convertit dans la même unité : ${a} m = ${a * 100} cm. On compare ${a * 100} cm et ${x} cm : le plus long, c'est <strong>${r}</strong>.` };
};
const OBJETS_MASSE = [
  ['Une pomme pèse 150 …', 'g', 'Une pomme est légère : on la pèse en grammes.'],
  ['Un sac de pommes de terre pèse 5 …', 'kg', 'Un gros sac est lourd : on le pèse en kilogrammes.'],
  ['Un bébé qui vient de naître pèse 3 …', 'kg', 'Un bébé se pèse en kilogrammes.'],
  ['Une tablette de chocolat pèse 100 …', 'g', 'Une tablette est légère : on la pèse en grammes.'],
  ['Un éléphant pèse 5 000 …', 'kg', 'Un éléphant est très lourd : on le pèse en kilogrammes (5 000 kg, c\'est 5 tonnes !).'],
  ['Une lettre pèse 20 …', 'g', 'Une lettre est très légère : on la pèse en grammes.'],
  ['Un chat pèse 4 …', 'kg', 'On pèse un chat en kilogrammes.'],
];
const OBJETS_CONT = [
  ['Une bouteille d\'eau contient 1 …', 'L', 'Une grande bouteille contient un litre.'],
  ['Une baignoire contient 150 …', 'L', 'Une baignoire contient beaucoup d\'eau : on compte en litres.'],
  ['Un verre contient 20 …', 'cL', 'Un verre contient peu d\'eau : on compte en centilitres (100 cL = 1 L).'],
  ['Une canette contient 33 …', 'cL', 'Une canette contient 33 centilitres, un tiers de litre.'],
  ['Un seau contient 10 …', 'L', 'Un seau contient plusieurs litres.'],
  ['Une petite bouteille de jus de fruits contient 25 …', 'cL', 'Une petite bouteille contient 25 centilitres, un quart de litre.'],
];
GEN.masse = (p) => {
  const notion = 'Les masses et les contenances';
  const type = p < 0.5 ? pick([0, 1]) : pick([0, 1, 2, 2]);
  if (type === 0) return questionUnite(OBJETS_MASSE, ['g', 'kg'], notion);
  if (type === 1) return questionUnite(OBJETS_CONT, p < 0.3 ? ['L', 'cL'] : ['L', 'cL'], notion);
  const a = rnd(2, 9), c = pick([100, 250, 500, 750]);
  if (Math.random() < 0.08) return { enonce: 'Qu\'est-ce qui est le <strong>plus lourd</strong> : 1 kg de plumes ou 1 kg de pierres ?', choix: ['1 kg de plumes', '1 kg de pierres', 'les deux pèsent autant'].map((v) => ({ v, html: v })), bonne: 'les deux pèsent autant', rep: 'ils pèsent autant', notion,
    explication: 'Attention au piège ! 1 kg, c\'est toujours 1 kg : <strong>les deux pèsent autant</strong>. Il faut seulement beaucoup plus de plumes que de pierres pour faire 1 kg.' };
  return questionConversion(pick([
    { q: `${a} kg = … g`, r: a * 1000, u: 'g', e: `1 kg = 1 000 g, donc ${a} kg = ${a} × 1 000 g = <strong>${fmtN(a * 1000)} g</strong>.` },
    { q: `${fmtN(a * 1000)} g = … kg`, r: a, u: 'kg', e: `1 000 g = 1 kg, donc ${fmtN(a * 1000)} g = <strong>${a} kg</strong>.` },
    { q: `1 kg ${c} g = … g`, r: 1000 + c, u: 'g', e: `1 kg = 1 000 g, donc 1 kg ${c} g = 1 000 + ${c} = <strong>${fmtN(1000 + c)} g</strong>.` },
    { q: `${a} L = … cL`, r: a * 100, u: 'cL', e: `1 L = 100 cL, donc ${a} L = ${a} × 100 cL = <strong>${a * 100} cL</strong>.` },
    { q: `${a * 100} cL = … L`, r: a, u: 'L', e: `100 cL = 1 L, donc ${a * 100} cL = <strong>${a} L</strong>.` },
  ]), notion);
};

/* --- La monnaie --- */
GEN.monnaie = (p) => {
  const notion = 'La monnaie';
  if (p >= 0.65 && Math.random() < 0.5) {
    const prix = p < 0.85 ? rnd(2, 18) * 100 : rnd(4, 35) * 100 + pick([20, 50, 80]), billet = prix < 500 ? 500 : prix < 1000 ? 1000 : prix < 2000 ? 2000 : 5000, r = billet - prix;
    const obj = pick(['un livre', 'un ballon', 'une boîte de crayons', 'un jeu de cartes', 'un cerf-volant']);
    return { enonce: `${capitalize(obj)} coûte <strong>${fmtEuros(prix)}</strong>. Tu paies avec un billet de <strong>${billet / 100} €</strong>. Combien te rend-on ?`, saisie: { type: 'nombre', bonne: r / 100, unite: '€' }, rep: fmtEuros(r), notion,
      explication: `On cherche ce qui manque pour aller de ${fmtEuros(prix)} à ${billet / 100} € : ${billet / 100} − ${fmtN(prix / 100, prix % 100 ? 2 : undefined)} = ${fmtN(r / 100, r % 100 ? 2 : undefined)}. On te rend <strong>${fmtEuros(r)}</strong>.${prix % 100 ? ` Astuce : on complète d'abord jusqu'à l'euro suivant (${100 - (prix % 100)} c), puis jusqu'au billet.` : ''}` };
  }
  const avecCentimes = p >= 0.45;
  const billets = [], pieces = [];
  const nb = p < 0.25 ? rnd(2, 3) : rnd(3, 5);
  for (let i = 0; i < nb; i += 1) {
    if (Math.random() < 0.4) billets.push(pick([500, 1000, 2000])); else pieces.push(pick(avecCentimes ? [100, 200, 50, 20, 10, 5] : [100, 200]));
  }
  if (!billets.length && !pieces.length) pieces.push(200);
  billets.sort((a, b) => b - a); pieces.sort((a, b) => b - a);
  const tous = [...billets, ...pieces], total = tous.reduce((t, v) => t + v, 0);
  const tb = billets.reduce((t, v) => t + v, 0), te = pieces.filter((v) => v >= 100).reduce((t, v) => t + v, 0), tc = pieces.filter((v) => v < 100).reduce((t, v) => t + v, 0);
  const etapes = [];
  if (billets.length) etapes.push(`les billets : ${billets.map((v) => v / 100).join(' + ')} = ${tb / 100} €`);
  if (te) etapes.push(`les pièces en euros : ${pieces.filter((v) => v >= 100).map((v) => v / 100).join(' + ')} = ${te / 100} €`);
  if (tc) etapes.push(`les centimes : ${pieces.filter((v) => v < 100).join(' + ')} = ${tc} c${tc >= 100 ? `, c'est-à-dire ${fmtEuros(tc)}` : ''}`);
  return { enonce: 'Combien d\'argent y a-t-il en tout ?', figure: figMonnaie(tous), saisie: { type: 'nombre', bonne: total / 100, unite: '€' }, rep: fmtEuros(total), notion,
    explication: `On compte d'abord ${etapes.join(' ; puis ')}. En tout : <strong>${fmtEuros(total)}</strong>.${tc ? ' Souviens-toi : 100 centimes font 1 euro.' : ''}` };
};

/* --- Le périmètre --- */
GEN.perim = (p) => {
  const notion = 'Le périmètre';
  const type = p < 0.3 ? pick(['carre', 'rectangle']) : p < 0.7 ? pick(['rectangle', 'triangle', 'carre', 'polygone']) : pick(['triangle', 'L', 'polygone', 'inverse']);
  let P, L;
  if (type === 'carre' || type === 'inverse') {
    const c = rnd(2, 9), k = 150; P = centre([[0, 0], [k, 0], [k, k], [0, k]], 320, 240);
    if (type === 'inverse') return { enonce: `Un carré a un périmètre de <strong>${4 * c} cm</strong>. Combien mesure un de ses côtés ?`, figure: figPolygone(P, [null, null, null, null], { droits: [0, 1, 2, 3] }), saisie: { type: 'nombre', bonne: c, unite: 'cm' }, rep: `${c} centimètres`, notion,
      explication: `Les 4 côtés d'un carré ont la même longueur. On cherche 4 × … = ${4 * c} : 4 × ${c} = ${4 * c}. Un côté mesure <strong>${c} cm</strong>.` };
    return { enonce: 'Quel est le <strong>périmètre</strong> de ce carré ?', figure: figPolygone(P, [`${c} cm`, null, null, null], { droits: [0, 1, 2, 3] }), saisie: { type: 'nombre', bonne: 4 * c, unite: 'cm' }, rep: `${4 * c} centimètres`, notion,
      explication: `Les 4 côtés d'un carré ont la même longueur, ${c} cm. Le périmètre : ${c} + ${c} + ${c} + ${c} = <strong>${4 * c} cm</strong>. On peut aussi calculer 4 × ${c} = ${4 * c}.` };
  }
  if (type === 'rectangle') {
    const a = rnd(4, 10), b = rnd(2, a - 1), k = Math.min(240 / a, 160 / b); P = centre([[0, 0], [a * k, 0], [a * k, b * k], [0, b * k]], 320, 240);
    return { enonce: 'Quel est le <strong>périmètre</strong> de ce rectangle ?', figure: figPolygone(P, [`${a} cm`, `${b} cm`, null, null], { droits: [0, 1, 2, 3] }), saisie: { type: 'nombre', bonne: 2 * (a + b), unite: 'cm' }, rep: `${2 * (a + b)} centimètres`, notion,
      explication: `Un rectangle a deux longueurs de ${a} cm et deux largeurs de ${b} cm. Le périmètre : ${a} + ${b} + ${a} + ${b} = <strong>${2 * (a + b)} cm</strong>.` };
  }
  if (type === 'triangle') {
    let a, b, c; do { a = rnd(3, 9); b = rnd(3, 9); c = rnd(4, 9); } while (a + b <= c + 1 || a + c <= b + 1 || b + c <= a + 1);
    P = centre(pointsTriangle(a, b, c, 230 / Math.max(a, b, c)), 320, 240); L = [`${c} cm`, `${a} cm`, `${b} cm`];
    return { enonce: 'Quel est le <strong>périmètre</strong> de ce triangle ?', figure: figPolygone(P, L), saisie: { type: 'nombre', bonne: a + b + c, unite: 'cm' }, rep: `${a + b + c} centimètres`, notion,
      explication: `On additionne les longueurs des 3 côtés : ${c} + ${a} + ${b} = <strong>${a + b + c} cm</strong>.` };
  }
  if (type === 'polygone') {
    const n = pick([5, 6]), c = rnd(2, 6), R = 85;
    P = Array.from({ length: n }, (_, i) => [160 + R * Math.cos((2 * Math.PI * i) / n - Math.PI / 2), 120 + R * Math.sin((2 * Math.PI * i) / n - Math.PI / 2)]);
    return { enonce: `Les ${n} côtés de ce polygone ont tous la même longueur. Quel est son <strong>périmètre</strong> ?`, figure: figPolygone(P, [`${c} cm`, ...Array(n - 1).fill(null)]), saisie: { type: 'nombre', bonne: n * c, unite: 'cm' }, rep: `${n * c} centimètres`, notion,
      explication: `Il a ${n} côtés de ${c} cm : ${Array(n).fill(c).join(' + ')} = <strong>${n * c} cm</strong>, c'est-à-dire ${n} × ${c}.` };
  }
  /* une figure en L : six côtés */
  const a = rnd(5, 8), b = rnd(4, 6), c = rnd(2, a - 2), d = rnd(2, b - 2), e = Math.min(240 / a, 170 / b);
  P = centre([[0, 0], [c * e, 0], [c * e, (b - d) * e], [a * e, (b - d) * e], [a * e, b * e], [0, b * e]], 320, 240);
  L = [`${c} cm`, `${b - d} cm`, `${a - c} cm`, `${d} cm`, `${a} cm`, `${b} cm`];
  const t = c + (b - d) + (a - c) + d + a + b;
  return { enonce: 'Quel est le <strong>périmètre</strong> de cette figure ?', figure: figPolygone(P, L, { droits: [0, 1, 3, 4, 5] }), saisie: { type: 'nombre', bonne: t, unite: 'cm' }, rep: `${t} centimètres`, notion,
    explication: `On fait le tour de la figure en additionnant ses 6 côtés : ${c} + ${b - d} + ${a - c} + ${d} + ${a} + ${b} = <strong>${t} cm</strong>. Astuce : coche chaque côté au crayon quand tu l'as compté.` };
};


/* --- Reconnaître les figures planes --- */
const FIGURES = {
  'un carré': '4 côtés de <strong>même longueur</strong> et 4 <strong>angles droits</strong>',
  'un rectangle': '4 côtés, 4 <strong>angles droits</strong>, et les côtés opposés de même longueur (deux longueurs et deux largeurs)',
  'un losange': '4 côtés de <strong>même longueur</strong>, mais ses angles ne sont pas droits',
  'un triangle': '3 côtés et 3 sommets',
  'un triangle rectangle': '3 côtés, dont deux forment un <strong>angle droit</strong>',
  'un cercle': 'une ligne courbe et fermée ; tous ses points sont à la même distance du centre',
  'un pentagone': '5 côtés',
  'un hexagone': '6 côtés',
};
GEN.figures = (p) => {
  const notion = 'Les figures planes';
  const noms = p < 0.4 ? ['un carré', 'un rectangle', 'un triangle', 'un cercle'] : p < 0.75 ? ['un carré', 'un rectangle', 'un losange', 'un triangle', 'un triangle rectangle', 'un cercle'] : Object.keys(FIGURES);
  const nom = pick(noms), rot = rnd(-14, 14), W = 320, H = 240;
  let P, droits = [], dessin;
  if (nom === 'un carré') { const c = rnd(90, 140); P = [[0, 0], [c, 0], [c, c], [0, c]]; }
  else if (nom === 'un rectangle') { const a = rnd(160, 220), b = Math.round(a / (1.7 + Math.random())); P = [[0, 0], [a, 0], [a, b], [0, b]]; }
  else if (nom === 'un losange') { const d1 = rnd(170, 220), d2 = Math.round(d1 * (0.45 + Math.random() * 0.2)); P = [[d1 / 2, 0], [d1, d2 / 2], [d1 / 2, d2], [0, d2 / 2]]; if (Math.random() < 0.5) P = P.map(([x, y]) => [y, x]); }
  else if (nom === 'un triangle') { let a, b, c; do { a = rnd(5, 9); b = rnd(5, 9); c = rnd(6, 10); } while (a + b <= c + 2 || Math.abs(a * a + b * b - c * c) < 10 || Math.abs(a * a + c * c - b * b) < 10 || Math.abs(b * b + c * c - a * a) < 10); P = pointsTriangle(a, b, c, 20); }
  else if (nom === 'un triangle rectangle') { const a = rnd(120, 200), b = rnd(90, 150); P = [[0, 0], [0, b], [a, b]]; if (Math.random() < 0.5) P = [[a, 0], [a, b], [0, b]]; droits = [1]; }
  else if (nom === 'un pentagone' || nom === 'un hexagone') { const n = nom === 'un pentagone' ? 5 : 6, R = 90; P = Array.from({ length: n }, (_, i) => { const r = R * (0.85 + Math.random() * 0.25); return [r * Math.cos((2 * Math.PI * i) / n), r * Math.sin((2 * Math.PI * i) / n)]; }); }
  if (nom === 'un cercle') dessin = svgArdoise(W, H, `<circle cx="160" cy="120" r="${rnd(70, 95)}" fill="rgba(255,255,255,.06)" stroke="${CRAIE}" stroke-width="3.5"/>`, 'Une figure');
  else { P = centre(tourne(P, rot, 0, 0), W, H); dessin = figPolygone(P, null, { droits }); }
  const aussi = nom === 'un carré' ? ['un rectangle', 'un losange'] : nom === 'un triangle rectangle' ? ['un triangle'] : [];
  let options = [nom, ...aussi.filter((x) => noms.includes(x))];
  shuffle(noms).forEach((x) => { if (options.length < 4 && !options.includes(x)) options.push(x); });
  const precis = nom === 'un carré' ? ' Un carré est aussi un rectangle (il a 4 angles droits) et un losange (il a 4 côtés égaux) : c\'est un rectangle et un losange <em>particulier</em>, alors on dit « carré », le nom le plus précis.'
    : nom === 'un triangle rectangle' ? ' C\'est bien un triangle, mais un triangle particulier : il a un angle droit. On dit « triangle rectangle », le nom le plus précis.' : '';
  return { enonce: 'Quel est le nom de cette figure ?', figure: dessin, choix: shuffle(options).map((v) => ({ v, html: capitalize(v) })), bonne: nom, aussi: aussi.filter((x) => noms.includes(x)), rep: nom, notion,
    explication: `C'est <strong>${nom}</strong> : ${FIGURES[nom]}.${precis}` };
};

/* --- Les solides --- */
const SOLIDES = {
  cube: { nom: 'un cube', e: '6 faces, qui sont toutes des <strong>carrés</strong> de même taille, 8 sommets et 12 arêtes', faces: 6, sommets: 8, roule: false },
  pave: { nom: 'un pavé droit', e: '6 faces, qui sont des <strong>rectangles</strong> (comme une boîte à chaussures), 8 sommets et 12 arêtes', faces: 6, sommets: 8, roule: false },
  boule: { nom: 'une boule', e: 'elle est toute ronde, sans face plate ni sommet', roule: true },
  cylindre: { nom: 'un cylindre', e: 'deux faces plates qui sont des <strong>disques</strong>, et une face courbe (comme une boîte de conserve)', roule: true },
  cone: { nom: 'un cône', e: 'une face plate qui est un <strong>disque</strong>, une face courbe et une pointe (comme un cornet de glace)', roule: true },
  pyramide: { nom: 'une pyramide', e: 'une base (ici un carré), des faces <strong>triangulaires</strong> qui se rejoignent en un sommet ; celle-ci a 5 faces et 5 sommets', faces: 5, sommets: 5, roule: false },
};
GEN.solides = (p) => {
  const notion = 'Les solides';
  const k = pick(Object.keys(SOLIDES)), S = SOLIDES[k];
  if (p >= 0.55 && Math.random() < 0.55) {
    if (S.faces && Math.random() < 0.6) {
      const quoi = Math.random() < 0.6 ? 'faces' : 'sommets', r = S[quoi];
      return { enonce: `Combien ce solide a-t-il de <strong>${quoi}</strong> ?`, figure: figSolide(k), saisie: { type: 'nombre', bonne: r, unite: quoi }, rep: `${r} ${quoi}`, notion,
        explication: `C'est ${S.nom} : ${S.e}. Il a donc <strong>${r} ${quoi}</strong>. N'oublie pas les ${quoi} cachés derrière (les traits en pointillés).` };
    }
    return { enonce: 'Ce solide peut-il <strong>rouler</strong> ?', figure: figSolide(k), choix: [{ v: 'oui', html: 'Oui, il peut rouler' }, { v: 'non', html: 'Non, il ne peut pas rouler' }], bonne: S.roule ? 'oui' : 'non', rep: S.roule ? 'oui' : 'non', notion,
      explication: `C'est ${S.nom} : ${S.e}. ${S.roule ? 'Il a une face <strong>courbe</strong> : il <strong>peut rouler</strong>.' : 'Toutes ses faces sont <strong>plates</strong> : il <strong>ne peut pas rouler</strong>, il glisse.'}` };
  }
  return { enonce: 'Quel est le nom de ce solide ?', figure: figSolide(k), choix: Object.values(SOLIDES).map((x) => ({ v: x.nom, html: capitalize(x.nom) })), bonne: S.nom, rep: S.nom, notion,
    explication: `C'est <strong>${S.nom}</strong> : ${S.e}.` };
};

/* --- L'angle droit --- */
GEN.angle = (p) => {
  const notion = 'L\'angle droit';
  const rot = rnd(0, 359);
  if (p >= 0.7 && Math.random() < 0.4) {
    const F = pick([['un carré', 4], ['un rectangle', 4], ['un triangle rectangle', 1]]);
    return { enonce: `Combien d'<strong>angles droits</strong> a ${F[0]} ?`, saisie: { type: 'nombre', bonne: F[1], unite: `angle${F[1] > 1 ? 's' : ''} droit${F[1] > 1 ? 's' : ''}` }, rep: String(F[1]), notion,
      explication: F[1] === 4 ? `${capitalize(F[0])} a <strong>4 angles droits</strong>, un à chaque coin : on peut y poser le coin de l'équerre.` : 'Un triangle rectangle a <strong>1 angle droit</strong> : c\'est ce qui lui donne son nom.' };
  }
  const trois = p >= 0.35;
  const r = Math.random();
  const deg = r < 0.4 ? 90 : r < 0.7 ? (trois ? rnd(35, 72) : rnd(25, 55)) : (trois ? rnd(110, 150) : rnd(125, 160));
  const v = deg === 90 ? 'droit' : deg < 90 ? 'petit' : 'grand';
  const choix = trois ? [{ v: 'droit', html: 'C\'est un angle droit' }, { v: 'petit', html: 'Il est plus petit qu\'un angle droit' }, { v: 'grand', html: 'Il est plus grand qu\'un angle droit' }]
    : [{ v: 'droit', html: 'C\'est un angle droit' }, { v: 'pas', html: 'Ce n\'est pas un angle droit' }];
  const bonne = trois || v === 'droit' ? v : 'pas';
  return { enonce: 'Est-ce un <strong>angle droit</strong> ?', figure: figAngle(deg, rot, false), choix, bonne, rep: v === 'droit' ? 'un angle droit' : v === 'petit' ? 'plus petit qu\'un angle droit' : 'plus grand qu\'un angle droit', notion,
    figureCorrection: figAngle(deg, rot, true),
    explication: `On pose le coin de l'équerre (en bleu) sur le sommet de l'angle, un côté le long d'un des traits. ${v === 'droit' ? 'L\'autre trait suit exactement l\'équerre : c\'est un <strong>angle droit</strong>.' : v === 'petit' ? 'L\'autre trait passe à l\'intérieur de l\'équerre : l\'angle est plus fermé, il est <strong>plus petit qu\'un angle droit</strong>.' : 'L\'autre trait passe à l\'extérieur de l\'équerre : l\'angle est plus ouvert, il est <strong>plus grand qu\'un angle droit</strong>.'}` };
};

/* --- La symétrie : la droite est-elle un axe de symétrie ? --- */
GEN.sym = (p) => {
  const notion = 'La symétrie';
  const horiz = p >= 0.5 && Math.random() < 0.4;
  const nc = horiz ? 7 : 8, nl = horiz ? 8 : 6, demi = horiz ? nl / 2 : nc / 2;
  const cases = new Set(), nbCases = p < 0.4 ? rnd(4, 5) : rnd(6, 8);
  /* une forme d'un seul tenant, collée à l'axe */
  let c0 = horiz ? [rnd(1, nc - 2), demi - 1] : [demi - 1, rnd(1, nl - 2)];
  cases.add(c0.join(','));
  while (cases.size < nbCases) {
    const [c, l] = pick([...cases]).split(',').map(Number), [dc, dl] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
    const C = c + dc, L = l + dl;
    if (C >= 0 && L >= 0 && (horiz ? L < demi && C < nc : C < demi && L < nl)) cases.add(`${C},${L}`);
  }
  const gauche = [...cases].map((k) => k.split(',').map(Number));
  let droite = gauche.map(([c, l]) => (horiz ? [c, nl - 1 - l] : [nc - 1 - c, l]));
  const oui = Math.random() < 0.5;
  let erreurs = [];
  if (!oui) {
    const k = rnd(0, droite.length - 1), [c, l] = droite[k];
    const autour = (horiz ? [[c + 1, l], [c - 1, l], [c, l + 1]] : [[c, l + 1], [c, l - 1], [c + 1, l]]).filter(([x, y]) => x >= 0 && y >= 0 && x < nc && y < nl && (horiz ? y >= demi : x >= demi) && !droite.some(([u, v]) => u === x && v === y));
    if (autour.length) { droite[k] = pick(autour); erreurs = [droite[k], horiz ? [c, l] : [c, l]]; }
    else { droite.splice(k, 1); erreurs = [[c, l]]; }
  }
  const toutes = [...gauche.map(([c, l]) => [c, l, JAUNE]), ...droite.map(([c, l]) => [c, l, JAUNE])];
  const o = horiz ? { axeH: demi } : { axeV: demi };
  return { enonce: 'La droite en pointillés est-elle un <strong>axe de symétrie</strong> de cette figure ?', figure: figQuadrillage(nc, nl, toutes, o),
    choix: [{ v: 'oui', html: 'Oui, c\'est un axe de symétrie' }, { v: 'non', html: 'Non, ce n\'est pas un axe de symétrie' }], bonne: oui ? 'oui' : 'non', rep: oui ? 'oui' : 'non', notion,
    figureCorrection: oui ? null : figQuadrillage(nc, nl, toutes, { ...o, erreurs }),
    explication: oui ? 'Si l\'on plie le long de la droite, chaque case coloriée retombe exactement sur une case coloriée de l\'autre côté, à la même distance de l\'axe : <strong>c\'est un axe de symétrie</strong>.'
      : 'Si l\'on plie le long de la droite, les deux moitiés ne se recouvrent pas : les cases entourées en rouge montrent où se trouve l\'erreur : une case n\'a pas sa jumelle de l\'autre côté. <strong>Ce n\'est pas un axe de symétrie</strong>. Compte les cases de chaque côté de l\'axe pour vérifier.' };
};

/* --- Le cercle et les instruments --- */
GEN.cercle = (p) => {
  const notion = 'Le cercle et les instruments';
  const type = p < 0.35 ? pick([0, 2]) : pick([0, 1, 1, 2]);
  if (type === 0) {
    const el = pick(['centre', 'rayon', 'diametre']), noms = { centre: 'le centre', rayon: 'un rayon', diametre: 'un diamètre' };
    return { enonce: 'Comment s\'appelle ce qui est dessiné en <strong style="color:#c79a00">jaune</strong> ?', figure: figCercle(el, rnd(0, 179)), choix: Object.entries(noms).map(([v, h]) => ({ v, html: capitalize(h) })), bonne: el, rep: noms[el], notion,
      explication: { centre: 'C\'est <strong>le centre</strong> du cercle : la pointe du compas s\'y pose, et tous les points du cercle sont à la même distance de lui.', rayon: 'C\'est <strong>un rayon</strong> : un segment qui va du centre jusqu\'au cercle. C\'est l\'écartement du compas.', diametre: 'C\'est <strong>un diamètre</strong> : un segment qui traverse le cercle en passant par le centre. Il mesure deux rayons.' }[el] };
  }
  if (type === 1) {
    const r = rnd(2, 9), versD = Math.random() < 0.6;
    return { enonce: versD ? `Le <strong>rayon</strong> d'un cercle mesure <strong>${r} cm</strong>. Combien mesure son <strong>diamètre</strong> ?` : `Le <strong>diamètre</strong> d'un cercle mesure <strong>${2 * r} cm</strong>. Combien mesure son <strong>rayon</strong> ?`,
      figure: figCercle(versD ? 'rayon' : 'diametre', 20), saisie: { type: 'nombre', bonne: versD ? 2 * r : r, unite: 'cm' }, rep: `${versD ? 2 * r : r} centimètres`, notion,
      explication: versD ? `Le diamètre mesure deux rayons : ${r} + ${r} = <strong>${2 * r} cm</strong>.` : `Le rayon est la moitié du diamètre : la moitié de ${2 * r}, c'est <strong>${r} cm</strong>.` };
  }
  const F = pick([
    ['tracer un cercle', 'le compas', 'On trace un cercle avec <strong>le compas</strong> : la pointe se pose au centre, la mine trace le cercle.'],
    ['vérifier qu\'un angle est droit', 'l\'équerre', 'On vérifie un angle droit avec <strong>l\'équerre</strong> : on pose son coin sur le sommet de l\'angle.'],
    ['tracer un trait droit et le mesurer', 'la règle', 'On trace et on mesure un trait droit avec <strong>la règle graduée</strong>.'],
    ['tracer un carré, avec ses angles droits', 'l\'équerre', 'Pour les angles droits du carré, il faut <strong>l\'équerre</strong> (et la règle pour mesurer les côtés).'],
    ['reporter une longueur sans la mesurer', 'le compas', 'On reporte une longueur avec <strong>le compas</strong>, en gardant le même écartement.'],
  ]);
  return { enonce: `Quel instrument faut-il pour <strong>${F[0]}</strong> ?`, choix: Object.keys(INSTRUMENTS).map((v) => ({ v, html: `${INSTRUMENTS[v]} ${capitalize(v)}` })), bonne: F[1], rep: F[1], notion, explication: F[2] };
};

/* --- Se repérer sur un quadrillage --- */
const nomCase = (c, l, nl) => `${'ABCDEFGH'[c]}${nl - l}`;
GEN.repere = (p) => {
  const notion = 'Se repérer sur un quadrillage';
  const n = 5;
  if (p < 0.5 || Math.random() < 0.3) {
    const c = rnd(0, n - 1), l = rnd(0, n - 1), ic = pick(['★', '♥', '☀', '♣']), bonne = nomCase(c, l, n);
    const opts = new Set([bonne]);
    [[c + 1, l], [c - 1, l], [c, l + 1], [c, l - 1], [l, c]].forEach(([x, y]) => { if (opts.size < 4 && x >= 0 && y >= 0 && x < n && y < n) opts.add(nomCase(x, y, n)); });
    while (opts.size < 4) opts.add(nomCase(rnd(0, n - 1), rnd(0, n - 1), n));
    /* 7 déc. 2026 : la voix lisait « trèfle noir » pour un trèfle blanc : elle dit simplement le nom du dessin */
    const icNom = { '★': 'de l\'étoile', '♥': 'du cœur', '☀': 'du soleil', '♣': 'du trèfle' }[ic];
    return { enonce: `Dans quelle case est le dessin <span class="mm-ico-txt">${ic}</span> ?`, voix: `Dans quelle case est le dessin ${icNom} ?`, figure: figQuadrillage(n, n, [], { reperes: true, icones: [[c, l, ic]] }), choix: shuffle([...opts]).map((v) => ({ v, html: v })), bonne, rep: bonne, notion,
      explication: `On descend jusqu'aux lettres : le dessin est dans la colonne <strong>${'ABCDE'[c]}</strong>. On va vers la gauche jusqu'aux nombres : il est sur la ligne <strong>${n - l}</strong>. Sa case est <strong>${bonne}</strong> : d'abord la lettre, puis le nombre.` };
  }
  /* les déplacements du robot */
  let c = rnd(0, n - 1), l = rnd(0, n - 1);
  const depart = nomCase(c, l, n), chemin = [[c, l]], fleches = [], mots = [];
  const nb = p < 0.8 ? 2 : 3;
  const DIR = { '→': [1, 0, 'vers la droite'], '←': [-1, 0, 'vers la gauche'], '↑': [0, -1, 'vers le haut'], '↓': [0, 1, 'vers le bas'] };
  for (let i = 0; i < nb; i += 1) {
    const poss = Object.entries(DIR).filter(([f, [dc, dl]]) => c + dc >= 0 && c + dc < n && l + dl >= 0 && l + dl < n && !fleches.slice(-1).includes({ '→': '←', '←': '→', '↑': '↓', '↓': '↑' }[f]));
    const [f, [dc, dl, m]] = pick(poss); let k = 1;
    while (k < 3 && c + dc * (k + 1) >= 0 && c + dc * (k + 1) < n && l + dl * (k + 1) >= 0 && l + dl * (k + 1) < n && Math.random() < 0.5) k += 1;
    for (let j = 0; j < k; j += 1) { c += dc; l += dl; chemin.push([c, l]); fleches.push(f); }
    mots.push(`${k} case${k > 1 ? 's' : ''} ${m}`);
  }
  const arrivee = nomCase(c, l, n), opts = new Set([arrivee]);
  [[c + 1, l], [c - 1, l], [c, l + 1], [c, l - 1], [chemin[0][0], chemin[0][1]]].forEach(([x, y]) => { if (opts.size < 4 && x >= 0 && y >= 0 && x < n && y < n) opts.add(nomCase(x, y, n)); });
  while (opts.size < 4) opts.add(nomCase(rnd(0, n - 1), rnd(0, n - 1), n));
  return { enonce: `Le robot 🤖 part de la case <strong>${depart}</strong>. Il suit le chemin : <span class="mm-fleches">${fleches.join(' ')}</span>. Sur quelle case arrive-t-il ?`,
    voix: `Le robot part de la case ${depart}. Il avance de ${mots.join(', puis de ')}. Sur quelle case arrive-t-il ?`,
    figure: figQuadrillage(n, n, [], { reperes: true, icones: [[chemin[0][0], chemin[0][1], '🤖']] }), figureCorrection: figQuadrillage(n, n, [], { reperes: true, icones: [[chemin[0][0], chemin[0][1], '🤖'], [c, l, '🏁']], chemin }),
    choix: shuffle([...opts]).map((v) => ({ v, html: v })), bonne: arrivee, rep: arrivee, notion,
    explication: `Chaque flèche fait avancer le robot d'une case : ${mots.join(', puis ')}. Il arrive sur la case <strong>${arrivee}</strong>.` };
};


/* ============================================================
   CM1 – CM2 : NOMBRES ET CALCULS
   p va de 0 (niveau CM1) à 1 (niveau CM2).
   Les décimaux sont calculés en nombres entiers (millièmes), pour éviter les erreurs d'arrondi de l'ordinateur.
   ============================================================ */
/* les grands nombres en lettres : million et milliard sont des noms, ils prennent un s */
function grandEnLettres(n) {
  if (n < 1e6) return enLettres(n);
  const mds = Math.floor(n / 1e9), mns = Math.floor((n % 1e9) / 1e6), reste = n % 1e6;
  const bout = (k, mot) => (k ? `${k === 1 ? 'un' : moins1000(k, false)} ${mot}${k > 1 ? 's' : ''}` : '');
  return [bout(mds, 'milliard'), bout(mns, 'million'), reste ? enLettres(reste) : ''].filter(Boolean).join(' ');
}
const CLASSES_NUM = ['unités', 'dizaines', 'centaines', 'unités de mille', 'dizaines de mille', 'centaines de mille', 'unités de millions', 'dizaines de millions', 'centaines de millions', 'unités de milliards'];
/* un décimal donné en millièmes (entier) → texte « 3,47 » avec le nombre de décimales voulu */
const dec = (milli, places) => fmtN(milli / 1000, places);
const RANG_DEC = ['dixièmes', 'centièmes', 'millièmes'];
function tableauDec(entier, chiffresDec, surligne) {
  const e = String(entier).split(''), noms = ['unités'];
  if (e.length > 1) noms.unshift('dizaines'); if (e.length > 2) noms.unshift('centaines');
  const titres = [...noms, ...RANG_DEC.slice(0, chiffresDec.length)], cases = [...e.slice(-noms.length), ...chiffresDec];
  return `<table class="tab-num"><tr>${titres.map((t, i) => `<th class="${surligne === i ? 'on' : ''}${i === noms.length ? ' virg' : ''}">${t}</th>`).join('')}</tr><tr>${cases.map((c, i) => `<td class="${surligne === i ? 'on' : ''}${i === noms.length ? ' virg' : ''}">${c}</td>`).join('')}</tr></table>`;
}

/* --- Les grands nombres --- */
GEN.cmgrands = (p) => {
  const notion = 'Les grands nombres';
  const grand = p >= 0.5;
  const x = grand ? rnd(1, 9) * 1e9 * (Math.random() < 0.4 ? 1 : 0) + rnd(1000000, 999999999) : rnd(10000, 9999999);
  const type = pick([0, 1, 2]);
  const s = String(x), L = s.length;
  if (type === 0) return { enonce: `Écris ce nombre en chiffres :<br><span class="mm-lettres">${grandEnLettres(x)}</span>`, saisie: { type: 'nombre', bonne: x }, rep: fmtN(x), notion,
    explication: `On l'écrit <strong>${fmtN(x)}</strong>. On écrit les nombres par <strong>classes de trois chiffres</strong> (milliards, millions, mille, unités), séparées par un espace ; une classe incomplète se complète par des 0.`, voix: `Écris ce nombre en chiffres : ${grandEnLettres(x)}.` };
  if (type === 1) {
    const k = rnd(Math.min(3, L - 1), L - 1), c = Number(s[L - 1 - k]);
    return { enonce: `Dans le nombre <strong>${fmtN(x)}</strong>, quel est le <strong>chiffre des ${CLASSES_NUM[k]}</strong> ?`, saisie: { type: 'nombre', bonne: c }, rep: String(c), notion,
      explication: `On compte les rangs à partir de la droite : unités, dizaines, centaines, puis la classe des mille, puis celle des millions. Le chiffre des ${CLASSES_NUM[k]} de ${fmtN(x)} est <strong>${c}</strong>.` };
  }
  /* combien de milliers / de millions en tout (le nombre de…, à ne pas confondre avec le chiffre des…) */
  const unite = x >= 1e7 && Math.random() < 0.5 ? [1e6, 'millions'] : [1000, 'milliers'], r = Math.floor(x / unite[0]);
  return { enonce: `Combien y a-t-il de <strong>${unite[1]}</strong> en tout dans <strong>${fmtN(x)}</strong> ?`, saisie: { type: 'nombre', bonne: r }, rep: fmtN(r), notion,
    explication: `Attention : on ne demande pas le chiffre des ${unite[1]}, mais le <strong>nombre</strong> de ${unite[1]}. On prend tout ce qui est écrit à gauche du rang des ${unite[1] === 'milliers' ? 'unités de mille' : 'unités de millions'}, ce rang compris : il y a <strong>${fmtN(r)} ${unite[1]}</strong> dans ${fmtN(x)}.` };
};

/* --- Les nombres décimaux --- */
GEN.cmdec = (p) => {
  const notion = 'Les nombres décimaux';
  const places = p < 0.4 ? 2 : pick([2, 3]);
  const ent = rnd(0, p < 0.4 ? 20 : 99), decs = Array.from({ length: places }, () => String(rnd(0, 9)));
  if (decs[places - 1] === '0') decs[places - 1] = String(rnd(1, 9));
  const milli = ent * 1000 + Number(decs.join('').padEnd(3, '0')), txtN = dec(milli, places);
  const type = pick(p < 0.3 ? [0, 1, 3] : [0, 1, 2, 3, 4]);
  if (type === 0) {
    const k = rnd(0, places - 1), c = Number(decs[k]);
    return { enonce: `Dans <strong>${txtN}</strong>, quel est le chiffre des <strong>${RANG_DEC[k]}</strong> ?`, saisie: { type: 'nombre', bonne: c }, rep: String(c), notion,
      explication: `Après la virgule viennent les dixièmes, puis les centièmes, puis les millièmes. Dans ${txtN}, le chiffre des ${RANG_DEC[k]} est <strong>${c}</strong>.${tableauDec(ent, decs, String(ent).length > 2 ? 3 + k : String(ent).length + k)}` };
  }
  if (type === 1) {
    /* fraction décimale → nombre décimal */
    const d = places === 2 ? 100 : 1000, num = milli / (1000 / d);
    return { enonce: `Écris sous forme d'un nombre décimal :<br><strong>${fracHtml(fmtN(num), fmtN(d))}</strong>`, saisie: { type: 'nombre', bonne: milli / 1000 }, rep: txtN, notion, voix: `Écris sous forme d'un nombre décimal : ${num} ${d === 100 ? 'centièmes' : 'millièmes'}.`,
      explication: `${fmtN(num)} ${d === 100 ? 'centièmes' : 'millièmes'} : le dernier chiffre est celui des ${d === 100 ? 'centièmes' : 'millièmes'}, donc il y a ${places} chiffres après la virgule : <strong>${txtN}</strong>.` };
  }
  if (type === 2) {
    /* encadrer entre deux entiers */
    return { enonce: `Entre quels nombres entiers consécutifs se trouve <strong>${txtN}</strong> ?`, choix: shuffle([[ent, ent + 1], [ent - 1, ent], [ent + 1, ent + 2], [Number(decs[0]), Number(decs[0]) + 1]].filter(([a], i, T) => a >= 0 && T.findIndex(([b]) => b === a) === i)).map(([a, b]) => ({ v: `${a}-${b}`, html: `entre ${a} et ${b}` })),
      bonne: `${ent}-${ent + 1}`, rep: `entre ${ent} et ${ent + 1}`, notion,
      explication: `La partie entière de ${txtN} est ${ent} (ce qui est avant la virgule). Donc ${ent} &lt; ${txtN} &lt; ${ent + 1}.` };
  }
  /* comparer deux décimaux : le piège « plus de chiffres = plus grand » */
  const piege = Math.random() < 0.6;
  let b;
  if (piege) { const autreDec = String(rnd(10, 99)); b = ent * 1000 + Number(autreDec.padEnd(3, '0')); if (b === milli) b += 10; }
  else b = milli + pick([-1, 1]) * pick([100, 10, 1]) * rnd(1, 3);
  if (b < 0) b = milli + 5;
  const signe = milli < b ? '<' : milli > b ? '>' : '=', placesB = String(b % 1000).padStart(3, '0').replace(/0+$/, '').length || 1;
  const tb = dec(b, Math.max(1, placesB));
  const mots = { '<': 'plus petit que', '>': 'plus grand que', '=': 'égal à' };
  const pa = String(milli % 1000).padStart(3, '0'), pb = String(b % 1000).padStart(3, '0');
  let i = 0; while (pa[i] === pb[i] && i < 2) i += 1;
  return { enonce: `Compare :<br><strong>${txtN}</strong> <span class="mm-trou">…</span> <strong>${tb}</strong>`, choix: ['<', '>', '='].map((v) => ({ v, html: `<span class="mm-signe">${v.replace('<', '&lt;').replace('>', '&gt;')}</span> ${mots[v]}` })), bonne: signe, rep: `« ${mots[signe]} »`, notion,
    voix: `Compare ${txtN} et ${tb}.`,
    explication: Math.floor(milli / 1000) !== Math.floor(b / 1000) ? `On compare d'abord les parties entières : ${Math.floor(milli / 1000)} et ${Math.floor(b / 1000)}. Donc <strong>${txtN} ${signe.replace('<', '&lt;').replace('>', '&gt;')} ${tb}</strong>.`
      : `Les parties entières sont égales (${ent}). On compare ensuite chiffre après chiffre, après la virgule : dixièmes, puis centièmes, puis millièmes. ${signe === '=' ? '' : `Pour les ${RANG_DEC[i]}, ${pa[i]} et ${pb[i]} : `}<strong>${txtN} ${signe.replace('<', '&lt;').replace('>', '&gt;')} ${tb}</strong>.${piege ? ' Attention : ce n\'est pas le nombre qui a le plus de chiffres après la virgule qui est le plus grand ! Astuce : écris les deux nombres avec autant de chiffres après la virgule (on peut ajouter des 0 à droite).' : ''}` };
};

/* --- Les fractions --- */
GEN.cmfrac = (p) => {
  const notion = 'Les fractions';
  const type = pick(p < 0.4 ? [0, 2] : [0, 1, 2, 3]);
  if (type === 0) {
    const d = rnd(2, 10), n = pick([rnd(1, d - 1), d, rnd(d + 1, 3 * d)]);
    const v = n < d ? 'inf' : n === d ? 'egal' : 'sup';
    return { enonce: `La fraction ${fracHtml(n, d)} est-elle plus petite, égale ou plus grande que <strong>1</strong> ?`, choix: [{ v: 'inf', html: 'plus petite que 1' }, { v: 'egal', html: 'égale à 1' }, { v: 'sup', html: 'plus grande que 1' }], bonne: v, rep: { inf: 'plus petite que 1', egal: 'égale à 1', sup: 'plus grande que 1' }[v], notion, voix: `La fraction ${n} sur ${d} est-elle plus petite, égale ou plus grande que 1 ?`,
      explication: `On compare le numérateur (en haut, ${n}) et le dénominateur (en bas, ${d}). ${v === 'inf' ? `${n} &lt; ${d} : on prend moins de parts qu'il n'y en a dans l'unité, la fraction est <strong>plus petite que 1</strong>.` : v === 'egal' ? `${n} = ${d} : on prend toutes les parts de l'unité, la fraction est <strong>égale à 1</strong>.` : `${n} &gt; ${d} : on prend plus de parts qu'il n'y en a dans une unité, la fraction est <strong>plus grande que 1</strong>.`}` };
  }
  if (type === 1) {
    const d = pick([2, 3, 4, 5]), n = rnd(1, d - 1), k = pick([2, 3, 4, 5]);
    return { enonce: `Complète l'égalité :<br><strong>${fracHtml(n, d)} = ${fracHtml('…', d * k)}</strong>`, saisie: { type: 'nombre', bonne: n * k }, rep: String(n * k), notion, voix: `Complète : ${n} sur ${d} égale combien sur ${d * k} ?`,
      explication: `Pour passer de ${d} à ${d * k} parts, on a partagé chaque part en ${k} : on multiplie le dénominateur par ${k}, donc on multiplie aussi le numérateur par ${k}. ${n} × ${k} = <strong>${n * k}</strong> : ${fracHtml(n, d)} = ${fracHtml(n * k, d * k)}.` };
  }
  if (type === 2) {
    const d = pick([2, 3, 4, 5, 10]), n = d === 2 ? 1 : rnd(1, d - 1), q = d * rnd(2, p < 0.4 ? 6 : 12), r = (q / d) * n;
    return { enonce: `Combien font ${fracHtml(n, d)} de <strong>${q}</strong> ?`, saisie: { type: 'nombre', bonne: r }, rep: String(r), notion, voix: `Combien font ${fracMots(n, d)} de ${q} ?`,
      explication: `On partage ${q} en ${d} parts égales : ${q} ÷ ${d} = ${q / d}. Puis on prend ${n} part${n > 1 ? 's' : ''} : ${q / d} × ${n} = <strong>${r}</strong>.` };
  }
  /* fraction décimale ↔ décimal simple */
  const F = pick([[1, 2, 0.5], [1, 4, 0.25], [3, 4, 0.75], [1, 10, 0.1], [1, 5, 0.2], [3, 10, 0.3], [7, 100, 0.07], [3, 2, 1.5], [5, 2, 2.5]]);
  return { enonce: `Écris ${fracHtml(F[0], F[1])} sous forme d'un nombre décimal.`, saisie: { type: 'nombre', bonne: F[2] }, rep: fmtN(F[2]), notion, voix: `Écris ${fracMots(F[0], F[1])} sous forme d'un nombre décimal.`,
    explication: `${fracHtml(F[0], F[1])} = ${F[0]} ÷ ${F[1]} = <strong>${fmtN(F[2])}</strong>.${F[1] === 2 || F[1] === 4 || F[1] === 5 ? ` Astuce : ${fracHtml(F[0], F[1])} = ${fracHtml(F[0] * (100 / F[1]), 100)}, c'est-à-dire ${fmtN(F[2])}.` : ''}` };
};

/* --- Calculer avec les décimaux --- */
GEN.cmcalc = (p) => {
  const notion = 'Calculer avec les décimaux';
  const type = pick(p < 0.35 ? [0, 1, 3] : p < 0.7 ? [0, 1, 2, 3] : [1, 2, 3, 4]);
  if (type === 0 || type === 1) {
    const plus = type === 0;
    /* un décimal avec 1 ou 2 chiffres après la virgule, dont le dernier chiffre n'est pas 0 */
    const tire = (min, max, pl) => { let v = rnd(min, max); if (v % 10 === 0) v += rnd(1, 9); return v * (pl === 1 ? 100 : 10); };
    let pa = pick([1, 2]), pb = pick([1, 2]), a = tire(10, 999, pa), b = tire(10, 899, pb);
    if (!plus && b >= a) { [a, b] = [b, a]; [pa, pb] = [pb, pa]; }
    if (!plus && a === b) a += pa === 1 ? 100 : 10;
    const r = plus ? a + b : a - b, pl = Math.max(pa, pb);
    return { enonce: `Calcule :<br><strong>${dec(a, pa)} ${plus ? '+' : '−'} ${dec(b, pb)} = ?</strong>`, saisie: { type: 'nombre', bonne: r / 1000 }, rep: dec(r, pl), notion, court: `${dec(a, pa)} ${plus ? '+' : '−'} ${dec(b, pb)}`,
      explication: `On pose l'opération en <strong>alignant les virgules</strong> (les unités sous les unités, les dixièmes sous les dixièmes)${pa !== pb ? `, et on complète avec un 0 : ${dec(pa < pb ? a : b, pl)}` : ''}. On calcule comme avec des nombres entiers, puis on place la virgule du résultat sous les autres : <strong>${dec(r, pl)}</strong>.` };
  }
  if (type === 2) {
    const a = rnd(11, 999) * (Math.random() < 0.5 ? 10 : 100), pa = a % 100 ? 2 : 1, k = rnd(2, 9), r = a * k;
    return { enonce: `Calcule :<br><strong>${dec(a, pa)} × ${k} = ?</strong>`, saisie: { type: 'nombre', bonne: r / 1000 }, rep: dec(r, undefined), notion, court: `${dec(a, pa)} × ${k}`,
      explication: `On calcule d'abord sans la virgule : ${fmtN(a / (pa === 2 ? 10 : 100))} × ${k} = ${fmtN(r / (pa === 2 ? 10 : 100))}. ${dec(a, pa)} a ${pa} chiffre${pa > 1 ? 's' : ''} après la virgule, donc le résultat aussi : <strong>${dec(r, undefined)}</strong>.` };
  }
  if (type === 3) {
    const k = pick([10, 100, 1000]), fois = p < 0.4 || Math.random() < 0.55;
    /* pour une division, on part d'un nombre qui garde au plus trois chiffres après la virgule */
    const a = fois ? rnd(11, 9999) * pick([1, 10, 100]) : rnd(11, 9999) * k, pa = a % 1000 ? (a % 100 ? (a % 10 ? 3 : 2) : 1) : 0;
    const r = fois ? a * k : a / k, zeros = String(k).length - 1;
    return { enonce: `Calcule :<br><strong>${dec(a, pa || undefined)} ${fois ? '×' : '÷'} ${fmtN(k)} = ?</strong>`, saisie: { type: 'nombre', bonne: r / 1000 }, rep: fmtN(r / 1000), notion, court: `${dec(a, pa || undefined)} ${fois ? '×' : '÷'} ${k}`,
      explication: `${fois ? 'Multiplier' : 'Diviser'} par ${fmtN(k)}, c'est déplacer chaque chiffre de <strong>${zeros} rang${zeros > 1 ? 's' : ''} vers la ${fois ? 'gauche' : 'droite'}</strong> : on dit souvent que la virgule « se déplace » de ${zeros} rang${zeros > 1 ? 's' : ''} vers la ${fois ? 'droite' : 'gauche'}. ${dec(a, pa || undefined)} ${fois ? '×' : '÷'} ${fmtN(k)} = <strong>${fmtN(r / 1000)}</strong>.` };
  }
  /* CM2 : décimal × décimal */
  const a = rnd(11, 99), b = rnd(2, 99), pa = 1, pb = pick([1, 2]);
  const r = a * b, pr = pa + pb;
  const ta = fmtN(a / 10, 1), tb = fmtN(b / 10 ** pb, pb), tr = fmtN(r / 10 ** pr);
  return { enonce: `Calcule :<br><strong>${ta} × ${tb} = ?</strong>`, saisie: { type: 'nombre', bonne: r / 10 ** pr }, rep: tr, notion, court: `${ta} × ${tb}`,
    explication: `On calcule sans les virgules : ${a} × ${b} = ${r}. On compte les chiffres après la virgule dans les deux nombres : ${pa} + ${pb} = ${pr}. Le résultat en a donc ${pr} : <strong>${tr}</strong>.` };
};

/* --- La division euclidienne --- */
GEN.cmdiv = (p) => {
  const notion = 'La division euclidienne';
  const d = rnd(p < 0.5 ? 3 : 6, p < 0.5 ? 9 : 25), q = rnd(p < 0.5 ? 4 : 12, p < 0.5 ? 25 : 99), r = rnd(0, d - 1), a = d * q + r;
  const type = pick(p < 0.6 ? [0, 1, 2] : [0, 1, 2, 3]);
  const preuve = `${fmtN(a)} = ${d} × ${q} + ${r}, et le reste ${r} est bien plus petit que le diviseur ${d}`;
  if (type === 0) return { enonce: `Dans la division de <strong>${fmtN(a)}</strong> par <strong>${d}</strong>, quel est le <strong>quotient</strong> ?`, saisie: { type: 'nombre', bonne: q }, rep: String(q), notion,
    explication: `On cherche combien de fois ${d} dans ${fmtN(a)} : ${d} × ${q} = ${fmtN(d * q)}, et ${d} × ${q + 1} = ${fmtN(d * (q + 1))} est trop grand. Le quotient est <strong>${q}</strong> : ${preuve}.` };
  if (type === 1) return { enonce: `Dans la division de <strong>${fmtN(a)}</strong> par <strong>${d}</strong>, quel est le <strong>reste</strong> ?`, saisie: { type: 'nombre', bonne: r }, rep: String(r), notion,
    explication: `${d} × ${q} = ${fmtN(d * q)}, et ${fmtN(a)} − ${fmtN(d * q)} = <strong>${r}</strong>. ${capitalize(preuve)}.` };
  if (type === 2) {
    const obj = pick([['œufs', 'boîtes de', 'boîtes pleines'], ['élèves', 'équipes de', 'équipes complètes'], ['bonbons', 'sachets de', 'sachets pleins'], ['photos', 'pages de', 'pages pleines']]);
    return { enonce: `On a <strong>${fmtN(a)} ${obj[0]}</strong>. On fait des ${obj[1]} <strong>${d}</strong>. Combien de ${obj[2]} obtient-on ?`, saisie: { type: 'nombre', bonne: q, unite: obj[2].split(' ')[0] }, rep: String(q), notion,
      explication: `C'est une division euclidienne : ${preuve}. On obtient <strong>${q} ${obj[2]}</strong>${r ? `, et il reste ${r} ${obj[0]}` : ''}.` };
  }
  /* combien de voyages / de tables faut-il : on arrondit au-dessus quand il reste quelque chose */
  const R = r || 1, A = d * q + R;
  return { enonce: `<strong>${fmtN(A)} personnes</strong> doivent traverser le lac. Une barque transporte <strong>${d} personnes</strong>. Combien de voyages faut-il au minimum ?`, saisie: { type: 'nombre', bonne: q + 1, unite: 'voyages' }, rep: String(q + 1), notion,
    explication: `${fmtN(A)} = ${d} × ${q} + ${R} : ${q} voyages pleins, mais il reste ${R} personne${R > 1 ? 's' : ''} sur la rive ! Il faut un voyage de plus : <strong>${q + 1} voyages</strong>. Dans un problème, il faut toujours se demander ce que veut dire le reste.` };
};

/* --- Problèmes du CM --- */
const PROBLEMES_CM = [
  { niv: 0, f: () => { const P = pick(PRENOMS), prix = rnd(12, 45) * 10 + 5, n = rnd(2, 5); return { t: `${P} achète <strong>${n} livres</strong> à <strong>${dec(prix * 10, 2)} €</strong> chacun. Combien paie-t-${il(P)} ?`, r: (prix * n) / 100, u: '€', e: `${n} fois le même prix : ${dec(prix * 10, 2)} × ${n} = <strong>${dec(prix * n * 10, 2)} €</strong>.` }; } },
  { niv: 0, f: () => { const a = rnd(120, 480) * 10, b = rnd(50, 110) * 10; return { t: `Un rouleau contient <strong>${dec(a * 10, 1)} m</strong> de tissu. La couturière en coupe <strong>${dec(b * 10, 1)} m</strong>. Combien en reste-t-il ?`, r: (a - b) / 100, u: 'm', e: `On enlève : ${dec(a * 10, 1)} − ${dec(b * 10, 1)} = <strong>${dec((a - b) * 10, 1)} m</strong>. On aligne bien les virgules.` }; } },
  { niv: 1, f: () => { const n = rnd(3, 8), billet = rnd(4, 9) * 100 + pick([0, 50]); const tot = n * billet; return { t: `Une famille de <strong>${n} personnes</strong> va au cinéma. Une place coûte <strong>${fmtEuros(billet)}</strong>. Elle paie avec un billet de <strong>${tot <= 5000 ? 50 : 100} €</strong>. Combien lui rend-on ?`, r: ((tot <= 5000 ? 5000 : 10000) - tot) / 100, u: '€', e: `Deux étapes. Le prix total : ${n} × ${fmtEuros(billet)} = ${fmtEuros(tot)}. La monnaie : ${tot <= 5000 ? 50 : 100} − ${fmtN(tot / 100, tot % 100 ? 2 : undefined)} = <strong>${fmtEuros((tot <= 5000 ? 5000 : 10000) - tot)}</strong>.` }; } },
  { niv: 1, f: () => { const j = rnd(3, 7), k = rnd(12, 35); return { t: `Un cycliste parcourt <strong>${k} km</strong> par jour pendant <strong>${j} jours</strong>, puis encore <strong>${k + 8} km</strong> le dernier jour. Quelle distance a-t-il parcourue en tout ?`, r: j * k + k + 8, u: 'km', e: `${j} × ${k} = ${j * k} km, puis ${j * k} + ${k + 8} = <strong>${j * k + k + 8} km</strong>.` }; } },
  { niv: 1, f: () => { const pers = rnd(4, 9), part = rnd(6, 15), tot = pers * part; return { t: `<strong>${pers} amis</strong> partagent équitablement une addition de <strong>${tot} €</strong>. Combien paie chacun ?`, r: part, u: '€', e: `On partage en ${pers} parts égales : ${tot} ÷ ${pers} = <strong>${part} €</strong>, car ${pers} × ${part} = ${tot}.` }; } },
  { niv: 2, f: () => { const l = rnd(8, 20), L = l + rnd(3, 12); return { t: `Un jardin rectangulaire mesure <strong>${L} m</strong> de long et <strong>${l} m</strong> de large. On veut l'entourer d'un grillage. Quelle longueur de grillage faut-il ?`, r: 2 * (L + l), u: 'm', e: `Le grillage fait le tour : c'est le périmètre. (${L} + ${l}) × 2 = <strong>${2 * (L + l)} m</strong>.` }; } },
  { niv: 2, f: () => { const prix = rnd(3, 9) * 100 + pick([20, 50, 80]), n = rnd(2, 5), m = rnd(2, 4), prix2 = rnd(1, 4) * 100 + 50; const tot = n * prix + m * prix2; return { t: `Au marché, on achète <strong>${n} kg de cerises</strong> à <strong>${fmtEuros(prix)}</strong> le kilo et <strong>${m} melons</strong> à <strong>${fmtEuros(prix2)}</strong> pièce. Combien paie-t-on ?`, r: tot / 100, u: '€', e: `Cerises : ${n} × ${fmtEuros(prix)} = ${fmtEuros(n * prix)}. Melons : ${m} × ${fmtEuros(prix2)} = ${fmtEuros(m * prix2)}. Total : <strong>${fmtEuros(tot)}</strong>.` }; } },
  { niv: 2, f: () => ({ t: 'Léonard de Vinci est né le 15 avril 1452 et il est mort le 2 mai 1519. À quel âge est-il mort ?', r: 67, u: 'ans', e: 'On cherche l\'écart entre les deux années : 1519 − 1452 = <strong>67</strong>. Il est mort en mai, après son anniversaire d\'avril : il avait donc bien <strong>67 ans</strong>.' }) },
];
GEN.cmpb = (p) => {
  const niv = p < 0.3 ? 0 : p < 0.65 ? 1 : 2;
  const P = pick(PROBLEMES_CM.filter((x) => x.niv === niv)).f();
  return { enonce: `<span class="mm-pb">${P.t}</span>`, saisie: { type: 'nombre', bonne: P.r, unite: P.u }, rep: `${fmtN(P.r)} ${P.u}`, notion: 'Résoudre des problèmes', explication: P.e, court: P.t.replace(/<[^>]+>/g, '').slice(0, 60) + '…' };
};


/* ============================================================
   CM1 – CM2 : GRANDEURS ET MESURES
   ============================================================ */
/* un pavé droit fait de petits cubes, en perspective (pour compter le volume) */
function figCubes(l, w, h) {
  const a = Math.min(34, Math.floor(190 / (l + w * 0.5)), Math.floor(150 / (h + w * 0.4))), dx = a * 0.5, dy = a * 0.4;
  const W = (l + w * 0.5) * a + 40, H = (h + w * 0.4) * a + 40, x0 = 20, y0 = 20 + w * dy;
  let s = '';
  const face = (P, c) => `<polygon points="${pts(P)}" fill="${c}" stroke="${CRAIE}" stroke-width="1.6" stroke-linejoin="round"/>`;
  /* face de devant */
  for (let k = 0; k < h; k += 1) for (let i = 0; i < l; i += 1) { const x = x0 + i * a, y = y0 + (h - 1 - k) * a; s += face([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], 'rgba(255,224,102,.55)'); }
  /* dessus */
  for (let j = 0; j < w; j += 1) for (let i = 0; i < l; i += 1) { const x = x0 + i * a + j * dx, y = y0 - j * dy; s += face([[x, y], [x + a, y], [x + a + dx, y - dy], [x + dx, y - dy]], 'rgba(255,224,102,.85)'); }
  /* côté droit */
  for (let j = 0; j < w; j += 1) for (let k = 0; k < h; k += 1) { const x = x0 + l * a + j * dx, y = y0 + (h - 1 - k) * a - j * dy; s += face([[x, y], [x + dx, y - dy], [x + dx, y - dy + a], [x, y + a]], 'rgba(255,224,102,.35)'); }
  return svgArdoise(Math.max(W, 220), Math.max(H, 160), s, 'Un pavé droit fait de petits cubes');
}
/* une forme d'un seul tenant sur un quadrillage (pour l'aire par pavage) */
function formePavage(nc, nl, n) {
  const C = new Set([`${rnd(2, nc - 3)},${rnd(2, nl - 3)}`]);
  while (C.size < n) { const [c, l] = pick([...C]).split(',').map(Number), [dc, dl] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); const x = c + dc, y = l + dl; if (x >= 0 && y >= 0 && x < nc && y < nl) C.add(`${x},${y}`); }
  const cases = [...C].map((k) => k.split(',').map(Number));
  let per = 0; cases.forEach(([c, l]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dl]) => { if (!C.has(`${c + dc},${l + dl}`)) per += 1; }));
  return { cases, per };
}

/* --- Aire et périmètre --- */
GEN.cmaire = (p) => {
  const notion = 'Aire et périmètre';
  const type = pick(p < 0.4 ? [0, 0, 1, 3] : [0, 1, 2, 3, 4]);
  if (type === 0 || type === 1) {
    const F = formePavage(9, 6, rnd(5, p < 0.4 ? 9 : 13)), aire = type === 0;
    return { enonce: aire ? 'Quelle est l\'<strong>aire</strong> de cette figure, en carreaux ?' : 'Quel est le <strong>périmètre</strong> de cette figure, en côtés de carreau ?', figure: figQuadrillage(9, 6, F.cases.map(([c, l]) => [c, l, JAUNE])),
      saisie: { type: 'nombre', bonne: aire ? F.cases.length : F.per, unite: aire ? 'carreaux' : 'côtés' }, rep: String(aire ? F.cases.length : F.per), notion,
      explication: aire ? `L'<strong>aire</strong>, c'est la place occupée par la figure : on compte les carreaux à l'intérieur. Il y en a <strong>${F.cases.length}</strong>.` : `Le <strong>périmètre</strong>, c'est la longueur du tour : on compte les côtés de carreau sur le bord de la figure, en faisant tout le tour. Il y en a <strong>${F.per}</strong>. Attention : ne confonds pas avec l'aire (${F.cases.length} carreaux).` };
  }
  if (type === 2) {
    const carre = Math.random() < 0.35, a = rnd(3, 12), b = carre ? a : rnd(2, a - 1), k = Math.min(240 / a, 160 / b);
    const P = centre([[0, 0], [a * k, 0], [a * k, b * k], [0, b * k]], 320, 240);
    return { enonce: `Quelle est l'<strong>aire</strong> de ce ${carre ? 'carré' : 'rectangle'} ?`, figure: figPolygone(P, [`${a} cm`, carre ? null : `${b} cm`, null, null], { droits: [0, 1, 2, 3] }), saisie: { type: 'nombre', bonne: a * b, unite: 'cm²' }, rep: `${a * b} centimètres carrés`, notion,
      explication: carre ? `Aire du carré = côté × côté = ${a} × ${a} = <strong>${a * a} cm²</strong>. On peut y ranger ${a * a} carrés de 1 cm de côté.` : `Aire du rectangle = longueur × largeur = ${a} × ${b} = <strong>${a * b} cm²</strong> : ${b} rangées de ${a} carrés de 1 cm de côté.` };
  }
  if (type === 3) {
    const S = pick([
      ['On veut poser une clôture autour du champ.', 'perimetre', 'La clôture fait le tour du champ : c\'est le <strong>périmètre</strong>.'],
      ['On veut savoir combien de carrelage il faut pour couvrir le sol de la cuisine.', 'aire', 'Le carrelage couvre toute la surface du sol : c\'est l\'<strong>aire</strong>.'],
      ['On veut coudre un ruban tout autour d\'une nappe.', 'perimetre', 'Le ruban suit le bord de la nappe : c\'est le <strong>périmètre</strong>.'],
      ['On veut peindre un mur.', 'aire', 'La peinture couvre toute la surface du mur : c\'est l\'<strong>aire</strong>.'],
      ['On veut semer du gazon sur tout le jardin.', 'aire', 'Le gazon couvre toute la surface : c\'est l\'<strong>aire</strong>.'],
      ['On fait le tour du stade en courant.', 'perimetre', 'Faire le tour, c\'est parcourir le <strong>périmètre</strong>.'],
    ]);
    return { enonce: `${S[0]}<br>Faut-il calculer l'<strong>aire</strong> ou le <strong>périmètre</strong> ?`, choix: [{ v: 'aire', html: 'L\'aire (la surface)' }, { v: 'perimetre', html: 'Le périmètre (le tour)' }], bonne: S[1], rep: S[1] === 'aire' ? 'l\'aire' : 'le périmètre', notion, explication: S[2] };
  }
  const F = pick([
    { q: '1 m² = … dm²', r: 100, u: 'dm²', e: 'Un carré de 1 m de côté mesure 10 dm sur 10 dm : on y range 10 × 10 = <strong>100 dm²</strong>.' },
    { q: '1 dm² = … cm²', r: 100, u: 'cm²', e: 'Un carré de 1 dm de côté mesure 10 cm sur 10 cm : 10 × 10 = <strong>100 cm²</strong>.' },
    { q: '3 m² = … dm²', r: 300, u: 'dm²', e: '1 m² = 100 dm², donc 3 m² = <strong>300 dm²</strong>.' },
    { q: '500 cm² = … dm²', r: 5, u: 'dm²', e: '100 cm² = 1 dm², donc 500 cm² = <strong>5 dm²</strong>.' },
  ]);
  return { enonce: `Complète :<br><strong>${F.q.replace('…', '<span class="mm-trou">…</span>')}</strong>`, saisie: { type: 'nombre', bonne: F.r, unite: F.u }, rep: String(F.r), notion, explication: `${F.e} Pour les aires, on passe d'une unité à la suivante en multipliant par 100, et non par 10.`, court: F.q };
};

/* --- Les angles --- */
GEN.cmangle = (p) => {
  const notion = 'Les angles';
  const rot = rnd(0, 300);
  if (p < 0.5 || Math.random() < 0.4) {
    const t = pick(['aigu', 'droit', 'obtus', 'aigu', 'obtus', ...(p >= 0.3 ? ['plat'] : [])]);
    const deg = { aigu: rnd(20, 75), droit: 90, obtus: rnd(105, 165), plat: 180 }[t];
    const choix = ['aigu', 'droit', 'obtus', ...(p >= 0.3 ? ['plat'] : [])];
    return { enonce: 'Quelle est la nature de cet angle ?', figure: figAngle(deg, rot, false), figureCorrection: figAngle(deg, rot, t !== 'plat'), choix: choix.map((v) => ({ v, html: `un angle ${v}` })), bonne: t, rep: `un angle ${t}`, notion,
      explication: { aigu: 'Il est plus fermé que l\'angle droit de l\'équerre (en bleu) : c\'est un <strong>angle aigu</strong> (moins de 90°).', droit: 'Il épouse exactement le coin de l\'équerre : c\'est un <strong>angle droit</strong> (90°).', obtus: 'Il est plus ouvert que l\'angle droit, mais ses côtés ne sont pas dans le prolongement l\'un de l\'autre : c\'est un <strong>angle obtus</strong> (entre 90° et 180°).', plat: 'Ses deux côtés sont dans le prolongement l\'un de l\'autre, comme une ligne droite : c\'est un <strong>angle plat</strong> (180°).' }[t] };
  }
  const deg = pick([30, 45, 60, 90, 120, 135, 150]), opts = new Set([deg]);
  shuffle([30, 45, 60, 90, 120, 135, 150, 180].filter((x) => Math.abs(x - deg) >= 30)).forEach((x) => { if (opts.size < 4) opts.add(x); });
  return { enonce: 'Environ combien de <strong>degrés</strong> mesure cet angle ?', figure: figAngle(deg, rot, false), figureCorrection: figAngle(deg, rot, true), choix: [...opts].sort((a, b) => a - b).map((x) => ({ v: String(x), html: `${x}°` })), bonne: String(deg), rep: `${deg} degrés`, notion,
    explication: `On compare à l'angle droit de l'équerre (en bleu), qui mesure 90°. ${deg < 90 ? `L'angle est plus petit : ${deg === 45 ? 'c\'est la moitié d\'un angle droit' : deg === 30 ? 'c\'est le tiers d\'un angle droit' : 'il fait les deux tiers d\'un angle droit'}, soit <strong>${deg}°</strong>.` : deg === 90 ? 'C\'est exactement un angle droit : <strong>90°</strong>.' : `L'angle dépasse l'angle droit de ${deg - 90}° : il mesure <strong>${deg}°</strong>.`} Pour mesurer précisément, on utilise le <strong>rapporteur</strong>.`, voix: 'Environ combien de degrés mesure cet angle ?' };
};

/* --- La proportionnalité --- */
GEN.cmprop = (p) => {
  const notion = 'La proportionnalité';
  const type = pick(p < 0.4 ? [0, 1] : [0, 1, 2]);
  if (type === 0) {
    const n1 = rnd(2, 5), pu = rnd(2, 9), n2 = n1 + rnd(1, 6), obj = pick([['cahiers', '€', '1 cahier coûte'], ['baguettes', '€', '1 baguette coûte'], ['kg de pommes', '€', '1 kg de pommes coûte'], ['places de cinéma', '€', '1 place de cinéma coûte']]);
    return { enonce: `<span class="mm-pb"><strong>${n1} ${obj[0]}</strong> coûtent <strong>${n1 * pu} ${obj[1]}</strong>. Combien coûtent <strong>${n2} ${obj[0]}</strong> ?</span>`, saisie: { type: 'nombre', bonne: n2 * pu, unite: obj[1] }, rep: `${n2 * pu} euros`, notion,
      explication: `On passe par l'unité : ${obj[2]} ${n1 * pu} ÷ ${n1} = ${pu} €. Donc ${n2} ${obj[0]} coûtent ${n2} × ${pu} = <strong>${n2 * pu} €</strong>.` };
  }
  if (type === 1) {
    const S = pick([
      ['Le prix payé et le nombre de croissants achetés (tous au même prix).', true, 'Deux fois plus de croissants, c\'est deux fois plus cher : c\'est une situation de <strong>proportionnalité</strong>.'],
      ['L\'âge d\'un enfant et sa taille.', false, 'À 2 ans, on ne mesure pas la moitié de sa taille de 4 ans : la taille ne double pas quand l\'âge double. Ce n\'est <strong>pas</strong> une situation de proportionnalité.'],
      ['La quantité de farine et le nombre de crêpes, en suivant la même recette.', true, 'Pour deux fois plus de crêpes, il faut deux fois plus de farine : c\'est de la <strong>proportionnalité</strong>.'],
      ['Le nombre de tours de piste et la distance parcourue.', true, 'Chaque tour fait la même longueur : 3 tours, c\'est 3 fois plus de distance. C\'est de la <strong>proportionnalité</strong>.'],
      ['La pointure de chaussures et l\'âge d\'une personne.', false, 'La pointure ne double pas quand l\'âge double, et elle s\'arrête de grandir : ce n\'est <strong>pas</strong> de la proportionnalité.'],
      ['Le prix d\'un taxi avec une prise en charge de 4 € et la distance.', false, 'À cause des 4 € payés au départ, 2 km ne coûtent pas le double de 1 km : ce n\'est <strong>pas</strong> de la proportionnalité.'],
    ]);
    return { enonce: `Est-ce une situation de <strong>proportionnalité</strong> ?<br><span class="mm-pb">${S[0]}</span>`, choix: [{ v: 'oui', html: 'Oui' }, { v: 'non', html: 'Non' }], bonne: S[1] ? 'oui' : 'non', rep: S[1] ? 'oui' : 'non', notion, explication: S[2] };
  }
  const k = rnd(2, 9), a = rnd(2, 6), b = a + rnd(1, 5), c = b + rnd(2, 6);
  const trou = pick([1, 2]);
  const vals = [a, b, c].map((x) => x * k);
  return { enonce: `Ce tableau est un tableau de <strong>proportionnalité</strong>. Quel nombre manque ?<table class="mm-tab"><tr><td>${a}</td><td>${b}</td><td>${c}</td></tr><tr><td>${vals[0]}</td><td>${trou === 1 ? '<span class="mm-trou">?</span>' : vals[1]}</td><td>${trou === 2 ? '<span class="mm-trou">?</span>' : vals[2]}</td></tr></table>`,
    saisie: { type: 'nombre', bonne: vals[trou] }, rep: String(vals[trou]), notion, voix: `Dans ce tableau de proportionnalité, on passe de la première ligne à la deuxième en multipliant toujours par le même nombre. Quel nombre manque ?`,
    explication: `On passe de la 1re ligne à la 2e en multipliant toujours par le même nombre : ${vals[0]} ÷ ${a} = <strong>${k}</strong>. Donc ${[a, b, c][trou]} × ${k} = <strong>${vals[trou]}</strong>.` };
};

/* --- Pourcentages, échelles, vitesses (CM2) --- */
GEN.cmpct = (p) => {
  const notion = 'Pourcentages, échelles, vitesses';
  const type = pick(p < 0.4 ? [0, 0, 1] : [0, 1, 2]);
  if (type === 0) {
    const pc = pick([50, 25, 10, 75, 20]), base = pc === 25 || pc === 75 ? 4 * rnd(3, 30) : pc === 20 ? 5 * rnd(3, 30) : 10 * rnd(2, 30);
    const r = (base * pc) / 100, mot = { 50: 'la moitié', 25: 'le quart', 10: 'le dixième', 75: 'les trois quarts', 20: 'le cinquième' }[pc];
    return { enonce: `Combien font <strong>${pc} %</strong> de <strong>${base}</strong> ?`, saisie: { type: 'nombre', bonne: r }, rep: fmtN(r), notion, voix: `Combien font ${pc} pour cent de ${base} ?`,
      explication: `${pc} %, c'est ${pc} sur 100, c'est-à-dire <strong>${mot}</strong>. ${capitalize(mot)} de ${base}, c'est <strong>${fmtN(r)}</strong>.` };
  }
  if (type === 1) {
    const ech = pick([[1, 'm', 100], [2, 'm', 200], [1, 'km', 100000]]), cm = rnd(2, 15), r = cm * (ech[1] === 'km' ? 1 : ech[0]);
    return { enonce: `<span class="mm-pb">Sur un plan, <strong>1 cm</strong> représente <strong>${ech[0]} ${ech[1]}</strong> en réalité. Un chemin mesure <strong>${cm} cm</strong> sur le plan. Quelle est sa longueur réelle ?</span>`, saisie: { type: 'nombre', bonne: r, unite: ech[1] }, rep: `${r} ${UNITES_DITES[ech[1]]}`, notion,
      explication: `C'est de la proportionnalité : 1 cm sur le plan pour ${ech[0]} ${ech[1]} en vrai. ${cm} cm sur le plan, c'est ${cm} fois plus : ${cm} × ${ech[0]} = <strong>${r} ${ech[1]}</strong>.` };
  }
  const v = pick([40, 50, 60, 80, 90, 100]), h = pick([2, 3, 4]), demi = Math.random() < 0.4;
  const d = demi ? v / 2 : v * h;
  return { enonce: `<span class="mm-pb">Une voiture roule à la vitesse constante de <strong>${v} km/h</strong>. Quelle distance parcourt-elle en <strong>${demi ? 'une demi-heure' : `${h} heures`}</strong> ?</span>`, saisie: { type: 'nombre', bonne: d, unite: 'km' }, rep: `${d} kilomètres`, notion, voix: `Une voiture roule à ${v} kilomètres par heure. Quelle distance parcourt-elle en ${demi ? 'une demi-heure' : `${h} heures`} ?`,
    explication: `${v} km/h, cela veut dire ${v} km en <strong>1 heure</strong>. ${demi ? `En une demi-heure, c'est la moitié : ${v} ÷ 2 = <strong>${d} km</strong>.` : `En ${h} heures, c'est ${h} fois plus : ${h} × ${v} = <strong>${d} km</strong>.`}` };
};

/* --- Les conversions (toutes les unités) --- */
GEN.cmconv = (p) => {
  const notion = 'Les conversions';
  const fam = pick(['long', 'masse', 'cont', 'duree']);
  const U = { long: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], masse: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], cont: ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL'] };
  if (fam === 'duree') {
    const F = pick([
      { q: '2 h 15 min = … min', r: 135, u: 'min', e: '2 h = 120 min, et 120 + 15 = <strong>135 min</strong>.' },
      { q: '1 h = … s', r: 3600, u: 's', e: '1 h = 60 min et 1 min = 60 s, donc 1 h = 60 × 60 = <strong>3 600 s</strong>.' },
      { q: '2 h 30 min = … min', r: 150, u: 'min', e: '2 h = 120 min, et 120 + 30 = <strong>150 min</strong>.' },
      { q: '1 siècle = … ans', r: 100, u: 'ans', e: 'Un siècle dure <strong>100 ans</strong>.' },
      { q: '3 jours = … h', r: 72, u: 'h', e: '1 jour = 24 h, donc 3 jours = 3 × 24 = <strong>72 h</strong>.' },
    ]);
    return { enonce: `Complète :<br><strong>${F.q.replace('…', '<span class="mm-trou">…</span>')}</strong>`, saisie: { type: 'nombre', bonne: F.r, unite: F.u }, rep: fmtN(F.r), notion, explication: F.e, court: F.q };
  }
  const L = U[fam], i = rnd(0, 5), j = Math.min(6, i + rnd(1, p < 0.5 ? 2 : 3)), versPetit = Math.random() < 0.55;
  const [de, vers] = versPetit ? [i, j] : [j, i];
  const ecart = Math.abs(j - i), facteur = 10 ** ecart;
  let x, r;
  if (versPetit) { x = p < 0.5 ? rnd(2, 40) : rnd(12, 95) / 10; r = Math.round(x * facteur * 1000) / 1000; }
  else { r = p < 0.5 ? rnd(2, 40) : rnd(12, 95) / 10; x = Math.round(r * facteur * 1000) / 1000; }
  return { enonce: `Complète :<br><strong>${fmtN(x)} ${L[de]} = <span class="mm-trou">…</span> ${L[vers]}</strong>`, saisie: { type: 'nombre', bonne: r, unite: L[vers] }, rep: `${fmtN(r)}`, notion, court: `${fmtN(x)} ${L[de]} = … ${L[vers]}`,
    voix: `Complète : ${fmtN(x)} ${L[de]} égale combien de ${L[vers]} ?`,
    explication: `Dans le tableau de conversion, de ${L[de]} à ${L[vers]}, il y a ${ecart} colonne${ecart > 1 ? 's' : ''} : on ${versPetit ? 'multiplie' : 'divise'} par ${fmtN(facteur)}. ${fmtN(x)} ${versPetit ? '×' : '÷'} ${fmtN(facteur)} = <strong>${fmtN(r)} ${L[vers]}</strong>.<table class="tab-num"><tr>${L.map((u, k) => `<th class="${k === de || k === vers ? 'on' : ''}">${u}</th>`).join('')}</tr></table>` };
};

/* --- Le volume du pavé droit (CM2) --- */
GEN.cmvol = (p) => {
  const notion = 'Le volume';
  const l = rnd(2, p < 0.5 ? 4 : 6), w = rnd(1, p < 0.5 ? 3 : 4), h = rnd(1, p < 0.5 ? 3 : 4), V = l * w * h;
  if (p >= 0.6 && Math.random() < 0.4) return { enonce: `Un pavé droit mesure <strong>${l} cm</strong> de long, <strong>${w} cm</strong> de large et <strong>${h} cm</strong> de haut. Quel est son <strong>volume</strong> ?`, saisie: { type: 'nombre', bonne: V, unite: 'cm³' }, rep: `${V} centimètres cubes`, notion,
    explication: `Volume du pavé droit = longueur × largeur × hauteur = ${l} × ${w} × ${h} = <strong>${V} cm³</strong>. On pourrait y ranger ${V} petits cubes de 1 cm de côté.` };
  return { enonce: 'Ce pavé est fait de petits cubes de 1 cm de côté. Quel est son <strong>volume</strong>, en cm³ ?', figure: figCubes(l, w, h), saisie: { type: 'nombre', bonne: V, unite: 'cm³' }, rep: `${V} centimètres cubes`, notion,
    explication: `On compte par étages. Un étage : ${l} cubes sur la longueur et ${w} rangée${w > 1 ? 's' : ''} vers l'arrière, soit ${l} × ${w} = ${l * w} cubes. Il y a ${h} étage${h > 1 ? 's' : ''} : ${l * w} × ${h} = <strong>${V} cm³</strong>. N'oublie pas les cubes cachés !` };
};


/* ============================================================
   CM1 – CM2 : ESPACE ET GÉOMÉTRIE
   ============================================================ */
/* petits traits de codage sur un côté (côtés de même longueur) */
function codage(A, B, n = 1, c = ROSE) {
  const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, nx = -uy, ny = ux;
  let s = '';
  for (let i = 0; i < n; i += 1) { const o = (i - (n - 1) / 2) * 6; s += `<line x1="${mx + ux * o - nx * 8}" y1="${my + uy * o - ny * 8}" x2="${mx + ux * o + nx * 8}" y2="${my + uy * o + ny * 8}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`; }
  return s;
}
/* deux droites : perpendiculaires, parallèles ou sécantes */
function figDroites(type, rot) {
  const C = [160, 115], L = 150, d = (a, o = [0, 0]) => { const r = (a * Math.PI) / 180; return [[C[0] + o[0] - L * Math.cos(r), C[1] + o[1] + L * Math.sin(r)], [C[0] + o[0] + L * Math.cos(r), C[1] + o[1] - L * Math.sin(r)]]; };
  let D1, D2, extra = '';
  if (type === 'paralleles') { const r = ((rot + 90) * Math.PI) / 180, e = 42; D1 = d(rot, [Math.cos(r) * e, -Math.sin(r) * e]); D2 = d(rot, [-Math.cos(r) * e, Math.sin(r) * e]); }
  else {
    const ang = type === 'perpendiculaires' ? 90 : pick([35, 55, 65, 120, 140]);
    D1 = d(rot); D2 = d(rot + ang);
    if (type === 'perpendiculaires') extra = marqueDroit(D1[1], C, D2[1], 14, JAUNE);
  }
  const ligne = (D, c) => `<line x1="${D[0][0]}" y1="${D[0][1]}" x2="${D[1][0]}" y2="${D[1][1]}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`;
  return svgArdoise(320, 230, `<clipPath id="cl-d"><rect x="6" y="6" width="308" height="218" rx="8"/></clipPath><g clip-path="url(#cl-d)">${ligne(D1, CRAIE)}${ligne(D2, BLEU)}${extra}</g>`, 'Deux droites');
}

/* --- Droites perpendiculaires et parallèles --- */
GEN.cmdroites = (p) => {
  const notion = 'Droites perpendiculaires et parallèles';
  if (p >= 0.6 && Math.random() < 0.4) {
    const F = pick([
      ['Quel instrument est-ce que j\'utilise pour tracer une droite <strong>perpendiculaire</strong> à une autre ?', 'l\'équerre', 'On pose un côté de l\'angle droit de <strong>l\'équerre</strong> sur la droite, et on trace le long de l\'autre côté.'],
      ['Quel instrument est-ce que je peux utiliser pour vérifier que deux droites sont <strong>parallèles</strong> ?', 'l\'équerre', 'Avec <strong>l\'équerre</strong> (et la règle), on vérifie que l\'écart entre les deux droites reste le même : elles sont perpendiculaires à une même troisième droite.'],
      ['Quel instrument est-ce que j\'utilise pour reporter une longueur sans la mesurer ?', 'le compas', 'On prend la longueur avec l\'écartement du <strong>compas</strong>, et on la reporte ailleurs.'],
    ]);
    return { enonce: F[0], choix: Object.keys(INSTRUMENTS).map((v) => ({ v, html: `${INSTRUMENTS[v]} ${capitalize(v)}` })), bonne: F[1], rep: F[1], notion, explication: F[2] };
  }
  const type = pick(['perpendiculaires', 'paralleles', 'secantes']), rot = rnd(-40, 40);
  const noms = { perpendiculaires: 'Elles sont perpendiculaires', paralleles: 'Elles sont parallèles', secantes: 'Elles sont sécantes, mais pas perpendiculaires' };
  return { enonce: 'Comment sont ces deux droites ?', figure: figDroites(type, rot), choix: Object.entries(noms).map(([v, html]) => ({ v, html })), bonne: type, rep: { perpendiculaires: 'perpendiculaires', paralleles: 'parallèles', secantes: 'sécantes' }[type], notion,
    explication: { perpendiculaires: 'Elles se coupent en formant un <strong>angle droit</strong> (le petit carré jaune) : elles sont <strong>perpendiculaires</strong>.', paralleles: 'Elles ne se coupent jamais, même si on les prolonge : l\'écart entre elles reste toujours le même. Elles sont <strong>parallèles</strong>.', secantes: 'Elles se coupent, mais l\'angle n\'est pas droit : elles sont <strong>sécantes</strong> (sécant veut dire « qui coupe »), sans être perpendiculaires.' }[type] };
};

/* --- Triangles et quadrilatères particuliers, avec leur codage --- */
const POLY_CM = {
  'un triangle équilatéral': '3 côtés de même longueur (trois traits de codage identiques)',
  'un triangle isocèle': '2 côtés de même longueur',
  'un triangle rectangle': 'un angle droit',
  'un triangle quelconque': 'ni côtés égaux, ni angle droit',
  'un carré': '4 côtés de même longueur et 4 angles droits',
  'un rectangle': '4 angles droits, et ses côtés opposés de même longueur',
  'un losange': '4 côtés de même longueur, sans angle droit',
};
GEN.cmpoly = (p) => {
  const notion = 'Triangles et quadrilatères';
  const tri = Math.random() < 0.55, nom = tri ? pick(['un triangle équilatéral', 'un triangle isocèle', 'un triangle rectangle', 'un triangle quelconque']) : pick(['un carré', 'un rectangle', 'un losange']);
  let P, cod = '', droits = [];
  if (nom === 'un triangle équilatéral') { P = pointsTriangle(6, 6, 6, 30); }
  else if (nom === 'un triangle isocèle') { const b = rnd(4, 6), c = rnd(7, 9); P = pointsTriangle(c, c, b, 24); }
  else if (nom === 'un triangle rectangle') { P = [[0, 0], [0, -rnd(110, 160)], [rnd(140, 200), 0]]; droits = [0]; }
  else if (nom === 'un triangle quelconque') { let a, b, c; do { a = rnd(5, 9); b = rnd(5, 9); c = rnd(6, 10); } while (a === b || b === c || a === c || a + b <= c + 2 || Math.abs(a * a + b * b - c * c) < 12 || Math.abs(a * a + c * c - b * b) < 12 || Math.abs(b * b + c * c - a * a) < 12); P = pointsTriangle(a, b, c, 22); }
  else if (nom === 'un carré') { const c = rnd(110, 150); P = [[0, 0], [c, 0], [c, c], [0, c]]; droits = [0, 1, 2, 3]; }
  else if (nom === 'un rectangle') { const a = rnd(170, 220), b = rnd(90, 120); P = [[0, 0], [a, 0], [a, b], [0, b]]; droits = [0, 1, 2, 3]; }
  else { const d1 = rnd(190, 230), d2 = Math.round(d1 * 0.55); P = [[d1 / 2, 0], [d1, d2 / 2], [d1 / 2, d2], [0, d2 / 2]]; }
  P = centre(tourne(P, rnd(-15, 15), 0, 0), 320, 240);
  const n = P.length, cote = (i) => [P[i], P[(i + 1) % n]];
  if (nom === 'un triangle équilatéral' || nom === 'un losange' || nom === 'un carré') for (let i = 0; i < n; i += 1) cod += codage(...cote(i), 1);
  if (nom === 'un triangle isocèle') { cod += codage(...cote(1), 1) + codage(...cote(2), 1); }
  if (nom === 'un rectangle') { cod += codage(...cote(0), 2) + codage(...cote(2), 2) + codage(...cote(1), 1) + codage(...cote(3), 1); }
  const dessin = figPolygone(P, null, { droits, couleurDroit: JAUNE }).replace('</svg>', `${cod}</svg>`);
  const noms = tri ? ['un triangle équilatéral', 'un triangle isocèle', 'un triangle rectangle', 'un triangle quelconque'] : ['un carré', 'un rectangle', 'un losange', 'un triangle isocèle'];
  return { enonce: 'Lis le <strong>codage</strong> de la figure (les traits roses sur des côtés de même longueur, les petits carrés jaunes sur les angles droits). Comment s\'appelle-t-elle ?', figure: dessin,
    choix: noms.map((v) => ({ v, html: capitalize(v) })), bonne: nom, aussi: nom === 'un carré' ? ['un rectangle', 'un losange'] : [], rep: nom, notion, voix: 'Lis le codage de la figure. Comment s\'appelle-t-elle ?',
    explication: `C'est <strong>${nom}</strong> : ${POLY_CM[nom]}. ${nom === 'un carré' ? 'Un carré est aussi un rectangle et un losange particulier, mais on donne le nom le plus précis.' : ''}` };
};

/* --- Les patrons du cube --- */
const PATRONS_OK = [
  [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]],
  [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]],
  [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]],
  [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]],
];
const PATRONS_KO = [  /* vérifiés par un pliage simulé : aucun ne donne un cube */
  [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [3, 1]],
  [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [2, 1]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1]],
  [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 0]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [2, 3]],
];
GEN.cmpatron = (p) => {
  const notion = 'Les patrons du cube';
  const ok = Math.random() < 0.5, P = pick(ok ? PATRONS_OK : PATRONS_KO);
  const flip = Math.random() < 0.5, mx = Math.max(...P.map((c) => c[0]));
  const cases = P.map(([x, y]) => [(flip ? mx - x : x) + 1, y + 1, JAUNE]);
  return { enonce: 'En pliant cette figure le long des traits, peut-on fabriquer un <strong>cube</strong> ?', figure: figQuadrillage(7, 5, cases), choix: [{ v: 'oui', html: 'Oui, c\'est un patron de cube' }, { v: 'non', html: 'Non, ce n\'est pas un patron de cube' }], bonne: ok ? 'oui' : 'non', rep: ok ? 'oui' : 'non', notion,
    explication: ok ? 'Oui : les 6 carrés se replient sans se chevaucher, et chaque face du cube est recouverte une seule fois. C\'est un <strong>patron du cube</strong> (il en existe 11 différents).'
      : 'Non : en pliant, deux carrés viendraient se superposer, et une face du cube resterait ouverte. Pour un patron de cube, il faut 6 carrés, jamais plus de 4 en ligne, et pas de bloc de 2 × 2 carrés.' };
};

/* --- Les axes de symétrie des figures --- */
GEN.cmsym = (p) => {
  const notion = 'Les axes de symétrie';
  const F = pick([
    ['un carré', 4, '2 axes qui passent par les milieux des côtés, et 2 axes qui sont les diagonales'],
    ['un rectangle (qui n\'est pas un carré)', 2, 'les 2 axes qui passent par les milieux des côtés opposés ; ses diagonales ne sont pas des axes'],
    ['un losange (qui n\'est pas un carré)', 2, 'ses 2 diagonales'],
    ['un triangle équilatéral', 3, 'un axe par sommet, qui passe par le milieu du côté opposé'],
    ['un triangle isocèle (qui n\'est pas équilatéral)', 1, 'l\'axe qui passe par le sommet principal et le milieu de la base'],
    ['un triangle quelconque', 0, 'aucun : on ne peut le plier nulle part pour que les deux moitiés se superposent'],
    ['un hexagone régulier', 6, '3 axes qui joignent des sommets opposés, et 3 qui joignent les milieux de côtés opposés'],
  ]);
  return { enonce: `Combien d'<strong>axes de symétrie</strong> a ${F[0]} ?`, saisie: { type: 'nombre', bonne: F[1], unite: 'axes' }, rep: String(F[1]), notion,
    explication: `${capitalize(F[0].replace(/ \(.*\)/, ''))} a <strong>${F[1]} axe${F[1] > 1 ? 's' : ''} de symétrie</strong> : ${F[2]}.` };
};

/* --- Les solides : faces, arêtes, sommets --- */
const SOLIDES_CM = {
  'un cube': { f: 6, a: 12, s: 8, d: 'cube' },
  'un pavé droit': { f: 6, a: 12, s: 8, d: 'pave' },
  'une pyramide à base carrée': { f: 5, a: 8, s: 5, d: 'pyramide' },
  'un prisme droit à base triangulaire': { f: 5, a: 9, s: 6, d: 'prisme' },
};
GEN.cmsolides = (p) => {
  const notion = 'Les solides';
  if (Math.random() < 0.3) {
    const F = pick([
      ['Quelle forme ont les deux bases d\'un cylindre ?', 'disques', ['disques', 'carrés', 'triangles'], 'Le cylindre a deux bases qui sont des <strong>disques</strong>, reliées par une face courbe.'],
      ['Quelle forme ont les faces latérales d\'un prisme droit ?', 'rectangles', ['rectangles', 'triangles', 'disques'], 'Les faces latérales d\'un prisme droit sont des <strong>rectangles</strong> ; ses deux bases sont des polygones identiques.'],
      ['Quelle forme ont les faces latérales d\'une pyramide ?', 'triangles', ['triangles', 'rectangles', 'carrés'], 'Les faces latérales d\'une pyramide sont des <strong>triangles</strong>, qui se rejoignent au sommet.'],
    ]);
    return { enonce: F[0], choix: F[2].map((v) => ({ v, html: capitalize(v) })), bonne: F[1], rep: F[1], notion, explication: F[3] };
  }
  const nom = pick(Object.keys(SOLIDES_CM)), S = SOLIDES_CM[nom], quoi = pick(['faces', 'arêtes', 'sommets']), r = S[quoi[0] === 'a' ? 'a' : quoi[0]];
  const prisme = () => {
    const F1 = [70, 185], F2 = [170, 185], F3 = [120, 95], B1 = [160, 140], B2 = [260, 140], B3 = [210, 50];
    const vu = `stroke="${CRAIE}" stroke-width="3.5" fill="rgba(255,255,255,.07)" stroke-linejoin="round"`, cache = `stroke="${CRAIE}" stroke-width="2" stroke-dasharray="6 6" fill="none"`;
    return svgArdoise(320, 220, `<path d="M${F1} L${B1} L${B2} M${B1} L${B3}" ${cache}/><polygon points="${pts([F3, B3, B2, F2])}" ${vu}/><polygon points="${pts([F1, F2, F3])}" ${vu}/>`, 'Un prisme droit');
  };
  const fig = S.d === 'prisme'
    ? prisme()
    : figSolide(S.d);
  return { enonce: `Ce solide est <strong>${nom}</strong>. Combien a-t-il d'<strong>${quoi}</strong> ?`, figure: fig, saisie: { type: 'nombre', bonne: r, unite: quoi }, rep: `${r} ${quoi}`, notion,
    explication: `${capitalize(nom)} a ${S.f} faces, ${S.a} arêtes et ${S.s} sommets. Il a donc <strong>${r} ${quoi}</strong>. Les <strong>faces</strong> sont les surfaces planes, les <strong>arêtes</strong> les segments où deux faces se rencontrent, les <strong>sommets</strong> les pointes. Pense aux éléments cachés (en pointillés) !` };
};

/* --- Programmer les déplacements d'un lutin --- */
GEN.cmprog = (p) => {
  const notion = 'Programmer des déplacements';
  const n = 6, DIRS = [[1, 0, '→'], [0, 1, '↓'], [-1, 0, '←'], [0, -1, '↑']];
  let c, l, o, chemin, instr, ok;
  do {
    c = rnd(0, n - 1); l = rnd(0, n - 1); o = 0; chemin = [[c, l]]; instr = []; ok = true;
    const nb = p < 0.5 ? 2 : 3;
    for (let i = 0; i < nb && ok; i += 1) {
      if (i > 0) { const t = pick(['droite', 'gauche']); o = (o + (t === 'droite' ? 1 : 3)) % 4; instr.push(`tourner à ${t}`); }
      const k = rnd(1, 3);
      for (let j = 0; j < k; j += 1) { c += DIRS[o][0]; l += DIRS[o][1]; if (c < 0 || l < 0 || c >= n || l >= n) { ok = false; break; } chemin.push([c, l]); }
      instr.push(`avancer de ${k}`);
    }
  } while (!ok);
  const bonne = nomCase(c, l, n), opts = new Set([bonne]);
  [[c + 1, l], [c - 1, l], [c, l + 1], [c, l - 1], [c + 2, l], [c, l - 2]].forEach(([x, y]) => { if (opts.size < 4 && x >= 0 && y >= 0 && x < n && y < n) opts.add(nomCase(x, y, n)); });
  while (opts.size < 4) opts.add(nomCase(rnd(0, n - 1), rnd(0, n - 1), n));
  const depart = chemin[0];
  return { enonce: `Le lutin 🐱 est en <strong>${nomCase(depart[0], depart[1], n)}</strong> et regarde vers la <strong>droite</strong> →. Il suit le programme :<ol class="mm-prog">${instr.map((x) => `<li>${x}</li>`).join('')}</ol>Sur quelle case arrive-t-il ?`,
    voix: `Le lutin est en ${nomCase(depart[0], depart[1], n)} et regarde vers la droite. Il suit le programme : ${instr.join(', puis ')}. Sur quelle case arrive-t-il ?`,
    figure: figQuadrillage(n, n, [], { reperes: true, icones: [[depart[0], depart[1], '🐱']] }), figureCorrection: figQuadrillage(n, n, [], { reperes: true, icones: [[depart[0], depart[1], '🐱'], [c, l, '🏁']], chemin }),
    choix: shuffle([...opts]).map((v) => ({ v, html: v })), bonne, rep: bonne, notion,
    explication: `On suit le programme pas à pas, en se mettant à la place du lutin : « tourner à droite » ou « à gauche », c'est par rapport à <strong>sa</strong> direction, pas à la nôtre. Le lutin arrive en <strong>${bonne}</strong> (le chemin est tracé en vert).` };
};


/* ============================================================
   6e – 5e : NOMBRES ET CALCULS
   p va de 0 (niveau 6e) à 1 (niveau 5e).
   ============================================================ */
const fmtR = (x) => (x < 0 ? `(−${fmtN(-x)})` : fmtN(x));          /* un relatif dans un calcul : (−5) */
const fmtRs = (x) => (x < 0 ? `−${fmtN(-x)}` : x > 0 ? `+${fmtN(x)}` : '0');  /* avec son signe : +5, −5 */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));

/* --- La priorité des opérations --- */
GEN.prio = (p) => {
  const notion = 'La priorité des opérations';
  const a = rnd(2, 12), b = rnd(2, 9), c = rnd(2, 9), d = rnd(2, 6);
  const F = pick(p < 0.4 ? [0, 1, 2] : [0, 1, 2, 3, 4, 5]);
  const modeles = [
    { e: `${a} + ${b} × ${c}`, r: a + b * c, x: `La multiplication est prioritaire : on calcule d'abord ${b} × ${c} = ${b * c}, puis ${a} + ${b * c} = <strong>${a + b * c}</strong>. (Et non ${a} + ${b} = ${a + b}, puis × ${c} !)` },
    { e: `${a * c + b} − ${a} × ${c}`, r: b, x: `D'abord la multiplication : ${a} × ${c} = ${a * c}. Puis ${a * c + b} − ${a * c} = <strong>${b}</strong>.` },
    { e: `(${a} + ${b}) × ${c}`, r: (a + b) * c, x: `Les parenthèses passent en premier : ${a} + ${b} = ${a + b}, puis ${a + b} × ${c} = <strong>${(a + b) * c}</strong>.` },
    { e: `${a * d} ÷ ${d} + ${b} × ${c}`, r: a + b * c, x: `D'abord la division et la multiplication : ${a * d} ÷ ${d} = ${a} et ${b} × ${c} = ${b * c}. Puis ${a} + ${b * c} = <strong>${a + b * c}</strong>.` },
    { e: `${a + 40} − (${b} + ${c}) × 2`, r: a + 40 - (b + c) * 2, x: `D'abord les parenthèses : ${b} + ${c} = ${b + c}. Puis la multiplication : ${b + c} × 2 = ${(b + c) * 2}. Enfin ${a + 40} − ${(b + c) * 2} = <strong>${a + 40 - (b + c) * 2}</strong>.` },
    { e: `${b} × [${c} + ${d} × (${a} − 1)]`, r: b * (c + d * (a - 1)), x: `On commence par les parenthèses les plus intérieures : ${a} − 1 = ${a - 1}. Puis dans les crochets, la multiplication d'abord : ${d} × ${a - 1} = ${d * (a - 1)}, et ${c} + ${d * (a - 1)} = ${c + d * (a - 1)}. Enfin ${b} × ${c + d * (a - 1)} = <strong>${b * (c + d * (a - 1))}</strong>.` },
  ];
  const M = modeles[F];
  return { enonce: `Calcule :<br><strong>${M.e} = ?</strong>`, saisie: { type: 'nombre', bonne: M.r, neg: M.r < 0 }, rep: fmtN(M.r), notion, court: M.e,
    explication: `${M.x}<br>L'ordre : d'abord les <strong>parenthèses</strong>, puis les <strong>multiplications et les divisions</strong>, enfin les <strong>additions et les soustractions</strong> (de gauche à droite).` };
};

/* --- Les critères de divisibilité --- */
GEN.divis = (p) => {
  const notion = 'Les critères de divisibilité';
  const d = pick(p < 0.4 ? [2, 5, 10, 3] : [2, 3, 5, 9, 10, 4]);
  let n = rnd(100, p < 0.5 ? 999 : 99999);
  if (Math.random() < 0.5) n = n - (n % d) || d * 37;
  const oui = n % d === 0, s = String(n).split('').map(Number), som = s.reduce((t, x) => t + x, 0), u = s[s.length - 1];
  const regle = {
    2: `Un nombre est divisible par 2 si son chiffre des unités est 0, 2, 4, 6 ou 8 (s'il est pair). Ici, le chiffre des unités est ${u}.`,
    5: `Un nombre est divisible par 5 si son chiffre des unités est 0 ou 5. Ici, c'est ${u}.`,
    10: `Un nombre est divisible par 10 si son chiffre des unités est 0. Ici, c'est ${u}.`,
    3: `Un nombre est divisible par 3 si la somme de ses chiffres est dans la table de 3. Ici : ${s.join(' + ')} = ${som}, ${som % 3 ? 'qui n\'est pas' : 'qui est'} dans la table de 3.`,
    9: `Un nombre est divisible par 9 si la somme de ses chiffres est dans la table de 9. Ici : ${s.join(' + ')} = ${som}, ${som % 9 ? 'qui n\'est pas' : 'qui est'} dans la table de 9.`,
    4: `Un nombre est divisible par 4 si le nombre formé par ses deux derniers chiffres est dans la table de 4. Ici : ${String(n).slice(-2)}, ${Number(String(n).slice(-2)) % 4 ? 'qui n\'est pas' : 'qui est'} dans la table de 4.`,
  }[d];
  return { enonce: `Le nombre <strong>${fmtN(n)}</strong> est-il <strong>divisible par ${d}</strong> ?`, choix: [{ v: 'oui', html: 'Oui' }, { v: 'non', html: 'Non' }], bonne: oui ? 'oui' : 'non', rep: oui ? 'oui' : 'non', notion,
    explication: `${regle} Donc ${fmtN(n)} <strong>${oui ? 'est' : 'n\'est pas'} divisible par ${d}</strong>${oui ? ` : ${fmtN(n)} = ${d} × ${fmtN(n / d)}` : ''}.` };
};

/* --- Les fractions (6e : quotient, fractions égales ; 5e : comparer, additionner) --- */
GEN.frac65 = (p) => {
  const notion = 'Les fractions';
  const type = pick(p < 0.4 ? [0, 1, 2] : [1, 2, 3, 4, 5]);
  if (type === 0) {
    const b = pick([2, 4, 5, 8, 10]), a = rnd(1, 4 * b);
    return { enonce: `Écris le quotient ${fracHtml(a, b)} sous forme décimale.`, saisie: { type: 'nombre', bonne: a / b }, rep: fmtN(a / b), notion, voix: `Écris le quotient ${a} sur ${b} sous forme décimale.`,
      explication: `La fraction ${fracHtml(a, b)} est le <strong>quotient</strong> de ${a} par ${b} : ${a} ÷ ${b} = <strong>${fmtN(a / b)}</strong>. C'est le nombre qui, multiplié par ${b}, donne ${a}.` };
  }
  if (type === 1) {
    const k = rnd(2, 6), a = rnd(1, 9), b = a + rnd(1, 9), g = pgcd(a, b), A = a / g, B = b / g;
    return { enonce: `Simplifie la fraction ${fracHtml(A * k, B * k)}. Quel est le numérateur de la fraction simplifiée au maximum (son dénominateur sera ${B}) ?`, saisie: { type: 'nombre', bonne: A }, rep: String(A), notion, voix: `Simplifie la fraction ${A * k} sur ${B * k}. Quel est le numérateur de la fraction simplifiée, dont le dénominateur sera ${B} ?`,
      explication: `${A * k} et ${B * k} sont tous les deux dans la table de ${k} : on divise le numérateur et le dénominateur par ${k}. ${fracHtml(A * k, B * k)} = ${fracHtml(A, B)}. Le numérateur est <strong>${A}</strong>.` };
  }
  if (type === 2) {
    const b = rnd(3, 12), a1 = rnd(1, 2 * b), a2 = rnd(1, 2 * b);
    const s = a1 < a2 ? '<' : a1 > a2 ? '>' : '=';
    const mots = { '<': 'plus petite que', '>': 'plus grande que', '=': 'égale à' };
    return { enonce: `Compare :<br>${fracHtml(a1, b)} <span class="mm-trou">…</span> ${fracHtml(a2, b)}`, choix: ['<', '>', '='].map((v) => ({ v, html: `<span class="mm-signe">${v.replace('<', '&lt;').replace('>', '&gt;')}</span> ${mots[v]}` })), bonne: s, rep: `« ${mots[s]} »`, notion, voix: `Compare ${a1} sur ${b} et ${a2} sur ${b}.`,
      explication: `Les deux fractions ont le <strong>même dénominateur</strong> (${b}) : on compare simplement les numérateurs, ${a1} et ${a2}. Donc ${fracHtml(a1, b)} ${s.replace('<', '&lt;').replace('>', '&gt;')} ${fracHtml(a2, b)}.` };
  }
  if (type === 3) {
    const b = rnd(3, 12), a1 = rnd(1, b), a2 = rnd(1, b), plus = Math.random() < 0.6 || a1 <= a2;
    const r = plus ? a1 + a2 : a1 - a2;
    return { enonce: `Calcule : ${fracHtml(a1, b)} ${plus ? '+' : '−'} ${fracHtml(a2, b)} = ${fracHtml('?', b)}<br>Quel est le numérateur ?`, saisie: { type: 'nombre', bonne: r }, rep: String(r), notion, voix: `Calcule ${a1} sur ${b} ${plus ? 'plus' : 'moins'} ${a2} sur ${b}. Quel est le numérateur du résultat, sur ${b} ?`,
      explication: `Même dénominateur : on ${plus ? 'additionne' : 'soustrait'} les numérateurs et on garde le dénominateur. ${fracHtml(a1, b)} ${plus ? '+' : '−'} ${fracHtml(a2, b)} = ${fracHtml(`${a1} ${plus ? '+' : '−'} ${a2}`, b)} = ${fracHtml(r, b)}. Le numérateur est <strong>${r}</strong>.` };
  }
  if (type === 4) {
    const b = pick([2, 3, 4, 5]), k = pick([2, 3]), B = b * k, a1 = rnd(1, b), a2 = rnd(1, B), r = a1 * k + a2;
    return { enonce: `Calcule : ${fracHtml(a1, b)} + ${fracHtml(a2, B)} = ${fracHtml('?', B)}<br>Quel est le numérateur ?`, saisie: { type: 'nombre', bonne: r }, rep: String(r), notion, voix: `Calcule ${a1} sur ${b} plus ${a2} sur ${B}. Quel est le numérateur du résultat, sur ${B} ?`,
      explication: `Les dénominateurs sont différents : on écrit d'abord ${fracHtml(a1, b)} avec le dénominateur ${B}, en multipliant en haut et en bas par ${k} : ${fracHtml(a1, b)} = ${fracHtml(a1 * k, B)}. Puis ${fracHtml(a1 * k, B)} + ${fracHtml(a2, B)} = ${fracHtml(r, B)}. Le numérateur est <strong>${r}</strong>.` };
  }
  const d = pick([3, 4, 5, 6, 8, 10]), n = rnd(1, d - 1), q = d * rnd(2, 15);
  return { enonce: `Calcule ${fracHtml(n, d)} de <strong>${q}</strong>.`, saisie: { type: 'nombre', bonne: (q / d) * n }, rep: fmtN((q / d) * n), notion, voix: `Calcule ${fracMots(n, d)} de ${q}.`,
    explication: `Prendre ${fracHtml(n, d)} de ${q}, c'est multiplier : ${fracHtml(n, d)} × ${q} = ${q} ÷ ${d} × ${n} = ${q / d} × ${n} = <strong>${fmtN((q / d) * n)}</strong>.` };
};

/* --- Les nombres relatifs (5e) --- */
GEN.rel = (p) => {
  const notion = 'Les nombres relatifs';
  const a = rnd(-15, 15) || 3, b = rnd(-15, 15) || -4;
  const type = pick(p < 0.3 ? [0, 0, 1] : [0, 1, 2, 3]);
  if (type === 0) {
    const s = a < b ? '<' : a > b ? '>' : '=';
    const mots = { '<': 'plus petit que', '>': 'plus grand que', '=': 'égal à' };
    return { enonce: `Compare :<br><strong>${fmtRs(a).replace('+', '')}</strong> <span class="mm-trou">…</span> <strong>${fmtRs(b).replace('+', '')}</strong>`, choix: ['<', '>', '='].map((v) => ({ v, html: `<span class="mm-signe">${v.replace('<', '&lt;').replace('>', '&gt;')}</span> ${mots[v]}` })), bonne: s, rep: `« ${mots[s]} »`, notion,
      voix: `Compare ${a < 0 ? 'moins ' + -a : a} et ${b < 0 ? 'moins ' + -b : b}.`,
      explication: `Sur une droite graduée, le plus petit est le plus à gauche. ${a < 0 && b < 0 ? `Les deux sont négatifs : le plus petit est celui qui est le plus loin de zéro. ` : a * b < 0 ? 'Un nombre négatif est toujours plus petit qu\'un nombre positif. ' : ''}Donc <strong>${fmtRs(a).replace('+', '')} ${s.replace('<', '&lt;').replace('>', '&gt;')} ${fmtRs(b).replace('+', '')}</strong>.` };
  }
  if (type === 1) {
    const r = a + b;
    let x;
    if (a * b > 0) x = `Les deux nombres ont le même signe (${a > 0 ? 'positifs' : 'négatifs'}) : on additionne les distances à zéro (${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(r)}) et on garde le signe : <strong>${fmtN(r)}</strong>.`;
    else x = `Les deux nombres ont des signes contraires : on soustrait les distances à zéro (${Math.max(Math.abs(a), Math.abs(b))} − ${Math.min(Math.abs(a), Math.abs(b))} = ${Math.abs(r)}) et on prend le signe de celui qui est le plus loin de zéro : <strong>${fmtN(r)}</strong>.`;
    return { enonce: `Calcule :<br><strong>${fmtR(a)} + ${fmtR(b)} = ?</strong>`, saisie: { type: 'nombre', bonne: r, neg: true }, rep: fmtN(r), notion, court: `${fmtR(a)} + ${fmtR(b)}`, voix: `Calcule ${a < 0 ? 'moins ' + -a : a} plus ${b < 0 ? 'moins ' + -b : b}.`, explication: x };
  }
  if (type === 2) {
    const r = a - b;
    return { enonce: `Calcule :<br><strong>${fmtR(a)} − ${fmtR(b)} = ?</strong>`, saisie: { type: 'nombre', bonne: r, neg: true }, rep: fmtN(r), notion, court: `${fmtR(a)} − ${fmtR(b)}`, voix: `Calcule ${a < 0 ? 'moins ' + -a : a} moins ${b < 0 ? 'moins ' + -b : b}.`,
      explication: `Soustraire un nombre, c'est <strong>ajouter son opposé</strong> : ${fmtR(a)} − ${fmtR(b)} = ${fmtR(a)} + ${fmtR(-b)} = <strong>${fmtN(r)}</strong>.` };
  }
  const t1 = rnd(-12, 8), dt = rnd(3, 15), monte = Math.random() < 0.5, t2 = monte ? t1 + dt : t1 - dt;
  return { enonce: `<span class="mm-pb">Le matin, il fait <strong>${fmtN(t1)} °C</strong>. Dans la journée, la température ${monte ? 'monte' : 'baisse'} de <strong>${dt} °C</strong>. Quelle température fait-il alors ?</span>`, saisie: { type: 'nombre', bonne: t2, unite: '°C', neg: true }, rep: `${fmtN(t2)} degrés`, notion,
    voix: `Le matin, il fait ${t1 < 0 ? 'moins ' + -t1 : t1} degrés. La température ${monte ? 'monte' : 'baisse'} de ${dt} degrés. Quelle température fait-il alors ?`,
    explication: `${fmtR(t1)} ${monte ? '+' : '−'} ${dt} = <strong>${fmtN(t2)} °C</strong>. Sur le thermomètre, on ${monte ? 'monte' : 'descend'} de ${dt} graduations à partir de ${fmtN(t1)}.` };
};

/* --- Le calcul littéral (5e) --- */
GEN.litt = (p) => {
  const notion = 'Le calcul littéral';
  const type = pick(p < 0.4 ? [0, 0, 1] : [0, 1, 2, 3]);
  const x = rnd(1, 9), a = rnd(2, 9), b = rnd(1, 12);
  if (type === 0) {
    const M = pick([
      { e: `${a}x + ${b}`, r: a * x + b, x: `${a} × ${x} + ${b} = ${a * x} + ${b}` },
      { e: `${a}(x + ${b})`, r: a * (x + b), x: `${a} × (${x} + ${b}) = ${a} × ${x + b}` },
      { e: `x² + ${b}`, r: x * x + b, x: `${x} × ${x} + ${b} = ${x * x} + ${b}` },
      { e: `${a * 10} − ${a}x`, r: a * 10 - a * x, x: `${a * 10} − ${a} × ${x} = ${a * 10} − ${a * x}` },
    ]);
    return { enonce: `Calcule l'expression <strong>${M.e}</strong> pour <strong>x = ${x}</strong>.`, saisie: { type: 'nombre', bonne: M.r, neg: M.r < 0 }, rep: fmtN(M.r), notion, court: `${M.e} pour x = ${x}`,
      voix: `Calcule l'expression ${M.e.replace(/(\d)x/g, '$1 x').replace('x²', 'x au carré')} pour x égale ${x}.`,
      explication: `On <strong>remplace</strong> x par ${x}. Attention : ${a}x veut dire ${a} × x. ${M.x} = <strong>${fmtN(M.r)}</strong>.` };
  }
  if (type === 1) {
    const vrai = Math.random() < 0.5, y = vrai ? x : x + pick([1, -1, 2]);
    const g = a * y + b, d = a * x + b;
    return { enonce: `L'égalité <strong>${a}x + ${b} = ${d}</strong> est-elle vraie pour <strong>x = ${y}</strong> ?`, choix: [{ v: 'oui', html: 'Oui, elle est vraie' }, { v: 'non', html: 'Non, elle est fausse' }], bonne: g === d ? 'oui' : 'non', rep: g === d ? 'oui' : 'non', notion,
      voix: `L'égalité ${a} x plus ${b} égale ${d} est-elle vraie pour x égale ${y} ?`,
      explication: `On calcule le membre de gauche pour x = ${y} : ${a} × ${y} + ${b} = ${g}. ${g === d ? `On trouve bien ${d} : l'égalité est <strong>vraie</strong>.` : `On trouve ${g}, et non ${d} : l'égalité est <strong>fausse</strong> pour x = ${y}.`}` };
  }
  if (type === 2) {
    const c = rnd(2, 9), s = Math.random() < 0.6;
    const r = s ? a + c : a - c;
    return { enonce: `Réduis l'expression <strong>${a}x ${s ? '+' : '−'} ${c}x</strong>. Combien de x obtient-on ?`, saisie: { type: 'nombre', bonne: r, unite: 'x', neg: true }, rep: `${fmtN(r)} x`, notion, voix: `Réduis l'expression ${a} x ${s ? 'plus' : 'moins'} ${c} x.`,
      explication: `${a}x ${s ? '+' : '−'} ${c}x, c'est ${a} fois x ${s ? 'plus' : 'moins'} ${c} fois x : (${a} ${s ? '+' : '−'} ${c}) × x = <strong>${fmtN(r)}x</strong>. On ne peut réduire que les termes de même nature (des x avec des x).` };
  }
  const k = rnd(2, 9);
  return { enonce: `Quelle expression est égale à <strong>${k} × x</strong> ?`, choix: shuffle([`${k}x`, `${k} + x`, `${k}x²`, `${k + 1}x`]).map((v) => ({ v, html: v })), bonne: `${k}x`, rep: `${k} x`, notion, voix: `Quelle expression est égale à ${k} fois x ?`,
    explication: `On peut supprimer le signe × entre un nombre et une lettre : ${k} × x s'écrit <strong>${k}x</strong>. Attention : ${k}x² veut dire ${k} × x × x, et ce n'est pas la même chose.` };
};


/* ============================================================
   6e – 5e : GRANDEURS ET MESURES
   Pour π, on prend 3,14 ; une réponse arrondie au dixième est acceptée (saisie.tol).
   ============================================================ */
const arr1 = (x) => Math.round(x * 10) / 10;

/* --- Le cercle : longueur et aire --- */
GEN.cercle65 = (p) => {
  const notion = 'Le cercle et le disque';
  const R = rnd(1, 10), diam = Math.random() < 0.3;
  const type = pick(p < 0.5 ? [0, 0, 1] : [0, 1, 1]);
  const donnee = diam ? `de <strong>diamètre ${2 * R} cm</strong>` : `de <strong>rayon ${R} cm</strong>`;
  if (type === 0) {
    const L = 2 * 3.14 * R;
    return { enonce: `Quelle est la <strong>longueur</strong> (le périmètre) d'un cercle ${donnee} ? Prends π ≈ 3,14.`, figure: figCercle(diam ? 'diametre' : 'rayon', 20), saisie: { type: 'nombre', bonne: arr1(L), unite: 'cm', tol: 0.051 }, rep: `${fmtN(arr1(L))} centimètres`, notion,
      voix: `Quelle est la longueur d'un cercle de ${diam ? 'diamètre' : 'rayon'} ${diam ? 2 * R : R} centimètres ? Prends pi environ égal à 3,14.`,
      explication: `Longueur du cercle = <strong>2 × π × R</strong> (ou π × diamètre). ${diam ? `Le rayon est la moitié du diamètre : R = ${R} cm. ` : ''}2 × 3,14 × ${R} = <strong>${fmtN(arr1(L))} cm</strong> environ.` };
  }
  const A = 3.14 * R * R;
  return { enonce: `Quelle est l'<strong>aire</strong> d'un disque ${donnee} ? Prends π ≈ 3,14.`, figure: figCercle(diam ? 'diametre' : 'rayon', 20), saisie: { type: 'nombre', bonne: arr1(A), unite: 'cm²', tol: 0.051 }, rep: `${fmtN(arr1(A))} centimètres carrés`, notion,
    voix: `Quelle est l'aire d'un disque de ${diam ? 'diamètre' : 'rayon'} ${diam ? 2 * R : R} centimètres ? Prends pi environ égal à 3,14.`,
    explication: `Aire du disque = <strong>π × R × R</strong> (π × R²). ${diam ? `Attention, on utilise le rayon : R = ${2 * R} ÷ 2 = ${R} cm. ` : ''}3,14 × ${R} × ${R} = 3,14 × ${R * R} = <strong>${fmtN(arr1(A))} cm²</strong> environ.` };
};

/* --- Les aires : triangle, parallélogramme --- */
GEN.aires65 = (p) => {
  const notion = 'Les aires';
  const type = pick(p < 0.4 ? ['tr', 'trq'] : ['tr', 'trq', 'para', 'para']);
  if (type === 'tr') {
    const a = rnd(3, 12), b = rnd(2, 10), k = Math.min(230 / a, 160 / b);
    const P = centre([[0, 0], [a * k, 0], [0, -b * k]], 320, 240);
    return { enonce: 'Quelle est l\'<strong>aire</strong> de ce triangle rectangle ?', figure: figPolygone(P, [`${a} cm`, null, `${b} cm`], { droits: [0] }), saisie: { type: 'nombre', bonne: (a * b) / 2, unite: 'cm²' }, rep: `${fmtN((a * b) / 2)} centimètres carrés`, notion,
      explication: `Un triangle rectangle est la moitié d'un rectangle de ${a} cm sur ${b} cm. Aire = ${a} × ${b} ÷ 2 = ${a * b} ÷ 2 = <strong>${fmtN((a * b) / 2)} cm²</strong>.` };
  }
  if (type === 'trq') {
    const base = rnd(4, 12), h = rnd(3, 9), dec = rnd(1, base - 1), k = Math.min(230 / base, 150 / h);
    const P = centre([[0, 0], [base * k, 0], [dec * k, -h * k]], 320, 240), H = [dec * k + P[0][0], P[0][1]];
    const fig = figPolygone(P, [`${base} cm`, null, null]).replace('</svg>', `<line x1="${P[2][0]}" y1="${P[2][1]}" x2="${H[0]}" y2="${H[1]}" stroke="${BLEU}" stroke-width="2.5" stroke-dasharray="6 5"/>${marqueDroit([H[0] + 20, H[1]], H, P[2], 10, BLEU)}${txt((P[2][0] + H[0]) / 2 + 26, (P[2][1] + H[1]) / 2, `${h} cm`, { taille: 15, gras: true, c: BLEU })}</svg>`);
    return { enonce: 'Quelle est l\'<strong>aire</strong> de ce triangle ? La hauteur est en pointillés bleus.', figure: fig, saisie: { type: 'nombre', bonne: (base * h) / 2, unite: 'cm²' }, rep: `${fmtN((base * h) / 2)} centimètres carrés`, notion,
      explication: `Aire du triangle = <strong>base × hauteur ÷ 2</strong> = ${base} × ${h} ÷ 2 = ${base * h} ÷ 2 = <strong>${fmtN((base * h) / 2)} cm²</strong>. La hauteur est perpendiculaire à la base.` };
  }
  const base = rnd(4, 10), h = rnd(3, 7), dec = rnd(2, 4), k = Math.min(200 / (base + dec), 150 / h);
  const P = centre([[0, 0], [base * k, 0], [(base + dec) * k, -h * k], [dec * k, -h * k]], 320, 240), H = [P[3][0], P[0][1]];
  const fig = figPolygone(P, [`${base} cm`, null, null, null]).replace('</svg>', `<line x1="${P[3][0]}" y1="${P[3][1]}" x2="${H[0]}" y2="${H[1]}" stroke="${BLEU}" stroke-width="2.5" stroke-dasharray="6 5"/>${txt(H[0] - 26, (P[3][1] + H[1]) / 2, `${h} cm`, { taille: 15, gras: true, c: BLEU })}</svg>`);
  return { enonce: 'Quelle est l\'<strong>aire</strong> de ce parallélogramme ? La hauteur est en pointillés bleus.', figure: fig, saisie: { type: 'nombre', bonne: base * h, unite: 'cm²' }, rep: `${base * h} centimètres carrés`, notion,
    explication: `Aire du parallélogramme = <strong>base × hauteur</strong> = ${base} × ${h} = <strong>${base * h} cm²</strong>. Si l'on découpe le triangle d'un côté pour le recoller de l'autre, on obtient un rectangle de ${base} cm sur ${h} cm.` };
};

/* --- Les volumes --- */
GEN.vol65 = (p) => {
  const notion = 'Les volumes';
  const type = pick(p < 0.4 ? [0, 1, 2] : [1, 2, 3, 4]);
  if (type === 0) {
    const c = rnd(2, 10);
    return { enonce: `Quel est le volume d'un <strong>cube</strong> de <strong>${c} cm</strong> d'arête ?`, saisie: { type: 'nombre', bonne: c ** 3, unite: 'cm³' }, rep: `${fmtN(c ** 3)} centimètres cubes`, notion,
      explication: `Volume du cube = arête × arête × arête = ${c} × ${c} × ${c} = <strong>${fmtN(c ** 3)} cm³</strong>.` };
  }
  if (type === 1) {
    const l = rnd(2, 12), w = rnd(2, 8), h = rnd(2, 10);
    return { enonce: `Quel est le volume d'un <strong>pavé droit</strong> de ${l} cm sur ${w} cm sur ${h} cm ?`, figure: figSolide('pave'), saisie: { type: 'nombre', bonne: l * w * h, unite: 'cm³' }, rep: `${fmtN(l * w * h)} centimètres cubes`, notion,
      explication: `Volume du pavé droit = longueur × largeur × hauteur = ${l} × ${w} × ${h} = <strong>${fmtN(l * w * h)} cm³</strong>.` };
  }
  if (type === 2) {
    const F = pick([
      { q: '1 L = … dm³', r: 1, u: 'dm³', e: '<strong>1 L = 1 dm³</strong> : un litre remplit exactement un cube de 10 cm d\'arête.' },
      { q: '1 dm³ = … cm³', r: 1000, u: 'cm³', e: 'Un cube de 1 dm d\'arête mesure 10 cm × 10 cm × 10 cm = <strong>1 000 cm³</strong>.' },
      { q: '1 cm³ = … mL', r: 1, u: 'mL', e: '<strong>1 cm³ = 1 mL</strong> (car 1 L = 1 dm³ = 1 000 cm³ = 1 000 mL).' },
      { q: '1 m³ = … L', r: 1000, u: 'L', e: '1 m³ = 1 000 dm³ = <strong>1 000 L</strong>.' },
      { q: '2,5 L = … cm³', r: 2500, u: 'cm³', e: '1 L = 1 dm³ = 1 000 cm³, donc 2,5 L = <strong>2 500 cm³</strong>.' },
    ]);
    return { enonce: `Complète :<br><strong>${F.q.replace('…', '<span class="mm-trou">…</span>')}</strong>`, saisie: { type: 'nombre', bonne: F.r, unite: F.u }, rep: fmtN(F.r), notion, explication: F.e, court: F.q };
  }
  if (type === 3) {
    const b = rnd(2, 8), hb = rnd(2, 6), H = rnd(3, 12), Ab = (b * hb) / 2;
    return { enonce: `Un <strong>prisme droit</strong> a pour base un triangle d'aire <strong>${fmtN(Ab)} cm²</strong> et pour hauteur <strong>${H} cm</strong>. Quel est son volume ?`, saisie: { type: 'nombre', bonne: Ab * H, unite: 'cm³' }, rep: `${fmtN(Ab * H)} centimètres cubes`, notion,
      explication: `Volume d'un prisme droit = <strong>aire de la base × hauteur</strong> = ${fmtN(Ab)} × ${H} = <strong>${fmtN(Ab * H)} cm³</strong>.` };
  }
  const R = rnd(1, 5), H = rnd(2, 10), V = arr1(3.14 * R * R * H);
  return { enonce: `Quel est le volume d'un <strong>cylindre</strong> de rayon <strong>${R} cm</strong> et de hauteur <strong>${H} cm</strong> ? Prends π ≈ 3,14.`, figure: figSolide('cylindre'), saisie: { type: 'nombre', bonne: V, unite: 'cm³', tol: 0.051 }, rep: `${fmtN(V)} centimètres cubes`, notion,
    explication: `Volume du cylindre = aire de la base × hauteur = π × R × R × H = 3,14 × ${R} × ${R} × ${H} = <strong>${fmtN(V)} cm³</strong> environ.` };
};

/* --- Proportionnalité et pourcentages --- */
GEN.prop65 = (p) => {
  const notion = 'Proportionnalité et pourcentages';
  const type = pick(p < 0.4 ? [0, 1, 2] : [1, 2, 3, 4]);
  if (type === 0) {
    const k = pick([1.5, 2, 2.5, 3, 4, 0.5]), a = rnd(2, 8) * 2;
    return { enonce: `Dans ce tableau de proportionnalité, par quel nombre multiplie-t-on la 1re ligne pour obtenir la 2e ? (C'est le <strong>coefficient de proportionnalité</strong>.)<table class="mm-tab"><tr><td>${a}</td><td>${a + 2}</td><td>${a + 6}</td></tr><tr><td>${fmtN(a * k)}</td><td>${fmtN((a + 2) * k)}</td><td>${fmtN((a + 6) * k)}</td></tr></table>`,
      saisie: { type: 'nombre', bonne: k }, rep: fmtN(k), notion, voix: 'Dans ce tableau de proportionnalité, par quel nombre multiplie-t-on la première ligne pour obtenir la deuxième ?',
      explication: `On divise un nombre de la 2e ligne par celui qui est au-dessus : ${fmtN(a * k)} ÷ ${a} = <strong>${fmtN(k)}</strong>. Vérification : ${a + 2} × ${fmtN(k)} = ${fmtN((a + 2) * k)}.` };
  }
  if (type === 1) {
    const pc = pick([10, 20, 15, 30, 5, 40]), prix = 10 * rnd(2, 30), r = (prix * pc) / 100;
    return { enonce: `Combien font <strong>${pc} %</strong> de <strong>${prix} €</strong> ?`, saisie: { type: 'nombre', bonne: r, unite: '€' }, rep: fmtEuros(Math.round(r * 100)), notion, voix: `Combien font ${pc} pour cent de ${prix} euros ?`,
      explication: `${pc} % de ${prix}, c'est ${prix} × ${pc} ÷ 100 = <strong>${fmtN(r)} €</strong>. Astuce : 10 % de ${prix}, c'est ${fmtN(prix / 10)} ; ${pc === 5 ? '5 %, c\'en est la moitié' : `${pc} %, c'est ${fmtN(pc / 10)} fois plus`}.` };
  }
  if (type === 2) {
    const pc = pick([10, 20, 25, 50]), prix = 4 * 10 * rnd(2, 15), rem = (prix * pc) / 100;
    return { enonce: `<span class="mm-pb">Un jeu coûte <strong>${prix} €</strong>. Pendant les soldes, il est réduit de <strong>${pc} %</strong>. Quel est son nouveau prix ?</span>`, saisie: { type: 'nombre', bonne: prix - rem, unite: '€' }, rep: fmtEuros(Math.round((prix - rem) * 100)), notion, voix: `Un jeu coûte ${prix} euros. Il est réduit de ${pc} pour cent. Quel est son nouveau prix ?`,
      explication: `La réduction : ${pc} % de ${prix} = ${prix} × ${pc} ÷ 100 = ${fmtN(rem)} €. Le nouveau prix : ${prix} − ${fmtN(rem)} = <strong>${fmtN(prix - rem)} €</strong>.` };
  }
  if (type === 3) {
    /* quatrième proportionnelle */
    const a = rnd(2, 9), k = rnd(2, 9), c = a * rnd(2, 5), b = a * k, r = c * k;
    return { enonce: `<span class="mm-pb">Pour <strong>${a} personnes</strong>, il faut <strong>${b} g</strong> de chocolat. Combien en faut-il pour <strong>${c} personnes</strong> ?</span>`, saisie: { type: 'nombre', bonne: r, unite: 'g' }, rep: `${r} grammes`, notion,
      explication: `C'est une situation de proportionnalité. ${c} personnes, c'est ${c / a} fois plus que ${a} : ${b} × ${c / a} = <strong>${r} g</strong>. On peut aussi faire le produit en croix : ${b} × ${c} ÷ ${a} = ${r}.` };
  }
  const g = rnd(2, 5), f = rnd(1, 5) || 1, tot = (g + f) * rnd(2, 6), parts = tot / (g + f);
  return { enonce: `<span class="mm-pb">Dans une classe de <strong>${tot} élèves</strong>, le ratio garçons : filles est de <strong>${g} : ${f}</strong>. Combien y a-t-il de garçons ?</span>`, saisie: { type: 'nombre', bonne: g * parts, unite: 'garçons' }, rep: String(g * parts), notion, voix: `Dans une classe de ${tot} élèves, il y a ${g} garçons pour ${f} filles. Combien y a-t-il de garçons ?`,
    explication: `Le ratio ${g} : ${f} veut dire ${g} garçons pour ${f} filles, soit des groupes de ${g + f} élèves. Il y a ${tot} ÷ ${g + f} = ${parts} groupes, donc ${g} × ${parts} = <strong>${g * parts} garçons</strong>.` };
};

/* --- Statistiques --- */
GEN.stat = (p) => {
  const notion = 'Les statistiques';
  const n = rnd(5, 7), notes = Array.from({ length: n }, () => rnd(6, 18));
  const reste = notes.reduce((t, x) => t + x, 0) % n; if (reste) notes[0] += n - reste;   /* la moyenne tombe juste */
  if (notes[0] > 20) notes[0] -= n;
  const moy = notes.reduce((t, x) => t + x, 0) / n;
  const type = pick(p < 0.4 ? [0, 1] : [0, 1, 2]);
  const tab = `<table class="mm-tab"><tr>${notes.map((_, i) => `<td>${['Ali', 'Bea', 'Cléo', 'Dan', 'Eva', 'Félix', 'Gina'][i]}</td>`).join('')}</tr><tr>${notes.map((x) => `<td>${x}</td>`).join('')}</tr></table>`;
  if (type === 0) return { enonce: `Voici les notes de ${n} élèves.${tab}Quelle est la <strong>moyenne</strong> de ces notes ?`, saisie: { type: 'nombre', bonne: moy }, rep: fmtN(moy), notion, voix: `Voici les notes de ${n} élèves : ${notes.join(', ')}. Quelle est la moyenne de ces notes ?`,
    explication: `Moyenne = <strong>somme des valeurs ÷ nombre de valeurs</strong>. Somme : ${notes.join(' + ')} = ${moy * n}. Moyenne : ${moy * n} ÷ ${n} = <strong>${fmtN(moy)}</strong>.` };
  const couleurs = ['rouge', 'bleu', 'vert', 'jaune'], eff = couleurs.map(() => rnd(1, 9)), tot = eff.reduce((t, x) => t + x, 0);
  const tab2 = `<table class="mm-tab"><tr><td>couleur préférée</td>${couleurs.map((c) => `<td>${c}</td>`).join('')}</tr><tr><td>effectif</td>${eff.map((x) => `<td>${x}</td>`).join('')}</tr></table>`;
  const i = rnd(0, 3);
  if (type === 1) return { enonce: `On a demandé leur couleur préférée à des élèves.${tab2}Combien d'élèves ont été interrogés en tout (l'<strong>effectif total</strong>) ?`, saisie: { type: 'nombre', bonne: tot, unite: 'élèves' }, rep: String(tot), notion, voix: `On a demandé leur couleur préférée à des élèves. Rouge : ${eff[0]}, bleu : ${eff[1]}, vert : ${eff[2]}, jaune : ${eff[3]}. Combien d'élèves ont été interrogés en tout ?`,
    explication: `L'effectif total est la somme des effectifs : ${eff.join(' + ')} = <strong>${tot}</strong>.` };
  /* fréquence : on choisit un total de 20, 25 ou 50 pour un pourcentage juste */
  const T = pick([20, 25, 50]), e2 = [rnd(2, T / 3), rnd(2, T / 3), rnd(2, T / 4)]; e2.push(T - e2.reduce((t, x) => t + x, 0));
  const tab3 = `<table class="mm-tab"><tr><td>couleur préférée</td>${couleurs.map((c) => `<td>${c}</td>`).join('')}</tr><tr><td>effectif</td>${e2.map((x) => `<td>${x}</td>`).join('')}</tr></table>`;
  const f = (e2[i] / T) * 100;
  return { enonce: `${tab3}Quelle est la <strong>fréquence</strong> de la couleur ${couleurs[i]}, en pourcentage ?`, saisie: { type: 'nombre', bonne: f, unite: '%' }, rep: `${fmtN(f)} pour cent`, notion, voix: `Rouge : ${e2[0]}, bleu : ${e2[1]}, vert : ${e2[2]}, jaune : ${e2[3]}. Quelle est la fréquence de la couleur ${couleurs[i]}, en pourcentage ?`,
    explication: `Fréquence = effectif ÷ effectif total = ${e2[i]} ÷ ${T} = ${fmtN(e2[i] / T)}, c'est-à-dire <strong>${fmtN(f)} %</strong> (on multiplie par 100).` };
};

/* --- Les probabilités --- */
function figUrne(boules) {
  const cs = { rouge: ROUGE, bleue: BLEU, verte: VERT, jaune: JAUNE };
  let s = `<path d="M60 40 Q40 200 160 205 Q280 200 260 40" fill="rgba(255,255,255,.05)" stroke="${CRAIE}" stroke-width="3.5"/><line x1="50" y1="40" x2="270" y2="40" stroke="${CRAIE}" stroke-width="3.5"/>`;
  const L = []; Object.entries(boules).forEach(([c, n]) => { for (let i = 0; i < n; i += 1) L.push(c); });
  shuffle(L).forEach((c, i) => { const col = i % 6, lig = Math.floor(i / 6); s += `<circle cx="${95 + col * 27 + (lig % 2) * 12}" cy="${180 - lig * 26}" r="12" fill="${cs[c]}" stroke="${CRAIE}" stroke-width="1.5"/>`; });
  return svgArdoise(320, 220, s, 'Une urne avec des boules');
}
GEN.proba = (p) => {
  const notion = 'Les probabilités';
  if (Math.random() < 0.3) {
    const E = pick([
      ['Obtenir 7 en lançant un dé ordinaire à 6 faces.', 'impossible', 'Un dé ordinaire a les faces 1 à 6 : obtenir 7 est <strong>impossible</strong>, sa probabilité est 0.'],
      ['Obtenir un nombre plus petit que 10 en lançant un dé à 6 faces.', 'certain', 'Toutes les faces (1 à 6) sont plus petites que 10 : c\'est <strong>certain</strong>, la probabilité est 1.'],
      ['Obtenir « pile » en lançant une pièce.', 'une chance sur deux', 'Deux issues, pile ou face, aussi probables l\'une que l\'autre : <strong>une chance sur deux</strong>, 1/2.'],
      ['Obtenir 6 en lançant un dé à 6 faces.', 'peu probable', 'Une seule face sur six : c\'est <strong>peu probable</strong> (1/6), mais possible.'],
      ['Tirer une boule rouge dans un sac qui contient 9 boules rouges et 1 bleue.', 'très probable', 'Neuf boules sur dix sont rouges : c\'est <strong>très probable</strong> (9/10).'],
    ]);
    return { enonce: `<span class="mm-pb">${E[0]}</span>Comment qualifier cet événement ?`, choix: ['impossible', 'peu probable', 'une chance sur deux', 'très probable', 'certain'].map((v) => ({ v, html: capitalize(v) })), bonne: E[1], rep: E[1], notion, explication: E[2] };
  }
  const b = { rouge: rnd(1, 5), bleue: rnd(1, 5), verte: rnd(0, 4) };
  if (!b.verte) delete b.verte;
  const tot = Object.values(b).reduce((t, x) => t + x, 0), c = pick(Object.keys(b)), n = b[c];
  const opts = new Set([`${n}/${tot}`]);
  [[n, tot - n], [1, tot], [n, Object.keys(b).length], [tot - n, tot]].forEach(([x, y]) => { if (opts.size < 4 && y > 0 && x > 0 && !(x === n && y === tot)) opts.add(`${x}/${y}`); });
  while (opts.size < 4) opts.add(`${rnd(1, tot)}/${tot + rnd(1, 3)}`);
  const g = pgcd(n, tot);
  return { enonce: `On tire une boule au hasard dans ce sac. Quelle est la probabilité de tirer une boule <strong>${c}</strong> ?`, figure: figUrne(b),
    choix: shuffle([...opts]).map((v) => ({ v, html: fracHtml(...v.split('/')) })), bonne: `${n}/${tot}`, rep: `${n} sur ${tot}`, notion,
    explication: `Il y a ${tot} boules en tout, dont ${n} ${c}${n > 1 ? 's' : ''}. Chaque boule a la même chance d'être tirée : la probabilité est ${fracHtml(n, tot)}${g > 1 ? ` = ${fracHtml(n / g, tot / g)}` : ''}, c'est-à-dire <strong>nombre de cas favorables ÷ nombre de cas possibles</strong>.` };
};


/* ============================================================
   6e – 5e : ESPACE ET GÉOMÉTRIE
   ============================================================ */
/* segment [AB], droite (AB) ou demi-droite [AB) */
function figNotation(type) {
  const A = [100, 140], B = [220, 90], dx = B[0] - A[0], dy = B[1] - A[1];
  const P = (t) => [A[0] + dx * t, A[1] + dy * t];
  const [d, f] = type === 'segment' ? [0, 1] : type === 'droite' ? [-0.8, 1.8] : [0, 1.8];
  const D = P(d), F = P(f);
  let s = `<line x1="${D[0]}" y1="${D[1]}" x2="${F[0]}" y2="${F[1]}" stroke="${CRAIE}" stroke-width="3.5" stroke-linecap="round"/>`;
  [[A, 'A'], [B, 'B']].forEach(([Q, n]) => { s += `<path d="M${Q[0] - 6} ${Q[1] - 6} l12 12 M${Q[0] + 6} ${Q[1] - 6} l-12 12" stroke="${JAUNE}" stroke-width="3"/>${txt(Q[0] - 4, Q[1] + 22, n, { taille: 20, gras: true, c: JAUNE })}`; });
  return svgArdoise(320, 220, s, 'Deux points et un trait');
}
/* un triangle à l'échelle d'après ses angles, avec deux angles connus et le troisième à trouver */
function figTriangleAngles(al, be) {
  const ga = 180 - al - be, r = Math.PI / 180, c = 230, b = (c * Math.sin(be * r)) / Math.sin(ga * r);
  let P = [[0, 0], [c, 0], [b * Math.cos(al * r), -b * Math.sin(al * r)]];
  P = centre(P, 320, 230);
  const lab = (i, t, col) => { const Q = P[i], cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3, dx = cx - Q[0], dy = cy - Q[1], l = Math.hypot(dx, dy); return txt(Q[0] + (dx / l) * 34, Q[1] + (dy / l) * 30, t, { taille: 16, gras: true, c: col }); };
  return figPolygone(P, null, { w: 320, h: 230 }).replace('</svg>', `${lab(0, `${al}°`, JAUNE)}${lab(1, `${be}°`, JAUNE)}${lab(2, '?', ROSE)}</svg>`);
}

/* --- Les notations --- */
GEN.nota = (p) => {
  const notion = 'Les notations';
  if (Math.random() < 0.35) {
    const F = pick([
      ['Le point M appartient à la droite (d). Comment est-ce qu\'on l\'écrit ?', 'M ∈ (d)', ['M ∉ (d)', 'M = (d)', '(d) ∈ M'], 'Le symbole <strong>∈</strong> veut dire « appartient à » : <strong>M ∈ (d)</strong>. Le symbole ∉ veut dire « n\'appartient pas à ».'],
      ['Comment s\'écrit la longueur du segment [AB] ?', 'AB', ['[AB]', '(AB)', '[AB)'], 'La <strong>longueur</strong> s\'écrit sans crochets : <strong>AB</strong> = 5 cm. [AB] désigne le segment lui-même.'],
      ['Qu\'est-ce que le milieu d\'un segment [AB] ?', 'est sur [AB], à égale distance de A et de B', ['est à égale distance de A et de B, n\'importe où', 'est l\'une des extrémités'], 'Le milieu I de [AB] est <strong>sur le segment</strong> et vérifie <strong>IA = IB</strong>.'],
    ]);
    return { enonce: F[0], choix: shuffle([F[1], ...F[2]]).map((v) => ({ v, html: v })), bonne: F[1], rep: F[1], notion, explication: F[3] };
  }
  const t = pick(['segment', 'droite', 'demi']);
  const noms = { segment: '[AB]', droite: '(AB)', demi: '[AB)' };
  return { enonce: 'Quelle est la bonne notation pour ce qui est tracé ?', figure: figNotation(t), choix: Object.entries(noms).map(([v, h]) => ({ v, html: `${h} : ${{ segment: 'le segment', droite: 'la droite', demi: 'la demi-droite' }[v]}` })), bonne: t, rep: { segment: 'le segment A B', droite: 'la droite A B', demi: 'la demi-droite A B' }[t], notion,
    explication: { segment: 'Le trait s\'arrête en A et en B : c\'est le <strong>segment [AB]</strong>. Les crochets « ferment » le trait des deux côtés.', droite: 'Le trait continue au-delà de A et de B, sans fin : c\'est la <strong>droite (AB)</strong>. Les parenthèses montrent qu\'elle est « ouverte » des deux côtés.', demi: 'Le trait commence en A et continue sans fin après B : c\'est la <strong>demi-droite [AB)</strong>. Le crochet est du côté de A, où elle commence.' }[t] };
};

/* --- La médiatrice et la distance d'un point à une droite --- */
GEN.medi = (p) => {
  const notion = 'La médiatrice';
  const type = pick([0, 0, 1, 2]);
  if (type === 0) {
    const d = rnd(3, 12);
    return { enonce: `Le point M est sur la <strong>médiatrice</strong> du segment [AB], et <strong>MA = ${d} cm</strong>. Combien mesure MB ?`, saisie: { type: 'nombre', bonne: d, unite: 'cm' }, rep: `${d} centimètres`, notion,
      explication: `Tout point de la médiatrice de [AB] est <strong>à égale distance</strong> de A et de B : MB = MA = <strong>${d} cm</strong>.` };
  }
  if (type === 1) {
    const F = pick([
      ['Qu\'est-ce que la médiatrice d\'un segment ?', 'perpendiculaire au segment en son milieu', ['parallèle au segment', 'qui passe par une extrémité du segment'], 'La médiatrice de [AB] est la droite <strong>perpendiculaire à [AB] en son milieu</strong>.'],
      ['Pour tracer la médiatrice d\'un segment avec le compas, qu\'est-ce qu\'on trace ?', 'deux arcs de même rayon, centrés en A et en B', ['un cercle de centre le milieu', 'un seul arc centré en A'], 'On trace <strong>deux arcs de même rayon</strong>, centrés en A et en B ; leurs deux points d\'intersection sont sur la médiatrice.'],
      ['Comment est-ce qu\'on mesure la distance d\'un point à une droite ?', 'perpendiculairement à la droite', ['parallèlement à la droite', 'jusqu\'à n\'importe quel point de la droite'], 'C\'est la plus courte distance : on la mesure <strong>perpendiculairement</strong> à la droite, avec l\'équerre.'],
    ]);
    return { enonce: F[0], choix: shuffle([F[1], ...F[2]]).map((v) => ({ v, html: capitalize(v) })), bonne: F[1], rep: F[1], notion, explication: F[3] };
  }
  const ab = 2 * rnd(2, 8);
  return { enonce: `La médiatrice de [AB] coupe ce segment en I. <strong>AB = ${ab} cm</strong>. Combien mesure AI ?`, saisie: { type: 'nombre', bonne: ab / 2, unite: 'cm' }, rep: `${ab / 2} centimètres`, notion,
    explication: `La médiatrice passe par le <strong>milieu</strong> de [AB] : I est le milieu, donc AI = ${ab} ÷ 2 = <strong>${ab / 2} cm</strong>.` };
};

/* --- Les symétries : centrale (5e) et axiale (6e, propriétés) --- */
GEN.symc = (p) => {
  const notion = 'Les symétries';
  if (p < 0.35 || Math.random() < 0.3) {
    const F = pick([
      ['Combien mesure le symétrique d\'un segment de 5 cm par une symétrie ?', '5 cm', ['10 cm', '2,5 cm', 'cela dépend de l\'axe'], 'Une symétrie (axiale ou centrale) <strong>conserve les longueurs</strong> : le symétrique mesure aussi <strong>5 cm</strong>.'],
      ['Combien mesure le symétrique d\'un angle de 40° ?', '40°', ['140°', '80°', '50°'], 'Une symétrie <strong>conserve les angles</strong> : l\'angle symétrique mesure aussi <strong>40°</strong>.'],
      ['Qu\'est-ce qu\'une figure et sa symétrique ont en commun ?', 'la même aire', ['des aires différentes', 'une aire double'], 'Une symétrie <strong>conserve les aires</strong> : la figure n\'est ni agrandie ni réduite.'],
      ['Dans la symétrie de centre O, que représente le point O ?', 'le milieu du segment qui joint un point et son symétrique', ['sur la médiatrice de ce segment', 'toujours sur la figure'], 'A\' est le symétrique de A par rapport à O quand <strong>O est le milieu de [AA\']</strong>.'],
      ['De combien est-ce que la symétrie centrale fait tourner la figure ?', 'd\'un demi-tour autour du centre', ['d\'un quart de tour', 'autour d\'un axe'], 'La symétrie centrale, c\'est un <strong>demi-tour</strong> (180°) autour du centre O.'],
    ]);
    return { enonce: F[0], choix: shuffle([F[1], ...F[2]]).map((v) => ({ v, html: capitalize(v) })), bonne: F[1], rep: F[1], notion, explication: F[3] };
  }
  const n = 7, O = [3, 3];
  let A; do { A = [rnd(0, n - 1), rnd(0, n - 1)]; } while (A[0] === O[0] && A[1] === O[1]);
  const S = [2 * O[0] - A[0], 2 * O[1] - A[1]], bonne = nomCase(S[0], S[1], n);
  const opts = new Set([bonne]);
  [[A[0], 2 * O[1] - A[1]], [2 * O[0] - A[0], A[1]], [S[0] + 1, S[1]], [S[0], S[1] - 1]].forEach(([x, y]) => { if (opts.size < 4 && x >= 0 && y >= 0 && x < n && y < n && !(x === A[0] && y === A[1])) opts.add(nomCase(x, y, n)); });
  while (opts.size < 4) opts.add(nomCase(rnd(0, n - 1), rnd(0, n - 1), n));
  return { enonce: `Le point ★ est en <strong>${nomCase(A[0], A[1], n)}</strong>. Où se trouve son symétrique par rapport au point <strong>O</strong> (en ${nomCase(O[0], O[1], n)}) ?`, figure: figQuadrillage(n, n, [], { reperes: true, icones: [[A[0], A[1], '★'], [O[0], O[1], 'O']] }),
    figureCorrection: figQuadrillage(n, n, [], { reperes: true, icones: [[A[0], A[1], '★'], [O[0], O[1], 'O'], [S[0], S[1], '☆']], chemin: [A, O, S] }),
    choix: shuffle([...opts]).map((v) => ({ v, html: v })), bonne, rep: bonne, notion,
    explication: `Pour aller de ★ à O, on se déplace de ${Math.abs(O[0] - A[0])} case${Math.abs(O[0] - A[0]) > 1 ? 's' : ''} ${O[0] >= A[0] ? 'vers la droite' : 'vers la gauche'} et de ${Math.abs(O[1] - A[1])} case${Math.abs(O[1] - A[1]) > 1 ? 's' : ''} ${O[1] >= A[1] ? 'vers le bas' : 'vers le haut'}. On refait le même déplacement à partir de O : on arrive en <strong>${bonne}</strong>. O est le milieu du segment qui joint les deux points.` };
};

/* --- Les angles : somme dans un triangle, angles et parallèles (5e) --- */
GEN.angles65 = (p) => {
  const notion = 'Les angles';
  const type = pick(p < 0.4 ? [0, 0, 1] : [0, 1, 2, 3]);
  if (type === 0) {
    const al = rnd(30, 90), be = rnd(25, 150 - al), ga = 180 - al - be;
    return { enonce: 'Combien mesure l\'angle marqué <strong style="color:#ff9ec7">?</strong> dans ce triangle ?', figure: figTriangleAngles(al, be), saisie: { type: 'nombre', bonne: ga, unite: '°' }, rep: `${ga} degrés`, notion, voix: `Dans ce triangle, deux angles mesurent ${al} et ${be} degrés. Combien mesure le troisième ?`,
      explication: `La <strong>somme des angles d'un triangle vaut 180°</strong>. ${al} + ${be} = ${al + be}, et 180 − ${al + be} = <strong>${ga}°</strong>.` };
  }
  if (type === 1) {
    const base = rnd(30, 75), sommet = 180 - 2 * base, versSommet = Math.random() < 0.5;
    return { enonce: versSommet ? `Un triangle <strong>isocèle</strong> a deux angles à la base de <strong>${base}°</strong>. Combien mesure l'angle au sommet principal ?` : `Dans un triangle <strong>isocèle</strong>, l'angle au sommet principal mesure <strong>${sommet}°</strong>. Combien mesure chacun des deux angles à la base ?`,
      saisie: { type: 'nombre', bonne: versSommet ? sommet : base, unite: '°' }, rep: `${versSommet ? sommet : base} degrés`, notion,
      explication: versSommet ? `Les deux angles à la base sont égaux : ${base} + ${base} = ${2 * base}. Le troisième : 180 − ${2 * base} = <strong>${sommet}°</strong>.` : `Il reste 180 − ${sommet} = ${2 * base}° pour les deux angles à la base, qui sont égaux : ${2 * base} ÷ 2 = <strong>${base}°</strong>.` };
  }
  if (type === 2) {
    const a = rnd(35, 145), sorte = pick(['alternes-internes', 'correspondants']);
    return { enonce: `Deux droites <strong>parallèles</strong> sont coupées par une sécante. Deux angles <strong>${sorte}</strong> sont formés ; l'un mesure <strong>${a}°</strong>. Combien mesure l'autre ?`, saisie: { type: 'nombre', bonne: a, unite: '°' }, rep: `${a} degrés`, notion,
      explication: `Quand deux droites sont <strong>parallèles</strong>, les angles ${sorte} qu'elles forment avec une sécante sont <strong>égaux</strong> : l'autre mesure aussi <strong>${a}°</strong>. (Et réciproquement : si ces angles sont égaux, les droites sont parallèles.)` };
  }
  const a = rnd(20, 160), sorte = pick(['adjacents supplémentaires', 'opposés par le sommet']);
  const r = sorte.startsWith('opposés') ? a : 180 - a;
  return { enonce: `Deux droites se coupent. Un angle mesure <strong>${a}°</strong>. Combien mesure l'angle qui lui est <strong>${sorte.startsWith('opposés') ? 'opposé par le sommet' : 'adjacent'}</strong> (sur la même droite) ?`, saisie: { type: 'nombre', bonne: r, unite: '°' }, rep: `${r} degrés`, notion,
    explication: sorte.startsWith('opposés') ? `Deux angles <strong>opposés par le sommet</strong> sont égaux : <strong>${a}°</strong>.` : `Ensemble, ces deux angles forment un angle plat (180°) : 180 − ${a} = <strong>${r}°</strong>. On dit qu'ils sont supplémentaires.` };
};

/* --- Les parallélogrammes (5e) --- */
GEN.para = (p) => {
  const notion = 'Les parallélogrammes';
  const type = pick([0, 1, 2, 3]);
  if (type === 0) {
    const L = rnd(3, 12);
    return { enonce: `ABCD est un <strong>parallélogramme</strong> et <strong>AB = ${L} cm</strong>. Combien mesure CD ?`, saisie: { type: 'nombre', bonne: L, unite: 'cm' }, rep: `${L} centimètres`, notion,
      explication: `Dans un parallélogramme, les <strong>côtés opposés ont la même longueur</strong> : CD = AB = <strong>${L} cm</strong>.` };
  }
  if (type === 1) {
    const o = rnd(2, 9);
    return { enonce: `ABCD est un <strong>parallélogramme</strong> de centre O, et <strong>OA = ${o} cm</strong>. Combien mesure la diagonale AC ?`, saisie: { type: 'nombre', bonne: 2 * o, unite: 'cm' }, rep: `${2 * o} centimètres`, notion,
      explication: `Les <strong>diagonales d'un parallélogramme se coupent en leur milieu</strong> : O est le milieu de [AC], donc AC = 2 × ${o} = <strong>${2 * o} cm</strong>.` };
  }
  if (type === 2) {
    const a = rnd(40, 140), opp = Math.random() < 0.5;
    return { enonce: `Dans le parallélogramme ABCD, l'angle en A mesure <strong>${a}°</strong>. Combien mesure l'angle en <strong>${opp ? 'C' : 'B'}</strong> ?`, saisie: { type: 'nombre', bonne: opp ? a : 180 - a, unite: '°' }, rep: `${opp ? a : 180 - a} degrés`, notion,
      explication: opp ? `Les <strong>angles opposés</strong> d'un parallélogramme sont égaux : l'angle en C mesure <strong>${a}°</strong>.` : `Deux angles <strong>consécutifs</strong> d'un parallélogramme sont supplémentaires (leur somme fait 180°) : 180 − ${a} = <strong>${180 - a}°</strong>.` };
  }
  const F = pick([
    ['Comment nommer un parallélogramme dont les diagonales ont la même longueur ?', 'un rectangle', ['un losange', 'un trapèze'], 'Un parallélogramme aux <strong>diagonales de même longueur</strong> est un <strong>rectangle</strong>.'],
    ['Comment nommer un parallélogramme dont les diagonales sont perpendiculaires ?', 'un losange', ['un rectangle', 'un trapèze'], 'Un parallélogramme aux <strong>diagonales perpendiculaires</strong> est un <strong>losange</strong>.'],
    ['Comment nommer un parallélogramme qui a un angle droit ?', 'un rectangle', ['un losange', 'un carré, toujours'], 'Avec un angle droit, tous ses angles sont droits : c\'est un <strong>rectangle</strong> (un carré seulement si, en plus, ses côtés sont égaux).'],
    ['Un parallélogramme est un quadrilatère dont…', 'les côtés opposés sont parallèles deux à deux', ['tous les côtés sont égaux', 'les diagonales sont perpendiculaires'], 'Définition : un parallélogramme a ses <strong>côtés opposés parallèles deux à deux</strong>.'],
  ]);
  return { enonce: F[0], choix: shuffle([F[1], ...F[2]]).map((v) => ({ v, html: capitalize(v) })), bonne: F[1], rep: F[1], notion, explication: F[3] };
};


/* ============================================================
   4e – 3e : NOMBRES ET CALCULS (ALGÈBRE)
   p va de 0 (niveau 4e) à 1 (niveau 3e).
   Les expressions littérales se choisissent parmi des propositions (on ne les tape pas).
   ============================================================ */
const sup = (n) => `<sup>${String(n).replace('-', '−')}</sup>`;
/* un polynôme ax² + bx + c bien écrit : « 2x² − 3x + 1 », « x² + 6x + 9 » */
function poly(a, b, c) {
  const t = [];
  const terme = (k, x) => { if (!k) return; const s = k < 0 ? '−' : '+', v = Math.abs(k); t.push({ s, txt: `${v === 1 && x ? '' : v}${x}` }); };
  terme(a, 'x²'); terme(b, 'x'); terme(c, '');
  if (!t.length) return '0';
  return t.map((m, i) => (i === 0 ? (m.s === '−' ? '−' : '') + m.txt : ` ${m.s} ${m.txt}`)).join('');
}
const parenth = (a, b) => `(${poly(0, a, b)})`;   /* (ax + b) */

/* --- Relatifs et fractions : multiplier, diviser --- */
GEN.mul43 = (p) => {
  const notion = 'Multiplier et diviser';
  const type = pick(p < 0.5 ? [0, 0, 1, 2] : [0, 1, 2, 3]);
  if (type === 0) {
    const a = (rnd(2, 12)) * pick([1, -1]), b = rnd(2, 9) * pick([1, -1]), div = Math.random() < 0.4;
    const r = div ? a : a * b, A = div ? a * b : a;
    const nNeg = (A < 0) + (b < 0);
    return { enonce: `Calcule :<br><strong>${fmtR(A)} ${div ? '÷' : '×'} ${fmtR(b)} = ?</strong>`, saisie: { type: 'nombre', bonne: r, neg: true }, rep: fmtN(r), notion, court: `${fmtR(A)} ${div ? '÷' : '×'} ${fmtR(b)}`,
      voix: `Calcule ${A < 0 ? 'moins ' + -A : A} ${div ? 'divisé par' : 'fois'} ${b < 0 ? 'moins ' + -b : b}.`,
      explication: `Règle des signes : ${nNeg === 1 ? 'un seul des deux nombres est négatif, le résultat est <strong>négatif</strong>' : nNeg === 2 ? 'les deux nombres sont négatifs, le résultat est <strong>positif</strong> (« moins par moins donne plus »)' : 'deux nombres positifs, le résultat est positif'}. ${Math.abs(A)} ${div ? '÷' : '×'} ${Math.abs(b)} = ${Math.abs(r)}, donc <strong>${fmtN(r)}</strong>.` };
  }
  if (type === 1) {
    const n = rnd(3, 6), negs = rnd(1, n), signe = negs % 2 ? 'négatif' : 'positif';
    return { enonce: `Un produit contient <strong>${n} facteurs</strong>, dont <strong>${negs} négatif${negs > 1 ? 's' : ''}</strong> (et aucun n'est nul). Son résultat est-il positif ou négatif ?`, choix: [{ v: 'positif', html: 'Positif' }, { v: 'négatif', html: 'Négatif' }], bonne: signe, rep: signe, notion,
      explication: `On compte les facteurs négatifs : ${negs}. ${negs % 2 ? 'C\'est un nombre <strong>impair</strong> : le produit est <strong>négatif</strong>.' : 'C\'est un nombre <strong>pair</strong> : les signes « moins » s\'annulent deux par deux, le produit est <strong>positif</strong>.'}` };
  }
  const a = rnd(1, 7), b = rnd(2, 9), c = rnd(1, 7), d = rnd(2, 9);
  if (type === 2) {
    const num = a * c, den = b * d;
    return { enonce: `Calcule : ${fracHtml(a, b)} × ${fracHtml(c, d)} = ${fracHtml('?', den)}<br>Quel est le numérateur (sans simplifier) ?`, saisie: { type: 'nombre', bonne: num }, rep: String(num), notion, voix: `Calcule ${a} sur ${b} fois ${c} sur ${d}. Quel est le numérateur, sur ${den} ?`,
      explication: `Pour multiplier deux fractions, on multiplie <strong>les numérateurs entre eux</strong> et <strong>les dénominateurs entre eux</strong> : ${fracHtml(`${a} × ${c}`, `${b} × ${d}`)} = ${fracHtml(num, den)}. Le numérateur est <strong>${num}</strong>.` };
  }
  return { enonce: `Calcule : ${fracHtml(a, b)} ÷ ${fracHtml(c, d)} = ${fracHtml('?', b * c)}<br>Quel est le numérateur (sans simplifier) ?`, saisie: { type: 'nombre', bonne: a * d }, rep: String(a * d), notion, voix: `Calcule ${a} sur ${b} divisé par ${c} sur ${d}. Quel est le numérateur, sur ${b * c} ?`,
    explication: `Diviser par une fraction, c'est <strong>multiplier par son inverse</strong> : l'inverse de ${fracHtml(c, d)} est ${fracHtml(d, c)}. ${fracHtml(a, b)} × ${fracHtml(d, c)} = ${fracHtml(a * d, b * c)}. Le numérateur est <strong>${a * d}</strong>.` };
};

/* --- Les puissances --- */
GEN.puis = (p) => {
  const notion = 'Les puissances';
  const type = pick(p < 0.4 ? [0, 1, 2] : [0, 1, 2, 3, 4]);
  if (type === 0) {
    const a = pick([2, 3, 5, 10, -2, -3]), n = a === 10 ? rnd(2, 6) : Math.abs(a) === 2 ? rnd(2, 7) : rnd(2, 4), r = a ** n;
    return { enonce: `Calcule :<br><strong>${a < 0 ? `(${fmtN(a)})` : a}${sup(n)} = ?</strong>`, saisie: { type: 'nombre', bonne: r, neg: true }, rep: fmtN(r), notion, voix: `Calcule ${a < 0 ? 'moins ' + -a : a} puissance ${n}.`,
      explication: `${a < 0 ? `(${fmtN(a)})` : a}${sup(n)} = ${Array(n).fill(a < 0 ? `(${fmtN(a)})` : a).join(' × ')} = <strong>${fmtN(r)}</strong>.${a < 0 ? ` L'exposant ${n} est ${n % 2 ? 'impair : le résultat est négatif' : 'pair : le résultat est positif'}.` : ''}` };
  }
  if (type === 1) {
    const n = rnd(1, 5), neg = Math.random() < 0.6, r = neg ? 10 ** -n : 10 ** n;
    return { enonce: `Écris sous forme décimale :<br><strong>10${sup(neg ? -n : n)}</strong>`, saisie: { type: 'nombre', bonne: r }, rep: fmtN(r, neg ? n : undefined), notion, voix: `Écris sous forme décimale 10 puissance ${neg ? 'moins ' : ''}${n}.`,
      explication: neg ? `10${sup(-n)} = ${fracHtml(1, `10${sup(n)}`)} = <strong>${fmtN(r, n)}</strong> : le 1 est au rang des ${['dixièmes', 'centièmes', 'millièmes', 'dix-millièmes', 'cent-millièmes'][n - 1]}, avec ${n} chiffre${n > 1 ? 's' : ''} après la virgule.` : `10${sup(n)} = 1 suivi de ${n} zéro${n > 1 ? 's' : ''} : <strong>${fmtN(r)}</strong>.` };
  }
  if (type === 2) {
    const a = rnd(-4, 6), b = rnd(-4, 6), op = pick(['×', '÷', '^']);
    const r = op === '×' ? a + b : op === '÷' ? a - b : a * (b === 0 || b === 1 ? 2 : Math.abs(b));
    const B = op === '^' ? (b === 0 || b === 1 ? 2 : Math.abs(b)) : b;
    const e = op === '×' ? `10${sup(a)} × 10${sup(b)} = 10${sup('?')}` : op === '÷' ? `10${sup(a)} ÷ 10${sup(b)} = 10${sup('?')}` : `(10${sup(a)})${sup(B)} = 10${sup('?')}`;
    return { enonce: `Complète l'exposant :<br><strong>${e}</strong>`, saisie: { type: 'nombre', bonne: r, neg: true }, rep: fmtN(r), notion, voix: op === '^' ? `10 puissance ${a}, le tout puissance ${B}, égale 10 puissance combien ?` : `10 puissance ${a} ${op === '×' ? 'fois' : 'divisé par'} 10 puissance ${b} égale 10 puissance combien ?`,
      explication: op === '×' ? `Quand on <strong>multiplie</strong> des puissances de 10, on <strong>additionne</strong> les exposants : ${a} + ${fmtR(b)} = <strong>${fmtN(r)}</strong>.` : op === '÷' ? `Quand on <strong>divise</strong>, on <strong>soustrait</strong> les exposants : ${a} − ${fmtR(b)} = <strong>${fmtN(r)}</strong>.` : `Puissance d'une puissance : on <strong>multiplie</strong> les exposants : ${a} × ${B} = <strong>${fmtN(r)}</strong>.` };
  }
  /* notation scientifique */
  const mant = rnd(101, 999) / 100, e = type === 3 ? rnd(3, 8) : -rnd(2, 6);
  const val = Math.round(mant * 10 ** e * 1e8) / 1e8;
  const txtVal = e > 0 ? fmtN(Math.round(val)) : String(val.toFixed(-e + 2)).replace('.', ',').replace(/0+$/, '');
  return { enonce: `Écris en notation scientifique :<br><strong>${txtVal} = ${fmtN(mant)} × 10${sup('?')}</strong>`, saisie: { type: 'nombre', bonne: e, neg: true }, rep: fmtN(e), notion, voix: `Écris ${txtVal} en notation scientifique : ${fmtN(mant)} fois 10 puissance combien ?`,
    explication: `En notation scientifique, on écrit un nombre entre 1 et 10 (ici ${fmtN(mant)}) multiplié par une puissance de 10. Pour passer de ${fmtN(mant)} à ${txtVal}, la virgule se déplace de ${Math.abs(e)} rang${Math.abs(e) > 1 ? 's' : ''} vers la ${e > 0 ? 'droite' : 'gauche'} : l'exposant est <strong>${fmtN(e)}</strong>.` };
};

/* --- Le calcul littéral : développer, factoriser --- */
GEN.dev = (p) => {
  const notion = 'Développer et factoriser';
  const type = pick(p < 0.4 ? [0, 0, 1] : [0, 1, 2, 3]);
  let q, bonne, faux, x;
  if (type === 0) {
    const k = rnd(2, 7) * pick([1, -1]), a = rnd(1, 5), b = rnd(1, 9) * pick([1, -1]);
    q = `Développe : <strong>${k < 0 ? '−' : ''}${Math.abs(k)}${parenth(a, b)}</strong>`; bonne = poly(0, k * a, k * b);
    faux = [poly(0, k * a, b), poly(0, a + k, k * b), poly(0, k * a, -k * b)];
    x = `On distribue ${fmtN(k)} à chaque terme de la parenthèse : ${fmtR(k)} × ${a === 1 ? 'x' : `${a}x`} + ${fmtR(k)} × ${fmtR(b)} = <strong>${bonne}</strong>. C'est la <strong>distributivité</strong> : k(a + b) = ka + kb.`;
  } else if (type === 1) {
    const a = rnd(1, 3), b = rnd(1, 7) * pick([1, -1]), c = rnd(1, 3), d = rnd(1, 7) * pick([1, -1]);
    q = `Développe et réduis : <strong>${parenth(a, b)}${parenth(c, d)}</strong>`; bonne = poly(a * c, a * d + b * c, b * d);
    faux = [poly(a * c, 0, b * d), poly(a * c, a * d - b * c, b * d), poly(a + c, a * d + b * c, b * d)];
    x = `Double distributivité : chaque terme de la 1re parenthèse multiplie chaque terme de la 2de. ${a === 1 ? '' : a}x × ${c === 1 ? '' : c}x = ${poly(a * c, 0, 0)} ; ${a === 1 ? '' : a}x × ${fmtR(d)} = ${poly(0, a * d, 0)} ; ${fmtR(b)} × ${c === 1 ? '' : c}x = ${poly(0, b * c, 0)} ; ${fmtR(b)} × ${fmtR(d)} = ${fmtN(b * d)}. On regroupe les x : <strong>${bonne}</strong>.`;
  } else if (type === 2) {
    const a = rnd(1, 9), f = pick(['+', '−', '±']);
    if (f === '+') { q = `Développe : <strong>(x + ${a})²</strong>`; bonne = poly(1, 2 * a, a * a); faux = [poly(1, 0, a * a), poly(1, a, a * a), poly(1, 2 * a, 2 * a)]; x = `Identité remarquable : (a + b)² = a² + 2ab + b². Ici : x² + 2 × x × ${a} + ${a}² = <strong>${bonne}</strong>. Attention, ce n'est pas x² + ${a * a} !`; }
    else if (f === '−') { q = `Développe : <strong>(x − ${a})²</strong>`; bonne = poly(1, -2 * a, a * a); faux = [poly(1, 0, -a * a), poly(1, -2 * a, -a * a), poly(1, 0, a * a)]; x = `Identité remarquable : (a − b)² = a² − 2ab + b². Ici : x² − 2 × x × ${a} + ${a}² = <strong>${bonne}</strong>.`; }
    else { q = `Développe : <strong>(x + ${a})(x − ${a})</strong>`; bonne = poly(1, 0, -a * a); faux = [poly(1, 0, a * a), poly(1, -2 * a, -a * a), poly(1, 2 * a, -a * a)]; x = `Identité remarquable : (a + b)(a − b) = a² − b². Ici : x² − ${a}² = <strong>${bonne}</strong>.`; }
  } else {
    const k = rnd(2, 6), a = rnd(1, 4), b = rnd(1, 9);
    const g = pgcd(k * a, k * b) === k ? k : pgcd(k * a, k * b);
    const A = (k * a) / g, B = (k * b) / g;
    q = `Factorise : <strong>${poly(0, k * a, k * b)}</strong>`; bonne = `${g}${parenth(A, B)}`;
    faux = [`${g}${parenth(k * a, B)}`, `${k * a}${parenth(1, B)}`, `${g}${parenth(A, k * b)}`].filter((v) => v !== bonne);
    x = `On cherche le facteur commun aux deux termes : ${k * a} et ${k * b} sont dans la table de ${g}. ${poly(0, k * a, k * b)} = ${g} × ${A === 1 ? '' : A}x + ${g} × ${B} = <strong>${bonne}</strong>. Vérifie en redéveloppant !`;
  }
  const opts = [...new Set([bonne, ...faux])].slice(0, 4);
  return { enonce: q, choix: shuffle(opts).map((v) => ({ v, html: v })), bonne, rep: bonne.replace(/²/g, ' au carré'), notion, explication: x, voix: q.replace(/<[^>]+>/g, '').replace(/²/g, ' au carré').replace(/x/g, ' x ') };
};

/* --- Les équations et inéquations --- */
GEN.equ = (p) => {
  const notion = 'Les équations';
  const type = pick(p < 0.4 ? [0, 0, 1] : [0, 1, 2, 3]);
  if (type === 0 || type === 1) {
    const x = rnd(-9, 12) || 4, a = rnd(2, 9) * (type === 1 && Math.random() < 0.4 ? -1 : 1), b = rnd(-15, 15);
    if (type === 0) {
      const c = a * x + b;
      return { enonce: `Résous l'équation :<br><strong>${poly(0, a, b)} = ${fmtN(c)}</strong><br>x = ?`, saisie: { type: 'nombre', bonne: x, neg: true }, rep: fmtN(x), notion, voix: `Résous l'équation ${poly(0, a, b).replace('x', ' x')} égale ${c}.`,
        explication: `${b ? `On ${b > 0 ? 'enlève' : 'ajoute'} ${Math.abs(b)} des deux côtés : ${a}x = ${fmtN(c)} ${b > 0 ? '−' : '+'} ${Math.abs(b)} = ${fmtN(c - b)}. ` : ''}Puis on divise les deux côtés par ${fmtN(a)} : x = ${fmtN(c - b)} ÷ ${fmtR(a)} = <strong>${fmtN(x)}</strong>. Vérification : ${a} × ${fmtR(x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${fmtN(c)}.` };
    }
    const c = rnd(1, Math.abs(a) - 1 || 1), d = (a - c) * x + b;   /* ax + b = cx + d */
    return { enonce: `Résous l'équation :<br><strong>${poly(0, a, b)} = ${poly(0, c, d)}</strong><br>x = ?`, saisie: { type: 'nombre', bonne: x, neg: true }, rep: fmtN(x), notion, voix: `Résous l'équation ${poly(0, a, b)} égale ${poly(0, c, d)}.`,
      explication: `On regroupe les x d'un côté : on enlève ${c === 1 ? '' : c}x des deux côtés : ${poly(0, a - c, b)} = ${fmtN(d)}. Puis ${poly(0, a - c, 0)} = ${fmtN(d)} ${b < 0 ? '+' : '−'} ${Math.abs(b)} = ${fmtN(d - b)}, et x = ${fmtN(d - b)} ÷ ${fmtR(a - c)} = <strong>${fmtN(x)}</strong>.` };
  }
  if (type === 2) {
    const a = rnd(-8, 8) || 2, b = rnd(-8, 8) || -3;
    const bonne = `x = ${fmtN(-a)} ou x = ${fmtN(-b)}`;
    const faux = [`x = ${fmtN(a)} ou x = ${fmtN(b)}`, `x = ${fmtN(-a)} seulement`, `x = ${fmtN(a * b)}`];
    return { enonce: `Résous l'équation produit nul :<br><strong>${parenth(1, a)}${parenth(1, b)} = 0</strong>`, choix: shuffle([...new Set([bonne, ...faux])]).map((v) => ({ v, html: v })), bonne, rep: bonne, notion, voix: `Résous l'équation produit nul ${parenth(1, a)} fois ${parenth(1, b)} égale zéro.`,
      explication: `Un produit est nul si <strong>l'un au moins de ses facteurs est nul</strong> : ${poly(0, 1, a)} = 0 ou ${poly(0, 1, b)} = 0, c'est-à-dire <strong>${bonne}</strong>${a === b ? ' (une seule solution)' : ''}.` };
  }
  const a = rnd(2, 6), b = rnd(-10, 10), x0 = rnd(-5, 6), c = a * x0 + b, neg = Math.random() < 0.4, A = neg ? -a : a, C = neg ? -a * x0 + b : c;
  const bonne = neg ? `x < ${fmtN(x0)}` : `x > ${fmtN(x0)}`;
  return { enonce: `Résous l'inéquation :<br><strong>${poly(0, A, b)} &gt; ${fmtN(C)}</strong>`, choix: shuffle([`x > ${fmtN(x0)}`, `x < ${fmtN(x0)}`, `x > ${fmtN(-x0)}`, `x < ${fmtN(-x0)}`].filter((v, i, T) => T.indexOf(v) === i)).map((v) => ({ v, html: v.replace('<', '&lt;').replace('>', '&gt;') })), bonne, rep: bonne.replace('<', 'plus petit que').replace('>', 'plus grand que'), notion,
    voix: `Résous l'inéquation ${poly(0, A, b)} plus grand que ${C}.`,
    explication: `${poly(0, A, 0)} &gt; ${fmtN(C)} ${b < 0 ? '+' : '−'} ${Math.abs(b)}, soit ${poly(0, A, 0)} &gt; ${fmtN(C - b)}. On divise par ${fmtR(A)}${neg ? ', un nombre <strong>négatif</strong> : on doit <strong>changer le sens</strong> de l\'inégalité' : ' (positif, le sens ne change pas)'} : <strong>${bonne.replace('<', '&lt;').replace('>', '&gt;')}</strong>.` };
};

/* --- L'arithmétique (3e) --- */
const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const estPremier = (n) => n > 1 && [...Array(Math.floor(Math.sqrt(n)) + 1).keys()].slice(2).every((d) => n % d);
function decompose(n) { const f = []; let m = n, d = 2; while (m > 1) { while (m % d === 0) { f.push(d); m /= d; } d += 1; } return f; }
const ecritDec = (f) => { const c = {}; f.forEach((x) => { c[x] = (c[x] || 0) + 1; }); return Object.entries(c).map(([b, e]) => (e > 1 ? `${b}${sup(e)}` : b)).join(' × '); };
GEN.arith = (p) => {
  const notion = 'L\'arithmétique';
  const type = pick([0, 1, 2, 3]);
  if (type === 0) {
    const n = Math.random() < 0.45 ? pick(PREMIERS.slice(4)) : pick([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 99, 111, 119, 121]);
    const pr = estPremier(n), d = pr ? null : decompose(n)[0];
    return { enonce: `Le nombre <strong>${n}</strong> est-il un <strong>nombre premier</strong> ?`, choix: [{ v: 'oui', html: 'Oui, il est premier' }, { v: 'non', html: 'Non, il n\'est pas premier' }], bonne: pr ? 'oui' : 'non', rep: pr ? 'oui' : 'non', notion,
      explication: pr ? `${n} n'est divisible que par 1 et par lui-même : il est <strong>premier</strong>. On a essayé 2, 3, 5, 7… jusqu'à ${Math.floor(Math.sqrt(n))}, sans trouver de diviseur.` : `${n} = ${d} × ${n / d} : il a un autre diviseur que 1 et lui-même, il <strong>n'est pas premier</strong>.${d === 3 ? ` (La somme de ses chiffres est dans la table de 3.)` : ''}` };
  }
  if (type === 1) {
    const f = Array.from({ length: rnd(3, 4) }, () => pick([2, 2, 3, 3, 5, 7])).sort((a, b) => a - b), n = f.reduce((t, x) => t * x, 1);
    const bonne = ecritDec(f);
    const faux = [ecritDec([...f.slice(0, -1), f[f.length - 1] + 2].sort((a, b) => a - b)), `${f[0] * f[1]} × ${f.slice(2).join(' × ')}`, ecritDec([...f, 2].sort((a, b) => a - b))].filter((v) => v !== bonne);
    return { enonce: `Quelle est la <strong>décomposition en facteurs premiers</strong> de <strong>${n}</strong> ?`, choix: shuffle([...new Set([bonne, ...faux])]).slice(0, 4).map((v) => ({ v, html: v })), bonne, rep: bonne.replace(/<[^>]+>/g, ''), notion,
      explication: `On divise par les nombres premiers, du plus petit au plus grand : ${f.map((x, i) => `${f.slice(i).reduce((t, y) => t * y, 1)} ÷ ${x}`).join(', ')}. Donc ${n} = <strong>${bonne}</strong>. ${f[0] * f[1]} n'est pas premier : ce n'est pas une décomposition en facteurs <em>premiers</em>.` };
  }
  if (type === 2) {
    const g = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), a = rnd(1, 9), b = rnd(a + 1, 15);
    const k = pgcd(a, b), A = a / k, B = b / k, N = A * g * k, D = B * g * k;
    return { enonce: `Rends <strong>irréductible</strong> la fraction ${fracHtml(N, D)}. Son dénominateur sera ${B} : quel est son numérateur ?`, saisie: { type: 'nombre', bonne: A }, rep: String(A), notion, voix: `Rends irréductible la fraction ${N} sur ${D}. Son dénominateur sera ${B}. Quel est son numérateur ?`,
      explication: `Le plus grand diviseur commun de ${N} et ${D} est ${g * k} : ${N} = ${g * k} × ${A} et ${D} = ${g * k} × ${B}. On divise en haut et en bas par ${g * k} : ${fracHtml(N, D)} = ${fracHtml(A, B)}. ${A} et ${B} n'ont plus de diviseur commun : la fraction est <strong>irréductible</strong>.` };
  }
  const g = pick([4, 6, 8, 9, 12, 15]), a = g * pick([2, 3, 5, 7]), b = g * pick([3, 4, 5, 7, 11].filter((x) => pgcd(x, a / g) === 1)[0] ? [3, 4, 5, 7, 11].filter((x) => pgcd(x, a / g) === 1) : [11]);
  const G = pgcd(a, b);
  return { enonce: `<span class="mm-pb">On veut faire le plus grand nombre possible de paquets identiques avec <strong>${a} billes rouges</strong> et <strong>${b} billes bleues</strong>, en utilisant toutes les billes. Combien de paquets ?</span>`, saisie: { type: 'nombre', bonne: G, unite: 'paquets' }, rep: String(G), notion,
    explication: `Le nombre de paquets doit diviser ${a} et ${b} : on cherche leur <strong>plus grand diviseur commun</strong>. ${a} = ${ecritDec(decompose(a))} et ${b} = ${ecritDec(decompose(b))} ; leur plus grand diviseur commun est <strong>${G}</strong>. Chaque paquet aura ${a / G} rouges et ${b / G} bleues.` };
};

/* --- Les fonctions (3e) --- */
GEN.fonc = (p) => {
  const notion = 'Les fonctions';
  const a = rnd(-5, 6) || 2, b = rnd(-9, 9), x = rnd(-6, 8);
  const f = poly(0, a, b);
  const type = pick(p < 0.4 ? [0, 0, 1, 2] : [0, 1, 2, 3]);
  if (type === 0) return { enonce: `Soit la fonction <strong>f(x) = ${f}</strong>. Calcule l'<strong>image</strong> de ${fmtN(x)} : <strong>f(${fmtN(x)})</strong> = ?`, saisie: { type: 'nombre', bonne: a * x + b, neg: true }, rep: fmtN(a * x + b), notion, voix: `Soit la fonction f de x égale ${f}. Calcule l'image de ${x}.`,
    explication: `On remplace x par ${fmtN(x)} : f(${fmtN(x)}) = ${fmtN(a)} × ${fmtR(x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = <strong>${fmtN(a * x + b)}</strong>.` };
  if (type === 1) {
    const y = a * x + b;
    return { enonce: `Soit la fonction <strong>f(x) = ${f}</strong>. Quel est l'<strong>antécédent</strong> de ${fmtN(y)} ? (Le nombre x tel que f(x) = ${fmtN(y)}.)`, saisie: { type: 'nombre', bonne: x, neg: true }, rep: fmtN(x), notion, voix: `Soit la fonction f de x égale ${f}. Quel est l'antécédent de ${y} ?`,
      explication: `On résout ${f} = ${fmtN(y)} : ${poly(0, a, 0)} = ${fmtN(y - b)}, donc x = ${fmtN(y - b)} ÷ ${fmtR(a)} = <strong>${fmtN(x)}</strong>.` };
  }
  if (type === 2) {
    const g = pick([{ e: poly(0, a, 0), t: 'linéaire' }, { e: f, t: b ? 'affine' : 'linéaire' }, { e: 'x² + 1', t: 'ni l\'une ni l\'autre' }, { e: `${b || 3}`, t: 'affine' }]);
    return { enonce: `La fonction <strong>g(x) = ${g.e}</strong> est-elle linéaire, affine (et non linéaire), ou ni l'une ni l'autre ?`, choix: ['linéaire', 'affine', 'ni l\'une ni l\'autre'].map((v) => ({ v, html: capitalize(v) })), bonne: g.t, rep: g.t, notion,
      explication: `Une fonction <strong>linéaire</strong> s'écrit ax (sa droite passe par l'origine) ; une fonction <strong>affine</strong> s'écrit ax + b (une fonction linéaire est une fonction affine particulière, avec b = 0 ; une fonction constante aussi, avec a = 0). ${g.t === 'ni l\'une ni l\'autre' ? 'Avec x², ce n\'est ni linéaire ni affine : sa courbe n\'est pas une droite.' : `Ici, g est <strong>${g.t}</strong>.`}` };
  }
  const x1 = rnd(-3, 2), x2 = x1 + rnd(1, 4), y1 = a * x1 + b, y2 = a * x2 + b;
  return { enonce: `Une fonction affine f vérifie <strong>f(${fmtN(x1)}) = ${fmtN(y1)}</strong> et <strong>f(${fmtN(x2)}) = ${fmtN(y2)}</strong>. Quel est son <strong>coefficient directeur</strong> a ?`, saisie: { type: 'nombre', bonne: a, neg: true }, rep: fmtN(a), notion, voix: `Une fonction affine f vérifie f de ${x1} égale ${y1} et f de ${x2} égale ${y2}. Quel est son coefficient directeur ?`,
    explication: `a = ${fracHtml('f(x₂) − f(x₁)', 'x₂ − x₁')} = ${fracHtml(`${fmtN(y2)} − ${fmtR(y1)}`, `${fmtN(x2)} − ${fmtR(x1)}`)} = ${fracHtml(fmtN(y2 - y1), fmtN(x2 - x1))} = <strong>${fmtN(a)}</strong>. Quand x augmente de 1, f(x) ${a > 0 ? `augmente de ${a}` : `diminue de ${-a}`}.` };
};


/* ============================================================
   4e – 3e : GRANDEURS ET MESURES, STATISTIQUES, PROBABILITÉS
   ============================================================ */
const fracChoix = (bonne, faux) => shuffle([...new Set([bonne, ...faux])].slice(0, 4)).map((v) => ({ v, html: fracHtml(...v.split('/')) }));

/* --- Médiane, étendue, moyenne pondérée --- */
GEN.stat43 = (p) => {
  const notion = 'Médiane et étendue';
  const type = pick(p < 0.4 ? [0, 1, 2] : [0, 1, 2, 3]);
  if (type <= 1) {
    const n = type === 0 ? pick([5, 7, 9]) : pick([6, 8]), L = Array.from({ length: n }, () => rnd(2, 20));
    if (type === 1) { const tri = [...L].sort((a, b) => a - b); if ((tri[n / 2 - 1] + tri[n / 2]) % 2) L[L.indexOf(tri[n / 2])] += 1; }
    const tri = [...L].sort((a, b) => a - b), m = n % 2 ? tri[(n - 1) / 2] : (tri[n / 2 - 1] + tri[n / 2]) / 2;
    return { enonce: `Voici une série de ${n} valeurs :<br><strong>${L.join(' ; ')}</strong><br>Quelle est sa <strong>médiane</strong> ?`, saisie: { type: 'nombre', bonne: m }, rep: fmtN(m), notion, voix: `Voici une série de ${n} valeurs : ${L.join(', ')}. Quelle est sa médiane ?`,
      explication: `D'abord, on <strong>range les valeurs</strong> dans l'ordre : ${tri.join(' ; ')}. ${n % 2 ? `Il y a ${n} valeurs : la médiane est celle du milieu, la ${(n + 1) / 2}e : <strong>${fmtN(m)}</strong>.` : `Il y a ${n} valeurs, un nombre pair : la médiane est entre la ${n / 2}e et la ${n / 2 + 1}e, à mi-chemin de ${tri[n / 2 - 1]} et ${tri[n / 2]} : <strong>${fmtN(m)}</strong>.`} Il y a autant de valeurs au-dessous qu'au-dessus.` };
  }
  if (type === 2) {
    const L = Array.from({ length: rnd(6, 9) }, () => rnd(3, 40)), e = Math.max(...L) - Math.min(...L);
    return { enonce: `Voici les températures relevées (en °C) :<br><strong>${L.join(' ; ')}</strong><br>Quelle est l'<strong>étendue</strong> de cette série ?`, saisie: { type: 'nombre', bonne: e, unite: '°C' }, rep: `${e} degrés`, notion, voix: `Voici les températures relevées : ${L.join(', ')}. Quelle est l'étendue de cette série ?`,
      explication: `Étendue = <strong>plus grande valeur − plus petite valeur</strong> = ${Math.max(...L)} − ${Math.min(...L)} = <strong>${e} °C</strong>. Elle mesure à quel point les valeurs sont dispersées.` };
  }
  /* moyenne pondérée : on fabrique des coefficients pour une moyenne juste */
  const c = [rnd(1, 4), rnd(1, 4), rnd(1, 3)], S = c.reduce((t, x) => t + x, 0);
  const n = [rnd(6, 18), rnd(6, 18), rnd(6, 18)];
  let tot = n.reduce((t, x, i) => t + x * c[i], 0); const r = tot % S; if (r) { n[0] += Math.ceil((S - r) / c[0]); tot = n.reduce((t, x, i) => t + x * c[i], 0); }
  const moy = Math.round((tot / S) * 100) / 100, juste = Number.isInteger(tot / S);
  const tab = `<table class="mm-tab"><tr><td>matière</td><td>maths</td><td>français</td><td>anglais</td></tr><tr><td>note</td>${n.map((x) => `<td>${x}</td>`).join('')}</tr><tr><td>coefficient</td>${c.map((x) => `<td>${x}</td>`).join('')}</tr></table>`;
  return { enonce: `Voici les notes de Lina, avec leurs coefficients.${tab}Quelle est sa <strong>moyenne</strong>${juste ? '' : ' (arrondie au centième)'} ?`, saisie: { type: 'nombre', bonne: moy, tol: juste ? 1e-9 : 0.0051 }, rep: fmtN(moy), notion, voix: `Lina a ${n[0]} en maths, coefficient ${c[0]}, ${n[1]} en français, coefficient ${c[1]}, et ${n[2]} en anglais, coefficient ${c[2]}. Quelle est sa moyenne ?`,
    explication: `Moyenne pondérée = <strong>somme des (note × coefficient) ÷ somme des coefficients</strong>. ${n.map((x, i) => `${x} × ${c[i]}`).join(' + ')} = ${tot} ; ${c.join(' + ')} = ${S}. Moyenne : ${tot} ÷ ${S} = <strong>${fmtN(moy)}</strong>.` };
};

/* --- Probabilités : deux épreuves, événement contraire --- */
GEN.proba43 = (p) => {
  const notion = 'Les probabilités';
  const type = pick(p < 0.4 ? [0, 1, 2] : [0, 1, 2, 3, 4]);
  if (type === 0) {
    const pa = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6, 0.7, 0.75, 0.8]), r = Math.round((1 - pa) * 100) / 100;
    const ev = pick([['qu\'il pleuve demain', 'qu\'il ne pleuve pas demain'], ['que le bus soit en retard', 'que le bus ne soit pas en retard'], ['que Tom gagne la partie', 'que Tom ne gagne pas la partie']]);
    return { enonce: `La probabilité ${ev[0]} est <strong>${fmtN(pa)}</strong>. Quelle est la probabilité ${ev[1]} ?`, saisie: { type: 'nombre', bonne: r }, rep: fmtN(r), notion,
      explication: `C'est l'<strong>événement contraire</strong>. Les deux probabilités ensemble font 1 : 1 − ${fmtN(pa)} = <strong>${fmtN(r)}</strong>.` };
  }
  if (type === 1) {
    const E = pick([
      { q: 'On lance <strong>deux pièces</strong>. Quelle est la probabilité d\'obtenir <strong>deux fois pile</strong> ?', b: '1/4', f: ['1/2', '1/3', '2/4'], e: 'Les issues possibles sont PP, PF, FP, FF : 4 issues équiprobables, une seule est favorable. Probabilité : <strong>1/4</strong> (c\'est aussi 1/2 × 1/2).' },
      { q: 'On lance <strong>deux pièces</strong>. Quelle est la probabilité d\'obtenir <strong>une pile et une face</strong> (dans n\'importe quel ordre) ?', b: '2/4', f: ['1/4', '1/3', '3/4'], e: 'Parmi PP, PF, FP, FF, deux issues conviennent : PF et FP. Probabilité : <strong>2/4 = 1/2</strong>.' },
      { q: 'On lance <strong>deux dés</strong> à 6 faces. Quelle est la probabilité d\'obtenir un <strong>double six</strong> ?', b: '1/36', f: ['1/12', '2/36', '1/6'], e: 'Il y a 6 × 6 = 36 couples possibles, un seul est (6 ; 6). Probabilité : <strong>1/36</strong>.' },
      { q: 'On lance <strong>deux dés</strong> à 6 faces et on additionne. Quelle est la probabilité d\'obtenir une <strong>somme égale à 7</strong> ?', b: '6/36', f: ['1/12', '7/36', '1/11'], e: 'Sur 36 couples, six donnent 7 : (1;6), (2;5), (3;4), (4;3), (5;2), (6;1). Probabilité : <strong>6/36 = 1/6</strong>. C\'est la somme la plus fréquente !' },
      { q: 'On lance <strong>deux dés</strong> à 6 faces et on additionne. Quelle est la probabilité d\'obtenir une <strong>somme égale à 2</strong> ?', b: '1/36', f: ['2/36', '1/11', '1/12'], e: 'Pour faire 2, il faut (1 ; 1) : un seul couple sur 36. Probabilité : <strong>1/36</strong>.' },
    ]);
    return { enonce: E.q, choix: fracChoix(E.b, E.f), bonne: E.b, rep: E.b.replace('/', ' sur '), notion, explication: E.e };
  }
  if (type === 2 || type === 3) {
    const r = rnd(1, 5), b = rnd(1, 5), t = r + b, remise = type === 2;
    const num = remise ? r * r : r * (r - 1), den = remise ? t * t : t * (t - 1);
    if (!remise && r < 2) return GEN.proba43(0);
    const bonne = `${num}/${den}`, faux = remise ? [`${r * 2}/${t * 2}`, `${r}/${t}`, `${r * (r - 1)}/${t * (t - 1)}`] : [`${r * r}/${t * t}`, `${r}/${t}`, `${r - 1}/${t - 1}`];
    return { enonce: `Un sac contient <strong>${r} boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}</strong> et <strong>${b} bleue${b > 1 ? 's' : ''}</strong>. On tire une boule, ${remise ? 'on la <strong>remet</strong> dans le sac' : 'on la <strong>garde</strong> (sans la remettre)'}, puis on en tire une seconde. Quelle est la probabilité d'avoir <strong>deux rouges</strong> ?`, figure: figUrne({ rouge: r, bleue: b }), choix: fracChoix(bonne, faux.filter((v) => v !== bonne && !v.startsWith('0/'))), bonne, rep: bonne.replace('/', ' sur '), notion,
      explication: `On peut dessiner un <strong>arbre</strong>. Premier tirage rouge : ${fracHtml(r, t)}. ${remise ? `La boule est remise : le second tirage rouge a encore ${fracHtml(r, t)}.` : `Il reste ${r - 1} rouge${r - 1 > 1 ? 's' : ''} sur ${t - 1} boules : ${fracHtml(r - 1, t - 1)}.`} On <strong>multiplie</strong> le long de la branche : ${fracHtml(r, t)} × ${fracHtml(remise ? r : r - 1, remise ? t : t - 1)} = <strong>${fracHtml(num, den)}</strong>.` };
  }
  const n = pick([50, 100, 200, 500]), k = Math.round(n * pick([0.14, 0.18, 0.2, 0.16, 0.22]));
  return { enonce: `On lance un dé <strong>${n} fois</strong>. Le 6 est sorti <strong>${k} fois</strong>. Quelle est la <strong>fréquence</strong> d'apparition du 6 ?`, saisie: { type: 'nombre', bonne: k / n }, rep: fmtN(k / n), notion, voix: `On lance un dé ${n} fois. Le 6 est sorti ${k} fois. Quelle est la fréquence d'apparition du 6 ?`,
    explication: `Fréquence = ${k} ÷ ${n} = <strong>${fmtN(k / n)}</strong>. La probabilité théorique est 1/6 ≈ 0,17 : plus on fait de lancers, plus la fréquence se rapproche de la probabilité.` };
};

/* --- Grandeurs composées : vitesse, débit, masse volumique ---
   3 déc. 2026 : s'appelait GEN.comp, comme « Comparer les nombres » du CE ; il écrasait celui du CE,
   qui posait donc des questions de vitesse. Il a maintenant son propre nom. */
GEN.comp43 = (p) => {
  const notion = 'Les grandeurs composées';
  const type = pick(p < 0.4 ? [0, 1, 2] : [0, 1, 2, 3, 4]);
  if (type === 0) {
    const T = pick([{ h: 2, t: '2 h' }, { h: 3, t: '3 h' }, { h: 0.5, t: '30 min' }, { h: 1.5, t: '1 h 30 min' }, { h: 0.25, t: '15 min' }, { h: 2.5, t: '2 h 30 min' }]);
    const v = pick([40, 50, 60, 80, 90, 100, 120]), d = v * T.h;
    return { enonce: `<span class="mm-pb">Une voiture parcourt <strong>${fmtN(d)} km</strong> en <strong>${T.t}</strong>. Quelle est sa <strong>vitesse moyenne</strong> ?</span>`, saisie: { type: 'nombre', bonne: v, unite: 'km/h' }, rep: `${v} kilomètres heure`, notion,
      explication: `Vitesse = <strong>distance ÷ durée</strong>. ${T.t.includes('min') ? `${T.t} = ${fmtN(T.h)} h. ` : ''}${fmtN(d)} ÷ ${fmtN(T.h)} = <strong>${v} km/h</strong> : la voiture ferait ${v} km en une heure.` };
  }
  if (type === 1) {
    const Q = pick([{ q: 'Un marcheur', v: [4, 5, 6] }, { q: 'Une cycliste', v: [12, 15, 18, 20] }, { q: 'Une voiture', v: [60, 80, 90, 110] }]), v = pick(Q.v), m = pick([15, 20, 30, 40, 45, 90, 120].filter((x) => (v * x) % 6 === 0)), d = (v * m) / 60;
    return { enonce: `<span class="mm-pb">${Q.q} avance à <strong>${v} km/h</strong> pendant <strong>${m} min</strong>. Quelle distance parcourt-${Q.q.startsWith('Un ') ? 'il' : 'elle'} ?</span>`, saisie: { type: 'nombre', bonne: d, unite: 'km' }, rep: `${fmtN(d)} kilomètres`, notion,
      explication: `Distance = <strong>vitesse × durée</strong>, avec la durée en heures : ${m} min = ${fracHtml(m, 60)} h${[15, 30, 45, 90, 120].includes(m) ? ` = ${fmtN(m / 60)} h` : ''}. ${v} × ${fracHtml(m, 60)} = <strong>${fmtN(d)} km</strong>.` };
  }
  if (type === 2) {
    const v = pick([18, 36, 54, 72, 90, 108]), sens = Math.random() < 0.5;
    return sens ? { enonce: `Convertis : <strong>${v} km/h = … m/s</strong>`, saisie: { type: 'nombre', bonne: v / 3.6, unite: 'm/s' }, rep: `${fmtN(v / 3.6)} mètres par seconde`, notion,
      explication: `${v} km/h = ${fmtN(v * 1000)} m en 3 600 s. ${fmtN(v * 1000)} ÷ 3 600 = <strong>${fmtN(v / 3.6)} m/s</strong>. Raccourci : on divise par <strong>3,6</strong>.` }
      : { enonce: `Convertis : <strong>${fmtN(v / 3.6)} m/s = … km/h</strong>`, saisie: { type: 'nombre', bonne: v, unite: 'km/h' }, rep: `${v} kilomètres heure`, notion,
        explication: `En une heure (3 600 s), on parcourt ${fmtN(v / 3.6)} × 3 600 = ${fmtN(v * 1000)} m = ${v} km. Donc <strong>${v} km/h</strong>. Raccourci : on multiplie par <strong>3,6</strong>.` };
  }
  if (type === 3) {
    const deb = pick([6, 8, 10, 12, 15, 20, 25]), t = rnd(3, 20), V = deb * t;
    return { enonce: `<span class="mm-pb">Un robinet a un <strong>débit</strong> de <strong>${deb} L/min</strong>. Combien de temps faut-il pour remplir une cuve de <strong>${V} L</strong> ?</span>`, saisie: { type: 'nombre', bonne: t, unite: 'min' }, rep: `${t} minutes`, notion,
      explication: `Le débit, c'est le volume qui coule par unité de temps : ${deb} litres chaque minute. Durée = <strong>volume ÷ débit</strong> = ${V} ÷ ${deb} = <strong>${t} min</strong>.` };
  }
  const M = pick([{ n: 'd\'aluminium', a: 'de l\'aluminium', r: 2.7 }, { n: 'de fer', a: 'du fer', r: 7.8 }, { n: 'de cuivre', a: 'du cuivre', r: 8.9 }, { n: 'de glace', a: 'de la glace', r: 0.9 }, { n: 'd\'or', a: 'de l\'or', r: 19.3 }]), V = rnd(2, 20) * 5, m = Math.round(M.r * V * 10) / 10;
  return { enonce: `<span class="mm-pb">La <strong>masse volumique</strong> ${M.a} est de <strong>${fmtN(M.r)} g/cm³</strong>. Quelle est la masse d'un bloc ${M.n} de <strong>${V} cm³</strong> ?</span>`, saisie: { type: 'nombre', bonne: m, unite: 'g' }, rep: `${fmtN(m)} grammes`, notion, voix: `La masse volumique ${M.a} est de ${fmtN(M.r)} grammes par centimètre cube. Quelle est la masse d'un bloc de ${V} centimètres cubes ?`,
    explication: `${fmtN(M.r)} g/cm³ veut dire que chaque cm³ pèse ${fmtN(M.r)} g. Masse = <strong>masse volumique × volume</strong> = ${fmtN(M.r)} × ${V} = <strong>${fmtN(m)} g</strong>.` };
};

/* --- Volumes : pyramide, cône, boule --- */
GEN.vol43 = (p) => {
  const notion = 'Les volumes';
  const type = pick(p < 0.4 ? [0, 1, 2] : [0, 1, 2, 3, 4]);
  if (type === 0) {
    const a = rnd(2, 9), b = rnd(2, 9), h = 3 * rnd(1, 5), V = (a * b * h) / 3;
    return { enonce: `Une <strong>pyramide</strong> a pour base un rectangle de <strong>${a} cm sur ${b} cm</strong> et une hauteur de <strong>${h} cm</strong>. Quel est son volume ?`, figure: figSolide('pyramide'), saisie: { type: 'nombre', bonne: V, unite: 'cm³' }, rep: `${fmtN(V)} centimètres cubes`, notion,
      explication: `Volume d'une pyramide = <strong>${fracHtml(1, 3)} × aire de la base × hauteur</strong>. Base : ${a} × ${b} = ${a * b} cm². Volume : ${a * b} × ${h} ÷ 3 = <strong>${fmtN(V)} cm³</strong>. C'est le tiers du pavé qui aurait la même base et la même hauteur.` };
  }
  if (type === 1) {
    const r = rnd(1, 6), h = rnd(2, 12), V = Math.round(((3.14 * r * r * h) / 3) * 10) / 10;
    return { enonce: `Quel est le volume d'un <strong>cône</strong> de rayon <strong>${r} cm</strong> et de hauteur <strong>${h} cm</strong> ? Prends π ≈ 3,14 et arrondis au dixième.`, figure: figSolide('cone'), saisie: { type: 'nombre', bonne: V, unite: 'cm³', tol: 0.11 }, rep: `${fmtN(V)} centimètres cubes`, notion,
      explication: `Volume d'un cône = <strong>${fracHtml(1, 3)} × π × r² × h</strong> = 3,14 × ${r} × ${r} × ${h} ÷ 3 ≈ <strong>${fmtN(V)} cm³</strong>. Comme la pyramide, c'est le tiers du cylindre qui a la même base et la même hauteur.` };
  }
  if (type === 2) {
    const r = rnd(1, 6), V = Math.round(((4 * 3.14 * r ** 3) / 3) * 10) / 10;
    return { enonce: `Quel est le volume d'une <strong>boule</strong> de rayon <strong>${r} cm</strong> ? Prends π ≈ 3,14 et arrondis au dixième.`, figure: figSolide('boule'), saisie: { type: 'nombre', bonne: V, unite: 'cm³', tol: 0.11 }, rep: `${fmtN(V)} centimètres cubes`, notion,
      explication: `Volume d'une boule = <strong>${fracHtml(4, 3)} × π × r³</strong> = 4 × 3,14 × ${r} × ${r} × ${r} ÷ 3 ≈ <strong>${fmtN(V)} cm³</strong>.` };
  }
  if (type === 3) {
    const r = rnd(1, 9), A = Math.round(4 * 3.14 * r * r * 10) / 10;
    return { enonce: `Quelle est l'<strong>aire</strong> d'une sphère de rayon <strong>${r} cm</strong> ? Prends π ≈ 3,14 et arrondis au dixième.`, figure: figSolide('boule'), saisie: { type: 'nombre', bonne: A, unite: 'cm²', tol: 0.11 }, rep: `${fmtN(A)} centimètres carrés`, notion,
      explication: `Aire d'une sphère = <strong>4 × π × r²</strong> = 4 × 3,14 × ${r} × ${r} ≈ <strong>${fmtN(A)} cm²</strong>. C'est exactement l'aire de 4 disques de même rayon.` };
  }
  const F = pick([
    { q: '1 m³ = … dm³', r: 1000, u: 'dm³', e: 'Un cube de 1 m d\'arête contient 10 × 10 × 10 = <strong>1 000</strong> cubes de 1 dm.' },
    { q: '1 m³ = … L', r: 1000, u: 'L', e: '1 m³ = 1 000 dm³ et 1 dm³ = 1 L, donc <strong>1 000 L</strong>.' },
    { q: '3,5 m³ = … L', r: 3500, u: 'L', e: '1 m³ = 1 000 L, donc 3,5 m³ = <strong>3 500 L</strong>.' },
    { q: '250 cm³ = … L', r: 0.25, u: 'L', e: '1 L = 1 000 cm³, donc 250 cm³ = 250 ÷ 1 000 = <strong>0,25 L</strong>.' },
    { q: '1 cm³ = … mm³', r: 1000, u: 'mm³', e: 'Un cube de 1 cm d\'arête contient 10 × 10 × 10 = <strong>1 000</strong> cubes de 1 mm.' },
  ]);
  return { enonce: `Complète :<br><strong>${F.q.replace('…', '<span class="mm-trou">…</span>')}</strong>`, saisie: { type: 'nombre', bonne: F.r, unite: F.u }, rep: fmtN(F.r), notion, explication: F.e, court: F.q };
};

/* --- Les évolutions en pourcentage --- */
GEN.pct43 = (p) => {
  const notion = 'Les pourcentages';
  const type = pick(p < 0.4 ? [0, 1, 2] : [0, 1, 2, 3, 4]);
  const t = pick([5, 10, 15, 20, 25, 30, 40, 50]), hausse = Math.random() < 0.5;
  const k = Math.round((1 + (hausse ? t : -t) / 100) * 100) / 100;
  if (type === 0) return { enonce: `Par quel nombre multiplie-t-on un prix pour ${hausse ? 'l\'augmenter' : 'le diminuer'} de <strong>${t} %</strong> ? (C'est le <strong>coefficient multiplicateur</strong>.)`, saisie: { type: 'nombre', bonne: k }, rep: fmtN(k), notion, voix: `Par quel nombre multiplie-t-on un prix pour ${hausse ? 'l\'augmenter' : 'le diminuer'} de ${t} pour cent ?`,
    explication: `${hausse ? 'Augmenter' : 'Diminuer'} de ${t} %, c'est garder 100 % et ${hausse ? 'ajouter' : 'enlever'} ${t} % : 100 % ${hausse ? '+' : '−'} ${t} % = ${100 + (hausse ? t : -t)} % = <strong>${fmtN(k)}</strong>.` };
  if (type === 1) {
    const P = 20 * rnd(1, 15), r = Math.round(P * k * 100) / 100;
    return { enonce: `<span class="mm-pb">Un article coûte <strong>${P} €</strong>. Son prix ${hausse ? 'augmente' : 'baisse'} de <strong>${t} %</strong>. Quel est son nouveau prix ?</span>`, saisie: { type: 'nombre', bonne: r, unite: '€' }, rep: fmtEuros(Math.round(r * 100)), notion, voix: `Un article coûte ${P} euros. Son prix ${hausse ? 'augmente' : 'baisse'} de ${t} pour cent. Quel est son nouveau prix ?`,
      explication: `Le coefficient multiplicateur est ${fmtN(k)}. ${P} × ${fmtN(k)} = <strong>${fmtN(r)} €</strong>. Un seul calcul suffit !` };
  }
  if (type === 2) {
    const P = 10 * rnd(2, 40), N = Math.round(P * k * 100) / 100;
    return { enonce: `<span class="mm-pb">Un prix passe de <strong>${P} €</strong> à <strong>${fmtN(N)} €</strong>. De quel pourcentage a-t-il ${hausse ? 'augmenté' : 'baissé'} ?</span>`, saisie: { type: 'nombre', bonne: t, unite: '%' }, rep: `${t} pour cent`, notion, voix: `Un prix passe de ${P} euros à ${fmtN(N)} euros. De quel pourcentage a-t-il ${hausse ? 'augmenté' : 'baissé'} ?`,
      explication: `${fmtN(N)} ÷ ${P} = ${fmtN(k)} : c'est le coefficient multiplicateur, soit ${100 + (hausse ? t : -t)} %. Le prix a ${hausse ? 'augmenté' : 'baissé'} de <strong>${t} %</strong>.` };
  }
  if (type === 3) {
    const a = pick([10, 20, 50]), bonne = `${Math.round(((1 + a / 100) ** 2 - 1) * 100)} %`;
    return { enonce: `<span class="mm-pb">Un prix augmente de <strong>${a} %</strong>, puis à nouveau de <strong>${a} %</strong>. De combien a-t-il augmenté au total ?</span>`, choix: shuffle([bonne, `${2 * a} %`, `${a} %`, `${a * a} %`].filter((v, i, T) => T.indexOf(v) === i)).map((v) => ({ v, html: v })), bonne, rep: bonne, notion,
      explication: `Attention, les pourcentages ne s'additionnent pas ! On multiplie les coefficients : ${fmtN(1 + a / 100)} × ${fmtN(1 + a / 100)} = ${fmtN((1 + a / 100) ** 2)}, soit une hausse de <strong>${bonne}</strong>. La seconde hausse s'applique à un prix déjà augmenté.` };
  }
  const P = 20 * rnd(5, 30), N = Math.round(P * k * 100) / 100;
  return { enonce: `<span class="mm-pb">Après ${hausse ? 'une hausse' : 'une baisse'} de <strong>${t} %</strong>, un vélo coûte <strong>${fmtN(N)} €</strong>. Quel était son prix <strong>avant</strong> ?</span>`, saisie: { type: 'nombre', bonne: P, unite: '€' }, rep: `${P} euros`, notion, voix: `Après ${hausse ? 'une hausse' : 'une baisse'} de ${t} pour cent, un vélo coûte ${fmtN(N)} euros. Quel était son prix avant ?`,
    explication: `Prix avant × ${fmtN(k)} = ${fmtN(N)}. On fait l'opération inverse : ${fmtN(N)} ÷ ${fmtN(k)} = <strong>${P} €</strong>. Ce n'est pas ${fmtN(N)} ${hausse ? '−' : '+'} ${t} % de ${fmtN(N)} !` };
};

/* ============================================================
   4e – 3e : ESPACE ET GÉOMÉTRIE
   Les figures sont tracées à l'échelle (les angles et proportions sont justes).
   ============================================================ */
const NOMS_TRI = ['ABC', 'EFG', 'RST', 'MNP', 'IJK', 'DEF', 'KLM'];
const arr01 = (x) => Math.round(x * 10) / 10;

/* un triangle rectangle ; n = 'ABC', l'angle droit est en n[1] ; a = n[0]n[1] (vertical), c = n[1]n[2] (horizontal).
   lab = {cote: texte} avec cote parmi 'AB', 'BC', 'AC' (dans l'ordre des lettres de n) ; o.angle : texte de l'angle en n[2] */
function figTriRect(n, a, c, lab = {}, o = {}) {
  const s = Math.min(230 / c, 165 / a), sx = o.miroir ? -1 : 1;
  const P = centre([[0, -a * s], [0, 0], [sx * c * s, 0]], 320, 240);
  const L = [lab[n[0] + n[1]], lab[n[1] + n[2]], lab[n[0] + n[2]]];
  let fig = figPolygone(P, L, { droits: [1], couleurDroit: JAUNE, label: `Un triangle ${n} rectangle en ${n[1]}` });
  const g = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
  let extra = P.map((Q, i) => { const dx = Q[0] - g[0], dy = Q[1] - g[1], l = Math.hypot(dx, dy); return txt(Q[0] + (dx / l) * 17, Q[1] + (dy / l) * 15, n[i], { taille: 17, gras: true }); }).join('');
  if (o.angle) {
    const C = P[2], u1 = [P[1][0] - C[0], P[1][1] - C[1]], u2 = [P[0][0] - C[0], P[0][1] - C[1]];
    const n1 = Math.hypot(...u1), n2 = Math.hypot(...u2), r = 32;
    const A1 = [C[0] + (u1[0] / n1) * r, C[1] + (u1[1] / n1) * r], A2 = [C[0] + (u2[0] / n2) * r, C[1] + (u2[1] / n2) * r];
    const bis = [(u1[0] / n1 + u2[0] / n2), (u1[1] / n1 + u2[1] / n2)], nb = Math.hypot(...bis);
    extra += `<path d="M${A1[0].toFixed(1)} ${A1[1].toFixed(1)} A${r} ${r} 0 0 ${o.miroir ? 0 : 1} ${A2[0].toFixed(1)} ${A2[1].toFixed(1)}" fill="none" stroke="${ROSE}" stroke-width="3"/>`;
    extra += txt(C[0] + (bis[0] / nb) * 55, C[1] + (bis[1] / nb) * 55, o.angle, { taille: 15, gras: true, c: ROSE });
  }
  return fig.replace('</svg>', `${extra}</svg>`);
}

/* --- Le théorème de Pythagore --- */
const TRIPLETS = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [20, 21, 29], [15, 20, 25], [12, 9, 15]];
GEN.pyth = (p) => {
  const notion = 'Le théorème de Pythagore';
  const n = pick(NOMS_TRI), [A, B, C] = n, hyp = A + C, type = pick(p < 0.4 ? [0, 0, 1, 3] : [0, 1, 2, 2, 3]), mir = Math.random() < 0.5;
  let a, c, h;
  if (type === 2) { a = rnd(2, 9); c = rnd(3, 11); h = Math.hypot(a, c); }
  else { [a, c, h] = pick(TRIPLETS); if (Math.random() < 0.5) [a, c] = [c, a]; }
  const cm = (x) => `${fmtN(x)} cm`;
  if (type === 0 || type === 2) {
    const r = type === 2 ? arr01(h) : h;
    return { enonce: `Le triangle ${n} est rectangle en <strong>${B}</strong>. Calcule la longueur <strong>${hyp}</strong>${type === 2 ? ', arrondie au dixième' : ''}.`, figure: figTriRect(n, a, c, { [A + B]: cm(a), [B + C]: cm(c), [hyp]: '?' }, { miroir: mir }), saisie: { type: 'nombre', bonne: r, unite: 'cm', tol: type === 2 ? 0.051 : 1e-9 }, rep: `${fmtN(r)} centimètres`, notion,
      voix: `Le triangle ${n.split('').join(' ')} est rectangle en ${B}. ${A}${B} mesure ${a} centimètres et ${B}${C} mesure ${c} centimètres. Calcule la longueur ${A}${C}.`,
      explication: `${hyp} est l'<strong>hypoténuse</strong> (le côté en face de l'angle droit). Pythagore : ${hyp}² = ${A + B}² + ${B + C}² = ${a}² + ${c}² = ${a * a} + ${c * c} = ${a * a + c * c}. Donc ${hyp} = √${a * a + c * c} ${type === 2 ? '≈' : '='} <strong>${fmtN(r)} cm</strong>.` };
  }
  if (type === 1) {
    return { enonce: `Le triangle ${n} est rectangle en <strong>${B}</strong>. Calcule la longueur <strong>${A + B}</strong>.`, figure: figTriRect(n, a, c, { [A + B]: '?', [B + C]: cm(c), [hyp]: cm(h) }, { miroir: mir }), saisie: { type: 'nombre', bonne: a, unite: 'cm' }, rep: `${a} centimètres`, notion,
      voix: `Le triangle ${n.split('').join(' ')} est rectangle en ${B}. ${A}${C} mesure ${h} centimètres et ${B}${C} mesure ${c} centimètres. Calcule la longueur ${A}${B}.`,
      explication: `Pythagore : ${hyp}² = ${A + B}² + ${B + C}², donc ${A + B}² = ${hyp}² − ${B + C}² = ${h * h} − ${c * c} = ${a * a}. Donc ${A + B} = √${a * a} = <strong>${a} cm</strong>. On <strong>soustrait</strong> car on cherche un petit côté.` };
  }
  /* réciproque */
  const droit = Math.random() < 0.5, t = pick(TRIPLETS.slice(0, 6)), L = droit ? t : [t[0], t[1], t[2] + pick([1, -1])];
  const [x, y, z] = L, sq = x * x + y * y;
  return { enonce: `Un triangle ${n} a pour côtés <strong>${A + B} = ${x} cm</strong>, <strong>${B + C} = ${y} cm</strong> et <strong>${hyp} = ${z} cm</strong>. Est-il rectangle ?`, choix: [{ v: 'oui', html: `Oui, rectangle en ${B}` }, { v: 'non', html: 'Non, il n\'est pas rectangle' }], bonne: droit ? 'oui' : 'non', rep: droit ? `oui, rectangle en ${B}` : 'non', notion,
    explication: `On compare le carré du plus grand côté à la somme des carrés des deux autres. ${hyp}² = ${z * z} et ${A + B}² + ${B + C}² = ${x * x} + ${y * y} = ${sq}. ${droit ? `C'est égal : d'après la <strong>réciproque</strong> du théorème de Pythagore, le triangle est <strong>rectangle en ${B}</strong>.` : `${z * z} ≠ ${sq} : d'après la <strong>contraposée</strong> du théorème de Pythagore, le triangle <strong>n'est pas rectangle</strong>.`}` };
};

/* --- Le théorème de Thalès --- */
function figThales(r, lab, paralleles = true) {
  const S = [34, 128], D = [250, 32 + rnd(0, 18)], E = [238 + rnd(0, 16), 212], k = r;
  const B = [S[0] + k * (D[0] - S[0]), S[1] + k * (D[1] - S[1])];
  const Cc = paralleles ? [S[0] + k * (E[0] - S[0]), S[1] + k * (E[1] - S[1])] : [S[0] + (k + 0.12) * (E[0] - S[0]), S[1] + (k + 0.12) * (E[1] - S[1])];
  const seg = (P, Q, c = CRAIE, w = 3) => `<line x1="${P[0].toFixed(1)}" y1="${P[1].toFixed(1)}" x2="${Q[0].toFixed(1)}" y2="${Q[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const mil = (P, Q, dx, dy, t) => (t ? txt((P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + dy, t, { taille: 15, gras: true, c: JAUNE }) : '');
  let s = seg(S, D) + seg(S, E) + seg(B, Cc, BLEU) + seg(D, E, BLEU);
  s += txt(S[0] - 14, S[1], 'A', { taille: 17, gras: true }) + txt(B[0], B[1] - 16, 'B', { taille: 17, gras: true }) + txt(Cc[0], Cc[1] + 17, 'C', { taille: 17, gras: true }) + txt(D[0] + 14, D[1] - 8, 'D', { taille: 17, gras: true }) + txt(E[0] + 14, E[1] + 8, 'E', { taille: 17, gras: true });
  s += mil(S, B, -6, -16, lab.AB) + mil(S, D, 0, 0, null) + mil(S, Cc, -4, 16, lab.AC) + mil(B, Cc, 26, 0, lab.BC) + mil(D, E, 26, 0, lab.DE);
  if (lab.AD) s += txt((B[0] + D[0]) / 2 + 2, (B[1] + D[1]) / 2 - 18, `AD = ${lab.AD}`, { taille: 14, gras: true, c: JAUNE });
  if (lab.AE) s += txt((Cc[0] + E[0]) / 2 + 2, (Cc[1] + E[1]) / 2 + 18, `AE = ${lab.AE}`, { taille: 14, gras: true, c: JAUNE });
  return svgArdoise(320, 240, s, 'Deux droites sécantes en A coupées par deux droites en bleu');
}
GEN.thales = (p) => {
  const notion = 'Le théorème de Thalès';
  const type = pick(p < 0.4 ? [0, 0, 1, 2] : [0, 1, 2, 3, 3]);
  const q = pick([2, 3, 1.5, 2.5, 4]), x = rnd(2, 8), y = rnd(2, 9), z = rnd(2, 8);
  const AB = x, AD = x * q, BC = y, DE = y * q, AC = z, AE = z * q, cm = (v) => `${fmtN(v)} cm`;
  const intro = 'Les points A, B, D sont alignés, ainsi que A, C, E. Les droites (BC) et (DE) sont <strong>parallèles</strong>.';
  const egal = `${fracHtml('AB', 'AD')} = ${fracHtml('AC', 'AE')} = ${fracHtml('BC', 'DE')}`;
  if (type === 0) return { enonce: `${intro} Calcule <strong>DE</strong>.`, figure: figThales(1 / q, { AB: cm(AB), AD: cm(AD), BC: cm(BC), DE: '?' }), saisie: { type: 'nombre', bonne: DE, unite: 'cm' }, rep: `${fmtN(DE)} centimètres`, notion,
    voix: `A B D sont alignés, ainsi que A C E. Les droites B C et D E sont parallèles. A B mesure ${AB}, A D mesure ${fmtN(AD)}, B C mesure ${BC} centimètres. Calcule D E.`,
    explication: `D'après le théorème de Thalès : ${egal}. Donc ${fracHtml(AB, fmtN(AD))} = ${fracHtml(BC, 'DE')}, et DE = ${fmtN(AD)} × ${BC} ÷ ${AB} = <strong>${fmtN(DE)} cm</strong>. Le grand triangle ADE est un agrandissement du petit, de rapport ${fmtN(q)}.` };
  if (type === 1) return { enonce: `${intro} Calcule <strong>BC</strong>.`, figure: figThales(1 / q, { AB: cm(AB), AD: cm(AD), BC: '?', DE: cm(DE) }), saisie: { type: 'nombre', bonne: BC, unite: 'cm' }, rep: `${BC} centimètres`, notion,
    voix: `A B D sont alignés, ainsi que A C E. Les droites B C et D E sont parallèles. A B mesure ${AB}, A D mesure ${fmtN(AD)}, D E mesure ${fmtN(DE)} centimètres. Calcule B C.`,
    explication: `D'après le théorème de Thalès : ${egal}. Donc BC = DE × AB ÷ AD = ${fmtN(DE)} × ${AB} ÷ ${fmtN(AD)} = <strong>${BC} cm</strong>.` };
  if (type === 2) return { enonce: `${intro} Calcule <strong>AE</strong>.`, figure: figThales(1 / q, { AB: cm(AB), AD: cm(AD), AC: cm(AC) }), saisie: { type: 'nombre', bonne: AE, unite: 'cm' }, rep: `${fmtN(AE)} centimètres`, notion,
    voix: `A B D sont alignés, ainsi que A C E. Les droites B C et D E sont parallèles. A B mesure ${AB}, A D mesure ${fmtN(AD)}, A C mesure ${AC} centimètres. Calcule A E.`,
    explication: `D'après le théorème de Thalès : ${fracHtml('AB', 'AD')} = ${fracHtml('AC', 'AE')}, donc AE = AD × AC ÷ AB = ${fmtN(AD)} × ${AC} ÷ ${AB} = <strong>${fmtN(AE)} cm</strong>.` };
  const par = Math.random() < 0.5, AE2 = par ? AE : AE + pick([1, -1, 2]);
  const r1 = AB / AD, r2 = AC / AE2;
  return { enonce: `Les points A, B, D sont alignés dans cet ordre, ainsi que A, C, E. On a <strong>AB = ${AB}</strong>, <strong>AD = ${fmtN(AD)}</strong>, <strong>AC = ${AC}</strong> et <strong>AE = ${fmtN(AE2)}</strong> (en cm). Les droites (BC) et (DE) sont-elles parallèles ?`, figure: figThales(1 / q, {}, par),
    choix: [{ v: 'oui', html: 'Oui, elles sont parallèles' }, { v: 'non', html: 'Non, elles ne le sont pas' }], bonne: par ? 'oui' : 'non', rep: par ? 'oui' : 'non', notion,
    explication: `On compare les rapports : ${fracHtml('AB', 'AD')} = ${fracHtml(AB, fmtN(AD))} = ${fmtN(Math.round(r1 * 1000) / 1000)}${r1 * 1000 % 1 ? '…' : ''} et ${fracHtml('AC', 'AE')} = ${fracHtml(AC, fmtN(AE2))} = ${fmtN(Math.round(r2 * 1000) / 1000)}${r2 * 1000 % 1 ? '…' : ''}. ${par ? 'Ils sont égaux et les points sont dans le même ordre : d\'après la <strong>réciproque</strong> du théorème de Thalès, les droites sont <strong>parallèles</strong>.' : 'Ils sont différents : d\'après la <strong>contraposée</strong> du théorème de Thalès, les droites <strong>ne sont pas parallèles</strong>.'}` };
};

/* --- La trigonométrie (3e) --- */
const RAD = Math.PI / 180;
GEN.trigo = (p) => {
  const notion = 'La trigonométrie';
  const n = pick(NOMS_TRI), [A, B, C] = n, al = rnd(25, 62), mir = Math.random() < 0.5;
  const type = pick(p < 0.4 ? [0, 0, 1] : [0, 1, 1, 2]);
  const ang = `l'angle <strong>${A}${C}${B}</strong>`, angT = `${A}${C}${B}`;
  if (type === 0) {
    const f = pick(['cos', 'sin', 'tan']);
    const R = { cos: `${B + C}/${A + C}`, sin: `${A + B}/${A + C}`, tan: `${A + B}/${B + C}` };
    const opts = [`${B + C}/${A + C}`, `${A + B}/${A + C}`, `${A + B}/${B + C}`, `${B + C}/${A + B}`];
    return { enonce: `Le triangle ${n} est rectangle en <strong>${B}</strong>. Quelle égalité donne ${f === 'tan' ? 'la' : 'le'} <strong>${f === 'cos' ? 'cosinus' : f === 'sin' ? 'sinus' : 'tangente'}</strong> de ${ang} ?`, figure: figTriRect(n, Math.tan(al * RAD) * 8, 8, {}, { angle: ' ', miroir: mir }),
      choix: shuffle(opts).map((v) => ({ v, html: `${f} ${angT} = ${fracHtml(...v.split('/'))}` })), bonne: R[f], rep: R[f].replace('/', ' sur '), notion,
      explication: `Pour l'angle en ${C} : ${A + C} est l'<strong>hypoténuse</strong>, ${B + C} le côté <strong>adjacent</strong> (il touche l'angle), ${A + B} le côté <strong>opposé</strong>. « SOH CAH TOA » : Sinus = Opposé ÷ Hypoténuse, Cosinus = Adjacent ÷ Hypoténuse, Tangente = Opposé ÷ Adjacent. Donc ${f} ${angT} = <strong>${fracHtml(...R[f].split('/'))}</strong>.` };
  }
  if (type === 1) {
    const cas = pick(['cos', 'sin', 'tan']), hyp = rnd(5, 15), adj = rnd(4, 12);
    let r, lab, f, e;
    if (cas === 'cos') { r = arr01(hyp * Math.cos(al * RAD)); lab = { [A + C]: `${hyp} cm`, [B + C]: '?' }; e = `cos ${angT} = ${fracHtml(B + C, A + C)}, donc ${B + C} = ${A + C} × cos ${angT} = ${hyp} × cos ${al}° ≈ <strong>${fmtN(r)} cm</strong>.`; f = B + C; }
    else if (cas === 'sin') { r = arr01(hyp * Math.sin(al * RAD)); lab = { [A + C]: `${hyp} cm`, [A + B]: '?' }; e = `sin ${angT} = ${fracHtml(A + B, A + C)} (opposé ÷ hypoténuse), donc ${A + B} = ${A + C} × sin ${angT} = ${hyp} × sin ${al}° ≈ <strong>${fmtN(r)} cm</strong>.`; f = A + B; }
    else { r = arr01(adj * Math.tan(al * RAD)); lab = { [B + C]: `${adj} cm`, [A + B]: '?' }; e = `tan ${angT} = ${fracHtml(A + B, B + C)} (opposé ÷ adjacent), donc ${A + B} = ${B + C} × tan ${angT} = ${adj} × tan ${al}° ≈ <strong>${fmtN(r)} cm</strong>.`; f = A + B; }
    return { enonce: `Le triangle ${n} est rectangle en <strong>${B}</strong> et ${ang} mesure <strong>${al}°</strong>. Calcule <strong>${f}</strong>, arrondie au dixième.`, figure: figTriRect(n, Math.tan(al * RAD) * 8, 8, lab, { angle: `${al}°`, miroir: mir }), saisie: { type: 'nombre', bonne: r, unite: 'cm', tol: 0.051 }, rep: `${fmtN(r)} centimètres`, notion,
      voix: `Le triangle ${n.split('').join(' ')} est rectangle en ${B}, et l'angle ${A} ${C} ${B} mesure ${al} degrés. ${cas === 'tan' ? `${B} ${C} mesure ${adj}` : `${A} ${C} mesure ${hyp}`} centimètres. Calcule ${f.split('').join(' ')}, arrondie au dixième.`,
      explication: `${e} Utilise ta calculatrice en mode degrés.` };
  }
  const c = rnd(4, 12), a = rnd(3, 12), hy = Math.hypot(a, c), cas = pick(['tan', 'cos', 'sin']);
  const H = arr01(hy);
  const vals = cas === 'tan' ? { [A + B]: `${a} cm`, [B + C]: `${c} cm` } : cas === 'cos' ? { [B + C]: `${c} cm`, [A + C]: `${fmtN(H)} cm` } : { [A + B]: `${a} cm`, [A + C]: `${fmtN(H)} cm` };
  const degR = Math.round((cas === 'tan' ? Math.atan(a / c) : cas === 'cos' ? Math.acos(Math.min(1, c / H)) : Math.asin(Math.min(1, a / H))) / RAD);
  const formule = cas === 'tan' ? `tan ${angT} = ${fracHtml(A + B, B + C)} = ${fracHtml(a, c)}` : cas === 'cos' ? `cos ${angT} = ${fracHtml(B + C, A + C)} = ${fracHtml(c, fmtN(H))}` : `sin ${angT} = ${fracHtml(A + B, A + C)} = ${fracHtml(a, fmtN(H))}`;
  return { enonce: `Le triangle ${n} est rectangle en <strong>${B}</strong>. Calcule la mesure de ${ang}, arrondie au degré.`, figure: figTriRect(n, a, c, vals, { angle: '?', miroir: mir }), saisie: { type: 'nombre', bonne: degR, unite: '°', tol: 0.51 }, rep: `${degR} degrés`, notion,
    voix: `Le triangle ${n.split('').join(' ')} est rectangle en ${B}. Calcule la mesure de l'angle ${A} ${C} ${B}, arrondie au degré.`,
    explication: `On choisit le rapport qui utilise les deux longueurs connues : ${formule}. Avec la touche <strong>${cas}⁻¹</strong> (ou arc${cas}) de la calculatrice : ${angT} ≈ <strong>${degR}°</strong>.` };
};

/* --- Translations et rotations --- */
const pt = (x, y) => `(${fmtN(x)} ; ${fmtN(y)})`;
GEN.transl = (p) => {
  const notion = 'Les transformations';
  const type = pick(p < 0.4 ? [0, 2, 2] : [0, 1, 2, 3]);
  if (type === 0) {
    const ax = rnd(-4, 4), ay = rnd(-4, 4), dx = rnd(-5, 5) || 3, dy = rnd(-5, 5) || -2, mx = rnd(-4, 5), my = rnd(-4, 5);
    const bonne = pt(mx + dx, my + dy), faux = [pt(mx - dx, my - dy), pt(mx + dy, my + dx), pt(ax + dx + mx, ay + dy)];
    return { enonce: `Dans un repère, la <strong>translation</strong> qui transforme A${pt(ax, ay)} en A'${pt(ax + dx, ay + dy)} transforme le point M${pt(mx, my)} en M'. Quelles sont les coordonnées de M' ?`, choix: shuffle([...new Set([bonne, ...faux])]).map((v) => ({ v, html: `M'${v}` })), bonne, rep: bonne, notion,
      explication: `Une translation fait <strong>glisser</strong> tous les points de la même façon. De A à A', on se déplace de ${fmtRs(dx)} en abscisse et de ${fmtRs(dy)} en ordonnée. On fait pareil pour M : (${fmtN(mx)} ${dx < 0 ? '−' : '+'} ${Math.abs(dx)} ; ${fmtN(my)} ${dy < 0 ? '−' : '+'} ${Math.abs(dy)}) = <strong>${bonne}</strong>.` };
  }
  if (type === 1) {
    let x = rnd(1, 6) * pick([1, -1]), y = rnd(1, 6) * pick([1, -1]); if (Math.abs(x) === Math.abs(y)) y += y > 0 ? 1 : -1;
    const bonne = pt(-y, x);
    return { enonce: `On fait tourner le point M${pt(x, y)} d'un <strong>quart de tour</strong> (90°) autour de l'origine O, dans le <strong>sens inverse des aiguilles d'une montre</strong>. Quelles sont les coordonnées de son image ?`, choix: shuffle([bonne, pt(y, -x), pt(-x, -y), pt(y, x)]).map((v) => ({ v, html: v })), bonne, rep: bonne, notion,
      explication: `Une rotation d'un quart de tour dans le sens inverse des aiguilles transforme (x ; y) en (−y ; x). Ici : (${fmtN(-y)} ; ${fmtN(x)}) = <strong>${bonne}</strong>. Dessine-le sur un quadrillage pour vérifier ! (−x ; −y), ce serait un demi-tour : la symétrie centrale de centre O.` };
  }
  const E = pick([
    ['Quelle transformation fait <strong>glisser</strong> une figure, sans la tourner ni la retourner ?', 'une translation', 'La <strong>translation</strong> fait glisser la figure : tous les points bougent de la même façon, dans la même direction.'],
    ['Quelle transformation fait <strong>tourner</strong> une figure autour d\'un point, d\'un certain angle ?', 'une rotation', 'La <strong>rotation</strong> a un centre et un angle : chaque point tourne autour du centre, du même angle.'],
    ['Quelle transformation <strong>retourne</strong> une figure comme dans un miroir, de part et d\'autre d\'une droite ?', 'une symétrie axiale', 'La <strong>symétrie axiale</strong> retourne la figure par rapport à une droite (l\'axe), comme un pliage.'],
    ['Quelle transformation <strong>agrandit ou réduit</strong> une figure à partir d\'un point, sans changer sa forme ?', 'une homothétie', 'L\'<strong>homothétie</strong> a un centre et un rapport k : elle agrandit (k > 1) ou réduit (k < 1) la figure.'],
    ['À quelle rotation est-ce qu\'une symétrie centrale correspond ?', 'une rotation d\'un demi-tour', 'La symétrie de centre O fait faire un <strong>demi-tour</strong> (180°) autour de O.'],
    ['Quelle transformation <strong>ne conserve pas</strong> les longueurs ?', 'une homothétie', 'Translation, rotation et symétries conservent les longueurs, les angles et les aires. Une <strong>homothétie</strong> de rapport k multiplie les longueurs par k.'],
  ]);
  const opts = E[1].startsWith('une rotation d') ? ['une rotation d\'un demi-tour', 'une rotation d\'un quart de tour', 'une translation', 'une homothétie'] : ['une translation', 'une rotation', 'une symétrie axiale', 'une homothétie'];
  return { enonce: E[0], choix: opts.map((v) => ({ v, html: capitalize(v) })), bonne: E[1], rep: E[1], notion, explication: E[2] };
};

/* --- Homothéties, agrandissements et réductions --- */
GEN.homo = (p) => {
  const notion = 'Agrandissements et réductions';
  const type = pick(p < 0.4 ? [0, 1, 1, 2] : [0, 1, 2, 2, 3]);
  const k = pick([2, 3, 4, 0.5, 1.5, 2.5, 10]), agr = k > 1, nomk = `${agr ? 'un agrandissement' : 'une réduction'} de rapport ${fmtN(k)}`;
  if (type === 0) {
    const l = rnd(2, 12) * (k === 0.5 || k === 1.5 || k === 2.5 ? 2 : 1), r = l * k;
    return { enonce: `On fait <strong>${nomk}</strong> d'un triangle. Un côté mesure <strong>${l} cm</strong>. Combien mesure le côté correspondant sur la nouvelle figure ?`, saisie: { type: 'nombre', bonne: r, unite: 'cm' }, rep: `${fmtN(r)} centimètres`, notion,
      explication: `Dans ${nomk}, toutes les <strong>longueurs</strong> sont multipliées par ${fmtN(k)} : ${l} × ${fmtN(k)} = <strong>${fmtN(r)} cm</strong>. Les angles, eux, ne changent pas.` };
  }
  if (type === 1) {
    const A = rnd(2, 20) * 4, r = A * k * k;
    return { enonce: `Une figure a une aire de <strong>${A} cm²</strong>. On en fait <strong>${nomk}</strong>. Quelle est l'aire de la nouvelle figure ?`, saisie: { type: 'nombre', bonne: r, unite: 'cm²' }, rep: `${fmtN(r)} centimètres carrés`, notion,
      explication: `Les longueurs sont multipliées par ${fmtN(k)}, donc les <strong>aires</strong> par ${fmtN(k)}² = ${fmtN(k * k)} (dans les deux directions). ${A} × ${fmtN(k * k)} = <strong>${fmtN(r)} cm²</strong>. Ce n'est pas ${A} × ${fmtN(k)} !` };
  }
  if (type === 2) {
    const V = rnd(1, 12) * 8, r = V * k ** 3;
    return { enonce: `Un solide a un volume de <strong>${V} cm³</strong>. On en fait <strong>${nomk}</strong>. Quel est le volume du nouveau solide ?`, saisie: { type: 'nombre', bonne: r, unite: 'cm³' }, rep: `${fmtN(r)} centimètres cubes`, notion,
      explication: `Les longueurs sont multipliées par ${fmtN(k)}, donc les <strong>volumes</strong> par ${fmtN(k)}³ = ${fmtN(k ** 3)} (dans les trois directions). ${V} × ${fmtN(k ** 3)} = <strong>${fmtN(r)} cm³</strong>.` };
  }
  const OA = rnd(2, 8), K = pick([2, 3, 1.5, 0.5, -2, -1.5, -0.5, -3]), OAp = Math.abs(K) * OA, meme = K > 0;
  return { enonce: `Une homothétie de centre O transforme A en A'. On a <strong>OA = ${OA} cm</strong>, <strong>OA' = ${fmtN(OAp)} cm</strong>, et A' est <strong>${meme ? 'du même côté que A' : 'de l\'autre côté de O'}</strong> (O, A, A' alignés). Quel est le rapport de l'homothétie ?`, saisie: { type: 'nombre', bonne: K, neg: true }, rep: fmtN(K), notion,
    voix: `Une homothétie de centre O transforme A en A prime. O A mesure ${OA} centimètres, O A prime ${fmtN(OAp)} centimètres, et A prime est ${meme ? 'du même côté que A' : 'de l\'autre côté de O'}. Quel est le rapport de l'homothétie ?`,
    explication: `${fmtN(OAp)} ÷ ${OA} = ${fmtN(Math.abs(K))}. ${meme ? 'A\' est du même côté que A : le rapport est <strong>positif</strong>' : 'A\' est de l\'autre côté du centre : le rapport est <strong>négatif</strong>'}, k = <strong>${fmtN(K)}</strong>.${Math.abs(K) < 1 ? ' Comme |k| < 1, c\'est une réduction.' : ' Comme |k| > 1, c\'est un agrandissement.'}` };
};

/* ============================================================
   LES QUIZ DE COURS
   À la fin de chaque domaine et de chaque niveau : des questions de cours, toujours les mêmes,
   tirées au hasard dans la banque (12 par partie). Elles reviennent d'une partie à l'autre,
   pour être apprises par cœur.
   Une question : { q, r, f, e } pour un choix (r = la bonne réponse, f = les fausses),
                  { q, r, u, e } pour une réponse à écrire (r est un nombre, u l'unité).
   Pour modifier un quiz : on ajoute, retire ou corrige une ligne ici, rien d'autre à toucher.
   ============================================================ */
const QUIZ = {
  'ce-nombres': [
    { q: 'Quel est le résultat d\'une addition ?', r: 'la somme', f: ['la différence', 'le produit'], e: 'Le résultat d\'une addition est <strong>la somme</strong> : 3 + 4 = 7, 7 est la somme de 3 et 4.' },
    { q: 'Quel est le résultat d\'une soustraction ?', r: 'la différence', f: ['la somme', 'le produit'], e: 'Le résultat d\'une soustraction est <strong>la différence</strong> : 9 − 4 = 5.' },
    { q: 'Quel est le résultat d\'une multiplication ?', r: 'le produit', f: ['la somme', 'la différence'], e: 'Le résultat d\'une multiplication est <strong>le produit</strong> : 6 × 7 = 42.' },
    { q: 'Combien d\'unités dans une dizaine ?', r: 10, u: 'unités', e: '1 dizaine = <strong>10 unités</strong>.' },
    { q: 'Combien de dizaines dans une centaine ?', r: 10, u: 'dizaines', e: '1 centaine = <strong>10 dizaines</strong> = 100 unités.' },
    { q: 'Combien d\'unités dans un millier ?', r: 1000, u: 'unités', e: '1 millier = 10 centaines = <strong>1 000 unités</strong>.' },
    { q: 'Quel nombre vient juste après 999 ?', r: 1000, e: '999 + 1 = <strong>1 000</strong> (mille).' },
    { v: 'Que veut dire le signe en forme de pointe tournée vers la gauche ?', q: 'Que veut dire le signe &lt; ?', r: 'plus petit que', f: ['plus grand que', 'égal à'], e: '&lt; veut dire <strong>plus petit que</strong> : la pointe montre le plus petit nombre (3 &lt; 8).' },
    { v: 'Que veut dire le signe en forme de pointe tournée vers la droite ?', q: 'Que veut dire le signe &gt; ?', r: 'plus grand que', f: ['plus petit que', 'égal à'], e: '&gt; veut dire <strong>plus grand que</strong> : l\'ouverture est du côté du plus grand nombre (8 &gt; 3).' },
    { q: 'À quoi revient le fait de multiplier un nombre par 10 ?', r: 'écrire un 0 à sa droite', f: ['ajouter 10', 'enlever un 0'], e: 'Multiplier par 10, c\'est <strong>écrire un 0 à droite</strong> : les unités deviennent des dizaines (23 × 10 = 230).' },
    { q: 'Que désigne le double d\'un nombre ?', r: 'ce nombre ajouté à lui-même', f: ['ce nombre multiplié par 10', 'la moitié de ce nombre'], e: 'Le double, c\'est le nombre <strong>ajouté à lui-même</strong>, ou multiplié par 2 : le double de 7 est 14.' },
    { q: 'Que désigne la moitié d\'un nombre ?', r: 'ce nombre partagé en 2 parts égales', f: ['ce nombre multiplié par 2', 'ce nombre moins 2'], e: 'La moitié, c\'est une des <strong>2 parts égales</strong> : la moitié de 14 est 7.' },
    { q: 'Est-ce que 3 × 8 = 8 × 3 ?', r: 'oui, toujours', f: ['non, jamais', 'seulement pour les petits nombres'], e: '<strong>Oui</strong> : on peut toujours changer l\'ordre des nombres d\'une multiplication, le résultat ne change pas. 3 × 8 = 8 × 3 = 24.' },
    { q: 'Quelle opération est-ce qu\'on peut faire pour vérifier une soustraction ?', r: 'une addition', f: ['une multiplication', 'une autre soustraction'], e: 'On vérifie avec <strong>une addition</strong> : si 52 − 17 = 35, alors 35 + 17 = 52.' },
    { q: 'Comment s\'écrit le partage de 12 en 3 parts égales ?', r: '12 ÷ 3', f: ['12 − 3', '12 × 3'], e: 'Partager en parts égales, c\'est <strong>diviser</strong> : 12 ÷ 3 = 4.' },
    { q: 'Dans une fraction, qu\'est-ce que le nombre du bas indique ?', r: 'en combien de parts égales on partage', f: ['combien de parts on prend', 'la taille de chaque part'], e: 'Le nombre du bas dit <strong>en combien de parts égales</strong> on partage l\'unité ; le nombre du haut dit combien on en prend.' },
    { q: 'Comment s\'écrit un quart ?', r: '1/4', f: ['1/3', '4/1'], e: 'Un quart, c\'est une part sur quatre : <strong>1/4</strong>.' },
    { q: 'Combien de quarts est-ce qu\'il faut pour faire une unité ?', r: 4, u: 'quarts', e: '<strong>4 quarts</strong> font une unité entière : 4/4 = 1.' },
    { q: 'Quand on gagne, on reçoit, on ajoute : quelle opération est-ce qu\'on fait ?', r: 'une addition', f: ['une soustraction', 'une division'], e: 'Gagner, recevoir, réunir : on fait <strong>une addition</strong>.' },
    { q: 'Quand il y a plusieurs fois la même quantité, quelle opération est-ce qu\'on fait ?', r: 'une multiplication', f: ['une addition de deux nombres', 'une soustraction'], e: 'Plusieurs fois la même quantité : c\'est <strong>une multiplication</strong> (5 paquets de 6, c\'est 5 × 6).' },
  ],
  'ce-grandeurs': [
    { q: '1 m = … cm', r: 100, u: 'cm', e: '1 mètre = <strong>100 centimètres</strong>.' },
    { q: '1 km = … m', r: 1000, u: 'm', e: '1 kilomètre = <strong>1 000 mètres</strong>.' },
    { q: '1 cm = … mm', r: 10, u: 'mm', e: '1 centimètre = <strong>10 millimètres</strong>.' },
    { q: '1 kg = … g', r: 1000, u: 'g', e: '1 kilogramme = <strong>1 000 grammes</strong>.' },
    { q: '1 L = … cL', r: 100, u: 'cL', e: '1 litre = <strong>100 centilitres</strong>.' },
    { q: '1 heure = … minutes', r: 60, u: 'min', e: '1 heure = <strong>60 minutes</strong>.' },
    { q: '1 minute = … secondes', r: 60, u: 's', e: '1 minute = <strong>60 secondes</strong>.' },
    { q: '1 jour = … heures', r: 24, u: 'h', e: '1 jour = <strong>24 heures</strong>.' },
    { q: '1 semaine = … jours', r: 7, u: 'jours', e: '1 semaine = <strong>7 jours</strong>.' },
    { q: '1 année = … mois', r: 12, u: 'mois', e: '1 année = <strong>12 mois</strong>.' },
    { q: '1 euro = … centimes', r: 100, u: 'centimes', e: '1 euro = <strong>100 centimes</strong>.' },
    { q: 'Sur une horloge, qu\'est-ce que la petite aiguille indique ?', r: 'les heures', f: ['les minutes', 'les secondes'], e: 'La petite aiguille indique <strong>les heures</strong> ; la grande, les minutes.' },
    { q: 'Combien de temps dure une demi-heure ?', r: '30 minutes', f: ['15 minutes', '50 minutes'], e: 'La moitié de 60 minutes : <strong>30 minutes</strong>.' },
    { q: 'Combien de temps dure un quart d\'heure ?', r: '15 minutes', f: ['25 minutes', '4 minutes'], e: '60 ÷ 4 = <strong>15 minutes</strong>.' },
    { q: 'Que désigne le périmètre d\'une figure ?', r: 'la longueur de son tour', f: ['la place qu\'elle occupe', 'la longueur de son plus grand côté'], e: 'Le périmètre est <strong>la longueur du tour</strong> de la figure : on additionne tous ses côtés.' },
    { q: 'Quel instrument est-ce que j\'utilise pour mesurer la longueur d\'un cahier ?', r: 'la règle graduée', f: ['la balance', 'le compas'], e: 'On mesure une longueur avec <strong>la règle graduée</strong>.' },
    { q: 'Quel instrument est-ce que j\'utilise pour peser des pommes ?', r: 'une balance', f: ['une règle', 'un verre doseur'], e: 'On pèse avec <strong>une balance</strong> ; la masse se mesure en grammes ou en kilogrammes.' },
    { q: 'Combien de jours a le mois de février, une année ordinaire ?', r: 28, u: 'jours', e: 'Février a <strong>28 jours</strong> (et 29 les années bissextiles, tous les 4 ans).' },
    { q: 'Quelle unité pour la longueur d\'un trajet entre deux villes ?', r: 'le kilomètre', f: ['le centimètre', 'le mètre'], e: 'Pour les grandes distances : <strong>le kilomètre</strong>.' },
  ],
  'ce-geometrie': [
    { q: 'Combien de côtés a un triangle ?', r: 3, u: 'côtés', e: 'Un triangle a <strong>3 côtés</strong> et 3 sommets.' },
    { q: 'Qu\'est-ce qui caractérise un carré ?', r: '4 côtés égaux et 4 angles droits', f: ['4 côtés égaux, sans angle droit', '2 longueurs et 2 largeurs'], e: 'Un carré a <strong>4 côtés de même longueur et 4 angles droits</strong>.' },
    { q: 'Combien d\'angles droits a un rectangle ?', r: 4, u: 'angles droits', e: 'Un rectangle a <strong>4 angles droits</strong>.' },
    { q: 'Qu\'est-ce qui caractérise un losange ?', r: '4 côtés de même longueur', f: ['4 angles droits', '3 côtés égaux'], e: 'Un losange a <strong>4 côtés de même longueur</strong>.' },
    { q: 'Qu\'est-ce qui caractérise un triangle rectangle ?', r: 'un angle droit', f: ['trois côtés égaux', 'quatre côtés'], e: 'Un triangle rectangle a <strong>un angle droit</strong>.' },
    { q: 'Quel instrument est-ce que j\'utilise pour vérifier qu\'un angle est droit ?', r: 'l\'équerre', f: ['le compas', 'la règle'], e: 'On vérifie un angle droit avec <strong>l\'équerre</strong>.' },
    { q: 'Quel instrument est-ce que j\'utilise pour tracer un cercle ?', r: 'le compas', f: ['l\'équerre', 'la règle'], e: 'On trace un cercle avec <strong>le compas</strong>.' },
    { q: 'Comment nommer un segment qui va du centre jusqu\'au cercle ?', r: 'un rayon', f: ['un diamètre', 'un côté'], e: 'C\'est <strong>un rayon</strong>.' },
    { q: 'Comment nommer un segment qui traverse le cercle en passant par le centre ?', r: 'un diamètre', f: ['un rayon', 'un axe'], e: 'C\'est <strong>un diamètre</strong> ; il mesure deux rayons.' },
    { q: 'Le diamètre d\'un cercle mesure combien de rayons ?', r: 2, u: 'rayons', e: 'Le diamètre mesure <strong>2 rayons</strong>.' },
    { q: 'Combien de faces a un cube ?', r: 6, u: 'faces', e: 'Un cube a <strong>6 faces</strong>, qui sont des carrés.' },
    { q: 'Quelle forme ont les faces d\'un cube ?', r: 'carrés', f: ['rectangles', 'triangles'], e: 'Les 6 faces du cube sont des <strong>carrés</strong> identiques.' },
    { q: 'Quelle forme ont les faces d\'un pavé droit ?', r: 'rectangles', f: ['triangles', 'disques'], e: 'Les faces d\'un pavé droit sont des <strong>rectangles</strong> (comme une boîte à chaussures).' },
    { q: 'Combien de sommets a un cube ?', r: 8, u: 'sommets', e: 'Un cube a <strong>8 sommets</strong> : 4 en haut, 4 en bas.' },
    { q: 'Quel solide peut rouler dans toutes les directions ?', r: 'la boule', f: ['le cube', 'la pyramide'], e: '<strong>La boule</strong> est toute ronde : elle roule dans tous les sens.' },
    { q: 'Quel solide a une pointe et une base en forme de disque ?', r: 'le cône', f: ['le cylindre', 'la pyramide'], e: 'C\'est <strong>le cône</strong>, comme un cornet de glace.' },
    { q: 'Un axe de symétrie partage une figure en deux moitiés. Comment sont ces deux moitiés ?', r: 'qui se superposent quand on plie', f: ['de couleurs différentes', 'de formes différentes'], e: 'En pliant le long de l\'axe, les deux moitiés <strong>se superposent exactement</strong>.' },
    { q: 'Pour nommer la case B3 d\'un quadrillage, qu\'est-ce qu\'on donne d\'abord ?', r: 'la lettre de la colonne', f: ['le numéro de la ligne', 'le nombre de cases'], e: 'D\'abord <strong>la lettre de la colonne</strong>, puis le numéro de la ligne. Sur ce quadrillage, la case B3 est dans la colonne B, et dans la ligne 3.',
      figC: () => figQuadrillage(5, 4, [[1, 1]], { reperes: true }) },   /* 30 déc. 2026 (Stéphane, M66) : un exemple de quadrillage, dans la correction */
  ],
  'cm-nombres': [
    { q: 'Un million, c\'est combien de milliers ?', r: 1000, u: 'milliers', e: '1 million = <strong>1 000 milliers</strong> = 1 000 000.' },
    { q: 'Combien de zéros s\'écrivent dans un milliard ?', r: 9, u: 'zéros', e: '1 milliard = 1 000 000 000 : <strong>9 zéros</strong>.' },
    { q: 'Dans 3,47, quel est le rang du chiffre 4 ?', r: 'dixièmes', f: ['centièmes', 'dizaines'], e: 'Juste après la virgule : <strong>les dixièmes</strong> ; ensuite les centièmes (7).' },
    { q: '1 dixième = … centièmes', r: 10, u: 'centièmes', e: '1 dixième = <strong>10 centièmes</strong> (0,1 = 0,10).' },
    { q: '1 unité = … dixièmes', r: 10, u: 'dixièmes', e: '1 unité = <strong>10 dixièmes</strong>.' },
    { q: 'Quel est le plus grand : 2,9 ou 2,15 ?', r: '2,9', f: ['2,15', 'ils sont égaux'], e: '2,9 = 2,90 et 90 centièmes &gt; 15 centièmes : <strong>2,9</strong> est le plus grand. Ce n\'est pas le nombre de chiffres qui compte !' },
    { q: 'Que dire de 3,5 et de 3,50 ?', r: 'le même nombre', f: ['deux nombres différents', '3,50 est plus grand'], e: 'Un 0 à la fin de la partie décimale ne change rien : 3,5 = 3,50, <strong>le même nombre</strong>.' },
    { q: 'Écris 1/2 sous forme décimale.', r: 0.5, e: '1/2 = 1 ÷ 2 = <strong>0,5</strong>.' },
    { q: 'Écris 1/4 sous forme décimale.', r: 0.25, e: '1/4 = 25/100 = <strong>0,25</strong>.' },
    { q: 'Écris 1/10 sous forme décimale.', r: 0.1, e: '1/10, un dixième = <strong>0,1</strong>.' },
    { q: 'Dans une fraction, comment nommer le nombre du haut ?', r: 'le numérateur', f: ['le dénominateur', 'le quotient'], e: 'En haut, <strong>le numérateur</strong> (combien de parts on prend) ; en bas, le dénominateur.' },
    { q: 'Dans une fraction, comment nommer le nombre du bas ?', r: 'le dénominateur', f: ['le numérateur', 'le diviseur'], e: 'En bas, <strong>le dénominateur</strong> : en combien de parts on partage.' },
    { q: 'Quand est-ce qu\'une fraction est plus grande que 1 ?', r: 'le numérateur est plus grand que le dénominateur', f: ['le dénominateur est plus grand que le numérateur', 'les deux nombres sont pairs'], e: 'Plus grande que 1 quand <strong>le numérateur est plus grand que le dénominateur</strong> : 7/4 &gt; 1.' },
    { q: 'Quel est le résultat d\'une division ?', r: 'le quotient', f: ['le produit', 'le reste'], e: 'Le résultat d\'une division est <strong>le quotient</strong>.' },
    { q: 'Dans une division euclidienne, comment est toujours le reste ?', r: 'plus petit que le diviseur', f: ['plus grand que le diviseur', 'égal à zéro'], e: 'Le reste est toujours <strong>plus petit que le diviseur</strong> ; sinon, on pourrait encore faire un paquet.' },
    { q: 'Multiplier un nombre décimal par 100 : de combien de rangs est-ce qu\'on déplace ses chiffres ?', r: '2 rangs vers la gauche', f: ['2 rangs vers la droite', '1 rang vers la gauche'], e: 'Chaque chiffre monte de <strong>2 rangs vers la gauche</strong> (la virgule semble aller de 2 rangs vers la droite) : 3,47 × 100 = 347.' },
    { q: 'Qu\'est-ce que diviser par 10 fait au nombre ?', r: '10 fois plus petit', f: ['10 fois plus grand', '10 de moins'], e: 'Diviser par 10, c\'est rendre le nombre <strong>10 fois plus petit</strong> : 45 ÷ 10 = 4,5.' },
    { q: 'Pour additionner deux nombres décimaux posés, qu\'est-ce qu\'on aligne ?', r: 'les virgules', f: ['les derniers chiffres à droite', 'les premiers chiffres à gauche'], e: 'On aligne <strong>les virgules</strong>, donc les unités sous les unités, les dixièmes sous les dixièmes.' },
    { q: 'Est-ce que 1/2 = 2/4 ?', r: 'oui', f: ['non'], e: '<strong>Oui</strong> : si on partage chaque moitié en 2, on obtient 2 quarts.' },
    { q: 'Combien de chiffres après la virgule dans le résultat de 1,2 × 0,3 ?', r: 2, u: 'chiffres', e: '1 chiffre + 1 chiffre = <strong>2 chiffres</strong> après la virgule : 1,2 × 0,3 = 0,36.' },
  ],
  'cm-grandeurs': [
    { q: 'Comment calculer l\'aire d\'un rectangle ?', r: 'longueur × largeur', f: ['(longueur + largeur) × 2', 'longueur + largeur'], e: 'Aire du rectangle = <strong>longueur × largeur</strong>.' },
    { q: 'Comment calculer le périmètre d\'un rectangle ?', r: '(longueur + largeur) × 2', f: ['longueur × largeur', 'longueur × 4'], e: 'Périmètre du rectangle = <strong>(longueur + largeur) × 2</strong>.' },
    { q: 'Comment calculer l\'aire d\'un carré de côté c ?', r: 'c × c', f: ['c × 4', 'c + c'], e: 'Aire du carré = <strong>côté × côté</strong>. (Le périmètre, lui, est c × 4.)' },
    { q: 'En quelles unités est-ce qu\'on mesure une aire ?', r: 'cm², m²…', f: ['cm, m…', 'cm³, m³…'], e: 'Une aire se mesure en unités « carrées » : <strong>cm², m²</strong>.' },
    { q: 'En quelles unités est-ce qu\'on mesure un volume ?', r: 'cm³, m³…', f: ['cm², m²…', 'cm, m…'], e: 'Un volume se mesure en unités « cubes » : <strong>cm³, m³</strong> (et en litres pour les contenances).' },
    { q: 'Comment calculer le volume d\'un pavé droit ?', r: 'longueur × largeur × hauteur', f: ['longueur + largeur + hauteur', 'longueur × largeur'], e: 'Volume du pavé droit = <strong>longueur × largeur × hauteur</strong>.' },
    { q: 'Un angle droit mesure… (en degrés)', r: 90, u: '°', e: 'Un angle droit mesure <strong>90°</strong>.' },
    { q: 'Un angle plat mesure… (en degrés)', r: 180, u: '°', e: 'Un angle plat mesure <strong>180°</strong> : ses côtés forment une ligne droite.' },
    { q: 'Qu\'est-ce qu\'un angle aigu ?', r: 'plus petit qu\'un angle droit', f: ['plus grand qu\'un angle droit', 'égal à un angle droit'], e: 'Un angle aigu est <strong>plus petit qu\'un angle droit</strong> (moins de 90°).' },
    { q: 'Qu\'est-ce qu\'un angle obtus ?', r: 'plus grand qu\'un angle droit', f: ['plus petit qu\'un angle droit', 'égal à 180°'], e: 'Un angle obtus est <strong>plus grand qu\'un angle droit</strong> (entre 90° et 180°).' },
    { q: 'Quel instrument est-ce qu\'on utilise pour mesurer un angle en degrés ?', r: 'le rapporteur', f: ['l\'équerre', 'le compas'], e: 'On mesure un angle avec <strong>le rapporteur</strong>.' },
    { q: 'À quoi correspond 50 % ?', r: 'la moitié', f: ['le quart', 'le dixième'], e: '50 % = 50/100 = <strong>la moitié</strong>.' },
    { q: 'À quoi correspond 25 % ?', r: 'le quart', f: ['la moitié', 'le cinquième'], e: '25 % = 25/100 = <strong>le quart</strong>.' },
    { q: 'À quoi correspond 10 % ?', r: 'le dixième', f: ['la moitié', 'le centième'], e: '10 % = 10/100 = <strong>le dixième</strong>.' },
    { q: '1 m = … dm', r: 10, u: 'dm', e: '1 mètre = <strong>10 décimètres</strong>.' },
    { q: '1 L = … mL', r: 1000, u: 'mL', e: '1 litre = <strong>1 000 millilitres</strong>.' },
    { q: '1 tonne = … kg', r: 1000, u: 'kg', e: '1 tonne = <strong>1 000 kilogrammes</strong>.' },
    { q: '1 m² = … dm²', r: 100, u: 'dm²', e: '1 m² = 10 dm × 10 dm = <strong>100 dm²</strong>.' },
    { q: 'Dans une situation de proportionnalité, si une quantité double, que fait l\'autre ?', r: 'double aussi', f: ['reste la même', 'diminue de moitié'], e: 'En proportionnalité, l\'autre quantité <strong>double aussi</strong>.' },
    { q: 'Que signifie une vitesse de 60 km/h ?', r: '60 km parcourus en 1 heure', f: ['60 km parcourus en 1 minute', '1 km parcouru en 60 heures'], e: '60 km/h : <strong>60 kilomètres en 1 heure</strong>.' },
    { q: 'Combien de secondes dans une heure ?', r: 3600, u: 's', e: '60 × 60 = <strong>3 600 secondes</strong>.' },
  ],
  'cm-geometrie': [
    { q: 'Deux droites perpendiculaires se coupent. Quel angle est-ce qu\'elles forment ?', r: 'un angle droit', f: ['un angle aigu', 'un angle plat'], e: 'Deux droites perpendiculaires se coupent en formant <strong>un angle droit</strong>.' },
    { q: 'Qu\'est-ce qui caractérise deux droites parallèles ?', r: 'ne se coupent jamais', f: ['se coupent à angle droit', 'se coupent une fois'], e: 'Deux droites parallèles <strong>ne se coupent jamais</strong> : l\'écart entre elles reste le même.' },
    { q: 'Quel instrument est-ce que j\'utilise pour tracer une perpendiculaire ?', r: 'l\'équerre', f: ['le compas', 'le rapporteur'], e: 'On trace une perpendiculaire avec <strong>l\'équerre</strong>.' },
    { q: 'Qu\'est-ce qui caractérise un triangle isocèle ?', r: '2 côtés de même longueur', f: ['3 côtés de même longueur', 'un angle droit'], e: 'Un triangle isocèle a <strong>2 côtés de même longueur</strong>.' },
    { q: 'Qu\'est-ce qui caractérise un triangle équilatéral ?', r: '3 côtés de même longueur', f: ['2 côtés de même longueur', 'un angle droit'], e: 'Un triangle équilatéral a <strong>3 côtés de même longueur</strong>.' },
    { q: 'Qu\'est-ce qui caractérise les diagonales d\'un rectangle ?', r: 'ont la même longueur', f: ['sont perpendiculaires', 'n\'ont rien de particulier'], e: 'Les diagonales d\'un rectangle <strong>ont la même longueur</strong> et se coupent en leur milieu.' },
    { q: 'Qu\'est-ce qui caractérise les diagonales d\'un losange ?', r: 'sont perpendiculaires', f: ['ont toujours la même longueur', 'sont parallèles'], e: 'Les diagonales d\'un losange <strong>sont perpendiculaires</strong> et se coupent en leur milieu.' },
    { q: 'Combien d\'arêtes a un cube ?', r: 12, u: 'arêtes', e: 'Un cube a <strong>12 arêtes</strong> : 4 en haut, 4 en bas, 4 verticales.' },
    { q: 'Combien de sommets a un pavé droit ?', r: 8, u: 'sommets', e: 'Un pavé droit a <strong>8 sommets</strong>, comme le cube.' },
    { q: 'Un patron de cube est formé de combien de carrés ?', r: 6, u: 'carrés', e: '<strong>6 carrés</strong>, un pour chaque face.' },
    { q: 'Combien d\'axes de symétrie a un carré ?', r: 4, u: 'axes', e: 'Un carré a <strong>4 axes</strong> : 2 diagonales et 2 médianes.' },
    { q: 'Combien d\'axes de symétrie a un rectangle (qui n\'est pas un carré) ?', r: 2, u: 'axes', e: 'Un rectangle a <strong>2 axes</strong> de symétrie.' },
    { q: 'Combien d\'axes de symétrie a un triangle équilatéral ?', r: 3, u: 'axes', e: 'Un triangle équilatéral a <strong>3 axes</strong>.' },
    { q: 'Combien d\'axes de symétrie a un cercle ?', r: 'une infinité d\'axes de symétrie', f: ['un seul axe de symétrie', 'aucun axe de symétrie'], e: 'Toute droite qui passe par le centre est un axe : un cercle a <strong>une infinité d\'axes</strong>.' },
    { q: 'Quelle forme ont les bases d\'un cylindre ?', r: 'disques', f: ['rectangles', 'triangles'], e: 'Les deux bases d\'un cylindre sont des <strong>disques</strong>.' },
    { q: 'Quelle forme ont les faces latérales d\'un prisme droit ?', r: 'rectangles', f: ['triangles', 'disques'], e: 'Les faces latérales d\'un prisme droit sont des <strong>rectangles</strong>.' },
    { q: 'Quelle forme ont les faces latérales d\'une pyramide ?', r: 'triangles', f: ['rectangles', 'carrés'], e: 'Les faces latérales d\'une pyramide sont des <strong>triangles</strong>.' },
    { q: 'Dans un programme, que fait l\'instruction « tourner à droite » au lutin ?', r: 'd\'un quart de tour, vers sa droite à lui', f: ['d\'un demi-tour', 'vers la droite de l\'écran, toujours'], e: 'Le lutin pivote d\'<strong>un quart de tour vers sa propre droite</strong> : il faut se mettre à sa place.' },
  ],
};
/* les quiz deviennent des questions comme les autres (même affichage, même score) */
const NOTION_QUIZ = { 'ce-nombres': 'Cours : nombres et calculs', 'ce-grandeurs': 'Cours : grandeurs et mesures', 'ce-geometrie': 'Cours : espace et géométrie', 'cm-nombres': 'Cours : nombres et calculs', 'cm-grandeurs': 'Cours : grandeurs et mesures', 'cm-geometrie': 'Cours : espace et géométrie' };
/* 30 déc. 2026 (Stéphane : « remettre à chaque fois un exemple, un schéma, pour redonner l'image du triangle équilatéral
   ou d'autres notions ») : dans les questions de cours de géométrie, la figure de la notion vient dans la correction. */
function figureNotion(q) {
  const t = String(q || '').replace(/<[^>]+>/g, ' ').toLowerCase();
  const W = 320, H = 240;
  const tri = (a, b, c, L, o = {}) => figPolygone(centre(pointsTriangle(a, b, c, 34), W, H), L, o);
  if (/médiatrice/.test(t)) return figMediatrice();
  if (/triangle équilatéral|triangles équilatéraux/.test(t)) return tri(4, 4, 4, ['4 cm', '4 cm', '4 cm'], { label: 'Un triangle équilatéral : 3 côtés de même longueur' });
  if (/triangle isocèle|triangles isocèles/.test(t)) return tri(3, 5, 5, ['5 cm', '3 cm', '5 cm'], { label: 'Un triangle isocèle : 2 côtés de même longueur' });
  if (/triangle rectangle|triangles rectangles/.test(t)) return figPolygone(centre([[0, 0], [170, 0], [0, -120]], W, H), null, { droits: [0], label: 'Un triangle rectangle : un angle droit' });
  if (/\blosange/.test(t)) return figPolygone(centre([[0, 0], [80, -60], [160, 0], [80, 60]], W, H), ['3 cm', '3 cm', '3 cm', '3 cm'], { label: 'Un losange : 4 côtés de même longueur' });
  if (/parallélogramme/.test(t)) return figPolygone(centre([[0, 0], [160, 0], [210, -100], [50, -100]], W, H), null, { label: 'Un parallélogramme : les côtés opposés sont parallèles' });
  if (/\bcarrés?\b/.test(t) && !/mètre carré|carré d|au carré|carrés? de/.test(t)) return figPolygone(centre([[0, 0], [130, 0], [130, -130], [0, -130]], W, H), ['3 cm', '3 cm', '3 cm', '3 cm'], { droits: [0, 1, 2, 3], label: 'Un carré : 4 côtés égaux et 4 angles droits' });
  if (/\brectangles?\b/.test(t) && !/triangle/.test(t)) return figPolygone(centre([[0, 0], [190, 0], [190, -110], [0, -110]], W, H), ['5 cm', '3 cm', '5 cm', '3 cm'], { droits: [0, 1, 2, 3], label: 'Un rectangle : 4 angles droits' });
  if (/\bcubes?\b/.test(t)) return figSolide('cube');
  if (/pavé/.test(t)) return figSolide('pave');
  if (/cylindre/.test(t)) return figSolide('cylindre');
  if (/\bcônes?\b/.test(t)) return figSolide('cone');
  if (/pyramide/.test(t)) return figSolide('pyramide');
  if (/\bboule|sphère/.test(t)) return figSolide('boule');
  if (/angle droit/.test(t)) return figAngle(90, 10, true);
  if (/angle aigu/.test(t)) return figAngle(50, 10);
  if (/angle obtus/.test(t)) return figAngle(130, 10);
  if (/diamètre/.test(t)) return figCercle('diametre', 20);
  if (/rayon/.test(t)) return figCercle('rayon', 30);
  return '';
}
function questionsQuiz(cle, n) {
  return shuffle(QUIZ[cle]).slice(0, n).map((x) => {
    const base = { figureCorrection: typeof x.figC === 'function' ? x.figC() : (x.figC || figureNotion(`${x.q} ${x.r}`) || undefined),   /* 30 déc. 2026 : une figure dans la correction d'une question de cours */
      enonce: `<span class="mm-cours">Question de cours</span>${x.q.replace(/…/, '<span class="mm-trou">…</span>')}`, voix: x.v || (typeof x.r === 'number' ? x.q : x.q.replace(/…/g, '')), explication: x.e, notion: NOTION_QUIZ[cle], court: x.q.replace(/<[^>]+>/g, '') };
    if (typeof x.r === 'number') return { ...base, saisie: { type: 'nombre', bonne: x.r, unite: x.u, neg: x.r < 0 }, rep: fmtN(x.r) };
    return { ...base, choix: shuffle([x.r, ...x.f]).map((v) => ({ v, html: v })), bonne: x.r, rep: x.r };
  });
}

/* ============================================================
   LE MÉTIER D'ARCHITECTE : LES FORMES DES BÂTIMENTS (CE) — 8 déc. 2026, idée de Stéphane
   Prolongement de « Les solides » : les civilisations ont imaginé leurs lieux sacrés en pyramide (Égypte,
   Mayas), en coupole, c'est-à-dire en demi-boule (le Panthéon de Rome), en pavé droit (les temples grecs et
   romains) ; nos maisons sont des pavés droits ou des cubes, mais la boule peut aussi inspirer (le Palais
   Bulles). L'élève reconnaît le solide dans une vraie photo (Wikimedia Commons), puis répond à quelques
   questions sur le métier d'architecte.
   ============================================================ */
const ARCHI_SOLIDES = [
  { v: 'cube', html: 'Un cube' }, { v: 'pave', html: 'Un pavé droit' }, { v: 'boule', html: 'Une boule' },
  { v: 'cylindre', html: 'Un cylindre' }, { v: 'cone', html: 'Un cône' }, { v: 'pyramide', html: 'Une pyramide' },
];
const ARCHI_NOM = Object.fromEntries(ARCHI_SOLIDES.map((s) => [s.v, s.html.toLowerCase()]));
const ARCHI_PHOTOS = [
  { f: 'Great Pyramid of Giza.jpg', nom: 'Le tombeau du roi Khéops, en Égypte', r: 'pyramide',
    e: 'Il y a environ 4 500 ans, les Égyptiens ont bâti le tombeau de leur roi Khéops en forme de <strong>pyramide</strong> : une base carrée et quatre faces triangulaires qui montent vers le ciel.' },
  { f: 'El Castillo Stitch 2008 Edit 1.jpg', nom: 'Le temple de Kukulcán à Chichén Itzá, au Mexique', r: 'pyramide',
    e: 'Les Mayas ont élevé leurs temples au sommet de <strong>pyramides</strong> à marches : un escalier monte sur chaque face jusqu\'au temple.' },
  { f: 'Louvre Museum Wikimedia Commons.jpg', nom: 'L\'entrée du musée du Louvre, à Paris', r: 'pyramide',
    e: 'En 1989, l\'architecte Ieoh Ming Pei a imaginé une <strong>pyramide</strong> de verre pour l\'entrée du musée du Louvre : la forme la plus ancienne, avec un matériau moderne.' },
  { f: 'Pantheon (Rome) - Dome exterior.jpg', nom: 'La coupole du Panthéon, à Rome', r: 'boule', question: 'Cette coupole, c\'est la moitié de quel solide ?',
    e: 'Une coupole, c\'est la moitié d\'une <strong>boule</strong> : une demi-boule. Les Romains ont posé celle du Panthéon sur un grand cylindre, il y a presque 2 000 ans.' },
  { f: 'Paris Parc de la Villette La Géode 01.jpg', nom: 'La Géode, à Paris', r: 'boule',
    e: 'La Géode est une grande <strong>boule</strong> de miroirs, imaginée par l\'architecte Adrien Fainsilber. À l\'intérieur, on regarde des films sur un écran en demi-boule.' },
  { f: 'The Atomium, Brussels - 54578545913.jpg', nom: 'L\'Atomium, à Bruxelles', r: 'boule',
    e: 'L\'Atomium est fait de neuf <strong>boules</strong> reliées par des tubes, des cylindres. Il représente les atomes d\'un morceau de fer, grossis des milliards de fois.' },
  { f: 'Théoule-sur-Mer-Miramar, Le Paleis Bulles - panoramio.jpg', nom: 'Le Palais Bulles, à Théoule-sur-Mer', r: 'boule',
    e: 'L\'architecte Antti Lovag n\'aimait pas les angles droits : il a imaginé une maison faite de <strong>boules</strong>, comme des bulles posées sur la colline, au bord de la mer.' },
  { f: 'Maison Carree in Nimes (16).jpg', nom: 'La Maison carrée, à Nîmes', r: 'pave',
    e: 'Malgré son nom, ce n\'est pas un cube : ce temple romain est un <strong>pavé droit</strong> entouré de colonnes, avec un toit à deux pentes. Les Romains l\'ont construit il y a plus de 2 000 ans.' },
  { f: 'The Parthenon in Athens.jpg', nom: 'Le Parthénon, à Athènes', r: 'pave',
    e: 'Les Grecs ont bâti leurs temples en forme de <strong>pavé droit</strong>, entouré de colonnes. Le Parthénon était le temple de la déesse Athéna.' },
  { f: '1503 Kubuswoningen, Rotterdam 019.jpg', nom: 'Des maisons à Rotterdam, aux Pays-Bas', r: 'cube',
    e: 'L\'architecte Piet Blom s\'est inspiré du <strong>cube</strong> : il a posé chaque maison sur une de ses pointes, comme les arbres d\'une forêt. Elles ont été construites en 1984.' },
  { f: "Brunelleschi's Dome, Florence Cathedral.jpg", nom: 'La coupole de la cathédrale de Florence, en Italie', r: 'boule', question: 'Cette coupole, c\'est la moitié de quel solide ?',
    e: 'C\'est une demi-<strong>boule</strong>. Filippo Brunelleschi l\'a achevée en 1436 : c\'est la première très grande coupole bâtie en Europe depuis l\'Antiquité. Il s\'était inspiré de celle du Panthéon, à Rome.' },
  { f: 'The Leaning Tower of Pisa SB.jpeg', nom: 'La tour penchée de Pise, en Italie', r: 'cylindre',
    e: 'La tour de Pise est un <strong>cylindre</strong> entouré de colonnes. Le sol était trop mou : elle a commencé à pencher pendant sa construction.' },
  { f: 'Castel Sant\'Angelo at dusk, Rome, Italy.jpg', nom: 'Le château Saint-Ange, à Rome', r: 'cylindre',
    e: 'Ce château est d\'abord le tombeau de l\'empereur Hadrien : un énorme <strong>cylindre</strong> de pierre, posé sur une base carrée.' },
  { f: 'Terra dei Trulli 007.jpg', nom: 'Les trulli d\'Alberobello, en Italie', r: 'cone',
    e: 'Ces petites maisons de pierre ont un toit en forme de <strong>cône</strong>, fait de pierres posées les unes sur les autres, sans ciment.' },
];
/* les questions sur le métier : au format des quiz ({ q, r, f, e }), pour rejoindre aussi le quiz de culture */
const ARCHI_QUESTIONS = [
  { q: 'Qui imagine un bâtiment et dessine ses plans ?', r: 'l\'architecte', f: ['le maçon', 'le peintre'], e: 'C\'est l\'<strong>architecte</strong> : il imagine le bâtiment, choisit ses formes et dessine les plans. Ensuite, le maçon et les autres ouvriers le construisent.' },
  { q: 'Quelle forme ont les tombeaux que les Égyptiens ont bâtis pour leurs rois ?', r: 'pyramide', f: ['boule', 'cylindre'], e: 'Les tombeaux des pharaons sont des <strong>pyramides</strong>, comme celle de Khéops : leurs faces montent vers le ciel.' },
  { q: 'Au sommet de quoi est-ce que les Mayas, au Mexique, ont construit leurs temples ?', r: 'pyramides à marches', f: ['tours en cylindre', 'grandes boules'], e: 'Les temples mayas sont posés au sommet de <strong>pyramides à marches</strong> : un escalier monte sur chaque face, comme à Chichén Itzá.' },
  { q: 'De quel solide s\'inspire une coupole ?', r: 'la boule', f: ['le cube', 'la pyramide'], photo: "Brunelleschi's Dome, Florence Cathedral.jpg", legende: 'La coupole de la cathédrale de Florence',
    e: 'Une coupole, c\'est une demi-<strong>boule</strong>. Celle de Florence, achevée par Brunelleschi en 1436, est la première très grande coupole bâtie en Europe depuis l\'Antiquité : il s\'était inspiré de celle du Panthéon, à Rome.' },
  { q: 'Quelle forme ont les temples des Grecs et des Romains ?', r: 'pavé droit', f: ['boule', 'cône'], e: 'Leurs temples, comme le Parthénon ou la Maison carrée de Nîmes, sont des <strong>pavés droits</strong> entourés de colonnes.' },
  { q: 'Quelle forme ont la plupart des maisons ?', r: 'd\'un pavé droit ou d\'un cube', f: ['d\'une boule', 'd\'un cône'], e: 'Un <strong>pavé droit</strong> ou un <strong>cube</strong> se construit facilement, se meuble bien et s\'empile : on y ajoute un toit à deux pentes.' },
  { q: 'De quelle forme est-ce que le Palais Bulles, imaginé par l\'architecte Antti Lovag, s\'inspire ?', r: 'la boule', f: ['du cube', 'de la pyramide'], e: 'Antti Lovag n\'aimait pas les angles droits : sa maison est faite de <strong>boules</strong>, comme des bulles.' },
  { q: 'Avec quel instrument est-ce que l\'architecte trace les angles droits de ses plans ?', r: 'l\'équerre', f: ['le compas', 'le thermomètre'], e: 'L\'<strong>équerre</strong> sert à tracer les angles droits ; le compas sert à tracer les cercles.' },
  { q: 'À quoi fait penser un cylindre posé debout ?', r: 'une tour', f: ['une pyramide', 'un toit à deux pentes'], e: 'Beaucoup de <strong>tours</strong> sont des cylindres, comme la tour de Pise ou les tours des châteaux forts.' },
];
QUIZ['prol-archi'] = ARCHI_QUESTIONS;
NOTION_QUIZ['prol-archi'] = 'Le métier d\'architecte';
const archiPhoto = (f, l) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f.replace(/ /g, '_'))}?width=${l}`;
const archiFigure = (f, nom) => `<figure class="archi-photo"><img src="${archiPhoto(f, 640)}" alt="${esc(nom)}" /><figcaption><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, '_'))}" target="_blank" rel="noopener">photo Wikimedia Commons</a></figcaption></figure>`;
let archiVus = [];
GEN.archi = (p) => {
  const notion = 'Le métier d\'architecte';
  if (p < 0.02) archiVus = [];
  if (Math.random() < 0.65) {
    const libres = ARCHI_PHOTOS.filter((x) => !archiVus.includes(x.f));
    const P = pick(libres.length ? libres : ARCHI_PHOTOS); archiVus.push(P.f);
    const choix = shuffle(ARCHI_SOLIDES.filter((s) => s.v !== P.r)).slice(0, 2).concat(ARCHI_SOLIDES.find((s) => s.v === P.r));
    const Q = P.question || 'De quel solide l\'architecte s\'est-il inspiré ?';   /* 8 déc. 2026 (Stéphane) : une inspiration, pas forcément le solide exact */
    return { enonce: `${P.nom}.<br>${Q}`, voix: `${P.nom}. ${Q}`,
      figure: archiFigure(P.f, P.nom),
      choix: shuffle(choix), bonne: P.r, rep: ARCHI_NOM[P.r], notion, explication: P.e };
  }
  const Q = pick(ARCHI_QUESTIONS);
  return { enonce: Q.q, figure: Q.photo ? archiFigure(Q.photo, Q.legende) : undefined, choix: shuffle([Q.r, ...Q.f]).map((x) => ({ v: x, html: capitalize(x) })), bonne: Q.r, rep: Q.r, notion, explication: Q.e };
};
/* ============================================================
   PROLONGEMENT (CE) : LA BATAILLE NAVALE, UN JEU DE REPÉRAGE — 8 déc. 2026, idée de Stéphane
   Après « Se repérer sur un quadrillage » : un loisir né d'un principe mathématique (nommer une case par une lettre
   et un nombre). Un peu d'histoire dans la consigne, puis des cas précis sur une grille de 8 × 8 :
   le tir est-il « à l'eau », « touché » ou « coulé » ? quelle case a été visée ? et quelques questions sur les règles.
   ============================================================ */
const BN_N = 8;
const BN_COUL = '#7fa7c9';   /* les bateaux : gris-bleu */
/* place des bateaux en ligne ou en colonne, sans qu'ils se touchent */
function bnFlotte(longueurs) {
  for (let essai = 0; essai < 200; essai += 1) {
    const occ = new Set(), bateaux = [];
    let ok = true;
    for (const L of longueurs) {
      let pose = null;
      for (let t = 0; t < 100 && !pose; t += 1) {
        const hor = Math.random() < 0.5, c = rnd(0, hor ? BN_N - L : BN_N - 1), l = rnd(0, hor ? BN_N - 1 : BN_N - L);
        const cases = Array.from({ length: L }, (x, i) => (hor ? [c + i, l] : [c, l + i]));
        const libre = cases.every(([x, y]) => [-1, 0, 1].every((dx) => [-1, 0, 1].every((dy) => !occ.has(`${x + dx},${y + dy}`))));
        if (libre) pose = cases;
      }
      if (!pose) { ok = false; break; }
      pose.forEach(([x, y]) => occ.add(`${x},${y}`));
      bateaux.push(pose);
    }
    if (ok) return { bateaux, occ };
  }
  return null;
}
const bnNom = (c, l) => nomCase(c, l, BN_N);
const BN_REPONSES = [{ v: 'eau', html: '🌊 À l\'eau' }, { v: 'touche', html: '💥 Touché' }, { v: 'coule', html: '🔥 Coulé' }];
const BN_QUESTIONS = [
  { q: 'Dans la bataille navale, comment est-ce qu\'on désigne une case ?', r: 'par une lettre et un nombre, comme B4', f: ['par une couleur', 'par un seul nombre'], e: 'Chaque case a son nom : la <strong>lettre</strong> de sa colonne et le <strong>nombre</strong> de sa ligne, comme <strong>B4</strong>. C\'est ce qu\'on apprend en se repérant sur un quadrillage.' },
  { q: 'Que répond l\'adversaire quand le tir tombe sur une case vide ?', r: 'à l\'eau', f: ['touché', 'coulé'], e: 'Quand il n\'y a pas de bateau sur la case visée, l\'adversaire répond « <strong>à l\'eau</strong> ».' },
  { q: 'Quand est-ce que l\'adversaire répond « coulé » ?', r: 'quand toutes les cases du bateau ont été touchées', f: ['dès qu\'une case du bateau est touchée', 'quand le tir tombe à côté du bateau'], e: 'Un bateau est <strong>coulé</strong> quand <strong>toutes ses cases</strong> ont été touchées. Avant, l\'adversaire répond seulement « touché ».' },
  { q: 'Est-ce qu\'on peut placer un bateau en diagonale ?', r: 'non, seulement en ligne ou en colonne', f: ['oui, comme on veut', 'oui, mais seulement le plus grand'], e: 'Les bateaux se placent <strong>en ligne</strong> (horizontalement) ou <strong>en colonne</strong> (verticalement), jamais en diagonale.' },
  { q: 'Combien de cases occupe le porte-avions, le plus grand bateau ?', r: '5 cases', f: ['2 cases', '3 cases'], e: 'Le <strong>porte-avions</strong> occupe <strong>5 cases</strong>. Puis viennent le croiseur (4 cases), le contre-torpilleur et le sous-marin (3 cases chacun), et le torpilleur (2 cases).' },
  { q: 'Pourquoi est-ce que chaque joueur a deux grilles ?', r: 'une pour ses bateaux, une pour noter ses tirs', f: ['pour jouer deux fois plus vite', 'une pour le matin, une pour l\'après-midi'], e: 'Sur la première grille, on place <strong>ses bateaux</strong>. Sur la seconde, on note <strong>ses tirs</strong> chez l\'adversaire : à l\'eau ou touché. Ainsi, on ne tire pas deux fois au même endroit.' },
  { q: 'Depuis combien de temps est-ce qu\'on joue à la bataille navale sur du papier quadrillé ?', r: 'plus de cent ans', f: ['dix ans', 'deux mille ans'], e: 'On y joue sur du papier quadrillé depuis <strong>plus de cent ans</strong>, depuis l\'époque de la Première Guerre mondiale. Le jeu en plastique, avec ses petits bateaux, est arrivé en 1967.' },
  { q: 'Après un « touché », où est-ce qu\'il vaut mieux tirer ?', r: 'sur une case voisine, à côté de la case touchée', f: ['très loin, à l\'autre bout de la grille', 'sur la même case'], e: 'Le bateau touché continue <strong>à côté</strong> : on tire sur une case voisine (à droite, à gauche, au-dessus ou au-dessous) pour trouver dans quel sens il est placé.' },
];
QUIZ['prol-bataille'] = BN_QUESTIONS;
NOTION_QUIZ['prol-bataille'] = 'La bataille navale';
GEN.bataille = (p) => {
  const notion = 'La bataille navale';
  const r = Math.random();
  if (r < 0.2) {
    const Q = pick(BN_QUESTIONS);
    return { enonce: Q.q, choix: shuffle([Q.r, ...Q.f]).map((x) => ({ v: x, html: capitalize(x) })), bonne: Q.r, rep: Q.r, notion, explication: Q.e };
  }
  const F = bnFlotte([4, 3, 3, 2]);
  const cases = [...F.occ].map((k) => k.split(',').map(Number)).map(([c, l]) => [c, l, BN_COUL]);
  if (r < 0.4) {
    /* quelle case a été visée ? */
    const c = rnd(0, BN_N - 1), l = rnd(0, BN_N - 1), bonne = bnNom(c, l), opts = new Set([bonne]);
    [[c + 1, l], [c - 1, l], [c, l + 1], [c, l - 1], [l, c]].forEach(([x, y]) => { if (opts.size < 4 && x >= 0 && y >= 0 && x < BN_N && y < BN_N) opts.add(bnNom(x, y)); });
    while (opts.size < 4) opts.add(bnNom(rnd(0, BN_N - 1), rnd(0, BN_N - 1)));
    return { enonce: 'Le joueur a tiré sur la case marquée 🎯. Quelle case a-t-il annoncée ?', voix: 'Le joueur a tiré sur la case marquée par la cible. Quelle case a-t-il annoncée ?',
      figure: figQuadrillage(BN_N, BN_N, cases, { reperes: true, icones: [[c, l, '🎯']] }), choix: shuffle([...opts]).map((v) => ({ v, html: v })), bonne, rep: bonne, notion,
      explication: `On descend jusqu'aux lettres : colonne <strong>${'ABCDEFGH'[c]}</strong>. On va vers la gauche jusqu'aux nombres : ligne <strong>${BN_N - l}</strong>. Le joueur a annoncé <strong>${bonne}</strong>.` };
  }
  /* à l'eau, touché ou coulé ? */
  const sorte = pick(['eau', 'eau', 'touche', 'touche', 'coule']);
  let cible, deja = [];
  if (sorte === 'eau') {
    const vides = []; for (let c = 0; c < BN_N; c += 1) for (let l = 0; l < BN_N; l += 1) if (!F.occ.has(`${c},${l}`)) vides.push([c, l]);
    cible = pick(vides);
    if (Math.random() < 0.5) deja = [pick(F.bateaux)[0]];   /* un tir réussi plus tôt, pour qu'on ne réponde pas au hasard */
  } else {
    const B = pick(F.bateaux);
    const k = rnd(0, B.length - 1); cible = B[k];
    deja = sorte === 'coule' ? B.filter((x, i) => i !== k) : B.filter((x, i) => i !== k).slice(0, rnd(0, B.length - 2));
  }
  const nom = bnNom(cible[0], cible[1]);
  const icones = [...deja.map(([c, l]) => [c, l, '💥']), [cible[0], cible[1], '🎯']];
  const L = sorte === 'eau' ? 0 : F.bateaux.find((b) => b.some(([c, l]) => c === cible[0] && l === cible[1])).length;
  const expl = {
    eau: `Il n'y a pas de bateau sur la case <strong>${nom}</strong> : l'adversaire répond « <strong>à l'eau</strong> ».`,
    touche: `Il y a un bateau de ${L} cases sur <strong>${nom}</strong>, mais toutes ses cases ne sont pas encore touchées : l'adversaire répond « <strong>touché</strong> ».`,
    coule: `C'était la dernière case encore intacte de ce bateau de ${L} cases : toutes ses cases sont touchées, l'adversaire répond « <strong>coulé</strong> ».`,
  }[sorte];
  return { enonce: `Voici la grille de l'adversaire, avec ses bateaux en bleu. 💥 = déjà touché. On tire en <strong>${nom}</strong> (🎯). Que répond l'adversaire ?`,
    voix: `Voici la grille de l'adversaire, avec ses bateaux en bleu. On tire en ${nom}. Que répond l'adversaire ?`,
    figure: figQuadrillage(BN_N, BN_N, cases, { reperes: true, icones }), choix: BN_REPONSES, bonne: sorte, rep: BN_REPONSES.find((x) => x.v === sorte).html.replace(/^\S+ /, ''), notion, explication: expl };
};
/* ============================================================
   PROLONGEMENT (CE) : LIRE L'HEURE AVANT LES HORLOGES — 8 déc. 2026, idée de Stéphane
   Après « Lire l'heure », avant le film sur Christiaan Huygens (l'horloge à pendule vient après) :
   le cadran solaire, la clepsydre (horloge à eau), la bougie graduée, le sablier. De vraies photos (Wikimedia Commons),
   et deux dessins pour comprendre le fonctionnement : l'ombre du cadran solaire, la bougie qui fond.
   ============================================================ */
const TA_NOMS = { cadran: 'Un cadran solaire', clepsydre: 'Une clepsydre (horloge à eau)', bougie: 'Une bougie graduée', sablier: 'Un sablier' };
const TA_PHOTOS = [
  { f: 'Cadran solaire (Herrlisheim-près-Colmar).jpg', nom: 'Sur le mur d\'une maison, en Alsace', r: 'cadran',
    e: 'C\'est un <strong>cadran solaire</strong>. L\'ombre de la tige tourne avec le soleil et se pose sur les traits des heures.' },
  { f: 'Sundial in Peony Garden - Longwood Gardens - DSC01015.JPG', nom: 'Dans un jardin', r: 'cadran',
    e: 'C\'est un <strong>cadran solaire</strong> posé à plat. Le triangle de métal fait une ombre qui tourne au cours de la journée.' },
  { f: 'Tower of the Winds Athen.jpg', nom: 'La tour des Vents, à Athènes, il y a plus de 2 000 ans', r: 'clepsydre', question: 'Sur ses murs, il y avait des cadrans solaires. Et la nuit, ou quand il y avait des nuages, quel instrument donnait l\'heure à l\'intérieur ?',
    e: 'À l\'intérieur, une <strong>clepsydre</strong>, une horloge à eau, donnait l\'heure quand le soleil ne brillait pas. Sur les murs, huit cadrans solaires servaient pendant la journée.' },
  { f: 'AGMA Clepsydre.jpg', nom: 'Deux vases de terre cuite, retrouvés à Athènes', r: 'clepsydre',
    e: 'C\'est une <strong>clepsydre</strong>. Le vase du haut se vide par un petit trou dans celui du bas. Au tribunal, à Athènes, elle mesurait le temps de parole : quand le vase était vide, l\'orateur devait se taire.' },
  { f: 'Kerzenuhr.jpg', nom: 'Une bougie dans son support', r: 'bougie',
    e: 'C\'est une <strong>bougie graduée</strong>. Elle brûle toujours à la même vitesse : chaque trait qui fond, c\'est une heure qui passe. On s\'en servait au Moyen Âge, même la nuit.' },
  { f: 'Wooden hourglass 3.jpg', nom: 'Deux ampoules de verre', r: 'sablier',
    e: 'C\'est un <strong>sablier</strong>. Le sable passe par un trou étroit, toujours à la même vitesse. Quand tout est tombé, on le retourne : il mesure encore la même durée.' },
  { f: 'Ambrogio Lorenzetti 003-detail-Temperance.jpg', nom: 'Une peinture d\'Ambrogio Lorenzetti, à Sienne, en 1338', r: 'sablier', question: 'Que tient cette femme dans sa main ?',
    e: 'Elle tient un <strong>sablier</strong>. C\'est l\'une des plus anciennes images de sablier : il est apparu en Europe au Moyen Âge.' },
];
const TA_QUESTIONS = [
  { q: 'Quel est le plus ancien instrument pour connaître l\'heure ?', r: 'le cadran solaire', f: ['la montre', 'le sablier'], e: 'Il y a plus de 3 000 ans, les Égyptiens lisaient déjà l\'heure grâce à l\'ombre d\'un bâton : c\'est le <strong>cadran solaire</strong>.' },
  { q: 'Comment marche un cadran solaire ?', r: 'l\'ombre d\'une tige tourne avec le soleil', f: ['un ressort fait tourner une aiguille', 'du sable coule dans un trou'], e: 'Le soleil se déplace dans le ciel ; l\'<strong>ombre de la tige</strong> tourne avec lui et se pose sur les traits des heures.' },
  { q: 'À quelle heure est-ce que l\'ombre du cadran solaire est la plus courte ?', r: 'à midi', f: ['le matin', 'le soir'], e: 'À <strong>midi</strong>, le soleil est le plus haut dans le ciel : l\'ombre est la plus courte.' },
  { q: 'Pourquoi est-ce que le cadran solaire ne sert à rien la nuit ?', r: 'sans soleil, il n\'y a pas d\'ombre', f: ['il a besoin de pluie', 'il faut le retourner'], e: 'Le cadran solaire lit l\'ombre du soleil : la nuit, ou quand il y a de gros nuages, <strong>il n\'y a pas d\'ombre</strong>.' },
  { q: 'Avec quoi est-ce que les Égyptiens et les Grecs mesuraient le temps la nuit ?', r: 'une clepsydre, une horloge à eau', f: ['un cadran solaire', 'une montre'], e: 'La <strong>clepsydre</strong> marche de jour comme de nuit : l\'eau s\'écoule par un petit trou, toujours à la même vitesse.' },
  { q: 'Dans une clepsydre, comment est-ce qu\'on sait combien de temps a passé ?', r: 'on regarde le niveau de l\'eau', f: ['on écoute le bruit de l\'eau', 'on regarde la couleur de l\'eau'], e: 'Le <strong>niveau de l\'eau</strong> baisse régulièrement ; des traits sur la paroi indiquent les heures.' },
  { q: 'À Athènes, au tribunal, à quoi servait la clepsydre ?', r: 'à limiter le temps de parole', f: ['à arroser les plantes', 'à donner à boire aux juges'], e: 'Chaque orateur parlait <strong>pendant que l\'eau coulait</strong> : quand le vase était vide, il devait se taire.' },
  { q: 'Comment marche une bougie graduée ?', r: 'elle brûle toujours à la même vitesse', f: ['elle change de couleur chaque heure', 'elle s\'éteint toute seule à midi'], e: 'Elle fond <strong>toujours à la même vitesse</strong> : chaque trait qui disparaît, c\'est une heure qui passe.' },
  { q: 'Qu\'est-ce qu\'on fait quand tout le sable du sablier est tombé ?', r: 'on le retourne', f: ['on rajoute du sable', 'on le jette'], e: 'On le <strong>retourne</strong> : le sable recommence à couler, et le sablier mesure encore la même durée.' },
  { q: 'Sur les bateaux, à quoi servait le sablier ?', r: 'à mesurer les tours de garde des marins', f: ['à lester le bateau', 'à trouver le nord'], e: 'Sur les navires, on retournait le sablier à chaque fois qu\'il était vide, pour compter le temps des <strong>tours de garde</strong>.' },
  { q: 'Quelle invention, en 1656, a rendu les horloges bien plus précises ?', r: 'l\'horloge à pendule de Huygens', f: ['le sablier', 'la bougie graduée'], e: 'En 1656, Christiaan Huygens invente l\'<strong>horloge à pendule</strong> : elle se trompe de moins d\'une minute par jour. Tu le découvriras dans le film juste après.' },
];
QUIZ['prol-temps'] = TA_QUESTIONS;
NOTION_QUIZ['prol-temps'] = 'Lire l\'heure avant les horloges';
const taPhoto = (f, l) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f.replace(/ /g, '_'))}?width=${l}`;
const taFigure = (f, nom) => `<figure class="archi-photo"><img src="${taPhoto(f, 640)}" alt="${esc(nom)}" /><figcaption><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, '_'))}" target="_blank" rel="noopener">photo Wikimedia Commons</a></figcaption></figure>`;

/* le cadran solaire vu d'en haut (simplifié : les heures sont également espacées) ; l'ombre montre l'heure h */
function figCadranSolaire(h) {
  const cx = 200, cy = 200, R = 165, ang = (k) => Math.PI - ((k - 6) / 12) * Math.PI;   /* 6 h à gauche, midi en haut, 18 h à droite */
  let s = `<path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z" fill="rgba(244,241,230,.08)" stroke="${CRAIE}" stroke-width="3"/>`;
  for (let k = 6; k <= 18; k += 1) {
    const a = ang(k), x1 = cx + 30 * Math.cos(a), y1 = cy - 30 * Math.sin(a), x2 = cx + (R - 4) * Math.cos(a), y2 = cy - (R - 4) * Math.sin(a);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(244,241,230,.45)" stroke-width="1.5"/>`;
    s += txt(cx + (R + 18) * Math.cos(a), cy - (R + 18) * Math.sin(a) + 2, k, { taille: 15, gras: true, c: JAUNE });
  }
  /* l'ombre : un triangle sombre le long de la ligne de l'heure h ; le soleil est de l'autre côté */
  const a = ang(h), L = R - 12, px = cx + L * Math.cos(a), py = cy - L * Math.sin(a), nx = -Math.sin(a) * 9, ny = -Math.cos(a) * 9;
  s += `<polygon points="${cx + nx},${cy + ny} ${cx - nx},${cy - ny} ${px},${py}" fill="#0b1712" fill-opacity=".85" stroke="#000" stroke-width="1"/>`;
  s += `<rect x="${cx - 9}" y="${cy - 9}" width="18" height="18" rx="3" fill="${ROSE}"/>`;
  const sa = a + Math.PI, sx = cx + 120 * Math.cos(sa), sy = Math.min(cy + 40, cy - 120 * Math.sin(sa));
  s += txt(Math.max(22, Math.min(378, sx)), Math.max(30, sy), '☀️', { taille: 30 });
  return svgArdoise(400, 260, s, 'Un cadran solaire vu d\'en haut');
}
/* la bougie graduée : n traits (une heure chacun), dont « fondu » ont déjà disparu */
function figBougie(n, fondu) {
  const x = 165, w = 70, h1 = 26, base = 300, haut = base - n * h1, top = haut + fondu * h1;
  let s = `<rect x="${x}" y="${haut}" width="${w}" height="${fondu * h1}" fill="none" stroke="rgba(244,241,230,.35)" stroke-width="2" stroke-dasharray="6 5"/>`;
  s += `<rect x="${x}" y="${top}" width="${w}" height="${base - top}" fill="#f6efd9" stroke="${CRAIE}" stroke-width="2"/>`;
  for (let k = 1; k < n; k += 1) {
    const y = haut + k * h1;
    s += y > top ? `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#c0392b" stroke-width="2.5"/>` : `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#ff7a6b" stroke-width="2" stroke-dasharray="5 4" opacity=".8"/>`;   /* les traits déjà fondus, en pointillés : on compte les morceaux */
  }
  s += `<line x1="${x + w / 2}" y1="${top}" x2="${x + w / 2}" y2="${top - 12}" stroke="#333" stroke-width="3"/>`;
  s += `<path d="M ${x + w / 2} ${top - 44} C ${x + w / 2 + 14} ${top - 26}, ${x + w / 2 + 10} ${top - 12}, ${x + w / 2} ${top - 12} C ${x + w / 2 - 10} ${top - 12}, ${x + w / 2 - 14} ${top - 26}, ${x + w / 2} ${top - 44} Z" fill="#ffb02e" stroke="#ff7a00" stroke-width="2"/>`;
  s += `<rect x="${x - 25}" y="${base}" width="${w + 50}" height="14" rx="4" fill="#8a6a2f"/>`;
  s += txt(x + w + 70, haut + 12, 'au début', { taille: 13, c: CRAIE });
  s += `<line x1="${x + w + 8}" y1="${haut}" x2="${x + w + 32}" y2="${haut}" stroke="${CRAIE}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  return svgArdoise(400, base + 30, s, 'Une bougie graduée');
}
GEN.tempsAncien = (p) => {
  const notion = 'Lire l\'heure avant les horloges';
  const r = Math.random();
  if (r < 0.3) {
    /* l'heure du cadran solaire */
    const h = rnd(7, 17), opts = new Set([h]);
    while (opts.size < 3) { const x = h + pick([-2, -1, 1, 2]); if (x >= 6 && x <= 18) opts.add(x); }
    return { enonce: 'Voici un cadran solaire vu d\'en haut. L\'ombre de la tige (en noir) montre l\'heure. Quelle heure est-il ?',
      figure: figCadranSolaire(h), choix: shuffle([...opts]).map((x) => ({ v: String(x), html: `${x} h` })), bonne: String(h), rep: `${h} heures`, notion,
      explication: `L'ombre se pose sur le trait du <strong>${h}</strong> : il est <strong>${h} h</strong>. Le soleil est de l'autre côté : ${h < 12 ? 'le matin, il est à l\'est, et l\'ombre part vers l\'ouest' : h > 12 ? 'l\'après-midi, il est à l\'ouest, et l\'ombre part vers l\'est' : 'à midi, il est au sud, et l\'ombre, la plus courte de la journée, part vers le nord'}.` };
  }
  if (r < 0.5) {
    /* la bougie graduée */
    const n = rnd(6, 8), fondu = rnd(1, n - 2), debut = pick([18, 19, 20]);
    const opts = new Set([fondu]); while (opts.size < 3) { const x = fondu + pick([-1, 1, 2]); if (x >= 1 && x < n) opts.add(x); }
    return { enonce: `Une bougie graduée a été allumée à <strong>${debut} h</strong>. Entre deux traits rouges, il y a une heure. Combien d'heures se sont écoulées ?`,
      voix: `Une bougie graduée a été allumée à ${debut} heures. Entre deux traits rouges, il y a une heure. Combien d'heures se sont écoulées ?`,
      figure: figBougie(n, fondu), choix: shuffle([...opts]).map((x) => ({ v: String(x), html: `${x} heure${x > 1 ? 's' : ''}` })), bonne: String(fondu), rep: `${fondu} heure${fondu > 1 ? 's' : ''}`, notion,
      explication: `La partie en pointillés a fondu : elle compte <strong>${fondu}</strong> morceau${fondu > 1 ? 'x' : ''} entre deux traits, donc ${fondu} heure${fondu > 1 ? 's' : ''}. Il est ${debut} h + ${fondu} h = ${debut + fondu < 24 ? `<strong>${debut + fondu} h</strong>` : debut + fondu === 24 ? '24 h, c\'est-à-dire <strong>minuit</strong>' : `${debut + fondu} h, c'est-à-dire <strong>${debut + fondu - 24} h du matin</strong>`}.` };
  }
  if (r < 0.8) {
    const P = pick(TA_PHOTOS), Q = P.question || 'Quel est cet instrument pour mesurer le temps ?';
    return { enonce: `${P.nom}.<br>${Q}`, voix: `${P.nom}. ${Q}`, figure: taFigure(P.f, P.nom),
      choix: shuffle(Object.entries(TA_NOMS)).map(([v, html]) => ({ v, html })), bonne: P.r, rep: TA_NOMS[P.r].toLowerCase(), notion, explication: P.e };
  }
  const Q = pick(TA_QUESTIONS);
  return { enonce: Q.q, choix: shuffle([Q.r, ...Q.f]).map((x) => ({ v: x, html: capitalize(x) })), bonne: Q.r, rep: Q.r, notion, explication: Q.e };
};

/* --- Les quiz de cours du 6e – 5e (même principe que ceux du CE et du CM) --- */
Object.assign(QUIZ, {
  '65-nombres': [
    { q: 'Dans un calcul sans parenthèses, qu\'est-ce qu\'on effectue d\'abord ?', r: 'les multiplications et les divisions', f: ['les additions et les soustractions', 'les calculs de gauche à droite, dans l\'ordre'], e: 'Priorité : <strong>× et ÷ avant + et −</strong>. 2 + 3 × 4 = 2 + 12 = 14.' },
    { q: 'Dans un calcul avec des parenthèses, par quoi est-ce qu\'on commence ?', r: 'les calculs entre parenthèses', f: ['les multiplications', 'le calcul le plus à gauche'], e: 'On commence toujours par <strong>les parenthèses</strong>.' },
    { q: 'Quand est-ce qu\'un nombre est divisible par 3 ?', r: 'la somme de ses chiffres est dans la table de 3', f: ['il se termine par 3', 'son chiffre des unités est pair'], e: 'Divisible par 3 : <strong>la somme de ses chiffres est dans la table de 3</strong> (471 : 4 + 7 + 1 = 12).' },
    { q: 'Quand est-ce qu\'un nombre est divisible par 9 ?', r: 'la somme de ses chiffres est dans la table de 9', f: ['il se termine par 9', 'il est divisible par 3'], e: 'Divisible par 9 : <strong>la somme de ses chiffres est dans la table de 9</strong>.' },
    { q: 'Quand est-ce qu\'un nombre est divisible par 5 ?', r: 'il se termine par 0 ou 5', f: ['il se termine par 5 seulement', 'la somme de ses chiffres vaut 5'], e: 'Divisible par 5 : son chiffre des unités est <strong>0 ou 5</strong>.' },
    { q: 'Quand est-ce qu\'un nombre est divisible par 2 ?', r: 'il est pair', f: ['il se termine par 2', 'il est plus grand que 2'], e: 'Divisible par 2 : <strong>il est pair</strong> (unités 0, 2, 4, 6 ou 8).' },
    { q: 'À quel quotient est égale la fraction a/b ?', r: 'a ÷ b', f: ['b ÷ a', 'a × b'], e: 'a/b = <strong>a ÷ b</strong> : 3/4 = 3 ÷ 4 = 0,75.' },
    { q: 'Comment est-ce qu\'on simplifie une fraction ?', r: 'divise le numérateur et le dénominateur par un même nombre', f: ['soustrait le même nombre en haut et en bas', 'divise seulement le numérateur'], e: 'On <strong>divise le numérateur et le dénominateur par le même nombre</strong> : 6/8 = 3/4.' },
    { q: 'Comment est-ce qu\'on additionne deux fractions de même dénominateur ?', r: 'additionne les numérateurs et garde le dénominateur', f: ['additionne les numérateurs et les dénominateurs', 'multiplie les numérateurs'], e: '2/7 + 3/7 = <strong>5/7</strong> : on additionne les numérateurs, le dénominateur reste le même.' },
    { q: 'Calcule 2/5 + 1/5. Quel est le numérateur, sur 5 ?', r: 3, e: '2/5 + 1/5 = <strong>3/5</strong>.' },
    { q: 'Comment est un nombre négatif, comparé à un nombre positif ?', r: 'plus petit qu\'un nombre positif', f: ['plus grand qu\'un nombre positif', 'plus petit que −10'], e: 'Un négatif est toujours <strong>plus petit qu\'un positif</strong> : il est à gauche de zéro.' },
    { q: 'Entre −8 et −3, quel est le plus petit ?', r: '−8', f: ['−3', 'ils sont égaux'], e: '<strong>−8</strong> est plus loin à gauche de zéro que −3, donc il est plus petit.' },
    { q: 'Quel est l\'opposé de −6 ?', r: '6', f: ['−6', '1/6'], e: 'L\'opposé de −6 est <strong>6</strong> : même distance à zéro, signe contraire.' },
    { q: 'À quoi revient le fait de soustraire un nombre relatif ?', r: 'ajouter son opposé', f: ['ajouter ce nombre', 'changer le signe du résultat'], e: 'Soustraire, c\'est <strong>ajouter l\'opposé</strong> : 3 − (−5) = 3 + 5 = 8.' },
    { q: 'Calcule (−4) + (−3).', r: -7, e: 'Même signe : on additionne les distances à zéro et on garde le signe : <strong>−7</strong>.' },
    { q: 'Calcule 5 + (−9).', r: -4, e: 'Signes contraires : 9 − 5 = 4, signe de −9 (le plus loin de zéro) : <strong>−4</strong>.' },
    { q: 'Que veut dire 3x ?', r: '3 × x', f: ['3 + x', 'x × x × x'], e: '<strong>3x = 3 × x</strong> : on peut supprimer le signe × devant une lettre.' },
    { q: 'Que veut dire x² ?', r: 'x × x', f: ['2 × x', 'x + 2'], e: '<strong>x² = x × x</strong> (x au carré).' },
    { q: 'Que donne la réduction de 4x + 3x ?', r: '7x', f: ['7x²', '12x'], e: '4x + 3x = (4 + 3)x = <strong>7x</strong>.' },
    { q: 'Calcule 2x + 5 pour x = 3.', r: 11, e: '2 × 3 + 5 = 6 + 5 = <strong>11</strong>.' },
  ],
  '65-grandeurs': [
    { q: 'Comment calculer la longueur d\'un cercle de rayon R ?', r: '2 × π × R', f: ['π × R × R', '2 × R'], e: 'Longueur du cercle = <strong>2 × π × R</strong> (ou π × diamètre).' },
    { q: 'Comment calculer l\'aire d\'un disque de rayon R ?', r: 'π × R × R', f: ['2 × π × R', 'π × 2 × R'], e: 'Aire du disque = <strong>π × R²</strong>.' },
    { q: 'Quelle valeur approchée de π est-ce qu\'on utilise souvent ?', r: '3,14', f: ['3,41', '1,414'], e: 'π ≈ <strong>3,14</strong> (π = 3,14159…).' },
    { q: 'Comment calculer l\'aire d\'un triangle ?', r: 'base × hauteur ÷ 2', f: ['base × hauteur', 'somme des trois côtés'], e: 'Aire du triangle = <strong>base × hauteur ÷ 2</strong>.' },
    { q: 'Comment calculer l\'aire d\'un parallélogramme ?', r: 'base × hauteur', f: ['base × hauteur ÷ 2', 'côté × côté'], e: 'Aire du parallélogramme = <strong>base × hauteur</strong>.' },
    { q: 'Comment calculer le volume d\'un cube d\'arête c ?', r: 'c × c × c', f: ['c × c', '6 × c'], e: 'Volume du cube = <strong>c × c × c</strong> (c³).' },
    { q: 'Comment calculer le volume d\'un prisme droit ou d\'un cylindre ?', r: 'aire de la base × hauteur', f: ['aire de la base × hauteur ÷ 3', 'périmètre de la base × hauteur'], e: 'Prisme droit et cylindre : <strong>aire de la base × hauteur</strong>.' },
    { q: '1 L = … dm³', r: 1, u: 'dm³', e: '<strong>1 L = 1 dm³</strong>.' },
    { q: '1 dm³ = … cm³', r: 1000, u: 'cm³', e: '1 dm³ = <strong>1 000 cm³</strong>.' },
    { q: '1 cm³ = … mL', r: 1, u: 'mL', e: '<strong>1 cm³ = 1 mL</strong>.' },
    { q: 'Dans un tableau de proportionnalité, comment nommer le nombre par lequel on multiplie ?', r: 'le coefficient de proportionnalité', f: ['le quotient', 'le pourcentage'], e: 'C\'est <strong>le coefficient de proportionnalité</strong>.' },
    { q: 'Prendre 20 % d\'un nombre : par quoi est-ce qu\'on le multiplie ?', r: '20/100', f: ['20', '100/20'], e: '20 % = <strong>20/100</strong> = 0,2.' },
    { q: 'Combien font 10 % de 350 ?', r: 35, e: '10 %, c\'est le dixième : 350 ÷ 10 = <strong>35</strong>.' },
    { q: 'Comment calculer la moyenne d\'une série ?', r: 'somme des valeurs ÷ nombre de valeurs', f: ['plus grande valeur − plus petite valeur', 'valeur du milieu'], e: 'Moyenne = <strong>somme des valeurs ÷ nombre de valeurs</strong>.' },
    { q: 'Comment calculer la fréquence d\'une valeur ?', r: 'effectif ÷ effectif total', f: ['effectif × effectif total', 'effectif total ÷ effectif'], e: 'Par exemple, dans une classe de 25 élèves, 5 élèves sont nés en juin : la fréquence des naissances en juin est <strong>5 ÷ 25 = 0,2</strong>. Pour l\'écrire en pourcentage, on multiplie par 100 : 0,2 × 100 = 20, soit 20 % des élèves.' },   /* 30 déc. 2026 (Stéphane, M193) : un exemple, au lieu de répéter la formule */
    { q: 'Entre quels nombres est toujours comprise une probabilité ?', r: '0 et 1', f: ['0 et 100', '−1 et 1'], e: 'Une probabilité est entre <strong>0 (impossible) et 1 (certain)</strong>.' },
    { q: 'Quelle est la probabilité d\'un événement impossible ?', r: 0, e: 'Un événement impossible a une probabilité de <strong>0</strong>.' },
    { q: 'Quelle est la probabilité d\'un événement certain ?', r: 1, e: 'Un événement certain a une probabilité de <strong>1</strong>.' },
    { q: 'On lance un dé à 6 faces. Quelle est la probabilité d\'obtenir 3 ?', r: '1/6', f: ['1/3', '3/6'], e: 'Une face favorable sur 6 : <strong>1/6</strong>.' },
    { q: 'Que veut dire un ratio de 2 : 3 entre garçons et filles ?', r: '2 garçons pour 3 filles', f: ['2 garçons et 3 filles en tout', '2 filles pour 3 garçons'], e: '<strong>2 garçons pour 3 filles</strong>, à chaque fois.' },
  ],
  '65-geometrie': [
    { q: 'Que désigne [AB] ?', r: 'le segment d\'extrémités A et B', f: ['la droite passant par A et B', 'la longueur du segment'], e: '[AB] est <strong>le segment</strong> ; (AB) la droite ; [AB) la demi-droite ; AB la longueur.' },
    { q: 'Que désigne (AB) ?', r: 'la droite passant par A et B', f: ['le segment d\'extrémités A et B', 'la demi-droite d\'origine A'], e: '(AB) est <strong>la droite</strong>, illimitée des deux côtés.' },
    { q: 'Que désigne [AB) ?', r: 'la demi-droite d\'origine A passant par B', f: ['la demi-droite d\'origine B passant par A', 'le segment [AB]'], e: '[AB) est <strong>la demi-droite d\'origine A</strong>, qui passe par B.' },
    { q: 'Que veut dire le symbole ∈ ?', r: 'appartient à', f: ['est égal à', 'est parallèle à'], e: '∈ veut dire <strong>« appartient à »</strong>.' },
    { q: 'Qu\'est-ce que la médiatrice d\'un segment ?', r: 'la droite perpendiculaire au segment en son milieu', f: ['la droite parallèle au segment', 'le milieu du segment'], e: 'La médiatrice est <strong>perpendiculaire au segment en son milieu</strong>.' },
    { q: 'Qu\'est-ce qu\'on peut dire d\'un point de la médiatrice de [AB] ?', r: 'à égale distance de A et de B', f: ['plus près de A que de B', 'toujours le milieu de [AB]'], e: 'Tout point de la médiatrice est <strong>à égale distance de A et de B</strong>.' },
    { q: 'Qu\'est-ce que la symétrie axiale et la symétrie centrale conservent ?', r: 'les longueurs, les angles et les aires', f: ['seulement les longueurs', 'seulement les aires'], e: 'Elles conservent <strong>les longueurs, les angles et les aires</strong>.' },
    { q: 'Que désigne la symétrie centrale de centre O ?', r: 'un demi-tour autour de O', f: ['un quart de tour autour de O', 'un pliage le long d\'une droite'], e: 'La symétrie centrale est <strong>un demi-tour autour de O</strong>.' },
    { q: 'A\' est le symétrique de A par rapport à O. Que représente O ?', r: 'le milieu de [AA\']', f: ['sur la médiatrice de [AA\'], loin du segment', 'confondu avec A'], e: 'O est <strong>le milieu de [AA\']</strong>.' },
    { q: 'La somme des angles d\'un triangle vaut… (en degrés)', r: 180, u: '°', e: 'La somme des angles d\'un triangle vaut <strong>180°</strong>.' },
    { q: 'Dans un triangle équilatéral, chaque angle mesure… (en degrés)', r: 60, u: '°', e: '180 ÷ 3 = <strong>60°</strong>.' },
    { q: 'Comment sont les angles à la base d\'un triangle isocèle ?', r: 'égaux', f: ['supplémentaires', 'droits'], e: 'Dans un triangle isocèle, les deux angles à la base sont <strong>égaux</strong>.' },
    { q: 'Comment sont deux angles opposés par le sommet ?', r: 'égaux', f: ['supplémentaires', 'complémentaires'], e: 'Deux angles opposés par le sommet sont <strong>égaux</strong>.' },
    { q: 'Deux droites parallèles forment deux angles alternes-internes. Comment sont ces angles ?', r: 'égaux', f: ['supplémentaires', 'droits'], e: 'Avec des droites parallèles, les angles alternes-internes sont <strong>égaux</strong> (et les correspondants aussi).' },
    { q: 'Dans un parallélogramme, qu\'est-ce qui caractérise les diagonales ?', r: 'se coupent en leur milieu', f: ['sont toujours perpendiculaires', 'ont toujours la même longueur'], e: 'Les diagonales d\'un parallélogramme <strong>se coupent en leur milieu</strong>.' },
    { q: 'Dans un parallélogramme, qu\'est-ce qui caractérise les côtés opposés ?', r: 'sont parallèles et de même longueur', f: ['sont perpendiculaires', 'sont de longueurs différentes'], e: 'Les côtés opposés sont <strong>parallèles et de même longueur</strong>.' },
    { q: 'Dans un parallélogramme, deux angles consécutifs ont pour somme… (en degrés)', r: 180, u: '°', e: 'Deux angles consécutifs sont supplémentaires : <strong>180°</strong>.' },
    { q: 'Comment nommer un parallélogramme dont les diagonales sont perpendiculaires ?', r: 'un losange', f: ['un rectangle', 'un trapèze'], e: 'Diagonales perpendiculaires : c\'est <strong>un losange</strong>.' },
    { q: 'Comment nommer un parallélogramme dont les diagonales ont la même longueur ?', r: 'un rectangle', f: ['un losange', 'un trapèze'], e: 'Diagonales de même longueur : c\'est <strong>un rectangle</strong>.' },
  ],
});
Object.assign(NOTION_QUIZ, { '65-nombres': 'Cours : nombres et calculs', '65-grandeurs': 'Cours : grandeurs et mesures', '65-geometrie': 'Cours : espace et géométrie' });


/* --- Les quiz de cours du 4e – 3e (même principe que les autres cycles) --- */
Object.assign(QUIZ, {
  '43-nombres': [
    { q: 'Quel est le signe du produit de deux nombres négatifs ?', r: 'positif', f: ['négatif', 'nul'], e: '« Moins par moins donne plus » : (−3) × (−4) = <strong>+12</strong>.' },
    { q: 'Quel est le signe du produit de cinq facteurs négatifs, non nuls ?', r: 'négatif', f: ['positif', 'on ne peut pas savoir'], e: 'Un nombre <strong>impair</strong> de facteurs négatifs donne un produit <strong>négatif</strong>.' },
    { q: 'Calcule (−6) × (−7).', r: 42, e: 'Deux négatifs : le produit est positif. 6 × 7 = <strong>42</strong>.' },
    { q: 'Calcule (−36) ÷ 4.', r: -9, e: 'Signes contraires : le quotient est négatif. 36 ÷ 4 = 9, donc <strong>−9</strong>.' },
    { q: 'Comment est-ce qu\'on multiplie deux fractions ?', r: 'multiplie les numérateurs entre eux et les dénominateurs entre eux', f: ['met au même dénominateur, puis on multiplie les numérateurs', 'multiplie en croix'], e: '2/3 × 4/5 = <strong>8/15</strong> : numérateurs ensemble, dénominateurs ensemble.' },
    { q: 'À quoi revient le fait de diviser par une fraction ?', r: 'multiplier par son inverse', f: ['diviser les numérateurs et les dénominateurs', 'multiplier par son opposé'], e: 'Diviser par 2/3, c\'est <strong>multiplier par 3/2</strong>, son inverse.' },
    { q: 'Quel est l\'inverse de 4 ?', r: '1/4', f: ['−4', '0,4'], e: 'L\'inverse de 4 est <strong>1/4</strong> : 4 × 1/4 = 1. (L\'opposé, c\'est −4.)' },
    { q: 'Que vaut 10<sup>3</sup> ?', r: 1000, e: '10³ = 10 × 10 × 10 = <strong>1 000</strong> (1 suivi de 3 zéros).', v: 'Que vaut 10 puissance 3 ?' },
    { q: 'Que vaut 10<sup>−2</sup> ?', r: 0.01, e: '10⁻² = 1/10² = 1/100 = <strong>0,01</strong>.', v: 'Que vaut 10 puissance moins 2 ?' },
    { q: 'Que vaut tout nombre non nul à la puissance 0 ?', r: '1', f: ['0', 'le nombre lui-même'], e: 'Par convention, a⁰ = <strong>1</strong> (pour a non nul) : 10⁰ = 1, 7⁰ = 1.' },
    { q: 'Que vaut 10<sup>a</sup> × 10<sup>b</sup> ?', r: '10<sup>a + b</sup>', f: ['10<sup>a × b</sup>', '100<sup>a + b</sup>'], e: 'On <strong>additionne</strong> les exposants : 10² × 10³ = 10⁵.', v: '10 puissance a fois 10 puissance b égale…' },
    { q: 'En notation scientifique, comment est le premier nombre, devant la puissance de 10 ?', r: 'compris entre 1 et 10 (10 exclu)', f: ['plus grand que 10', 'compris entre 0 et 1'], e: '3,2 × 10⁵ : le nombre <strong>3,2</strong> est entre 1 et 10. 32 × 10⁴ n\'est pas en notation scientifique.' },
    { q: 'Développer k(a + b) : qu\'est-ce qu\'on écrit ?', r: 'ka + kb', f: ['ka + b', 'k + a + b'], e: 'Distributivité : <strong>k(a + b) = ka + kb</strong>. 3(x + 2) = 3x + 6.' },
    { q: 'Que vaut (a + b)² ?', r: 'a² + 2ab + b²', f: ['a² + b²', 'a² + ab + b²'], e: 'Identité remarquable : <strong>(a + b)² = a² + 2ab + b²</strong>. Ne pas oublier le double produit 2ab !', v: 'a plus b, le tout au carré, égale…' },
    { q: 'Que vaut (a − b)² ?', r: 'a² − 2ab + b²', f: ['a² − b²', 'a² − 2ab − b²'], e: '<strong>(a − b)² = a² − 2ab + b²</strong> : b² reste positif.', v: 'a moins b, le tout au carré, égale…' },
    { q: 'Que vaut (a + b)(a − b) ?', r: 'a² − b²', f: ['a² + b²', 'a² − 2ab + b²'], e: '<strong>(a + b)(a − b) = a² − b²</strong>. Utile pour factoriser : x² − 9 = (x + 3)(x − 3).' },
    { q: 'Que veut dire factoriser ?', r: 'transformer une somme en produit', f: ['transformer un produit en somme', 'calculer la valeur d\'une expression'], e: 'Factoriser : une <strong>somme</strong> devient un <strong>produit</strong> (6x + 9 = 3(2x + 3)). Développer, c\'est l\'inverse.' },
    { q: 'Dans une équation, à quoi est-ce qu\'on peut ajouter ou soustraire le même nombre ?', r: 'aux deux membres', f: ['seulement au membre de gauche', 'seulement si c\'est un nombre positif'], e: 'Une équation est comme une balance : ce qu\'on fait d\'un côté, on le fait <strong>des deux côtés</strong>.' },
    { q: 'Résous 3x = 21. x = ?', r: 7, e: 'On divise les deux membres par 3 : x = 21 ÷ 3 = <strong>7</strong>.' },
    { q: 'Quand est-ce qu\'un produit de facteurs est nul ?', r: 'l\'un au moins de ses facteurs est nul', f: ['tous ses facteurs sont nuls', 'ses facteurs sont opposés'], e: '(x − 2)(x + 5) = 0 donne x − 2 = 0 <strong>ou</strong> x + 5 = 0.' },
    { q: 'On multiplie les deux membres d\'une inéquation par un nombre négatif. Qu\'est-ce qui se passe ?', r: 'on change le sens de l\'inégalité', f: ['le sens ne change pas', 'on change les signes de tous les nombres'], e: '−2x &gt; 6 donne x <strong>&lt;</strong> −3 : avec un nombre négatif, on <strong>retourne</strong> le signe.' },
    { q: 'Combien de diviseurs a exactement un nombre premier ?', r: 'deux diviseurs : 1 et lui-même', f: ['un seul diviseur', 'des diviseurs tous impairs'], e: 'Un nombre premier a <strong>deux diviseurs</strong> : 1 et lui-même. 1 n\'est donc pas premier.' },
    { q: 'Quel est le seul nombre premier pair ?', r: 2, e: '<strong>2</strong> est premier ; tous les autres nombres pairs sont divisibles par 2.' },
    { q: 'Quand est-ce qu\'une fraction est irréductible ?', r: 'son numérateur et son dénominateur n\'ont pas d\'autre diviseur commun que 1', f: ['son numérateur est premier', 'son dénominateur est plus grand que son numérateur'], e: '3/4 est irréductible ; 6/8 ne l\'est pas (on peut diviser par 2).' },
    { q: 'Quelle est l\'image de 3 par la fonction f(x) = 2x + 1 ?', r: 7, e: 'f(3) = 2 × 3 + 1 = <strong>7</strong>.' },
    { q: 'Comment s\'écrit une fonction linéaire ?', r: 'f(x) = ax', f: ['f(x) = ax + b, avec b non nul', 'f(x) = x²'], e: 'Linéaire : <strong>f(x) = ax</strong>. Sa représentation est une droite qui passe par l\'origine.' },
    { q: 'Quelle est la représentation graphique d\'une fonction affine ?', r: 'une droite', f: ['une courbe en U', 'un cercle'], e: 'f(x) = ax + b : c\'est une <strong>droite</strong> ; a est son coefficient directeur et b son ordonnée à l\'origine.' },
    { q: 'Dans f(x) = ax + b, que représente le nombre b ?', r: 'l\'ordonnée à l\'origine', f: ['le coefficient directeur', 'l\'antécédent de 0'], e: 'f(0) = b : la droite coupe l\'axe des ordonnées au point (0 ; b), c\'est l\'<strong>ordonnée à l\'origine</strong>.' },
  ],
  '43-grandeurs': [
    { q: 'Qu\'est-ce que la médiane d\'une série ?', r: 'partage la série rangée en deux groupes de même effectif', f: ['apparaît le plus souvent', 'est égale à la moyenne'], e: 'Une fois les valeurs <strong>rangées</strong>, la médiane est au milieu : autant de valeurs au-dessous qu\'au-dessus.' },
    { q: 'Avant de chercher la médiane, qu\'est-ce qu\'il faut faire d\'abord ?', r: 'ranger les valeurs dans l\'ordre', f: ['calculer la moyenne', 'enlever la plus grande valeur'], e: 'On <strong>range les valeurs</strong> (croissant), puis on prend celle du milieu.' },
    { q: 'Que désigne l\'étendue d\'une série ?', r: 'la plus grande valeur moins la plus petite', f: ['le nombre de valeurs', 'la somme des valeurs'], e: 'Étendue = <strong>max − min</strong>. Elle mesure la dispersion.' },
    { q: 'Quelle est la médiane de 3 ; 5 ; 8 ; 10 ; 12 ?', r: 8, e: 'Cinq valeurs rangées : celle du milieu est la 3e, <strong>8</strong>.' },
    { q: 'Quelle est l\'étendue de 4 ; 11 ; 7 ; 19 ; 2 ?', r: 17, e: '19 − 2 = <strong>17</strong>.' },
    { q: 'Entre quels nombres est toujours comprise une probabilité ?', r: 'comprise entre 0 et 1', f: ['comprise entre 0 et 100', 'plus grande que 1'], e: 'Une probabilité est entre <strong>0</strong> (impossible) et <strong>1</strong> (certain).' },
    { q: 'La probabilité d\'un événement est 0,3. Quelle est la probabilité de l\'événement contraire ?', r: '0,7', f: ['0,3', '−0,3'], e: 'p(contraire) = 1 − p = 1 − 0,3 = <strong>0,7</strong>.' },
    { q: 'Dans un arbre de probabilités, comment est-ce qu\'on obtient la probabilité d\'un chemin ?', r: 'multipliant les probabilités le long des branches', f: ['additionnant les probabilités le long des branches', 'comptant les branches'], e: 'On <strong>multiplie</strong> le long d\'un chemin ; on <strong>additionne</strong> les chemins qui mènent au même résultat.' },
    { q: 'Quand on lance deux dés, combien est-ce qu\'il y a de couples de résultats possibles ?', r: 36, e: '6 × 6 = <strong>36</strong> couples.' },
    { q: 'Comment calculer la vitesse moyenne ?', r: 'distance ÷ durée', f: ['distance × durée', 'durée ÷ distance'], e: '<strong>v = d ÷ t</strong>. Donc d = v × t et t = d ÷ v.' },
    { q: 'Comment est-ce qu\'on passe des km/h aux m/s ?', r: 'divise par 3,6', f: ['multiplie par 3,6', 'divise par 60'], e: '1 km/h = 1 000 m ÷ 3 600 s : on <strong>divise par 3,6</strong>. 36 km/h = 10 m/s.' },
    { q: 'Une voiture roule à 90 km/h. Combien de km est-ce qu\'elle parcourt en 2 h ?', r: 180, u: 'km', e: 'd = v × t = 90 × 2 = <strong>180 km</strong>.' },
    { q: 'Dans quelle unité est-ce qu\'on peut exprimer la masse volumique ?', r: 'g/cm³', f: ['g × cm³', 'cm³/g'], e: 'Masse volumique = masse ÷ volume : en <strong>g/cm³</strong> ou en kg/m³.' },
    { q: 'Que signifie un débit de 5 L/min ?', r: '5 litres s\'écoulent chaque minute', f: ['il faut 5 minutes pour un litre', '5 litres en tout'], e: 'Débit = volume ÷ durée : <strong>5 litres par minute</strong>.' },
    { q: 'Comment calculer le volume d\'une pyramide ou d\'un cône ?', r: '(aire de la base × hauteur) ÷ 3', f: ['aire de la base × hauteur', '(aire de la base × hauteur) ÷ 2'], e: 'V = <strong>⅓ × B × h</strong> : le tiers du prisme ou du cylindre de même base et même hauteur.' },
    { q: 'Comment calculer le volume d\'une boule de rayon r ?', r: '4/3 × π × r³', f: ['4 × π × r²', 'π × r² × h'], e: 'V = <strong>4/3 π r³</strong>. (4 π r², c\'est l\'aire de la sphère.)', v: 'Le volume d\'une boule de rayon r est…' },
    { q: 'Comment calculer l\'aire d\'une sphère de rayon r ?', r: '4 × π × r²', f: ['π × r²', '4/3 × π × r³'], e: 'A = <strong>4 π r²</strong>, l\'aire de quatre disques de même rayon.' },
    { q: '1 m³ = … L', r: 1000, u: 'L', e: '1 m³ = 1 000 dm³ = <strong>1 000 L</strong>.' },
    { q: 'Augmenter un prix de 20 % : par quoi est-ce qu\'on le multiplie ?', r: 1.2, e: '100 % + 20 % = 120 % = <strong>1,2</strong>.' },
    { q: 'Diminuer un prix de 30 % : par quoi est-ce qu\'on le multiplie ?', r: 0.7, e: '100 % − 30 % = 70 % = <strong>0,7</strong>.' },
    { q: 'Deux hausses successives de 10 % : quelle hausse totale est-ce que cela fait ?', r: '21 %', f: ['20 %', '11 %'], e: '1,1 × 1,1 = 1,21 : hausse de <strong>21 %</strong>. Les pourcentages ne s\'additionnent pas.' },
  ],
  '43-geometrie': [
    { q: 'Dans un triangle rectangle, qu\'est-ce que l\'hypoténuse ?', r: 'le côté opposé à l\'angle droit', f: ['le plus petit côté', 'un côté de l\'angle droit'], e: 'L\'<strong>hypoténuse</strong> est en face de l\'angle droit ; c\'est le plus long côté.' },
    { q: 'Que dit le théorème de Pythagore pour un triangle ABC rectangle en A ?', r: 'BC² = AB² + AC²', f: ['AB² = BC² + AC²', 'BC = AB + AC'], e: 'Le carré de l\'hypoténuse (<strong>BC</strong>, en face de A) est égal à la somme des carrés des deux autres côtés.' },
    { q: 'Un triangle a des côtés de 3 cm, 4 cm et 5 cm. Quel est ce triangle ?', r: 'rectangle', f: ['équilatéral', 'isocèle'], e: '5² = 25 et 3² + 4² = 9 + 16 = 25 : d\'après la réciproque de Pythagore, il est <strong>rectangle</strong>.' },
    { q: 'Qu\'est-ce qu\'on utilise pour prouver qu\'un triangle est rectangle ?', r: 'la réciproque du théorème de Pythagore', f: ['le théorème de Pythagore', 'le théorème de Thalès'], e: 'Le théorème part d\'un triangle rectangle ; la <strong>réciproque</strong> permet de prouver qu\'il l\'est.' },
    { q: 'Le triangle ABC est rectangle en B avec AB = 6 et BC = 8. Combien mesure AC ?', r: 10, e: 'AC² = 6² + 8² = 36 + 64 = 100, donc AC = <strong>10</strong>.' },
    { q: 'De quoi est-ce qu\'on a besoin pour appliquer le théorème de Thalès ?', r: 'deux droites parallèles coupant deux droites sécantes', f: ['un triangle rectangle', 'deux droites perpendiculaires'], e: 'Thalès : deux sécantes en A, coupées par deux <strong>parallèles</strong>. Alors les longueurs sont proportionnelles.' },
    { q: 'Avec (BC) // (DE), quelle égalité est-ce que le théorème de Thalès donne ?', r: 'AB/AD = AC/AE = BC/DE', f: ['AB/AC = AD/AE = BC/DE', 'AB + AD = AC + AE'], e: '<strong>AB/AD = AC/AE = BC/DE</strong> : chaque côté du petit triangle sur le côté correspondant du grand.' },
    { q: 'Qu\'est-ce qu\'on utilise pour prouver que deux droites ne sont pas parallèles ?', r: 'la contraposée du théorème de Thalès', f: ['le théorème de Pythagore', 'la réciproque de Pythagore'], e: 'Si les rapports sont différents, la <strong>contraposée</strong> de Thalès dit que les droites ne sont pas parallèles.' },
    { q: 'Dans un triangle rectangle, comment calculer le cosinus d\'un angle aigu ?', r: 'côté adjacent ÷ hypoténuse', f: ['côté opposé ÷ hypoténuse', 'côté opposé ÷ côté adjacent'], e: '« CAH » : <strong>Cosinus = Adjacent ÷ Hypoténuse</strong>.' },
    { q: 'Dans un triangle rectangle, comment calculer le sinus d\'un angle aigu ?', r: 'côté opposé ÷ hypoténuse', f: ['côté adjacent ÷ hypoténuse', 'hypoténuse ÷ côté opposé'], e: '« SOH » : <strong>Sinus = Opposé ÷ Hypoténuse</strong>.' },
    { q: 'Dans un triangle rectangle, comment calculer la tangente d\'un angle aigu ?', r: 'côté opposé ÷ côté adjacent', f: ['côté adjacent ÷ côté opposé', 'côté opposé ÷ hypoténuse'], e: '« TOA » : <strong>Tangente = Opposé ÷ Adjacent</strong>.' },
    { q: 'Entre quels nombres est toujours compris le cosinus d\'un angle aigu ?', r: 'compris entre 0 et 1', f: ['plus grand que 1', 'égal à l\'angle divisé par 90'], e: 'Le côté adjacent est plus court que l\'hypoténuse : le cosinus est <strong>entre 0 et 1</strong>.' },
    { q: 'Que fait une translation ?', r: 'fait glisser une figure sans la tourner', f: ['fait tourner une figure autour d\'un point', 'retourne une figure comme un miroir'], e: 'La <strong>translation</strong> fait glisser tous les points de la même façon.' },
    { q: 'Par quoi est définie une rotation ?', r: 'un centre et un angle', f: ['un axe', 'un centre et un rapport'], e: 'Rotation : un <strong>centre</strong>, un <strong>angle</strong> et un sens.' },
    { q: 'La symétrie centrale est une rotation de combien de degrés ?', r: '180°', f: ['90°', '360°'], e: 'Symétrie centrale = <strong>demi-tour</strong> (180°) autour du centre.' },
    { q: 'Qu\'est-ce que les translations, les rotations et les symétries conservent ?', r: 'les longueurs, les angles et les aires', f: ['seulement les angles', 'seulement les longueurs'], e: 'Ce sont des « isométries » : la figure garde <strong>ses longueurs, ses angles et son aire</strong>.' },
    { q: 'Par quoi est définie une homothétie ?', r: 'un centre et un rapport', f: ['un centre et un angle', 'un axe et un rapport'], e: 'Homothétie : un <strong>centre</strong> O et un <strong>rapport</strong> k.' },
    { q: 'Où est-ce qu\'une homothétie de rapport négatif place l\'image ?', r: 'de l\'autre côté du centre', f: ['du même côté que la figure', 'sur la figure elle-même'], e: 'Avec k &lt; 0, l\'image est <strong>de l\'autre côté du centre</strong> : la figure est aussi retournée.' },
    { q: 'Dans un agrandissement de rapport k, par quoi sont multipliées les aires ?', r: 'k²', f: ['k', 'k³'], e: 'Longueurs × k, aires × <strong>k²</strong>, volumes × k³.', v: 'Dans un agrandissement de rapport k, par quoi sont multipliées les aires ?' },
    { q: 'Dans un agrandissement de rapport k, par quoi sont multipliés les volumes ?', r: 'k³', f: ['k', 'k²'], e: 'Trois dimensions : volumes × <strong>k³</strong>. Rapport 2 : volume × 8.' },
    { q: 'On agrandit un carré de rapport 3. Par combien est multipliée son aire ?', r: 9, e: '3² = <strong>9</strong>.' },
    { q: 'Sur Terre, par rapport à quoi est-ce que la latitude d\'un lieu indique sa position ?', r: 'à l\'équateur', f: ['au méridien de Greenwich', 'au pôle Sud'], e: 'Latitude : nord ou sud de l\'<strong>équateur</strong> (de 0° à 90°). La longitude se mesure par rapport au méridien de Greenwich.' },
    { q: 'Sur Terre, par rapport à quoi est-ce que la longitude d\'un lieu indique sa position ?', r: 'au méridien de Greenwich', f: ['à l\'équateur', 'au pôle Nord'], e: 'Longitude : est ou ouest du <strong>méridien de Greenwich</strong> (de 0° à 180°).' },
  ],
});
Object.assign(NOTION_QUIZ, { '43-nombres': 'Cours : nombres et calculs', '43-grandeurs': 'Cours : grandeurs et mesures', '43-geometrie': 'Cours : espace et géométrie' });

/* ------------------------------------------------------------
   L'ACCUEIL : les quatre onglets de niveau, les trois parties, la liste des exercices
   ------------------------------------------------------------ */
let classeAccueil = (() => { try { return localStorage.getItem('mnemomaths-classe') || 'ce'; } catch (e) { return 'ce'; } })();
if (!CLASSES.some((c) => c.id === classeAccueil)) classeAccueil = 'ce';
function dessinePortail() {
  const C = CLASSES.find((c) => c.id === classeAccueil);
  $('home-classes').innerHTML = CLASSES.map((c) => `<button type="button" class="classe-onglet${c.id === classeAccueil ? ' on' : ''}" data-classe="${c.id}" role="tab" aria-selected="${c.id === classeAccueil}">${c.nom}</button>`).join('');
  $('home-classes-note').textContent = `Exercices pour le ${C.cycle}. Les autres onglets restent ouverts : tu peux aller voir plus facile ou plus difficile.`;
  PARTIES.forEach((partie) => {
    let n = 0, nb = 0;
    const L0 = PARCOURS[partie].map((e, k) => ({ e, k })).filter(({ e }) => e.classes.includes(classeAccueil));
    const L = [...L0.filter(({ e }) => !e.bilan && !e.avenir && !e.quizCours), ...L0.filter(({ e }) => e.bilan), ...L0.filter(({ e }) => e.quizCours), ...L0.filter(({ e }) => e.avenir)];
    const nEx = L.filter(({ e }) => !e.bilan && !e.avenir && !e.quizCours && !e.savant && !e.prolongement).length, premierBilan = L.findIndex(({ e }) => e.bilan), premierQuiz = L.findIndex(({ e }) => e.quizCours), premierAvenir = L.findIndex(({ e }) => e.avenir);
    let nq = 0;
    const nBilans = L.filter(({ e }) => e.bilan).length, nQuiz = L.filter(({ e }) => e.quizCours).length;
    const titreEx = nEx ? `<p class="home-etape"><strong>Apprendre pas à pas</strong> : ${nEx} exercices, une notion à la fois, avec des questions de plus en plus difficiles. Les questions changent à chaque partie.</p>` : '';
    const avecTables = L.some(({ e }) => e.oral), avecCulture = L.some(({ e }) => e.culture);
    const titreBilan = `<p class="home-etape"><strong>Faire le bilan</strong> : toutes les notions de la partie, mélangées${avecTables ? ', et les tables à savoir par cœur' : ''}.</p>`;
    const titreQuiz = avecCulture
      ? '<p class="home-etape"><strong>Retenir</strong> : le quiz de cours (les questions à savoir par cœur, toujours les mêmes) et le quiz de culture (savants, métiers, œuvres d\'art… de cette page).</p>'
      : '<p class="home-etape"><strong>Retenir le cours</strong> : les questions de cours à savoir par cœur. Ce sont toujours les mêmes qui reviennent.</p>';
    const titreAvenir = '<p class="home-etape"><strong>Bientôt</strong> : les exercices prévus par le programme, qui arrivent.</p>';
    document.querySelector(`[data-liste="${partie}"]`).innerHTML = titreEx + L.map(({ e, k }, idx) => {
      /* 3 déc. 2026 : « Bilan » et « Quiz » tout court quand il n'y en a qu'un ; numérotés quand il y en a plusieurs */
      const nom = e.bilan ? (nBilans > 1 ? `Bilan ${++nb}` : 'Bilan') : e.quizCours ? (nQuiz > 1 ? `Quiz ${++nq}` : 'Quiz') : e.avenir || e.savant || e.prolongement ? '' : `Exercice ${++n}`;
      const avant = (idx === premierBilan ? titreBilan : '') + (idx === premierQuiz ? titreQuiz : '') + (idx === premierAvenir ? titreAvenir : '');
      /* le diaporama d'un savant, glissé après l'exercice qui lui correspond (voir x-parcours-savants.js) */
      if (e.savant) return avant + diapoCaseAccueil(e, partie, k);
      /* 8 déc. 2026 (Stéphane) : un prolongement (un métier, une œuvre…) n'est pas un exercice : une case noire, comme les savants */
      if (e.prolongement) return avant + prolongCaseAccueil(e, partie, k);
      return avant + (e.avenir
        ? `<button type="button" class="home-mode-button avenir" disabled><span class="label">${e.titre}</span><span class="desc">bientôt</span></button>`
        : `<button type="button" class="home-mode-button${e.bilan ? ' bilan' : ''}${e.quizCours ? ' bilan quiz' : ''}" data-partie-ex="${partie}" data-k="${k}" data-nom="${nom}"><span class="label"><strong>${nom}</strong><br>${e.titre}</span></button>`);
    }).join('') || '<p class="sous">Pas encore d\'exercice à ce niveau.</p>';
  });
  document.querySelectorAll('[data-classe]').forEach((b) => b.addEventListener('click', () => {
    classeAccueil = b.dataset.classe;
    try { localStorage.setItem('mnemomaths-classe', classeAccueil); } catch (e) {}
    dessinePortail();
  }));
  document.querySelectorAll('[data-partie-ex]').forEach((b) => b.addEventListener('click', () => {
    const p = b.dataset.partieEx, e = PARCOURS[p][Number(b.dataset.k)], C = CLASSES.find((c) => c.id === classeAccueil);
    if (e.savant) { diapoOuvreQuestions(e, p); return; }
    if (e.oral) { ouvreTablesOrales(); return; }   /* 3 déc. 2026 : les tables dites au micro */
    openGame({ ...e, partie: p, titreComplet: `${C.nom} · ${PARTIES_NOM[p]} · ${e.prolongement ? 'prolongement' : b.dataset.nom.toLowerCase()} : ${e.titre}` });
  }));
  document.querySelectorAll('[data-savant-voir]').forEach((b) => b.addEventListener('click', () => {
    const p = b.dataset.savantVoir, e = PARCOURS[p][Number(b.dataset.k)];
    diapoLance(diapoSavant(e.savant), { depuis: "parcours" });
  }));
}
/* la case d'un prolongement : vignette, titre, et un seul bouton « Répondre au questionnaire » */
function prolongCaseAccueil(e, partie, k) {
  const [t, sous] = e.titre.split(' : ');
  const img = e.vignette ? `<img src="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(e.vignette.replace(/ /g, '_'))}?width=200" alt="" loading="lazy" />` : `<span class="sav-clap">${e.icone || '🏛'}</span>`;
  return `<div class="home-savant home-prolong">${img}
    <div class="sav-corps"><span class="sav-titre">${e.icone || '🏛'} Prolongement : <strong>${esc(t)}</strong></span>${sous ? `<span class="sav-sous">${esc(sous)}</span>` : ''}
    <span class="sav-boutons"><button type="button" class="sav-voir" data-partie-ex="${partie}" data-k="${k}" data-nom="Prolongement">❓ Répondre au questionnaire</button></span></div></div>`;
}
let partieAccueil = '';
function montrePartie(p) {
  partieAccueil = p || '';
  $('home-parties').classList.toggle('choisie', !!partieAccueil);
  document.querySelectorAll('#home-parties .home-partie').forEach((b) => { const on = b.dataset.partie === partieAccueil; b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'true' : 'false'); });
  PARTIES.forEach((k) => $(`home-${k}`).classList.toggle('hidden', partieAccueil !== k));
  window.scrollTo(0, partieAccueil ? $('home-classes').getBoundingClientRect().top + window.scrollY - 70 : 0);
}
document.querySelectorAll('[data-partie]').forEach((b) => b.addEventListener('click', () => montrePartie(b.dataset.partie)));
function showPanel(name) {
  $('welcome-panel').classList.toggle('hidden', name !== 'welcome');
  $('natures-panel').classList.toggle('hidden', name !== 'natures');
  $('results-panel').classList.toggle('hidden', name !== 'results');
  $('bg-mosaic').classList.toggle('hidden', name !== 'welcome');
  document.body.classList.toggle('in-exercise', name !== 'welcome');
  window.scrollTo(0, 0);
}

/* Mosaïque de l'accueil : les images du dossier « Allégorie maths » (assets/mosaique), floutées et pâlies,
   nettes au survol, comme dans Mnemart. Au centre, sur deux cases, le portrait de Luca Pacioli
   (Jacopo de' Barbari, 1495) ; deux images reviennent une seconde fois, loin de leur double, pour remplir la grille. */
const BG_MOSAIC_CENTRE = 'luca-pacioli.jpg';
const BG_MOSAIC_FILES = [
  'arithmetique-la-hyre.jpg', 'tableau-noir.jpg', 'homme-de-vitruve.jpg', 'pentagramme.jpg',
  'signes-calcul.jpg', 'margarita-philosophica.jpg', 'cmap-polytechnique.jpg', 'pourcent.jpg',
  'homme-de-vitruve.jpg', 'arithmetique-la-hyre.jpg',
];
function initMosaic() {
  const c = $('bg-mosaic');
  const tuile = (f, cl) => `<div class="bg-tile${cl ? ` ${cl}` : ''}"><img src="assets/mosaique/${f}" alt="" loading="lazy" draggable="false" onerror="this.style.visibility='hidden'" /></div>`;
  c.innerHTML = tuile(BG_MOSAIC_CENTRE, 'bg-centre') + BG_MOSAIC_FILES.map((f) => tuile(f)).join('');
  c.querySelectorAll('.bg-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const was = tile.classList.contains('touched');
      c.querySelectorAll('.bg-tile.touched').forEach((t) => t.classList.remove('touched'));
      if (!was) tile.classList.add('touched');
    });
    tile.addEventListener('mouseenter', () => tile.classList.add('touched'));
    tile.addEventListener('mouseleave', () => tile.classList.remove('touched'));
  });
}

/* ------------------------------------------------------------
   LE JEU
   Une partie = 10 questions (12 ou 14 pour un bilan), fabriquées au moment où l'on appuie sur « Démarrer ».
   Erreur : un sorcier grincheux encourage à recommencer (2e essai) ; après deux erreurs, la bonne réponse
   s'affiche. Le score compte les réponses trouvées du premier coup.
   ------------------------------------------------------------ */
let currentGame = null;
const game = { questions: [], index: 0, score: 0, essais: 0, fini: false, repondu: false, erreurs: [], parNotion: {} };
function fabriqueQuestions(e) {
  if (e.quiz) return questionsQuiz(e.quiz, e.n || 12);
  const n = e.n || 10, ordre = e.mix ? shuffle(e.mix) : [e.gen], vus = new Set(), L = [];
  for (let k = 0; k < n; k += 1) {
    const p = n > 1 ? k / (n - 1) : 0, g = ordre[k % ordre.length];
    let q, cle, essai = 0;
    do { q = GEN[g](p); cle = `${q.enonce}|${q.rep}`; essai += 1; } while (vus.has(cle) && essai < 30);
    vus.add(cle); q.gen = q.gen || g; L.push(q);   /* v14 : on retient l'exercice d'où vient la question (calculatrice ou non) */
  }
  return L;
}
function openGame(e) {
  currentGame = e;
  $('nat-ready-explanation').innerHTML = e.consigne || '';
  $('nat-game-title').textContent = e.titreComplet || e.titre;
  showPanel('natures');
  $('nat-ready-screen').classList.remove('hidden');
  $('nat-quiz-grid').classList.add('hidden');
  $('nat-progress-label').textContent = `Question 1 / ${e.n || 10}`;
  $('nat-score-label').textContent = scoreLabel(0);
  $('nat-progress-bar').style.width = '0';
}
const scoreLabel = (n) => `${fmtPts(n)} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''}`;
function startGame() {
  if (!currentGame) return;
  game.questions = fabriqueQuestions(currentGame);
  game.index = 0; game.score = 0; game.fini = false; game.calcAide = null; game.erreurs = []; game.parNotion = {};
  showPanel('natures');
  $('nat-ready-screen').classList.add('hidden');
  $('nat-quiz-grid').classList.remove('hidden');
  showQuestion();
}
function updateProgress() {
  $('nat-progress-label').textContent = `Question ${game.index + 1} / ${game.questions.length}`;
  $('nat-score-label').textContent = scoreLabel(game.score);
  $('nat-progress-bar').style.width = `${(game.index / game.questions.length) * 100}%`;
}
const touchesClavier = (h, neg) => ['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', '⌫', ...(h ? ['h'] : []), ...(neg ? ['−'] : [])];
function showQuestion() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const q = game.questions[game.index];
  game.essais = 0; game.repondu = false;
  $('nat-sentence').innerHTML = `<span class="mm-enonce">${nbspFr(q.enonce)}</span>${q.figure ? `<span class="mm-figure">${q.figure}</span>` : ''}`;
  clearTimeout(minuteurSorcier);
  $('nat-character-stage').innerHTML = '';
  $('nat-character-stage').classList.remove('part');
  $('nat-correction').classList.add('hidden');
  $('nat-verdict-square').className = 'verdict-square';
  $('nat-instruction').textContent = q.saisie ? 'Écris ta réponse :' : 'Choisis la bonne réponse :';
  /* 3 déc. 2026 : la voix lit aussi la question elle-même, dès qu'elle s'affiche (la dictée de mots a déjà sa propre voix,
     et le test de rapidité reste silencieux) ; si le son est coupé, elle se tait. */
  if (!(q.saisie && q.saisie.type === 'mot') && !q.rapide && volumeLevel) setTimeout(() => { if (game.questions[game.index] === q && !game.repondu) speak(voixMaths(q.voix || q.enonce), 'femme', 'phrase'); }, 450);
  const z = $('mm-zone');
  if (q.saisie) {
    const calc = !sansCalculatrice(q);   /* v14 : la petite calculatrice ; v22 : partout, même pour écrire une heure (la touche « h » y est) */
    /* 3 déc. 2026 : calcul mental (voir x-calculette.js) : touches d'opération grisées, sauf si la calculette a été allumée pour aider */
    if (typeof game.calcAide === 'number' && game.calcAide !== game.index) game.calcAide = null;
    const aideOuverte = false;
    const eteinte = calc && calcEteinte(q);
    z.innerHTML = `<form class="mm-saisie" id="mm-form" autocomplete="off"><input id="mm-input" name="mm-reponse-calcul" type="text" inputmode="${q.saisie.h || q.saisie.neg ? 'text' : 'decimal'}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" aria-label="Ta réponse" placeholder="${q.saisie.h ? '15 h 45' : '?'}" />${q.saisie.unite ? `<span class="mm-unite">${q.saisie.unite}</span>` : ''}</form>
      <p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p>
      ${calc ? '<p id="mm-calcul" class="mm-calcul hidden" aria-live="polite"></p>' : ''}
      <div class="mm-clavier${calc ? ' calc' : (q.saisie.h || q.saisie.neg ? ' avec-h' : '')}">${(calc ? touchesCalculatrice : touchesClavier)(q.saisie.h, q.saisie.neg).map((t) => `<button type="button" class="mm-touche${/^[+−×÷]$/.test(t) && calc ? ' op' : ''}${t === '=' ? ' egal' : ''}${eteinte && /^[+−×÷=]$/.test(t) ? ' eteinte' : ''}${aideOuverte && /^[+−×÷=]$/.test(t) ? ' allumee' : ''}" data-t="${t}"${eteinte && /^[+−×÷=]$/.test(t) ? ' disabled title="Calcul mental : calcule dans ta tête"' : ''}${t === '=' ? ` style="grid-column:span ${3 - (q.saisie.neg ? 1 : 0) - (q.saisie.h ? 1 : 0)}"` : ''}>${t}</button>`).join('')}</div>
      <button type="button" class="primary-button mm-valider" id="mm-valider">Valider ✓</button>`;
    const inp = $('mm-input');
    z.querySelectorAll('.mm-touche').forEach((b) => b.addEventListener('click', () => {
      if (game.repondu) return;
      const t = b.dataset.t;
      if (calc && t === 'C') { inp.value = ''; $('mm-calcul')?.classList.add('hidden'); return; }
      if (calc && t === '=') { faisLeCalcul(inp); return; }
      if (calc && /^[+−×÷]$/.test(t)) { inp.value = inp.value.trim().replace(/[+−×÷]$/, '') + t; return; }   /* une opération remplace la précédente si on se reprend */
      if (t === '±') { inp.value = inp.value.startsWith('−') ? inp.value.slice(1) : `−${inp.value}`; return; }
      if (t === '⌫') inp.value = inp.value.slice(0, -1);
      else if (t === 'h') inp.value = `${inp.value.trim()} h `;
      else if (t === '−') inp.value = inp.value.startsWith('−') ? inp.value.slice(1) : `−${inp.value}`; /* v6 : change le signe */
      else inp.value += t;
    }));
    /* v4 : comme dans MNEMOGRAM, la case est dans son propre petit formulaire, sans aucun champ de mot de passe :
       Chrome ne la rattache donc plus au formulaire de connexion et n'y propose plus l'identifiant enregistré. */
    inp.value = '';
    inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); valideSaisie(); } });
    $('mm-form').addEventListener('submit', (ev) => { ev.preventDefault(); valideSaisie(); });
    /* au cas où un navigateur forcerait malgré tout un remplissage : on efface ce qui ressemble à un identifiant
       (un @, ou un mot de 4 lettres ou plus). v5 : « 4,50 € », « 12 cm », « 15 h 45 », « 90 min » restent permis. */
    const nettoie = () => { if (/@/.test(inp.value) || /\p{L}{4,}/u.test(inp.value)) inp.value = ''; };
    inp.addEventListener('input', nettoie);
    inp.addEventListener('change', nettoie);
    setTimeout(nettoie, 300);
    $('mm-valider').addEventListener('click', valideSaisie);
    if (window.matchMedia('(hover:hover)').matches) setTimeout(() => inp.focus(), 50);
  } else {
    z.innerHTML = `<p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p><div class="nature-buttons mm-choix${q.choix.length > 3 && q.choix.every((c) => c.html.length < 40) ? ' deux' : ''}">${q.choix.map((c) => `<button type="button" class="nature-button" data-v="${String(c.v).replace(/"/g, '&quot;')}">${c.html}</button>`).join('')}</div>`;
    z.querySelectorAll('.nature-button').forEach((b) => b.addEventListener('click', () => valideChoix(b.dataset.v, b)));
  }
  updateProgress();
}
function montreIndice(t) { const el = $('mm-indice'); if (!el) return; el.innerHTML = t; el.classList.remove('hidden'); }
function valideSaisie() {
  if (game.repondu || game.fini) return;
  const q = game.questions[game.index], inp = $('mm-input');
  const mental = !sansCalculatrice(q) && calcEteinte(q);
  if (mental && contientOperation(inp.value)) { montreIndice('C\'est du <strong>calcul mental</strong> : calcule dans ta tête, et écris seulement le résultat.'); return; }
  if (q.saisie && !sansCalculatrice(q) && contientOperation(inp.value)) faisLeCalcul(inp);   /* v14 : un calcul dans la case est d'abord calculé */
  const brut = inp.value.trim();
  if (!brut) { montreIndice('Écris d\'abord ta réponse.'); return; }
  const val = q.saisie.type === 'minutes' ? lisMinutes(brut) : lisNombre(brut);
  if (Number.isNaN(val)) { montreIndice(q.saisie.type === 'minutes' ? 'Écris une heure, par exemple <strong>15 h 45</strong>.' : 'Écris seulement un nombre, par exemple <strong>56</strong> ou <strong>4,50</strong>.'); return; }
  /* v6 : q.saisie.tol = l'écart permis (pour les calculs avec π arrondis) */
  const juste = Math.abs(val - q.saisie.bonne) <= (q.saisie.tol || 1e-9);
  const montre = (v) => (q.saisie.type === 'minutes' ? fmtHeure(v) : fmtN(v));
  if (juste) { inp.classList.remove('faux'); inp.value = montre(val); repondu(true); return; }
  erreur(montre(val));
  inp.classList.remove('secoue'); void inp.offsetWidth; inp.classList.add('secoue');
  if (game.essais >= essaisMax(q)) { inp.classList.remove('faux'); inp.value = montre(q.saisie.bonne); inp.classList.add('montree'); repondu(false); return; }
  /* 3 déc. 2026 (retour Stéphane) : la fausse réponse s'affiche en rouge un instant, puis s'efface toute seule :
     on n'a plus à l'effacer pour en écrire une autre. */
  const fausse = inp.value;
  inp.classList.add('faux');
  setTimeout(() => { if (game.questions[game.index] === q && !game.repondu && inp.value === fausse) { inp.value = ''; inp.classList.remove('faux'); if (window.matchMedia('(hover:hover)').matches) inp.focus(); } }, 1100);
  const pas = `Ce n'est pas <strong>${montre(val)}</strong>${q.saisie.unite ? ` ${q.saisie.unite}` : ''}.`;
  /* calcul mental : 1re erreur → « donne une autre réponse » ; 2e erreur → la calculette s'allume pour une 3e chance */
  if (mental && game.essais >= 2) allumeCalculette(true, pas);
  else montreIndice(`${pas} ${mental ? 'Donne une autre réponse !' : 'Réfléchis encore, et réessaie !'}`);
}
/* le nombre d'essais : 2, et 3 dans les exercices de calcul mental (le 3e avec la calculette) */
const essaisMax = (q) => (q && q.saisie && !sansCalculatrice(q) && calculMental(q) ? 3 : 2);
function valideChoix(v, btn) {
  if (game.repondu || game.fini) return;
  const q = game.questions[game.index];
  if (v === String(q.bonne)) { btn.classList.add('correct'); repondu(true); return; }
  if ((q.aussi || []).includes(v)) {
    btn.classList.add('faded'); btn.disabled = true;
    const t = 'C\'est vrai, mais il existe un nom <strong>plus précis</strong> ! Cherche encore.';
    montreIndice(t); speak(voixMaths(t), 'femme', 'good');
    return;
  }
  erreur(btn.textContent.trim());
  btn.classList.add('wrong'); btn.disabled = true;
  if (game.essais >= 2) { document.querySelector(`#mm-zone .nature-button[data-v="${String(q.bonne).replace(/"/g, '\\"')}"]`)?.classList.add('correct'); repondu(false); }
  else montreIndice('Ce n\'est pas la bonne réponse. Réfléchis encore, et réessaie !');
}
function erreur(choisie) {
  const q = game.questions[game.index];
  if (game.essais === 0) game.erreurs.push({ question: q.court || voixMaths(q.voix || q.enonce).slice(0, 90), bonne: q.rep, choisie, notion: q.notion });
  game.essais += 1;
  if (game.essais < essaisMax(q)) { showCharacter('bad'); retireSorcier(3000); }
}
/* Le sorcier se place sur le tableau, par-dessus la figure (thermomètre, schéma…). Après une erreur, le joueur
   doit la revoir pour réessayer : le sorcier s'en va donc tout seul au bout de quelques secondes, ou dès que
   le joueur touche une réponse ou une touche du clavier. */
let minuteurSorcier = null;
function retireSorcier(delai = 0) {
  /* v12 : le sorcier parle dans la marge de droite, il ne cache plus le tableau : il ne part plus tout seul */
  if (delai > 0) return;
  clearTimeout(minuteurSorcier);
  minuteurSorcier = setTimeout(() => {
    const st = $('nat-character-stage');
    if (!st.firstChild || st.classList.contains('part')) return;
    st.classList.add('part');
    setTimeout(() => { if (st.classList.contains('part')) { st.innerHTML = ''; st.classList.remove('part'); } }, 400);
  }, delai);
}
document.addEventListener('pointerdown', (e) => { if (e.target.closest('#mm-zone') && !game.repondu) retireSorcier(); });
document.addEventListener('keydown', () => { if (!game.repondu && $('nat-character-stage')?.firstChild) retireSorcier(); });
function repondu(juste) {
  const q = game.questions[game.index];
  game.repondu = true;
  if (juste && game.essais === 0) game.score += 1;
  const t = game.parNotion[q.notion] || (game.parNotion[q.notion] = { c: 0, p: 0 });
  t.p += 1; if (juste && game.essais === 0) t.c += 1;
  document.querySelectorAll('#mm-zone button').forEach((b) => { b.disabled = true; if (!b.classList.contains('correct') && !b.classList.contains('wrong') && b.classList.contains('nature-button')) b.classList.add('faded'); });
  const inp = $('mm-input'); if (inp) { inp.readOnly = true; inp.classList.add(juste ? 'juste' : 'montree'); }
  $('mm-indice')?.classList.add('hidden');
  /* 2 janv. 2027 : une question sur la médiatrice, d'où qu'elle vienne (quiz, savants, bilans), montre le schéma dans la correction */
  if (!q.figureCorrection && !q.figure && /médiatrice/i.test(`${q.enonce || ''} ${q.rep || ''}`) && !document.querySelector('#nat-sentence svg')) q.figureCorrection = figMediatrice();
  if (q.figureCorrection) { const f = document.querySelector('#nat-sentence .mm-figure'); if (f) f.innerHTML = q.figureCorrection; else document.querySelector('#nat-sentence .mm-enonce')?.insertAdjacentHTML('afterend', `<span class="mm-figure">${q.figureCorrection}</span>`); }
  /* v12 : l'explication s'écrit sur le tableau, sous la question et la figure ; la marge garde la consigne,
     les réponses et les sorciers */
  $('nat-sentence').insertAdjacentHTML('beforeend', `<span class="mm-explic-tableau">${nbspFr(q.explication)}</span>`);
  /* 29 déc. 2026 : la correction se déplie (élément de réponse, puis « Va plus loin », puis « Encore plus loin ») */
  if (typeof deplieTableau === 'function') deplieTableau([...document.querySelectorAll('#nat-sentence .mm-explic-tableau')].pop(), q, '');
  $('nat-correction-details').innerHTML = '';
  $('nat-correction').classList.remove('hidden');
  $('nat-verdict-square').className = `verdict-square ${juste ? (game.essais === 0 ? 'correct' : 'half') : 'wrong'}`;
  $('nat-score-label').textContent = scoreLabel(game.score);
  $('nat-next-button').textContent = game.index + 1 < game.questions.length ? 'Suivant →' : 'Voir mon score →';
  showCharacter(juste ? 'good' : 'bad');
  /* s'il y a une figure (souvent complétée par la correction), le sorcier la libère au bout de 4 secondes */
  if (q.figure || q.figureCorrection) retireSorcier(4000);
  setTimeout(() => $('nat-next-button').focus({ preventScroll: true }), 60);
}
function nextQuestion() {
  if (!game.repondu) return;
  if (game.index + 1 < game.questions.length) { game.index += 1; showQuestion(); }
  else showResults();
}

/* Les sorciers : un message tiré au hasard, personnalisé avec le prénom et les proches quand il y a un compte */
const recentMessages = [];
function chooseMessage(ch) {
  const enfant = playerProfile?.enfant?.prenom;
  const adultes = (playerProfile?.adultes || []).filter((a) => a.lien);
  const r = Math.random();
  if (enfant && adultes.length && r < 0.3) { const a = pick(adultes); return { tpl: pick(ch.famille), adulte: a, photo: a.photo || playerProfile.enfant.photo }; }
  if (enfant && r < 0.75) return { tpl: pick(ch.perso), photo: playerProfile.enfant.photo };
  /* 7 déc. 2026 (Stéphane) : des compliments plus variés ; pour les quiz et les bilans, des félicitations plus posées */
  if (ch.camp === 'good' && Math.random() < 0.45) {
    const quiz = typeof currentGame !== 'undefined' && currentGame && (currentGame.quizCours || currentGame.bilan || currentGame.qz);
    return { tpl: pick(quiz && Math.random() < 0.5 ? COMPLIMENTS_QUIZ : COMPLIMENTS_COURTS) };
  }
  return { tpl: pick(ch.messages) };
}
const COMPLIMENTS_COURTS = ['Excellent !', 'Bravo !', 'Parfait !', 'C\'est bien !', 'Réponse exacte !', 'C\'est parfait !'];
const COMPLIMENTS_QUIZ = ['Félicitations pour ta réussite.', 'Je tiens à te féliciter pour le travail accompli.'];
function fillMessage(tpl, rep, adulte) {
  let msg = tpl;
  if (rep) msg = msg.replace('{rep}', rep).replace('{Rep}', capitalize(rep));
  msg = msg.replace(/\{E\}/g, playerProfile?.enfant?.prenom || '');
  if (adulte) {
    const l = LIENS[adulte.lien] || LIENS.papa;
    const ga = adulte.prenom ? `${l.ton} ${adulte.prenom}` : l.ton;
    msg = msg.replace('{adulte}', ga).replace('{Adulte}', capitalize(ga)).replace('{fier}', l.f ? 'fière' : 'fier');
  }
  return msg;
}
const explicationDite = () => voixMaths(String(game.questions[game.index]?.__dit || game.questions[game.index]?.explication || '').replace(/<table[\s\S]*?<\/table>/g, ' ').replace(/•/g, ''));
function showCharacter(camp) {
  const corr = !$('nat-correction').classList.contains('hidden');
  if (!optSorciers(playerProfile)) {
    $('nat-character-stage').innerHTML = '';
    if (corr) speak(explicationDite(), 'femme', 'phrase');
    return;
  }
  const id = pick(Object.keys(CHARACTERS).filter((k) => CHARACTERS[k].camp === camp)), ch = CHARACTERS[id];
  const rep = camp === 'good' ? game.questions[game.index]?.rep : '';
  let msg = '', photo = '';
  for (let essai = 0; essai < 8; essai += 1) {
    const choix = chooseMessage(ch);
    msg = fillMessage(choix.tpl, rep, choix.adulte); photo = choix.photo || '';
    if (/\{[rR]ep\}/.test(msg)) continue;
    if (!recentMessages.includes(msg)) break;
  }
  if (/\{[rR]ep\}/.test(msg)) msg = pick(ch.messages.filter((m) => !/\{[rR]ep\}/.test(m)));
  recentMessages.push(msg); if (recentMessages.length > 4) recentMessages.shift();
  clearTimeout(minuteurSorcier);
  const stage = $('nat-character-stage');
  stage.className = `character-stage ${camp}`;
  stage.innerHTML = `<div class="bubble${photo ? ' has-photo' : ''}">${photo ? `<img class="bubble-photo" src="${photo}" alt="" />` : ''}<div><span class="who">${ch.nom}</span>${nbspFr(msg)}</div></div>${characterSvg(id)}`;
  speak(voixMaths(msg), ch.voix, camp);
  if (corr) speak(explicationDite(), 'femme', 'phrase', true);
}

/* La fin de la partie */
function showResults() {
  game.fini = true;
  const n = game.questions.length, s = game.score, content = s >= Math.ceil(n * 0.6);
  const id = content ? pick(['compas', 'equerre']) : pick(['retenue', 'bevue']);
  const pe = playerProfile?.enfant?.photo;
  $('results-character').innerHTML = characterSvg(id) + (pe ? `<img class="results-photo" src="${pe}" alt="" />` : '');
  $('results-title').textContent = `${s} bonne${s > 1 ? 's' : ''} réponse${s > 1 ? 's' : ''} sur ${n}`;
  const E = playerProfile?.enfant?.prenom;
  const adultes = (playerProfile?.adultes || []).filter((a) => a.lien);
  const a = adultes.length ? pick(adultes) : null;
  const famille = a ? ` ${fillMessage('{Adulte} sera très {fier} de toi !', null, a)}` : '';
  const parole = s === n ? (E ? `Un sans-faute, ${E} ! Tu es un génie des mathématiques !${famille}` : 'Un sans-faute ! Tu es un grand sorcier des mathématiques !')
    : content ? (E ? `Très bien, ${E} ! Encore une partie, et tu sauras tout par cœur.${famille}` : 'Très bien ! Encore une partie, et tu sauras tout par cœur.')
    : (E ? `Hum… Ce n'est pas encore ça, ${E}. Mais si tu rejoues, je suis sûr que tu feras mieux !` : 'Hum… Ce n\'est pas encore ça. Mais si tu rejoues, je suis sûr que tu feras mieux !');
  const sorciers = optSorciers(playerProfile);
  if (!sorciers) $('results-character').innerHTML = pe ? `<img class="results-photo" src="${pe}" alt="" />` : '';
  const texte = sorciers ? `${CHARACTERS[id].nom} : « ${parole} »` : (s === n ? 'Un sans-faute : bravo !' : content ? 'Très bien : encore une partie, et vous saurez tout par cœur.' : 'Rejouez : chaque partie aide à mieux retenir.');
  $('results-text').textContent = texte;
  lastResult = { jeu: currentGame.titreComplet || currentGame.titre, exercice: currentGame.jeu, score: s, total: n, erreurs: game.erreurs.slice(), parNotion: game.parNotion, date: new Date().toISOString() };
  saveScore(lastResult);
  renderSendBox();
  showPanel('results');
  if (sorciers) speak(texte.replace(/^[^:]+: /, '').replace(/[«»]/g, ''), CHARACTERS[id].voix, content ? 'good' : 'bad');
}


/* ------------------------------------------------------------
   SCORES : enregistrés dans le compte (users/{identifiant}/mnemomaths), et envoyés par e-mail à la famille
   (par la messagerie de l'appareil : le site n'a pas de serveur, il ne peut pas expédier un e-mail tout seul).
   ------------------------------------------------------------ */
const SITE_URL = 'https://mnemeducation.fr/maths/';
let lastResult = null;
async function saveScore(r) {
  if (!currentUser || !db) return;
  const id = `score-${Date.now()}`;
  try {
    await db.collection('users').doc(currentUser.uid).collection('mnemomaths').doc(id)
      .set({ type: 'score', ...r, creeLe: firebase.firestore.FieldValue.serverTimestamp() });
  } catch (e) { console.warn('Enregistrement du score', e); }
}
async function loadScores() {
  if (!currentUser || !db) return [];
  try {
    const snap = await db.collection('users').doc(currentUser.uid).collection('mnemomaths').where('type', '==', 'score').get();
    return snap.docs.map((d) => ({ ...d.data(), _id: d.id })).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  } catch (e) { console.warn('Lecture des scores', e); return []; }
}
const ligneErreur = (e) => `- ${e.question} : c'était ${e.bonne}, et j'avais répondu ${e.choisie}.`;
function scoreMessage(r) {
  const E = playerProfile?.enfant?.prenom || '';
  const l = [`J'ai fait l'exercice « ${r.jeu} » sur MNEMOMATHS.`, `Mon score : ${r.score} bonne${r.score > 1 ? 's' : ''} réponse${r.score > 1 ? 's' : ''} du premier coup sur ${r.total}.`];
  if ((r.erreurs || []).length) { l.push('', 'Mes erreurs :'); r.erreurs.forEach((e) => l.push(ligneErreur(e))); } else l.push('', 'Aucune erreur !');
  l.push('', E, SITE_URL);
  return l.join('\n');
}
function renderSendBox() {
  const box = $('results-send');
  if (!currentUser) { box.innerHTML = '<p class="send-hint">Avec un compte, tu pourras envoyer ton score à ta famille.</p>'; return; }
  if (!optEnvoi(playerProfile)) { box.innerHTML = ''; return; }
  box.innerHTML = sendBoxHtml('esend', 'Envoyer mon score à :').replace('dans ta fiche (ci-dessus)', 'dans « Mon compte » 👤');
  const E = playerProfile?.enfant?.prenom;
  wireSendBox('esend', () => `${E ? E + ' : ' : ''}mon score sur MNEMOMATHS (${fmtPts(lastResult.score)}/${lastResult.total})`, async () => scoreMessage(lastResult));
}

/* ------------------------------------------------------------
   LES FICHES (bouton 📖) : trois aide-mémoire, un par domaine, dans des fichiers à part (fiche-nombres.html,
   fiche-grandeurs.html, fiche-geometrie.html) que Stéphane peut modifier librement.
   Pendant un exercice, la fiche de sa partie s'ouvre d'abord.
   ------------------------------------------------------------ */
function showFiche(nom) {
  $('fiche-frame').src = `${nom}?v=${Date.now()}`;
  document.querySelectorAll('.fiche-tab').forEach((b) => b.classList.toggle('on', b.dataset.fiche === nom));
}
function openFiche() {
  const enJeu = currentGame && $('welcome-panel').classList.contains('hidden');
  const p = enJeu ? currentGame.partie : partieAccueil;
  showFiche(`fiche-${p || 'nombres'}.html`);
  $('fiche-modal').classList.remove('hidden');
}
document.querySelectorAll('.fiche-tab').forEach((b) => b.addEventListener('click', () => showFiche(b.dataset.fiche)));

/* ------------------------------------------------------------
   COMPTES (Firebase, le même service que Mnemart)
   Pourquoi le même : la connexion par e-mail fonctionne déjà pour Mnemart, il n'y a rien de nouveau
   à configurer. Les données de MNEMOMATHS sont rangées à part, dans
   users/{identifiant}/mnemomaths/profil : elles ne se mélangent pas aux scores de Mnemart.
   Le compte est créé par un adulte (son e-mail), pour un enfant : la fiche contient le prénom et le nom
   de l'enfant, et un ou deux adultes (lien, prénom, nom) dont les prénoms servent aux encouragements.
   Une copie de la fiche est gardée dans le navigateur, au cas où le service serait momentanément injoignable.
   ------------------------------------------------------------ */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCIc15-0fy_OziKdcOHAv-CYxOku9iFX94",
  authDomain: "quiz-art-7378d.firebaseapp.com",
  projectId: "quiz-art-7378d",
  storageBucket: "quiz-art-7378d.firebasestorage.app",
  messagingSenderId: "489975323244",
  appId: "1:489975323244:web:d7070100f3a0e63cec9649",
};
/* Lien de l'adulte avec l'enfant : « ton / ta » et accord de « fier / fière ». */
const LIENS = {
  papa: { label: 'Papa', ton: 'ton papa', f: false },
  maman: { label: 'Maman', ton: 'ta maman', f: true },
  papi: { label: 'Papi', ton: 'ton papi', f: false },
  mamie: { label: 'Mamie', ton: 'ta mamie', f: true },
  grandpere: { label: 'Grand-père', ton: 'ton grand-père', f: false },
  grandmere: { label: 'Grand-mère', ton: 'ta grand-mère', f: true },
  parrain: { label: 'Parrain', ton: 'ton parrain', f: false },
  marraine: { label: 'Marraine', ton: 'ta marraine', f: true },
  tonton: { label: 'Tonton', ton: 'ton tonton', f: false },
  tata: { label: 'Tata', ton: 'ta tata', f: true },
  oncle: { label: 'Oncle', ton: 'ton oncle', f: false },
  tante: { label: 'Tante', ton: 'ta tante', f: true },
  frere: { label: 'Frère', ton: 'ton frère', f: false },
  soeur: { label: 'Sœur', ton: 'ta sœur', f: true },
  cousin: { label: 'Cousin', ton: 'ton cousin', f: false },
  cousine: { label: 'Cousine', ton: 'ta cousine', f: true },
  ami: { label: 'Ami', ton: 'ton ami', f: false },
  amie: { label: 'Amie', ton: 'ton amie', f: true },
};
let auth = null, db = null, currentUser = null, playerProfile = null, accountMode = 'login';
const firebaseReady = typeof firebase !== 'undefined';
if (firebaseReady) {
  try {
    firebase.initializeApp(FIREBASE_CONFIG);
    auth = firebase.auth();
    db = firebase.firestore();
    try { db.settings({ experimentalAutoDetectLongPolling: true }); } catch (e) {}
    /* v8 : hors connexion, Firestore garde une copie des scores sur l'appareil ; un score fait sans internet
       attend dans cette réserve et part tout seul quand la connexion revient. */
    db.enablePersistence({ synchronizeTabs: true }).catch((e) => console.warn('Mode hors connexion des scores', e.code));
  } catch (e) { console.warn('Firebase', e); }
}
/* les écritures publiées par l'atelier de prononciation (voir appliquePronPubliee) */
chargePronPubliee(db);

/* Champs de la fiche (servent à l'inscription ET à « Mon compte ») */
function lienOptions(sel) {
  return '<option value="">— lien —</option>' + Object.entries(LIENS).map(([k, l]) => `<option value="${k}"${k === sel ? ' selected' : ''}>${l.label}</option>`).join('');
}
const esc = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* v5 : la famille est une liste ouverte. Chaque proche a un lien, un prénom, un nom et, s'il le veut,
   une adresse e-mail : c'est à ces adresses que l'enfant peut envoyer ses scores. */
/* v7 : une photo par personne (le joueur et chacun de ses proches). La photo est réduite sur l'appareil
   (carré de 240 pixels) avant d'être rangée dans la fiche du compte : elle reste privée, visible seulement
   quand on est connecté à ce compte. */
function photoSlotHtml(photo) {
  return `<div class="photo-slot">
      <span class="photo-thumb">${photo ? `<img src="${photo}" alt="" />` : '<span class="photo-empty">🙂</span>'}</span>
      <input type="hidden" class="f-photo" value="${photo ? esc(photo) : ''}" />
      <label class="photo-pick secondary-button">📷 ${photo ? 'Changer la photo' : 'Ajouter une photo'}<input type="file" accept="image/*" class="f-photo-file" /></label>
      <button type="button" class="photo-del link-label${photo ? '' : ' hidden'}">Retirer</button>
    </div>`;
}
function resizePhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const T = 240, c = document.createElement('canvas'); c.width = T; c.height = T;
      const side = Math.min(img.width, img.height);
      c.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, T, T);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image')); };
    img.src = url;
  });
}
/* Boutons photo d'un formulaire (inscription ou Mon compte), branchés une fois sur le conteneur. */
function wirePhotos(container) {
  if (container.dataset.photosWired) return;
  container.dataset.photosWired = '1';
  container.addEventListener('change', async (e) => {
    const input = e.target.closest('.f-photo-file'); if (!input || !input.files[0]) return;
    const slot = input.closest('.photo-slot');
    try {
      const data = await resizePhoto(input.files[0]);
      slot.querySelector('.f-photo').value = data;
      slot.querySelector('.photo-thumb').innerHTML = `<img src="${data}" alt="" />`;
      slot.querySelector('.photo-pick').firstChild.textContent = '📷 Changer la photo';
      slot.querySelector('.photo-del').classList.remove('hidden');
    } catch (ex) { alert('Cette image ne peut pas être lue. Essayez une photo au format JPEG ou PNG.'); }
    input.value = '';
  });
  container.addEventListener('click', (e) => {
    const del = e.target.closest('.photo-del'); if (!del) return;
    const slot = del.closest('.photo-slot');
    slot.querySelector('.f-photo').value = '';
    slot.querySelector('.photo-thumb').innerHTML = '<span class="photo-empty">🙂</span>';
    slot.querySelector('.photo-pick').firstChild.textContent = '📷 Ajouter une photo';
    del.classList.add('hidden');
  });
}
function adulteRowHtml(a, n) {
  return `
    <fieldset class="account-fieldset adulte-row" data-adulte-row>
      <legend>${n === 1 ? 'Un parent ou un proche (facultatif)' : 'Un autre proche'}</legend>
      <button type="button" class="adulte-remove" title="Retirer ce proche" aria-label="Retirer ce proche">✕</button>
      ${photoSlotHtml(a?.photo)}
      <div class="account-row-3">
        <label>Lien<select class="f-lien">${lienOptions(a?.lien)}</select></label>
        <label>Prénom (facultatif)<input type="text" class="f-prenom" value="${esc(a?.prenom)}" autocomplete="off" /></label>
        <label>Nom<input type="text" class="f-nom" value="${esc(a?.nom)}" autocomplete="off" /></label>
      </div>
      <label class="f-email-label">E-mail (pour recevoir les résultats, facultatif)<input type="email" class="f-email" value="${esc(a?.email)}" autocomplete="off" /></label>
    </fieldset>`;
}
function profileFieldsHtml(prefix, p, withConsent) {
  const adultes = (p?.adultes && p.adultes.length) ? p.adultes : [null];
  return `
    <fieldset class="account-fieldset" id="${prefix}-enfant-box">
      <legend>Le joueur</legend>
      ${photoSlotHtml(p?.enfant?.photo)}
      <div class="account-row">
        <label>Prénom<input type="text" id="${prefix}-enfant-prenom" value="${esc(p?.enfant?.prenom)}" autocomplete="off" required /></label>
        <label>Nom<input type="text" id="${prefix}-enfant-nom" value="${esc(p?.enfant?.nom)}" autocomplete="off" /></label>
      </div>
    </fieldset>
    <div class="adultes-list" id="${prefix}-adultes">${adultes.map((a, i) => adulteRowHtml(a, i + 1)).join('')}</div>
    <button type="button" class="secondary-button add-adulte" id="${prefix}-add-adulte">+ Ajouter un proche (papi, mamie, tonton…)</button>
    <!-- v12 : deux options à cocher -->
    <label class="account-option"><input type="checkbox" id="${prefix}-opt-sorciers"${optSorciers(p) ? ' checked' : ''} />
      <span><b>Les sorciers encouragent le joueur</b> (option plutôt réservée aux enfants).<br>Après chaque réponse, un sorcier apparaît ; les prénoms servent à personnaliser ses encouragements (« Joseph, tu es un génie des maths ! », « Ton papa Marc sera fier de toi ! »).</span></label>
    <label class="account-option"><input type="checkbox" id="${prefix}-opt-envoi"${optEnvoi(p) ? ' checked' : ''} />
      <span><b>Envoyer les résultats par e-mail</b>.<br>Les adresses e-mail des proches servent seulement à leur envoyer les scores et le bilan de progression.</span></label>
    ${withConsent ? `<label class="account-consent"><input type="checkbox" id="${prefix}-consent" required /><span>Je suis le parent ou l'adulte responsable de cet enfant, et je crée ce compte pour lui.</span></label>` : ''}`;
}
/* v12 : options du compte. Sans compte, ou pour une fiche plus ancienne, les deux sont actives. */
function optSorciers(p) { return p?.options?.sorciers !== false; }
function optEnvoi(p) { return p?.options?.envoi !== false; }
/* Boutons « + Ajouter un proche » et « ✕ » (au moins un proche reste toujours). */
function wireAdultes(prefix) {
  const list = $(`${prefix}-adultes`);
  /* v12 : sans l'option « Envoyer les résultats par e-mail », les cases e-mail des proches sont masquées. */
  const opt = $(`${prefix}-opt-envoi`);
  const syncMail = () => list.classList.toggle('no-envoi', !!opt && !opt.checked);
  opt?.addEventListener('change', syncMail); syncMail();
  const renumber = () => list.querySelectorAll('[data-adulte-row]').forEach((row, i) => {
    row.querySelector('legend').textContent = i === 0 ? 'Un parent ou un proche (facultatif)' : 'Un autre proche';
    row.querySelector('.adulte-remove').classList.toggle('hidden', list.children.length === 1);
  });
  $(`${prefix}-add-adulte`).addEventListener('click', () => {
    list.insertAdjacentHTML('beforeend', adulteRowHtml(null, 2));
    renumber();
    list.lastElementChild.querySelector('.f-lien').focus();
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.adulte-remove'); if (!b) return;
    if (list.children.length > 1) b.closest('[data-adulte-row]').remove();
    renumber();
  });
  renumber();
}
function readProfileFields(prefix) {
  const v = (id) => ($(`${prefix}-${id}`)?.value || '').trim();
  const adultes = [...$(`${prefix}-adultes`).querySelectorAll('[data-adulte-row]')].map((row) => ({
    lien: row.querySelector('.f-lien').value,
    prenom: row.querySelector('.f-prenom').value.trim(),
    nom: row.querySelector('.f-nom').value.trim(),
    email: row.querySelector('.f-email').value.trim(),
    photo: row.querySelector('.f-photo').value || '',
  })).filter((a) => a.prenom || a.lien || a.email);
  const photoEnfant = $(`${prefix}-enfant-box`)?.querySelector('.f-photo').value || '';
  return { enfant: { prenom: v('enfant-prenom'), nom: v('enfant-nom'), photo: photoEnfant }, adultes,
    options: { sorciers: !!$(`${prefix}-opt-sorciers`)?.checked, envoi: !!$(`${prefix}-opt-envoi`)?.checked } };
}
function checkProfile(p) {
  if (!p.enfant.prenom) return 'Indiquez le prénom du joueur.';
  /* v8 : les proches sont facultatifs, leur prénom aussi (« Ton papa sera fier de toi » marche sans prénom). */
  if (p.adultes.some((a) => a.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email))) return 'Une des adresses e-mail n\'est pas valide.';
  return '';
}

const localKey = (uid) => `mnemomaths-profil-${uid}`;
async function loadProfile(uid) {
  let p = null;
  try { const snap = await db.collection('users').doc(uid).collection('mnemomaths').doc('profil').get(); if (snap.exists) p = snap.data(); } catch (e) { console.warn('Lecture de la fiche', e); }
  if (!p) { try { p = JSON.parse(localStorage.getItem(localKey(uid)) || 'null'); } catch (e) {} }
  return p;
}
async function saveProfile(uid, p) {
  try { localStorage.setItem(localKey(uid), JSON.stringify(p)); } catch (e) {}
  await db.collection('users').doc(uid).collection('mnemomaths').doc('profil')
    .set({ ...p, misAJour: firebase.firestore.FieldValue.serverTimestamp() });
}

function updateAccountBar() {
  const slot = $('home-account-slot'), label = $('home-account-label'), mail = $('home-account-email'), sw = $('home-account-switch');
  if (!auth) {
    label.textContent = 'Comptes indisponibles pour l\'instant';
    slot.classList.add('is-disabled'); sw.classList.add('hidden'); mail.classList.add('hidden');
    return;
  }
  slot.classList.remove('is-disabled'); sw.classList.remove('hidden');
  if (currentUser) {
    label.textContent = playerProfile?.enfant?.prenom ? `Compte de ${playerProfile.enfant.prenom}` : 'Mon compte';
    const ph = playerProfile?.enfant?.photo;
    $('home-account-photo').innerHTML = ph ? `<img src="${ph}" alt="" />` : '';
    $('home-account-photo').classList.toggle('hidden', !ph);
    mail.textContent = currentUser.email; mail.classList.remove('hidden');
    sw.classList.add('is-connected'); sw.setAttribute('aria-checked', 'true'); sw.title = 'Se déconnecter';
  } else {
    label.textContent = 'Se connecter / Créer un compte';
    $('home-account-photo').classList.add('hidden');
    mail.classList.add('hidden');
    sw.classList.remove('is-connected'); sw.setAttribute('aria-checked', 'false'); sw.title = 'Se connecter';
  }
}

function setAccountMode(mode) {
  accountMode = mode;
  $('account-modal-title').textContent = mode === 'login' ? 'Se connecter' : 'Créer un compte';
  $('account-submit-button').textContent = mode === 'login' ? 'Se connecter' : 'Créer le compte';
  $('account-toggle-mode').textContent = mode === 'login' ? 'Pas encore de compte ? Créez-en un' : 'Déjà un compte ? Connectez-vous';
  $('account-forgot-row').classList.toggle('hidden', mode !== 'login');
  $('account-password').setAttribute('autocomplete', mode === 'login' ? 'current-password' : 'new-password');
  const reg = $('account-register-fields');
  if (mode === 'register') { reg.innerHTML = profileFieldsHtml('reg', null, true); reg.classList.remove('hidden'); reg.style.display = 'grid'; reg.style.gap = '12px'; wireAdultes('reg'); wirePhotos(reg); }
  else { reg.innerHTML = ''; reg.classList.add('hidden'); }
  $('account-error').classList.add('hidden'); $('account-notice').classList.add('hidden');
}
function openAccount() {
  if (!auth) return;
  if (currentUser) openProfile(false);
  else { setAccountMode('login'); $('account-modal').classList.remove('hidden'); }
}
/* « Mon compte » : la fiche de l'enfant, modifiable. first = true juste après une connexion sans fiche
   (par exemple un parent qui avait déjà un compte Mnemart avec la même adresse). */
function openProfile(first) {
  $('profile-modal-title').textContent = first ? 'La fiche du joueur' : 'Mon compte';
  $('profile-intro').textContent = first ? 'Votre compte est prêt. Complétez la fiche du joueur pour que les sorciers puissent l\'encourager par son prénom.' : '';
  $('profile-intro').classList.toggle('hidden', !first);
  $('profile-fields').innerHTML = profileFieldsHtml('pro', playerProfile, false);
  $('profile-fields').style.display = 'grid'; $('profile-fields').style.gap = '12px';
  wireAdultes('pro');
  wirePhotos($('profile-fields'));
  renderScoreHistory();
  $('profile-email-row').textContent = currentUser ? `Connecté avec l'adresse ${currentUser.email}` : '';
  $('profile-error').classList.add('hidden'); $('profile-notice').classList.add('hidden');
  $('profile-modal').classList.remove('hidden');
}

/* le nom de l'exercice, tel qu'il est enregistré avec le score */
function scoreType(jeu) { return jeu || 'Exercice'; }
/* Mes derniers scores, dans la fenêtre Mon compte */
async function renderScoreHistory() {
  const box = $('profile-scores');
  if (!box) return;
  box.innerHTML = '';
  const scores = await loadScores();
  if (!scores.length) { box.innerHTML = '<p class="send-hint">Pas encore de score enregistré.</p>'; $('profile-send').innerHTML = ''; return; }
  /* v12 : bilan de progression, puis (si l'option est cochée) deux envois bien distincts :
     l'envoi des scores (la liste des dernières parties) et l'envoi du bilan de progression (le résumé). */
  const avecMail = (playerProfile?.adultes || []).filter((a) => a.email);
  let h = `<div class="send-block"><p class="send-title">🏅 Bilan de progression</p><button type="button" class="primary-button bilan-button" id="open-bilan">Voir mon bilan de progression</button></div>`;
  if (optEnvoi(playerProfile)) {
    h += !avecMail.length ? '<p class="send-hint">Pour envoyer tes résultats, ajoute l\'adresse e-mail d\'un proche dans « La fiche du joueur ».</p>' : `
      <div class="send-block"><p class="send-title">✉️ Envoi par e-mail à :</p>
        <p class="send-hint send-howto">Le message s'ouvre déjà écrit, avec les adresses : il ne reste qu'à cliquer sur « Envoyer ».</p>
        <div class="send-list" id="psend-list">${avecMail.map((a) => `<label class="send-person"><input type="checkbox" value="${esc(a.email)}" checked />${a.photo ? `<img class="send-photo" src="${a.photo}" alt="" />` : ''}<span>${esc(LIENS[a.lien]?.label || a.email)}${a.prenom ? ' ' + esc(a.prenom) : ''}</span></label>`).join('')}</div>
        <div class="send-row"><span>Envoi des scores</span><button type="button" class="primary-button" id="pscore-gmail">✉️ Gmail</button><button type="button" class="secondary-button" id="pscore-mail">Autre messagerie</button></div>
        <div class="send-row"><span>Envoi du bilan de progression</span><button type="button" class="primary-button" id="pbilan-gmail">✉️ Gmail</button><button type="button" class="secondary-button" id="pbilan-mail">Autre messagerie</button></div>
      </div>`;
  }
  $('profile-send').innerHTML = h;
  $('open-bilan').addEventListener('click', openBilan);
  if (optEnvoi(playerProfile) && avecMail.length) {
    const E = playerProfile?.enfant?.prenom;
    wireSendButtons('psend-list', 'pscore', () => `${E ? E + ' : ' : ''}mes scores sur MNEMOMATHS`, async () => scoresMessage(await loadScores()));
    wireSendButtons('psend-list', 'pbilan', bilanSubject, async () => bilanMessage(await loadScores()));
  }
  box.innerHTML = '<p class="send-title">Derniers scores</p><ul class="score-list">' + scores.slice(0, 10).map((r) => {
    const d = new Date(r.date);
    const quand = isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + ', ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    return `<li><span>${esc(scoreType(r.jeu))}</span><span>${quand}</span><strong>${fmtPts(r.score)} / ${r.total}</strong><button type="button" class="score-del" data-id="${esc(r._id)}" title="Effacer ce score" aria-label="Effacer ce score">✕</button></li>`;
  }).join('') + '</ul>';
  /* v8 : chaque score peut être effacé (après confirmation). */
  box.querySelectorAll('.score-del').forEach((b) => b.addEventListener('click', async () => {
    if (!confirm('Effacer ce score ?')) return;
    try { await db.collection('users').doc(currentUser.uid).collection('mnemomaths').doc(b.dataset.id).delete(); }
    catch (e) { alert('Le score n\'a pas pu être effacé. Réessayez.'); return; }
    renderScoreHistory();
  }));
}

function bilanEmblem() {
  const leaves = [];
  for (let i = 0; i < 10; i++) {
    const th = 105 + i * (150 / 9), rad = th * Math.PI / 180;
    const x = 60 + 45 * Math.cos(rad), y = 60 + 45 * Math.sin(rad), rot = th + (i % 2 ? 28 : -28);
    leaves.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="7.5" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="url(#rpg)"/>`);
    leaves.push(`<ellipse cx="${(120 - x).toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="7.5" transform="rotate(${(-rot).toFixed(0)} ${(120 - x).toFixed(1)} ${y.toFixed(1)})" fill="url(#rpg)"/>`);
  }
  return `<svg class="rp-emblem" viewBox="0 0 120 120" aria-hidden="true">
    <defs><linearGradient id="rpg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6c978"/><stop offset=".5" stop-color="#b08d4c"/><stop offset="1" stop-color="#7a5c35"/></linearGradient></defs>
    ${leaves.join('')}
    <circle cx="60" cy="60" r="31" fill="#fffaf0" stroke="url(#rpg)" stroke-width="3"/>
    <circle cx="60" cy="60" r="26" fill="none" stroke="#c9a85c" stroke-width=".8"/>
    <text x="60" y="70" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#7a5c35">M</text>
  </svg>`;
}
function bilanCorners() {
  const c = `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M2 58 V2 H58" fill="none" stroke="#b08d4c" stroke-width="2.2"/><path d="M9 58 V9 H58" fill="none" stroke="#d9c08a" stroke-width="1"/><path d="M2 2 C20 6 28 14 30 30 C14 28 6 20 2 2 Z" fill="#b08d4c" opacity=".85"/><circle cx="36" cy="36" r="2.4" fill="#b08d4c"/></svg>`;
  return ['tl', 'tr', 'bl', 'br'].map((p) => `<span class="rp-corner rp-${p}">${c}</span>`).join('');
}
function bilanSeal() {
  return `<svg class="rp-seal" viewBox="0 0 80 80" aria-hidden="true">
    <defs><radialGradient id="rps" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#f0d98f"/><stop offset=".6" stop-color="#b08d4c"/><stop offset="1" stop-color="#7a5c35"/></radialGradient></defs>
    <path d="M26 56 L18 78 L30 72 L36 78 L40 58 Z" fill="#8a5449"/><path d="M54 56 L62 78 L50 72 L44 78 L40 58 Z" fill="#a8665a"/>
    <path d="M40 4 l5 5 7-2 3 7 7 2-1 7 6 4-4 6 3 7-7 3-1 7-7-1-5 6-5-5-7 1-1-7-7-3 3-7-4-6 6-4-1-7 7-2 3-7 7 2z" fill="url(#rps)" transform="translate(0,2)"/>
    <circle cx="40" cy="38" r="19" fill="none" stroke="#fff3cf" stroke-width="1.2" opacity=".8"/>
    <text x="40" y="46" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#fff3cf">M</text>
  </svg>`;
}
/* Analyse des scores : réussite par niveau (et progrès), par nature, confusions les plus fréquentes. */

/* ------------------------------------------------------------
   BILAN DE PROGRESSION (le « diplôme », comme dans MNEMOGRAM) : réussite par exercice (et progrès),
   notions bien connues et notions à revoir.
   ------------------------------------------------------------ */
const pctOf = (r) => (r.total ? (r.score / r.total) * 100 : 0);
const avg = (l) => (l.length ? l.reduce((t, r) => t + pctOf(r), 0) / l.length : 0);
const fmtDate = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
function analyseScores(scores) {
  const list = scores.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const dates = list.map((r) => new Date(r.date)).filter((d) => !isNaN(d));
  const parJeu = {};
  list.forEach((r) => { (parJeu[r.jeu] || (parJeu[r.jeu] = [])).push(r); });
  const exercices = Object.entries(parJeu).map(([jeu, l]) => {
    const res = { jeu, count: l.length, avg: Math.round(avg(l)) };
    if (l.length >= 4) { const k = Math.min(5, Math.floor(l.length / 2)); res.early = Math.round(avg(l.slice(0, k))); res.recent = Math.round(avg(l.slice(-k))); res.diff = res.recent - res.early; }
    return res;
  });
  const nat = {};
  list.forEach((r) => Object.entries(r.parNotion || {}).forEach(([k, v]) => { const t = nat[k] || (nat[k] = { c: 0, p: 0 }); t.c += v.c || 0; t.p += v.p || 0; }));
  const parNotion = Object.entries(nat).filter(([, v]) => v.p >= 2).map(([nom, v]) => ({ nom, pct: Math.round((v.c / v.p) * 100), p: v.p })).sort((a, b) => b.pct - a.pct);
  return {
    list, exercices, parNotion, first: dates[0], last: dates[dates.length - 1],
    jours: new Set(dates.map((d) => d.toDateString())).size,
    questions: list.reduce((t, r) => t + (r.total || 0), 0),
    bonnes: list.reduce((t, r) => t + (r.score || 0), 0),
  };
}
function buildBilan(scores) {
  const A = analyseScores(scores);
  const E = playerProfile?.enfant || {};
  const nom = [E.prenom, E.nom].filter(Boolean).join(' ');
  const taux = A.questions ? Math.round((A.bonnes / A.questions) * 100) : 0;
  const bar = (pct) => `<span class="rp-bar"><span style="width:${Math.max(2, Math.min(100, pct))}%"></span></span>`;
  const line = (label, pct) => `<div class="rp-line"><span class="rp-line-label">${esc(label)}</span>${bar(pct)}<span class="rp-line-pct">${pct} %</span></div>`;
  const cards = A.exercices.map((r) => `
    <div class="rp-card">
      <div class="rp-card-title">${esc(r.jeu)}</div>
      <div class="rp-card-big">${r.avg} %</div>
      <div class="rp-card-sub">moyenne sur ${r.count} partie${r.count > 1 ? 's' : ''}</div>
      ${r.diff !== undefined ? `<div class="rp-card-trend ${r.diff > 0 ? 'up' : r.diff < 0 ? 'down' : ''}">${r.diff > 0 ? '▲ +' + r.diff : r.diff < 0 ? '▼ ' + r.diff : '= stable'} pts<br><span>${r.early} % au début → ${r.recent} % récemment</span></div>` : ''}
    </div>`).join('');
  const reussies = A.parNotion.filter((x) => x.pct >= 75), aRevoir = A.parNotion.filter((x) => x.pct < 75).sort((a, b) => a.pct - b.pct);
  const defis = aRevoir.slice(0, 3).map((x) => `Revoir « ${x.nom} » (${x.pct} %) : relis la fiche 📖, puis rejoue.`);
  if (!defis.length) defis.push('Essayer un bilan, ou passer à l\'onglet du niveau suivant !');
  const intro = taux >= 80 ? `Bravo ! Tu as trouvé ${taux} % des réponses du premier coup : tu connais très bien tes leçons de mathématiques.`
    : taux >= 60 ? `Tu as trouvé ${taux} % des réponses du premier coup : c'est un beau travail. Continue, les calculs deviennent de plus en plus faciles.`
    : `Tu as trouvé ${taux} % des réponses du premier coup. Chaque partie t'aide à mieux retenir : l'important est de continuer.`;
  const notionsHtml = A.parNotion.length ? `<div class="rp-cols">
      <div class="rp-col"><h3>Ce que tu connais bien</h3>${reussies.length ? reussies.slice(0, 8).map((x) => line(x.nom, x.pct)).join('') : '<p class="rp-empty">Bientôt !</p>'}</div>
      <div class="rp-col"><h3>Ce qu'il faut revoir</h3>${aRevoir.length ? aRevoir.slice(0, 8).map((x) => line(x.nom, x.pct)).join('') : '<p class="rp-empty">Rien : bravo !</p>'}</div>
    </div>` : '';
  return `${bilanCorners()}
    <div class="rp-frame"></div>
    <div class="rp-inner">
      <div class="rp-header">
        ${bilanEmblem()}
        <div class="rp-eyebrow">MNEMOMATHS</div>
        <h2>Bilan de progression</h2>
        <div class="rp-decor"><span></span><i>❖</i><span></span></div>
        <div class="rp-award">${nom ? 'est décerné avec félicitations à' : 'est décerné avec félicitations'}</div>
        ${nom ? `<div class="rp-name">${esc(nom)}</div>` : ''}
        ${A.first ? `<div class="rp-period">${fmtDate(A.first) === fmtDate(A.last) ? 'le ' + esc(fmtDate(A.first)) : `du ${esc(fmtDate(A.first))} au ${esc(fmtDate(A.last))}`}</div>` : ''}
      </div>
      <p class="rp-intro">${esc(intro)}</p>
      <div class="rp-figures">
        <div><strong>${A.list.length}</strong><span>partie${A.list.length > 1 ? 's' : ''}</span></div>
        <div><strong>${A.jours}</strong><span>jour${A.jours > 1 ? 's' : ''} de pratique</span></div>
        <div><strong>${A.questions}</strong><span>questions</span></div>
        <div><strong>${taux} %</strong><span>trouvées du premier coup</span></div>
      </div>
      ${bilanDomainesHtml(A.list)}
      ${notionsHtml}
      ${bilanConseilsHtml(A)}
      <p class="rp-closing">${E.prenom ? esc(E.prenom) + ', continue' : 'Continue'} à compter, à mesurer et à observer : chaque partie rend ta mémoire plus forte.</p>
      <div class="rp-bottom">
        <span class="rp-foot">Établi le ${esc(fmtDate(new Date()))}<br>d'après les scores de ton compte</span>
        ${bilanSeal()}
        <span class="rp-foot rp-sign">Les mathématiques à travers la mémoire<br><strong>MNEMOMATHS</strong></span>
      </div>
    </div>`;
}
function bilanMessage(scores) {
  const A = analyseScores(scores);
  const E = playerProfile?.enfant?.prenom || '';
  const taux = A.questions ? Math.round((A.bonnes / A.questions) * 100) : 0;
  const l = [`Mon bilan sur MNEMOMATHS : ${A.list.length} partie${A.list.length > 1 ? 's' : ''}, ${taux} % des réponses trouvées du premier coup.`, ''];
  { const T = bilanParDomaine(A.list); PARTIES.forEach((p) => { l.push(`${PARTIES_NOM[p]} :`); BILAN_TYPES.forEach(([t, nom]) => { const c = T[p][t]; l.push(`- ${nom} : ${c.n ? Math.round((c.s / c.n) * 100) + ' %' : 'pas encore fait'}`); }); }); }
  const aRevoir = A.parNotion.filter((x) => x.pct < 75).sort((a, b) => a.pct - b.pct).slice(0, 4);
  if (aRevoir.length) { l.push('', 'À revoir :'); aRevoir.forEach((x) => l.push(`- ${x.nom} : ${x.pct} %`)); }
  l.push('', 'Mes dernières parties :');
  A.list.slice(-10).reverse().forEach((r) => { const d = new Date(r.date); l.push(`- ${isNaN(d) ? '' : d.toLocaleDateString('fr-FR') + ' : '}${scoreType(r.jeu)}, ${fmtPts(r.score)} / ${r.total}`); });
  l.push('', E, SITE_URL);
  return l.join('\n');
}
function sendBoxHtml(idPrefix, intro) {
  const avecMail = (playerProfile?.adultes || []).filter((a) => a.email);
  if (!avecMail.length) return '<p class="send-hint">Pour envoyer tes scores, ajoute l\'adresse e-mail d\'un proche dans ta fiche (ci-dessus).</p>';
  return `<p class="send-title">${intro}</p>
    <p class="send-hint send-howto">Le message s'ouvre déjà écrit, avec les adresses : il ne reste qu'à cliquer sur « Envoyer ».</p>
    <div class="send-list" id="${idPrefix}-list">${avecMail.map((a) => `<label class="send-person"><input type="checkbox" value="${esc(a.email)}" checked />${a.photo ? `<img class="send-photo" src="${a.photo}" alt="" />` : ''}<span>${esc(LIENS[a.lien]?.label || '')} ${esc(a.prenom || '')}</span></label>`).join('')}</div>
    <div class="send-buttons">
      <button type="button" class="primary-button" id="${idPrefix}-gmail">✉️ Envoyer avec Gmail</button>
      <button type="button" class="secondary-button" id="${idPrefix}-mail">Autre messagerie</button>
    </div>`;
}
function scoresMessage(scores) {
  const E = playerProfile?.enfant?.prenom || '';
  const list = scores.slice(0, 10);
  const l = ['Mes derniers scores sur MNEMOMATHS :', ''];
  list.forEach((r) => { const d = new Date(r.date); l.push(`- ${isNaN(d) ? '' : d.toLocaleDateString('fr-FR') + ' : '}${scoreType(r.jeu)}, ${r.score} bonne${r.score > 1 ? 's' : ''} réponse${r.score > 1 ? 's' : ''} sur ${r.total}`); });
  const last = list[0];
  if (last && (last.erreurs || []).length) { l.push('', 'Mes erreurs à la dernière partie :'); last.erreurs.forEach((e) => l.push(ligneErreur(e))); }
  l.push('', E, SITE_URL);
  return l.join('\n');
}
function ouvreMail(to, sujet, corps, gmail) {
  if (!to.length) return;
  if (gmail) window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to.join(','))}&su=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`, '_blank', 'noopener');
  else location.href = `mailto:${to.join(',')}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
}
function wireSendButtons(listId, idPrefix, getSubject, getBody) {
  const to = () => [...document.querySelectorAll(`#${listId} input:checked`)].map((c) => c.value);
  $(`${idPrefix}-gmail`)?.addEventListener('click', async () => ouvreMail(to(), getSubject(), await getBody(), true));
  $(`${idPrefix}-mail`)?.addEventListener('click', async () => ouvreMail(to(), getSubject(), await getBody(), false));
}
const wireSendBox = (idPrefix, getSubject, getBody) => wireSendButtons(`${idPrefix}-list`, idPrefix, getSubject, getBody);
const bilanSubject = () => `${playerProfile?.enfant?.prenom ? playerProfile.enfant.prenom + ' : ' : ''}mon bilan sur MNEMOMATHS`;
async function openBilan() {
  const overlay = $('report-overlay'), sheet = $('report-sheet');
  sheet.innerHTML = '<p class="rp-loading">Préparation de ton bilan…</p>';
  $('report-send').innerHTML = '';
  overlay.classList.remove('hidden');
  const scores = await loadScores();
  if (!scores.length) { sheet.innerHTML = '<p class="rp-loading">Pas encore de score enregistré : termine une partie, et ton bilan apparaîtra ici.</p>'; return; }
  sheet.innerHTML = buildBilan(scores);
  if (optEnvoi(playerProfile)) {
    $('report-send').innerHTML = sendBoxHtml('rsend', 'Envoi du bilan de progression à :');
    wireSendBox('rsend', bilanSubject, async () => bilanMessage(scores));
  }
}

/* ------------------------------------------------------------
   v13 : « MES DONNÉES » — chacun efface lui-même ses scores, ses données MNEMOMATHS, ou son compte entier,
   sans avoir à écrire au contact.
   Le compte est commun avec MNEMOGRAM et MNEMART (même service Firebase) : le supprimer efface aussi leurs données
   (scores et atelier) et l'accès aux deux sites. Par sécurité, Firebase demande alors le mot de passe.
   ------------------------------------------------------------ */
async function deleteCollection(name, filtre) {
  const snap = await db.collection('users').doc(currentUser.uid).collection(name).get();
  const docs = filtre ? snap.docs.filter((d) => filtre(d.data(), d.id)) : snap.docs;
  for (const d of docs) await d.ref.delete();
  return docs.length;
}
function setDataMsg(kind, t) { const el = $('data-msg'); el.className = kind === 'ok' ? 'account-notice' : 'account-error'; el.textContent = t; el.classList.remove('hidden'); }
function wireMesDonnees() {
  $('data-del-scores').addEventListener('click', async () => {
    if (!currentUser || !confirm('Effacer tous les scores MNEMOMATHS de ce compte ? Le bilan de progression repartira de zéro.')) return;
    try { const n = await deleteCollection('mnemomaths', (d) => d.type === 'score'); setDataMsg('ok', `${n} score${n > 1 ? 's' : ''} effacé${n > 1 ? 's' : ''}.`); renderScoreHistory(); }
    catch (e) { setDataMsg('err', 'Les scores n\'ont pas pu être effacés. Réessayez.'); }
  });
  $('data-del-mnemomaths').addEventListener('click', async () => {
    if (!currentUser || !confirm('Effacer toutes vos données MNEMOMATHS : la fiche du joueur, les photos, les proches et tous les scores ?\n\nLe compte lui-même est gardé (vous pourrez toujours vous connecter, ici, sur MNEMOGRAM et sur MNEMART).')) return;
    try {
      await deleteCollection('mnemomaths');
      try { localStorage.removeItem(localKey(currentUser.uid)); } catch (e) {}
      playerProfile = null; updateAccountBar();
      $('profile-modal').classList.add('hidden');
      openProfile(true);
    } catch (e) { setDataMsg('err', 'Les données n\'ont pas pu être effacées. Réessayez.'); }
  });
  $('data-del-account').addEventListener('click', () => { $('data-del-account-box').classList.toggle('hidden'); $('data-password').focus(); });
  $('data-del-account-confirm').addEventListener('click', async () => {
    const pw = $('data-password').value;
    if (!pw) { setDataMsg('err', 'Écrivez votre mot de passe pour confirmer.'); return; }
    if (!confirm('Dernière vérification : supprimer définitivement ce compte, pour MNEMOMATHS, MNEMOGRAM ET MNEMART ? Cette action ne peut pas être annulée.')) return;
    try {
      const cred = firebase.auth.EmailAuthProvider.credential(currentUser.email, pw);
      await currentUser.reauthenticateWithCredential(cred);
      for (const c of ['mnemomaths', 'mnemogram', 'scores', 'atelier']) { try { await deleteCollection(c); } catch (e) { console.warn('Effacement', c, e); } }
      try { localStorage.removeItem(localKey(currentUser.uid)); } catch (e) {}
      await currentUser.delete();
      $('profile-modal').classList.add('hidden');
      alert('Votre compte a été supprimé. Merci d\'avoir joué avec MNEMOMATHS !');
    } catch (e) {
      setDataMsg('err', e?.code === 'auth/wrong-password' || e?.code === 'auth/invalid-credential' ? 'Mot de passe incorrect : le compte n\'a pas été supprimé.' : 'Le compte n\'a pas pu être supprimé. Réessayez.');
    }
  });
}

function authErrorMessage(error) {
  const map = {
    'auth/email-already-in-use': 'Un compte existe déjà avec cette adresse e-mail (peut-être un compte Mnemart : c\'est le même). Connectez-vous avec, puis complétez la fiche du joueur.',
    'auth/invalid-email': 'Adresse e-mail invalide.',
    'auth/weak-password': 'Le mot de passe doit contenir au moins 6 caractères.',
    'auth/user-not-found': 'Aucun compte ne correspond à cette adresse e-mail.',
    'auth/wrong-password': 'Mot de passe incorrect.',
    'auth/invalid-credential': 'E-mail ou mot de passe incorrect.',
    'auth/operation-not-supported-in-this-environment': 'Les comptes ne fonctionnent que sur le site en ligne (pas en ouvrant le fichier directement sur l\'ordinateur).',
    'auth/network-request-failed': 'Pas de connexion à Internet. Réessayez.',
  };
  return map[error?.code] || 'Une erreur est survenue. Réessayez.';
}

function wireAccount() {
  $('home-account-slot').addEventListener('click', openAccount);
  $('home-account-slot').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAccount(); } });
  $('global-account-button').addEventListener('click', openAccount);
  $('home-account-switch').addEventListener('click', (e) => {
    e.stopPropagation();
    if (!auth) return;
    if (currentUser) auth.signOut(); else openAccount();
  });
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => $(b.dataset.close).classList.add('hidden')));
  $('account-toggle-mode').addEventListener('click', () => setAccountMode(accountMode === 'login' ? 'register' : 'login'));
  $('account-forgot-button').addEventListener('click', async () => {
    const email = $('account-email').value.trim();
    const err = $('account-error'), ok = $('account-notice');
    err.classList.add('hidden'); ok.classList.add('hidden');
    if (!email) { err.textContent = 'Écrivez d\'abord votre adresse e-mail ci-dessus, puis recliquez sur « Mot de passe oublié ? ».'; err.classList.remove('hidden'); return; }
    try { await auth.sendPasswordResetEmail(email); ok.textContent = `Un e-mail de réinitialisation a été envoyé à ${email} (pensez à regarder dans les spams).`; ok.classList.remove('hidden'); }
    catch (e) { err.textContent = authErrorMessage(e); err.classList.remove('hidden'); }
  });
  $('account-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = $('account-error');
    err.classList.add('hidden');
    const email = $('account-email').value.trim(), password = $('account-password').value;
    try {
      if (accountMode === 'login') {
        await auth.signInWithEmailAndPassword(email, password);
      } else {
        const p = readProfileFields('reg');
        const pb = checkProfile(p); if (pb) { err.textContent = pb; err.classList.remove('hidden'); return; }
        pendingProfile = p;   /* enregistrée dès que la connexion est établie (voir onAuthStateChanged) */
        await auth.createUserWithEmailAndPassword(email, password);
      }
      $('account-modal').classList.add('hidden');
      $('account-form').reset();
    } catch (ex) { pendingProfile = null; err.textContent = authErrorMessage(ex); err.classList.remove('hidden'); }
  });
  $('profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = $('profile-error'), ok = $('profile-notice');
    err.classList.add('hidden'); ok.classList.add('hidden');
    const p = readProfileFields('pro');
    const pb = checkProfile(p); if (pb) { err.textContent = pb; err.classList.remove('hidden'); return; }
    playerProfile = p; updateAccountBar();
    try { await saveProfile(currentUser.uid, p); ok.textContent = 'Fiche enregistrée.'; ok.classList.remove('hidden'); setTimeout(mcAccueil, 900); }
    catch (ex) { console.warn(ex); ok.textContent = 'Fiche gardée sur cet appareil (l\'enregistrement en ligne a échoué, il sera retenté à la prochaine modification).'; ok.classList.remove('hidden'); }
  });
  $('profile-logout-button').addEventListener('click', () => { $('profile-modal').classList.add('hidden'); auth.signOut(); });
  wireMesDonnees();
  auth.onAuthStateChanged(async (user) => {
    currentUser = user;
    playerProfile = null;
    if (user) {
      if (pendingProfile) {
        playerProfile = pendingProfile; pendingProfile = null;
        try { await saveProfile(user.uid, playerProfile); } catch (ex) { console.warn('Enregistrement de la fiche', ex); }
      } else {
        playerProfile = await loadProfile(user.uid);
        if (!playerProfile) openProfile(true);
      }
    }
    updateAccountBar();
  });
}
let pendingProfile = null;

/* ------------------------------------------------------------
   DÉMARRAGE
   ------------------------------------------------------------ */
$('global-version-badge').textContent = window.MNEMO_VERSION || APP_VERSION;   /* 22 déc. 2026 : le numéro commun de Mneméducation (../version.js) */
initMosaic();
dessinePortail();
$('nat-start-button').addEventListener('click', startGame);
$('nat-next-button').addEventListener('click', nextQuestion);
/* Entrée : passer à la question suivante quand la correction est affichée */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && game.repondu && !$('nat-correction').classList.contains('hidden') && !$('natures-panel').classList.contains('hidden') && document.activeElement?.id !== 'mm-input') { e.preventDefault(); nextQuestion(); }
});
/* le bouton de la voix lit la question (avec ses nombres et ses signes dits en mots) */
/* 26 déc. 2026 (Stéphane : « quand on est sur une correction, le bouton d'en bas doit indiquer « réécouter la question-réponse »,
   qu'on ait les deux ») : la correction affichée, le bouton relit la question, puis la phrase-réponse et son explication
   (la version approfondie si elle est ouverte). Avant la réponse, il lit seulement la question, comme avant. */
const LAB_QR = '🔊 Réécouter la question-réponse';
const enCorrection = () => !$('nat-correction').classList.contains('hidden');
function majBoutonEcoute() {
  const b = $('nat-listen-button'); if (!b) return;
  if (enCorrection()) {
    if (b.textContent === LAB_QR || /texte/i.test(b.textContent)) return;
    b.dataset.lab0 = b.textContent; b.dataset.tit0 = b.title || '';
    b.textContent = LAB_QR; b.title = 'Réécouter la question et la réponse';
  } else if (b.dataset.lab0 !== undefined) {
    if (b.textContent === LAB_QR) { b.textContent = b.dataset.lab0; b.title = b.dataset.tit0; }
    delete b.dataset.lab0; delete b.dataset.tit0;
  }
}
try { new MutationObserver(majBoutonEcoute).observe($('nat-correction'), { attributes: true, attributeFilter: ['class'] }); } catch (x) {}
$('nat-listen-button').addEventListener('click', () => {
  const q = game.questions[game.index]; if (!q) return;
  const prev = volumeLevel; if (!volumeLevel) volumeLevel = 3;
  speak(voixMaths(q.voix || q.enonce), 'femme', 'phrase');
  if (enCorrection() && $('nat-listen-button').textContent === LAB_QR) speak(explicationDite(), 'femme', 'phrase', true);
  volumeLevel = prev;
});
$('results-replay').addEventListener('click', startGame);
$('results-home').addEventListener('click', () => { showPanel('welcome'); montrePartie(currentGame?.partie || ''); });
/* la flèche ← du bandeau revient à la page précédente : elle ferme d'abord une fenêtre ouverte ;
   sinon partie en cours → écran « Démarrer le jeu », écran « Démarrer » → page de la partie, partie → accueil. */
function goBack() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (!$('report-overlay').classList.contains('hidden')) { $('report-overlay').classList.add('hidden'); return; }
  if (!$('ambiance-picker').classList.contains('hidden')) { $('ambiance-picker').classList.add('hidden'); return; }
  const ouvertes = [...document.querySelectorAll('.modal-backdrop:not(.hidden)')];
  if (ouvertes.length) { ouvertes[ouvertes.length - 1].classList.add('hidden'); return; }
  if (!$('natures-panel').classList.contains('hidden') && $('nat-ready-screen').classList.contains('hidden')) { openGame(currentGame); return; }
  if (!$('welcome-panel').classList.contains('hidden') && partieAccueil) { montrePartie(''); return; }
  showPanel('welcome');
  if (currentGame && !partieAccueil) montrePartie(currentGame.partie || '');
}
$('global-back-button').addEventListener('click', goBack);
function majHauteurBandeau() { const t = document.querySelector('.topbar-banner'); if (t) document.documentElement.style.setProperty('--topbar-h', `${t.offsetHeight}px`); }
window.addEventListener('resize', majHauteurBandeau); majHauteurBandeau();
$('global-home-button').addEventListener('click', () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); showPanel('welcome'); montrePartie(''); });
$('global-fullscreen-button').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.(); });
$('global-fiche-button').addEventListener('click', openFiche);
$('report-close').addEventListener('click', () => $('report-overlay').classList.add('hidden'));
$('open-mentions-legales').addEventListener('click', () => $('mentions-modal').classList.remove('hidden'));
$('open-contact').addEventListener('click', () => $('contact-modal').classList.remove('hidden'));
$('global-info-button').addEventListener('click', () => $('info-modal').classList.remove('hidden'));
$('global-contact-button').addEventListener('click', () => $('contact-modal').classList.remove('hidden'));
$('global-quit-button').addEventListener('click', () => {
  if (!confirm(currentUser ? 'Quitter la session ? La partie en cours s\'arrête et le compte se déconnecte.' : 'Quitter la session ? La partie en cours s\'arrête.')) return;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  game.fini = true;
  if (auth && currentUser) auth.signOut();
  showPanel('welcome'); montrePartie('');
});
/* les ambiances de Mnemart (les couleurs du site), gardées sur l'appareil */
function applyAmbiance(v) { if (v) document.body.setAttribute('data-ambiance', v); else document.body.removeAttribute('data-ambiance'); }
let ambiance = ''; try { ambiance = localStorage.getItem('mnemomaths-ambiance') || ''; } catch (e) {}
applyAmbiance(ambiance);
$('global-ambiance-button').addEventListener('click', (e) => {
  e.stopPropagation();
  const p = $('ambiance-picker');
  if (p.classList.contains('hidden')) { const r = document.querySelector(`input[name="ambiance"][value="${ambiance}"]`); if (r) r.checked = true; }
  p.classList.toggle('hidden');
});
document.querySelectorAll('input[name="ambiance"]').forEach((r) => r.addEventListener('change', () => {
  if (!r.checked) return;
  ambiance = r.value; applyAmbiance(ambiance);
  try { localStorage.setItem('mnemomaths-ambiance', ambiance); } catch (e) {}
}));
/* v12 : DROITIER OU GAUCHER (comme dans MNEMART) — la marge (consigne, réponses, sorciers) passe à droite ou à gauche
   du tableau. Pourquoi : un gaucher qui touche l'écran ou tient la souris de la main gauche ne doit pas cacher le
   tableau avec son bras. Le choix est gardé sur l'appareil, sous le même nom pour MNEMOGRAM, MNEMOMATHS,
   MNEMOSCIENCES et MNEMORTHO (même site) : il suffit de le régler une fois. */
function applyLateralite(gaucher) { document.body.classList.toggle('lefty', !!gaucher); }
let gaucher = false; try { gaucher = localStorage.getItem('handedness') === 'lefty'; } catch (e) {}
applyLateralite(gaucher);
document.querySelectorAll('input[name="lateralite"]').forEach((r) => {
  r.checked = (r.value === 'gauche') === gaucher;
  r.addEventListener('change', () => {
    if (!r.checked) return;
    gaucher = r.value === 'gauche'; applyLateralite(gaucher);
    try { localStorage.setItem('handedness', gaucher ? 'lefty' : 'righty'); } catch (e) {}
  });
});
document.addEventListener('click', (e) => { const p = $('ambiance-picker'); if (!p.classList.contains('hidden') && !p.contains(e.target) && e.target.id !== 'global-ambiance-button') p.classList.add('hidden'); });
['mentions-modal', 'contact-modal', 'info-modal'].forEach((id) => {
  $(id).addEventListener('click', (e) => { if (e.target.id === id || e.target.closest('[data-close]')) $(id).classList.add('hidden'); });
});
$('report-print').addEventListener('click', () => window.print());
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('report-overlay').classList.add('hidden'); });
$('fiche-close').addEventListener('click', () => $('fiche-modal').classList.add('hidden'));
$('fiche-modal').addEventListener('click', (e) => { if (e.target.id === 'fiche-modal') $('fiche-modal').classList.add('hidden'); });
if (auth) wireAccount();
updateAccountBar();
showPanel('welcome');

/* v8 : HORS CONNEXION. Le « service worker » (sw.js) range une copie de l'application sur l'appareil
   à la première visite, puis la sert quand internet manque. */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Hors connexion', e)));
}

/* ---------- MENU ☰ SUR SMARTPHONE (comme dans Mnemart) ----------
   Sur un petit écran, le bandeau du haut ne garde que la flèche de retour, la maison, le volume
   et le menu ☰ ; les autres icônes (plein écran, fiches, ambiance, aide, contact, compte, sortie)
   passent dans ce menu. Le menu est construit à partir des boutons du bandeau eux-mêmes : chaque
   entrée « appuie » sur le bouton d'origine, il n'y a donc qu'une seule logique pour chaque action.
   Sur ordinateur, rien ne change (le CSS cache le ☰ et laisse les icônes à leur place). */
(function menuSmartphone() {
  const centre = document.querySelector('#global-topbar .topbar-zone-center');
  if (!centre) return;
  const garder = ['global-back-button', 'global-home-button', 'global-classe-button'];   /* 3 déc. 2026 : 🏫 reste visible sur téléphone */
  const ranges = [...centre.querySelectorAll('button.global-topbar-button')].filter((b) => !garder.includes(b.id));
  ranges.forEach((b) => b.classList.add('dans-le-menu'));
  const ouvrir = document.createElement('button');
  ouvrir.type = 'button'; ouvrir.id = 'hamburger-button'; ouvrir.className = 'global-topbar-button hamburger-button';
  ouvrir.textContent = '☰'; ouvrir.setAttribute('aria-label', 'Menu'); ouvrir.title = 'Menu';
  const volume = document.getElementById('global-volume-bars');
  if (volume) volume.after(ouvrir); else centre.appendChild(ouvrir);
  const menu = document.createElement('div');
  menu.id = 'hamburger-menu'; menu.className = 'hamburger-menu hidden'; menu.setAttribute('role', 'menu');
  document.getElementById('global-topbar').appendChild(menu);
  const fermer = () => menu.classList.add('hidden');
  /* les entrées sont refaites à chaque ouverture : un bouton caché à ce moment-là (par exemple
     « Quitter la session » quand personne n'est connecté) n'apparaît pas dans le menu */
  ouvrir.addEventListener('click', (ev) => {
    ev.stopPropagation();
    if (!menu.classList.contains('hidden')) { fermer(); return; }
    menu.innerHTML = '';
    ranges.filter((b) => !b.classList.contains('hidden') && b.style.display !== 'none').forEach((b) => {
      const it = document.createElement('button');
      it.type = 'button'; it.className = 'hamburger-item'; it.setAttribute('role', 'menuitem');
      it.innerHTML = `<span class="hamburger-icone">${b.textContent.trim()}</span>${b.getAttribute('aria-label') || b.title}`;
      /* stopPropagation : sinon ce clic remonterait jusqu'à la page et serait pris pour un « clic
         à l'extérieur », qui refermerait aussitôt le panneau qu'on vient d'ouvrir (ambiance…) */
      it.addEventListener('click', (e) => { e.stopPropagation(); fermer(); b.click(); });
      menu.appendChild(it);
    });
    menu.classList.remove('hidden');
  });
  document.addEventListener('click', (ev) => { if (!menu.contains(ev.target)) fermer(); });
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') fermer(); });
})();
/* ------------------------------------------------------------
   MON COMPTE, SUR LE MODÈLE DE MNEMART (v13 de MNEMOMATHS)
   Pourquoi : Stéphane veut, dans toutes les applications MNEMO, le même chemin que dans Mnemart :
   une page d'accueil du compte (photo, adresse, quatre boutons), puis une page par sujet, avec
   « Effacer la sélection » et « Retour à la page d'accueil de mon compte ».
   Ce qui n'a pas de sens ici a été retiré (chronomètre, drapeaux, micro, configurations enregistrées) ;
   à la place des configurations, la fiche du joueur (prénoms des proches pour les sorciers, e-mails).
   Les réglages communs à toutes les applications MNEMO (même site) sont rangés sous le même nom :
   « handedness » (droitier / gaucher, comme Mnemart) et « mnemo-voix » (la voix choisie).
   ------------------------------------------------------------ */
const MC_APP = 'mnemomaths';
const MC_SECTIONS = ['mc-tech', 'mc-esthetique', 'mc-fiche', 'mc-scores'];
const MC_SEQUENCE = ['mc-tech', 'mc-esthetique'];   /* comme dans Mnemart : les flèches passent de l'un à l'autre */
const MC_TITRES = { 'mc-tech': 'Mes paramètres techniques', 'mc-esthetique': "Personnalisation de l'interface", 'mc-fiche': 'La fiche du joueur', 'mc-scores': 'Mes scores' };

/* La voix choisie dans « Mes paramètres techniques » passe avant le choix automatique. */
const mcVoixAuto = pickFrenchVoice;
pickFrenchVoice = function (prefer) {
  let nom = ''; try { nom = localStorage.getItem('mnemo-voix') || ''; } catch (e) {}
  if (nom && 'speechSynthesis' in window) { const v = speechSynthesis.getVoices().find((x) => x.name === nom); if (v) return v; }
  return mcVoixAuto(prefer);
};

function mcAccueil() {
  $('mc-menu').classList.remove('hidden');
  $('mc-nav').classList.add('hidden');
  MC_SECTIONS.forEach((id) => $(id).classList.add('hidden'));
  $('profile-modal').querySelector('.modal-card').scrollTop = 0;
}
function mcSection(id) {
  $('mc-menu').classList.add('hidden');
  MC_SECTIONS.forEach((s) => $(s).classList.toggle('hidden', s !== id));
  const i = MC_SEQUENCE.indexOf(id);
  /* le titre de la page est toujours affiché ; les flèches seulement entre les deux pages de réglages */
  $('mc-nav').classList.remove('hidden');
  $('mc-nav-label').textContent = MC_TITRES[id];
  $('mc-prev').style.visibility = i > 0 ? 'visible' : 'hidden';
  $('mc-next').style.visibility = i > -1 && i < MC_SEQUENCE.length - 1 ? 'visible' : 'hidden';
  if (id === 'mc-tech') mcRemplitTech();
  if (id === 'mc-esthetique') { const r = document.querySelector(`input[name="pf-ambiance"][value="${ambiance}"]`); if (r) r.checked = true; }
  if (id === 'mc-scores') renderScoreHistory();
  $('profile-modal').querySelector('.modal-card').scrollTop = 0;
}
function mcPhoto() {
  const ph = playerProfile?.enfant?.photo;
  $('mc-photo').innerHTML = ph ? `<img src="${ph}" alt="" />` : '📷';
  $('mc-photo-label').textContent = ph ? 'Changer la photo' : 'Ajouter une photo';
}
function mcRemplitTech() {
  $('pf-audio').checked = volumeLevel > 0;
  const voix = ('speechSynthesis' in window) ? speechSynthesis.getVoices().filter((v) => /^fr/i.test(v.lang)) : [];
  let choisie = ''; try { choisie = localStorage.getItem('mnemo-voix') || ''; } catch (e) {}
  $('pf-voice').innerHTML = voix.length
    ? '<option value="">Automatique</option>' + voix.map((v) => `<option value="${esc(v.name)}"${v.name === choisie ? ' selected' : ''}>${esc(v.name)}</option>`).join('')
    : '<option value="">Voix par défaut du système</option>';
  $('pf-handedness').value = document.body.classList.contains('lefty') ? 'left' : 'right';
}
function mcVolume(n) {
  volumeLevel = n;
  try { localStorage.setItem(`${MC_APP}-volume`, String(n)); } catch (e) {}
  refreshVolumeBars();
  if (!n && 'speechSynthesis' in window) speechSynthesis.cancel();
}
function mcLateralite(g) {
  gaucher = g; applyLateralite(g);
  try { localStorage.setItem('handedness', g ? 'lefty' : 'righty'); } catch (e) {}
  /* le même choix se trouve aussi dans le menu 🎨 (Disposition) : on le tient à jour */
  document.querySelectorAll('input[name="lateralite"]').forEach((r) => { r.checked = (r.value === 'gauche') === g; });
}
function mcAmbiance(v) {
  ambiance = v; applyAmbiance(v);
  const r = document.querySelector(`input[name="ambiance"][value="${v}"]`); if (r) r.checked = true;
  try { localStorage.setItem(`${MC_APP}-ambiance`, v); } catch (e) {}
}

/* « Mon compte » ouvre maintenant la page d'accueil du compte ; juste après une connexion sans fiche
   (first = true), on va directement à la fiche du joueur, comme avant. */
const mcOuvreFiche = openProfile;
openProfile = function (first) {
  mcOuvreFiche(first);
  $('profile-modal-title').textContent = 'MON COMPTE';
  $('profile-email-row').textContent = currentUser?.email || '';
  mcPhoto();
  if (first) mcSection('mc-fiche'); else mcAccueil();
};

document.querySelectorAll('.mc-menu-btn').forEach((b) => b.addEventListener('click', () => mcSection(b.dataset.target)));
$('mc-prev').addEventListener('click', () => { const i = MC_SEQUENCE.indexOf(MC_SECTIONS.find((s) => !$(s).classList.contains('hidden'))); if (i > 0) mcSection(MC_SEQUENCE[i - 1]); });
$('mc-next').addEventListener('click', () => { const i = MC_SEQUENCE.indexOf(MC_SECTIONS.find((s) => !$(s).classList.contains('hidden'))); if (i > -1 && i < MC_SEQUENCE.length - 1) mcSection(MC_SEQUENCE[i + 1]); });
document.querySelectorAll('.mc-retour').forEach((b) => b.addEventListener('click', mcAccueil));
document.querySelectorAll('.mc-efface').forEach((b) => b.addEventListener('click', () => {
  if (b.closest('#mc-tech')) {
    mcVolume(3);
    try { localStorage.removeItem('mnemo-voix'); } catch (e) {}
    mcLateralite(false);
    mcRemplitTech();
  } else {
    mcAmbiance('');
    const r = document.querySelector('input[name="pf-ambiance"][value=""]'); if (r) r.checked = true;
  }
}));
$('pf-audio').addEventListener('change', () => mcVolume($('pf-audio').checked ? (volumeLevel || 3) : 0));
$('pf-voice').addEventListener('change', () => {
  try { if ($('pf-voice').value) localStorage.setItem('mnemo-voix', $('pf-voice').value); else localStorage.removeItem('mnemo-voix'); } catch (e) {}
  speak('Voici la voix choisie.', 'femme');
});
$('pf-handedness').addEventListener('change', () => mcLateralite($('pf-handedness').value === 'left'));
document.querySelectorAll('input[name="pf-ambiance"]').forEach((r) => r.addEventListener('change', () => { if (r.checked) mcAmbiance(r.value); }));
/* la photo du haut est celle du joueur (la même que dans sa fiche) */
$('mc-photo-input').addEventListener('change', async (e) => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f || !currentUser) return;
  let data;
  try { data = await resizePhoto(f); } catch (ex) { alert('Cette image ne peut pas être lue. Essayez une photo au format JPEG ou PNG.'); return; }
  playerProfile = { ...(playerProfile || { adultes: [] }), enfant: { ...(playerProfile?.enfant || {}), photo: data } };
  mcPhoto(); updateAccountBar();
  const slot = $('profile-fields').querySelector('#pro-enfant-box .photo-slot');
  if (slot) { slot.querySelector('.f-photo').value = data; slot.querySelector('.photo-thumb').innerHTML = `<img src="${data}" alt="" />`; }
  try { await saveProfile(currentUser.uid, playerProfile); } catch (ex) { console.warn(ex); }
});

/* MNEMÉDUCATION : à la création d'un compte, l'adulte coche son accord (parent ou enseignant, politique de
   confidentialité). Pourquoi : les joueurs ont moins de 15 ans ; la loi demande l'accord d'un titulaire de
   l'autorité parentale. La case n'apparaît qu'en mode « Créer un compte », et elle y est obligatoire. */
const mcModeCompte = setAccountMode;
setAccountMode = function (mode) {
  mcModeCompte(mode);
  const row = $('account-consent-row'), box = $('account-consent');
  if (!row || !box) return;
  row.classList.toggle('hidden', mode !== 'register');
  box.required = mode === 'register';
  if (mode !== 'register') box.checked = false;
};
/* ============================================================
   LA PETITE CALCULATRICE (MNEMOMATHS v14)
   Retour de Stéphane : le pavé de chiffres ne faisait qu'écrire des chiffres ; pour trouver le troisième angle
   d'un triangle, il faut pourtant calculer 54 + 52 = 106, puis 180 − 106 = 74. Le pavé devient donc une
   calculatrice simple, avec les quatre opérations et rien de plus : + − × ÷, « = » et « C » pour effacer.
   On écrit le calcul dans la case (54 + 52), on appuie sur « = » : le résultat le remplace, et le calcul fait
   reste écrit au-dessus. « Valider » avec un calcul dans la case calcule d'abord, puis valide le résultat.
   Comme sur les calculatrices du collège, × et ÷ passent avant + et −.
   v22 : la calculatrice est partout où le pavé de chiffres apparaît (voir plus bas).
   ============================================================ */
function sansCalculatrice(q) {
  if (typeof CALC_EXERCICES_SANS === 'undefined') return false;
  return CALC_EXERCICES_SANS.has(q.gen);
}
/* lit et calcule « 54 + 52 », « 180 − 106 », « 3,5 × 4 », « 12 ÷ 4 + 1 » ; NaN si ce n'est pas un calcul valable */
function calculeExpression(s) {
  const t = String(s || '').replace(/[\s  ]/g, '').replace(/[*xX]/g, '×').replace(/\//g, '÷').replace(/[-–]/g, '−').replace(/,/g, '.');
  const jetons = t.match(/\d+(?:\.\d+)?|[+−×÷]/g);
  if (!jetons || jetons.join('') !== t) return NaN;
  /* nombres et opérateurs, avec un moins devant un nombre (au début ou après un opérateur) */
  const L = [];
  for (let i = 0; i < jetons.length; i += 1) {
    const j = jetons[i];
    if (/^\d/.test(j)) { L.push(Number(j)); continue; }
    const avantOp = !L.length || typeof L[L.length - 1] === 'string';
    if (j === '−' && avantOp && /^\d/.test(jetons[i + 1] || '')) { L.push(-Number(jetons[i + 1])); i += 1; continue; }
    if (avantOp) return NaN;
    L.push(j);
  }
  if (!L.length || typeof L[L.length - 1] === 'string') return NaN;
  /* d'abord × et ÷, puis + et − */
  const P = [L[0]];
  for (let i = 1; i < L.length; i += 2) {
    const op = L[i], b = L[i + 1];
    if (op === '×') P[P.length - 1] *= b;
    else if (op === '÷') { if (b === 0) return NaN; P[P.length - 1] /= b; }
    else P.push(op, b);
  }
  let r = P[0];
  for (let i = 1; i < P.length; i += 2) r = P[i] === '+' ? r + P[i + 1] : r - P[i + 1];
  return Math.round(r * 1e9) / 1e9;
}
const contientOperation = (s) => /\d\s*[+−×÷*/xX-]\s*[−-]?\d/.test(String(s || '').replace(/[\s  ]/g, ''));
const joliCalcul = (s) => String(s || '').replace(/[\s  ]/g, '').replace(/[*xX]/g, '×').replace(/\//g, '÷').replace(/(\d)[-–]/g, '$1−').replace(/([+−×÷])/g, ' $1 ').replace(/\s+/g, ' ').trim();
/* « = » : remplace le calcul par son résultat, et garde le calcul écrit au-dessus. Renvoie false si ce n'est pas un calcul. */
function faisLeCalcul(inp) {
  if (!contientOperation(inp.value)) return false;
  const r = calculeExpression(inp.value);
  const trace = $('mm-calcul');
  if (Number.isNaN(r)) { if (trace) { trace.textContent = 'Ce calcul n\'est pas complet.'; trace.classList.remove('hidden'); } return false; }
  const res = fmtN(r);
  if (trace) { trace.textContent = `${joliCalcul(inp.value)} = ${res}`; trace.classList.remove('hidden'); }
  inp.value = res;
  return true;
}
/* les touches : chiffres et opérations sur quatre colonnes, puis C (effacer), ± et h si besoin, et = */
function touchesCalculatrice(h, neg) {
  return ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '⌫', '+', 'C', ...(neg ? ['±'] : []), ...(h ? ['h'] : []), '='];
}
/* v22 (retour Stéphane : « à chaque fois qu'apparaît le pavé numérique, il faut que ce soit une calculette, avec les
   4 opérations ; là, j'ai fait un exercice sans calculette, et ça manquait pour faire des règles de 3 ») :
   la calculatrice est désormais partout, y compris dans « Nombres et calculs ». La liste des exercices sans calculatrice reste
   possible, mais elle est vide. */
const CALC_EXERCICES_SANS = new Set();
/* 3 déc. 2026 (retour Stéphane) : le CALCUL MENTAL. La calculette reste affichée partout, mais dans les exercices où
   l'on calcule de tête, ses touches d'opération (+ − × ÷ =) sont grisées : sinon, c'est trop simple.
   Ce sont tous les exercices du CE, et ceux de « Nombres et calculs » à tous les niveaux (bilans compris).
   Dans ces exercices, on a trois essais : après la 1re erreur, « donne une autre réponse » ; après la 2e, la calculette
   s'allume pour le 3e essai (« Utilise la calculette pour trouver la solution »), et elle s'éteint à la question suivante.
   Ça apprend aussi à se servir de la calculette. */
let CALC_MENTAL = null;
function calculMental(q) {
  if (!CALC_MENTAL) {
    CALC_MENTAL = new Set();
    if (PARCOURS.nombres) Object.keys(PARCOURS).forEach((partie) => (PARCOURS[partie] || []).forEach((e) => {
      if (partie === 'nombres' || (e.classes || []).includes('ce')) (e.mix || (e.gen ? [e.gen] : [])).forEach((g) => CALC_MENTAL.add(g));
    }));
  }
  return !!q && CALC_MENTAL.has(q.gen);
}
const CALC_AIDE = '🧮 Utilise la calculette pour trouver la solution : écris le calcul, puis appuie sur « = ».';
/* la calculette est-elle éteinte pour cette question ? */
const calcEteinte = (q) => calculMental(q) && game.calcAide !== game.index;
function allumeCalculette(dire, avant) {
  document.querySelectorAll('#mm-zone .mm-touche.eteinte').forEach((b) => { b.disabled = false; b.classList.remove('eteinte'); b.classList.add('allumee'); });
  game.calcAide = game.index;
  montreIndice(`${avant ? `${avant}<br>` : ''}${CALC_AIDE}`);
  if (dire && volumeLevel) setTimeout(() => speak(voixMaths('Utilise la calculette pour trouver la solution.'), 'femme', 'phrase'), 1500);
}
/* ------------------------------------------------------------
   LES DIAPORAMAS DES SAVANTS — la liste (MNEMOMATHS)
   Chaque savant : niveau, nom, dates, domaine, l'essentiel à retenir (liste validée par Stéphane le 2 décembre 2026).
   « texte » n'existe que pour les diaporamas déjà écrits ; les autres apparaissent comme « bientôt ».
   Niveau CE (2 décembre 2026) : « apres » = l'exercice après lequel le diaporama prend place dans la progression,
   « questions » = le petit quiz sur le diaporama, « cours » = les questions qui rejoignent aussi le quiz de cours de la partie.
   Le texte s'écrit comme les bios de Mnemart : [image: lien | légende | durée], [retour | 5] pour revenir au portrait.
   ------------------------------------------------------------ */
const SAVANTS = [
 {
  "niveau": "CE1 – CE2",
  "nom": "Al-Khwarizmi",
  "dates": "vers 780 – vers 850",
  "domaine": "Calcul, algèbre",
  "retenir": "A fait connaître les chiffres venus de l'Inde, avec le zéro ; son nom a donné le mot « algorithme ».",
  "voix": "homme",
  "id": "khwarizmi",
  "partie": "nombres",
  "apres": "ce-num",
  "titre": "Al-Khwarizmi et les dix chiffres",
  "portrait": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/3/31/1983_CPA_5426.jpg",
   "leg": "Al-Khwarizmi imaginé sur un timbre soviétique de 1983 (on ne connaît pas son visage)"
  },
  "texte": "Je m'appelle Muhammad al-Khwarizmi. J'ai vécu il y a plus de mille deux cents ans. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Statue_of_Muhammad_ibn_Musa_al-Khwarizmi_in_Urgench.jpg/1280px-Statue_of_Muhammad_ibn_Musa_al-Khwarizmi_in_Urgench.jpg | Statue d'al-Khwarizmi à Ourguentch, en Ouzbékistan, dans sa région natale | 5] Ma famille venait du Khwarezm, une région d'Asie centrale, au bord d'un grand fleuve. Mon nom veut dire « celui qui vient du Khwarezm ». [image: https://upload.wikimedia.org/wikipedia/commons/2/2c/Maqamat_hariri.jpg | Des savants dans une bibliothèque, peinture arabe de 1237 | enchaîné 10] Je suis allé vivre à Bagdad, une immense ville. Le calife, le chef du pays, y avait réuni des savants dans la Maison de la sagesse. Nous lisions et nous traduisions des livres venus de Grèce et de l'Inde, et nous en écrivions de nouveaux. [image: https://upload.wikimedia.org/wikipedia/commons/f/f4/The_Brahmi_numeral_system_and_its_descendants.png | Les chiffres indiens, et les chiffres qui en sont nés | enchaîné 10] Dans les livres venus de l'Inde, j'ai découvert une façon d'écrire les nombres avec seulement dix signes : les chiffres de un à neuf, et un signe pour dire « rien » : le zéro. Avec ces dix chiffres, on peut écrire tous les nombres, même les plus grands ! Tout dépend de la place de chaque chiffre : dans 324, le 3 vaut trois centaines, le 2 vaut deux dizaines, et le 4 vaut quatre unités. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Houghton_Typ_520.03.736_-_Margarita_philosophica.jpg/1280px-Houghton_Typ_520.03.736_-_Margarita_philosophica.jpg | Calculer avec des chiffres ou avec des jetons : une gravure de 1503 | enchaîné 10] J'ai écrit un livre pour expliquer comment additionner, soustraire, multiplier et diviser avec ces chiffres. C'était bien plus simple et bien plus rapide qu'avec des jetons ou des cailloux. [image: https://upload.wikimedia.org/wikipedia/commons/4/4f/Dixit_algorizmi_%28cropped%29.png | Le livre d'al-Khwarizmi traduit en latin : il commence par « Dixit Algorizmi » | enchaîné 10] Plus tard, mon livre a été traduit en latin, la langue des savants d'Europe. Il commençait par les mots « Dixit Algorizmi », c'est-à-dire « Al-Khwarizmi a dit ». C'est de mon nom qu'est venu le mot « algorithme » : une suite d'étapes à suivre, dans l'ordre, pour résoudre un problème. [image: https://upload.wikimedia.org/wikipedia/commons/a/a7/Evolution_of_Hindu-Arabic_numerals.jpg | Comment nos chiffres ont changé de forme au fil des siècles | enchaîné 10] Grâce à mes livres, ces chiffres ont voyagé jusqu'en Europe. On les appelle les « chiffres arabes », mais ils sont nés en Inde. Ce sont ceux que l'on utilise encore aujourd'hui. Je suis mort il y a plus de mille cent ans, mais mes chiffres, eux, sont toujours là ! [retour | 5]",
  "questions": [
   {
    "q": "Combien de chiffres est-ce qu'il faut pour écrire tous les nombres ?",
    "r": 10,
    "u": "chiffres",
    "e": "Avec <strong>dix chiffres</strong>, de 0 à 9, on écrit tous les nombres. C'est ce qu'al-Khwarizmi a fait connaître."
   },
   {
    "q": "Dans quel pays sont nés nos chiffres ?",
    "r": "en Inde",
    "f": [
     "en Arabie",
     "en Italie"
    ],
    "e": "Nos chiffres sont nés <strong>en Inde</strong>. On les appelle « chiffres arabes » parce que les savants arabes, comme al-Khwarizmi, les ont fait connaître."
   },
   {
    "q": "Dans quelle grande ville est-ce qu'al-Khwarizmi a travaillé ?",
    "r": "Bagdad",
    "f": [
     "Rome",
     "Paris"
    ],
    "e": "Al-Khwarizmi a travaillé à <strong>Bagdad</strong>, dans la Maison de la sagesse, avec d'autres savants."
   },
   {
    "q": "Quel mot vient du nom d'al-Khwarizmi ?",
    "r": "algorithme",
    "f": [
     "alphabet",
     "addition"
    ],
    "e": "Le mot <strong>algorithme</strong> vient de son nom : c'est une suite d'étapes à suivre pour résoudre un problème."
   },
   {
    "q": "Quel chiffre veut dire « rien » ?",
    "r": "le zéro",
    "f": [
     "le un",
     "le neuf"
    ],
    "e": "<strong>Le zéro</strong> veut dire « rien ». Grâce à lui, on distingue 32, 302 et 320."
   },
   {
    "q": "Dans 324, que vaut le chiffre 3 ?",
    "r": "trois centaines",
    "f": [
     "trois unités",
     "trois dizaines"
    ],
    "e": "Dans 324, le 3 est à la place des centaines : il vaut <strong>trois centaines</strong>, c'est-à-dire 300."
   }
  ],
  "cours": [
   1,
   3
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Fibonacci (Léonard de Pise)",
  "dates": "vers 1170 – vers 1250",
  "domaine": "Calcul",
  "retenir": "A fait adopter en Europe les chiffres indo-arabes (Liber abaci, 1202), beaucoup plus pratiques que les chiffres romains pour calculer.",
  "voix": "homme",
  "id": "fibonacci",
  "partie": "nombres",
  "apres": "ce-pb",
  "titre": "Fibonacci, les chiffres et les lapins",
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Fibonacci5.jpg/1280px-Fibonacci5.jpg",
   "leg": "Fibonacci imaginé par un graveur (on ne connaît pas son visage)"
  },
  "texte": "Je m'appelle Léonard, et je suis né à Pise, en Italie, il y a plus de huit cents ans. On m'appelle aussi Fibonacci, ce qui veut dire « le fils de Bonacci ». [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Piazza_dei_Miracoli_%28Pisa%29_2023.1.jpg/1280px-Piazza_dei_Miracoli_%28Pisa%29_2023.1.jpg | La cathédrale et la tour penchée de Pise | 5] Pise était alors une ville de marchands. Ses bateaux allaient faire du commerce dans tous les ports de la Méditerranée. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Port_de_B%C3%A9ja%C3%AFa.JPG/1280px-Port_de_B%C3%A9ja%C3%AFa.JPG | Le port de Béjaïa, en Algérie, l'ancienne ville de Bougie | enchaîné 10] Quand j'étais un jeune garçon, mon père travaillait pour les marchands de Pise à Bougie, un port d'Afrique du Nord ; aujourd'hui, c'est Béjaïa, en Algérie. Il m'a fait venir près de lui, pour que j'apprenne à compter. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/EuropeanFormOfArabianDigits.png/1280px-EuropeanFormOfArabianDigits.png | Les premières façons d'écrire nos chiffres en Europe | enchaîné 10] Là-bas, des maîtres m'ont appris les chiffres des Indiens : neuf chiffres, et le zéro. J'ai compris tout de suite que c'était bien plus pratique que les chiffres romains qu'on utilisait chez nous. Pour écrire trois mille huit cent quatre-vingt-huit en chiffres romains, il faut quinze lettres ! Avec les chiffres indiens, quatre chiffres suffisent. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Leonardo_da_Pisa.jpg/1280px-Leonardo_da_Pisa.jpg | La statue de Fibonacci, Camposanto de Pise, 1863 | enchaîné 10] De retour à Pise, j'ai écrit un gros livre, le *Liber abaci*, c'est-à-dire le « livre du calcul ». J'y ai expliqué aux marchands comment compter, partager les bénéfices et changer les monnaies, avec ces nouveaux chiffres. [image: https://upload.wikimedia.org/wikipedia/commons/0/04/Liber_abbaci_magliab_f124r.jpg | Une page du Liber abaci : la suite des lapins est écrite dans la marge | enchaîné 10] Dans ce livre, j'ai posé un petit problème de lapins. On part d'un couple de lapins. Chaque mois, chaque couple adulte donne naissance à un nouveau couple. Combien de couples y aura-t-il au bout d'un an ? On trouve la suite 1, 1, 2, 3, 5, 8, 13 : chaque nombre est la somme des deux précédents. Cette suite porte aujourd'hui mon nom. [image: https://upload.wikimedia.org/wikipedia/commons/a/a7/Evolution_of_Hindu-Arabic_numerals.jpg | Comment nos chiffres ont changé de forme au fil des siècles | enchaîné 10] Grâce à mon livre, les chiffres que vous utilisez aujourd'hui se sont répandus dans toute l'Europe. [retour | 5]",
  "questions": [
   {
    "q": "Dans quelle ville italienne est-ce que Fibonacci est né ?",
    "r": "à Pise",
    "f": [
     "à Rome",
     "à Venise"
    ],
    "e": "Fibonacci est né <strong>à Pise</strong> ; on l'appelle aussi Léonard de Pise."
   },
   {
    "q": "Où est-ce que Fibonacci a appris les chiffres des Indiens ?",
    "r": "en Afrique du Nord",
    "f": [
     "en Inde",
     "en Angleterre"
    ],
    "e": "Il les a appris à Bougie, un port d'<strong>Afrique du Nord</strong>, où travaillait son père."
   },
   {
    "q": "Pourquoi est-ce que les chiffres indiens sont plus pratiques que les chiffres romains ?",
    "r": "on écrit les nombres avec peu de chiffres et on calcule facilement",
    "f": [
     "ils sont plus jolis",
     "ils ont plus de lettres"
    ],
    "e": "Avec dix chiffres seulement, <strong>on écrit tous les nombres en peu de signes, et on calcule facilement</strong>."
   },
   {
    "q": "Quels animaux est-ce qu'on trouve dans le célèbre problème de Fibonacci ?",
    "r": "des lapins",
    "f": [
     "des poules",
     "des chevaux"
    ],
    "e": "C'est le problème <strong>des lapins</strong> : combien de couples au bout d'un an ?"
   },
   {
    "v": "Dans la suite 1, 1, 2, 3, 5, 8, quel nombre vient ensuite ?",
    "q": "Dans la suite 1, 1, 2, 3, 5, 8, …, quel nombre vient ensuite ?",
    "r": 13,
    "e": "Chaque nombre est la somme des deux précédents : 5 + 8 = <strong>13</strong>."
   }
  ],
  "cours": [
   3,
   4
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "John Napier (Neper)",
  "dates": "1550 – 1617",
  "domaine": "Calcul",
  "retenir": "A inventé les « bâtons de Neper », des réglettes pour multiplier sans se tromper, puis les logarithmes.",
  "voix": "homme",
  "id": "napier",
  "partie": "nombres",
  "apres": "ce-tables",
  "titre": "John Napier et ses bâtons pour multiplier",
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/John_Napier_of_Merchiston%2C_1616.jpg/1280px-John_Napier_of_Merchiston%2C_1616.jpg",
   "leg": "John Napier, portrait de 1616"
  },
  "texte": "Je m'appelle John Napier ; en France, on m'appelle Neper. Je suis né en 1550 en Écosse. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Merchiston_Tower%2C_Edinburgh.jpg/1280px-Merchiston_Tower%2C_Edinburgh.jpg | La tour de Merchiston, à Édimbourg, où Napier est né | 5] Je suis né dans ce château, la tour de Merchiston, près d'Édimbourg. J'étais le fils du seigneur. À treize ans, je suis parti étudier à l'université, puis j'ai voyagé en Europe. Revenu chez moi, je me suis occupé de mes terres. Mais ma grande passion, c'étaient les calculs. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Napier%27s_Bones.JPG/1280px-Napier%27s_Bones.JPG | Des bâtons de Neper en ivoire, vers 1650, musée national d'Écosse | enchaîné 10] À mon époque, les astronomes et les marins devaient faire d'énormes multiplications. C'était très long, et ils se trompaient souvent. J'ai voulu leur faciliter la vie. J'ai donc inventé des baguettes, avec les tables de multiplication gravées dessus : on les a appelées les « bâtons de Neper ». [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Batons_de_N%C3%A9per_P1090124.jpg/1280px-Batons_de_N%C3%A9per_P1090124.jpg | Des bâtons de Neper, musée des Arts et Métiers, Paris | enchaîné 10] Pour multiplier, on pose côte à côte les bâtons des chiffres du nombre. Puis on lit le résultat, en additionnant les chiffres voisins. Plus besoin de connaître toutes ses tables par cœur ! [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Napier%27s_calculating_tables.JPG/1280px-Napier%27s_calculating_tables.JPG | Une boîte de bâtons de Neper, vers 1680, musée national d'Écosse | enchaîné 10] Mes bâtons ont eu beaucoup de succès : on en a fabriqué partout, en bois ou en ivoire, rangés dans de jolies boîtes. [image: https://upload.wikimedia.org/wikipedia/commons/0/06/Logarithms_book_Napier.jpg | Le livre des logarithmes de Napier, 1614 | enchaîné 10] J'ai aussi travaillé pendant vingt ans sur une invention encore plus puissante : les logarithmes. Ce sont de grandes tables de nombres qui transforment une multiplication difficile en une simple addition. [image: https://upload.wikimedia.org/wikipedia/commons/1/14/A_page_from_Mirifici_logarithmorum_canonis_descriptio.jpg | Une page des tables de logarithmes de Napier, 1614 | enchaîné 10] Pendant près de trois cents ans, les savants, les astronomes et les ingénieurs ont calculé avec mes tables. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/St_Cuthbert_Napier.jpg/1280px-St_Cuthbert_Napier.jpg | La plaque en l'honneur de Napier, église Saint-Cuthbert, Édimbourg | enchaîné 10] Je suis mort à Édimbourg en 1617, l'année où mon livre sur les bâtons a été publié. [retour | 5]",
  "questions": [
   {
    "q": "Comment s'appellent les baguettes inventées par John Napier ?",
    "r": "les bâtons de Neper",
    "f": [
     "les bâtons de Pascal",
     "les règles de Napier"
    ],
    "e": "Ce sont <strong>les bâtons de Neper</strong> : des baguettes avec les tables de multiplication gravées dessus."
   },
   {
    "q": "À quoi servent les bâtons de Neper ?",
    "r": "à multiplier",
    "f": [
     "à mesurer",
     "à écrire"
    ],
    "e": "Les bâtons de Neper servent <strong>à multiplier</strong> sans se tromper."
   },
   {
    "q": "Qu'est-ce qui était gravé sur les bâtons de Neper ?",
    "r": "les tables de multiplication",
    "f": [
     "les lettres de l'alphabet",
     "les jours de la semaine"
    ],
    "e": "Sur chaque bâton étaient gravées <strong>les tables de multiplication</strong> d'un chiffre."
   },
   {
    "q": "Dans quel pays vivait John Napier ?",
    "r": "en Écosse",
    "f": [
     "en France",
     "en Italie"
    ],
    "e": "John Napier vivait <strong>en Écosse</strong>, près d'Édimbourg."
   },
   {
    "q": "Qui avait besoin de faire d'énormes multiplications, à l'époque de Napier ?",
    "r": "les astronomes et les marins",
    "f": [
     "les boulangers",
     "les musiciens"
    ],
    "e": "<strong>Les astronomes et les marins</strong> faisaient de très longs calculs pour suivre les étoiles et se diriger en mer."
   }
  ],
  "cours": [
   0,
   1
  ],
  "realisations": [
   {
    "rid": "reglecalcul",
    "nom": "La règle à calcul",
    "titre": "Je suis la règle à calcul",
    "dates": "de 1622 à 1975 environ",
    "voix": "femme",
    "portrait": {
     "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Sinus_Aristo_slide_rule.jpg/1280px-Sinus_Aristo_slide_rule.jpg",
     "leg": "Une règle à calcul"
    },
    "texte": "Je suis la règle à calcul. Pendant trois cent cinquante ans, j'ai été la meilleure amie des ingénieurs. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Mirifici_Logarithmorum_canonis_Descriptio.jpg/1280px-Mirifici_Logarithmorum_canonis_Descriptio.jpg | Le livre des logarithmes de John Napier, 1614 | 5] Après ses bâtons pour multiplier, John Napier a inventé en 1614 les logarithmes : des nombres magiques qui permettent de remplacer une multiplication difficile par une simple addition. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/1959_engineering_slide_rule_Aristo_Nr_967U_by_German_company_Dennert_and_Pape_Aristo_Werke.jpg/1280px-1959_engineering_slide_rule_Aristo_Nr_967U_by_German_company_Dennert_and_Pape_Aristo_Werke.jpg | Une règle à calcul d'ingénieur, fabriquée en Allemagne en 1959 | enchaîné 10] Quelques années plus tard, un savant anglais, William Oughtred, a eu l'idée de graver ces logarithmes sur deux règles qui glissent l'une contre l'autre. J'étais née ! On fait glisser la réglette, on lit le résultat : la multiplication est faite. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/HP_35_Calculator.jpg/1280px-HP_35_Calculator.jpg | La calculatrice de poche, qui a remplacé la règle à calcul dans les années 1970 | enchaîné 10] Avec moi, on a calculé des ponts, des avions et des fusées. Les astronautes des missions Apollo m'ont même emportée vers la Lune. Puis, dans les années 1970, les calculatrices de poche m'ont remplacée. Aujourd'hui, je dors dans les tiroirs, et dans les musées. [retour | 5]",
    "questions": [
     {
      "q": "À quoi servait la règle à calcul ?",
      "r": "à faire rapidement des multiplications",
      "f": [
       "à tracer des cercles",
       "à mesurer la température"
      ],
      "e": "Elle servait à <strong>multiplier</strong> vite, grâce aux logarithmes."
     },
     {
      "q": "Qu'est-ce qui a remplacé la règle à calcul dans les années 1970 ?",
      "r": "la calculatrice de poche",
      "f": [
       "le boulier",
       "la Pascaline"
      ],
      "e": "C'est <strong>la calculatrice de poche</strong>."
     }
    ]
   }
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Blaise Pascal",
  "dates": "1623 – 1662",
  "domaine": "Calcul, probabilités",
  "retenir": "A inventé à 19 ans la Pascaline, l'une des premières machines à calculer, pour aider son père qui comptait les impôts.",
  "voix": "homme",
  "id": "pascal",
  "partie": "nombres",
  "apres": "ce-addsous",
  "titre": "Blaise Pascal et sa machine à calculer",
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Blaise_Pascal_Versailles.JPG/1280px-Blaise_Pascal_Versailles.JPG",
   "leg": "Blaise Pascal, copie d'un portrait de François Quesnel, château de Versailles"
  },
  "texte": "Je m'appelle Blaise Pascal. Je suis né en 1623 à Clermont, en Auvergne. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Cath%C3%A9drale_Notre-Dame-de-l%27Assomption_de_Clermont-Ferrand_01.jpg/1280px-Cath%C3%A9drale_Notre-Dame-de-l%27Assomption_de_Clermont-Ferrand_01.jpg | La cathédrale de Clermont-Ferrand, la ville natale de Pascal | 5] Ma mère est morte quand j'avais trois ans. C'est mon père, Étienne, qui nous a fait l'école à la maison, à mes deux sœurs et à moi. Puis nous sommes partis vivre à Paris. [image: https://upload.wikimedia.org/wikipedia/commons/b/b8/Leroux--scene_de_la_jeunesse_de_blaise_pascal--Cherbourg.jpg | Une scène de la jeunesse de Pascal, tableau d'Hector Leroux, 1869 | enchaîné 10] Mon père ne voulait pas que j'apprenne la géométrie trop tôt. Alors j'ai cherché tout seul les règles des figures, en traçant des ronds et des barres au charbon. Mon père, émerveillé, m'a ensuite laissé étudier les mathématiques. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Arts_et_Metiers_Pascaline_dsc03869.jpg/1280px-Arts_et_Metiers_Pascaline_dsc03869.jpg | Une pascaline signée par Pascal, musée des Arts et Métiers, Paris | enchaîné 10] Quand j'avais seize ans, mon père a été nommé à Rouen, en Normandie. Son travail était de calculer les impôts : des additions sans fin, jusque tard dans la nuit ! Pour l'aider, j'ai imaginé une machine à calculer. Je l'ai inventée à dix-neuf ans. On l'a appelée la pascaline. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Pascaline_-_top_view_and_mechanism.jpg/1280px-Pascaline_-_top_view_and_mechanism.jpg | La pascaline vue de dessus, et son mécanisme, dessin de 1779 | enchaîné 10] On tourne des roues pour inscrire les nombres. À l'intérieur, quand une roue passe de 9 à 0, elle fait avancer d'un cran la roue voisine : c'est la retenue, et la machine la fait toute seule ! [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Machine_de_Marguerite_P%C3%A9rier%2C_dite_aussi_Machine_de_Clermont-Ferrand.jpg/1280px-Machine_de_Marguerite_P%C3%A9rier%2C_dite_aussi_Machine_de_Clermont-Ferrand.jpg | La pascaline de Clermont-Ferrand, muséum Henri-Lecoq | enchaîné 10] J'ai amélioré ma machine pendant dix ans, et j'en ai fait construire une cinquantaine. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Puy_de_D%C3%B4me_near_Clermont-Ferrand_in_Auvergne_in_France.jpg/1280px-Puy_de_D%C3%B4me_near_Clermont-Ferrand_in_Auvergne_in_France.jpg | Le puy de Dôme, près de Clermont-Ferrand | enchaîné 10] J'ai aussi étudié l'air. J'ai demandé à mon beau-frère de monter au sommet du puy de Dôme, une montagne d'Auvergne, avec un tube rempli de mercure. [image: https://upload.wikimedia.org/wikipedia/commons/8/82/Florin_P%C3%A9rier_measuring_the_mercury_level_in_a_Torricelli_barometer_near_the_top_of_the_Puy_de_D%C3%B4me.jpg | L'expérience du puy de Dôme, gravure de 1867 | enchaîné 10] En haut de la montagne, le mercure est descendu dans le tube : c'est la preuve que l'air appuie moins fort en altitude. [image: https://upload.wikimedia.org/wikipedia/commons/1/1d/Epitaph_Blaise_Pascal_Saint-Etienne.jpg | L'épitaphe de Pascal, église Saint-Étienne-du-Mont, Paris | enchaîné 10] J'ai écrit aussi de grands livres de réflexion sur la vie. Je suis mort à Paris à trente-neuf ans. [retour | 5]",
  "questions": [
   {
    "q": "Comment s'appelle la machine à calculer inventée par Blaise Pascal ?",
    "r": "la pascaline",
    "f": [
     "la calculette",
     "l'ordinateur"
    ],
    "e": "Blaise Pascal a inventé <strong>la pascaline</strong>, l'une des premières machines à calculer."
   },
   {
    "q": "Pourquoi est-ce que Pascal a inventé sa machine ?",
    "r": "pour aider son père à calculer les impôts",
    "f": [
     "pour jouer avec ses sœurs",
     "pour mesurer les montagnes"
    ],
    "e": "Son père passait ses nuits à additionner les impôts : Pascal a inventé sa machine <strong>pour l'aider</strong>."
   },
   {
    "q": "Quel âge avait Pascal quand il a inventé sa machine ?",
    "r": 19,
    "u": "ans",
    "e": "Pascal avait <strong>dix-neuf ans</strong> quand il a inventé la pascaline."
   },
   {
    "q": "Dans la pascaline, quand une roue passe de 9 à 0, qu'est-ce qu'elle fait ?",
    "r": "elle fait avancer la roue voisine",
    "f": [
     "elle s'arrête",
     "elle recule"
    ],
    "e": "Elle fait avancer la roue voisine d'un cran : c'est <strong>la retenue</strong>, comme dans une addition posée."
   },
   {
    "q": "Dans quelle région est-ce que Pascal est né ?",
    "r": "en Auvergne",
    "f": [
     "en Bretagne",
     "en Provence"
    ],
    "e": "Pascal est né à Clermont, <strong>en Auvergne</strong>."
   }
  ],
  "cours": [
   0,
   3
  ],
  "realisations": [
   {
    "rid": "calculatrice",
    "nom": "La calculatrice",
    "titre": "Je suis la calculatrice",
    "dates": "depuis 1642",
    "voix": "femme",
    "portrait": {
     "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/HP_35_Calculator.jpg/1280px-HP_35_Calculator.jpg",
     "leg": "La HP-35, première calculatrice scientifique de poche, 1972"
    },
    "texte": "Je suis la calculatrice. Aujourd'hui, je tiens dans votre poche, et même dans votre téléphone. Mais je suis née il y a près de quatre cents ans. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Arts_et_Metiers_Pascaline_dsc03869.jpg/1280px-Arts_et_Metiers_Pascaline_dsc03869.jpg | Une Pascaline, au musée des Arts et Métiers, à Paris | 5] Mon ancêtre, c'est la Pascaline, inventée par Blaise Pascal en 1642. Elle faisait des additions et des soustractions avec des roues dentées. Elle était belle, mais très chère, et on en a fabriqué très peu. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Arithmom%C3%A8tre_de_Thomas_de_Colmar.jpg/1280px-Arithmom%C3%A8tre_de_Thomas_de_Colmar.jpg | L'arithmomètre de Thomas de Colmar | enchaîné 10] Au XIXe siècle, un Français, Thomas de Colmar, a inventé l'arithmomètre, qui savait aussi multiplier et diviser. On l'a fabriqué par milliers, pour les banques, les assurances et les bureaux. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Vintage_Texas_Instruments_Model_TI-1025_LED_Handheld_Electronic_Calculator%2C_Made_in_the_USA%2C_Circa_the_1970s_%288713081297%29.jpg/1280px-Vintage_Texas_Instruments_Model_TI-1025_LED_Handheld_Electronic_Calculator%2C_Made_in_the_USA%2C_Circa_the_1970s_%288713081297%29.jpg | Une calculatrice électronique de poche des années 1970 | enchaîné 10] Dans les années 1970, grâce aux petits circuits électroniques, je suis devenue assez petite pour tenir dans la main, puis assez bon marché pour entrer dans les cartables. Aujourd'hui, je calcule en un éclair ce que la Pascaline mettait des minutes à faire. [retour | 5]",
    "questions": [
     {
      "q": "Quel est l'ancêtre de la calculatrice ?",
      "r": "la Pascaline",
      "f": [
       "la boussole",
       "l'horloge"
      ],
      "e": "C'est <strong>la Pascaline</strong>, inventée par Blaise Pascal en 1642."
     },
     {
      "q": "Avec quoi est-ce que la Pascaline calculait ?",
      "r": "avec des roues dentées",
      "f": [
       "avec de l'électricité",
       "avec des cailloux"
      ],
      "e": "Avec des <strong>roues dentées</strong>, qui tournaient d'un cran à chaque chiffre."
     }
    ]
   }
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Christiaan Huygens",
  "dates": "1629 – 1695",
  "domaine": "Mesure du temps, astronomie",
  "retenir": "A inventé l'horloge à pendule (1656), bien plus précise que les horloges d'avant ; a découvert l'anneau de Saturne.",
  "voix": "homme",
  "id": "huygens",
  "partie": "grandeurs",
  "apres": "ce-heure",
  "titre": "Christiaan Huygens et l'horloge à pendule",
  "questions": [
   {
    "q": "Qu'a inventé Christiaan Huygens en 1656 ?",
    "r": "l'horloge à pendule",
    "f": [
     "le sablier",
     "le cadran solaire"
    ],
    "e": "Huygens a inventé <strong>l'horloge à pendule</strong>, bien plus précise que les horloges d'avant."
   },
   {
    "q": "Avant Huygens, de combien est-ce que les horloges pouvaient se tromper en un jour ?",
    "r": "d'un quart d'heure",
    "f": [
     "d'une seconde",
     "d'une semaine"
    ],
    "e": "Elles avançaient ou retardaient d'<strong>un quart d'heure</strong> par jour ; celles de Huygens, de quelques secondes."
   },
   {
    "q": "Combien de minutes est-ce qu'il y a dans un quart d'heure ?",
    "r": 15,
    "u": "min",
    "e": "Une heure, c'est 60 minutes ; un quart d'heure, c'est <strong>15 minutes</strong>."
   },
   {
    "q": "Quelle planète est-ce qu'Huygens a vue entourée d'un anneau ?",
    "r": "Saturne",
    "f": [
     "Mars",
     "Vénus"
    ],
    "e": "Huygens a compris que <strong>Saturne</strong> est entourée d'un anneau."
   },
   {
    "q": "Dans quel pays vivait Huygens ?",
    "r": "aux Pays-Bas",
    "f": [
     "en Italie",
     "en Espagne"
    ],
    "e": "Huygens est né à La Haye, <strong>aux Pays-Bas</strong>."
   },
   {
    "q": "Sur une horloge, qu\'est-ce que la grande aiguille indique ?",
    "r": "les minutes",
    "f": [
     "les heures",
     "les jours"
    ],
    "e": "La <strong>grande aiguille</strong> indique les minutes ; la petite aiguille indique les heures."
   }
  ],
  "cours": [
   2,
   5
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Caspar_Netscher_-_Christiaan_Huygens%2C_the_astronomer%2C_1671.jpg/1280px-Caspar_Netscher_-_Christiaan_Huygens%2C_the_astronomer%2C_1671.jpg",
   "leg": "Christiaan Huygens, portrait par Caspar Netscher, 1671"
  },
  "texte": "Je m'appelle Christiaan Huygens. Je suis né en 1629 à La Haye, aux Pays-Bas. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Adriaen_Hanneman_-_Constantijn_Huygens_and_his-five-children.png/1280px-Adriaen_Hanneman_-_Constantijn_Huygens_and_his-five-children.png | Constantijn Huygens et ses cinq enfants, tableau d'Adriaen Hanneman, 1640 : Christiaan est en haut à droite | 5] Mon père était poète, et conseiller des princes. Il recevait chez nous de grands savants, comme le philosophe René Descartes. Avec mon frère, j'ai appris les mathématiques, le dessin, la musique, et à fabriquer des objets de mes mains. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Marine_sandglass_MMM.jpg/1280px-Marine_sandglass_MMM.jpg | Un sablier de marine | enchaîné 10] À mon époque, on mesurait le temps avec des sabliers, des cadrans solaires ou des horloges à poids. Mais ces horloges n'étaient pas précises : elles avançaient ou retardaient d'un quart d'heure par jour ! [image: https://upload.wikimedia.org/wikipedia/commons/0/06/Huygens_clock.png | L'horloge à pendule de Huygens, dessin de son livre, 1673 | enchaîné 10] Je savais que Galilée avait étudié les pendules : un pendule met presque toujours le même temps pour faire un aller et retour. En 1656, j'ai eu l'idée de régler une horloge avec un pendule. Mon horloge ne se trompait plus que de quelques secondes par jour ! [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Christiaan_Huygens_Clock_and_Horologii_Oscillatorii.jpg/1280px-Christiaan_Huygens_Clock_and_Horologii_Oscillatorii.jpg | Une des premières horloges à pendule de Huygens, et son livre, musée Boerhaave, Leyde | enchaîné 10] Un horloger de La Haye a fabriqué mes horloges, et elles se sont répandues dans toute l'Europe. Pendant près de trois cents ans, les horloges à pendule ont été les plus précises du monde. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Drawing_of_one_of_Huygens_first_balance_springs%2C_attached_to_a_balance_wheel.jpg/1280px-Drawing_of_one_of_Huygens_first_balance_springs%2C_attached_to_a_balance_wheel.jpg | Le ressort spiral de Huygens, dessin de 1676 | enchaîné 10] Plus tard, j'ai imaginé un petit ressort en spirale, qui permet de fabriquer des montres de poche précises. [image: https://upload.wikimedia.org/wikipedia/commons/6/69/Huygens_Systema_Saturnium.jpg | Saturne et son anneau, dans le livre de Huygens, 1659 | enchaîné 10] J'étais aussi astronome. Avec une lunette que j'avais construite avec mon frère, j'ai découvert le plus gros satellite de la planète Saturne, Titan, et j'ai compris que Saturne est entourée d'un anneau. Le roi Louis XIV m'a ensuite invité à Paris, où j'ai travaillé pendant quinze ans. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Hofwijck_westkant.JPG/1280px-Hofwijck_westkant.JPG | Hofwijck, la maison de campagne de la famille Huygens, près de La Haye | enchaîné 10] Je suis rentré aux Pays-Bas, et j'ai passé mes dernières années dans la maison de campagne de mon père. Je suis mort à La Haye en 1695. [retour | 5]",
  "realisations": [
   {
    "rid": "horloge",
    "nom": "L'horloge de précision",
    "titre": "Je suis l'horloge de précision",
    "dates": "depuis 1656",
    "voix": "femme",
    "portrait": {
     "src": "https://upload.wikimedia.org/wikipedia/commons/2/27/Huygens_first_pendulum_clock.png",
     "leg": "La première horloge à pendule, inventée par Christiaan Huygens"
    },
    "texte": "Je suis l'horloge de précision. Avant Christiaan Huygens, les horloges se trompaient d'un quart d'heure par jour. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Christiaan_Huygens_Clock_and_Horologii_Oscillatorii.jpg/1280px-Christiaan_Huygens_Clock_and_Horologii_Oscillatorii.jpg | Une horloge à pendule de Huygens et son livre | 5] En 1656, Huygens m'a donné un pendule, qui se balance toujours au même rythme. Je ne me suis plus trompée que de quelques secondes par jour. [image: https://upload.wikimedia.org/wikipedia/commons/0/0d/Harrison_H4_chronometer.jpg | Le chronomètre de marine H4 de John Harrison, 1761, à Greenwich | enchaîné 10] Mais sur un bateau qui bouge, un pendule ne marche pas. Un horloger anglais, John Harrison, a construit des montres très précises, qui permettaient aux marins de savoir où ils étaient sur la mer. [image: https://upload.wikimedia.org/wikipedia/commons/b/bd/Seiko_Astron.jpg | La Seiko Astron, la première montre à quartz vendue dans le commerce, 1969 | enchaîné 10] Au XXe siècle, on a remplacé le pendule par un petit cristal de quartz, qui vibre plus de trente mille fois par seconde. Puis sont venues les horloges atomiques. [image: https://upload.wikimedia.org/wikipedia/commons/4/43/NIST-F2_cesium_fountain_atomic_clock.jpg | Une horloge atomique | enchaîné 10] Aujourd'hui, les horloges atomiques se trompent de moins d'une seconde en des millions d'années. Elles règlent vos téléphones, les satellites et Internet. [retour | 5]",
    "questions": [
     {
      "q": "Qu'a ajouté Huygens aux horloges, en 1656 ?",
      "r": "un pendule",
      "f": [
       "une sonnerie",
       "un écran"
      ],
      "e": "Le <strong>pendule</strong> se balance toujours au même rythme."
     },
     {
      "q": "Avant le pendule, de combien est-ce qu\'une horloge pouvait se tromper chaque jour ?",
      "r": "un quart d'heure",
      "f": [
       "une seconde",
       "une semaine"
      ],
      "e": "D'environ <strong>un quart d'heure</strong> par jour !"
     }
    ]
   }
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Jean-Baptiste Delambre",
  "dates": "1749 – 1822",
  "domaine": "Mesure, astronomie",
  "retenir": "A mesuré, avec Pierre Méchain, la distance de Dunkerque à Barcelone pour fixer la longueur du mètre (1792-1798).",
  "voix": "homme",
  "id": "delambre",
  "partie": "grandeurs",
  "apres": "ce-long",
  "titre": "Jean-Baptiste Delambre et la naissance du mètre",
  "questions": [
   {
    "q": "Quelle mesure est-ce que Delambre a aidé à créer ?",
    "r": "le mètre",
    "f": [
     "le litre",
     "l'heure"
    ],
    "e": "Delambre a mesuré le méridien pour fixer la longueur du <strong>mètre</strong>."
   },
   {
    "q": "Combien de centimètres est-ce qu'il y a dans un mètre ?",
    "r": 100,
    "u": "cm",
    "e": "1 mètre = <strong>100 centimètres</strong>."
   },
   {
    "q": "Entre quelles villes est-ce que Delambre et Méchain ont mesuré la distance ?",
    "r": "Dunkerque et Barcelone",
    "f": [
     "Paris et Lyon",
     "Brest et Strasbourg"
    ],
    "e": "Ils ont mesuré la distance entre <strong>Dunkerque et Barcelone</strong>."
   },
   {
    "q": "Comment étaient les mesures de longueur avant le mètre ?",
    "r": "changeaient d'une ville à l'autre",
    "f": [
     "étaient les mêmes partout",
     "n'existaient pas"
    ],
    "e": "Les mesures <strong>changeaient d'une ville à l'autre</strong> : le mètre a mis tout le monde d'accord."
   },
   {
    "q": "Combien de mètres est-ce qu'il y a dans un kilomètre ?",
    "r": 1000,
    "u": "m",
    "e": "1 kilomètre = <strong>1 000 mètres</strong>."
   }
  ],
  "cours": [
   1,
   4
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Delambre_-_from_the_original_by_Boilly_in_the_possession_of_Delambre%27s_family_at_Amiens_-_engraved_by_B._Holl._LCCN2004679001.jpg/1280px-Delambre_-_from_the_original_by_Boilly_in_the_possession_of_Delambre%27s_family_at_Amiens_-_engraved_by_B._Holl._LCCN2004679001.jpg",
   "leg": "Jean-Baptiste Delambre, gravure d'après un portrait de Louis-Léopold Boilly"
  },
  "texte": "Je m'appelle Jean-Baptiste Delambre. Je suis né en 1749 à Amiens, en Picardie. Ma famille n'était pas riche, mais j'adorais apprendre. J'ai d'abord été professeur, puis je me suis passionné pour l'astronomie, que j'ai apprise avec un grand astronome, Jérôme de Lalande. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Dunkerque_beffroi_de_l%27%C3%A9glise_de_Saint-Eloi_en_2020.jpg/1280px-Dunkerque_beffroi_de_l%27%C3%A9glise_de_Saint-Eloi_en_2020.jpg | Le beffroi de Dunkerque, d'où est partie la mesure de Delambre | 5] Avant la Révolution, chaque région de France avait ses propres mesures : des pieds, des pouces, des aunes, des toises, et elles changeaient d'une ville à l'autre ! Pour tout simplifier, les savants ont décidé de créer une seule mesure de longueur pour tout le monde : le mètre. Il devait être égal à une partie précise du tour de la Terre. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Cercle_r%C3%A9p%C3%A9titeur_azimutal.jpg/1280px-Cercle_r%C3%A9p%C3%A9titeur_azimutal.jpg | Le cercle répétiteur, l'instrument qui mesure les angles, dessin de 1807 | enchaîné 10] En 1792, avec mon collègue Pierre Méchain, nous sommes partis mesurer la distance entre Dunkerque et Barcelone. Moi, je me suis chargé du nord, de Dunkerque à Rodez ; Méchain s'est chargé du sud. Nous montions en haut des clochers et des collines, et nous mesurions les angles entre ces points avec cet instrument. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Illustrations_de_Base_du_syst%C3%A8me_m%C3%A9trique_d%C3%A9cimal_-_%28Non_identifi%C3%A9%29_%3B_M%C3%A9chain%2C_Delambre%2C_aut._de_texte_-_btv1b26001383_%2801_of_10%29.jpg/1280px-Illustrations_de_Base_du_syst%C3%A8me_m%C3%A9trique_d%C3%A9cimal_-_%28Non_identifi%C3%A9%29_%3B_M%C3%A9chain%2C_Delambre%2C_aut._de_texte_-_btv1b26001383_%2801_of_10%29.jpg | Une planche du livre de Méchain et Delambre sur le mètre, 1806 | enchaîné 10] En reliant ces points, on dessine une longue chaîne de triangles. Avec les angles, et une seule longueur mesurée avec des règles posées bout à bout, on peut calculer toutes les distances : c'est la triangulation. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Cathedral_of_Our_Lady_of_Rodez_13.jpg/1280px-Cathedral_of_Our_Lady_of_Rodez_13.jpg | Le clocher de la cathédrale de Rodez, où se sont rejointes les deux mesures | enchaîné 10] C'était l'époque de la Révolution. Des habitants méfiants m'ont pris pour un espion, et ils m'ont même arrêté ! Il nous a fallu six ans de travail. Nos deux mesures se sont rejointes à Rodez en 1798. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Le_m%C3%A8tre_en_marbre_de_la_rue_Vaugirard_%C3%A0_Paris.jpg/1280px-Le_m%C3%A8tre_en_marbre_de_la_rue_Vaugirard_%C3%A0_Paris.jpg | Un mètre gravé dans le marbre, rue de Vaugirard, à Paris | enchaîné 10] Grâce à nos mesures, on a fabriqué un mètre en platine, le modèle officiel. Pour que chacun puisse vérifier ses règles, on a même installé des mètres en marbre dans les rues de Paris. [image: https://upload.wikimedia.org/wikipedia/commons/b/bc/M%C3%A8tre_%C3%A9talon_%2836%2C_rue_de_Vaugirard%2C_Paris%29.jpg | Le mètre de la rue de Vaugirard, à Paris, encore visible aujourd'hui | enchaîné 10] Le mètre a ensuite été adopté dans presque le monde entier. Ses unités vont de dix en dix : le millimètre, le centimètre, le décimètre, le mètre, et le kilomètre, qui vaut mille mètres. Je suis mort à Paris en 1822. [retour | 5]",
  "realisations": [
   {
    "rid": "metre",
    "nom": "Le mètre",
    "titre": "Je suis le mètre",
    "dates": "depuis 1799",
    "voix": "homme",
    "portrait": {
     "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Le_m%C3%A8tre_en_marbre_de_la_rue_Vaugirard_%C3%A0_Paris.jpg/1280px-Le_m%C3%A8tre_en_marbre_de_la_rue_Vaugirard_%C3%A0_Paris.jpg",
     "leg": "Le mètre étalon en marbre de la rue de Vaugirard, à Paris"
    },
    "texte": "Je suis le mètre. Avant moi, chaque région de France avait ses propres mesures : le pied, la toise, l'aune. On ne s'y retrouvait pas. [image: https://upload.wikimedia.org/wikipedia/commons/b/bc/M%C3%A8tre_%C3%A9talon_%2836%2C_rue_de_Vaugirard%2C_Paris%29.jpg | Le mètre étalon de la rue de Vaugirard, installé pendant la Révolution | 5] Après le grand voyage de Delambre et Méchain, de Dunkerque à Barcelone, ma longueur a été fixée en 1799. Pour que chacun puisse me voir, on a gravé des mètres dans le marbre, sur les murs de Paris. Deux d'entre eux sont encore là. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/BIPM_-_Pavillon_de_Breteuil_-_vue_globale.jpg/1280px-BIPM_-_Pavillon_de_Breteuil_-_vue_globale.jpg | Le pavillon de Breteuil, siège du Bureau international des poids et mesures, près de Paris | enchaîné 10] En 1875, dix-sept pays ont signé à Paris la convention du Mètre. Depuis, je suis gardé près de Paris, au Bureau international des poids et mesures. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Platinum-Iridium_meter_bar.jpg/1280px-Platinum-Iridium_meter_bar.jpg | Le prototype international du mètre, en platine et iridium, 1889 | enchaîné 10] En 1889, on m'a fabriqué en métal précieux, du platine et de l'iridium, pour que je ne bouge jamais. Aujourd'hui, je suis défini par la vitesse de la lumière. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Blue_tape_measure.jpg/1280px-Blue_tape_measure.jpg | Un mètre ruban | enchaîné 10] On se sert de moi presque partout dans le monde, pour mesurer un tissu, une maison, une course ou la distance jusqu'à la Lune. [retour | 5]",
    "questions": [
     {
      "q": "Avant le mètre, quelles mesures est-ce qu'on utilisait en France ?",
      "r": "le pied, la toise, l'aune",
      "f": [
       "le centimètre et le kilomètre",
       "le litre et le gramme"
      ],
      "e": "Chaque région avait ses mesures : <strong>le pied, la toise, l'aune</strong>…"
     },
     {
      "q": "Où est-ce qu'on peut encore voir un mètre étalon de la Révolution ?",
      "r": "sur un mur de Paris, rue de Vaugirard",
      "f": [
       "au sommet de la tour Eiffel",
       "sur la Lune"
      ],
      "e": "Rue de Vaugirard, à Paris, <strong>gravé dans le marbre</strong>."
     }
    ]
   }
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Albrecht Dürer",
  "dates": "1471 – 1528",
  "domaine": "Géométrie, dessin",
  "retenir": "Peintre et graveur, a écrit en 1525 un livre pour apprendre à tracer les figures à la règle et au compas.",
  "voix": "homme",
  "id": "durer",
  "partie": "geometrie",
  "apres": "ce-cercle",
  "titre": "Albrecht Dürer, la règle et le compas",
  "questions": [
   {
    "q": "Avec quels instruments est-ce que Dürer apprenait à tracer les figures ?",
    "r": "un compas et une règle",
    "f": [
     "un pinceau et une gomme",
     "une loupe et une balance"
    ],
    "e": "Dürer traçait les figures avec <strong>un compas et une règle</strong>."
   },
   {
    "q": "Quel instrument sert à tracer un cercle ?",
    "r": "le compas",
    "f": [
     "l'équerre",
     "la règle"
    ],
    "e": "On trace un cercle avec <strong>le compas</strong>."
   },
   {
    "q": "Quel était le métier d'Albrecht Dürer ?",
    "r": "peintre et graveur",
    "f": [
     "boulanger",
     "marin"
    ],
    "e": "Dürer était <strong>peintre et graveur</strong>, et il aimait la géométrie."
   },
   {
    "q": "On plie une figure le long de son axe de symétrie. Qu'est-ce qui se passe ?",
    "r": "les deux moitiés se superposent",
    "f": [
     "la figure disparaît",
     "les deux moitiés sont différentes"
    ],
    "e": "Le long d'un axe de symétrie, <strong>les deux moitiés se superposent</strong> exactement."
   },
   {
    "q": "Dans le carré magique de Dürer, que donnent chaque ligne et chaque colonne ?",
    "r": "la même somme",
    "f": [
     "des sommes différentes",
     "toujours zéro"
    ],
    "e": "Les deux diagonales donnent aussi cette somme. Chez Dürer, elle vaut toujours 34."
   }
  ],
  "cours": [
   1,
   3
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Albrecht_D%C3%BCrer_-_1500_self-portrait_%28High_resolution_and_detail%29.jpg/1280px-Albrecht_D%C3%BCrer_-_1500_self-portrait_%28High_resolution_and_detail%29.jpg",
   "leg": "Autoportrait d'Albrecht Dürer, 1500, Alte Pinakothek, Munich"
  },
  "texte": "Je m'appelle Albrecht Dürer. Je suis né en 1471 à Nuremberg, en Allemagne. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Durer-self-portrait-at-the-age-of-thirteen.jpg/1280px-Durer-self-portrait-at-the-age-of-thirteen.jpg | Autoportrait de Dürer à treize ans, dessin de 1484, Albertina, Vienne | 5] Mon père était orfèvre. Il m'a appris à travailler l'or, mais moi, je voulais dessiner. À treize ans, j'ai fait mon propre portrait, en me regardant dans un miroir. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/N%C3%BCrnberg_D%C3%BCrer-Haus_01.jpg/1280px-N%C3%BCrnberg_D%C3%BCrer-Haus_01.jpg | La maison de Dürer à Nuremberg | enchaîné 10] Je suis devenu peintre et graveur. J'ai voyagé en Italie, où j'ai découvert que les peintres se servaient de la géométrie pour dessiner juste. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Albrecht_D%C3%BCrer_-_Melencolia_I_-_Google_Art_Project_%28427760%29.jpg/1280px-Albrecht_D%C3%BCrer_-_Melencolia_I_-_Google_Art_Project_%28427760%29.jpg | Melencolia I, gravure de Dürer, 1514 | enchaîné 10] Dans mes gravures, j'ai placé des objets de géométrie : un compas, une sphère, un grand solide aux faces taillées, et même un carré magique, où chaque ligne, chaque colonne et chaque diagonale donnent la même somme : trente-quatre. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Duerer_Underweysung_der_Messung_005.jpg/1280px-Duerer_Underweysung_der_Messung_005.jpg | Le livre de Dürer sur la mesure avec le compas et la règle, 1525 | enchaîné 10] En 1525, j'ai écrit un livre pour apprendre aux artisans à tracer des figures avec un compas et une règle : des cercles, des triangles, des carrés, des étoiles. C'était l'un des premiers livres de géométrie écrits en allemand, et non en latin. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Duerer_Underweysung_der_Messung_063.jpg/1280px-Duerer_Underweysung_der_Messung_063.jpg | Des figures tracées au compas, dans le livre de Dürer, 1525 | enchaîné 10] Avec seulement un compas et une règle, on peut tracer des figures magnifiques et bien régulières : des rosaces, des pavages, des hexagones. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/IIllustration_from_D%C3%BCrers_Vier_Bucher_von_Menslicher_Proportion%2C_Nuremberg%2C_1528_MET_DP816818.jpg/1280px-IIllustration_from_D%C3%BCrers_Vier_Bucher_von_Menslicher_Proportion%2C_Nuremberg%2C_1528_MET_DP816818.jpg | Le corps humain mesuré, dans le livre de Dürer sur les proportions, 1528 | enchaîné 10] J'ai aussi mesuré le corps humain. Il a un axe de symétrie : la moitié gauche et la moitié droite se ressemblent, comme dans un miroir. [image: https://upload.wikimedia.org/wikipedia/commons/1/1a/D%C3%BCrer_-_Man_Drawing_a_Lute.jpg | Un appareil pour dessiner en perspective, gravure de Dürer, 1525 | enchaîné 10] J'ai même montré comment dessiner un objet en relief sur une feuille plate, grâce à un cadre et à un fil tendu. Je suis mort à Nuremberg en 1528. [retour | 5]"
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Gaspard Monge",
  "dates": "1746 – 1818",
  "domaine": "Géométrie",
  "retenir": "A inventé la géométrie descriptive : dessiner un objet en vue de face et en vue de dessus ; a fondé l'École polytechnique.",
  "voix": "homme",
  "id": "monge",
  "partie": "geometrie",
  "apres": "ce-solides",
  "titre": "Gaspard Monge dessine les solides",
  "questions": [
   {
    "q": "Quelle méthode est-ce que Gaspard Monge a inventée ?",
    "r": "dessiner un objet vu de face et vu de dessus",
    "f": [
     "compter avec des jetons",
     "mesurer le tour de la Terre"
    ],
    "e": "Monge dessinait les objets <strong>vus de face et vus de dessus</strong> : c'est la géométrie descriptive."
   },
   {
    "q": "Combien de faces a un cube ?",
    "r": 6,
    "u": "faces",
    "e": "Un cube a <strong>6 faces</strong>, toutes des carrés."
   },
   {
    "q": "Quelle grande école est-ce que Monge a fondée ?",
    "r": "l'École polytechnique",
    "f": [
     "la Sorbonne",
     "l'école maternelle"
    ],
    "e": "Monge a fondé <strong>l'École polytechnique</strong>, pour former les ingénieurs."
   },
   {
    "q": "Qu'a dessiné Monge à seize ans ?",
    "r": "le plan de sa ville",
    "f": [
     "un château fort",
     "une carte du ciel"
    ],
    "e": "À seize ans, il a dessiné <strong>le plan de Beaune</strong>, sa ville."
   },
   {
    "q": "Comment nommer un solide dont les 6 faces sont des carrés ?",
    "r": "un cube",
    "f": [
     "une pyramide",
     "un cylindre"
    ],
    "e": "Un solide à 6 faces carrées est <strong>un cube</strong>."
   }
  ],
  "cours": [
   1,
   4
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Jean-Baptiste_Mauzaisse_%E2%80%93_Gaspard_Monge%2C_Comte_de_Peluse_%281746-1818%29_Ch%C3%A2teau_de_Versailles.png/1280px-Jean-Baptiste_Mauzaisse_%E2%80%93_Gaspard_Monge%2C_Comte_de_Peluse_%281746-1818%29_Ch%C3%A2teau_de_Versailles.png",
   "leg": "Gaspard Monge, portrait par Jean-Baptiste Mauzaisse, château de Versailles"
  },
  "texte": "Je m'appelle Gaspard Monge. Je suis né en 1746 à Beaune, en Bourgogne. Mon père était marchand. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Place_Monge%2C_Beaune_-_statue_of_Gaspard_Monge_%2834825505793%29.jpg/1280px-Place_Monge%2C_Beaune_-_statue_of_Gaspard_Monge_%2834825505793%29.jpg | La statue de Gaspard Monge à Beaune, sa ville natale | 5] Enfant, j'adorais fabriquer et dessiner. À seize ans, j'ai dessiné un grand plan de ma ville, en mesurant tout moi-même. Ce plan a été remarqué, et on m'a fait entrer à l'École du génie de Mézières, qui formait les officiers ingénieurs. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/EcoleGenieMezieresDetail.jpg/1280px-EcoleGenieMezieresDetail.jpg | L'ancienne École du génie de Mézières, dans les Ardennes | enchaîné 10] Les ingénieurs devaient représenter des forteresses, des murs et des bâtiments en relief, sur des feuilles toutes plates. C'était difficile, et les calculs étaient très longs. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Monge_-_G%C3%A9om%C3%A9trie_descriptive%2C_1799.djvu/page163-1280px-Monge_-_G%C3%A9om%C3%A9trie_descriptive%2C_1799.djvu.jpg | Une planche du livre de Monge, Géométrie descriptive, 1799 | enchaîné 10] J'ai trouvé une méthode : on dessine l'objet vu de face, et vu de dessus, l'un au-dessous de l'autre. Avec ces deux vues, on connaît toutes les mesures du solide. C'est la géométrie descriptive. Pendant longtemps, elle est restée un secret de l'armée ! [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Entr%C3%A9e_Ecole_polytechnique.JPG/1280px-Entr%C3%A9e_Ecole_polytechnique.JPG | L'ancienne entrée de l'École polytechnique, à Paris | enchaîné 10] Pendant la Révolution, j'ai fondé avec d'autres savants l'École polytechnique, pour former les ingénieurs. J'y ai enseigné ma méthode à des centaines d'élèves. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Gaspard_Monge_par_Andr%C3%A9_Dutertre.jpg/1280px-Gaspard_Monge_par_Andr%C3%A9_Dutertre.jpg | Gaspard Monge pendant l'expédition d'Égypte, dessin d'André Dutertre | enchaîné 10] J'ai accompagné le général Bonaparte en Égypte, avec de nombreux savants, pour étudier ce pays et ses monuments. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Tombeau_de_Gaspard_Monge_%281746%E2%80%931818%29_2.jpg/1280px-Tombeau_de_Gaspard_Monge_%281746%E2%80%931818%29_2.jpg | Le tombeau de Gaspard Monge, au Panthéon, à Paris | enchaîné 10] Je suis mort à Paris en 1818. Aujourd'hui encore, les architectes et les ingénieurs dessinent leurs objets en vue de face et en vue de dessus. [retour | 5]",
  "realisations": [
   {
    "rid": "dessintechnique",
    "nom": "Le dessin technique",
    "titre": "Je suis le dessin technique",
    "dates": "depuis 1795",
    "voix": "homme",
    "portrait": {
     "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Seattle_-_University_Bridge_blueprint%2C_1915_%2849781358396%29.jpg/1280px-Seattle_-_University_Bridge_blueprint%2C_1915_%2849781358396%29.jpg",
     "leg": "Le plan d'un pont, à Seattle, en 1915"
    },
    "texte": "Je suis le dessin technique, le langage des ingénieurs. Avec moi, on peut fabriquer un objet sans l'avoir jamais vu. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Monge_-_G%C3%A9om%C3%A9trie_descriptive%2C_1799.djvu/page163-1280px-Monge_-_G%C3%A9om%C3%A9trie_descriptive%2C_1799.djvu.jpg | Une planche de la Géométrie descriptive de Gaspard Monge, 1799 | 5] C'est Gaspard Monge qui m'a inventé : il a montré comment dessiner un objet en vue de face, en vue de dessus et en vue de côté, pour connaître exactement toutes ses mesures. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Seattle_-_University_Bridge_blueprint%2C_1915_%2849781358396%29.jpg/1280px-Seattle_-_University_Bridge_blueprint%2C_1915_%2849781358396%29.jpg | Le plan d'un pont, tiré en bleu, 1915 | enchaîné 10] Pendant deux siècles, on m'a tracé à la main, à la règle et au compas, sur de grandes feuilles. On copiait ces plans sur du papier bleu. Grâce à moi, on a construit des ponts, des machines et des bateaux. [image: https://upload.wikimedia.org/wikipedia/commons/6/66/FreeCAD_PartDesign_Pad.png | Une pièce dessinée en trois dimensions sur un ordinateur | enchaîné 10] Aujourd'hui, je suis dessiné sur ordinateur, en trois dimensions. On peut faire tourner l'objet à l'écran, le regarder de face, de dessus, de côté, comme le voulait Monge. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/3D_Printing.jpg/1280px-3D_Printing.jpg | Une imprimante 3D | enchaîné 10] Et même, on peut m'envoyer à une imprimante 3D, qui fabrique l'objet couche par couche. [retour | 5]",
    "questions": [
     {
      "q": "Comment est-ce que Monge dessinait un objet ?",
      "r": "en vue de face, de dessus et de côté",
      "f": [
       "seulement de face",
       "en couleurs"
      ],
      "e": "Plusieurs <strong>vues</strong> : de face, de dessus, de côté."
     },
     {
      "q": "Comment est-ce que les ingénieurs dessinent souvent aujourd'hui ?",
      "r": "sur ordinateur, en trois dimensions",
      "f": [
       "sur du sable",
       "avec de la craie"
      ],
      "e": "Sur <strong>ordinateur, en 3D</strong>."
     }
    ]
   }
  ]
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Gerbert d'Aurillac",
  "dates": "vers 945 – 1003",
  "domaine": "Calcul",
  "retenir": "A utilisé un abaque à jetons marqués de chiffres arabes pour calculer ; devenu pape sous le nom de Sylvestre II en 999.",
  "voix": "homme",
  "id": "gerbert",
  "partie": "nombres",
  "apres": "cm-grands",
  "titre": "Gerbert d'Aurillac, l'abaque et les chiffres",
  "questions": [
   {
    "q": "Quel instrument de calcul est-ce que Gerbert a fait connaître en Europe ?",
    "r": "l'abaque",
    "f": [
     "la calculatrice",
     "la règle graduée"
    ],
    "e": "Gerbert a fait connaître <strong>l'abaque</strong> : une table à colonnes où l'on pose des jetons marqués de chiffres."
   },
   {
    "q": "Sur l'abaque, à quoi correspond chaque colonne ?",
    "r": "à un rang : unités, dizaines, centaines…",
    "f": [
     "à une couleur",
     "à un jour de la semaine"
    ],
    "e": "Chaque colonne est <strong>un rang</strong> : unités, dizaines, centaines, milliers… C'est la même idée que dans notre façon d'écrire les nombres."
   },
   {
    "q": "Où est-ce que Gerbert a étudié les mathématiques des savants arabes ?",
    "r": "en Catalogne",
    "f": [
     "en Angleterre",
     "en Russie"
    ],
    "e": "Gerbert a étudié <strong>en Catalogne</strong>, au nord de l'Espagne, où l'on traduisait les livres des savants arabes."
   },
   {
    "q": "Sous quel nom est-ce que Gerbert est devenu pape ?",
    "r": "Sylvestre II",
    "f": [
     "Grégoire Ier",
     "Jean XXIII"
    ],
    "e": "Gerbert est devenu pape sous le nom de <strong>Sylvestre II</strong>, en 999."
   },
   {
    "q": "Dans un nombre, que vaut le chiffre placé au rang des milliers ?",
    "r": "autant de fois 1 000",
    "f": [
     "autant de fois 100",
     "autant de fois 10"
    ],
    "e": "Un chiffre au rang des milliers vaut <strong>autant de fois 1 000</strong> : dans 7 245, le 7 vaut 7 000."
   }
  ],
  "cours": [
   1,
   4
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Aurillac_statue_Pape_Gerbert.jpg/1280px-Aurillac_statue_Pape_Gerbert.jpg",
   "leg": "La statue de Gerbert à Aurillac, par David d'Angers, 1851 (on ne connaît pas son visage)"
  },
  "texte": "Je m'appelle Gerbert. Je suis né en Auvergne, il y a plus de mille ans, dans une famille modeste. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Saint_Gerald_abbey_church_of_Aurillac_16.jpg/1280px-Saint_Gerald_abbey_church_of_Aurillac_16.jpg | L'église de l'abbaye Saint-Géraud, à Aurillac | 5] Enfant, je suis entré à l'abbaye d'Aurillac. Les moines m'ont appris à lire et à écrire le latin. J'étais un élève si doué que l'abbé a voulu que j'aille étudier plus loin. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Monestir_de_Santa_Maria_de_Ripoll_%282%29.JPG/1280px-Monestir_de_Santa_Maria_de_Ripoll_%282%29.JPG | Le monastère de Ripoll, en Catalogne | enchaîné 10] Je suis parti en Catalogne, au nord de l'Espagne. Dans les monastères de ce pays, on lisait des livres de savants arabes, traduits en latin. J'y ai étudié les mathématiques et l'astronomie. [image: https://upload.wikimedia.org/wikipedia/commons/5/50/%C3%80bac_de_Gerbert.png | Une partie de l'abaque de Gerbert, avec nos chiffres d'aujourd'hui | enchaîné 10] J'ai fait connaître en Europe un instrument pour calculer : l'abaque. C'est une table partagée en colonnes : les unités, les dizaines, les centaines, les milliers, et ainsi de suite. Dans chaque colonne, on pose un jeton marqué d'un chiffre, de un à neuf. Une colonne vide joue le rôle du zéro. On calcule ainsi de très grands nombres, sans se perdre. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Facade_de_la_Cath%C3%A9drale_de_Reims_-_Parvis.jpg/1280px-Facade_de_la_Cath%C3%A9drale_de_Reims_-_Parvis.jpg | La cathédrale de Reims, reconstruite deux siècles après Gerbert | enchaîné 10] J'ai enseigné pendant des années à l'école de la cathédrale de Reims. Des élèves venaient de loin pour suivre mes leçons. Pour leur expliquer le ciel, j'ai construit des sphères qui montraient le mouvement des étoiles et des planètes. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Pope_Sylvester_II_%28Gerbert_d%27Aurillac%29_-_De_geometria.jpg/1280px-Pope_Sylvester_II_%28Gerbert_d%27Aurillac%29_-_De_geometria.jpg | Un traité de géométrie attribué à Gerbert, copié au XIIe siècle | enchaîné 10] J'ai écrit des leçons sur le calcul et sur la géométrie, que les moines ont recopiées pendant des siècles. Je suis devenu le maître du jeune empereur Otton, puis archevêque de Reims, puis de Ravenne, en Italie. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/San_giovanni_in_laterano%2C_interno%2C_navata_interna_dx%2C_cenotafio_di_silvestro_II%2C_m._1003%2C_01.jpg/1280px-San_giovanni_in_laterano%2C_interno%2C_navata_interna_dx%2C_cenotafio_di_silvestro_II%2C_m._1003%2C_01.jpg | Le monument de Sylvestre II, basilique Saint-Jean-de-Latran, Rome | enchaîné 10] En neuf cent quatre-vingt-dix-neuf, je suis devenu pape, sous le nom de Sylvestre II. J'ai été le premier pape français. Je suis mort à Rome en l'an mille trois. [retour | 5]"
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Simon Stevin",
  "dates": "1548 – 1620",
  "domaine": "Calcul",
  "retenir": "Dans La Disme (1585), a montré comment écrire et calculer avec les nombres à virgule.",
  "voix": "homme",
  "id": "stevin",
  "partie": "nombres",
  "apres": "cm-dec",
  "titre": "Simon Stevin et les nombres à virgule",
  "questions": [
   {
    "q": "Comment s'appelle le livre où Simon Stevin explique les nombres décimaux ?",
    "r": "La Disme",
    "f": [
     "Le Liber abaci",
     "Les Éléments"
    ],
    "e": "C'est <strong>La Disme</strong> (De Thiende en néerlandais), publiée en 1585."
   },
   {
    "q": "Dans un nombre décimal, comment nommer le premier chiffre après la virgule ?",
    "r": "les dixièmes",
    "f": [
     "les centièmes",
     "les dizaines"
    ],
    "e": "Juste après la virgule viennent <strong>les dixièmes</strong>, puis les centièmes, puis les millièmes."
   },
   {
    "q": "Qu'a construit Simon Stevin pour le prince Maurice ?",
    "r": "un char à voile",
    "f": [
     "une fusée",
     "un sous-marin"
    ],
    "e": "Stevin a construit <strong>un char à voile</strong>, poussé par le vent sur la plage."
   },
   {
    "q": "Comment est-ce que Stevin a proposé de compter les mesures et les monnaies ?",
    "r": "par dix",
    "f": [
     "par douze",
     "par soixante"
    ],
    "e": "Stevin voulait tout compter <strong>par dix</strong> : c'est le principe du système métrique."
   },
   {
    "q": "Dans quelle ville est-ce que Simon Stevin est né ?",
    "r": "à Bruges",
    "f": [
     "à Paris",
     "à Rome"
    ],
    "e": "Simon Stevin est né <strong>à Bruges</strong>, en Flandre (aujourd'hui en Belgique)."
   }
  ],
  "cours": [
   1,
   3
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Simon-stevin.jpeg/1280px-Simon-stevin.jpeg",
   "leg": "Simon Stevin, portrait anonyme du XVIIe siècle, université de Leyde"
  },
  "texte": "Je m'appelle Simon Stevin. Je suis né à Bruges, en Flandre, au milieu du seizième siècle. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Standbeeld_van_Simon_Stevin_door_Louis_Eug%C3%A8ne_Simonis_%281810-1893%29_-_Simon_Stevinplein%2C_Brugge.jpg/1280px-Standbeeld_van_Simon_Stevin_door_Louis_Eug%C3%A8ne_Simonis_%281810-1893%29_-_Simon_Stevinplein%2C_Brugge.jpg | La statue de Simon Stevin à Bruges, sur la place qui porte son nom | 5] J'ai d'abord travaillé dans le commerce, à Anvers : je tenais les comptes d'un marchand. Puis j'ai travaillé aux impôts, à Bruges. Tous ces calculs d'argent m'ont donné des idées. [image: https://upload.wikimedia.org/wikipedia/commons/f/f3/Leiden_1610.jpg | La bibliothèque de l'université de Leyde, gravure de 1610 | enchaîné 10] Je suis parti vivre aux Pays-Bas, à Leyde, où j'ai étudié à l'université. [image: https://upload.wikimedia.org/wikipedia/commons/b/bb/De_Thiende_%28title_page%29.jpg | De Thiende, le petit livre de Simon Stevin, 1585 | enchaîné 10] En 1585, j'ai publié un petit livre en néerlandais, *De Thiende*, que j'ai aussi traduit en français : *La Disme*. J'y ai expliqué comment écrire et calculer avec les nombres décimaux, ceux qui ont des chiffres après la virgule : les dixièmes, les centièmes, les millièmes. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Stevin-Thiende-page13.jpg/1280px-Stevin-Thiende-page13.jpg | Une page de De Thiende, 1585 | enchaîné 10] Je n'utilisais pas encore la virgule : je notais le rang de chaque chiffre avec un petit numéro entouré d'un cercle. Mais l'idée était là : avec les nombres décimaux, on calcule comme avec les nombres entiers, sans se battre avec les fractions. J'ai même proposé que les mesures, les poids et les pièces de monnaie soient tous comptés par dix. C'est ce que la France a fait deux siècles plus tard, avec le système métrique. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/De_zeilwagen_van_Simon_Stevin%2C_1602%2C_RP-P-OB-80.577.jpg/1280px-De_zeilwagen_van_Simon_Stevin%2C_1602%2C_RP-P-OB-80.577.jpg | Le char à voile de Simon Stevin, gravure du XVIIe siècle | enchaîné 10] Je suis devenu l'ingénieur et le professeur du prince Maurice de Nassau. J'ai construit des écluses, des moulins et des fortifications. En 1600, j'ai même construit un char à voile : poussé par le vent, il a filé sur la plage avec le prince et ses invités, plus vite que des chevaux au galop ! [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Clootcrans.jpg/1280px-Clootcrans.jpg | Le « collier de boules » de Stevin, sculpté sur sa statue à Bruges | enchaîné 10] J'ai aussi étudié les forces, avec un collier de boules posé sur deux pentes. Il ne peut pas se mettre à tourner tout seul, sinon il tournerait sans fin ! J'en ai tiré la règle des pentes. J'en étais si fier que j'ai mis ce dessin sur la première page de mon livre. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Raamstraat_47%2C_Den_Haag%2C_gevelsteen_Simon_Stevin.jpg/1280px-Raamstraat_47%2C_Den_Haag%2C_gevelsteen_Simon_Stevin.jpg | La plaque en l'honneur de Simon Stevin, sur sa maison de La Haye | enchaîné 10] Je suis mort aux Pays-Bas en 1620. [retour | 5]"
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Archimède",
  "dates": "vers 287 – 212 av. J.-C.",
  "domaine": "Géométrie, mécanique",
  "retenir": "A encadré π entre 3 + 10/71 et 3 + 1/7 ; a calculé des aires et des volumes.",
  "voix": "homme",
  "id": "archimede",
  "partie": "grandeurs",
  "apres": "cm-vol",
  "titre": "Archimède, Eurêka et les volumes",
  "questions": [
   {
    "q": "Qu'a crié Archimède dans son bain ?",
    "r": "Eurêka !",
    "f": [
     "Bravo !",
     "Hourra !"
    ],
    "e": "Archimède a crié <strong>« Eurêka ! »</strong>, ce qui veut dire « J'ai trouvé ! »."
   },
   {
    "q": "Que devait vérifier Archimède pour le roi Hiéron ?",
    "r": "si sa couronne était en or pur",
    "f": [
     "si son palais était solide",
     "si ses soldats étaient nombreux"
    ],
    "e": "Il devait vérifier <strong>si la couronne était en or pur</strong>, sans argent mélangé."
   },
   {
    "q": "Avec quel outil est-ce qu'on peut soulever de très lourdes charges ?",
    "r": "un levier",
    "f": [
     "une loupe",
     "un compas"
    ],
    "e": "Avec <strong>un levier</strong> assez long et un point d'appui, on soulève des charges énormes."
   },
   {
    "q": "Dans quelle île est-ce qu'Archimède vivait ?",
    "r": "en Sicile",
    "f": [
     "en Corse",
     "en Crète"
    ],
    "e": "Archimède vivait à Syracuse, <strong>en Sicile</strong>."
   },
   {
    "q": "Un objet plongé dans l'eau fait monter l'eau. De combien ?",
    "r": "son volume",
    "f": [
     "sa couleur",
     "sa longueur"
    ],
    "e": "L'eau monte d'autant que <strong>le volume</strong> de l'objet : c'est une façon de mesurer un volume."
   },
   {
    "q": "Combien mesure à peu près le tour d'un cercle ?",
    "r": "un peu plus de 3 fois son diamètre",
    "f": [
     "2 fois son diamètre",
     "10 fois son diamètre"
    ],
    "e": "Le tour d'un cercle mesure <strong>un peu plus de 3 fois son diamètre</strong> : c'est le nombre pi, environ 3,14."
   }
  ],
  "cours": [
   4,
   5
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Domenico-Fetti_Archimedes_1620.jpg/1280px-Domenico-Fetti_Archimedes_1620.jpg",
   "leg": "Archimède imaginé par Domenico Fetti, 1620 (on ne connaît pas son visage)"
  },
  "texte": "Je m'appelle Archimède. Je suis né à Syracuse, en Sicile, il y a plus de deux mille deux cents ans. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Lungomare_di_Levante_Ortigia._Syracuse%2C_Italy.jpg/1280px-Lungomare_di_Levante_Ortigia._Syracuse%2C_Italy.jpg | Syracuse, en Sicile, aujourd'hui | 5] Syracuse était alors une grande ville grecque. Mon père était astronome. Toute ma vie, j'ai écrit aux savants d'Alexandrie, en Égypte, pour leur envoyer mes découvertes. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Syrakosai_-_king_Hieron_II_-_274-216_BC_-_bronze_coin_-_head_of_Hieron_II_-_rider_-_M%C3%BCnchen_SMS_-_01_%28cropped%29.jpg/1280px-Syrakosai_-_king_Hieron_II_-_274-216_BC_-_bronze_coin_-_head_of_Hieron_II_-_rider_-_M%C3%BCnchen_SMS_-_01_%28cropped%29.jpg | Une pièce de monnaie de Hiéron II, roi de Syracuse | enchaîné 10] Un jour, le roi de Syracuse, Hiéron, m'a demandé de vérifier sa nouvelle couronne : était-elle en or pur, ou l'orfèvre avait-il mélangé de l'argent à l'or ? [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Archimede_bain.jpg/1280px-Archimede_bain.jpg | Archimède dans son bain, gravure sur bois du XVIe siècle | enchaîné 10] En entrant dans mon bain, j'ai vu l'eau monter. J'ai compris ! Un objet plongé dans l'eau fait monter l'eau d'autant que son volume. Je pouvais donc comparer le volume de la couronne à celui d'un morceau d'or pur du même poids. J'étais si heureux que je me suis écrié « Eurêka ! », ce qui veut dire « J'ai trouvé ! ». [image: https://upload.wikimedia.org/wikipedia/commons/5/51/Archimedes_lever_%28Small%29.jpg | Archimède soulève la Terre avec un levier, gravure de 1824 | enchaîné 10] J'ai étudié les leviers. Avec un levier assez long, on peut soulever des charges énormes. J'ai dit : « Donnez-moi un point d'appui, et je soulèverai le monde ! » [image: https://upload.wikimedia.org/wikipedia/commons/7/71/Illustration_of_the_ancient_water_pump_%28Archimedes%27_screw%29.jpg | La vis d'Archimède, qui fait monter l'eau | enchaîné 10] J'ai aussi fait connaître une grande vis enfermée dans un tube : quand on la tourne, elle fait monter l'eau. On l'appelle la vis d'Archimède, et on s'en sert encore aujourd'hui. [image: https://upload.wikimedia.org/wikipedia/commons/9/9b/Archimedes_Palimpsest.jpg | Une page d'un livre d'Archimède, recopiée au Moyen Âge | enchaîné 10] Mais ma vraie passion, c'étaient les mathématiques. J'ai calculé l'aire et le volume de nombreuses figures. J'ai montré que le tour d'un cercle mesure un peu plus de trois fois son diamètre : c'est le nombre que l'on appelle aujourd'hui pi. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Parigi_griffe.jpg/1280px-Parigi_griffe.jpg | La « main de fer » d'Archimède contre les navires romains, peinture de Giulio Parigi | enchaîné 10] Quand les Romains ont attaqué Syracuse, j'ai inventé des machines pour défendre la ville : des catapultes, et une grue géante qui agrippait les navires ennemis et les renversait. [image: https://upload.wikimedia.org/wikipedia/commons/f/f3/Death_of_Archimedes_%281815%29_by_Thomas_Degeorge.png | La mort d'Archimède, tableau de Thomas Degeorge, 1815 | enchaîné 10] Après deux ans de siège, les Romains sont entrés dans la ville, et j'ai été tué par un soldat romain. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Cicero_Discovering_the_Tomb_of_Archimedes_by_Benjamin_West.jpeg/1280px-Cicero_Discovering_the_Tomb_of_Archimedes_by_Benjamin_West.jpeg | Cicéron retrouve le tombeau d'Archimède, tableau de Benjamin West, 1804 | enchaîné 10] Sur mon tombeau, j'avais demandé que l'on sculpte une sphère dans un cylindre : c'était la découverte dont j'étais le plus fier. [retour | 5]",
  "realisations": [
   {
    "rid": "visarchimede",
    "nom": "La vis d'Archimède",
    "titre": "Je suis la vis d'Archimède",
    "dates": "depuis l'Antiquité",
    "voix": "femme",
    "portrait": {
     "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/IMG_1729_Gemaal_met_schroef_van_Archimedes_bij_Kinderdijk.JPG/1280px-IMG_1729_Gemaal_met_schroef_van_Archimedes_bij_Kinderdijk.JPG",
     "leg": "Une vis d'Archimède moderne, dans une station de pompage de Kinderdijk, aux Pays-Bas"
    },
    "texte": "Je suis la vis d'Archimède. J'ai plus de deux mille ans, et je travaille encore. [image: https://upload.wikimedia.org/wikipedia/commons/7/71/Illustration_of_the_ancient_water_pump_%28Archimedes%27_screw%29.jpg | Une vis d'Archimède, dessin ancien | 5] Je suis un grand tube incliné avec, à l'intérieur, une hélice. Quand on me fait tourner, l'eau monte d'un pas à chaque tour, du bas vers le haut. Pendant des siècles, on m'a tournée à la main pour arroser les champs, en Égypte et autour de la Méditerranée. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/IMG_1729_Gemaal_met_schroef_van_Archimedes_bij_Kinderdijk.JPG/1280px-IMG_1729_Gemaal_met_schroef_van_Archimedes_bij_Kinderdijk.JPG | Une vis d'Archimède dans une station de pompage, aux Pays-Bas | enchaîné 10] Aujourd'hui, aux Pays-Bas, où une grande partie du pays est plus basse que la mer, de gigantesques vis d'Archimède pompent l'eau pour garder les terres au sec. [image: https://upload.wikimedia.org/wikipedia/commons/d/dd/Archimedes_screws%2C_Princes_Drive_sewage_pumping_station%2C_Leamington_-_geograph.org.uk_-_5642638.jpg | Des vis d'Archimède dans une station d'épuration, en Angleterre | enchaîné 10] Je travaille aussi dans les stations d'épuration, où je fais monter les eaux usées pour qu'on les nettoie. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Archimedean_Screw_Hydropower_-_geograph.org.uk_-_7110720.jpg/1280px-Archimedean_Screw_Hydropower_-_geograph.org.uk_-_7110720.jpg | Une vis d'Archimède qui fabrique de l'électricité, en Angleterre | enchaîné 10] Et maintenant, on me fait aussi tourner à l'envers : l'eau de la rivière descend en me faisant tourner, et je produis de l'électricité. [retour | 5]",
    "questions": [
     {
      "q": "À quoi sert la vis d'Archimède ?",
      "r": "à faire monter l'eau",
      "f": [
       "à visser des planches",
       "à mesurer la pluie"
      ],
      "e": "Elle fait <strong>monter l'eau</strong> d'un pas à chaque tour."
     },
     {
      "q": "Où est-ce qu'on utilise encore de grandes vis d'Archimède ?",
      "r": "aux Pays-Bas, pour pomper l'eau",
      "f": [
       "dans les avions",
       "dans les téléphones"
      ],
      "e": "Aux <strong>Pays-Bas</strong>, pour garder les terres au sec."
     }
    ]
   }
  ]
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Ératosthène",
  "dates": "vers 276 – vers 194 av. J.-C.",
  "domaine": "Géographie, mesure",
  "retenir": "A calculé le tour de la Terre en comparant les ombres à Syène et à Alexandrie.",
  "voix": "homme",
  "id": "eratosthene",
  "partie": "grandeurs",
  "apres": "cm-angle",
  "titre": "Ératosthène mesure le tour de la Terre",
  "questions": [
   {
    "q": "Qu'a mesuré Ératosthène ?",
    "r": "le tour de la Terre",
    "f": [
     "la hauteur d'une pyramide",
     "la distance de la Lune"
    ],
    "e": "Ératosthène a mesuré <strong>le tour de la Terre</strong>, sans quitter l'Égypte."
   },
   {
    "q": "Qu'est-ce qu'il a observé à Alexandrie pour faire son calcul ?",
    "r": "l'ombre d'un bâton au soleil",
    "f": [
     "les étoiles avec une lunette",
     "la hauteur des vagues"
    ],
    "e": "Il a mesuré <strong>l'ombre d'un bâton</strong> et l'angle des rayons du Soleil."
   },
   {
    "q": "Quelle célèbre bibliothèque dirigeait Ératosthène ?",
    "r": "celle d'Alexandrie",
    "f": [
     "celle de Rome",
     "celle d'Athènes"
    ],
    "e": "Ératosthène dirigeait <strong>la bibliothèque d'Alexandrie</strong>, en Égypte."
   },
   {
    "q": "L'angle mesuré était un cinquantième de tour. Le tour de la Terre vaut donc combien de fois la distance entre les deux villes ?",
    "v": "L'angle mesuré était un cinquantième de tour. Le tour de la Terre vaut donc combien de fois la distance entre les deux villes ?",
    "r": 50,
    "u": "fois",
    "e": "Un cinquantième de tour : le tour complet vaut <strong>50 fois</strong> la distance entre Syène et Alexandrie."
   },
   {
    "q": "Combien mesure à peu près le tour de la Terre ?",
    "r": "40 000 km",
    "f": [
     "4 000 km",
     "400 000 km"
    ],
    "e": "Le tour de la Terre mesure environ <strong>40 000 km</strong>."
   }
  ],
  "cours": [
   1,
   4
  ],
  "portrait": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Eratosthenes_Teaching_in_Alexandria_%28Bernardo_Strozzi%2C_Montreal%29.jpg",
   "leg": "Ératosthène enseignant à Alexandrie, tableau de Bernardo Strozzi, 1635 (on ne connaît pas son visage)"
  },
  "texte": "Je m'appelle Ératosthène. Je suis né à Cyrène, une ville grecque d'Afrique du Nord, il y a plus de deux mille deux cents ans. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Ancient_Glory_of_Cyrene-libya.jpg/1280px-Ancient_Glory_of_Cyrene-libya.jpg | Les ruines de Cyrène, en Libye | 5] Aujourd'hui, ma ville est en Libye. Jeune homme, je suis parti étudier à Athènes, en Grèce. [image: https://upload.wikimedia.org/wikipedia/commons/6/64/Ancientlibraryalex.jpg | La bibliothèque d'Alexandrie, imaginée par un graveur du XIXe siècle | enchaîné 10] Puis le roi d'Égypte, Ptolémée, m'a appelé à Alexandrie pour diriger la plus grande bibliothèque du monde. Elle contenait des milliers de rouleaux, venus de tous les pays connus. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Aswan_Nile_R03.jpg/1280px-Aswan_Nile_R03.jpg | Le Nil à Assouan, l'ancienne Syène | enchaîné 10] J'ai lu qu'à Syène, une ville du sud de l'Égypte, le jour le plus long de l'année, à midi, le Soleil éclaire le fond des puits. Les objets n'y ont pas d'ombre : le Soleil est juste au-dessus des têtes. [image: https://upload.wikimedia.org/wikipedia/commons/e/e0/Eratosthene_mesure_terre.png | Le calcul d'Ératosthène : les rayons du Soleil à Syène et à Alexandrie | enchaîné 10] Le même jour, à la même heure, à Alexandrie, un bâton planté bien droit faisait une petite ombre. J'ai mesuré l'angle des rayons du Soleil : un cinquantième de tour. Comme la Terre est ronde, la distance entre Syène et Alexandrie représente donc un cinquantième du tour de la Terre. [image: https://upload.wikimedia.org/wikipedia/commons/9/98/Eratosthenes.png | Les rayons du Soleil arrivent parallèles sur la Terre ronde | enchaîné 10] Entre les deux villes, il y avait cinq mille stades, une mesure de longueur de mon époque. Cinquante fois cinq mille, cela fait deux cent cinquante mille stades : c'est le tour de la Terre ! Mon résultat était très proche de la vraie mesure, environ quarante mille kilomètres. Et je n'avais pas quitté l'Égypte ! [image: https://upload.wikimedia.org/wikipedia/commons/b/b9/Sieve_of_Eratosthenes_animation.gif | Le crible d'Ératosthène : on barre les multiples, il reste les nombres premiers | enchaîné 10] En mathématiques, j'ai trouvé une méthode pour repérer les nombres premiers : on écrit les nombres, puis on barre les multiples de 2, de 3, de 5, de 7. Ceux qui restent sont les nombres premiers. On l'appelle le crible d'Ératosthène. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Mappa_di_Eratostene.jpg/1280px-Mappa_di_Eratostene.jpg | Le monde connu selon Ératosthène, reconstitution de 1883 | enchaîné 10] J'ai aussi dessiné une carte du monde connu, avec des lignes pour se repérer, et j'ai inventé le mot « géographie ». Je suis mort à Alexandrie, à plus de quatre-vingts ans. [retour | 5]"
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Platon",
  "dates": "vers 428 – vers 348 av. J.-C.",
  "domaine": "Géométrie, philosophie",
  "retenir": "Philosophe grec, a fondé l'Académie, une école où l'on étudiait la géométrie ; les cinq solides réguliers portent son nom.",
  "voix": "homme",
  "id": "platon",
  "partie": "geometrie",
  "apres": "cm-solides",
  "titre": "Platon et les solides parfaits",
  "questions": [
   {
    "q": "Combien est-ce qu'un cube a de faces ?",
    "r": "6",
    "f": [
     "4",
     "8"
    ],
    "e": "Un cube a <strong>6 faces</strong> carrées."
   },
   {
    "q": "Combien est-ce qu'un cube a d'arêtes ?",
    "r": "12",
    "f": [
     "6",
     "8"
    ],
    "e": "Un cube a <strong>12 arêtes</strong> et 8 sommets."
   },
   {
    "q": "Comment s'appelait l'école fondée par Platon ?",
    "r": "l'Académie",
    "f": [
     "le Lycée",
     "la Sorbonne"
    ],
    "e": "C'est <strong>l'Académie</strong>, dans un jardin d'Athènes."
   },
   {
    "q": "Combien est-ce qu'il y a de solides de Platon ?",
    "r": "5",
    "f": [
     "3",
     "12"
    ],
    "e": "Il y a <strong>5</strong> solides de Platon."
   },
   {
    "q": "Qui était le maître de Platon ?",
    "r": "Socrate",
    "f": [
     "Archimède",
     "Pythagore"
    ],
    "e": "Son maître était <strong>Socrate</strong>."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Plato_Silanion_Musei_Capitolini_MC1377.jpg/1280px-Plato_Silanion_Musei_Capitolini_MC1377.jpg",
   "leg": "Platon, copie romaine d'un portrait sculpté de son vivant par Silanion, musées du Capitole, Rome"
  },
  "texte": "Je m'appelle Platon. Je suis né à Athènes, en Grèce, il y a près de deux mille quatre cents ans. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/20101024_Acropolis_panoramic_view_from_Areopagus_hill_Athens_Greece.jpg/1280px-20101024_Acropolis_panoramic_view_from_Areopagus_hill_Athens_Greece.jpg | L'Acropole d'Athènes aujourd'hui | 5] Athènes était une grande cité, avec ses temples sur la colline de l'Acropole. Jeune homme, j'ai suivi les leçons d'un sage, Socrate, qui posait sans cesse des questions pour faire réfléchir. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Socrate_du_Louvre.jpg/1280px-Socrate_du_Louvre.jpg | Socrate, le maître de Platon, buste romain du musée du Louvre | enchaîné 10] J'ai écrit des livres où Socrate discute avec ses amis : on les appelle des dialogues. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Plato%27s_Academy_mosaic_from_Pompeii.jpg/1280px-Plato%27s_Academy_mosaic_from_Pompeii.jpg | Des philosophes réunis autour d'une sphère, mosaïque de Pompéi qui représente l'Académie de Platon | enchaîné 10] Puis j'ai fondé une école dans un jardin d'Athènes : l'Académie. On y étudiait surtout la géométrie, que je trouvais indispensable pour apprendre à raisonner. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Models_of_four_platonic_solids.JPG/1280px-Models_of_four_platonic_solids.JPG | Des modèles de quatre solides de Platon : le tétraèdre, l'octaèdre, le cube et l'icosaèdre | enchaîné 10] Dans un de mes livres, le *Timée*, j'ai parlé de cinq solides parfaits : toutes leurs faces sont des polygones réguliers identiques. Le cube a six faces carrées, huit sommets et douze arêtes. Le tétraèdre a quatre faces triangulaires ; l'octaèdre en a huit ; l'icosaèdre en a vingt. Le dodécaèdre a douze faces en forme de pentagone. On les appelle aujourd'hui les solides de Platon. [image: https://upload.wikimedia.org/wikipedia/commons/9/9b/Kepler-1619-pl-3.jpg | Les cinq solides de Platon dessinés par l'astronome Johannes Kepler, 1619 | enchaîné 10] J'ai associé chacun d'eux à un élément : le cube à la terre, le tétraèdre au feu, l'octaèdre à l'air, l'icosaèdre à l'eau, et le dodécaèdre à l'Univers tout entier. Bien plus tard, l'astronome Kepler les a dessinés. [image: https://upload.wikimedia.org/wikipedia/commons/9/98/Sanzio_01_Plato_Aristotle.jpg | Platon et son élève Aristote, dans L'École d'Athènes de Raphaël, au Vatican | enchaîné 10] Je suis mort à Athènes, très âgé. Mon élève le plus célèbre s'appelait Aristote. Le peintre Raphaël nous a représentés ensemble. [retour | 5]"
 },
 {
  "niveau": "6e – 5e",
  "nom": "Euclide",
  "dates": "vers 300 av. J.-C.",
  "domaine": "Géométrie",
  "retenir": "Ses Éléments ont servi de livre de géométrie pendant plus de deux mille ans.",
  "voix": "homme",
  "id": "euclide",
  "partie": "geometrie",
  "apres": "65-medi",
  "titre": "Euclide et les Éléments",
  "questions": [
   {
    "q": "Comment s'appelle le grand livre de géométrie d'Euclide ?",
    "r": "les Éléments",
    "f": [
     "la Summa",
     "le Discours de la méthode"
    ],
    "e": "Euclide a écrit <strong>les Éléments</strong>, en treize livres."
   },
   {
    "q": "Dans quelle ville est-ce qu'Euclide a enseigné ?",
    "r": "à Alexandrie",
    "f": [
     "à Rome",
     "à Babylone"
    ],
    "e": "Euclide a enseigné <strong>à Alexandrie</strong>, en Égypte."
   },
   {
    "q": "Qu'est-ce que la médiatrice d'un segment ?",
    "r": "perpendiculaire au segment en son milieu",
    "f": [
     "parallèle au segment",
     "qui passe par une seule extrémité"
    ],
    "e": "La médiatrice est <strong>perpendiculaire au segment en son milieu</strong> ; ses points sont à égale distance des extrémités."
   },
   {
    "q": "Avec quels instruments est-ce qu'Euclide construit ses figures ?",
    "r": "la règle et le compas",
    "f": [
     "l'équerre et le rapporteur",
     "la balance et le mètre"
    ],
    "e": "Euclide construit tout avec <strong>la règle et le compas</strong>."
   },
   {
    "q": "Combien de droites passent par deux points distincts ?",
    "r": "une seule droite",
    "f": [
     "deux droites",
     "une infinité de droites"
    ],
    "e": "Par deux points distincts passe <strong>une seule droite</strong>."
   }
  ],
  "cours": [
   2,
   4
  ],
  "portrait": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Euklid2.jpg",
   "leg": "Euclide imaginé par Juste de Gand, vers 1474 (on ne connaît pas son visage)"
  },
  "texte": "Je m'appelle Euclide. J'ai enseigné les mathématiques à Alexandrie, en Égypte, il y a plus de deux mille trois cents ans. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Pharos_of_Alexandria%2C_reconstruction_2021.jpg/1280px-Pharos_of_Alexandria%2C_reconstruction_2021.jpg | Le phare d'Alexandrie, l'une des sept merveilles du monde (reconstitution) | 5] Le roi Ptolémée avait fait de sa ville la capitale des savants, avec une immense bibliothèque, et un phare géant à l'entrée du port. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/School_of_Athens_Raphael_detail_01.jpg/1280px-School_of_Athens_Raphael_detail_01.jpg | Un savant traçant une figure au compas, dans L'École d'Athènes de Raphaël, 1511 | enchaîné 10] J'ai rassemblé tout ce que l'on savait en géométrie dans un grand ouvrage en treize livres : les *Éléments*. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/P._Oxy._I_29.jpg/1280px-P._Oxy._I_29.jpg | Un fragment de papyrus des Éléments d'Euclide, recopié vers l'an 100, trouvé en Égypte | enchaîné 10] Je commence par des définitions : le point, la droite, le cercle. Puis quelques règles admises par tous, comme celle-ci : par deux points, il passe une seule droite. Et à partir de là, je démontre tout le reste, pas à pas, sans rien laisser au hasard. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Euclide%2C_Elementa_geometriae%2C_1482.jpg/1280px-Euclide%2C_Elementa_geometriae%2C_1482.jpg | La première édition imprimée des Éléments, Venise, 1482 | enchaîné 10] Avec seulement une règle et un compas, je montre comment construire un triangle équilatéral, partager un segment en deux parties égales, ou tracer la droite perpendiculaire à un segment en son milieu : c'est la médiatrice. Tous ses points sont à la même distance des deux extrémités du segment. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Ricci_Guangqi_2.jpg/1280px-Ricci_Guangqi_2.jpg | Matteo Ricci et Xu Guangqi, qui ont traduit les Éléments en chinois en 1607, gravure de 1667 | enchaîné 10] Mes Éléments ont été recopiés, traduits en arabe, en latin et même en chinois, puis imprimés. Pendant plus de deux mille ans, c'est avec mon livre que l'on a appris la géométrie dans le monde entier. [retour | 5]"
 },
 {
  "niveau": "6e – 5e",
  "nom": "Hypatie",
  "dates": "vers 355 – 415",
  "domaine": "Géométrie, astronomie",
  "retenir": "L'une des premières mathématiciennes connues ; enseignait les mathématiques et l'astronomie à Alexandrie.",
  "voix": "femme",
  "id": "hypatie",
  "partie": "geometrie",
  "apres": "65-angles",
  "titre": "Hypatie, mathématicienne d'Alexandrie",
  "questions": [
   {
    "q": "Qui a appris les mathématiques à Hypatie ?",
    "r": "son père, Théon",
    "f": [
     "sa mère",
     "Euclide"
    ],
    "e": "Son père, <strong>Théon</strong>, mathématicien et astronome, lui a tout appris."
   },
   {
    "q": "Dans quelle ville est-ce qu'Hypatie enseignait ?",
    "r": "à Alexandrie",
    "f": [
     "à Athènes",
     "à Rome"
    ],
    "e": "Hypatie enseignait <strong>à Alexandrie</strong>, en Égypte."
   },
   {
    "q": "Avec un astrolabe, grâce à quoi est-ce qu\'on mesure la hauteur des étoiles ?",
    "r": "des angles",
    "f": [
     "des poids",
     "des volumes"
    ],
    "e": "L'astrolabe mesure <strong>des angles</strong>, pour connaître l'heure ou se repérer."
   },
   {
    "q": "En quelle unité est-ce qu\'on mesure un angle ?",
    "r": "degrés",
    "f": [
     "centimètres",
     "litres"
    ],
    "e": "Un angle se mesure en <strong>degrés</strong>, avec un rapporteur."
   },
   {
    "q": "Combien de degrés mesure un angle droit ?",
    "r": 90,
    "u": "°",
    "e": "Un angle droit mesure <strong>90°</strong> ; un angle plat, 180°."
   }
  ],
  "cours": [
   3,
   4
  ],
  "portrait": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/0/07/Hypatia_portrait.png",
   "leg": "Hypatie imaginée par Jules Maurice Gaspard, 1908 (on ne connaît pas son visage)"
  },
  "texte": "Je m'appelle Hypatie. Je suis née à Alexandrie, en Égypte, il y a plus de mille six cents ans. [image: https://upload.wikimedia.org/wikipedia/commons/3/3a/Ptolemaicsystem-small.png | Le monde selon Ptolémée : la Terre au centre, entourée des planètes et des étoiles | 5] Mon père, Théon, était mathématicien et astronome. Il m'a tout appris. Ensemble, nous avons étudié et expliqué les livres des grands savants, comme ceux de l'astronome Ptolémée. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Letter_of_Synesius_to_Hypatia_b2.jpg/1280px-Letter_of_Synesius_to_Hypatia_b2.jpg | Une lettre de Synésios à Hypatie, dans une ancienne édition imprimée | enchaîné 10] Je suis devenue professeure à Alexandrie. Des élèves venaient de loin pour m'écouter. L'un d'eux, Synésios, devenu évêque, m'a écrit des lettres que l'on a conservées. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Astrolabio_%2816787706916%29.jpg/1280px-Astrolabio_%2816787706916%29.jpg | Un astrolabe arabe fabriqué à Tolède en 1067 | enchaîné 10] Dans ces lettres, il raconte que je lui ai appris à construire un astrolabe : un instrument qui mesure la hauteur des étoiles par des angles, pour connaître l'heure ou se repérer. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Euclid_Vat_ms_no_190_I_prop_47.jpg/1280px-Euclid_Vat_ms_no_190_I_prop_47.jpg | Une page des Éléments d'Euclide, dans un manuscrit grec du IXe siècle | enchaîné 10] J'ai aussi étudié les courbes que l'on obtient en coupant un cône, et les problèmes de nombres du savant Diophante. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Pharos_of_Alexandria%2C_reconstruction_2021.jpg/1280px-Pharos_of_Alexandria%2C_reconstruction_2021.jpg | Le phare d'Alexandrie (reconstitution) | enchaîné 10] Dans ma ville, les disputes entre religions sont devenues violentes. En 415, j'ai été tuée par une foule en colère. Je suis l'une des premières femmes mathématiciennes dont on connaît le nom. [retour | 5]"
 },
 {
  "niveau": "6e – 5e",
  "nom": "Brahmagupta",
  "dates": "598 – vers 668",
  "domaine": "Calcul",
  "retenir": "A donné les premières règles de calcul avec les nombres négatifs (les « dettes ») et avec le zéro.",
  "voix": "homme",
  "id": "brahmagupta",
  "partie": "nombres",
  "apres": "65-rel",
  "titre": "Brahmagupta, le zéro et les nombres négatifs",
  "questions": [
   {
    "q": "Comment est-ce que Brahmagupta appelait les nombres négatifs ?",
    "r": "les dettes",
    "f": [
     "les fortunes",
     "les zéros"
    ],
    "e": "Brahmagupta appelait les nombres négatifs <strong>les dettes</strong>, et les positifs les fortunes."
   },
   {
    "q": "Quel est le signe du produit de deux nombres négatifs ?",
    "r": "positif",
    "f": [
     "négatif",
     "toujours nul"
    ],
    "e": "« Le produit de deux dettes est une fortune » : (−3) × (−2) = <strong>+6</strong>, un nombre positif."
   },
   {
    "q": "Que donne un nombre multiplié par zéro ?",
    "r": "zéro",
    "f": [
     "ce nombre",
     "un"
    ],
    "e": "Tout nombre multiplié par zéro donne <strong>zéro</strong> : 7 × 0 = 0."
   },
   {
    "q": "Dans quel pays vivait Brahmagupta ?",
    "r": "en Inde",
    "f": [
     "en Grèce",
     "en Chine"
    ],
    "e": "Brahmagupta vivait <strong>en Inde</strong>, il y a près de 1 400 ans."
   },
   {
    "q": "Dans quelle ville est-ce que son livre a été traduit en arabe ?",
    "r": "à Bagdad",
    "f": [
     "à Rome",
     "à Paris"
    ],
    "e": "Son livre a été traduit en arabe <strong>à Bagdad</strong>, puis le calcul indien est passé en Europe."
   }
  ],
  "cours": [
   1,
   2
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Bas-relief_of_Brahmagupta.jpg/1280px-Bas-relief_of_Brahmagupta.jpg",
   "leg": "Brahmagupta imaginé sur un bas-relief moderne, à Delhi (on ne connaît pas son visage)"
  },
  "texte": "Je m'appelle Brahmagupta. Je suis né en Inde en 598, il y a près de mille quatre cents ans. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Vedh_Shala%2C_Ujjain_01.jpg/1280px-Vedh_Shala%2C_Ujjain_01.jpg | L'observatoire d'Ujjain, la ville des astronomes indiens (construit plus tard, au XVIIIe siècle) | 5] J'ai vécu dans le nord-ouest de l'Inde, et j'ai dirigé l'observatoire d'Ujjain, la grande ville des astronomes indiens. [image: https://upload.wikimedia.org/wikipedia/commons/1/18/P%E1%B9%9Bth%C5%ABdhaka%E2%80%99s_10th_century_commentary_on_Brahmagupta%E2%80%99s_Br%C4%81hmasphu%E1%B9%ADasiddh%C4%81nta.jpg | Une copie d'un commentaire du livre de Brahmagupta | enchaîné 10] En 628, à trente ans, j'ai écrit un grand livre d'astronomie et de mathématiques. Je l'ai écrit en vers, pour que l'on puisse l'apprendre par cœur. [image: https://upload.wikimedia.org/wikipedia/commons/6/63/Bakhshali_manuscript.jpg | Le manuscrit de Bakhshali, où le zéro est noté par un point | enchaîné 10] En Inde, on écrivait déjà les nombres avec dix chiffres, et un petit signe pour le vide. Moi, j'ai traité le zéro comme un vrai nombre, avec ses règles : un nombre plus zéro reste ce nombre ; un nombre moins lui-même donne zéro ; un nombre multiplié par zéro donne zéro. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/0121521_Chaturbhuj_Temple%2C_Gwalior_Fort%2C_Madhya_Pradesh_37_%28where_is_zero_in_this_Hindu_inscription%29.jpg/1280px-0121521_Chaturbhuj_Temple%2C_Gwalior_Fort%2C_Madhya_Pradesh_37_%28where_is_zero_in_this_Hindu_inscription%29.jpg | Une inscription du temple de Gwalior, en Inde : l'un des plus anciens zéros gravés dans la pierre (IXe siècle) | enchaîné 10] J'ai aussi donné les règles des nombres négatifs. Je les appelais les « dettes », et les nombres positifs, les « fortunes ». Une dette retirée de zéro devient une fortune. Le produit de deux dettes est une fortune ; le produit d'une dette par une fortune est une dette. [image: https://upload.wikimedia.org/wikipedia/commons/2/2c/Maqamat_hariri.jpg | Des savants dans une bibliothèque, peinture arabe de 1237 | enchaîné 10] Plus d'un siècle après ma mort, mon livre a été traduit en arabe à Bagdad. C'est ainsi que les savants arabes, comme al-Khwarizmi, ont appris le calcul indien, avant de le transmettre à l'Europe. [retour | 5]"
 },
 {
  "niveau": "6e – 5e",
  "nom": "Luca Pacioli",
  "dates": "vers 1445 – 1517",
  "domaine": "Calcul, géométrie",
  "retenir": "Sa Summa (1494) a fait connaître le calcul et la comptabilité ; La Divine Proportion a été illustrée par Léonard de Vinci, son ami.",
  "voix": "homme",
  "id": "pacioli",
  "partie": "grandeurs",
  "apres": "65-prop",
  "titre": "Luca Pacioli, la règle de trois et Léonard de Vinci",
  "questions": [
   {
    "q": "Comment s'appelle la méthode qui permet de trouver le prix de 5 objets quand on connaît le prix de 3 ?",
    "r": "la règle de trois",
    "f": [
     "la règle des signes",
     "la preuve par neuf"
    ],
    "e": "C'est <strong>la règle de trois</strong> : on passe par le prix d'un objet, puis on multiplie."
   },
   {
    "q": "Si 3 cahiers coûtent 6 €, combien coûtent 5 cahiers ?",
    "r": 10,
    "u": "€",
    "e": "Un cahier coûte 6 ÷ 3 = 2 €, donc 5 cahiers coûtent 5 × 2 = <strong>10 €</strong>."
   },
   {
    "q": "Quel grand artiste a illustré un livre de Pacioli ?",
    "r": "Léonard de Vinci",
    "f": [
     "Michel-Ange",
     "Raphaël"
    ],
    "e": "<strong>Léonard de Vinci</strong>, son ami, a dessiné les solides de La Divine Proportion."
   },
   {
    "q": "Quelle méthode, encore utilisée aujourd'hui, est-ce que Pacioli a expliquée ?",
    "r": "la comptabilité en partie double",
    "f": [
     "la vaccination",
     "la triangulation"
    ],
    "e": "Pacioli a expliqué <strong>la comptabilité en partie double</strong>, utilisée par les comptables."
   },
   {
    "q": "En quelle langue est-ce que Pacioli a écrit la Summa, pour que les marchands la lisent ?",
    "r": "en italien",
    "f": [
     "en latin",
     "en grec"
    ],
    "e": "Il l'a écrite <strong>en italien</strong>, la langue des marchands, et non en latin."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Pacioli.jpg/1280px-Pacioli.jpg",
   "leg": "Luca Pacioli, portrait attribué à Jacopo de' Barbari, 1495, musée de Capodimonte, Naples"
  },
  "texte": "Je m'appelle Luca Pacioli. Je suis né à Sansepolcro, en Toscane, au milieu du quinzième siècle. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Sansepolcro_%E2%80%93_Piazza_Garibaldi.jpg/1280px-Sansepolcro_%E2%80%93_Piazza_Garibaldi.jpg | Sansepolcro, la ville natale de Pacioli, gravure de 1897 | 5] Dans ma ville vivait un grand peintre qui était aussi mathématicien, Piero della Francesca. Il m'a fait découvrir la géométrie. Jeune homme, j'ai été le précepteur des fils d'un riche marchand de Venise, et j'y ai appris le commerce. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Titelbladet_till_%22Summa_de_arithmetica_...%22.jpg/1280px-Titelbladet_till_%22Summa_de_arithmetica_...%22.jpg | La Summa de Pacioli, dans une réédition de 1523 | enchaîné 10] Je suis devenu moine franciscain, et professeur de mathématiques dans plusieurs villes d'Italie. En 1494, j'ai fait imprimer à Venise un énorme livre, la *Summa*. On y trouvait tout ce qu'il fallait savoir en calcul, en géométrie et en proportions. Je l'ai écrit en italien, et non en latin, pour que les marchands puissent le lire. [image: https://upload.wikimedia.org/wikipedia/commons/3/3f/Pacioli_-_Summa_de_arithmetica_geometria%2C_1523_-_1363187.jpeg | Une page de la Summa, dans une réédition de 1523 | enchaîné 10] On y trouve la règle de trois, dont les marchands se servaient sans cesse. Si trois pièces de tissu coûtent douze ducats, combien coûtent cinq pièces ? On cherche d'abord le prix d'une pièce, puis on multiplie. J'y ai aussi expliqué la comptabilité en partie double, la méthode des marchands vénitiens pour noter chaque somme deux fois : ce que l'on reçoit, et ce que l'on doit. Les comptables l'utilisent encore. [image: https://upload.wikimedia.org/wikipedia/commons/1/18/Leonardo_polyhedra.png | Des solides dessinés par Léonard de Vinci pour le livre de Pacioli | enchaîné 10] À Milan, j'ai rencontré Léonard de Vinci, et nous sommes devenus amis. Il a dessiné pour mon livre *La Divine Proportion* de magnifiques solides, qu'on croirait faits de baguettes. [image: https://upload.wikimedia.org/wikipedia/commons/1/12/De_divina_proportione_-_Vigintisex_Basium_Planum_Vacuum.jpg | Un solide à vingt-six faces, dessiné par Léonard de Vinci, 1509 | enchaîné 10] La divine proportion, c'est une façon de partager une longueur en deux parties qui paraît particulièrement harmonieuse, et que les artistes ont beaucoup admirée. Je suis mort dans ma ville natale en 1517. [retour | 5]"
 },
 {
  "niveau": "6e – 5e",
  "nom": "René Descartes",
  "dates": "1596 – 1650",
  "domaine": "Géométrie, algèbre",
  "retenir": "A relié les nombres et les figures : un point se repère par deux nombres ; on lui doit l'écriture x, x².",
  "voix": "homme",
  "id": "descartes",
  "partie": "nombres",
  "apres": "65-litt",
  "titre": "René Descartes et la lettre x",
  "questions": [
   {
    "q": "Quelle lettre est-ce que Descartes utilisait pour un nombre inconnu ?",
    "r": "x",
    "f": [
     "a",
     "n"
    ],
    "e": "Descartes notait les inconnues avec les dernières lettres : <strong>x</strong>, y et z."
   },
   {
    "q": "Comment s'appelle le livre de Descartes sur la façon de bien raisonner ?",
    "r": "le Discours de la méthode",
    "f": [
     "les Éléments",
     "la Summa"
    ],
    "e": "C'est le <strong>Discours de la méthode</strong>, publié en 1637."
   },
   {
    "q": "Quelle phrase célèbre est de Descartes ?",
    "r": "« Je pense, donc je suis. »",
    "f": [
     "« Eurêka ! »",
     "« Et pourtant, elle tourne ! »"
    ],
    "e": "Descartes a écrit : <strong>« Je pense, donc je suis. »</strong>"
   },
   {
    "q": "Dans l'expression 3x, que veut dire 3x ?",
    "r": "3 × x",
    "f": [
     "3 + x",
     "33"
    ],
    "e": "3x veut dire <strong>3 × x</strong> : on n'écrit pas le signe × devant une lettre."
   },
   {
    "q": "Comment s'écrit aussi x × x ?",
    "r": "x²",
    "f": [
     "2x",
     "xx2"
    ],
    "e": "x × x = <strong>x²</strong> (x au carré), comme l'écrivait déjà Descartes."
   }
  ],
  "cours": [
   3,
   4
  ],
  "portrait": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/7/73/Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg",
   "leg": "René Descartes, d'après Frans Hals, vers 1649"
  },
  "texte": "Je m'appelle René Descartes. Je suis né en 1596 en Touraine, dans un village qui porte aujourd'hui mon nom. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Maison_de_Ren%C3%A9_DESCARTES_-_Jean-Charles_GUILLO.JPG/1280px-Maison_de_Ren%C3%A9_DESCARTES_-_Jean-Charles_GUILLO.JPG | La maison natale de Descartes, dans la ville de Descartes, en Indre-et-Loire | 5] Ma mère est morte quand j'avais un an. Mon père m'a envoyé au collège des jésuites de La Flèche. J'y ai aimé par-dessus tout les mathématiques, parce que leurs raisonnements sont sûrs. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Page_de_titre_de_la_premi%C3%A8re_%C3%A9dition_du_discours_de_la_m%C3%A9thode.jpg/1280px-Page_de_titre_de_la_premi%C3%A8re_%C3%A9dition_du_discours_de_la_m%C3%A9thode.jpg | Le Discours de la méthode, 1637 | enchaîné 10] Après des études de droit, j'ai voyagé, et j'ai même été soldat. Puis je me suis installé en Hollande, où j'ai pu travailler en paix pendant plus de vingt ans. En 1637, j'ai publié le *Discours de la méthode*. J'y explique comment bien raisonner : douter de ce qui n'est pas certain, découper chaque difficulté en petits morceaux, et avancer du plus simple au plus compliqué. [image: https://upload.wikimedia.org/wikipedia/commons/6/6d/Page9-Descartes_La_G%C3%A9om%C3%A9trie.jpg | Une page de La Géométrie de Descartes, 1637 : on y voit les lettres x, y et z | enchaîné 10] Avec ce livre, j'ai publié *La Géométrie*. J'y ai noté les nombres inconnus avec les dernières lettres de l'alphabet, x, y et z, et les nombres connus avec les premières, a, b et c. J'ai aussi écrit les puissances comme aujourd'hui : x au carré, x au cube. On peut ainsi calculer avec des lettres comme avec des nombres. [image: https://upload.wikimedia.org/wikipedia/commons/0/0c/DescartesLaGeometrieIntroPage.jpg | La première page de La Géométrie, 1637 | enchaîné 10] Surtout, j'ai relié les nombres et les figures : un point peut être repéré par deux nombres, et une ligne peut être décrite par un calcul. C'est pourquoi on parle aujourd'hui de repère cartésien, d'après mon nom. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Dispute_of_Queen_Cristina_Vasa_and_Rene_Descartes.png/1280px-Dispute_of_Queen_Cristina_Vasa_and_Rene_Descartes.png | Descartes à la cour de la reine Christine de Suède, tableau de Nils Forsberg, 1884 | enchaîné 10] On connaît aussi ma phrase : « Je pense, donc je suis. » En 1649, la reine Christine de Suède m'a invité à Stockholm, pour que je lui donne des leçons à cinq heures du matin, dans le froid de l'hiver. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Rene_Descartes_monument_in_the_Adolf_Fredriks_Kyrka_Stockholm_2.jpg/1280px-Rene_Descartes_monument_in_the_Adolf_Fredriks_Kyrka_Stockholm_2.jpg | Le monument à Descartes, église Adolf-Frédéric, Stockholm | enchaîné 10] Je suis tombé malade, et je suis mort à Stockholm, quelques mois après mon arrivée. [retour | 5]",
  "realisations": [
   {
    "rid": "ecran",
    "nom": "L'écran",
    "titre": "Je suis l'écran",
    "dates": "XXe – XXIe siècle",
    "voix": "homme",
    "portrait": {
     "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/LCD_subpixels.jpg/1280px-LCD_subpixels.jpg",
     "leg": "Les petits points de couleur d'un écran, vus de très près"
    },
    "texte": "Je suis l'écran : celui de la télévision, de l'ordinateur, du téléphone. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Television_set_from_the_early_1950s.jpg/1280px-Television_set_from_the_early_1950s.jpg | Un poste de télévision des années 1950 | 5] Dans les années 1950, je suis entré dans les maisons, en noir et blanc, dans une grosse caisse de bois. [image: https://upload.wikimedia.org/wikipedia/commons/a/ae/Real_2-space_as_square_grid.png | Un quadrillage : chaque case est repérée par deux nombres | enchaîné 10] Si vous me regardez de très près, vous verrez que je suis fait de millions de petits points, rangés en lignes et en colonnes : les pixels. Chaque pixel est repéré par deux nombres, son numéro de colonne et son numéro de ligne, exactement comme un point dans le repère de René Descartes. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/LCD_subpixels.jpg/1280px-LCD_subpixels.jpg | Les pixels rouges, verts et bleus d'un écran | enchaîné 10] Chaque pixel est lui-même fait de trois minuscules lumières : une rouge, une verte, une bleue. En les mélangeant, je fabrique toutes les couleurs. Un ordinateur me dit, pour chaque couple de nombres, quelle couleur allumer : c'est ainsi que naissent les images, les films et les jeux vidéo. [retour | 5]",
    "questions": [
     {
      "q": "Comment est-ce qu'on repère un pixel sur un écran ?",
      "r": "par deux nombres : sa colonne et sa ligne",
      "f": [
       "par une seule lettre",
       "par sa couleur seulement"
      ],
      "e": "Par <strong>deux nombres</strong>, comme un point dans un repère."
     },
     {
      "q": "Quelles sont les trois couleurs de lumière d'un pixel ?",
      "r": "rouge, vert et bleu",
      "f": [
       "jaune, rouge et noir",
       "blanc, gris et noir"
      ],
      "e": "<strong>Rouge, vert, bleu</strong> : mélangées, elles font toutes les couleurs."
     }
    ]
   }
  ]
 },
 {
  "niveau": "6e – 5e",
  "nom": "Florence Nightingale",
  "dates": "1820 – 1910",
  "domaine": "Statistiques",
  "retenir": "Infirmière, a montré par des statistiques et des diagrammes que l'hygiène sauvait des vies (guerre de Crimée, 1854-1856).",
  "voix": "femme",
  "id": "nightingale",
  "partie": "grandeurs",
  "apres": "65-stat",
  "titre": "Florence Nightingale, les statistiques qui sauvent des vies",
  "questions": [
   {
    "q": "Qu'ont montré les statistiques de Florence Nightingale ?",
    "r": "que beaucoup de soldats mouraient de maladies dues à la saleté",
    "f": [
     "que les soldats mouraient surtout de froid",
     "que les hôpitaux étaient trop propres"
    ],
    "e": "Ses chiffres ont montré que <strong>les maladies dues à la saleté</strong> tuaient plus que les blessures."
   },
   {
    "q": "Quel surnom est-ce que les soldats ont donné à Florence Nightingale ?",
    "r": "la dame à la lampe",
    "f": [
     "la dame aux chiffres",
     "la dame en blanc"
    ],
    "e": "Elle passait la nuit avec une lampe : c'était <strong>la dame à la lampe</strong>."
   },
   {
    "q": "Qu\'est-ce qu\'on peut utiliser pour présenter clairement des données ?",
    "r": "un diagramme",
    "f": [
     "un poème",
     "une recette"
    ],
    "e": "Un <strong>diagramme</strong> (en bâtons, circulaire…) rend les données faciles à comparer."
   },
   {
    "q": "Quel était le métier de Florence Nightingale ?",
    "r": "infirmière",
    "f": [
     "professeure de piano",
     "capitaine de navire"
    ],
    "e": "Florence Nightingale était <strong>infirmière</strong>, et passionnée de mathématiques."
   },
   {
    "q": "Dans un diagramme circulaire, que représente une part plus grande ?",
    "r": "un effectif plus grand",
    "f": [
     "un effectif plus petit",
     "toujours la moitié"
    ],
    "e": "Plus la part est grande, plus <strong>l'effectif est grand</strong>."
   }
  ],
  "cours": [
   2,
   4
  ],
  "portrait": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Florence_Nightingale_%28H_Hering_NPG_x82368%29.jpg",
   "leg": "Florence Nightingale, photographie de Henry Hering, vers 1860"
  },
  "texte": "Je m'appelle Florence Nightingale. Je suis née en 1820 à Florence, en Italie : mes parents anglais, qui voyageaient, m'ont donné le nom de cette ville. [image: https://upload.wikimedia.org/wikipedia/commons/a/a1/Embley_Park.jpg | Embley Park, la maison de famille de Florence Nightingale, en Angleterre | 5] J'ai grandi en Angleterre, dans une famille riche. Mon père m'a appris lui-même les mathématiques, que j'adorais. Mais je voulais être utile : je voulais devenir infirmière, un métier très mal vu pour une jeune fille de mon milieu. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Nightingale_receiving_the_Wounded_at_Scutari_by_Jerry_BarrettFXD.jpg/1280px-Nightingale_receiving_the_Wounded_at_Scutari_by_Jerry_BarrettFXD.jpg | Florence Nightingale reçoit les blessés à Scutari, tableau de Jerry Barrett | enchaîné 10] En 1854, pendant la guerre de Crimée, je suis partie avec trente-huit infirmières soigner les soldats anglais, dans un grand hôpital près de Constantinople. C'était terrible : les malades étaient entassés, sans eau propre, au milieu de la saleté. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Crimean_War%3B_Florence_Nightingale_at_Scutari_Hospital%2C_1856%2C_Wellcome_V0015400.jpg/1280px-Crimean_War%3B_Florence_Nightingale_at_Scutari_Hospital%2C_1856%2C_Wellcome_V0015400.jpg | Florence Nightingale à l'hôpital de Scutari, 1856 | enchaîné 10] La nuit, je passais voir les malades avec une lampe : les soldats m'ont surnommée « la dame à la lampe ». J'ai fait nettoyer l'hôpital, laver le linge et améliorer la nourriture. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Nightingale-mortality.jpg/1280px-Nightingale-mortality.jpg | Le diagramme de Florence Nightingale, 1858 : chaque part représente un mois | enchaîné 10] Surtout, j'ai compté. Mois après mois, j'ai noté le nombre de soldats morts, et la cause de chaque mort. Les chiffres étaient clairs : beaucoup plus de soldats mouraient de maladies dues à la saleté que de leurs blessures ! [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Diagram_of_the_Causes_of_Mortality_in_the_Army_in_the_East._%28IA_dr_diagram-of-the-causes-of-mortality-in-the-army-in-the-east-10563002%29.jpg/1280px-Diagram_of_the_Causes_of_Mortality_in_the_Army_in_the_East._%28IA_dr_diagram-of-the-causes-of-mortality-in-the-army-in-the-east-10563002%29.jpg | Le diagramme des causes de mortalité dans l'armée d'Orient, par Florence Nightingale | enchaîné 10] Pour convaincre les ministres, j'ai dessiné un graphique en forme de fleur : chaque part représente un mois, et sa taille montre le nombre de morts. Un dessin se comprend plus vite qu'un tableau de nombres. En 1858, je suis devenue la première femme membre de la Société royale de statistique. [image: https://upload.wikimedia.org/wikipedia/commons/2/29/Florence_Nightingale_monument_London.jpg | La statue de Florence Nightingale, à Londres | enchaîné 10] J'ai ensuite fondé à Londres une école d'infirmières, et mes idées sur l'hygiène ont sauvé des milliers de vies. Je suis morte à Londres, à quatre-vingt-dix ans. [retour | 5]",
  "realisations": [
   {
    "rid": "hopital",
    "nom": "L'hôpital moderne",
    "titre": "Je suis l'hôpital moderne",
    "dates": "depuis 1860",
    "voix": "femme",
    "portrait": {
     "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/%22Florence_Nightingale%22_ward%2C_St._Thomas%27s_Hospital_Wellcome_L0014151.jpg/1280px-%22Florence_Nightingale%22_ward%2C_St._Thomas%27s_Hospital_Wellcome_L0014151.jpg",
     "leg": "Une salle Florence Nightingale à l'hôpital Saint-Thomas, à Londres"
    },
    "texte": "Je suis l'hôpital moderne, propre, aéré, où l'on soigne avec des infirmières formées. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/%27One_of_the_wards_in_the_hospital_at_Scutari%27._Wellcome_M0007724_-_restoration%2C_cropped.jpg/1280px-%27One_of_the_wards_in_the_hospital_at_Scutari%27._Wellcome_M0007724_-_restoration%2C_cropped.jpg | Une salle de l'hôpital de Scutari, pendant la guerre de Crimée | 5] Avant Florence Nightingale, les hôpitaux étaient souvent sales et mal aérés. Beaucoup de malades mouraient de maladies attrapées à l'hôpital même. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Diagram_of_the_Causes_of_Mortality_in_the_Army_in_the_East._%28IA_dr_diagram-of-the-causes-of-mortality-in-the-army-in-the-east-10563002%29.jpg/1280px-Diagram_of_the_Causes_of_Mortality_in_the_Army_in_the_East._%28IA_dr_diagram-of-the-causes-of-mortality-in-the-army-in-the-east-10563002%29.jpg | Le diagramme de Florence Nightingale sur les causes de mortalité dans l'armée, 1858 | enchaîné 10] Avec ses diagrammes, Florence Nightingale a montré que l'hygiène sauvait des vies. Les médecins et les gouvernements ont été convaincus : on a construit des salles plus claires et plus aérées, avec de l'eau propre. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/%22Florence_Nightingale%22_ward%2C_St._Thomas%27s_Hospital_Wellcome_L0014151.jpg/1280px-%22Florence_Nightingale%22_ward%2C_St._Thomas%27s_Hospital_Wellcome_L0014151.jpg | Une salle de l'hôpital Saint-Thomas, à Londres | enchaîné 10] En 1860, elle a ouvert à Londres l'une des premières écoles d'infirmières. Les infirmières sont devenues des professionnelles formées. Aujourd'hui, le jour de son anniversaire, le 12 mai, est la Journée internationale des infirmières. Et dans les hôpitaux, on compte encore tout, avec des statistiques, pour soigner mieux. [retour | 5]",
    "questions": [
     {
      "q": "Qu'a montré Florence Nightingale avec ses diagrammes ?",
      "r": "que l'hygiène sauvait des vies",
      "f": [
       "que les hôpitaux coûtaient trop cher",
       "que les soldats mangeaient mal"
      ],
      "e": "Elle a montré que <strong>l'hygiène</strong> sauvait des vies."
     },
     {
      "q": "Quel jour est la Journée internationale des infirmières ?",
      "r": "le 12 mai, son anniversaire",
      "f": [
       "le 1er janvier",
       "le 14 juillet"
      ],
      "e": "Le <strong>12 mai</strong>, jour de naissance de Florence Nightingale."
     }
    ]
   }
  ]
 },
 {
  "niveau": "4e – 3e",
  "nom": "Pythagore",
  "dates": "vers 580 – vers 495 av. J.-C.",
  "domaine": "Géométrie, nombres",
  "retenir": "A fondé une école où les nombres expliquaient le monde ; le théorème porte son nom, mais les Babyloniens le connaissaient déjà.",
  "voix": "homme",
  "id": "pythagore",
  "partie": "geometrie",
  "apres": "43-pyth",
  "titre": "Pythagore et le triangle rectangle",
  "questions": [
   {
    "q": "Dans un triangle rectangle, comment nommer le côté le plus long ?",
    "r": "l'hypoténuse",
    "f": [
     "la médiane",
     "la hauteur"
    ],
    "e": "Le côté opposé à l'angle droit, le plus long, est <strong>l'hypoténuse</strong>."
   },
   {
    "q": "Les côtés de l'angle droit mesurent 3 cm et 4 cm. Combien mesure l'hypoténuse ?",
    "r": "5 cm",
    "f": [
     "7 cm",
     "6 cm"
    ],
    "e": "3² + 4² = 9 + 16 = 25, et √25 = <strong>5</strong>."
   },
   {
    "q": "Où est-ce que Pythagore a fondé son école ?",
    "r": "à Crotone, dans le sud de l'Italie",
    "f": [
     "à Athènes",
     "à Alexandrie"
    ],
    "e": "Son école était <strong>à Crotone</strong>, une ville grecque du sud de l'Italie."
   },
   {
    "q": "Qui connaissait déjà des triangles rectangles « en nombres » bien avant Pythagore ?",
    "r": "les Babyloniens",
    "f": [
     "les Romains",
     "les Vikings"
    ],
    "e": "Les scribes de <strong>Babylone</strong> les écrivaient sur des tablettes d'argile."
   },
   {
    "q": "Combien mesure la diagonale d'un carré de côté 1 ?",
    "r": "√2",
    "f": [
     "2",
     "1,5"
    ],
    "e": "1² + 1² = 2 : la diagonale mesure <strong>√2</strong>, qui n'est pas une fraction."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Bust_of_Pythagoras_at_the_Capitoline_Museum.jpg/1280px-Bust_of_Pythagoras_at_the_Capitoline_Museum.jpg",
   "leg": "Buste de Pythagore, copie romaine d'un original grec, musées du Capitole, à Rome (on ne connaît pas son vrai visage)"
  },
  "texte": "Je m'appelle Pythagore. Je suis né sur l'île de Samos, en Grèce, il y a environ deux mille six cents ans. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Pythagoras_Monument%2C_Pythagoreion%2C_Samos%2C_Greece_01.JPG/1280px-Pythagoras_Monument%2C_Pythagoreion%2C_Samos%2C_Greece_01.JPG | Le monument à Pythagore, dans le port de Pythagóreio, sur l'île de Samos | 5] J'ai beaucoup voyagé pour apprendre. Puis je me suis installé à Crotone, une ville grecque du sud de l'Italie. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Bronnikov_gimnpifagoreizev.jpg/1280px-Bronnikov_gimnpifagoreizev.jpg | Les pythagoriciens saluent le lever du Soleil, tableau de Fiodor Bronnikov, 1869 | enchaîné 10] Là, j'ai fondé une école. Mes disciples, les pythagoriciens, vivaient ensemble et étudiaient la musique, les astres et surtout les nombres. Pour nous, les nombres expliquaient le monde : les notes de musique qui sonnent bien ensemble correspondent à des rapports de nombres simples. [image: https://upload.wikimedia.org/wikipedia/commons/c/c2/Plimpton_322.jpg | La tablette d'argile Plimpton 322, écrite à Babylone il y a environ trois mille huit cents ans | enchaîné 10] Le théorème qui porte mon nom était connu bien avant moi. À Babylone, des scribes avaient déjà écrit sur des tablettes d'argile des listes de nombres qui forment des triangles rectangles. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Byrne_1847_Satz_des_Pythagoras_Hochformat.jpg/1280px-Byrne_1847_Satz_des_Pythagoras_Hochformat.jpg | Le théorème de Pythagore illustré en couleurs par Oliver Byrne, dans une édition d'Euclide de 1847 | enchaîné 10] Dans un triangle rectangle, le carré de l'hypoténuse, le côté le plus long, est égal à la somme des carrés des deux autres côtés. Si les côtés de l'angle droit mesurent trois et quatre, l'hypoténuse mesure cinq, car neuf plus seize font vingt-cinq. Avec une corde à nœuds, on peut ainsi tracer un angle droit sur le sol. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/YBC-7289-OBV-labeled.jpg/1280px-YBC-7289-OBV-labeled.jpg | La tablette babylonienne YBC 7289 : un carré, ses diagonales, et une valeur de la racine carrée de deux | enchaîné 10] Mais le théorème cache une surprise. La diagonale d'un carré de côté un mesure la racine carrée de deux, un nombre qui ne peut pas s'écrire sous forme de fraction. Cette découverte, faite dans mon école, a beaucoup troublé mes disciples. [retour | 5]"
 },
 {
  "niveau": "4e – 3e",
  "nom": "Thalès",
  "dates": "vers 625 – vers 547 av. J.-C.",
  "domaine": "Géométrie",
  "retenir": "A mesuré la hauteur d'une pyramide grâce à son ombre.",
  "voix": "homme",
  "id": "thales",
  "partie": "geometrie",
  "apres": "43-thales",
  "titre": "Thalès mesure la pyramide",
  "questions": [
   {
    "q": "Comment est-ce que Thalès a mesuré la hauteur de la pyramide ?",
    "r": "grâce à son ombre",
    "f": [
     "en grimpant au sommet",
     "avec une très longue corde"
    ],
    "e": "Il a comparé <strong>l'ombre</strong> de la pyramide à celle d'un bâton."
   },
   {
    "q": "Dans quelle ville est né Thalès ?",
    "r": "Milet",
    "f": [
     "Athènes",
     "Rome"
    ],
    "e": "Il est né à <strong>Milet</strong>, une ville grecque de la côte de l'actuelle Turquie."
   },
   {
    "q": "Dans la configuration de Thalès, qu\'est-ce que les deux triangles ont ?",
    "r": "des côtés proportionnels",
    "f": [
     "la même aire",
     "des côtés égaux"
    ],
    "e": "L'un est un agrandissement de l'autre : leurs côtés sont <strong>proportionnels</strong>."
   },
   {
    "q": "Un bâton de 1 m a une ombre de 2 m. Au même moment, l'ombre d'un arbre mesure 10 m. Combien mesure l'arbre ?",
    "r": "5 m",
    "f": [
     "10 m",
     "20 m"
    ],
    "e": "L'ombre est deux fois plus longue que l'objet : l'arbre mesure 10 ÷ 2 = <strong>5 m</strong>."
   },
   {
    "q": "Quel phénomène est-ce que Thalès a annoncé ?",
    "r": "une éclipse de Soleil",
    "f": [
     "un tremblement de terre",
     "le passage d'une comète"
    ],
    "e": "Il a annoncé <strong>une éclipse de Soleil</strong>."
   }
  ],
  "cours": [
   2,
   3
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Thales_of_Miletus._Line_engraving._Wellcome_V0005773.jpg/1280px-Thales_of_Miletus._Line_engraving._Wellcome_V0005773.jpg",
   "leg": "Thalès de Milet, gravure imaginée bien après sa mort (on ne connaît pas son visage)"
  },
  "texte": "Je m'appelle Thalès. Je suis né à Milet, une ville grecque sur la côte de l'actuelle Turquie, il y a plus de deux mille six cents ans. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Miletus_-_Ancient_Greek_theatre_01.jpg/1280px-Miletus_-_Ancient_Greek_theatre_01.jpg | Les ruines du théâtre antique de Milet, en Turquie | 5] Milet était un grand port de commerce. J'y ai été marchand, astronome et savant. Les Grecs m'ont compté parmi les Sept Sages. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/1280px-All_Gizah_Pyramids.jpg | Les pyramides de Gizeh, en Égypte | enchaîné 10] J'ai voyagé en Égypte. Là, j'ai mesuré la hauteur de la grande pyramide sans monter dessus, grâce à son ombre. J'ai planté un bâton dans le sol et j'ai attendu le moment où l'ombre du bâton était aussi longue que le bâton lui-même. À cet instant, l'ombre de la pyramide était, elle aussi, égale à sa hauteur. Le bâton et son ombre, la pyramide et son ombre forment deux triangles de même forme : l'un est un agrandissement de l'autre, et leurs côtés sont proportionnels. C'est l'idée du théorème qui porte mon nom. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Solar_eclipse_1999_4.jpg/1280px-Solar_eclipse_1999_4.jpg | Une éclipse totale de Soleil, photographiée en France en 1999 | enchaîné 10] J'ai aussi annoncé une éclipse de Soleil. Elle a eu lieu pendant une bataille, et les deux armées, effrayées par la nuit en plein jour, ont arrêté de se battre. [retour | 5]"
 },
 {
  "niveau": "4e – 3e",
  "nom": "Pierre de Fermat",
  "dates": "1601 – 1665",
  "domaine": "Nombres, probabilités",
  "retenir": "Avec Pascal, en 1654, a posé par lettres les bases du calcul des probabilités, à propos de jeux de hasard.",
  "voix": "homme",
  "id": "fermat",
  "partie": "grandeurs",
  "apres": "43-proba",
  "titre": "Pierre de Fermat et les probabilités",
  "questions": [
   {
    "q": "Quel était le métier de Pierre de Fermat ?",
    "r": "magistrat",
    "f": [
     "médecin",
     "soldat"
    ],
    "e": "Il était <strong>magistrat</strong> au parlement de Toulouse."
   },
   {
    "q": "Avec quel savant est-ce que Fermat a posé les bases des probabilités ?",
    "r": "Blaise Pascal",
    "f": [
     "Isaac Newton",
     "Galilée"
    ],
    "e": "Avec <strong>Blaise Pascal</strong>, par lettres, en 1654."
   },
   {
    "q": "On lance un dé à six faces. Quelle est la probabilité d'obtenir 4 ?",
    "r": "1/6",
    "f": [
     "1/4",
     "4/6"
    ],
    "e": "Une face sur six : <strong>1/6</strong>."
   },
   {
    "q": "Entre quels nombres est toujours comprise une probabilité ?",
    "r": "0 et 1",
    "f": [
     "0 et 100",
     "1 et 6"
    ],
    "e": "Entre <strong>0</strong> (impossible) et <strong>1</strong> (certain)."
   },
   {
    "q": "Comment est-ce que Fermat partageait ses découvertes ?",
    "r": "par lettres",
    "f": [
     "dans des journaux",
     "à la télévision"
    ],
    "e": "Il les partageait <strong>par lettres</strong> avec les savants d'Europe."
   }
  ],
  "cours": [
   2,
   3
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Pierre_de_Fermat_par_Fran%C3%A7ois_de_Poilly.png/1280px-Pierre_de_Fermat_par_Fran%C3%A7ois_de_Poilly.png",
   "leg": "Pierre de Fermat, gravure de François de Poilly, vers 1679"
  },
  "texte": "Je m'appelle Pierre de Fermat. Je suis né à Beaumont-de-Lomagne, près de Toulouse, au début du XVIIe siècle. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Geburtshaus_Strassenseite2.JPG/1280px-Geburtshaus_Strassenseite2.JPG | La maison natale de Fermat, à Beaumont-de-Lomagne | 5] J'ai étudié le droit, et je suis devenu magistrat au parlement de Toulouse : je jugeais des procès. Les mathématiques étaient ma passion, pendant mes loisirs. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Capitole_Toulouse_-_Salle_des_Illustres_-_Fermat_et_sa_muse_-_Th%C3%A9ophile_Barrau_1898.jpg/1280px-Capitole_Toulouse_-_Salle_des_Illustres_-_Fermat_et_sa_muse_-_Th%C3%A9ophile_Barrau_1898.jpg | Fermat et sa muse, sculpture de Théophile Barrau, 1898, au Capitole de Toulouse | enchaîné 10] Je n'ai presque rien publié. Je partageais mes découvertes par lettres avec les savants de toute l'Europe. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Blaise_Pascal_Versailles.JPG/1280px-Blaise_Pascal_Versailles.JPG | Blaise Pascal, portrait du château de Versailles | enchaîné 10] En 1654, Blaise Pascal m'a écrit pour résoudre un problème posé par un joueur : comment partager équitablement l'argent d'une partie interrompue avant la fin ? En nous écrivant, nous avons posé ensemble les bases du calcul des probabilités. Une probabilité est un nombre compris entre zéro et un. Quand on lance un dé, chaque face a une chance sur six de sortir : sa probabilité est un sixième. [image: https://upload.wikimedia.org/wikipedia/commons/4/47/Diophantus-II-8-Fermat.jpg | Le livre de Diophante, publié par le fils de Fermat en 1670, avec les remarques de son père | enchaîné 10] Dans la marge d'un livre ancien de Diophante, j'ai écrit que j'avais trouvé une démonstration vraiment merveilleuse, mais que la marge était trop étroite pour la contenir. Je suis mort à Castres en 1665. [retour | 5]"
 },
 {
  "niveau": "4e – 3e",
  "nom": "Leonhard Euler",
  "dates": "1707 – 1783",
  "domaine": "Analyse, nombres",
  "retenir": "A imposé l'écriture f(x), et répandu les symboles π et e.",
  "voix": "homme",
  "id": "euler",
  "partie": "geometrie",
  "apres": "43-trigo",
  "titre": "Leonhard Euler, le sinus et le cosinus",
  "questions": [
   {
    "q": "Dans un triangle rectangle, à quoi est égal le cosinus d'un angle aigu ?",
    "r": "côté adjacent ÷ hypoténuse",
    "f": [
     "côté opposé ÷ hypoténuse",
     "hypoténuse ÷ côté adjacent"
    ],
    "e": "cos = <strong>adjacent ÷ hypoténuse</strong> ; sin = opposé ÷ hypoténuse."
   },
   {
    "q": "Dans un triangle rectangle, à quoi est égal le sinus d'un angle aigu ?",
    "r": "côté opposé ÷ hypoténuse",
    "f": [
     "côté adjacent ÷ hypoténuse",
     "côté opposé ÷ côté adjacent"
    ],
    "e": "sin = <strong>opposé ÷ hypoténuse</strong> ; opposé ÷ adjacent, c'est la tangente."
   },
   {
    "q": "Dans quelle ville est-ce qu'Euler est né ?",
    "r": "à Bâle, en Suisse",
    "f": [
     "à Paris",
     "à Vienne"
    ],
    "e": "Il est né <strong>à Bâle</strong>, en Suisse."
   },
   {
    "q": "Quelle écriture est-ce qu'Euler a rendue habituelle ?",
    "r": "f(x) pour une fonction",
    "f": [
     "le signe = pour l'égalité",
     "le signe % pour les pourcentages"
    ],
    "e": "C'est l'écriture <strong>f(x)</strong>, et aussi la lettre π."
   },
   {
    "q": "Qu'est-ce qui s'est passé à la fin de sa vie ?",
    "r": "il est devenu presque aveugle, mais a continué à calculer",
    "f": [
     "il a arrêté les mathématiques",
     "il est devenu roi de Prusse"
    ],
    "e": "Presque <strong>aveugle</strong>, il a continué à calculer de tête et à dicter."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Leonhard_Euler_-_Jakob_Emanuel_Handmann_%28Kunstmuseum_Basel%29.jpg/1280px-Leonhard_Euler_-_Jakob_Emanuel_Handmann_%28Kunstmuseum_Basel%29.jpg",
   "leg": "Leonhard Euler, portrait par Jakob Emanuel Handmann, 1753, musée des Beaux-Arts de Bâle"
  },
  "texte": "Je m'appelle Leonhard Euler. Je suis né à Bâle, en Suisse, en 1707. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Kunstkamera_SPB.jpg/1280px-Kunstkamera_SPB.jpg | La Kunstkamera, à Saint-Pétersbourg, où se réunissait l'Académie des sciences | 5] Mon père voulait que je devienne pasteur, mais le grand mathématicien Jean Bernoulli a remarqué mon talent. À vingt ans, je suis parti travailler à l'Académie des sciences de Saint-Pétersbourg, en Russie. Plus tard, j'ai travaillé vingt-cinq ans à Berlin, puis je suis revenu à Saint-Pétersbourg. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Introductio_in_analysin_infinitorum._T._1_-_Leonhard_Euler%2C_1748_%28title_page%29.jpg/1280px-Introductio_in_analysin_infinitorum._T._1_-_Leonhard_Euler%2C_1748_%28title_page%29.jpg | La page de titre de l'Introduction à l'analyse de l'infini d'Euler, 1748 | enchaîné 10] En 1748, dans un grand livre écrit en latin, j'ai présenté le sinus et le cosinus comme des nombres que l'on calcule à partir d'un angle, avec les notations que vous utilisez encore aujourd'hui. Dans un triangle rectangle, le cosinus d'un angle aigu, c'est le côté adjacent divisé par l'hypoténuse ; le sinus, c'est le côté opposé divisé par l'hypoténuse. J'ai aussi rendu habituelle l'écriture f de x pour une fonction, et la lettre pi pour le nombre trois virgule quatorze. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Leonhard_Euler_by_Darbes.jpg/1280px-Leonhard_Euler_by_Darbes.jpg | Leonhard Euler à soixante et onze ans, portrait par Joseph Friedrich August Darbes, 1778 | enchaîné 10] J'ai écrit plus de huit cents livres et articles, sur les nombres, la géométrie, la mécanique, l'astronomie et même la musique. Vers la fin de ma vie, je suis devenu presque aveugle. J'ai continué à calculer de tête et à dicter mes travaux. Je suis mort à Saint-Pétersbourg en 1783. [retour | 5]",
  "realisations": [
   {
    "rid": "cassini",
    "nom": "La carte de Cassini",
    "titre": "Je suis la carte de Cassini",
    "dates": "XVIIIe siècle",
    "voix": "femme",
    "portrait": {
     "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/1756_%E2%80%93_Carte_des_Environs_de_Paris._Premi%C3%A8re_feuille%2C_dress%C3%A9e_par_Cassini.jpg/1280px-1756_%E2%80%93_Carte_des_Environs_de_Paris._Premi%C3%A8re_feuille%2C_dress%C3%A9e_par_Cassini.jpg",
     "leg": "La première feuille de la carte de Cassini : Paris et ses environs, 1756"
    },
    "texte": "Je suis la carte de Cassini, la première carte de toute la France dessinée avec la géométrie. [image: https://upload.wikimedia.org/wikipedia/commons/6/68/C%C3%A9sar-Fran%C3%A7ois_Cassini_de_Thury.jpg | César-François Cassini de Thury, qui a dirigé la carte de France | 5] Au milieu du XVIIIe siècle, le roi Louis XV a demandé à l'astronome César-François Cassini de Thury de dessiner le royaume avec précision. Plusieurs générations de Cassini, de père en fils, ont travaillé à la mesure de la France. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Nouvelle_carte_qui_comprend_les_principaux_triangles_qui_servent_de_fondement_%C3%A0_la_description_g%C3%A9om%C3%A9trique_de_la_France_LOC_2004629162.jpg/1280px-Nouvelle_carte_qui_comprend_les_principaux_triangles_qui_servent_de_fondement_%C3%A0_la_description_g%C3%A9om%C3%A9trique_de_la_France_LOC_2004629162.jpg | La carte des grands triangles qui ont servi de fondement à la carte de France | enchaîné 10] On ne pouvait pas mesurer toutes les distances avec une chaîne d'arpenteur. Alors les géomètres ont couvert la France d'un immense réseau de triangles. Du haut des clochers et des collines, ils ont visé d'autres clochers et mesuré des angles. Il suffisait de mesurer avec soin un seul côté : grâce à la trigonométrie, les sinus et les cosinus, ils ont calculé toutes les autres longueurs. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Tableau_D%27Assemblage_De_La_Carte_De_France_%28IA_dr_tableau-dassemblage-de-la-carte-de-france-10191002%29.jpg/1280px-Tableau_D%27Assemblage_De_La_Carte_De_France_%28IA_dr_tableau-dassemblage-de-la-carte-de-france-10191002%29.jpg | Le tableau d'assemblage des feuilles de la carte de France | enchaîné 10] Je suis faite de plus de cent quatre-vingts feuilles, qu'on assemble comme un grand puzzle. Un centimètre sur mes feuilles représente un peu moins d'un kilomètre sur le terrain. J'ai été terminée au début du XIXe siècle. Pour la première fois, on pouvait voir chaque village, chaque route et chaque rivière du pays à sa vraie place. Les cartes qui m'ont suivie ont elles aussi été construites sur des réseaux de triangles. Aujourd'hui, on peut encore me consulter sur Internet, et comparer mes villages à ceux d'aujourd'hui. [retour | 5]",
    "questions": [
     {
      "q": "Quelle méthode est-ce que les géomètres de la carte de Cassini ont utilisée ?",
      "r": "un immense réseau de triangles",
      "f": [
       "des photographies prises d'avion",
       "des satellites"
      ],
      "e": "Ils ont couvert la France d'un <strong>réseau de triangles</strong> : c'est la triangulation."
     },
     {
      "q": "D'où est-ce qu'ils mesuraient souvent les angles ?",
      "r": "du haut des clochers",
      "f": [
       "du fond des rivières",
       "d'une montgolfière"
      ],
      "e": "Ils visaient d'un <strong>clocher</strong> à l'autre."
     },
     {
      "q": "Qu\'est-ce qu\'ils ont utilisé pour calculer les longueurs à partir des angles ?",
      "r": "la trigonométrie",
      "f": [
       "les probabilités",
       "les statistiques"
      ],
      "e": "Avec un côté mesuré et des angles, la <strong>trigonométrie</strong> donne toutes les longueurs."
     }
    ]
   }
  ]
 },
 {
  "niveau": "4e – 3e",
  "nom": "Sophie Germain",
  "dates": "1776 – 1831",
  "domaine": "Nombres, élasticité",
  "retenir": "A appris seule les mathématiques et travaillé sur les nombres premiers et la vibration des plaques.",
  "voix": "femme",
  "id": "germain",
  "partie": "nombres",
  "apres": "43-arith",
  "titre": "Sophie Germain, « Monsieur Le Blanc »",
  "questions": [
   {
    "q": "Sous quel nom est-ce que Sophie Germain écrivait aux savants ?",
    "r": "Monsieur Le Blanc",
    "f": [
     "Monsieur Le Noir",
     "Madame Lagrange"
    ],
    "e": "Elle signait <strong>Monsieur Le Blanc</strong>, un nom d'homme."
   },
   {
    "q": "Combien de diviseurs a exactement un nombre premier ?",
    "r": "deux diviseurs : 1 et lui-même",
    "f": [
     "un seul diviseur",
     "trois diviseurs"
    ],
    "e": "Un nombre premier a <strong>exactement deux diviseurs</strong> : 1 et lui-même."
   },
   {
    "q": "Lequel de ces nombres est premier ?",
    "r": "23",
    "f": [
     "21",
     "27"
    ],
    "e": "<strong>23</strong> n'a que 1 et 23 comme diviseurs ; 21 = 3 × 7 et 27 = 3 × 9."
   },
   {
    "q": "Pourquoi est-ce que Sophie Germain n'a pas pu suivre les cours de l'École polytechnique ?",
    "r": "elle était interdite aux femmes",
    "f": [
     "elle habitait trop loin",
     "elle était trop jeune"
    ],
    "e": "L'École polytechnique était <strong>interdite aux femmes</strong>."
   },
   {
    "q": "Quel prix est-ce qu'elle a gagné en 1816 ?",
    "r": "le grand prix de l'Académie des sciences",
    "f": [
     "le prix Nobel",
     "une médaille olympique"
    ],
    "e": "Le <strong>grand prix de l'Académie des sciences</strong>, pour l'étude des plaques élastiques."
   }
  ],
  "cours": [
   1,
   2
  ],
  "portrait": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Ch%C3%A9garay_-_Sophie_Germain.png/1280px-Ch%C3%A9garay_-_Sophie_Germain.png",
   "leg": "Sophie Germain, dessin de Berthe Chégaray d'après un portrait d'elle jeune, publié en 1895"
  },
  "texte": "Je m'appelle Sophie Germain. Je suis née à Paris en 1776. [image: https://upload.wikimedia.org/wikipedia/commons/8/8b/Germain.jpeg | Sophie Germain, d'après un médaillon | 5] J'avais treize ans quand la Révolution a commencé. Enfermée chez moi, j'ai lu dans la bibliothèque de mon père l'histoire d'Archimède, et j'ai décidé de devenir mathématicienne. Mes parents s'y opposaient : la nuit, j'étudiais en cachette, à la lumière d'une bougie. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Portrait_de_Joseph-Louis_Lagrange_%281736-1813%29%2C_g%C3%A9om%C3%A8tre%2C_S434.jpg/1280px-Portrait_de_Joseph-Louis_Lagrange_%281736-1813%29%2C_g%C3%A9om%C3%A8tre%2C_S434.jpg | Joseph-Louis Lagrange, professeur à l'École polytechnique | enchaîné 10] Les femmes n'avaient pas le droit d'entrer à l'École polytechnique. Je me suis procuré les cours, et j'ai envoyé mes devoirs au professeur Lagrange sous un nom d'homme : Monsieur Le Blanc. Lagrange a été si étonné qu'il a voulu me rencontrer. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Carl_Friedrich_Gauss_1840_by_Jensen.jpg/1280px-Carl_Friedrich_Gauss_1840_by_Jensen.jpg | Carl Friedrich Gauss, portrait par Christian Albrecht Jensen, 1840 | enchaîné 10] J'ai aussi écrit au grand mathématicien allemand Carl Friedrich Gauss, toujours sous le nom de Monsieur Le Blanc, pour lui parler de mes recherches sur les nombres premiers. Un nombre premier n'a que deux diviseurs : un et lui-même, comme deux, trois, cinq, onze ou vingt-trois. Certains nombres premiers que j'ai étudiés portent aujourd'hui mon nom. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Germain_-_Recherches_sur_la_th%C3%A9orie_des_surfaces_%C3%A9lastiques%2C_1821_%28page_113_crop%29.jpg/1280px-Germain_-_Recherches_sur_la_th%C3%A9orie_des_surfaces_%C3%A9lastiques%2C_1821_%28page_113_crop%29.jpg | Une figure de l'ouvrage de Sophie Germain sur les surfaces élastiques, 1821 | enchaîné 10] En 1816, j'ai gagné le grand prix de l'Académie des sciences, pour mes travaux sur les vibrations des plaques élastiques. J'ai été la première femme à le recevoir. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Grave%2C_Sophie_Germain.jpg/1280px-Grave%2C_Sophie_Germain.jpg | La tombe de Sophie Germain, au cimetière du Père-Lachaise, à Paris | enchaîné 10] Je suis morte à Paris en 1831. [retour | 5]",
  "realisations": [
   {
    "rid": "toureiffel",
    "nom": "La tour Eiffel",
    "titre": "Je suis la tour Eiffel",
    "dates": "1889",
    "voix": "femme",
    "portrait": {
     "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Tour_Eiffel_Wikimedia_Commons.jpg/1280px-Tour_Eiffel_Wikimedia_Commons.jpg",
     "leg": "La tour Eiffel vue du Champ-de-Mars, à Paris"
    },
    "texte": "Je suis la tour Eiffel. J'ai été construite à Paris pour l'Exposition universelle de 1889, qui fêtait les cent ans de la Révolution française. [image: https://upload.wikimedia.org/wikipedia/commons/8/87/Gustave_Eiffel_1888_Nadar_%28cropped%29.jpg | Gustave Eiffel photographié par Nadar en 1888 | 5] Je porte le nom de l'ingénieur Gustave Eiffel, dont l'entreprise m'a construite. Deux de ses ingénieurs, Maurice Koechlin et Émile Nouguier, ont eu l'idée de mon dessin. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Louis-Emile_Durandelle%2C_The_Eiffel_Tower_-_State_of_the_Construction%2C_1888.jpg/1280px-Louis-Emile_Durandelle%2C_The_Eiffel_Tower_-_State_of_the_Construction%2C_1888.jpg | La tour Eiffel en construction, photographiée par Louis-Émile Durandelle en 1888 | enchaîné 10] Mon chantier a duré un peu plus de deux ans. Je suis faite de plus de dix-huit mille pièces de fer, assemblées par deux millions et demi de rivets. [image: https://upload.wikimedia.org/wikipedia/commons/f/f7/La_construction_de_la_Tour_Eiffel_en_1888.jpg | Le chantier de la tour Eiffel en 1888 | enchaîné 10] Chaque pièce a été calculée à l'avance. Les ingénieurs savaient comment le fer se déforme un peu sous le poids et sous la force du vent, puis reprend sa forme : c'est l'élasticité. Sophie Germain a été l'une des premières à mettre cette science en équations. Grâce à ces calculs, je peux me balancer de quelques centimètres sous le vent sans jamais tomber. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Les_savants_de_la_Tour_Eiffel.jpg/1280px-Les_savants_de_la_Tour_Eiffel.jpg | Des noms de savants gravés sur la frise du premier étage de la tour Eiffel | enchaîné 10] Sur ma frise, Gustave Eiffel a fait graver les noms de soixante-douze savants français, comme Navier et Cauchy, qui ont travaillé sur l'élasticité. Le nom de Sophie Germain n'y figure pas : aucune femme n'a été choisie. [image: https://upload.wikimedia.org/wikipedia/commons/5/5c/Eiffel_Tower_and_Exposition_Universelle_at_night%2C_Paris%2C_1889.jpg | La tour Eiffel illuminée pendant l'Exposition universelle de 1889 | enchaîné 10] Avec mes trois cents mètres, j'ai été pendant une quarantaine d'années le plus haut monument du monde. Aujourd'hui, je sers encore d'antenne pour la radio et la télévision, et je reçois des millions de visiteurs chaque année. [retour | 5]",
    "questions": [
     {
      "q": "Pour quel événement est-ce que la tour Eiffel a été construite ?",
      "r": "l'Exposition universelle de 1889",
      "f": [
       "les Jeux olympiques de 1924",
       "le couronnement de Napoléon"
      ],
      "e": "Pour <strong>l'Exposition universelle de 1889</strong>, cent ans après la Révolution."
     },
     {
      "q": "Le fer se déforme un peu sous une force, puis reprend sa forme. Comment nommer cette propriété ?",
      "r": "l'élasticité",
      "f": [
       "la gravité",
       "la radioactivité"
      ],
      "e": "C'est <strong>l'élasticité</strong>, que Sophie Germain a été l'une des premières à mettre en équations."
     },
     {
      "q": "Pourquoi est-ce que le nom de Sophie Germain n'est pas gravé sur la tour ?",
      "r": "aucune femme n'a été choisie parmi les 72 savants",
      "f": [
       "elle était étrangère",
       "elle n'avait rien découvert"
      ],
      "e": "Parmi les 72 noms, <strong>aucune femme</strong> n'a été choisie."
     }
    ]
   }
  ]
 },
 {
  "niveau": "4e – 3e",
  "nom": "Ada Lovelace",
  "dates": "1815 – 1852",
  "domaine": "Programmation",
  "retenir": "A écrit le premier programme destiné à une machine, la machine analytique de Charles Babbage.",
  "voix": "femme",
  "id": "lovelace",
  "partie": "nombres",
  "apres": "43-fonc",
  "titre": "Ada Lovelace, le premier programme",
  "questions": [
   {
    "q": "Qu'a écrit Ada Lovelace en 1843 ?",
    "r": "le premier programme informatique publié",
    "f": [
     "le premier roman policier",
     "le premier dictionnaire anglais"
    ],
    "e": "Dans ses notes, elle a écrit <strong>le premier programme informatique</strong> publié."
   },
   {
    "q": "Pour quelle machine ?",
    "r": "la machine analytique de Charles Babbage",
    "f": [
     "la machine à vapeur de James Watt",
     "la Pascaline"
    ],
    "e": "Pour <strong>la machine analytique</strong> imaginée par Charles Babbage."
   },
   {
    "q": "Comment est-ce que cette machine devait recevoir ses instructions ?",
    "r": "par des cartes perforées",
    "f": [
     "par la voix",
     "par un clavier"
    ],
    "e": "Par des <strong>cartes perforées</strong>, comme les métiers à tisser Jacquard."
   },
   {
    "q": "Qu\'est-ce qu\'une fonction f associe à chaque nombre x ?",
    "r": "un seul nombre, noté f(x)",
    "f": [
     "plusieurs nombres",
     "toujours le nombre 0"
    ],
    "e": "À chaque x, une fonction associe <strong>un seul</strong> nombre f(x)."
   },
   {
    "q": "Si f(x) = 2x + 1, que vaut f(3) ?",
    "r": "7",
    "f": [
     "6",
     "5"
    ],
    "e": "f(3) = 2 × 3 + 1 = <strong>7</strong>."
   }
  ],
  "cours": [
   3,
   4
  ],
  "portrait": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Ada_Lovelace_Chalon_portrait.jpg",
   "leg": "Ada Lovelace, portrait par Alfred Edward Chalon, vers 1840"
  },
  "texte": "Je m'appelle Ada Lovelace. Je suis née à Londres en 1815. [image: https://upload.wikimedia.org/wikipedia/commons/3/3c/Byron_1813_by_Phillips.jpg | Lord Byron, le père d'Ada, portrait par Thomas Phillips, 1813 | 5] Mon père était le célèbre poète Lord Byron, mais je ne l'ai presque pas connu. Ma mère m'a fait étudier les mathématiques et les sciences dès l'enfance. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Babbage_Difference_Engine.jpg/1280px-Babbage_Difference_Engine.jpg | La machine à différences de Charles Babbage, construite d'après ses plans par le Science Museum de Londres | enchaîné 10] À dix-sept ans, j'ai rencontré l'inventeur Charles Babbage. Il avait imaginé une énorme machine à calculer, faite de roues dentées. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Analytical_engine_trial_model%2C_Charles_Babbage%2C_1834-1871_-_Science_Museum%2C_London_-_DSC05565.jpg/1280px-Analytical_engine_trial_model%2C_Charles_Babbage%2C_1834-1871_-_Science_Museum%2C_London_-_DSC05565.jpg | Une partie de la machine analytique de Babbage, Science Museum, Londres | enchaîné 10] Puis il a imaginé une machine encore plus extraordinaire, la machine analytique, capable de suivre une suite d'instructions. Il n'a pu en construire qu'une petite partie. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/A_Jacquard_loom_showing_information_punchcards%2C_National_Museum_of_Scotland.jpg/1280px-A_Jacquard_loom_showing_information_punchcards%2C_National_Museum_of_Scotland.jpg | Un métier à tisser Jacquard et ses cartes perforées, musée national d'Écosse | enchaîné 10] Les instructions devaient être données par des cartes perforées, comme celles des métiers à tisser de Jacquard, qui commandent les dessins des tissus. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Diagram_for_the_computation_of_Bernoulli_numbers.jpg/1280px-Diagram_for_the_computation_of_Bernoulli_numbers.jpg | Le tableau d'Ada Lovelace pour calculer les nombres de Bernoulli, 1843 | enchaîné 10] En 1843, j'ai traduit un article sur cette machine, et j'y ai ajouté de longues notes. Dans l'une d'elles, j'ai écrit étape par étape comment la machine pouvait calculer une suite de nombres compliqués : c'est le premier programme informatique publié. Une machine comme celle-là reçoit des nombres et en calcule d'autres selon une règle, comme une fonction : on lui donne x, elle rend f de x. J'ai aussi compris qu'elle pourrait travailler sur autre chose que des nombres, par exemple sur la musique. Je suis morte à Londres en 1852, à trente-six ans. [retour | 5]",
  "realisations": [
   {
    "rid": "ordinateur",
    "nom": "L'ordinateur",
    "titre": "Je suis l'ordinateur",
    "dates": "XXe – XXIe siècle",
    "voix": "homme",
    "portrait": {
     "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg/1280px-Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg",
     "leg": "L'ENIAC, l'un des premiers ordinateurs électroniques, programmé par Glen Beck et Betty Snyder, aux États-Unis"
    },
    "texte": "Je suis l'ordinateur. Ada Lovelace a rêvé de moi en 1843, quand elle a écrit le premier programme pour la machine de Charles Babbage. Mais il a fallu attendre un siècle pour que je naisse vraiment. [image: https://upload.wikimedia.org/wikipedia/commons/1/16/Classic_shot_of_the_ENIAC.jpg | L'ENIAC, aux États-Unis, dans les années 1940 | 5] En 1946, aux États-Unis, l'un de mes premiers ancêtres électroniques, l'ENIAC, pesait près de trente tonnes et remplissait une grande salle. Il contenait près de dix-huit mille lampes électroniques, qui chauffaient beaucoup et grillaient souvent. Ce sont des femmes qui ont été ses premières programmeuses. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/A_replica_of_the_first_working_transistor.jpg/1280px-A_replica_of_the_first_working_transistor.jpg | Une copie du premier transistor, inventé en 1947 | enchaîné 10] En 1947, des chercheurs américains ont inventé le transistor, un tout petit interrupteur électronique sans pièce mobile. Il a remplacé les lampes. [image: https://upload.wikimedia.org/wikipedia/commons/3/30/Intel_4004_open.jpg | Le microprocesseur Intel 4004, 1971 | enchaîné 10] En 1971, on a réussi à graver tout un cerveau de calcul sur une puce de silicium plus petite qu'un ongle : le microprocesseur. Le premier contenait deux mille trois cents transistors. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Apple_II_at_Mus%C3%A9e_Bolo.jpg/1280px-Apple_II_at_Mus%C3%A9e_Bolo.jpg | Un ordinateur personnel Apple II, au musée Bolo de Lausanne | enchaîné 10] À la fin des années 1970, je suis entré dans les maisons et dans les écoles : je suis devenu l'ordinateur personnel. [image: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/BalticServers_data_center.jpg/1280px-BalticServers_data_center.jpg | Une salle de serveurs informatiques | enchaîné 10] Aujourd'hui, je suis partout : dans vos téléphones, les voitures, les hôpitaux, et dans d'immenses salles de serveurs qui font fonctionner Internet. Un téléphone contient des milliards de transistors. Mais je fais toujours ce qu'avait compris Ada Lovelace : je suis des instructions, un programme, étape par étape. [retour | 5]",
    "questions": [
     {
      "q": "En 1946, avec quoi est-ce que l'ENIAC fonctionnait ?",
      "r": "des lampes électroniques",
      "f": [
       "des transistors",
       "des roues dentées"
      ],
      "e": "Il contenait près de 18 000 <strong>lampes électroniques</strong>."
     },
     {
      "q": "Qu\'est-ce que le transistor, inventé en 1947 ?",
      "r": "un tout petit interrupteur électronique",
      "f": [
       "une grosse lampe",
       "un écran"
      ],
      "e": "Le <strong>transistor</strong> est un minuscule interrupteur sans pièce mobile."
     },
     {
      "q": "Que désigne un microprocesseur ?",
      "r": "un circuit de calcul gravé sur une puce de silicium",
      "f": [
       "un très petit clavier",
       "une pile électrique"
      ],
      "e": "C'est tout un <strong>circuit de calcul</strong> gravé sur une puce."
     }
    ]
   }
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Gustave Eiffel",
  "dates": "1832 – 1923",
  "domaine": "Longueurs et masses",
  "voix": "homme",
  "id": "eiffel",
  "partie": "grandeurs",
  "apres": "ce-perim",
  "titre": "Gustave Eiffel et sa tour de trois cents mètres",
  "retenir": "Ingénieur des ponts de fer, il a construit pour l'Exposition universelle de 1889 la tour Eiffel, haute de trois cents mètres à l'origine.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Buste_Eiffel_par_Bourdelle.jpg?width=1280",
   "leg": "Le buste de Gustave Eiffel, par Antoine Bourdelle, au pied de la tour"
  },
  "texte": "Je m'appelle Gustave Eiffel. Je suis né à Dijon en 1832. Je suis devenu ingénieur : je calculais et je construisais de grands ouvrages en fer, surtout des ponts pour les trains. [image: https://commons.wikimedia.org/wiki/Special:FilePath/00_0526_Viaduc_de_Garabit_-_D%C3%A9partement_Cantal%2C_Frankreich.jpg?width=1280 | Le viaduc de Garabit, dans le Cantal, un de mes ponts de fer | enchaîné 10] Pour bien construire, il faut tout mesurer : les longueurs en mètres, les masses en tonnes. Une seule erreur de calcul, et le pont pourrait tomber. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Tour_Eiffel%2C_Juillet_1888.jpg?width=1280 | Ma tour en construction, en juillet 1888 | enchaîné 10] Pour l'Exposition universelle de 1889, à Paris, j'ai construit une tour de fer immense. Il a fallu plus de dix-huit mille pièces de fer, assemblées avec deux millions et demi de rivets. Le chantier a duré un peu plus de deux ans. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Tour_Eiffel_Wikimedia_Commons.jpg?width=1280 | La tour Eiffel, vue du Champ-de-Mars | enchaîné 10] Ma tour mesurait trois cents mètres de haut : c'était alors le monument le plus haut du monde. Avec ses antennes, elle dépasse aujourd'hui trois cent trente mètres. Son fer pèse à lui seul plus de sept mille tonnes. Beaucoup de gens la trouvaient laide, et elle devait être démontée au bout de vingt ans. Elle est restée, et elle est devenue le symbole de Paris. Je suis mort en 1923. [retour | 5]",
  "questions": [
   {
    "q": "Quelle était la hauteur de la tour Eiffel à sa construction ?",
    "r": "trois cents mètres",
    "f": [
     "trente mètres",
     "trois mille mètres"
    ],
    "e": "<strong>300 mètres</strong>, et plus de 330 aujourd'hui avec ses antennes."
   },
   {
    "q": "Pour quel événement est-ce que la tour a été construite ?",
    "r": "l'Exposition universelle de 1889",
    "f": [
     "les Jeux olympiques de Paris",
     "le couronnement d'un roi"
    ],
    "e": "Pour l'<strong>Exposition universelle</strong> de 1889."
   },
   {
    "q": "En quelle unité est-ce qu'on mesure la masse du fer de la tour ?",
    "r": "en tonnes",
    "f": [
     "en mètres",
     "en litres"
    ],
    "e": "Plus de sept mille <strong>tonnes</strong> de fer."
   },
   {
    "q": "Quel était le métier de Gustave Eiffel ?",
    "r": "ingénieur",
    "f": [
     "boulanger",
     "peintre"
    ],
    "e": "Il était <strong>ingénieur</strong> et construisait des ponts de fer."
   },
   {
    "q": "Avec quel matériau est-ce que la tour Eiffel est construite ?",
    "r": "le fer",
    "f": [
     "la pierre",
     "le bois"
    ],
    "e": "En <strong>fer</strong>, comme ses ponts."
   }
  ],
  "cours": [
   0,
   2
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Khéops",
  "dates": "Pharaon d'Égypte, il y a environ quatre mille cinq cents ans",
  "domaine": "Les solides : la pyramide",
  "voix": "homme",
  "id": "kheops",
  "partie": "geometrie",
  "apres": "ce-solides",
  "titre": "Khéops et la grande pyramide",
  "retenir": "Pharaon d'Égypte, il a fait construire à Gizeh la plus grande des pyramides : un solide à base carrée, avec quatre faces en triangle.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kairo_Museum_Statuette_Cheops_03_%28cropped%29.jpg?width=1280",
   "leg": "La petite statuette d'ivoire de Khéops, au musée du Caire"
  },
  "texte": "Je m'appelle Khéops. J'étais pharaon, le roi de l'Égypte, il y a environ quatre mille cinq cents ans. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Kairo_Museum_Statuette_Cheops_03_%28cropped%29.jpg?width=1280 | Ma statuette d'ivoire, haute comme ton doigt | enchaîné 10] De moi, on n'a retrouvé qu'une toute petite statue en ivoire, à peine plus haute que ton doigt. Mais j'ai laissé le plus grand monument de l'Antiquité : ma pyramide, à Gizeh, près du Nil. C'est là qu'on devait garder mon corps après ma mort. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Kheops-Pyramid.jpg?width=1280 | Ma pyramide, à Gizeh | enchaîné 10] Ma pyramide est un solide. Sa base est un carré, et elle a quatre faces en forme de triangle, qui se rejoignent tout en haut, au sommet. Elle a donc cinq faces en tout, en comptant la base. Chaque côté de la base mesure environ deux cent trente mètres. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Pyramides_de_Guiz%C3%A8h_-_vue_g%C3%A9n%C3%A9rale_des_pyramides%2C_prise_du_sud-est_-_dessin_-_C%C3%A9cile_del._-_btv1b53096718q.jpg?width=1280 | Les pyramides de Gizeh, dessinées par un voyageur il y a deux cents ans | enchaîné 10] Des milliers d'ouvriers ont taillé et déplacé plus de deux millions de blocs de pierre. Pendant près de quatre mille ans, ma pyramide a été le monument le plus haut du monde. C'est la seule des sept merveilles du monde antique qui existe encore. [retour | 5]",
  "questions": [
   {
    "q": "Quelle est la forme de la base de la pyramide de Khéops ?",
    "r": "un carré",
    "f": [
     "un cercle",
     "un triangle"
    ],
    "e": "La base est un <strong>carré</strong>."
   },
   {
    "q": "Quelle forme ont les faces de côté de la pyramide ?",
    "r": "des triangles",
    "f": [
     "des rectangles",
     "des cercles"
    ],
    "e": "Quatre faces en <strong>triangle</strong>."
   },
   {
    "q": "Combien de faces a la pyramide, en comptant la base ?",
    "r": "cinq",
    "f": [
     "quatre",
     "six"
    ],
    "e": "Quatre triangles et un carré : <strong>cinq</strong> faces."
   },
   {
    "q": "Qui était Khéops ?",
    "r": "un pharaon, roi de l'Égypte",
    "f": [
     "un empereur romain",
     "un chevalier du Moyen Âge"
    ],
    "e": "Un <strong>pharaon</strong> d'Égypte."
   },
   {
    "q": "Près de quel fleuve se trouve la pyramide ?",
    "r": "le Nil",
    "f": [
     "la Seine",
     "le Rhin"
    ],
    "e": "À Gizeh, près du <strong>Nil</strong>."
   }
  ],
  "cours": [
   0,
   2
  ]
 },
 {
  "niveau": "6e – 5e",
  "nom": "Ahmès",
  "dates": "Scribe égyptien, il y a environ trois mille cinq cents ans",
  "domaine": "Les fractions",
  "voix": "homme",
  "id": "ahmes",
  "partie": "nombres",
  "apres": "65-frac",
  "titre": "Ahmès, le scribe des fractions",
  "retenir": "Scribe égyptien, il a recopié le papyrus Rhind, le plus célèbre livre de mathématiques de l'Égypte ancienne, où les fractions s'écrivent comme des sommes de fractions de numérateur 1.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Egyptian_A%27h-mos%C3%A8_or_Rhind_Papyrus_%281065x1330%29.png?width=1280",
   "leg": "Une partie du papyrus Rhind, recopié par le scribe Ahmès"
  },
  "texte": "Je m'appelle Ahmès. J'étais scribe en Égypte, il y a environ trois mille cinq cents ans. Un scribe savait lire, écrire et compter : un métier rare et respecté. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Rhind_Mathematical_Papyrus.jpg?width=1280 | Un détail du papyrus Rhind, au British Museum, à Londres | enchaîné 10] J'ai recopié, sur un long rouleau de papyrus, un livre de mathématiques plus ancien encore. Il commence par ces mots : méthode pour entrer dans la connaissance de toutes les choses. On y trouve des problèmes de partage, de pains, de grains, d'aires de champs, et de pyramides. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Egyptian_A%27h-mos%C3%A8_or_Rhind_Papyrus_%281065x1330%29.png?width=1280 | Une autre partie du papyrus | enchaîné 10] Nous, les Égyptiens, nous écrivions les fractions d'une façon particulière : seulement avec des fractions dont le numérateur est un, comme un tiers ou un cinquième. Pour écrire deux cinquièmes, j'écrivais un tiers plus un quinzième. Mon papyrus contient tout un tableau de ces calculs. [image: https://commons.wikimedia.org/wiki/Special:FilePath/The_Wedjat-Eye_Amulets%2C_that_signify_the_left_eye_of_Horus%2C_supposedly_protecting_the_wearer_from_Evil_Eye%2C_Birmingham_Museum_and_Art_Gallery.jpg?width=1280 | Des amulettes en forme d'œil d'Horus | enchaîné 10] Pour partager le grain, les scribes utilisaient aussi des moitiés, des quarts, des huitièmes, et ainsi de suite. Mon rouleau a été acheté en Égypte, à Louxor, par un Écossais, Henry Rhind, en 1858. Voilà pourquoi on l'appelle le papyrus Rhind. Il est aujourd'hui au British Museum, à Londres. [retour | 5]",
  "questions": [
   {
    "q": "Quel était le métier d'Ahmès ?",
    "r": "scribe",
    "f": [
     "pharaon",
     "marin"
    ],
    "e": "Un <strong>scribe</strong> savait lire, écrire et compter."
   },
   {
    "q": "Comment est-ce que les Égyptiens écrivaient les fractions ?",
    "r": "comme des sommes de fractions dont le numérateur est un",
    "f": [
     "toujours avec un numérateur égal à dix",
     "avec des nombres à virgule, comme nous"
    ],
    "e": "Deux cinquièmes = <strong>un tiers + un quinzième</strong>."
   },
   {
    "q": "Pourquoi est-ce que le papyrus s'appelle « Rhind » ?",
    "r": "du nom d'Henry Rhind, l'Écossais qui l'a acheté en 1858",
    "f": [
     "du nom du fleuve qui traverse l'Égypte",
     "du nom du pharaon qui l'a commandé"
    ],
    "e": "Henry <strong>Rhind</strong> l'a acheté à Louxor."
   },
   {
    "q": "Quel problème est-ce qu'on trouve dans le papyrus Rhind ?",
    "r": "des partages de pains et de grains",
    "f": [
     "des calculs de vitesse de trains",
     "des problèmes de monnaie en euros"
    ],
    "e": "Des <strong>partages</strong>, des aires, des pyramides."
   },
   {
    "q": "Où est conservé aujourd'hui le papyrus Rhind ?",
    "r": "au British Museum, à Londres",
    "f": [
     "au musée du Louvre, à Paris",
     "au musée du Caire, en Égypte"
    ],
    "e": "Au <strong>British Museum</strong>, à Londres."
   }
  ],
  "cours": [
   1
  ]
 },
 {
  "niveau": "4e – 3e",
  "nom": "Évariste Galois",
  "dates": "1811 – 1832",
  "domaine": "Les équations",
  "voix": "homme",
  "id": "galois",
  "partie": "nombres",
  "apres": "43-equ",
  "titre": "Évariste Galois, le génie des équations",
  "retenir": "Mort à vingt ans, il a découvert quand une équation peut se résoudre par une formule, en inventant la notion de groupe, une des bases des mathématiques modernes.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%C3%89variste_Galois_par_son_fr%C3%A8re.jpg?width=1280",
   "leg": "Évariste Galois, dessiné de mémoire par son frère"
  },
  "texte": "Je m'appelle Évariste Galois. Je suis né à Bourg-la-Reine, près de Paris, en 1811. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Evariste_Galois._Maison_natale.jpg?width=1280 | Ma maison natale, à Bourg-la-Reine | enchaîné 10] Au lycée Louis-le-Grand, à Paris, je m'ennuyais en classe, jusqu'au jour où j'ai découvert les mathématiques. Alors je n'ai plus pensé qu'à elles. Mais j'ai échoué deux fois au concours de l'École polytechnique : mes examinateurs ne comprenaient pas mes réponses. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Fa%C3%A7ade_du_lyc%C3%A9e_Louis-le-Grand%2C_123_rue_Saint-Jacques%2C_5%C3%A8me_arrondissement%2C_Paris%2C_PH78868.jpg?width=1280 | Le lycée Louis-le-Grand, à Paris | enchaîné 10] Une question m'obsédait : quand est-ce qu'on peut résoudre une équation par une formule ? Pour les équations du premier degré, comme celles que tu apprends, c'est facile. Pour celles du deuxième degré, on connaît une formule depuis longtemps. Mais au-delà ? J'ai trouvé la réponse en étudiant la façon dont les solutions d'une équation peuvent s'échanger entre elles. J'ai inventé pour cela une notion nouvelle : le groupe. [image: https://commons.wikimedia.org/wiki/Special:FilePath/%C3%89variste_Galois_par_son_fr%C3%A8re.jpg?width=1280 | Mon portrait, dessiné par mon frère | enchaîné 10] J'étais aussi un républicain passionné, et j'ai été mis en prison pour mes idées. En 1832, à vingt ans, je me suis battu en duel. La nuit d'avant, j'ai écrit à mon ami Auguste Chevalier une longue lettre pour résumer toutes mes découvertes. Je suis mort le lendemain du duel. [image: https://commons.wikimedia.org/wiki/Special:FilePath/%C3%89variste_Galois_tombe.jpg?width=1280 | Un monument à ma mémoire, à Bourg-la-Reine | enchaîné 10] Pendant des années, personne n'a compris mes idées. Puis on les a publiées, et elles sont devenues une des bases des mathématiques d'aujourd'hui : on parle de la théorie de Galois. [retour | 5]",
  "questions": [
   {
    "q": "Quelle question obsédait Évariste Galois ?",
    "r": "quand une équation peut se résoudre par une formule",
    "f": [
     "comment mesurer la hauteur des montagnes",
     "comment calculer la vitesse de la lumière"
    ],
    "e": "La <strong>résolution des équations</strong>."
   },
   {
    "q": "Quelle notion nouvelle est-ce que Galois a inventée ?",
    "r": "le groupe",
    "f": [
     "le nombre zéro",
     "la fraction"
    ],
    "e": "La notion de <strong>groupe</strong>."
   },
   {
    "q": "À quel âge est-ce que Galois est mort ?",
    "r": "à vingt ans",
    "f": [
     "à quarante ans",
     "à soixante-dix ans"
    ],
    "e": "À <strong>vingt ans</strong>, après un duel."
   },
   {
    "q": "Qu'est-ce que Galois a fait la nuit avant son duel ?",
    "r": "il a écrit une lettre pour résumer ses découvertes",
    "f": [
     "il a brûlé tous ses cahiers de mathématiques",
     "il a passé le concours de Polytechnique"
    ],
    "e": "Une lettre à son ami <strong>Auguste Chevalier</strong>."
   },
   {
    "q": "Pourquoi est-ce que Galois a échoué au concours de Polytechnique ?",
    "r": "parce que ses examinateurs ne comprenaient pas ses réponses",
    "f": [
     "parce qu'il ne savait pas résoudre les équations du premier degré",
     "parce qu'il était arrivé en retard à toutes les épreuves"
    ],
    "e": "Ses idées étaient <strong>trop nouvelles</strong>."
   }
  ],
  "cours": [
   0,
   1
  ]
 },
 {
  "niveau": "4e – 3e",
  "nom": "Les mosaïques de l'Alhambra",
  "dates": "Grenade, Espagne, XIIIe et XIVe siècles",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-alhambra",
  "partie": "geometrie",
  "apres": "43-transl",
  "titre": "Une œuvre : les mosaïques de l'Alhambra",
  "oeuvre": true,
  "retenir": "Le palais de l'Alhambra, à Grenade, est couvert de mosaïques où un même motif se répète par translations, rotations et symétries.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Tassellatura_alhambra.jpg?width=1280",
   "leg": "Une mosaïque de l'Alhambra, à Grenade"
  },
  "texte": "Tu viens d'étudier les translations et les rotations. Voici l'un des plus beaux endroits du monde pour les voir à l'œuvre : l'Alhambra, à Grenade, dans le sud de l'Espagne. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Alhambra_%281%29.JPG?width=1280 | Le palais de l'Alhambra, à Grenade | enchaîné 10] C'est un ensemble de palais et de jardins construit par les sultans musulmans de Grenade, la dynastie des Nasrides, aux treizième et quatorzième siècles. Ses murs sont couverts de décors d'une finesse extraordinaire. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Tassellatura_alhambra.jpg?width=1280 | Un pavage de l'Alhambra | enchaîné 10] Regarde ces mosaïques de petits carreaux de céramique colorés. Les artisans ont dessiné un motif, puis l'ont répété encore et encore, en le faisant glisser : c'est une translation. Ils l'ont aussi fait tourner autour d'un point : c'est une rotation. Ainsi, les motifs couvrent tout le mur, sans trou et sans chevauchement : c'est un pavage. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Granada_-_Alhambra%2C_Patio_del_Cuarto_Dorado%2C_azulejos_1.jpg?width=1280 | Les carreaux du patio de la Chambre dorée | enchaîné 10] Bien plus tard, au dix-neuvième siècle, les mathématiciens ont montré qu'il n'existe que dix-sept façons différentes de paver un plan en répétant un motif. Les artisans de l'Alhambra en avaient déjà trouvé un grand nombre, sans formule, seulement avec leur œil et leur savoir-faire. [image: https://commons.wikimedia.org/wiki/Special:FilePath/D%C3%A9cors_arabes_Alhambra_Granada_Spain.jpg?width=1280 | D'autres décors de l'Alhambra | enchaîné 10] Au vingtième siècle, l'artiste néerlandais Maurits Escher est venu dessiner ces mosaïques, et elles lui ont inspiré ses célèbres pavages d'oiseaux, de poissons et de lézards. [retour | 5]",
  "questions": [
   {
    "q": "Dans quelle ville se trouve l'Alhambra ?",
    "r": "à Grenade, en Espagne",
    "f": [
     "à Rome, en Italie",
     "au Caire, en Égypte"
    ],
    "e": "À <strong>Grenade</strong>, dans le sud de l'Espagne."
   },
   {
    "q": "Comment s'appelle la transformation qui fait glisser un motif sans le tourner ?",
    "r": "une translation",
    "f": [
     "une rotation",
     "une homothétie"
    ],
    "e": "Faire glisser, c'est une <strong>translation</strong>."
   },
   {
    "q": "Comment s'appelle la transformation qui fait tourner un motif autour d'un point ?",
    "r": "une rotation",
    "f": [
     "une translation",
     "une symétrie axiale"
    ],
    "e": "Tourner autour d'un point, c'est une <strong>rotation</strong>."
   },
   {
    "q": "Combien est-ce qu'il existe de façons différentes de paver un plan en répétant un motif ?",
    "r": "dix-sept",
    "f": [
     "trois",
     "cent"
    ],
    "e": "<strong>Dix-sept</strong>, ont montré les mathématiciens."
   },
   {
    "q": "Quel artiste a été inspiré par les mosaïques de l'Alhambra ?",
    "r": "Maurits Escher",
    "f": [
     "Claude Monet",
     "Léonard de Vinci"
    ],
    "e": "<strong>Escher</strong> y a dessiné les pavages qui l'ont inspiré."
   }
  ],
  "cours": [
   1,
   2
  ]
 }
];
/* ============================================================
   16 déc. 2026 (Stéphane) : LES DIAPORAMAS D'ŒUVRES D'ART, dans le parcours comme les savants.
   Une narratrice présente l'œuvre et la relie à l'exercice d'avant et à celui d'après ;
   puis quatre questions. Les œuvres viennent des fichiers de Mnemart (colonnes « Lien programme »).
   ============================================================ */
SAVANTS.push(...[
 {
  "niveau": "CE1 – CE2",
  "nom": "Femme tenant une balance",
  "dates": "Johannes Vermeer, 1662 – 1665",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-femme-balance",
  "partie": "grandeurs",
  "apres": "ce-masse",
  "titre": "Une œuvre : la Femme à la balance de Vermeer",
  "retenir": "Un tableau de Johannes Vermeer : une femme tient une petite balance à plateaux, en équilibre, pour peser des perles ou de l'or.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Johannes_Vermeer_-_Woman_Holding_a_Balance_-_Google_Art_Project.jpg?width=1280",
   "leg": "Femme tenant une balance, Johannes Vermeer, 1662 – 1665, National Gallery of Art, Washington"
  },
  "texte": "Tu viens d'apprendre à mesurer des masses et des contenances. Voici une jeune femme, il y a plus de trois cent cinquante ans, aux Pays-Bas. Le peintre Johannes Vermeer l'a peinte entre 1662 et 1665. Le tableau est à Washington, aux États-Unis. Elle tient délicatement, entre deux doigts, une petite balance à deux plateaux. Elle attend que les plateaux s'arrêtent et soient bien à la même hauteur : la balance est alors en équilibre. Sur la table, devant elle, il y a des perles, un collier et des pièces d'or. À l'époque, on pesait l'or et l'argent pour connaître leur valeur. Quand les deux plateaux sont à la même hauteur, ce qu'il y a dans un plateau a la même masse que ce qu'il y a dans l'autre. Regarde la lumière douce qui vient de la fenêtre, à gauche : elle éclaire le visage calme de la femme, toute concentrée sur sa pesée. Dans l'exercice suivant, tu vas compter avec la monnaie.",
  "questions": [
   {
    "q": "Quel instrument tient la femme du tableau ?",
    "r": "une balance",
    "f": [
     "une règle",
     "une horloge"
    ],
    "e": "Elle tient une petite <strong>balance</strong> à deux plateaux."
   },
   {
    "q": "Les deux plateaux sont à la même hauteur. Comment est la balance ?",
    "r": "en équilibre",
    "f": [
     "cassée",
     "vide"
    ],
    "e": "La balance est <strong>en équilibre</strong> : les deux plateaux ont la même masse."
   },
   {
    "q": "Qui a peint la <em>Femme tenant une balance</em> ?",
    "r": "Johannes Vermeer",
    "f": [
     "Rembrandt",
     "Claude Monet"
    ],
    "e": "C'est <strong>Johannes Vermeer</strong>."
   },
   {
    "q": "Pourquoi est-ce qu'on pesait l'or et l'argent autrefois ?",
    "r": "pour connaître leur valeur",
    "f": [
     "pour les faire fondre",
     "pour jouer"
    ],
    "e": "On les pesait <strong>pour connaître leur valeur</strong>."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Johannes VERMEER",
  "artiste": "Johannes Vermeer"
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Carré noir sur fond blanc",
  "dates": "Kasimir Malevitch, 1915",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-carre-noir",
  "partie": "geometrie",
  "apres": "ce-figures",
  "titre": "Une œuvre : le Carré noir de Malevitch",
  "retenir": "Un tableau de Kasimir Malevitch (1915) : un simple carré noir sur fond blanc, l'une des premières œuvres entièrement abstraites.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A7%D1%91%D1%80%D0%BD%D1%8B%D0%B9_%D1%81%D1%83%D0%BF%D1%80%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D0%B2%D0%B0%D0%B4%D1%80%D0%B0%D1%82._1915._%D0%93%D0%A2%D0%93.png?width=1280",
   "leg": "Carré noir sur fond blanc, Kasimir Malevitch, 1915, Galerie Tretiakov, Moscou"
  },
  "texte": "Tu viens d'apprendre à reconnaître les figures planes : le carré, le rectangle, le triangle, le cercle. Voici l'un des tableaux les plus étonnants du vingtième siècle : un carré noir, sur un fond blanc. C'est tout. Il a été peint en 1915 par le peintre russe Kasimir Malevitch. Il est à Moscou. Pourquoi peindre seulement un carré ? Malevitch voulait une peinture qui ne représente plus rien du monde réel : ni personne, ni paysage, ni objet. Seulement une forme et une couleur. On appelle cela l'art abstrait. Le carré, avec ses quatre côtés égaux et ses quatre angles droits, était pour lui la forme la plus simple et la plus pure. Quand il l'a exposé pour la première fois, Malevitch l'a accroché tout en haut, dans un coin de la salle, comme on accrochait les objets les plus précieux dans les maisons russes. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Woodcutter_by_Kazimir_Malevich.jpg?width=1280 | Le Bûcheron, peint par Malevitch quelques années plus tôt | 5] Quelques années plus tôt, Malevitch peignait encore des personnages, comme ce bûcheron fait de cylindres et de cônes. Peu à peu, il n'a gardé que les formes. Dans l'exercice suivant, tu vas découvrir les solides. [retour | 5]",
  "questions": [
   {
    "q": "Quelle figure est-ce que Malevitch a peinte en noir ?",
    "r": "un carré",
    "f": [
     "un cercle",
     "un triangle"
    ],
    "e": "C'est un <strong>carré</strong> noir sur fond blanc."
   },
   {
    "q": "Combien est-ce qu'un carré a de côtés égaux ?",
    "r": "quatre",
    "f": [
     "trois",
     "six"
    ],
    "e": "Le carré a <strong>quatre</strong> côtés égaux et quatre angles droits."
   },
   {
    "q": "Comment nommer un art qui ne représente rien du monde réel ?",
    "r": "l'art abstrait",
    "f": [
     "le portrait",
     "le paysage"
    ],
    "e": "C'est l'<strong>art abstrait</strong>."
   },
   {
    "q": "De quel pays était Malevitch ?",
    "r": "la Russie",
    "f": [
     "la France",
     "l'Italie"
    ],
    "e": "Malevitch était un peintre <strong>russe</strong>."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Kazimir MALEVICH",
  "artiste": "Kasimir Malevitch"
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Quelques cercles",
  "dates": "Wassily Kandinsky, 1926",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-kandinsky-cercles",
  "partie": "geometrie",
  "apres": "ce-cercle",
  "titre": "Une œuvre : Quelques cercles de Kandinsky",
  "retenir": "Un tableau de Wassily Kandinsky (1926) : des cercles de toutes tailles et de toutes couleurs flottent sur un fond sombre.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Vassily_Kandinsky%2C_1926_-_Several_Circles%2C_Gugg_0910_25.jpg?width=1280",
   "leg": "Quelques cercles, Wassily Kandinsky, 1926, Musée Guggenheim, New York"
  },
  "texte": "Tu viens d'apprendre à tracer des cercles avec un compas. Voici un tableau rempli de cercles ! Il s'appelle *Quelques cercles*. Il a été peint en 1926 par Wassily Kandinsky. Il est à New York, au musée Guggenheim. Sur un fond très sombre, comme le ciel de la nuit, flottent des cercles de toutes les tailles : un grand cercle noir entouré de bleu, des petits cercles rouges, jaunes, verts, violets. Certains cercles se superposent. Là où ils se croisent, la couleur change, comme si les cercles étaient transparents. Pour Kandinsky, le cercle était la forme la plus parfaite : tous ses points sont à la même distance du centre. C'est justement ce que fait le compas : la pointe reste au centre, la mine tourne toujours à la même distance. Kandinsky disait aussi que les couleurs et les formes sont comme de la musique : chaque cercle est une note. Dans l'exercice suivant, tu vas apprendre à te repérer sur un quadrillage.",
  "questions": [
   {
    "q": "Quelle figure remplit le tableau de Kandinsky ?",
    "r": "le cercle",
    "f": [
     "le carré",
     "le triangle"
    ],
    "e": "Le tableau est rempli de <strong>cercles</strong>."
   },
   {
    "q": "Quel instrument sert à tracer un cercle ?",
    "r": "le compas",
    "f": [
     "l'équerre",
     "la balance"
    ],
    "e": "On trace un cercle avec un <strong>compas</strong>."
   },
   {
    "q": "Où sont les points d'un cercle par rapport à son centre ?",
    "r": "tous à la même distance",
    "f": [
     "tous très loin",
     "tous collés au centre"
    ],
    "e": "Tous les points d'un cercle sont <strong>à la même distance du centre</strong>."
   },
   {
    "q": "Qui a peint <em>Quelques cercles</em> ?",
    "r": "Wassily Kandinsky",
    "f": [
     "Piet Mondrian",
     "Pablo Picasso"
    ],
    "e": "C'est <strong>Wassily Kandinsky</strong>, en 1926."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Wassily KANDINSKY",
  "artiste": "Wassily Kandinsky"
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Composition II en rouge, bleu et jaune",
  "dates": "Piet Mondrian, 1930",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-mondrian",
  "partie": "grandeurs",
  "apres": "cm-aire",
  "titre": "Une œuvre : la Composition en rouge, bleu et jaune de Mondrian",
  "retenir": "Un tableau de Piet Mondrian (1930) : des rectangles et des carrés séparés par des lignes noires, en rouge, bleu, jaune et blanc.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Piet_Mondriaan%2C_1930_-_Mondrian_Composition_II_in_Red%2C_Blue%2C_and_Yellow.jpg?width=1280",
   "leg": "Composition II en rouge, bleu et jaune, Piet Mondrian, 1930, Kunsthaus, Zurich"
  },
  "texte": "Tu viens de calculer des aires et des périmètres de rectangles et de carrés. Voici un tableau fait uniquement de rectangles et de carrés : la *Composition deux en rouge, bleu et jaune*, peinte en 1930 par le peintre néerlandais Piet Mondrian. Elle est à Zurich, en Suisse. Des lignes noires, toutes horizontales ou verticales, découpent la toile. Elles se croisent toujours à angle droit. Le plus grand carré, en haut à droite, est rouge. En bas à gauche, un petit rectangle bleu. En bas à droite, un tout petit rectangle jaune. Le reste est blanc. Mondrian cherchait l'équilibre : une grande surface rouge est compensée par de petites surfaces bleue et jaune. Il comparait les aires de ses rectangles, comme tu viens de le faire. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Piet_Mondrian%2C_1942_-_Broadway_Boogie_Woogie.jpg?width=1280 | Broadway Boogie Woogie, peint par Mondrian à New York, en 1942 | 5] Plus tard, à New York, il a peint les rues de la ville vues d'en haut, comme un quadrillage clignotant de petits carrés de couleur. Dans l'exercice suivant, tu vas mesurer des angles. [retour | 5]",
  "questions": [
   {
    "q": "Quelles figures composent le tableau de Mondrian ?",
    "r": "des rectangles et des carrés",
    "f": [
     "des cercles",
     "des triangles"
    ],
    "e": "Le tableau est fait de <strong>rectangles et de carrés</strong>."
   },
   {
    "q": "Comment se croisent les lignes noires de Mondrian ?",
    "r": "à angle droit",
    "f": [
     "en biais",
     "en cercle"
    ],
    "e": "Elles sont horizontales ou verticales et se croisent <strong>à angle droit</strong>."
   },
   {
    "q": "Quelle est la plus grande surface de couleur du tableau ?",
    "r": "le carré rouge",
    "f": [
     "le rectangle jaune",
     "le rectangle bleu"
    ],
    "e": "Le grand <strong>carré rouge</strong>, en haut à droite."
   },
   {
    "q": "Comment est-ce qu'on calcule l'aire d'un rectangle ?",
    "r": "longueur × largeur",
    "f": [
     "longueur + largeur",
     "longueur × 4"
    ],
    "e": "Aire du rectangle = <strong>longueur × largeur</strong>."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Piet MONDRIAN",
  "artiste": "Piet Mondrian"
 },
 {
  "niveau": "6e – 5e",
  "nom": "La Cène",
  "dates": "Léonard de Vinci, 1495 – 1498",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-cene",
  "partie": "geometrie",
  "apres": "65-angles",
  "titre": "Une œuvre : La Cène de Léonard de Vinci",
  "retenir": "Une peinture murale de Léonard de Vinci à Milan (entre 1495 et 1498) : toutes les lignes du décor se rejoignent en un point de fuite, sur le visage du Christ.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Leonardo_da_Vinci_%281452-1519%29_-_The_Last_Supper_%281495-1498%29.jpg?width=1280",
   "leg": "La Cène, Léonard de Vinci, 1495 – 1498, Église Santa Maria delle Grazie, Milan"
  },
  "texte": "Tu viens de travailler sur les angles et les droites qui se coupent. Voici l'une des peintures les plus célèbres du monde : *La Cène*, peinte par Léonard de Vinci entre 1495 et 1498, sur le mur d'un réfectoire, à Milan. On y voit le dernier repas du Christ avec ses douze apôtres. Léonard a peint une salle qui semble prolonger la vraie salle du réfectoire. Pour donner cette impression de profondeur, il a utilisé la perspective. Prolonge les lignes du plafond, les bords de la table et les bords des tapisseries sur les murs : ce sont des droites qui se coupent toutes en un seul point. On l'appelle le point de fuite. Et où se trouve ce point de fuite ? Exactement sur la tempe du Christ, au centre du tableau. Toutes les lignes conduisent notre regard vers lui. Les historiens de l'art ont même retrouvé, dans le plâtre, le petit trou du clou que Léonard a planté à cet endroit pour y attacher des cordelettes et tracer ses lignes. Dans l'exercice suivant, tu vas étudier les parallélogrammes.",
  "questions": [
   {
    "q": "Comment s'appelle le point où se rejoignent toutes les lignes de la perspective ?",
    "r": "le point de fuite",
    "f": [
     "le point final",
     "le centre du cercle"
    ],
    "e": "C'est le <strong>point de fuite</strong>."
   },
   {
    "q": "Où se trouve le point de fuite de <em>La Cène</em> ?",
    "r": "sur le visage du Christ",
    "f": [
     "sur la table",
     "en bas à gauche"
    ],
    "e": "Il est sur <strong>la tempe du Christ</strong>, au centre du tableau."
   },
   {
    "q": "Qui a peint <em>La Cène</em> ?",
    "r": "Léonard de Vinci",
    "f": [
     "Raphaël",
     "Michel-Ange"
    ],
    "e": "C'est <strong>Léonard de Vinci</strong>, à Milan."
   },
   {
    "q": "À quoi sert la perspective ?",
    "r": "à donner une impression de profondeur",
    "f": [
     "à mesurer les angles",
     "à colorier plus vite"
    ],
    "e": "La perspective donne <strong>une impression de profondeur</strong>."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Léonard de VINCI",
  "artiste": "Léonard de Vinci"
 },
 {
  "niveau": "4e – 3e",
  "nom": "Les Tricheurs",
  "dates": "le Caravage, 1596",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-tricheurs",
  "partie": "grandeurs",
  "apres": "43-proba",
  "titre": "Une œuvre : Les Tricheurs du Caravage",
  "retenir": "Un tableau du Caravage (1596) : un jeune homme naïf joue aux cartes contre deux tricheurs ; tricher, c'est fausser le hasard.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Caravaggio_-_The_Cardsharps_%281596-97%29_Kimbell_Art_Museum.jpg?width=1280",
   "leg": "Les Tricheurs, le Caravage, 1596, Musée d'art Kimbell, Fort Worth"
  },
  "texte": "Tu viens de calculer des probabilités : la chance qu'un événement se produise, quand tout est dû au hasard. Voici une partie de cartes, peinte vers 1596 par le Caravage, un peintre italien. Le tableau est aux États-Unis, à Fort Worth, au Texas. À gauche, un jeune homme bien habillé regarde ses cartes, très sérieux. Il ne se doute de rien. En face, un autre joueur cache dans son dos des cartes qu'il a glissées dans sa ceinture. Et derrière le jeune homme, un complice regarde son jeu et fait des signes avec ses doigts, à travers le gant troué ! Au jeu de cartes honnête, chaque carte a la même chance d'être tirée : c'est ce qui permet de calculer les probabilités. Les tricheurs, eux, ne laissent rien au hasard : la partie est perdue d'avance pour le jeune homme. [image: https://commons.wikimedia.org/wiki/Special:FilePath/The_Card_Players_MET_DP231550.jpg?width=1280 | Les Joueurs de cartes, de Paul Cézanne | 5] Trois siècles plus tard, Paul Cézanne a peint des paysans de Provence qui jouent aux cartes, calmement, sans tricher. Dans l'exercice suivant, tu vas calculer des médianes, des étendues et des moyennes. [retour | 5]",
  "questions": [
   {
    "q": "Que font les deux hommes face au jeune joueur ?",
    "r": "ils trichent",
    "f": [
     "ils l'aident",
     "ils dorment"
    ],
    "e": "Ce sont deux <strong>tricheurs</strong> : l'un cache des cartes, l'autre fait des signes."
   },
   {
    "q": "Dans un jeu de cartes honnête, qu\'est-ce que chaque carte a ?",
    "r": "la même chance d'être tirée",
    "f": [
     "plus de chance si elle est rouge",
     "aucune chance"
    ],
    "e": "Chaque carte a <strong>la même chance d'être tirée</strong>."
   },
   {
    "q": "Qui a peint <em>Les Tricheurs</em> ?",
    "r": "le Caravage",
    "f": [
     "Cézanne",
     "Vermeer"
    ],
    "e": "C'est <strong>le Caravage</strong>, un peintre italien."
   },
   {
    "q": "Dans un jeu de cinquante-deux cartes, quelle est la probabilité de tirer un as ?",
    "r": "4 sur 52, soit 1 sur 13",
    "f": [
     "1 sur 2",
     "1 sur 52"
    ],
    "e": "Il y a 4 as : la probabilité est de <strong>4/52 = 1/13</strong>."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Michelangelo MERISI",
  "artiste": "le Caravage"
 }
]);
/* ============================================================
   16 déc. 2026 (Stéphane) : LES DIAPORAMAS DE MÉTIERS (cases vertes), dans le parcours comme les savants.
   ============================================================ */
SAVANTS.push(...[
 {
  "niveau": "CE1 – CE2",
  "nom": "Caissier",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-caissier",
  "partie": "grandeurs",
  "apres": "ce-monnaie",
  "titre": "Un métier : caissier",
  "retenir": "Le caissier enregistre les achats, annonce le total et rend la monnaie : il calcule vite et sans erreur.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Cash_register_Japan2007.JPG?width=1280",
   "leg": "Des caisses enregistreuses dans un magasin"
  },
  "texte": "Tu viens de compter avec la monnaie. C'est le travail de tous les jours du caissier, ou de la caissière. Au supermarché, le caissier passe chaque article devant le lecteur : un petit bip, et le prix s'affiche. À la fin, la caisse fait l'addition et annonce le total. Si le client paie avec un billet, le caissier doit rendre la monnaie. Par exemple, pour un achat de sept euros payé avec un billet de dix euros, il rend trois euros. Pour rendre la monnaie, on peut compter en avançant : sept euros, plus un, huit, plus deux, dix. On a rendu trois euros. Le caissier doit être attentif, aimable et rapide, car les clients attendent. Le soir, il compte l'argent de sa caisse pour vérifier qu'il ne manque rien.",
  "questions": [
   {
    "q": "Un achat de 7 € est payé avec un billet de 10 €. Combien est-ce que le caissier rend ?",
    "r": "3 €",
    "f": [
     "17 €",
     "7 €"
    ],
    "e": "10 − 7 = <strong>3 €</strong>."
   },
   {
    "q": "Que fait la caisse à la fin des achats ?",
    "r": "elle fait l'addition",
    "f": [
     "elle chante",
     "elle range les courses"
    ],
    "e": "La caisse <strong>fait l'addition</strong> et annonce le total."
   },
   {
    "q": "Que fait le caissier le soir ?",
    "r": "il compte l'argent de sa caisse",
    "f": [
     "il fait le pain",
     "il range la mer"
    ],
    "e": "Il <strong>compte l'argent</strong> pour vérifier qu'il ne manque rien."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Menuisier",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-menuisier",
  "partie": "geometrie",
  "apres": "ce-angle",
  "titre": "Un métier : menuisier",
  "retenir": "Le menuisier fabrique des meubles, des portes et des fenêtres en bois ; il vérifie ses angles droits avec une équerre.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/La_Tour_-_Saint_Joseph_charpentier%2C_vers_1642_-_1644%2C_RF_1948_27.jpg?width=1280",
   "leg": "Saint Joseph charpentier, tableau de Georges de La Tour, musée du Louvre"
  },
  "texte": "Tu viens de travailler sur l'angle droit. Pour un menuisier, l'angle droit est essentiel ! Le menuisier fabrique en bois des tables, des étagères, des portes et des fenêtres. Il mesure, scie, rabote et assemble les morceaux de bois. Pour qu'une porte ferme bien et qu'une étagère soit droite, tous les coins doivent être des angles droits. Le menuisier les vérifie sans arrêt avec son équerre, comme tu l'as fait dans ton exercice. Le charpentier, lui, construit les grandes pièces de bois qui soutiennent les toits. Sur ce tableau de Georges de La Tour, un charpentier perce une poutre avec une tarière, éclairé par une bougie que tient un enfant. Dans l'atelier, ça sent bon le bois et la sciure !",
  "questions": [
   {
    "q": "Quel outil sert à vérifier un angle droit ?",
    "r": "l'équerre",
    "f": [
     "le compas",
     "le marteau"
    ],
    "e": "On vérifie un angle droit avec une <strong>équerre</strong>."
   },
   {
    "q": "Que fabrique le menuisier ?",
    "r": "des meubles, des portes et des fenêtres en bois",
    "f": [
     "du pain",
     "des médicaments"
    ],
    "e": "Il fabrique <strong>des meubles, des portes et des fenêtres</strong>."
   },
   {
    "q": "Pourquoi est-ce que les coins d'une porte doivent être des angles droits ?",
    "r": "pour qu'elle ferme bien",
    "f": [
     "pour qu'elle soit plus lourde",
     "pour la décoration seulement"
    ],
    "e": "Avec des angles droits, la porte <strong>ferme bien</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Livreur",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-livreur",
  "partie": "geometrie",
  "apres": "ce-repere",
  "titre": "Un métier : livreur",
  "retenir": "Le livreur apporte les colis et les repas chez les gens ; il doit savoir se repérer sur un plan pour trouver chaque adresse.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Cargo-Bike_Esch-Alzette_03.jpg?width=1280",
   "leg": "Un vélo cargo de livraison"
  },
  "texte": "Tu viens d'apprendre à te repérer sur un quadrillage. Un livreur se repère toute la journée ! Le livreur apporte des colis, des courses ou des repas chez les gens. Il roule à vélo, en scooter, en camionnette, et de plus en plus souvent en vélo cargo, comme celui-ci, qui ne pollue pas. Pour trouver chaque adresse, il suit un plan, souvent sur son téléphone. Les plans des villes sont parfois quadrillés : une lettre pour les colonnes, un chiffre pour les lignes, comme B3. Tu sais faire ! Le livreur organise sa tournée pour faire le moins de chemin possible. Il doit être ponctuel et prendre soin des paquets. Avec les achats sur Internet, il y a de plus en plus de livreurs dans les villes.",
  "questions": [
   {
    "q": "De quoi est-ce que le livreur a besoin pour trouver une adresse ?",
    "r": "d'un plan",
    "f": [
     "d'une équerre",
     "d'un thermomètre"
    ],
    "e": "Il se repère avec <strong>un plan</strong>."
   },
   {
    "q": "Quel véhicule de livraison ne pollue pas ?",
    "r": "le vélo cargo",
    "f": [
     "le camion",
     "la camionnette à essence"
    ],
    "e": "Le <strong>vélo cargo</strong> ne pollue pas."
   },
   {
    "q": "Sur un plan quadrillé, que veut dire B3 ?",
    "r": "la colonne B et la ligne 3",
    "f": [
     "la page 3 du livre B",
     "trois bus"
    ],
    "e": "B3 = <strong>colonne B, ligne 3</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Serveur",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-serveur",
  "partie": "nombres",
  "apres": "ce-addsous",
  "titre": "Un métier : serveur",
  "retenir": "Le serveur accueille les clients au restaurant, prend la commande, apporte les plats et calcule l'addition.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/La_Serveuse_de_bocks_%281878-1879%29_-_Edouard_Manet_%28Mus%C3%A9e_d%27Orsay%29.jpg?width=1280",
   "leg": "La Serveuse de bocks, tableau d'Édouard Manet, musée d'Orsay"
  },
  "texte": "Tu viens de faire des additions. Au restaurant, l'addition, c'est aussi le papier qu'on donne aux clients à la fin du repas ! Le serveur, ou la serveuse, accueille les clients, les installe à une table et note leur commande. Il apporte les plats et les boissons, souvent plusieurs assiettes à la fois, sans rien renverser. À la fin du repas, il prépare l'addition : il additionne le prix de tout ce qui a été commandé. Par exemple, une pizza à douze euros et une limonade à trois euros : douze plus trois, quinze euros. Voici une serveuse peinte par Édouard Manet, dans un café de Paris. Elle porte plusieurs verres de bière à la fois, tout en regardant ailleurs : il faut de l'habileté ! Le serveur doit être aimable, rapide et avoir une bonne mémoire.",
  "questions": [
   {
    "q": "Une pizza à 12 € et une limonade à 3 €. Combien coûte l'addition ?",
    "r": "15 €",
    "f": [
     "9 €",
     "123 €"
    ],
    "e": "12 + 3 = <strong>15 €</strong>."
   },
   {
    "q": "Au restaurant, qu'est-ce que l'addition ?",
    "r": "le papier avec le prix à payer",
    "f": [
     "un plat",
     "une table"
    ],
    "e": "C'est <strong>le papier avec le total à payer</strong>."
   },
   {
    "q": "Qui a peint <em>La Serveuse de bocks</em> ?",
    "r": "Édouard Manet",
    "f": [
     "Rembrandt",
     "Van Gogh"
    ],
    "e": "C'est <strong>Édouard Manet</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Commerçant",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-commercant",
  "partie": "nombres",
  "apres": "cm-pb",
  "titre": "Un métier : commerçant",
  "retenir": "Le commerçant achète des marchandises et les revend plus cher ; la différence entre le prix de vente et le prix d'achat est sa marge, qui paie son travail et son magasin.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Massysm_Quentin_%E2%80%94_The_Moneylender_and_his_Wife_%E2%80%94_1514.jpg?width=1280",
   "leg": "Le Prêteur et sa femme, tableau de Quentin Metsys (1514), musée du Louvre"
  },
  "texte": "Tu viens de résoudre des problèmes. Un commerçant en résout tous les jours ! Le commerçant, par exemple un fleuriste ou un libraire, achète des marchandises à un fournisseur, puis les revend dans son magasin. S'il achète un livre huit euros et le revend douze euros, il gagne douze moins huit, soit quatre euros. Cette différence s'appelle la marge. Elle ne lui reste pas en entier : elle doit payer le loyer du magasin, l'électricité, les vendeurs. Le commerçant doit donc bien calculer : ni trop cher, sinon les clients vont ailleurs, ni trop bon marché, sinon il perd de l'argent. Il y a plus de cinq cents ans, à Anvers, le peintre Quentin Metsys a montré un homme qui pèse des pièces d'or sur une petite balance, pour vérifier leur valeur. Sa femme, à côté, tourne les pages d'un livre de prières, mais elle regarde les pièces !",
  "questions": [
   {
    "q": "Un livre est acheté 8 € et revendu 12 €. Quelle est la marge ?",
    "r": "4 €",
    "f": [
     "20 €",
     "8 €"
    ],
    "e": "12 − 8 = <strong>4 €</strong>."
   },
   {
    "q": "Que doit payer la marge du commerçant ?",
    "r": "le loyer, l'électricité, les vendeurs",
    "f": [
     "rien du tout",
     "seulement les bonbons"
    ],
    "e": "La marge paie <strong>le loyer, l'électricité, les vendeurs</strong>."
   },
   {
    "q": "Que vérifie l'homme du tableau de Metsys ?",
    "r": "la valeur des pièces d'or",
    "f": [
     "l'heure",
     "la météo"
    ],
    "e": "Il pèse les pièces pour vérifier <strong>leur valeur</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Magasinier",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-magasinier",
  "partie": "grandeurs",
  "apres": "cm-vol",
  "titre": "Un métier : magasinier",
  "retenir": "Le magasinier reçoit, range et prépare les marchandises dans un entrepôt ; il calcule les volumes pour bien utiliser la place.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Warehouse_filled_with_stacked_pallets_showcasing_efficient_space_usage_during_daytime_operations.jpg?width=1280",
   "leg": "Des palettes rangées sur de hautes étagères dans un entrepôt"
  },
  "texte": "Tu viens de calculer le volume du pavé droit. Le magasinier fait ce calcul pour ranger un entrepôt ! Dans un entrepôt, le magasinier reçoit les camions de marchandises, vérifie qu'il ne manque rien, puis range chaque carton à sa place, sur de hautes étagères. Les cartons sont presque toujours des pavés droits. Pour savoir combien de cartons tiennent dans un rayon, il faut penser au volume : longueur, fois largeur, fois hauteur. Par exemple, un rayon long de quatre cartons, large de deux et haut de trois peut en contenir quatre fois deux fois trois, soit vingt-quatre. Ensuite, quand une commande arrive, le magasinier prépare le colis. Tout est noté sur ordinateur : on sait toujours où se trouve chaque article. Pour monter les palettes en hauteur, il travaille avec un cariste.",
  "questions": [
   {
    "q": "Comment est-ce qu'on calcule le volume d'un pavé droit ?",
    "r": "longueur × largeur × hauteur",
    "f": [
     "longueur + largeur",
     "longueur × 4"
    ],
    "e": "Volume = <strong>longueur × largeur × hauteur</strong>."
   },
   {
    "q": "Un rayon contient 4 cartons en longueur, 2 en largeur, 3 en hauteur. Combien de cartons ?",
    "r": "24",
    "f": [
     "9",
     "12"
    ],
    "e": "4 × 2 × 3 = <strong>24</strong> cartons."
   },
   {
    "q": "Où travaille le magasinier ?",
    "r": "dans un entrepôt",
    "f": [
     "dans un hôpital",
     "sur un bateau"
    ],
    "e": "Il travaille <strong>dans un entrepôt</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Infirmier",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-infirmier",
  "partie": "grandeurs",
  "apres": "cm-conv",
  "titre": "Un métier : infirmier",
  "retenir": "L'infirmier soigne les malades, fait les piqûres et donne les médicaments à la bonne dose : il doit convertir sans erreur les millilitres, centilitres et litres.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Glass_graduated_cylinder-250ml_1.jpg?width=1280",
   "leg": "Une éprouvette graduée en millilitres"
  },
  "texte": "Tu viens d'apprendre à convertir les mesures. Pour un infirmier, une erreur de conversion peut être grave : il faut être très précis ! L'infirmier, ou l'infirmière, travaille à l'hôpital, dans une école ou va chez les malades. Il fait les piqûres, les pansements, les prises de sang, et donne les médicaments prescrits par le médecin. Les médicaments liquides se mesurent en millilitres. Un litre, c'est mille millilitres ; un centilitre, c'est dix millilitres. Si le médecin demande cinq millilitres de sirop, l'infirmier les mesure avec une seringue ou un gobelet gradué, jamais à l'œil. Il surveille aussi la température, la tension et le cœur des malades, et les rassure. C'est un métier où il faut à la fois de la rigueur et de la gentillesse.",
  "questions": [
   {
    "q": "Combien de millilitres est-ce qu'il y a dans un litre ?",
    "r": "1 000 mL",
    "f": [
     "100 mL",
     "10 mL"
    ],
    "e": "1 L = <strong>1 000 mL</strong>."
   },
   {
    "q": "Combien de millilitres est-ce qu'il y a dans un centilitre ?",
    "r": "10 mL",
    "f": [
     "100 mL",
     "1 mL"
    ],
    "e": "1 cL = <strong>10 mL</strong>."
   },
   {
    "q": "Avec quoi est-ce que l'infirmier mesure un médicament liquide ?",
    "r": "une seringue ou un gobelet gradué",
    "f": [
     "à l'œil",
     "avec une cuillère à soupe au hasard"
    ],
    "e": "Il utilise <strong>une seringue ou un gobelet gradué</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Maçon",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-macon",
  "partie": "geometrie",
  "apres": "cm-solides",
  "titre": "Un métier : maçon",
  "retenir": "Le maçon construit les murs avec des briques, des parpaings et du béton ; il assemble des pavés droits bien alignés.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Stacks_of_red_bricks_and_concrete_blocks_at_a_construction_site_during_the_day_in_an_urban_environment.jpg?width=1280",
   "leg": "Des briques et des parpaings sur un chantier"
  },
  "texte": "Tu viens d'étudier les solides, leurs faces, leurs arêtes et leurs sommets. Une brique est un pavé droit : six faces rectangulaires, douze arêtes, huit sommets. Le maçon construit les fondations, les murs et les dalles des maisons. Il pose les briques ou les parpaings rang par rang, en les collant avec du mortier, un mélange de sable, de ciment et d'eau. Il décale chaque rang d'une demi-brique par rapport au précédent : le mur est ainsi beaucoup plus solide. Pour que le mur soit bien droit, il utilise un fil à plomb, qui montre la verticale, et un niveau à bulle, qui montre l'horizontale. Le maçon coule aussi le béton, un mélange de ciment, de sable, de gravier et d'eau, qui durcit en quelques jours comme de la pierre.",
  "questions": [
   {
    "q": "Quel solide est une brique ?",
    "r": "un pavé droit",
    "f": [
     "une sphère",
     "une pyramide"
    ],
    "e": "Une brique est <strong>un pavé droit</strong>."
   },
   {
    "q": "Combien de sommets a un pavé droit ?",
    "r": "8",
    "f": [
     "6",
     "12"
    ],
    "e": "Un pavé droit a <strong>8 sommets</strong>, 6 faces et 12 arêtes."
   },
   {
    "q": "Quel outil montre si un mur est bien vertical ?",
    "r": "le fil à plomb",
    "f": [
     "le compas",
     "le thermomètre"
    ],
    "e": "C'est <strong>le fil à plomb</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Cuisinier",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-cuisinier",
  "partie": "grandeurs",
  "apres": "cm-prop",
  "titre": "Un métier : cuisinier",
  "retenir": "Le cuisinier prépare les plats ; pour adapter une recette au nombre de convives, il utilise la proportionnalité.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Diego_Vel%C3%A1zquez_-_Old_Woman_Frying_Eggs_-_WGA24357.jpg?width=1280",
   "leg": "Vieille femme faisant frire des œufs, tableau de Diego Velázquez (1618), Édimbourg"
  },
  "texte": "Tu viens de travailler la proportionnalité. En cuisine, on s'en sert tout le temps ! Une recette de crêpes pour quatre personnes demande deux cents grammes de farine et deux œufs. Pour huit personnes, c'est deux fois plus : quatre cents grammes de farine et quatre œufs. Pour deux personnes, deux fois moins. Le cuisinier de restaurant prépare chaque jour des repas pour des dizaines de clients. Il commande les produits, épluche, coupe, fait cuire, goûte et assaisonne. Il dresse les assiettes pour qu'elles soient belles. En cuisine, tout va vite et il fait chaud. Il faut de l'organisation, de la propreté et du goût ! Il y a plus de quatre cents ans, le peintre espagnol Velázquez a montré une vieille femme qui fait cuire des œufs dans un plat de terre. Regarde comme il a peint les œufs, le pot de cuivre, le melon : on croirait pouvoir les toucher.",
  "questions": [
   {
    "q": "Une recette pour 4 demande 2 œufs. Combien est-ce qu'il en faut pour 8 ?",
    "r": "4",
    "f": [
     "6",
     "10"
    ],
    "e": "Deux fois plus de personnes, deux fois plus d'œufs : <strong>4</strong>."
   },
   {
    "q": "Une recette pour 4 demande 200 g de farine. Combien pour 2 ?",
    "r": "100 g",
    "f": [
     "400 g",
     "200 g"
    ],
    "e": "Deux fois moins : <strong>100 g</strong>."
   },
   {
    "q": "Qui a peint la <em>Vieille femme faisant frire des œufs</em> ?",
    "r": "Velázquez",
    "f": [
     "Monet",
     "Rembrandt"
    ],
    "e": "C'est <strong>Velázquez</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "6e – 5e",
  "nom": "Peintre en bâtiment",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-peintre-batiment",
  "partie": "grandeurs",
  "apres": "65-aires",
  "titre": "Un métier : peintre en bâtiment",
  "retenir": "Le peintre en bâtiment prépare et peint les murs ; il calcule l'aire à couvrir pour acheter la bonne quantité de peinture.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bright_blue_paint_fills_a_bucket.jpg?width=1280",
   "leg": "Un seau de peinture et un rouleau"
  },
  "texte": "Tu viens de calculer des aires. Le peintre en bâtiment le fait avant chaque chantier ! Avant de peindre, il prépare les murs : il rebouche les trous, ponce, protège le sol et les fenêtres. Puis il passe une sous-couche, et enfin deux couches de peinture au rouleau et au pinceau. Pour savoir combien de peinture acheter, il calcule l'aire des murs. Un mur de quatre mètres de long et deux mètres cinquante de haut mesure dix mètres carrés. Sur un pot, il est écrit, par exemple : un litre pour dix mètres carrés. Pour deux couches sur ce mur, il faut donc deux litres. On enlève l'aire des portes et des fenêtres, qu'on ne peint pas. Le peintre doit être soigneux et précis : une belle peinture, sans traces ni coulures, ça se voit tout de suite !",
  "questions": [
   {
    "q": "Quelle est l'aire d'un mur de 4 m sur 2,5 m ?",
    "r": "10 m²",
    "f": [
     "6,5 m²",
     "13 m²"
    ],
    "e": "4 × 2,5 = <strong>10 m²</strong>."
   },
   {
    "q": "Un litre couvre 10 m². Combien est-ce qu'il faut pour deux couches sur 10 m² ?",
    "r": "2 litres",
    "f": [
     "1 litre",
     "20 litres"
    ],
    "e": "Deux couches : <strong>2 litres</strong>."
   },
   {
    "q": "Que fait le peintre avant de peindre ?",
    "r": "il prépare les murs",
    "f": [
     "il mange",
     "il démolit la maison"
    ],
    "e": "Il <strong>prépare les murs</strong> : il rebouche, ponce, protège."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "4e – 3e",
  "nom": "Vendeur",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-vendeur",
  "partie": "grandeurs",
  "apres": "43-pct",
  "titre": "Un métier : vendeur",
  "retenir": "Le vendeur conseille les clients et applique les remises : une baisse de 30 % revient à multiplier le prix par 0,7.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Galerie_Lafayette_Haussmann_Dome.jpg?width=1280",
   "leg": "La coupole des Galeries Lafayette, grand magasin parisien"
  },
  "texte": "Tu viens de calculer des évolutions en pourcentage. Pendant les soldes, le vendeur le fait des dizaines de fois par jour ! Le vendeur accueille les clients, les écoute, leur présente les produits et les conseille. Il range le magasin, met en valeur les articles en vitrine et encaisse les achats. Pendant les soldes, une étiquette annonce : moins trente pour cent. Un pull à cinquante euros coûte alors cinquante fois zéro virgule sept, soit trente-cinq euros. Baisser de trente pour cent, c'est garder soixante-dix pour cent du prix. Attention au piège : une baisse de vingt pour cent suivie d'une autre baisse de vingt pour cent ne fait pas une baisse de quarante pour cent, mais de trente-six pour cent ! Voici la coupole des Galeries Lafayette, à Paris : les grands magasins sont nés au dix-neuvième siècle, avec des milliers de vendeurs et de vendeuses.",
  "questions": [
   {
    "q": "Un pull à 50 € est soldé à −30 %. Quel est son nouveau prix ?",
    "r": "35 €",
    "f": [
     "20 €",
     "15 €"
    ],
    "e": "50 × 0,7 = <strong>35 €</strong>."
   },
   {
    "q": "Baisser un prix de 30 % : par quoi est-ce qu'on le multiplie ?",
    "r": "0,7",
    "f": [
     "0,3",
     "1,3"
    ],
    "e": "On garde 70 % : on multiplie par <strong>0,7</strong>."
   },
   {
    "q": "Deux baisses successives de 20 % : quelle baisse totale est-ce que cela donne ?",
    "r": "36 %",
    "f": [
     "40 %",
     "20 %"
    ],
    "e": "0,8 × 0,8 = 0,64 : une baisse de <strong>36 %</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "4e – 3e",
  "nom": "Chauffeur routier",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-chauffeur",
  "partie": "grandeurs",
  "apres": "43-comp",
  "titre": "Un métier : chauffeur routier",
  "retenir": "Le chauffeur routier transporte les marchandises ; il calcule durées et distances avec la vitesse moyenne et doit respecter des temps de repos.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Trailer_Truck_5.jpg?width=1280",
   "leg": "Un camion semi-remorque sur l'autoroute"
  },
  "texte": "Tu viens d'étudier les grandeurs composées, comme la vitesse, en kilomètres par heure. Le chauffeur routier s'en sert tout le temps ! Il transporte les marchandises d'une ville à l'autre, parfois d'un pays à l'autre, avec un camion semi-remorque de quarante tonnes. La plupart des produits du supermarché ont voyagé en camion. Pour prévoir son trajet, il utilise la vitesse moyenne. Six cents kilomètres à soixante-quinze kilomètres par heure de moyenne, cela fait six cents divisé par soixante-quinze : huit heures de route. Mais la loi l'oblige à faire une pause de quarante-cinq minutes toutes les quatre heures et demie de conduite, pour éviter les accidents dus à la fatigue. Un appareil, le chronotachygraphe, enregistre tout. Le chauffeur de bus et le chauffeur de taxi transportent, eux, des personnes : ils doivent en plus être aimables et rassurants.",
  "questions": [
   {
    "q": "600 km à 75 km/h de moyenne : combien d'heures de route ?",
    "r": "8 heures",
    "f": [
     "6 heures",
     "10 heures"
    ],
    "e": "600 ÷ 75 = <strong>8 heures</strong>."
   },
   {
    "q": "Pourquoi est-ce que le chauffeur doit faire des pauses ?",
    "r": "pour éviter les accidents dus à la fatigue",
    "f": [
     "pour manger plus",
     "pour attendre la nuit"
    ],
    "e": "Pour <strong>éviter les accidents dus à la fatigue</strong>."
   },
   {
    "q": "En quelle unité est-ce qu'on mesure une vitesse sur la route ?",
    "r": "en kilomètres par heure",
    "f": [
     "en kilogrammes",
     "en litres"
    ],
    "e": "En <strong>kilomètres par heure</strong>, km/h."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "4e – 3e",
  "nom": "Employé de banque",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-banque",
  "partie": "nombres",
  "apres": "43-fonc",
  "titre": "Un métier : employé de banque",
  "retenir": "Le conseiller bancaire gère les comptes, l'épargne et les prêts ; les intérêts simples sont proportionnels à la somme placée, comme une fonction linéaire.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Euro_coins_and_banknotes_%28cropped%29.jpg?width=1280",
   "leg": "Des pièces et des billets en euros"
  },
  "texte": "Tu viens d'étudier les fonctions linéaires. Elles servent à calculer des intérêts ! L'employé de banque, ou conseiller bancaire, ouvre les comptes de ses clients, les aide à épargner et étudie leurs demandes de prêt pour acheter une maison ou une voiture. Quand tu places de l'argent sur un livret d'épargne, la banque te verse des intérêts. Avec un taux de trois pour cent par an, cent euros rapportent trois euros, deux cents euros rapportent six euros. L'intérêt est proportionnel à la somme : c'est une fonction linéaire, f de x égale zéro virgule zéro trois fois x. À l'inverse, quand on emprunte, c'est le client qui paie des intérêts à la banque. Le conseiller doit vérifier que le client pourra rembourser sans difficulté. Ce métier demande de la rigueur, de l'honnêteté, et le sens du conseil.",
  "questions": [
   {
    "q": "À 3 % par an, combien rapportent 200 € en un an ?",
    "r": "6 €",
    "f": [
     "3 €",
     "60 €"
    ],
    "e": "200 × 0,03 = <strong>6 €</strong>."
   },
   {
    "q": "Quelle fonction donne l'intérêt d'une somme x placée à 3 % ?",
    "r": "f(x) = 0,03x",
    "f": [
     "f(x) = x + 3",
     "f(x) = 3"
    ],
    "e": "C'est la fonction linéaire <strong>f(x) = 0,03x</strong>."
   },
   {
    "q": "Qui paie des intérêts quand on emprunte ?",
    "r": "le client qui emprunte",
    "f": [
     "la banque",
     "personne"
    ],
    "e": "C'est <strong>le client</strong> qui paie des intérêts."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "4e – 3e",
  "nom": "Ingénieur",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-ingenieur",
  "partie": "geometrie",
  "apres": "43-pyth",
  "titre": "Un métier : ingénieur",
  "retenir": "L'ingénieur conçoit des ponts, des machines, des réseaux ; il utilise les mathématiques, comme le théorème de Pythagore, pour calculer et vérifier.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/00_0237_Millau_-_D%C3%A9partement_Aveyron.jpg?width=1280",
   "leg": "Le viaduc de Millau, dans l'Aveyron"
  },
  "texte": "Tu viens d'étudier le théorème de Pythagore. Les ingénieurs s'en servent pour calculer des longueurs qu'on ne peut pas mesurer directement. Rappelle-toi : dans un triangle rectangle, le carré de la longueur de l'hypoténuse est égal à la somme des carrés des deux autres côtés. Un câble tendu, une rampe, une poutre en diagonale : pour connaître leur longueur, l'ingénieur utilise Pythagore. Voici le viaduc de Millau, dans l'Aveyron. C'est le pont le plus haut du monde : sa plus haute pile mesure plus de trois cents mètres, plus que la tour Eiffel ! Des ingénieurs ont calculé la résistance de chaque câble au vent et au poids des camions. Il y a des ingénieurs dans tous les domaines : les ponts et les routes, l'énergie, l'aéronautique, l'informatique, la médecine. Tous résolvent des problèmes concrets grâce aux sciences. Pour devenir ingénieur, il faut aimer les mathématiques et étudier environ cinq ans après le baccalauréat.",
  "questions": [
   {
    "q": "Dans un triangle rectangle de côtés 3 et 4, combien mesure l'hypoténuse ?",
    "r": "5",
    "f": [
     "7",
     "12"
    ],
    "e": "3² + 4² = 9 + 16 = 25, donc l'hypoténuse mesure <strong>5</strong>."
   },
   {
    "q": "Dans quel département se trouve le viaduc de Millau ?",
    "r": "l'Aveyron",
    "f": [
     "le Finistère",
     "le Nord"
    ],
    "e": "Il est dans <strong>l'Aveyron</strong>."
   },
   {
    "q": "À quoi sert le théorème de Pythagore pour un ingénieur ?",
    "r": "calculer des longueurs qu'on ne peut pas mesurer",
    "f": [
     "peindre les ponts",
     "choisir les couleurs"
    ],
    "e": "À <strong>calculer des longueurs</strong> qu'on ne peut pas mesurer directement."
   }
  ],
  "cours": [
   0
  ]
 }
]);
/* ============================================================
   16 déc. 2026 (Stéphane) : LES DIAPORAMAS DE LOISIRS (cases orange), dans le parcours comme les savants.
   ============================================================ */
SAVANTS.push(...[
 {
  "niveau": "4e – 3e",
  "nom": "Le Tour de France",
  "dates": "Un loisir, un sport",
  "domaine": "Loisir",
  "voix": "femme",
  "sorte": "loisir",
  "id": "lo-tour-de-france",
  "partie": "grandeurs",
  "apres": "43-comp",
  "titre": "Un sport : le cyclisme et le Tour de France",
  "retenir": "Le Tour de France, créé en 1903, est la plus célèbre course cycliste du monde ; on y calcule la vitesse moyenne de chaque étape.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Collections_Mus%C3%A9e_National_du_Sport._Collections_Tenues_et_accessoires._Maillot_de_cyclisme_jaune-Magne%2C_Antonin-Tour_de_France_1934_-_btv1b10950038h.jpg?width=1280",
   "leg": "Un maillot jaune du Tour de France de 1934, au musée national du Sport"
  },
  "texte": "Tu viens d'étudier les grandeurs composées, comme la vitesse. Les cyclistes du Tour de France la calculent à chaque étape ! Le Tour de France a été créé en 1903 par un journal, pour attirer des lecteurs. Les coureurs font le tour du pays en trois semaines, plus de trois mille kilomètres, en traversant les Alpes et les Pyrénées. Le premier du classement général porte le maillot jaune, comme celui-ci, conservé au musée national du Sport. Il est jaune parce que le journal qui organisait la course était imprimé sur du papier jaune ! Calculons : une étape de cent quatre-vingts kilomètres parcourue en quatre heures donne une vitesse moyenne de cent quatre-vingts divisé par quatre, soit quarante-cinq kilomètres par heure. C'est très rapide pour un vélo ! Le vélo est aussi un loisir pour tous, et un moyen de transport qui ne pollue pas.",
  "questions": [
   {
    "q": "180 km en 4 heures : quelle est la vitesse moyenne ?",
    "r": "45 km/h",
    "f": [
     "720 km/h",
     "18 km/h"
    ],
    "e": "180 ÷ 4 = <strong>45 km/h</strong>."
   },
   {
    "q": "Que porte le premier du classement général ?",
    "r": "le maillot jaune",
    "f": [
     "le maillot vert",
     "une couronne"
    ],
    "e": "Il porte <strong>le maillot jaune</strong>."
   },
   {
    "q": "En quelle année est-ce que le Tour de France a été créé ?",
    "r": "1903",
    "f": [
     "1789",
     "2000"
    ],
    "e": "Il a été créé <strong>en 1903</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "La course à pied",
  "dates": "Un loisir, un sport",
  "domaine": "Loisir",
  "voix": "femme",
  "sorte": "loisir",
  "id": "lo-course",
  "partie": "nombres",
  "apres": "cm-dec",
  "titre": "Un sport : la course à pied",
  "retenir": "En athlétisme, on chronomètre les courses au centième de seconde : les nombres décimaux départagent les coureurs.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Panathenaic_amphora_BM_B137.jpg?width=1280",
   "leg": "Des coureurs sur une amphore grecque des jeux panathénaïques, British Museum"
  },
  "texte": "Tu viens d'étudier les nombres décimaux. En athlétisme, ils décident qui gagne ! La course à pied est le plus ancien des sports. Sur cette amphore grecque d'il y a deux mille cinq cents ans, des coureurs s'élancent, les bras en mouvement. Le vainqueur recevait l'amphore, remplie d'huile d'olive. Aujourd'hui, les courses de vitesse sont chronométrées au centième de seconde. Le record du monde du cent mètres est de neuf secondes et cinquante-huit centièmes : neuf virgule cinquante-huit secondes. Si un coureur fait dix virgule zéro deux secondes et un autre dix virgule deux, qui a gagné ? Le premier : dix virgule zéro deux est plus petit que dix virgule vingt. Attention aux zéros ! Courir est aussi un loisir pour tous : un footing, un cross au collège, un marathon de quarante-deux kilomètres.",
  "questions": [
   {
    "q": "Qui est le plus rapide : 10,02 s ou 10,2 s ?",
    "r": "10,02 s",
    "f": [
     "10,2 s",
     "c'est pareil"
    ],
    "e": "10,02 < 10,20 : <strong>10,02 s</strong> est le plus rapide."
   },
   {
    "q": "À quelle précision est-ce qu'on chronomètre un cent mètres ?",
    "r": "au centième de seconde",
    "f": [
     "à la minute",
     "à l'heure"
    ],
    "e": "Au <strong>centième de seconde</strong>."
   },
   {
    "q": "Que recevait le vainqueur des jeux panathénaïques ?",
    "r": "une amphore d'huile d'olive",
    "f": [
     "une voiture",
     "un diplôme"
    ],
    "e": "Il recevait <strong>une amphore remplie d'huile d'olive</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Les échecs",
  "dates": "Un loisir, un jeu",
  "domaine": "Loisir",
  "voix": "femme",
  "sorte": "loisir",
  "id": "lo-echecs",
  "partie": "geometrie",
  "apres": "ce-repere",
  "titre": "Un jeu : les échecs",
  "retenir": "Sur un échiquier, chaque case a un nom, une lettre et un chiffre (comme e4) : c'est un repérage sur un quadrillage.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/The_Chess_Game_-_Sofonisba_Anguissola.jpg?width=1280",
   "leg": "La Partie d'échecs, tableau de Sofonisba Anguissola (1555)"
  },
  "texte": "Tu viens d'apprendre à te repérer sur un quadrillage. Les joueurs d'échecs le font à chaque coup ! L'échiquier a soixante-quatre cases, huit colonnes et huit lignes. Les colonnes portent une lettre, de a à h, et les lignes un chiffre, de un à huit. Chaque case a donc un nom : e4, d5, h8. Grâce à ce code, on peut noter toute une partie, et la rejouer des siècles plus tard ! Les joueurs écrivent par exemple : le pion va en e4. Le jeu d'échecs est né en Inde il y a environ mille cinq cents ans, puis est arrivé en Europe par la Perse et le monde arabe. Le roi, la dame, les fous, les cavaliers, les tours et les pions ont chacun leur façon de se déplacer. Voici trois sœurs qui jouent aux échecs, peintes en 1555 par une jeune Italienne, Sofonisba Anguissola, l'une des premières femmes peintres célèbres. Leur petite sœur s'amuse de la partie.",
  "questions": [
   {
    "q": "Combien de cases a un échiquier ?",
    "r": "64",
    "f": [
     "32",
     "100"
    ],
    "e": "Un échiquier a <strong>64 cases</strong>, 8 × 8."
   },
   {
    "q": "Que désigne la case e4 ?",
    "r": "la colonne e et la ligne 4",
    "f": [
     "la quatrième pièce",
     "le roi"
    ],
    "e": "e4 = <strong>colonne e, ligne 4</strong>."
   },
   {
    "q": "Où est-ce que le jeu d'échecs est né ?",
    "r": "en Inde",
    "f": [
     "en France",
     "au Brésil"
    ],
    "e": "Il est né <strong>en Inde</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "6e – 5e",
  "nom": "Les jeux de dés",
  "dates": "Un loisir, un jeu",
  "domaine": "Loisir",
  "voix": "femme",
  "sorte": "loisir",
  "id": "lo-des",
  "partie": "grandeurs",
  "apres": "65-proba",
  "titre": "Un jeu : les dés et les jeux de société",
  "retenir": "Avec un dé équilibré, chaque face a une chance sur six de sortir ; les jeux de société mêlent le hasard et la réflexion.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Roman_bone_dice_from_Silchester.jpg?width=1280",
   "leg": "Des dés romains en os, trouvés en Angleterre"
  },
  "texte": "Tu viens de découvrir les probabilités. Elles sont nées en partie… des jeux de dés ! Les dés existent depuis des milliers d'années. Ceux-ci, en os, ont été taillés par des Romains. Les soldats romains jouaient aux dés pendant leurs heures de garde. Avec un dé à six faces bien équilibré, chaque face a la même chance de sortir : une chance sur six. Obtenir un nombre pair, deux, quatre ou six, c'est trois chances sur six, soit une chance sur deux. Au dix-septième siècle, des joueurs ont demandé à des savants comme Blaise Pascal comment partager les gains d'une partie interrompue. Pour répondre, Pascal a posé les bases du calcul des probabilités. Les jeux de société mêlent le hasard des dés et la réflexion : on décide comment utiliser sa chance. Et on joue ensemble, en famille ou entre amis.",
  "questions": [
   {
    "q": "Quelle est la probabilité d'obtenir un 6 avec un dé équilibré ?",
    "r": "1 sur 6",
    "f": [
     "1 sur 2",
     "6 sur 6"
    ],
    "e": "<strong>1 chance sur 6</strong>."
   },
   {
    "q": "Quelle est la probabilité d'obtenir un nombre pair ?",
    "r": "1 sur 2",
    "f": [
     "1 sur 6",
     "2 sur 6"
    ],
    "e": "3 faces sur 6 : <strong>1 sur 2</strong>."
   },
   {
    "q": "Quel savant a posé les bases du calcul des probabilités ?",
    "r": "Blaise Pascal",
    "f": [
     "Louis Pasteur",
     "Gutenberg"
    ],
    "e": "C'est <strong>Blaise Pascal</strong>, avec Pierre de Fermat."
   }
  ],
  "cours": [
   0
  ]
 }
]);

/* ============================================================
   LES DIAPORAMAS DES SAVANTS (bouton 🎬 du bandeau, comme dans Mnemart)
   Pourquoi : la mémoire, ce n'est pas seulement celle des leçons ; c'est aussi celle de l'histoire des sciences.
   Chaque savant raconte sa vie à la première personne, en images, comme les artistes de Mnemart.
   - 🎬 ouvre la liste des diaporamas, rangée par niveau (onglets CE1 – CE2 … 4e – 3e) ;
   - un diaporama se déroule comme les films de Mnemart : un rideau noir avec le nom et les dates, qui s'ouvre en fondu ;
     le portrait seul d'abord ; à la première image, les volets s'ouvrent (portrait | image | texte) ; le texte monte
     doucement à mesure que la voix le lit, comme un générique ; à [retour], les volets se referment sur le portrait ;
     à la fin, le rideau noir retombe.
   Le texte suit l'écriture des bios de Mnemart : [image: lien | légende | durée] et [retour | 5].
   ============================================================ */
const DIAPO_NIVEAUX = ['CE1 – CE2', 'CM1 – CM2', '6e – 5e', '4e – 3e'];
let diapoOnglet = null;
/* LES RÉALISATIONS (v. décembre 2026) : à côté de chaque savant, ce que sa science a fait naître et qui parle à la première
   personne, comme le pont de Kafka (« Je suis la tour Eiffel », « Je suis l'ordinateur »). Comme dans Mnemart, où la bio
   de l'artiste et ses œuvres se répondent en deux colonnes, la liste montre le savant à gauche et la réalisation à droite.
   Une réalisation se joue comme un diaporama ; ses questions s'ajoutent à celles du savant (un seul petit quiz). */
function diapoReal(sav, j) { const r = sav && (sav.realisations || [])[j || 0]; return r ? { ...r, id: sav.id, savantDe: sav } : null; }
SAVANTS.forEach((s) => {
  if (s._realQ || !s.questions) return; s._realQ = true;
  (s.realisations || []).forEach((r) => { if (r.texte && r.questions) s.questions = s.questions.concat(r.questions); });
});
document.addEventListener('click', (ev) => {
  const b = ev.target.closest && ev.target.closest('[data-real-voir]'); if (!b) return;
  const s = SAVANTS.find((x) => x.id === b.dataset.realVoir);
  const r = diapoReal(s, +(b.dataset.j || 0)); if (r) { $('diapo-picker')?.classList.add('hidden'); diapoLance(r, { depuis: b.dataset.depuis || 'parcours' }); }
});
const diapoFilm = { sid: 0, actif: false, pause: false, fini: false, i: 0, morceaux: [], savant: null, minuteurs: [], raf: 0,
  pos: 0, posVoix: 0, t0: 0, cps: 13, solo: true, imgCourante: '' };

/* la page Wikimedia Commons d'une image (pour les crédits), retrouvée à partir de son adresse */
function diapoPageCommons(src) {
  const m = String(src).split('?')[0].match(/\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/]+)/);
  return m ? `https://commons.wikimedia.org/wiki/File:${m[1]}` : '';
}
/* découpe le texte en morceaux : chaque morceau = une image (ou le portrait) et la phrase dite pendant qu'elle est affichée */
function diapoDecoupe(sav) {
  const portrait = sav.portrait || { src: '', leg: '' };
  const morceaux = []; let img = portrait;
  String(sav.texte || '').split(/(\[(?:image|retour)[^\]]*\])/).forEach((m) => {
    if (!m.trim()) return;
    const im = m.match(/^\[image:\s*([^|]+)\|\s*([^|\]]+)/);
    if (im) { img = { src: im[1].trim(), leg: im[2].trim() }; return; }
    if (/^\[retour/.test(m)) { img = portrait; const d = m.match(/\|\s*(\d+)/); morceaux.retourFinal = d ? +d[1] : 3; return; }
    morceaux.retourFinal = 0;
    morceaux.push({ img, texte: m.trim() });
  });
  return morceaux;   /* retourFinal : un [retour] après la dernière phrase = les volets se referment sur le portrait avant la fin */
}

/* ---------- la liste ---------- */
function diapoConstruitListe() {
  if ($('diapo-picker')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div id="diapo-picker" class="diapo-picker hidden" role="dialog" aria-modal="true" aria-label="Diaporamas des savants">
      <div class="diapo-card">
        <div class="diapo-head"><h2>🎬 Diaporamas</h2><button type="button" class="diapo-x" id="diapo-close" aria-label="Fermer" title="Fermer">✕</button></div>
        <p class="diapo-intro">${typeof DIAPO_INTRO === 'string' ? DIAPO_INTRO : 'Les savants qui ont fait avancer la science racontent leur vie, en images.'} Choisissez un niveau, puis un savant.</p>
        <div class="diapo-tabs" role="tablist">${DIAPO_NIVEAUX.map((n) => `<button type="button" class="diapo-tab" data-n="${n}" role="tab">${n}</button>`).join('')}</div>
        <div class="diapo-list" id="diapo-list"></div>
      </div>
    </div>
    <div id="diapo-film" class="diapo-film diapo-solo hidden" role="dialog" aria-modal="true" aria-label="Diaporama">
      <button type="button" class="diapo-x diapo-film-x" id="diapo-film-close" aria-label="Fermer" title="Fermer">✕</button>
      <div class="diapo-rideau" id="diapo-rideau"><div class="diapo-rideau-titre" id="diapo-rideau-titre"></div><div class="diapo-rideau-sous" id="diapo-rideau-sous"></div><div class="diapo-fin hidden" id="diapo-fin"></div></div>
      <div class="diapo-col diapo-col-portrait"><img id="diapo-portrait" alt="" /><p class="diapo-legende diapo-legende-portrait" id="diapo-portrait-leg"></p></div>
      <div class="diapo-col diapo-col-image"><div class="diapo-images" id="diapo-images"></div><p class="diapo-legende" id="diapo-legende"></p><a class="diapo-credit" id="diapo-credit" href="#" target="_blank" rel="noopener">crédits de l'image</a></div>
      <div class="diapo-col diapo-col-texte"><p class="diapo-nom" id="diapo-nom"></p>
        <div class="diapo-defile" id="diapo-defile"><div class="diapo-pad" id="diapo-pad-haut"></div><div class="diapo-texte" id="diapo-texte"></div><div class="diapo-pad" id="diapo-pad-bas"></div></div>
        <div class="diapo-boutons"><button type="button" id="diapo-pause" class="diapo-btn">⏸ Pause</button><button type="button" id="diapo-debut" class="diapo-btn">⟲ Recommencer</button></div></div>
    </div>`);
  $('diapo-close').addEventListener('click', () => $('diapo-picker').classList.add('hidden'));
  $('diapo-picker').addEventListener('click', (e) => { if (e.target.id === 'diapo-picker') $('diapo-picker').classList.add('hidden'); });
  document.querySelectorAll('.diapo-tab').forEach((t) => t.addEventListener('click', () => { diapoOnglet = t.dataset.n; diapoRemplit(); }));
  $('diapo-film-close').addEventListener('click', () => diapoFerme());
  $('diapo-pause').addEventListener('click', diapoPause);
  $('diapo-debut').addEventListener('click', () => diapoLance(diapoFilm.savant));
}
function diapoRemplit() {
  document.querySelectorAll('.diapo-tab').forEach((t) => t.classList.toggle('on', t.dataset.n === diapoOnglet));
  const L = SAVANTS.filter((s) => s.niveau === diapoOnglet);
  $('diapo-list').innerHTML = L.map((s) => {
    const r = (s.realisations || []).filter((x) => x.texte);
    return `<div class="diapo-ligne${r.length ? ' avec-real' : ''}"><button type="button" class="diapo-item${s.texte ? '' : ' bientot'}" data-k="${SAVANTS.indexOf(s)}"${s.texte ? '' : ' disabled'}>
      <span class="nm">${esc(s.nom)} <span class="dt">${esc(s.dates)}</span><small>${esc(s.domaine)} — ${esc(s.retenir)}</small></span>
      <span class="go">${s.texte ? '▶ Voir' : 'bientôt'}</span></button>${r.map((x, j) => `<button type="button" class="diapo-item diapo-real" data-real-voir="${esc(s.id)}" data-j="${j}" data-depuis="liste">
      <span class="nm">🏗 ${esc(x.titre || x.nom)} <span class="dt">${esc(x.dates || '')}</span></span><span class="go">▶ Voir</span></button>`).join('')}</div>`;
  }).join('') || '<p class="diapo-vide">Aucun diaporama pour ce niveau.</p>';
  $('diapo-list').querySelectorAll('.diapo-item:not(.bientot)').forEach((b) => b.addEventListener('click', () => { $('diapo-picker').classList.add('hidden'); diapoLance(SAVANTS[+b.dataset.k]); }));
}
function diapoOuvreListe() {
  diapoConstruitListe();
  if (!diapoOnglet) { const avec = SAVANTS.find((s) => s.texte); diapoOnglet = avec ? avec.niveau : DIAPO_NIVEAUX[0]; }
  diapoRemplit();
  $('diapo-picker').classList.remove('hidden');
}

/* ---------- le film ---------- */
function diapoMinuteur(f, ms) { diapoFilm.minuteurs.push(setTimeout(f, ms)); }
function diapoStop() { diapoFilm.minuteurs.forEach(clearTimeout); diapoFilm.minuteurs = []; if ('speechSynthesis' in window) speechSynthesis.cancel(); }
const DIAPO_VOLETS_MS = 1200;   /* durée d'ouverture et de fermeture des volets, comme dans Mnemart */
/* les volets : « solo » = le portrait seul ; sinon portrait | image | texte. L'image change en fondu enchaîné. */
function diapoMontre(img) {
  const sav = diapoFilm.savant; const portrait = sav.portrait || {};
  const film = $('diapo-film');
  if (!img || !img.src || img.src === portrait.src) { film.classList.add('diapo-solo'); diapoFilm.solo = true; return; }
  const box = $('diapo-images');
  let el = [...box.children].find((e) => e.dataset.src === img.src);
  if (!el) { el = new Image(); el.alt = ''; el.dataset.src = img.src; el.src = img.src; box.appendChild(el); }
  const ouvre = diapoFilm.solo;
  [...box.children].forEach((e) => e.classList.toggle('on', e === el));
  if (ouvre) { film.classList.remove('diapo-solo'); diapoFilm.solo = false; }
  diapoFilm.imgCourante = img.src;
  const leg = $('diapo-legende'), cr = $('diapo-credit');
  if (leg.textContent !== (img.leg || '')) {
    [leg, cr].forEach((e) => { e.style.opacity = '0'; });
    diapoMinuteur(() => {
      leg.textContent = img.leg || '';
      const page = diapoPageCommons(img.src);
      cr.classList.toggle('hidden', !page); if (page) cr.href = page;
      [leg, cr].forEach((e) => { e.style.opacity = '1'; });
    }, ouvre ? DIAPO_VOLETS_MS : 800);
  }
}
/* le texte : un seul bloc ; on garde la place de chaque caractère pour savoir où en est la voix */
function diapoRendTexte() {
  const box = $('diapo-texte'); box.textContent = '';
  const noeuds = []; let pos = 0;
  diapoFilm.morceaux.forEach((m, k) => {
    m.debut = pos;
    const p = document.createElement('span'); p.className = 'diapo-phrase';
    String(m.texte).split(/(\*[^*]+\*)/).forEach((bout) => {
      if (!bout) return;
      const it = /^\*[^*]+\*$/.test(bout); const txt = it ? bout.slice(1, -1) : bout;
      const n = document.createTextNode(txt);
      if (it) { const em = document.createElement('em'); em.appendChild(n); p.appendChild(em); } else p.appendChild(n);
      noeuds.push({ n, a: pos, b: pos + txt.length }); pos += txt.length;
    });
    m.fin = pos; m.plat = String(m.texte).replace(/\*/g, '');
    p.appendChild(document.createTextNode(' ')); box.appendChild(p);
  });
  diapoFilm.noeuds = noeuds; diapoFilm.total = pos;
}
/* hauteur, dans la zone qui défile, d'un caractère du texte */
function diapoY(off) {
  const col = $('diapo-defile'); const N = diapoFilm.noeuds; if (!N || !N.length) return 0;
  let t = N[N.length - 1], l = t.n.length;
  for (const x of N) { if (off <= x.b) { t = x; l = Math.max(0, Math.min(x.n.length, off - x.a)); break; } }
  const r = document.createRange(); r.setStart(t.n, l); r.setEnd(t.n, Math.min(t.n.length, l + 1));
  const rc = r.getClientRects()[0] || r.getBoundingClientRect();
  return rc.top - col.getBoundingClientRect().top + col.scrollTop;
}
/* place laissée au-dessus et au-dessous du texte : pendant le film, le texte part du bas et monte comme un générique */
function diapoMarges() {
  const col = $('diapo-defile'); if (!col) return;
  const film = true;
  $('diapo-pad-haut').style.height = Math.round(col.clientHeight * (film ? 0.9 : 0.02)) + 'px';
  $('diapo-pad-bas').style.height = Math.round(col.clientHeight * (film ? 0.6 : 0.05)) + 'px';
}
/* à chaque image de l'écran : le texte monte doucement pour que la ligne lue reste à un peu plus de la moitié de la hauteur */
function diapoImage() {
  const F = diapoFilm; F.raf = 0;
  if (!F.actif || F.fini) return;
  const col = $('diapo-defile');
  const parle = !F.pause && F.t0 && F.i < F.morceaux.length;
  if (parle) {
    const m = F.morceaux[F.i];
    const estime = m.debut + Math.min(m.plat.length * 0.98, ((performance.now() - F.t0) / 1000) * F.cps);
    const vise = Math.max(estime, F.posVoix);
    F.pos = Math.max(F.pos, Math.min(m.fin, F.pos + (vise - F.pos) * 0.1));
  }
  const frac = window.innerWidth <= 760 ? 0.5 : 0.55;
  const max = Math.max(0, col.scrollHeight - col.clientHeight);
  const cible = Math.max(0, Math.min(max, diapoY(F.pos) - col.clientHeight * frac));
  const d = cible - col.scrollTop;
  col.scrollTop = Math.abs(d) < 0.6 ? cible : col.scrollTop + d * 0.08;
  F.raf = requestAnimationFrame(diapoImage);
}
function diapoLance(sav, opts) {
  if (!sav) return;
  diapoFilm.depuis = (opts && opts.depuis) || 'liste';
  diapoConstruitListe(); diapoStop(); cancelAnimationFrame(diapoFilm.raf);
  diapoFilm.sid += 1;
  Object.assign(diapoFilm, { actif: true, pause: false, fini: false, i: 0, savant: sav, morceaux: diapoDecoupe(sav), pos: 0, posVoix: 0, t0: 0, solo: true, imgCourante: '' });
  const film = $('diapo-film');
  film.style.setProperty('--volets-ms', DIAPO_VOLETS_MS + 'ms');
  film.classList.add('diapo-solo'); film.classList.add('diapo-en-film');
  $('diapo-images').innerHTML = ''; $('diapo-legende').textContent = ''; $('diapo-credit').classList.add('hidden');
  $('diapo-portrait').src = (sav.portrait && sav.portrait.src) || '';
  $('diapo-portrait-leg').textContent = (sav.portrait && sav.portrait.leg) || '';
  $('diapo-nom').innerHTML = `${esc(sav.nom)}<small>${esc(sav.dates)}</small>`;
  diapoRendTexte();
  $('diapo-pause').textContent = '⏸ Pause';
  /* le rideau : nom et dates sur fond noir, puis il s'ouvre en fondu (comme les films de Mnemart) */
  const r = $('diapo-rideau');
  $('diapo-rideau-titre').textContent = sav.nom; $('diapo-rideau-sous').textContent = sav.dates;
  $('diapo-fin').classList.add('hidden'); $('diapo-fin').innerHTML = '';
  r.style.transition = 'none'; r.classList.add('on'); void r.offsetWidth; r.style.transition = '';
  film.classList.remove('hidden');
  diapoMarges(); $('diapo-defile').scrollTop = 0;
  diapoMinuteur(() => r.classList.remove('on'), 4000);
  diapoMinuteur(() => { diapoFilm.raf = requestAnimationFrame(diapoImage); diapoDit(0); }, 5000);
}
function diapoFin() {
  const F = diapoFilm;
  F.fini = true; F.i = F.morceaux.length; cancelAnimationFrame(F.raf); F.raf = 0;
  /* un [retour] à la fin : les volets se referment sur le portrait, qu'on regarde quelques secondes */
  const r = F.morceaux.retourFinal ? F.morceaux.retourFinal * 1000 : 0;
  if (r) diapoMontre(F.savant.portrait || {});
  /* comme dans Mnemart : fondu au noir ; s'il y a des questions sur ce savant, le rideau les propose ;
     sinon, on revient tout seul à la liste des diaporamas */
  diapoMinuteur(() => {
    $('diapo-rideau-titre').textContent = ''; $('diapo-rideau-sous').textContent = '';
    $('diapo-rideau').classList.add('on');
  }, r + 1500);
  const e = typeof diapoEntreeParcours === 'function' ? diapoEntreeParcours(F.savant) : null;
  if (e) diapoMinuteur(() => diapoFinQuestions(e.e, e.partie), r + 1500 + 1400 + 300);
  else diapoMinuteur(() => { if (F.actif && F.fini) diapoFerme(); }, r + 1500 + 1400 + 900);
}
/* l'écran de fin, sur le rideau noir : répondre aux questions, revoir, ou fermer */
function diapoFinQuestions(e, partie) {
  const F = diapoFilm; if (!F.actif || !F.fini) return;
  $('diapo-rideau-titre').textContent = F.savant.nom;
  $('diapo-rideau-sous').textContent = 'As-tu bien tout retenu ?';
  const fin = $('diapo-fin');
  const real = !F.savant.savantDe && (F.savant.realisations || []).find((x) => x.texte);
  fin.innerHTML = (real ? `<button type="button" class="diapo-fin-q diapo-fin-real" data-real-voir="${esc(F.savant.id)}" data-j="${F.savant.realisations.indexOf(real)}" data-depuis="${F.depuis}">🏗 Et maintenant : ${esc(real.titre || real.nom)}</button>` : '')
    + (real ? '' : `<button type="button" class="diapo-fin-q">❓ Réponds aux questions</button>`) + `
    <button type="button" class="diapo-fin-b" data-a="revoir">⟲ Revoir le diaporama</button>
    <button type="button" class="diapo-fin-b" data-a="fermer">✕ Fermer</button>`;
  fin.classList.remove('hidden');
  /* s'il y a une réalisation, les questions portent aussi sur elle : on les propose seulement après le 2e film (3 déc. 2026) */
  fin.querySelector('.diapo-fin-q:not(.diapo-fin-real)')?.addEventListener('click', () => diapoOuvreQuestions(e, partie));
  fin.querySelector('[data-a="revoir"]').addEventListener('click', () => diapoLance(F.savant, { depuis: F.depuis }));
  fin.querySelector('[data-a="fermer"]').addEventListener('click', diapoFerme);
}
function diapoDit(k) {
  const F = diapoFilm;
  if (!F.actif || F.pause) return;
  F.i = k;
  if (k >= F.morceaux.length) { diapoFin(); return; }
  const m = F.morceaux[k];
  diapoMontre(m.img);
  F.pos = Math.max(F.pos, m.debut); F.posVoix = m.debut; F.t0 = performance.now();
  const suite = () => diapoMinuteur(() => diapoDit(k + 1), 700);
  if (!volumeLevel || !('speechSynthesis' in window)) { F.cps = 13; diapoMinuteur(() => diapoDit(k + 1), Math.max(4000, m.plat.length * 77)); return; }
  speechSynthesis.cancel();
  const v = pickFrenchVoice(F.savant.voix || 'homme');
  const t = (typeof lisibleParLaVoix === 'function' ? lisibleParLaVoix(m.plat) : m.plat).replace(/[«»]/g, '');
  const dit = fixPronunciation(t, v);
  const u = new SpeechSynthesisUtterance(dit);
  u.lang = 'fr-FR'; if (v) u.voice = v; u.volume = volumeLevel / 5; u.rate = 0.95;
  const sid = F.sid; const ratio = m.plat.length / Math.max(1, dit.length);
  u.onboundary = (e) => { if (sid === F.sid && typeof e.charIndex === 'number') F.posVoix = m.debut + Math.min(m.plat.length, e.charIndex * ratio); };
  u.onend = () => {
    if (sid !== F.sid || !F.actif || F.pause) return;
    const dur = (performance.now() - F.t0) / 1000; if (dur > 1) F.cps = F.cps * 0.5 + (m.plat.length / dur) * 0.5;   /* vitesse réelle de cette voix */
    F.posVoix = m.fin; suite();
  };
  speechSynthesis.speak(u);
}
function diapoPause() {
  const F = diapoFilm;
  if (!F.actif) return;
  F.pause = !F.pause;
  $('diapo-pause').textContent = F.pause ? '▶ Reprendre' : '⏸ Pause';
  if (F.pause) diapoStop();
  else { F.pos = F.morceaux[F.i] ? F.morceaux[F.i].debut : F.pos; diapoDit(F.i); }   /* on reprend au début de la phrase en cours */
}
function diapoFerme(sansListe) {
  diapoFilm.actif = false; diapoStop(); cancelAnimationFrame(diapoFilm.raf); diapoFilm.raf = 0;
  $('diapo-film').classList.add('hidden');
  /* comme dans Mnemart : après un diaporama ouvert par 🎬, on revient à la liste ; ouvert depuis les exercices, on y revient */
  if (sansListe !== true && diapoFilm.depuis !== 'parcours') diapoOuvreListe();
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && diapoFilm.actif && !$('diapo-film').classList.contains('hidden')) diapoFerme(); });
window.addEventListener('resize', () => { if (diapoFilm.actif) diapoMarges(); });
$('global-cinema-button')?.addEventListener('click', diapoOuvreListe);
/* ============================================================
   SUR LES BOUTONS DE L'ACCUEIL : CE QUE L'ENFANT A DÉJÀ FAIT (8 déc. 2026, demande de Stéphane)
   Pourquoi : un enfant ne sait pas toujours dire ce qu'il a fait. En petit, sur chaque bouton : combien de fois
   il a fait l'exercice, et sa moyenne. Un bouton sans cette ligne n'a pas encore été fait.
   Les scores viennent du compte (comme le bilan) ; sans compte, rien ne s'affiche.
   ============================================================ */
let portailScores = null, portailScoresUid = null, portailScoresEnCours = null;
function portailStats(list) {
  const S = {};
  (list || []).forEach((r) => {
    const id = typeof exerciceDeScore === 'function' ? exerciceDeScore(r) : r.exercice;
    if (!id || !r.total) return;
    const t = S[id] || (S[id] = { n: 0, s: 0, t: 0 });
    t.n += 1; t.s += Number(r.score) || 0; t.t += Number(r.total) || 0;
  });
  return S;
}
async function portailChargeScores() {
  if (typeof currentUser === 'undefined' || !currentUser) { portailScores = null; portailScoresUid = null; return null; }
  if (portailScores && portailScoresUid === currentUser.uid) return portailScores;
  if (!portailScoresEnCours) portailScoresEnCours = loadScores().then((l) => { portailScores = l; portailScoresUid = currentUser && currentUser.uid; portailScoresEnCours = null; return l; });
  return portailScoresEnCours;
}
async function portailMarque() {
  document.querySelectorAll('.home-stat').forEach((x) => x.remove());
  const list = await portailChargeScores();
  if (!list || !list.length) return;
  const S = portailStats(list);
  document.querySelectorAll('[data-partie-ex][data-k]').forEach((b) => {
    const e = (PARCOURS[b.dataset.partieEx] || [])[Number(b.dataset.k)];
    const t = e && S[e.jeu];
    if (!t) return;
    const pct = t.t ? Math.round((t.s / t.t) * 100) : 0;
    const sp = document.createElement('span');
    sp.className = 'home-stat' + (pct >= 80 ? ' bien' : pct >= 50 ? ' moyen' : ' faible');
    sp.textContent = `✓ fait ${t.n} fois · moyenne ${pct} %`;
    sp.title = `Déjà fait ${t.n} fois, avec en moyenne ${pct} % de bonnes réponses du premier coup`;
    (b.querySelector('.label') || b).appendChild(sp);
  });
}
/* à chaque dessin de l'accueil (changement d'onglet, retour à l'accueil) */
const portailDessine0 = dessinePortail;
dessinePortail = function () { portailDessine0.apply(this, arguments); portailMarque(); };
/* un nouveau score : on l'ajoute tout de suite */
const portailSave0 = saveScore;
saveScore = async function (r) { const x = await portailSave0(r); if (portailScores && r) portailScores.unshift({ ...r }); portailMarque(); return x; };
/* connexion ou déconnexion : on relit les scores */
(function attendsCompte() {
  let dernier = null;
  setInterval(() => {
    const uid = typeof currentUser !== 'undefined' && currentUser ? currentUser.uid : null;
    if (uid !== dernier) { dernier = uid; portailScores = null; portailMarque(); }
  }, 1500);
})();
/* ============================================================
   LES SAVANTS DANS LA PROGRESSION (niveau CE pour commencer)
   Pourquoi : le diaporama d'un savant prend tout son sens juste après l'exercice qui lui correspond
   (Pascal et sa machine à additionner après les additions, Napier et ses bâtons après les tables…).
   Le parcours de l'élève devient : exercice → diaporama → questions sur le diaporama → bilan.
   - chaque savant de y-savants.js qui porte « apres » (l'exercice après lequel il vient) et « questions »
     est glissé dans la liste des exercices, juste après cet exercice : une case 🎬 Diaporama + ❓ Questions ;
   - à la fin de l'exercice, l'écran des résultats propose de voir le diaporama ;
   - à la fin du diaporama, le rideau noir propose de répondre aux questions ;
   - les questions sont un petit quiz (comme les quiz de cours) : son score est enregistré et apparaît
     dans le bilan de progression ; les questions marquées « cours » rejoignent aussi le quiz de cours de la partie.
   ============================================================ */
/* « de Pascal », mais « d'Al-Khwarizmi » */
const diapoDe = (nom) => (/^[aeiouyéèêàâîôûh]/i.test(nom) ? "d'" : 'de ');
function diapoSavant(id) { return SAVANTS.find((s) => s.id === id); }
/* l'entrée de la progression qui correspond à un savant (et sa partie) */
function diapoEntreeParcours(sav) {
  if (!sav || !sav.id) return null;
  for (const partie of PARTIES) {
    const e = (PARCOURS[partie] || []).find((x) => x.savant === sav.id);
    if (e) return { e, partie };
  }
  return null;
}
(function () {
  SAVANTS.forEach((s) => {
    if (!s.id || !s.apres || !s.questions || !s.partie || !PARCOURS[s.partie]) return;
    const L = PARCOURS[s.partie];
    const k = L.findIndex((x) => x.jeu === s.apres);
    if (k < 0) return;
    const cle = `sav-${s.id}`;
    QUIZ[cle] = s.questions;
    NOTION_QUIZ[cle] = `Diaporama : ${s.nom}`;
    let j = k + 1; while (L[j] && (L[j].savant || L[j].avantSavant)) j += 1;   /* 8 déc. 2026 : un prolongement marqué « avantSavant » reste avant le film */   /* deux savants après le même exercice : dans l'ordre de la liste */
    L.splice(j, 0, {
      jeu: `${L[k].classes[0]}-sav-${s.id}`, savant: s.id, quiz: cle, n: s.questions.length, classes: L[k].classes.slice(),
      titre: s.titre || s.nom,
      consigne: `<strong>Questions sur le diaporama</strong> : ${s.questions.length} questions sur ${esc(s.nom)}. Si tu as un doute, revois d'abord le diaporama (bouton 🎬). Si tu te trompes, tu as droit à un deuxième essai. Chaque bonne réponse du premier coup vaut 1 point.`,
    });
    /* les questions « à retenir » rejoignent le quiz de cours de la partie */
    const cours = QUIZ[`${L[k].classes[0]}-${s.partie}`];
    if (cours && s.cours) s.cours.forEach((i) => { if (s.questions[i]) { cours.push(diapoAvecNom(s, s.questions[i])); (window.COURS_PRIS = window.COURS_PRIS || new Set()).add(s.questions[i]); } });   /* 21 déc. 2026 : pas en double dans le quiz de culture */
  });
})();
/* 13 déc. 2026 (Stéphane) : dans le quiz de culture (et le quiz de cours), les questions viennent de plusieurs films :
   « son livre », « il »… ne disent plus de qui on parle. Si la question ne nomme pas le savant, on met son nom devant. */
function diapoAvecNom(s, x) {
  const nom = String((s && s.nom) || '').replace(/ \(.*\)$/, '');
  const plat = (t) => String(t || '').replace(/<[^>]+>/g, '').replace(/\*/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const mots = plat(nom).split(/[\s'’-]+/).filter((m) => m.length >= 4 && !['madame', 'monsieur', 'saint', 'sainte'].includes(m));
  if (!x || !mots.length || mots.some((m) => plat(x.q).includes(m))) return x;
  const petit = /^(?:Qu['’]|L['’]|D['’]|(?:Dans|Quel|Quelle|Quels|Quelles|Qui|Que|Quoi|Où|Comment|Pourquoi|Combien|À|Au|Aux|En|De|Du|Des|Le|La|Les|Un|Une|Pour|Avec|Sur|Par|Lequel|Laquelle|Lesquels|Lesquelles|Selon|Après|Avant|Pendant|Chez|Contre|Il|Elle|Son|Sa|Ses|Ce|Cet|Cette|Ces|Est-ce|Parmi|Grâce|Quand|Lors|Lorsque|Si|On|Chaque|Tout|Toute|Tous|Toutes|Plus|Comme|Entre|Vers|Depuis)(?=[\s,'’]))/;
  const q = petit.test(x.q) ? x.q.charAt(0).toLowerCase() + x.q.slice(1) : x.q;
  /* 21 déc. 2026 (Stéphane) : non plus une copie, mais une « vue » de la question du diaporama : une correction faite dans
     l'atelier sur la question du diaporama se retrouve aussi dans les quiz de cours et de culture, et l'atelier ne
     montre plus la même question trois fois. */
  /* 22 déc. 2026 : un énoncé que Stéphane a réécrit dans l'atelier reste tel qu'il l'a écrit : on n'y ajoute plus le nom */
  const deLAtelier = (t) => { const A = window.MNEMO_TEXTES_ATELIER; return !!(A && A.has(String(t).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim())); };
  /* 23 déc. 2026 (Stéphane : « Ramsès II : pourquoi les temples d'Abou Simbel… » — ces têtes de chapitre ajoutées à toutes les
     questions n'aident pas, et il ne peut pas les enlever dans l'atelier) : on n'ajoute PLUS le nom du diaporama devant les questions.
     Une question qui a besoin de dire de qui elle parle sera réécrite dans l'atelier. */
  const avecNom = (t) => t;
  void q;
  return new Proxy(x, { get(t, k) { if (k === 'q') return avecNom(t.q); if (k === 'v') return t.v ? avecNom(t.v) : t.v; if (k === '__copie') return true; if (k === '__cible') return t; return t[k]; } });
}
/* 3 déc. 2026 (idée de Stéphane) : le QUIZ DE CULTURE. Après le quiz de cours de chaque page (un niveau, un domaine),
   un quiz qui reprend les questions de tous les films de la page : les savants et leurs réalisations. Il vient en
   « Quiz 2 », après le quiz de cours, et seulement s'il y a au moins deux films sur la page. */
(function () {
  if (typeof CLASSES === 'undefined') return;
  Object.keys(PARCOURS).forEach((partie) => CLASSES.forEach((C) => {
    const L = PARCOURS[partie];
    const sav = L.filter((e) => e.savant && e.classes.includes(C.id)).map((e) => diapoSavant(e.savant)).filter((s) => s && s.questions && s.questions.length);
    /* 8 déc. 2026 (Stéphane) : les prolongements (métiers, œuvres d'art…) rejoignent aussi le quiz de culture */
    const prol = L.filter((e) => e.prolongement && e.quizCulture && QUIZ[e.quizCulture] && e.classes.includes(C.id));
    if (sav.length + prol.length < 2) return;
    const cle = `cult-${C.id}-${partie}`;
    const pasCours = (x) => !(window.COURS_PRIS && window.COURS_PRIS.has(x));   /* 21 déc. 2026 (Stéphane) : une question déjà dans le quiz de cours ne revient pas dans le quiz de culture */
    QUIZ[cle] = [...sav.flatMap((s) => s.questions.filter(pasCours).map((x) => diapoAvecNom(s, x))), ...prol.flatMap((e) => QUIZ[e.quizCulture].filter(pasCours).map((x) => diapoAvecNom({ nom: e.titre.split(' : ').pop() }, x)))];   /* 17 déc. 2026 : les prolongements aussi */
    NOTION_QUIZ[cle] = 'Culture : savants, métiers, œuvres d\'art…';
    const n = Math.min(12, QUIZ[cle].length);
    const noms = [...sav.map((s) => s.nom.replace(/ \(.*\)$/, '')), ...prol.map((e) => e.titre.split(' : ')[0].toLowerCase())];
    const liste = `${noms.slice(0, -1).join(', ')} et ${noms[noms.length - 1]}`;
    const e = {
      jeu: `${C.id}-cult-${partie}`, quiz: cle, n, classes: [C.id], quizCours: true, culture: true,
      titre: 'Quiz de culture : savants, métiers, œuvres d\'art…',
      consigne: `<strong>Quiz de culture</strong> : ${n} questions tirées au hasard parmi celles des films et des prolongements de cette page (${esc(liste)}). Si tu as un doute, revois d'abord les films (bouton 🎬). Si tu te trompes, tu as droit à un deuxième essai. Chaque bonne réponse du premier coup vaut 1 point.`,
    };
    let k = -1; L.forEach((x, i) => { if (x.quizCours && !x.culture && x.classes.includes(C.id)) k = i; });
    if (k >= 0) L.splice(k + 1, 0, e); else L.push(e);
  }));
})();
/* l'étiquette au-dessus de la question : « Question sur le diaporama » plutôt que « Question de cours » */
const diapoQuestionsQuiz0 = questionsQuiz;
questionsQuiz = function (cle, n) {
  const L = diapoQuestionsQuiz0(cle, n);
  if (String(cle).startsWith('sav-')) L.forEach((q) => { q.enonce = q.enonce.replace('>Question de cours<', '>Question sur le diaporama<'); });
  if (String(cle).startsWith('cult-')) L.forEach((q) => { q.enonce = q.enonce.replace('>Question de cours<', '>Question de culture<'); });
  return L;
};
/* la case de l'accueil : 🎬 Diaporama (le film), 🏗 la réalisation (le 2e film), puis ❓ Questions :
   les questions portent sur les deux films, donc elles viennent en dernier (3 déc. 2026) */
function diapoCaseAccueil(e, partie, k) {
  const s = diapoSavant(e.savant) || {};
  const img = s.portrait && s.portrait.src ? `<img src="${esc(s.portrait.src)}" alt="" loading="lazy" />` : '<span class="sav-clap">🎬</span>';
  return `<div class="home-savant">${img}
    <div class="sav-corps"><span class="sav-titre">🎬 Diaporama : <strong>${esc(s.nom || '')}</strong></span><span class="sav-sous">${esc(e.titre)}</span>
    <span class="sav-boutons"><button type="button" class="sav-voir" data-savant-voir="${partie}" data-k="${k}">▶ Voir le diaporama</button>${(s.realisations || []).filter((x) => x.texte).map((x) => `<button type="button" class="sav-real" data-real-voir="${esc(s.id)}" data-j="${s.realisations.indexOf(x)}">🏗 ${esc(x.titre || x.nom)}</button>`).join('')}<button type="button" class="sav-q" data-partie-ex="${partie}" data-k="${k}" data-nom="Questions">❓ ${(s.realisations || []).some((x) => x.texte) ? 'Questions sur les deux films' : 'Questions'}</button></span></div></div>`;
}
/* ouvrir les questions (depuis l'accueil ou depuis la fin du film) */
function diapoOuvreQuestions(e, partie) {
  if (diapoFilm.actif) diapoFerme(true);
  $('diapo-picker')?.classList.add('hidden');
  const C = CLASSES.find((c) => e.classes.includes(c.id)) || CLASSES[0];
  openGame({ ...e, partie, titreComplet: `${C.nom} · ${PARTIES_NOM[partie]} · questions sur le diaporama : ${diapoSavant(e.savant)?.nom || ''}` });
}
/* à la fin d'un exercice : si un savant lui correspond, l'écran des résultats propose son diaporama ;
   à la fin des questions, il propose de revoir le diaporama */
const diapoShowResults0 = showResults;
showResults = function () {
  diapoShowResults0();
  document.querySelectorAll('.results-savant').forEach((x) => x.remove());
  const g = currentGame; if (!g) return;
  const s = g.savant ? diapoSavant(g.savant) : SAVANTS.find((x) => x.apres && x.apres === g.jeu && x.questions);
  if (!s) return;
  const box = document.createElement('div'); box.className = 'results-savant';
  box.innerHTML = g.savant
    ? `<p>Revois le diaporama ${diapoDe(s.nom)}<strong>${esc(s.nom)}</strong> pour trouver les réponses qui t'ont échappé.</p><button type="button" class="sav-voir">🎬 Revoir le diaporama</button>`
    : `<p>Tu viens de travailler une notion qu'a fait avancer <strong>${esc(s.nom)}</strong>. Découvre son histoire, puis réponds à quelques questions !</p><button type="button" class="sav-voir">🎬 Voir le diaporama</button>`;
  box.querySelector('button').addEventListener('click', () => diapoLance(s, { depuis: 'parcours' }));
  const btns = document.querySelector('#results-panel .results-buttons');
  btns.parentNode.insertBefore(box, btns);
};
dessinePortail();
/* ============================================================
   DIRE LES TABLES À VOIX HAUTE (MNEMOMATHS v31, 3 déc. 2026 ; v33 : ratés de connexion réessayés, 🔄 Recommencer)
   Retour de Stéphane : « les fameuses tables d'addition et de multiplication qu'on ne fait plus apprendre ;
   j'aimerais que les joueurs puissent les entendre et les répéter, et que l'application les arrête et les corrige ».
   Trois moments :
     👂 J'écoute         la voix lit la table, chaque ligne s'allume au tableau ;
     🗣 Je répète        la voix dit « 2 fois 3 », l'enfant répond « 6 » au micro ;
     🎤 Je récite seul   l'enfant dit toute la table ; à la première erreur, la voix l'arrête, dit la bonne ligne,
                          et il la répète avant de continuer.
   La reconnaissance vocale est celle du navigateur (Chrome, Safari) : rien n'est enregistré, le son devient du texte
   (« 2 fois 3 égale 6 »), et l'application n'y cherche que les nombres. Elle est indulgente : quand elle n'a pas
   compris, elle redemande, sans compter de faute. Ce qu'elle a entendu s'affiche en petit sous le tableau.
   ============================================================ */
const TO = { op: '×', table: 2, mode: null, actif: false, i: 0, rec: null, tampon: [], fautes: 0, jeton: 0, pause: false, entendu: 0, silences: 0 };
const RECO = window.SpeechRecognition || window.webkitSpeechRecognition || null;

/* --- les nombres dits en lettres : « deux », « douze », « soixante-dix-sept », « quatre-vingts »… jusqu'à 100 --- */
const TO_NOMBRES = (() => {
  const u = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
  const d = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante' };
  const nom = (n) => {
    if (n <= 16) return [u[n]];
    if (n < 20) return [`dix-${u[n - 10]}`];
    if (n === 100) return ['cent'];
    if (n < 70) { const dz = n - (n % 10), r = n % 10; return r === 0 ? [d[dz]] : r === 1 ? [`${d[dz]} et un`, `${d[dz]}-et-un`] : [`${d[dz]}-${u[r]}`]; }
    if (n < 80) { const r = n - 60; return r === 11 ? ['soixante et onze', 'soixante-et-onze'] : nom(r).map((x) => `soixante-${x}`); }
    const r = n - 80; if (r === 0) return ['quatre-vingts', 'quatre-vingt'];
    return nom(r).map((x) => `quatre-vingt-${x}`);
  };
  const L = [];
  for (let n = 0; n <= 100; n += 1) nom(n).forEach((x) => { L.push([x, n]); L.push([x.replace(/-/g, ' '), n]); });
  return L.sort((a, b) => b[0].length - a[0].length);   /* les plus longs d'abord : « dix-sept » avant « dix » */
})();
/* les nombres d'une phrase, dans l'ordre (en chiffres ou en lettres) */
const TO_SEULS = { si: 6, scie: 6, cis: 6, sis: 6, six: 6, dis: 10, dit: 10, dix: 10, de: 2, deux: 2, oui: 8, huit: 8, set: 7, cette: 7, cet: 7, sept: 7, sans: 100, sang: 100, cent: 100, saint: 5, sain: 5, cinq: 5, hein: 1, un: 1, neuf: 9, trois: 3, quatre: 4, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vin: 20, vingt: 20, vain: 20, trente: 30 };
function toNombresDans(t, seul) {
  /* une réponse d'un seul mot, que la reconnaissance a déformée (« si » pour six, « dis » pour dix, « oui » pour huit) */
  const mots = String(t || '').toLowerCase().replace(/[.,!?;:«»"]/g, ' ').trim().split(/\s+/).filter(Boolean);
  if (seul && mots.length && mots.length <= 2 && TO_SEULS[mots[mots.length - 1]] !== undefined && !/\d/.test(t)) return [TO_SEULS[mots[mots.length - 1]]];
  let s = ` ${String(t || '').toLowerCase().replace(/[’']/g, ' ')} `;
  TO_NOMBRES.forEach(([mot, n]) => { s = s.replace(new RegExp(`(?<![\\p{L}])${mot}(?![\\p{L}-])`, 'gu'), ` ${n} `); });
  return (s.match(/\d+/g) || []).map(Number).filter((n) => n <= 1000);
}

/* --- la voix : une phrase, et on attend qu'elle soit finie (pour que le micro ne s'entende pas lui-même) --- */
function toDis(texte) {
  return new Promise((ok) => {
    if (!('speechSynthesis' in window)) { ok(); return; }
    speechSynthesis.cancel();
    const v = pickFrenchVoice('femme');
    const u = new SpeechSynthesisUtterance(fixPronunciation(texte, v));
    u.lang = 'fr-FR'; if (v) u.voice = v;
    u.volume = (volumeLevel || 3) / 5;   /* ici, la voix est indispensable : même coupée, elle parle doucement */
    u.rate = 0.95; u.pitch = 1;
    let fini = false; const fin = () => { if (!fini) { fini = true; ok(); } };
    u.onend = fin; u.onerror = fin;
    setTimeout(fin, 900 + texte.length * 110);   /* au cas où le navigateur oublierait de dire « fini » */
    speechSynthesis.speak(u);
  });
}
const toAttends = (ms) => new Promise((ok) => setTimeout(ok, ms));

/* --- la table --- */
const toRes = (b) => (TO.op === '×' ? TO.table * b : TO.table + b);
const toMot = () => (TO.op === '×' ? 'fois' : 'plus');
const toLigneDite = (b) => `${TO.table} ${toMot()} ${b} égale ${toRes(b)}`;
function toDessine() {
  const pan = $('to-panneau'); if (!pan) return;
  pan.querySelector('.to-ops').innerHTML = [['+', 'Addition'], ['×', 'Multiplication']].map(([o, n]) => `<button type="button" class="to-choix${TO.op === o ? ' on' : ''}" data-op="${o}">${n}</button>`).join('');
  pan.querySelector('.to-tables').innerHTML = Array.from({ length: 10 }, (_, k) => k + 1).map((n) => `<button type="button" class="to-choix to-n${TO.table === n ? ' on' : ''}" data-table="${n}">${n}</button>`).join('');
  $('to-titre').textContent = `La table ${TO.op === '×' ? 'de multiplication' : "d'addition"} de ${TO.table}`;
  $('to-lignes').innerHTML = Array.from({ length: 10 }, (_, k) => k + 1).map((b) => `<li data-b="${b}"><span class="to-calc">${TO.table} ${TO.op} ${b} =</span> <span class="to-res">${toRes(b)}</span></li>`).join('');
  toCache(false);
}
/* dans « je répète » et « je récite », les résultats sont cachés jusqu'à ce qu'on les dise */
function toCache(oui) { $('to-lignes').classList.toggle('cache', oui); }
function toLigne(b, etat) {
  const li = document.querySelector(`#to-lignes li[data-b="${b}"]`); if (!li) return;
  if (etat === 'courante') { document.querySelectorAll('#to-lignes li.courante').forEach((x) => x.classList.remove('courante')); li.classList.add('courante'); li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  else { li.classList.remove('courante'); li.classList.add(etat); }
}
function toMessage(t, genre) { const m = $('to-message'); m.innerHTML = t || ''; m.className = `to-message${genre ? ` ${genre}` : ''}`; }
function toEntendu(t) { $('to-entendu').textContent = t ? `J'ai entendu : « ${t} »` : ''; }
function toMicro(on) { $('to-micro').classList.toggle('on', !!on); $('to-micro').textContent = on ? '🎤 Je t\'écoute…' : ''; }

/* --- arrêter tout (changer de table, fermer, ou passer à un autre moment) --- */
function toArrete() {
  if (TO.resoudre) { const f = TO.resoudre; TO.resoudre = null; f({ stop: true }); }
  TO.actif = false; TO.jeton += 1; TO.mode = null; TO.surFinal = null; TO.surParole = null;
  try { TO.rec && TO.rec.abort(); } catch (e) {}
  TO.rec = null;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  toMicro(false);
  document.querySelectorAll('.to-mode').forEach((b) => b.classList.remove('on'));
}

/* --- écouter une phrase au micro ; renvoie { texte, alternatives } ou { erreur } --- */
function toEcouteUneFois(jeton) {
  return new Promise((ok) => {
    if (!RECO) { ok({ erreur: 'absent' }); return; }
    const r = new RECO();
    r.lang = 'fr-FR'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    TO.rec = r;
    let alts = [], fini = false, dernier = '';
    const fin = (x) => { if (fini) return; fini = true; toMicro(false); ok(x); };
    r.onresult = (ev) => {
      dernier = [...ev.results].map((res) => res[0].transcript).join(' ');
      toEntendu(dernier);
      const res = ev.results[ev.results.length - 1];
      if (res.isFinal) alts = [...res].map((a) => a.transcript);
    };
    r.onerror = (ev) => fin({ erreur: ev.error || 'erreur' });
    r.onend = () => fin(alts.length ? { texte: alts[0], alternatives: alts } : dernier ? { texte: dernier, alternatives: [dernier] } : { erreur: 'no-speech' });
    try { r.start(); toMicro(true); } catch (e) { fin({ erreur: 'start' }); }
    setTimeout(() => { if (!fini && jeton === TO.jeton) { try { r.stop(); } catch (e) {} } }, 9000);
  });
}
const TO_PASSAGER = ['network', 'aborted', 'start'];
/* quand ça bloque : on coupe tout, on dit pourquoi, et on propose de reprendre ou de recommencer */
function toBloque(texte, reprise) {
  const mode = TO.mode;
  toArrete(); TO.dernier = mode;
  toMessage(`${texte}<span class="to-relance">${reprise && mode === 'recite' ? '<button type="button" class="to-choix" data-relance="reprendre">▶ Reprendre où j\'en étais</button>' : ''}<button type="button" class="to-choix" data-relance="recommencer">🔄 Recommencer</button></span>`, 'faux');
}
const TO_ERREURS = {
  'not-allowed': 'Le micro n\'est pas autorisé. Autorise-le dans le navigateur (le petit cadenas ou la caméra à côté de l\'adresse), puis recommence.',
  'service-not-allowed': 'Le micro n\'est pas autorisé dans ce navigateur. Essaie avec Chrome ou Safari.',
  absent: 'Ce navigateur ne sait pas écouter. Pour réciter au micro, ouvre le site avec <strong>Chrome</strong> (ou <strong>Safari</strong> sur iPhone et iPad).',
  'audio-capture': 'Je ne trouve pas de micro sur cet appareil.',
  network: 'La reconnaissance vocale ne répond plus (elle passe par internet). Vérifie la connexion, puis reprends.',
  aborted: 'Le micro s\'est arrêté.',
  start: 'Le micro n\'a pas pu démarrer.',
};

/* --- 👂 J'écoute --- */
async function toEcoute() {
  toArrete(); TO.actif = true; TO.mode = 'ecoute'; const j = TO.jeton;
  document.querySelector('.to-mode[data-mode="ecoute"]').classList.add('on');
  toDessine(); toMessage('Écoute bien, et répète dans ta tête.'); toEntendu('');
  await toDis(`La table ${TO.op === '×' ? 'de multiplication' : "d'addition"} de ${TO.table}.`);
  for (let b = 1; b <= 10; b += 1) {
    if (j !== TO.jeton) return;
    toLigne(b, 'courante');
    await toDis(toLigneDite(b)); await toAttends(350);
  }
  if (j !== TO.jeton) return;
  document.querySelectorAll('#to-lignes li.courante').forEach((x) => x.classList.remove('courante'));
  toMessage('À toi maintenant : essaie <strong>🗣 Je répète</strong>.'); TO.actif = false;
  document.querySelector('.to-mode[data-mode="ecoute"]').classList.remove('on');
}

/* --- 🗣 Je répète : la voix dit « 2 fois 3 », l'enfant dit toute la ligne (« 2 fois 3 égale 6 ») ou le résultat ---
   v34 (retour Stéphane : « sur Je répète, la voix dit sans arrêt Je n'entends pas ») : avant, le micro s'ouvrait pour
   un seul mot, après la voix. Un nombre dit tout seul est trop court pour la reconnaissance vocale : « six » devient
   « si », « dix » devient « dis », « huit » devient « oui », ou n'est pas entendu du tout, et le début se perd pendant que
   le micro démarre. Maintenant, on écoute comme dans « Je récite » (micro continu, long), on demande de dire toute la
   ligne (la phrase donne le contexte, et le résultat arrive après « égale », quand le micro est bien ouvert), et on
   reconnaît aussi les nombres seuls déformés (si, dis, oui…). */
async function toRepete() {
  toArrete(); TO.actif = true; TO.mode = 'repete'; const j = TO.jeton;
  document.querySelector('.to-mode[data-mode="repete"]').classList.add('on');
  toDessine(); toCache(true); TO.fautes = 0; TO.reseau = 0; toEntendu('');
  if (!RECO) { toBloque(TO_ERREURS.absent); return; }
  const dep = 'Je dis le début, et toi, tu dis toute la ligne, avec le résultat.';
  toMessage(dep); await toParle(j, dep);
  for (let b = 1; b <= 10; b += 1) {
    let essais = 0, silences = 0, rien = 0;
    for (;;) {
      if (j !== TO.jeton) return;
      toLigne(b, 'courante');
      toMessage(`${TO.table} ${TO.op} ${b} = <strong>?</strong> &nbsp;<span class="to-aide">Dis : « ${TO.table} ${toMot()} ${b} égale … »</span>`);
      await toParle(j, `${TO.table} ${toMot()} ${b} ?`);
      if (j !== TO.jeton) return;
      const r = await toAttendsReponse(j, 8000);
      if (j !== TO.jeton || r.stop) return;
      const bon = toRes(b);
      if (r.silence) {
        silences += 1;
        if (silences >= 3) { toBloque('Je n\'entends rien. Vérifie que le micro est autorisé et branché, puis appuie sur 🔄 Recommencer.'); return; }
        toMessage('Je n\'ai rien entendu. Dis toute la ligne, bien fort.', 'attention');
        await toParle(j, 'Je n\'ai rien entendu. Dis toute la ligne, bien fort.');
        continue;
      }
      silences = 0;
      const listes = r.alternatives.map((x) => toNombresDans(x, true)).filter((L) => L.length);
      if (listes.some((L) => L[L.length - 1] === bon)) { toLigne(b, 'juste'); await toParle(j, 'Oui.'); break; }
      /* il a dit le début (« 2 fois 3 ») sans le résultat : ce n'est pas une faute, on lui demande la fin */
      const debutSeul = listes.length && listes.every((L) => L.length >= 2 && ((L[L.length - 2] === TO.table && L[L.length - 1] === b) || (L[L.length - 2] === b && L[L.length - 1] === TO.table)));
      if (!listes.length || debutSeul) {
        rien += 1;
        if (rien >= 4) { toBloque('Je n\'arrive pas à comprendre ce que tu dis. Rapproche-toi du micro, puis appuie sur 🔄 Recommencer.'); return; }
        const t = debutSeul ? 'Et le résultat ? Dis toute la ligne.' : 'Je n\'ai pas bien compris. Dis toute la ligne, bien fort.';
        toMessage(t, 'attention'); await toParle(j, t);
        continue;
      }
      const dit = listes[0][listes[0].length - 1];
      essais += 1; TO.fautes += 1;
      toMessage(`Non, pas ${dit} : <strong>${TO.table} ${TO.op} ${b} = ${bon}</strong>. Répète.`, 'faux');
      await toParle(j, `Non. ${toLigneDite(b)}. Répète.`);
      if (essais >= 2) { toLigne(b, 'aide'); break; }
    }
  }
  if (j !== TO.jeton) return;
  toCache(false); TO.actif = false;
  document.querySelector('.to-mode[data-mode="repete"]').classList.remove('on');
  const t = TO.fautes ? `Fini ! ${TO.fautes} erreur${TO.fautes > 1 ? 's' : ''}. Recommence pour la dire sans faute.` : 'Bravo, sans aucune erreur ! Essaie maintenant de la réciter tout seul.';
  toMessage(t, TO.fautes ? '' : 'juste'); await toDis(t);
}
/* la voix parle, micro fermé (pour qu'il ne s'entende pas lui-même) */
async function toParle(j, texte) {
  TO.pause = true; const r = TO.rec; TO.rec = null;
  if (r) { r._relance = true; try { r.abort(); } catch (e) {} }
  toMicro(false);
  await toDis(texte);
  if (j === TO.jeton) TO.pause = false;
}
/* ouvre le micro (écoute continue) et attend une phrase où il y a au moins un nombre ; ou le silence */
function toAttendsReponse(j, ms) {
  return new Promise((ok) => {
    let fini = false, tempo = null;
    const fin = (x) => { if (fini) return; fini = true; clearTimeout(tempo); TO.surFinal = null; TO.resoudre = null; TO.pause = true; const r = TO.rec; TO.rec = null; if (r) { r._relance = true; try { r.abort(); } catch (e) {} } toMicro(false); ok(x); };
    TO.resoudre = fin;
    let gardees = [];
    TO.surFinal = (alts) => {
      gardees = gardees.concat(alts);
      if (alts.some((x) => toNombresDans(x, true).length)) fin({ alternatives: alts });
    };
    const relance = () => { clearTimeout(tempo); tempo = setTimeout(() => fin(gardees.length ? { alternatives: gardees } : { silence: true }), ms); };
    TO.surParole = relance;   /* tant qu'il parle, on attend encore */
    relance();
    TO.pause = false; TO.entendu = Date.now();
    toReciteEcoute(j);
  });
}
/* --- 🎤 Je récite tout seul : l'enfant dit toute la table, on le suit ligne par ligne ---
   Le micro reste ouvert (écoute continue) : chaque bout de phrase reconnu est vérifié aussitôt.
   À la première erreur, on coupe le micro, la voix dit la bonne ligne, et on rouvre le micro. */
async function toRecite(reprise) {
  TO.surFinal = null; TO.surParole = null;
  const garde = reprise ? { i: TO.i, fautes: TO.fautes } : null;
  toArrete(); TO.actif = true; TO.mode = 'recite'; const j = TO.jeton;
  document.querySelector('.to-mode[data-mode="recite"]').classList.add('on');
  if (garde) { TO.i = garde.i; TO.fautes = garde.fautes; } else { toDessine(); toCache(true); TO.fautes = 0; TO.i = 1; }
  TO.tampon = []; TO.pause = false; TO.silences = 0; TO.reseau = 0; toEntendu('');
  if (!RECO) { toBloque(TO_ERREURS.absent); return; }
  const dep = garde ? `On reprend : ${TO.table} ${toMot()} ${TO.i}.` : `Récite la table de ${TO.table}, tout seul. Je t'écoute, et je t'arrête si tu te trompes.`;
  toMessage(dep); await toDis(dep);
  if (j !== TO.jeton) return;
  toLigne(TO.i, 'courante'); toMessage('🎤 À toi !');
  TO.entendu = Date.now();
  toReciteEcoute(j);
  /* le silence : au bout de 7 secondes sans rien, on souffle le début de la ligne */
  const veille = setInterval(async () => {
    if (j !== TO.jeton || !TO.actif) { clearInterval(veille); return; }
    if (TO.pause || Date.now() - TO.entendu < 7000) return;
    TO.silences += 1; TO.entendu = Date.now();
    if (TO.silences >= 4) { clearInterval(veille); toBloque('Je n\'entends plus rien.', true); return; }
    await toSouffle(j, `Continue : <strong>${TO.table} ${TO.op} ${TO.i} = …</strong>`, `Continue : ${TO.table} ${toMot()} ${TO.i}.`, 'attention');
  }, 1000);
}
function toReciteEcoute(j) {
  if (j !== TO.jeton || !TO.actif || TO.pause) return;
  const r = new RECO();
  r.lang = 'fr-FR'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = true;
  TO.rec = r;
  r.onresult = (ev) => {
    if (TO.rec !== r || TO.pause) return;
    TO.entendu = Date.now(); TO.reseau = 0;
    for (let k = ev.resultIndex; k < ev.results.length; k += 1) {
      const res = ev.results[k];
      toEntendu(res[0].transcript);
      if (TO.surParole) TO.surParole();
      if (res.isFinal) (TO.surFinal || ((alts) => toReciteTraite(j, alts)))([...res].map((x) => x.transcript));
    }
  };
  /* v33 : « network » (la connexion à la reconnaissance vocale a eu un raté) ou « aborted » arrivent de temps en temps,
     surtout sur ordinateur : on rouvre le micro un peu plus tard, jusqu'à 4 fois de suite, avant d'abandonner */
  r.onerror = (ev) => {
    if (TO.rec !== r) return;
    if (TO_PASSAGER.includes(ev.error) && TO.reseau < 4) {
      TO.reseau += 1; r._relance = true; TO.rec = null; toMicro(false);
      setTimeout(() => { if (j === TO.jeton && TO.actif && !TO.pause) toReciteEcoute(j); }, 600 * TO.reseau);
      return;
    }
    if (TO_ERREURS[ev.error]) toBloque(TO_ERREURS[ev.error], true);
  };
  r.onend = () => { if (!r._relance && TO.rec === r && j === TO.jeton && TO.actif && !TO.pause) setTimeout(() => toReciteEcoute(j), 250); };
  try { r.start(); toMicro(true); } catch (e) { TO.rec = null; setTimeout(() => toReciteEcoute(j), 700); }
}
/* on coupe le micro, la voix parle, puis on le rouvre */
async function toSouffle(j, html, dit, genre) {
  TO.pause = true; const r = TO.rec; TO.rec = null;
  try { r && r.abort(); } catch (e) {}
  toMicro(false); toMessage(html, genre);
  await toDis(dit);
  if (j !== TO.jeton) return;
  TO.pause = false; TO.entendu = Date.now(); toReciteEcoute(j);
}
async function toReciteTraite(j, alts) {
  if (j !== TO.jeton || TO.pause) return;
  TO.silences = 0;
  /* on prend la meilleure des propositions du navigateur : celle qui fait avancer le plus loin, sans faute si possible */
  let m = null;
  alts.forEach((a) => {
    const res = toSuis(TO.tampon.concat(toNombresDans(a)), TO.i);
    if (!m || res.i > m.i || (res.i === m.i && !res.faute && m.faute)) m = res;
  });
  for (let b = TO.i; b < m.i; b += 1) toLigne(b, 'juste');
  TO.i = m.i; TO.tampon = m.reste;
  if (TO.i > 10) { await toReciteFin(j); return; }
  toLigne(TO.i, 'courante');
  if (!m.faute) { toMessage('🎤 Continue…'); return; }
  const b = m.faute.b; TO.fautes += 1; TO.tampon = [];
  const html = m.faute.saute ? `Tu as oublié une ligne : <strong>${TO.table} ${TO.op} ${b} = ${toRes(b)}</strong>. Répète-la, puis continue.` : `Arrête ! <strong>${TO.table} ${TO.op} ${b} = ${toRes(b)}</strong>, pas ${m.faute.dit}. Répète cette ligne, puis continue.`;
  await toSouffle(j, html, `${m.faute.saute ? 'Tu as oublié une ligne.' : 'Arrête !'} ${toLigneDite(b)}. Répète cette ligne, puis continue.`, 'faux');
}
async function toReciteFin(j) {
  const r = TO.rec; TO.rec = null; TO.actif = false;
  try { r && r.abort(); } catch (e) {}
  toMicro(false); toCache(false);
  document.querySelector('.to-mode[data-mode="recite"]').classList.remove('on');
  document.querySelectorAll('#to-lignes li.courante').forEach((x) => x.classList.remove('courante'));
  const t = TO.fautes ? `Tu es allé jusqu'au bout ! ${TO.fautes} erreur${TO.fautes > 1 ? 's' : ''} : recommence pour la réciter sans faute.` : `Bravo ! Tu sais la table de ${TO.table} par cœur.`;
  toMessage(t, TO.fautes ? '' : 'juste'); await toDis(t);
}
/* suit les nombres entendus (2, 3, 6, 2, 4, 8…) à partir de la ligne i ;
   renvoie la ligne où l'on est arrivé, les nombres en attente (une ligne pas finie), et la faute éventuelle */
function toSuis(ns, i) {
  let k = 0;
  while (i <= 10 && k < ns.length) {
    const reste = ns.length - k, x = ns[k], y = ns[k + 1], z = ns[k + 2];
    const debut = (p, q) => (p === TO.table && q === i) || (p === i && q === TO.table);
    if (reste >= 2 && debut(x, y)) {
      if (reste < 3) return { i, reste: ns.slice(k) };
      if (z === toRes(i)) { i += 1; k += 3; continue; }
      return { i, reste: [], faute: { b: i, dit: z } };
    }
    /* le début de la ligne s'est perdu (« 3 égale 6 ») : on accepte le dernier nombre et le résultat */
    if (reste >= 2 && x === i && y === toRes(i) && !(reste >= 3 && debut(y, z))) { i += 1; k += 2; continue; }
    /* il a commencé une autre ligne : il a sauté la ligne i (ou s'est trompé de nombre) */
    if (reste >= 2 && x === TO.table && y > i && y <= 10) return { i, reste: [], faute: { b: i, saute: true } };
    if (reste === 1 && (x === TO.table || x === i)) return { i, reste: ns.slice(k) };
    k += 1;   /* un nombre qui ne colle à rien : on l'ignore */
  }
  return { i, reste: [] };
}

/* --- le panneau --- */
function ouvreTablesOrales(op) {
  if (!$('to-panneau')) {
    const d = document.createElement('div');
    d.id = 'to-panneau'; d.className = 'to-panneau hidden'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = `<div class="to-carte">
      <button type="button" class="to-ferme" aria-label="Fermer">✕</button>
      <h2>Dire les tables à voix haute</h2>
      <div class="to-ops"></div>
      <div class="to-tables"></div>
      <div class="to-modes">
        <button type="button" class="to-mode" data-mode="ecoute">👂 J'écoute</button>
        <button type="button" class="to-mode" data-mode="repete">🗣 Je répète</button>
        <button type="button" class="to-mode" data-mode="recite">🎤 Je récite tout seul</button>
      </div>
      <button type="button" class="to-recommence" title="Tout arrêter et recommencer">🔄 Recommencer</button>
      <div class="to-tableau"><p id="to-titre" class="to-titre"></p><ol id="to-lignes" class="to-lignes"></ol></div>
      <p id="to-micro" class="to-micro"></p>
      <p id="to-message" class="to-message"></p>
      <p id="to-entendu" class="to-entendu"></p>
    </div>`;
    document.body.appendChild(d);
    d.querySelector('.to-ferme').addEventListener('click', fermeTablesOrales);
    d.addEventListener('click', (ev) => {
      const o = ev.target.closest('[data-op]'), n = ev.target.closest('[data-table]'), m = ev.target.closest('[data-mode]');
      if (o) { toArrete(); TO.op = o.dataset.op; toDessine(); toMessage('Choisis : 👂 écouter, 🗣 répéter, ou 🎤 réciter.'); toEntendu(''); }
      if (n) { toArrete(); TO.table = Number(n.dataset.table); toDessine(); toMessage('Choisis : 👂 écouter, 🗣 répéter, ou 🎤 réciter.'); toEntendu(''); }
      const rl = ev.target.closest('[data-relance]');
      if (rl) { const md = TO.dernier || 'recite'; if (rl.dataset.relance === 'reprendre') toRecite(true); else ({ ecoute: toEcoute, repete: toRepete, recite: toRecite })[md](); return; }
      if (ev.target.closest('.to-recommence')) { const md = TO.mode || TO.dernier; toArrete(); toEntendu(''); if (md) ({ ecoute: toEcoute, repete: toRepete, recite: toRecite })[md](); else { toDessine(); toMessage('Choisis : 👂 écouter, 🗣 répéter, ou 🎤 réciter.'); } return; }
      if (m) { const md = m.dataset.mode; TO.dernier = md; if (TO.mode === md && TO.actif) { toArrete(); toMessage(''); return; }   /* un 2e appui pendant qu'il tourne l'arrête */ ({ ecoute: toEcoute, repete: toRepete, recite: toRecite })[md](); }
    });
  }
  if (op) TO.op = op;
  toArrete(); toDessine();
  toMessage('Choisis une table, puis : 👂 écouter, 🗣 répéter, ou 🎤 réciter.'); toEntendu('');
  $('to-panneau').classList.remove('hidden');
  document.body.classList.add('to-ouvert');
}
function fermeTablesOrales() { toArrete(); $('to-panneau')?.classList.add('hidden'); document.body.classList.remove('to-ouvert'); }
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && $('to-panneau') && !$('to-panneau').classList.contains('hidden')) fermeTablesOrales(); });
/* ============================================================
   🏫 EN CLASSE : SANS COMPTE, SANS RISQUE (3 déc. 2026)
   Retour de Stéphane : des enseignants veulent utiliser les applications en séance. Il faut une explication
   très claire, dans le bandeau du haut, pour que les adultes sachent ce qui est gardé (et ce qui ne l'est pas),
   et puissent dire aux enfants qu'ils ne risquent rien. Le bouton 🏫 est dans index.html ; le panneau est fait ici,
   le même pour les quatre applications.
   ============================================================ */
(function enClasse() {
  const b = document.getElementById('global-classe-button');
  if (!b) return;
  const nomApp = (typeof MC_APP === 'string' ? MC_APP : 'mnemeducation').toUpperCase();
  const micro = typeof ouvreTablesOrales === 'function';
  const html = `<div class="modal-card legal-card info-card classe-card">
    <button type="button" class="modal-close-x" data-close="classe-modal" aria-label="Fermer" title="Fermer">✕</button>
    <h2>🏫 En classe : sans compte, sans risque</h2>
    <p class="classe-resume">${nomApp} s'utilise <b>sans compte</b>. Il suffit d'ouvrir la page et de jouer : on ne demande à l'enfant <b>ni son nom, ni son âge, ni son adresse</b>. Rien de ce qu'il fait n'est envoyé sur internet${micro ? ' (sauf, si on l\'utilise, le micro : voir plus bas)' : ''}. Le site est gratuit, sans publicité, sans mesure d'audience et sans pistage.</p>

    <h3>Ce que l'ordinateur garde</h3>
    <p>Seulement des <b>réglages</b>, dans la mémoire du navigateur de cet appareil : le volume et la voix choisie, l'ambiance (les couleurs), droitier ou gaucher, le dernier niveau ouvert et, pour varier les exercices, le dernier texte proposé. C'est tout.</p>
    <h3>Ce qui n'est gardé nulle part</h3>
    <p>Sans compte, <b>les scores et les erreurs ne sont pas enregistrés</b> : le résultat s'affiche à la fin de la partie, puis disparaît. Aucun prénom, aucune photo, aucune trace qui permettrait de savoir quel enfant a joué.</p>

    <h3>Pour l'enseignant : une seule règle</h3>
    <p><b>Sur les ordinateurs de la classe, ne vous connectez pas à votre compte.</b> Une connexion reste ouverte : les enfants suivants joueraient dans votre compte, verraient votre fiche et ajouteraient leurs scores aux vôtres. Si vous vous êtes connecté, déconnectez-vous avec 🚪 avant de laisser la place. Le compte est fait pour un usage à la maison, créé par un parent.</p>
    ${micro ? `<h3>Le micro (« Dire les tables à voix haute »)</h3>
    <p>Il est <b>facultatif</b> : le navigateur demande d'abord l'autorisation, qu'on peut refuser. La voix n'est ni enregistrée ni conservée. Pour la transformer en texte, le navigateur peut envoyer le son à son fabricant (Google pour Chrome, Apple pour Safari), le temps de la reconnaissance. Si vous préférez l'éviter, la partie « 👂 J'écoute » marche sans micro.</p>` : ''}
    <h3>À dire aux enfants</h3>
    <p class="classe-enfants">« Ici, personne ne te demande ton nom. Tu peux te tromper autant que tu veux : tes erreurs ne sont gardées nulle part, elles servent seulement à apprendre. Rien de ce que tu fais ne part sur internet. »</p>

    <h3>Pour être tout à fait complet</h3>
    <p>Comme la plupart des sites, la page charge quelques fichiers techniques chez Google (ceux qui servent aux comptes). Google voit alors l'adresse internet de l'établissement, mais rien sur l'enfant.</p>
    <p class="classe-liens"><a href="../confidentialite.html" target="_blank" rel="noopener">Politique de confidentialité</a> · <a href="../mentions-legales.html" target="_blank" rel="noopener">Mentions légales</a> · <a href="mailto:contact@mnemeducation.fr">contact@mnemeducation.fr</a></p>
  </div>`;
  b.addEventListener('click', () => {
    let m = document.getElementById('classe-modal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'classe-modal'; m.className = 'modal-backdrop hidden';
      m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'En classe : sans compte, sans risque');
      m.innerHTML = html;
      document.body.appendChild(m);
      m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-close]')) m.classList.add('hidden'); });
    }
    m.classList.remove('hidden');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.getElementById('classe-modal')?.classList.add('hidden'); });
})();
/* ============================================================
   📏 LE TABLEAU DE CONVERSION (7 déc. 2026, idée de Stéphane)
   « Dès qu'on demande une conversion, mettre à disposition le tableau de conversion, de même qu'on met à
   disposition la calculette. » Un bouton 📏 apparaît sous la case de réponse quand la question demande de
   convertir ; il ouvre les tableaux (longueurs, masses, contenances, volumes), avec la ligne de la question
   mise en avant et ses deux unités entourées.
   ============================================================ */
const CONV_TABLES = [
  { id: 'long', titre: 'Les longueurs', u: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], note: 'Chaque unité vaut <strong>10 fois</strong> celle qui est à sa droite : 1 m = 10 dm = 100 cm = 1 000 mm.' },
  { id: 'masse', titre: 'Les masses', u: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], note: 'Chaque unité vaut <strong>10 fois</strong> celle qui est à sa droite : 1 kg = 1 000 g ; 1 g = 1 000 mg.' },
  { id: 'cont', titre: 'Les contenances', u: ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL'], note: 'Chaque unité vaut <strong>10 fois</strong> celle qui est à sa droite : 1 L = 10 dL = 100 cL = 1 000 mL.' },
  { id: 'vol', titre: 'Les volumes', u: ['m³', 'dm³', 'cm³', 'mm³'], note: 'Chaque unité vaut <strong>1 000 fois</strong> celle qui est à sa droite. Et pour passer aux contenances : <strong>1 dm³ = 1 L</strong>, <strong>1 cm³ = 1 mL</strong>.' },
  { id: 'aire', titre: 'Les aires', u: ['km²', 'hm²', 'dam²', 'm²', 'dm²', 'cm²', 'mm²'], note: 'Chaque unité vaut <strong>100 fois</strong> celle qui est à sa droite : 1 m² = 100 dm² = 10 000 cm².' },
];
/* les unités citées dans la question (dans l'ordre où elles apparaissent) */
function convUnites(q) {
  const t = String(q.enonce || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ') + (q.saisie?.unite ? ` ${q.saisie.unite}` : '');
  const toutes = CONV_TABLES.flatMap((T) => T.u).sort((a, b) => b.length - a.length);
  const vues = [];
  const re = new RegExp(`(?<![\\p{L}])(${toutes.join('|')})(?![\\p{L}²³])`, 'gu');
  let m; while ((m = re.exec(t))) if (!vues.includes(m[1])) vues.push(m[1]);
  return vues;
}
function estConversion(q) {
  if (!q || !q.saisie) return false;
  const t = String(q.enonce || '').replace(/<[^>]+>/g, ' ');
  return /Convertis|conversion/i.test(t + ' ' + (q.notion || '')) || (/=\s*…/.test(t) && convUnites(q).length >= 2);
}
function ouvreConversion(q) {
  const vues = convUnites(q || {});
  let m = document.getElementById('conv-modal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'conv-modal'; m.className = 'modal-backdrop hidden'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Tableau de conversion');
    document.body.appendChild(m);
    m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-close]')) m.classList.add('hidden'); });
  }
  const utiles = CONV_TABLES.filter((T) => T.u.some((u) => vues.includes(u)));
  const liste = utiles.length ? utiles.concat(CONV_TABLES.filter((T) => !utiles.includes(T))) : CONV_TABLES;
  m.innerHTML = `<div class="modal-card conv-card">
    <button type="button" class="modal-close-x" data-close="conv-modal" aria-label="Fermer" title="Fermer">✕</button>
    <h2>📏 Le tableau de conversion</h2>
    <p class="conv-aide">Place le chiffre des unités dans la colonne de l'unité de départ, puis lis le nombre dans la colonne de l'unité demandée (ajoute des zéros si besoin).</p>
    ${liste.map((T, i) => `<div class="conv-bloc${utiles.includes(T) ? ' conv-utile' : ''}${!utiles.includes(T) && utiles.length ? ' conv-replie' : ''}">
      <h3>${T.titre}</h3>
      <table class="conv-table"><tr>${T.u.map((u) => `<th class="${vues.includes(u) ? 'conv-vue' : ''}">${u}</th>`).join('')}</tr><tr>${T.u.map(() => '<td></td>').join('')}</tr></table>
      <p class="conv-note">${T.note}</p></div>`).join('')}
  </div>`;
  m.classList.remove('hidden');
}
/* le bouton 📏, sous la case de réponse, pour chaque question de conversion */
if (typeof showQuestion === 'function') {
  const showQuestionSansConversion = showQuestion;
  showQuestion = function showQuestionAvecConversion(...args) {
    const r = showQuestionSansConversion.apply(this, args);
    try {
      const q = game.questions[game.index];
      const zone = document.getElementById('mm-zone');
      if (estConversion(q) && zone && !zone.querySelector('.conv-bouton')) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'conv-bouton'; b.innerHTML = '📏 Tableau de conversion';
        b.addEventListener('click', () => ouvreConversion(q));
        const clavier = zone.querySelector('.mm-clavier');
        if (clavier) clavier.insertAdjacentElement('beforebegin', b); else zone.appendChild(b);
        /* 8 déc. 2026 (Stéphane) : pour une conversion, pas de calculette, mais un tableau où l'on écrit les chiffres */
        const T = tableAEcrire(q);
        if (T && clavier) { clavier.replaceWith(tableAEcrireEl(T, convUnites(q))); zone.querySelector('#mm-calcul')?.remove(); }
      }
    } catch (e) {}
    return r;
  };
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.getElementById('conv-modal')?.classList.add('hidden'); });

/* ============================================================
   LE TABLEAU À REMPLIR (8 déc. 2026, demande de Stéphane)
   Pour une conversion, la calculette laisse la place à un tableau de conversion où l'élève écrit lui-même
   les chiffres, un chiffre par case : une case par unité pour les longueurs, les masses et les contenances,
   deux pour les aires (m²), trois pour les volumes (m³), comme dans les manuels. Toucher le nom d'une unité
   place (ou retire) la virgule juste après elle. Les deux unités de la question sont entourées.
   C'est un brouillon : la réponse s'écrit toujours dans la case du haut.
   ============================================================ */
function tableAEcrire(q) {
  const vues = convUnites(q);
  if (vues.length < 2) return null;
  return CONV_TABLES.find((T) => vues.every((u) => T.u.includes(u))) || null;
}
function tableAEcrireEl(T, vues) {
  const n = T.id === 'vol' ? 3 : T.id === 'aire' ? 2 : 1;
  const d = document.createElement('div');
  d.className = 'ct-ecrire';
  d.innerHTML = `<p class="ct-titre">Écris les chiffres, un par case. Touche une unité pour placer la virgule après elle.</p>
    <table class="ct-table ct-${n}"><tr>${T.u.map((u, i) => `<th colspan="${n}" data-i="${i}" class="${vues.includes(u) ? 'conv-vue' : ''}" title="Placer la virgule après ${u}">${u}</th>`).join('')}</tr>
    <tr>${T.u.map((u, i) => Array.from({ length: n }, (x, k) => `<td class="${k === n - 1 ? 'ct-fin' : ''}" data-i="${i}"><input type="text" inputmode="numeric" maxlength="1" autocomplete="off" aria-label="${u}" /></td>`).join('')).join('')}</tr></table>
    <button type="button" class="ct-efface">Effacer le tableau</button>`;
  const cases = [...d.querySelectorAll('input')];
  cases.forEach((c, k) => {
    c.addEventListener('input', () => { c.value = c.value.replace(/[^0-9]/g, '').slice(-1); if (c.value && cases[k + 1]) cases[k + 1].focus(); });
    c.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !c.value && cases[k - 1]) { e.preventDefault(); cases[k - 1].value = ''; cases[k - 1].focus(); }
      else if (e.key === 'ArrowLeft' && cases[k - 1]) cases[k - 1].focus();
      else if (e.key === 'ArrowRight' && cases[k + 1]) cases[k + 1].focus();
      else if (e.key === 'Enter') e.preventDefault();
    });
  });
  d.querySelectorAll('th').forEach((th) => th.addEventListener('click', () => {
    const i = th.dataset.i, deja = th.classList.contains('ct-virg');
    d.querySelectorAll('.ct-virg').forEach((x) => x.classList.remove('ct-virg'));
    if (!deja) { th.classList.add('ct-virg'); d.querySelectorAll(`td.ct-fin[data-i="${i}"]`).forEach((x) => x.classList.add('ct-virg')); }
  }));
  d.querySelector('.ct-efface').addEventListener('click', () => { cases.forEach((c) => { c.value = ''; }); d.querySelectorAll('.ct-virg').forEach((x) => x.classList.remove('ct-virg')); cases[0].focus(); });
  return d;
}
/* ============================================================
   LE BILAN DE PROGRESSION, PAR DOMAINE (7 déc. 2026, demande de Stéphane)
   Pour chaque domaine, quatre chiffres seulement :
     % de réussite aux exercices d'entraînement,
     % au bilan d'application (les bilans qui mélangent les notions, et les tables par cœur),
     % au bilan de connaissance (les quiz de cours),
     % au bilan de culture (le quiz de culture et les questions des films).
   Un pourcentage = les bonnes réponses du premier coup ÷ toutes les questions, sur toutes les parties jouées.
   ============================================================ */
const BILAN_TYPES = [
  ['entrainement', 'Exercices d\'entraînement'],
  ['application', 'Bilan d\'application'],
  ['connaissance', 'Bilan de connaissance'],
  ['culture', 'Bilan de culture'],
];
function bilanTypeDe(e) {
  if (!e) return null;
  if (e.culture || e.savant || e.prolongement) return 'culture';
  if (e.quizCours || (e.bilan && e.cours)) return 'connaissance';
  if (e.bilan || e.tab) return 'application';
  return 'entrainement';
}
function bilanOuEst(jeu) {
  for (const p of PARTIES) {
    const e = (PARCOURS[p] || []).find((x) => x.jeu === jeu);
    if (e) return { partie: p, type: bilanTypeDe(e) };
  }
  /* MNEMOGRAM : un jeu qui n'est pas dans la progression, mais qui dit à quelle partie il appartient */
  if (typeof GAMES !== 'undefined' && GAMES[jeu]) {
    const p = GAMES[jeu].partie || (typeof partieParNiveau === 'function' ? partieParNiveau(GAMES[jeu].niveau) : null);
    if (PARTIES.includes(p)) return { partie: p, type: bilanTypeDe(GAMES[jeu]) };
  }
  return null;
}
function bilanParDomaine(list) {
  const T = {};
  PARTIES.forEach((p) => { T[p] = {}; BILAN_TYPES.forEach(([t]) => { T[p][t] = { s: 0, n: 0, parties: 0 }; }); });
  list.forEach((r) => {
    const o = bilanOuEst(typeof exerciceDeScore === 'function' ? exerciceDeScore(r) : r.exercice);
    if (!o || !r.total) return;
    const c = T[o.partie][o.type]; c.s += r.score || 0; c.n += r.total; c.parties += 1;
  });
  return T;
}
function bilanDomainesHtml(list) {
  const T = bilanParDomaine(list);
  const bar = (pct) => `<span class="rp-bar"><span style="width:${Math.max(2, Math.min(100, pct))}%"></span></span>`;
  return `<section class="rp-section rp-domaines">${PARTIES.map((p) => `
    <div class="rp-domaine">
      <h3>${esc(PARTIES_NOM[p])}</h3>
      ${BILAN_TYPES.map(([t, nom]) => {
        const c = T[p][t];
        if (!c.n) return `<div class="rp-line rp-vide"><span class="rp-line-label">${nom}</span><span class="rp-pas-encore">pas encore fait</span></div>`;
        const pct = Math.round((c.s / c.n) * 100);
        return `<div class="rp-line"><span class="rp-line-label">${nom}</span>${bar(pct)}<span class="rp-line-pct">${pct} %</span></div>`;
      }).join('')}
    </div>`).join('')}
  </section>`;
}

/* ============================================================
   LES CONSEILS PRÉCIS, ET LES QUESTIONS À L'APPLICATION (7 déc. 2026, demande de Stéphane)
   « Tu es très fort en addition, moins en multiplication : il faut apprendre davantage tes tables. »
   Puis l'enfant peut demander : « Est-ce que je progresse en … ? » et « Où dois-je travailler le plus ? »
   L'application répond à partir des scores gardés dans le compte (notion par notion, au début et récemment).
   ============================================================ */
const CONSEILS_NOTIONS = [
  [/table/i, 'Il faut apprendre davantage tes tables : récite-les chaque jour à voix haute, avec le bilan « Savoir ses tables par cœur 🎤 ».'],
  [/fraction/i, 'Reprends la fiche 📖 sur les fractions, et dessine les parts : le dénominateur dit en combien on partage, le numérateur combien on en prend.'],
  [/conver|mesure|longueur|masse|contenance|volume|aire|dur[ée]e|heure/i, 'Sers-toi du tableau de conversion 📏 et refais l\'exercice lentement, en plaçant chaque chiffre dans sa colonne.'],
  [/addition|soustraction|multipli|division|calcul|nombre/i, 'Fais quelques calculs de tête chaque jour : la rapidité vient avec la régularité.'],
  [/accord|pluriel|féminin|sujet|terminaison/i, 'Avant d\'écrire la terminaison, cherche d\'abord le mot qui commande l\'accord.'],
  [/homophone|a ou à|et ou est|on ou ont|son ou sont|ses|ces/i, 'Avant de choisir, essaie le truc du remplacement : « avait », « était », « mon »…'],
  [/préfixe|suffixe|famille|radical|étymolog/i, 'Cherche le radical du mot, puis un mot de la même famille : il t\'aide à l\'écrire.'],
  [/vivant|animal|plante|corps|digestion|chaîne/i, 'Revois le film et la fiche 📖, puis explique la notion à voix haute, avec tes mots.'],
];
const conseilPour = (nom) => (CONSEILS_NOTIONS.find(([re]) => re.test(nom)) || [null, 'Relis la fiche 📖 de la leçon, puis refais l\'exercice.'])[1];
/* la réussite d'une notion au début et récemment (les parties dans l'ordre des dates) */
function progresNotion(list, nom) {
  const parts = list.filter((r) => r.parNotion && r.parNotion[nom]).map((r) => r.parNotion[nom]);
  const p = (l) => { const c = l.reduce((t, v) => t + (v.c || 0), 0), n = l.reduce((t, v) => t + (v.p || 0), 0); return n ? Math.round((c / n) * 100) : null; };
  if (parts.length < 2) return { n: parts.length, total: p(parts) };
  const k = Math.max(1, Math.floor(parts.length / 2));
  return { n: parts.length, total: p(parts), debut: p(parts.slice(0, k)), recent: p(parts.slice(-k)) };
}
function bilanConseilsHtml(A) {
  window.__bilanList = A.list;
  const N = A.parNotion;
  const NC = N.filter((x) => !/savant|culture|diaporama|film/i.test(x.nom));   /* les conseils portent sur les notions du programme */
  const fortes = NC.filter((x) => x.pct >= 80), faibles = NC.filter((x) => x.pct < 70).sort((a, b) => a.pct - b.pct);
  const conseils = [];
  if (fortes.length && faibles.length) conseils.push(`Tu réussis très bien « ${fortes[0].nom} » (${fortes[0].pct} %), moins bien « ${faibles[0].nom} » (${faibles[0].pct} %). ${conseilPour(faibles[0].nom)}`);
  else if (faibles.length) conseils.push(`« ${faibles[0].nom} » te donne encore du mal (${faibles[0].pct} %). ${conseilPour(faibles[0].nom)}`);
  else if (fortes.length) conseils.push(`Tu réussis très bien « ${fortes[0].nom} » (${fortes[0].pct} %)${fortes[1] ? ` et « ${fortes[1].nom} » (${fortes[1].pct} %)` : ''}. Essaie maintenant un bilan, ou l'onglet du niveau suivant !`);
  faibles.slice(1, 3).forEach((x) => conseils.push(`« ${x.nom} » (${x.pct} %) : ${conseilPour(x.nom).replace(/^./, (c) => c.toLowerCase())}`));
  if (!conseils.length) conseils.push('Joue encore quelques parties : tes conseils apparaîtront ici.');
  const choix = N.slice().sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  return `<section class="rp-section rp-next"><h3>Mes conseils</h3><ul class="rp-list">${conseils.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
    ${choix.length ? `<section class="rp-section rp-questions"><h3>Pose une question</h3>
      <div class="rp-q-ligne"><span>Est-ce que je progresse en</span>
        <select id="rp-q-notion">${choix.map((x) => `<option>${esc(x.nom)}</option>`).join('')}</select>
        <button type="button" class="rp-q-bouton" data-bq="progres">❓ Demander</button></div>
      <div class="rp-q-ligne"><button type="button" class="rp-q-bouton" data-bq="ou">❓ Où dois-je davantage travailler ?</button></div>
      <p class="rp-q-reponse" id="rp-q-reponse" aria-live="polite"></p></section>` : ''}`;
}
function reponseBilan(type) {
  const list = window.__bilanList || [];
  const out = document.getElementById('rp-q-reponse'); if (!out) return;
  if (type === 'progres') {
    const nom = document.getElementById('rp-q-notion')?.value;
    const P = progresNotion(list, nom);
    if (P.debut == null) out.textContent = `Pour « ${nom} », tu n'as joué qu'une fois : ${P.total} % de bonnes réponses. Rejoue, et je pourrai comparer.`;
    else if (P.recent > P.debut) out.textContent = `Oui ! En « ${nom} », tes résultats sont montés de ${P.debut} % au début à ${P.recent} % récemment. Continue comme ça !`;
    else if (P.recent < P.debut) out.textContent = `Pas encore : en « ${nom} », tu avais ${P.debut} % au début, et ${P.recent} % récemment. ${conseilPour(nom)}`;
    else out.textContent = `En « ${nom} », tu restes stable, à ${P.recent} %. ${P.recent >= 80 ? 'C\'est très bien !' : conseilPour(nom)}`;
  } else {
    const nat = {};
    list.forEach((r) => Object.entries(r.parNotion || {}).forEach(([k, v]) => { const t = nat[k] || (nat[k] = { c: 0, p: 0 }); t.c += v.c || 0; t.p += v.p || 0; }));
    const L = Object.entries(nat).filter(([, v]) => v.p >= 2).map(([nom, v]) => ({ nom, pct: Math.round((v.c / v.p) * 100) })).sort((a, b) => a.pct - b.pct).slice(0, 3);
    out.textContent = L.length && L[0].pct < 80 ? `Travaille d'abord ${L.filter((x) => x.pct < 80).map((x) => `« ${x.nom} » (${x.pct} %)`).join(', puis ')}. ${conseilPour(L[0].nom)}` : 'Partout, tu dépasses 80 % : bravo ! Passe aux bilans, ou à l\'onglet du niveau suivant.';
  }
  if (typeof speak === 'function' && typeof volumeLevel !== 'undefined' && volumeLevel) speak(out.textContent, 'femme', 'phrase');
}
document.addEventListener('click', (ev) => { const b = ev.target.closest && ev.target.closest('[data-bq]'); if (b) reponseBilan(b.dataset.bq); });
/* ============================================================
   L'INSCRIPTION EN TROIS CHOIX (7 déc. 2026, demande de Stéphane)
   Quand on touche « Se connecter / Créer un compte », la fenêtre propose d'abord trois choix :
     🔑 Vous avez un compte              → la connexion (e-mail et mot de passe) ;
     🧑 Créer un compte en tant qu'adulte → la procédure simple : e-mail, mot de passe, prénom ;
     🧒 Créer un compte pour votre enfant → la fiche complète de l'enfant (photo, proches, options).
   Le lien du bas ramène toujours aux trois choix. Le même module sert dans les quatre applications.
   ============================================================ */
(function () {
  const modal = document.getElementById('account-modal');
  const form = document.getElementById('account-form');
  if (!modal || !form || typeof setAccountMode !== 'function') return;
  const el = (id) => document.getElementById(id);

  const choix = document.createElement('div');
  choix.id = 'account-choix'; choix.className = 'account-choix hidden';
  choix.innerHTML = `
    <button type="button" class="ins-choix" data-ins="login"><span class="ins-ico" aria-hidden="true">🔑</span><span class="ins-txt"><b>Vous avez un compte</b><small>Se connecter avec l'adresse e-mail et le mot de passe du compte.</small></span></button>
    <button type="button" class="ins-choix" data-ins="adulte"><span class="ins-ico" aria-hidden="true">🧑</span><span class="ins-txt"><b>Créer un compte en tant qu'adulte</b><small>Pour jouer vous-même : votre adresse e-mail, un mot de passe et votre prénom.</small></span></button>
    <button type="button" class="ins-choix" data-ins="register"><span class="ins-ico" aria-hidden="true">🧒</span><span class="ins-txt"><b>Créer un compte pour votre enfant</b><small>La fiche de l'enfant : son prénom, sa photo, et les proches qui recevront ses résultats.</small></span></button>
    <p class="modal-hint ins-note">Le compte est commun à MNEMORTHO, MNEMOGRAM, MNEMOMATHS, MNEMOSCIENCES et MNEMART : la même adresse e-mail et le même mot de passe servent partout.</p>`;
  form.parentNode.insertBefore(choix, form);

  const toggle = el('account-toggle-mode');
  const autres = () => [form, el('account-forgot-row'), toggle && toggle.parentNode].filter(Boolean);
  const emailTexte = () => { const l = el('account-email')?.closest('label'); return l && [...l.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()); };
  const consentSpan = el('account-consent-row')?.querySelector('span');
  const consentEnfant = consentSpan ? consentSpan.innerHTML : '';
  const consentAdulte = 'J\'accepte la <a href="../confidentialite.html" target="_blank" rel="noopener" class="link-label">politique de confidentialité</a>.';

  let direct = false;
  window.insModeAdulte = false;
  const base = setAccountMode;
  setAccountMode = function (mode) {
    /* « login » demandé de l'extérieur (bouton 👤, bloc du compte) : d'abord les trois choix */
    if (mode === 'login' && !direct) {
      base('login');
      window.insModeAdulte = false;
      el('account-modal-title').textContent = 'Votre compte';
      choix.classList.remove('hidden');
      autres().forEach((x) => x.classList.add('hidden'));
      return;
    }
    direct = false;
    choix.classList.add('hidden');
    autres().forEach((x) => x.classList.remove('hidden'));
    window.insModeAdulte = mode === 'adulte';
    base(mode === 'adulte' ? 'register' : mode);
    const t = emailTexte();
    if (t) t.textContent = (mode === 'register' ? 'Adresse e-mail d\'un parent' : mode === 'adulte' ? 'Votre adresse e-mail' : 'Adresse e-mail') + '\n            ';
    if (consentSpan) consentSpan.innerHTML = mode === 'adulte' ? consentAdulte : consentEnfant;
    if (toggle) toggle.textContent = '← Revenir aux trois choix';
    if (mode === 'register') el('account-modal-title').textContent = 'Créer le compte de votre enfant';
    if (mode === 'adulte') {
      el('account-modal-title').textContent = 'Créer un compte adulte';
      const reg = el('account-register-fields');
      reg.innerHTML = `
        <fieldset class="account-fieldset" id="reg-enfant-box">
          <legend>Vous</legend>
          <input type="hidden" class="f-photo" value="" />
          <div class="account-row">
            <label>Prénom<input type="text" id="reg-enfant-prenom" autocomplete="given-name" required /></label>
            <label>Nom (facultatif)<input type="text" id="reg-enfant-nom" autocomplete="family-name" /></label>
          </div>
        </fieldset>
        <div class="hidden" id="reg-adultes"></div>
        <p class="modal-hint">Vous pourrez ajouter une photo, et les proches qui recevront vos résultats, dans 👤 Mon compte.</p>`;
    }
  };
  /* la fiche d'un compte adulte : pas de proches, pas de sorciers ni d'envoi au départ (modifiables ensuite) */
  const lireFiche = readProfileFields;
  readProfileFields = function (prefix) {
    const p = lireFiche(prefix);
    if (prefix === 'reg' && window.insModeAdulte) { p.compte = 'adulte'; p.adultes = []; p.options = { sorciers: false, envoi: false }; }
    return p;
  };
  choix.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ins]'); if (!b) return;
    direct = true;
    setAccountMode(b.dataset.ins);
    el('account-email')?.focus();
  });
  /* le lien du bas : toujours retour aux trois choix (on passe avant l'ancien « Pas encore de compte ? ») */
  document.addEventListener('click', (e) => {
    if (!e.target.closest || !e.target.closest('#account-toggle-mode')) return;
    e.stopImmediatePropagation(); e.preventDefault();
    setAccountMode('login');
  }, true);
})();
/* =========================================================
   LES ESPACES INSÉCABLES (3 déc. 2026)
   Un guillemet ne doit jamais rester seul en fin ou en début de ligne : « le petit botaniste ».
   On remplace l'espace qui suit « et celle qui précède » (et celle devant ? ! : ;) par une espace
   insécable, dans tout le texte affiché, au fur et à mesure qu'il apparaît.
   On ne touche qu'au texte visible (jamais aux attributs comme data-c, qui servent à corriger),
   et un caractère est remplacé par un seul caractère : les positions du texte ne bougent pas
   (la voix des diaporamas s'en sert pour suivre la lecture).
   ========================================================= */
(function () {
  const NB = ' ';
  const SAUTE = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE)$/;
  const insecable = (t) => t
    .replace(/«[ \t\n]/g, '«' + NB)
    .replace(/[ \t\n]»/g, NB + '»')
    .replace(/[ \t]([?!:;])(?=[\s »)]|$)/g, NB + '$1');
  const corrige = (n) => {
    if (!n) return;
    if (n.nodeType === 3) {
      const p = n.parentNode; if (p && SAUTE.test(p.nodeName)) return;
      const d = n.data; if (!/[«»?!:;]/.test(d)) return;
      const r = insecable(d); if (r !== d) n.data = r;
      return;
    }
    if (n.nodeType !== 1 || SAUTE.test(n.nodeName) || n.isContentEditable) return;
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
    let t; while ((t = w.nextNode())) corrige(t);
  };
  const demarre = () => {
    corrige(document.body);
    new MutationObserver((liste) => liste.forEach((m) => {
      if (m.type === 'characterData') corrige(m.target);
      else m.addedNodes.forEach(corrige);
    })).observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  if (document.body) demarre(); else document.addEventListener('DOMContentLoaded', demarre);
})();
/* ============================================================
   15 déc. 2026 (Stéphane : « les enfants ont besoin d'images ») : LES SOLIDES DANS LA VRAIE VIE
   Après la réponse à une question sur un solide (pavé, cylindre, cône, pyramide…), une photo montre
   un objet de tous les jours qui a cette forme. Photos de Wikimedia Commons (lien : auteur et licence).
   ============================================================ */
const PHOTOS_MATHS = [
  [/pyramide/i, 'All Gizah Pyramids.jpg', 'Les pyramides de Gizeh, en Égypte : des pyramides à base carrée'],
  [/cylindre/i, 'Round straw bales in Bavaria -01.jpg', 'Une botte de paille : un cylindre'],
  [/cône/i, 'Ice cream in cones.jpg', 'Des glaces dans leurs cornets : des cônes'],
  [/prisme/i, 'Light dispersion of a mercury-vapor lamp with a flint glass prism IPNr°0125.jpg', 'Un prisme de verre, qui décompose la lumière'],
  [/volume d'une boule|sphère/i, 'Isolated basketball.png', 'Un ballon : une boule'],
  [/pavé/i, 'Brick wall close-up view.jpg', 'Un mur de briques : chaque brique est un pavé droit'],
  [/\b(un|du|ce|le|petits) cubes?\b(?! de)|arête/i, 'Spielwürfel.jpg', 'Des dés : des cubes'],
  [/axes? de symétrie/i, 'Papilio machaon Mitterbach 01.jpg', 'Les deux ailes d\'un papillon sont symétriques'],
];
const reponduSansPhotoMaths = repondu;
repondu = function (juste) {
  reponduSansPhotoMaths(juste);
  try {
    const q = game.questions[game.index]; if (!q) return;
    const t = String(q.enonce || '').replace(/<[^>]+>/g, ' ');
    const P = PHOTOS_MATHS.find(([re]) => re.test(t)); if (!P) return;
    const [, f, leg] = P, n = encodeURIComponent(f.replace(/ /g, '_'));
    $('nat-sentence').insertAdjacentHTML('beforeend', `<figure class="mm-photo-vraie">
      <img src="https://commons.wikimedia.org/wiki/Special:FilePath/${n}?width=420" alt="${leg.replace(/"/g, '&quot;')}" loading="lazy" onerror="this.closest('figure').remove()" />
      <figcaption>${leg} · <a href="https://commons.wikimedia.org/wiki/File:${n}" target="_blank" rel="noopener">photo Wikimedia Commons</a></figcaption>
    </figure>`);
  } catch (e) { console.warn('Photo des maths', e); }
};

/* ============================================================
   v62 (17 déc. 2026, demande de Stéphane) : LE BILAN DE L'ANNÉE, comme dans MNEMOHISTOGEO et MNEMORTHO (MNEMOMATHS).
   À la fin de chaque page (un niveau, un domaine), après les révisions (« Tout sur… » et, selon les pages, les tables à dire au micro) :
   - le Bilan : un texte qui dit ce que tu as travaillé cette année et les règles à retenir, à lire ou à écouter ;
   - Quiz 1 : des questions sur le sens général de ce texte ;
   - Quiz 2 : le quiz de cours (les questions à savoir par cœur) ;
   - Quiz 3 : le quiz de culture (savants, métiers, œuvres d'art…), quand la page en a un.
   Les identifiants des jeux déjà existants ne changent pas : les scores sont gardés.
   ============================================================ */
const BILANS = {
  'ce-nombres': {
    titre: 'Ce qu\'il faut retenir : les nombres et les calculs, au CE1 et au CE2',
    intro: 'Cette année, tu as appris à lire, écrire et comparer les <strong>nombres</strong> jusqu\'à mille, puis au-delà, et à <strong>calculer</strong> : additionner, soustraire, multiplier, partager. Tu as aussi découvert tes premières fractions et appris à résoudre des problèmes.',
    parties: [
      { titre: 'Lire, écrire et comparer les nombres', texte: 'Un nombre s\'écrit avec des chiffres, et chaque chiffre a une valeur selon sa place : les unités, les dizaines, les centaines, les milliers. Dans <em>352</em>, le 3 vaut trois centaines. Pour comparer deux nombres, on regarde d\'abord combien ils ont de chiffres, puis on compare les chiffres de gauche à droite.' },
      { titre: 'Calculer', texte: 'On additionne et on soustrait en posant les opérations, chiffre sous chiffre, avec les retenues. Les <strong>tables de multiplication</strong> doivent être sues par cœur : elles servent dans tous les calculs. Partager en parts égales, c\'est diviser : douze bonbons pour trois enfants, cela fait quatre chacun.' },
      { titre: 'Les premières fractions', texte: 'Une <strong>fraction</strong> désigne une partie d\'un tout partagé en parts égales : un demi, c\'est une part sur deux ; un quart, une part sur quatre. Le nombre du bas dit en combien de parts on partage, le nombre du haut combien on en prend.' },
      { titre: 'Résoudre des problèmes', texte: 'Pour résoudre un problème, on lit l\'énoncé, on cherche ce qu\'on demande, on choisit le bon calcul, puis on vérifie que la réponse a du sens. Les mathématiques servent à répondre à de vraies questions de la vie de tous les jours.' },
    ],
    questions: [
      { q: 'Qu\'est-ce que tu as appris en nombres et calculs, cette année ?', r: 'à lire, comparer et calculer avec les nombres, à découvrir les fractions et à résoudre des problèmes', f: ['à dessiner des figures avec une règle, une équerre et un compas, sans aucun calcul', 'à lire l\'heure et à mesurer des longueurs avec une règle graduée, en centimètres'], e: '<strong>Nombres</strong> et <strong>calculs</strong>.' },
      { q: 'Pourquoi est-ce que la place d\'un chiffre est importante ?', r: 'parce qu\'elle donne sa valeur : unités, dizaines, centaines…', f: ['parce qu\'elle dit si le nombre est pair ou impair', 'parce qu\'elle n\'a aucune importance pour la valeur du nombre'], e: 'Dans 352, le 3 vaut <strong>trois centaines</strong>.' },
      { q: 'Pourquoi est-ce qu\'il faut savoir ses tables par cœur ?', r: 'parce qu\'elles servent dans tous les calculs', f: ['parce qu\'elles remplacent toutes les additions', 'parce qu\'on ne s\'en sert que pour les fractions'], e: 'Les <strong>tables</strong> sont partout.' },
      { q: 'Qu\'est-ce qu\'une fraction ?', r: 'une partie d\'un tout partagé en parts égales', f: ['un nombre qui a toujours trois chiffres', 'une opération qui remplace la multiplication'], e: 'Un demi, un quart : des <strong>parts égales</strong>.' },
      { q: 'Qu\'est-ce qu\'il faut faire à la fin d\'un problème ?', r: 'vérifier que la réponse a du sens', f: ['effacer tous les calculs faits au brouillon', 'recommencer le problème depuis le début, sans raison'], e: 'Une réponse doit être <strong>vraisemblable</strong>.' },
    ],
    culture: '',
  },
  'ce-grandeurs': {
    titre: 'Ce qu\'il faut retenir : les grandeurs et les mesures, au CE1 et au CE2',
    intro: 'Cette année, tu as appris à <strong>mesurer</strong> : le temps, les longueurs, les masses, les contenances et l\'argent. Mesurer, c\'est comparer une grandeur à une unité.',
    parties: [
      { titre: 'Le temps', texte: 'On lit l\'heure sur une horloge : la petite aiguille montre les heures, la grande les minutes. Une heure dure soixante minutes, une journée vingt-quatre heures, une semaine sept jours, une année douze mois. Le calendrier aide à calculer des <strong>durées</strong>.' },
      { titre: 'Les longueurs, les masses et les contenances', texte: 'On mesure les longueurs en <strong>mètres</strong>, en centimètres, en kilomètres ; les masses en <strong>grammes</strong> et en kilogrammes ; les contenances en <strong>litres</strong>. Un mètre vaut cent centimètres, un kilogramme mille grammes. Il faut choisir l\'unité qui convient à ce qu\'on mesure.' },
      { titre: 'La monnaie', texte: 'En France, on compte en <strong>euros</strong> et en centimes : un euro vaut cent centimes. Payer, rendre la monnaie, comparer des prix, c\'est calculer avec des mesures.' },
      { titre: 'Le périmètre', texte: 'Le <strong>périmètre</strong> d\'une figure est la longueur de son contour : on l\'obtient en additionnant les longueurs de tous ses côtés.' },
    ],
    questions: [
      { q: 'Qu\'est-ce que mesurer, selon le bilan ?', r: 'comparer une grandeur à une unité', f: ['dessiner une figure avec précision', 'compter les objets un par un'], e: 'On compare à une <strong>unité</strong>.' },
      { q: 'Combien de minutes est-ce qu\'il y a dans une heure ?', r: 'soixante', f: ['cent', 'vingt-quatre'], e: 'Une heure = <strong>soixante minutes</strong>.' },
      { q: 'Quelle unité choisir pour mesurer la masse d\'une pomme ?', r: 'le gramme', f: ['le kilomètre', 'le litre'], e: 'Les masses se mesurent en <strong>grammes</strong>.' },
      { q: 'Combien de centimes vaut un euro ?', r: 'cent', f: ['dix', 'mille'], e: 'Un euro = <strong>cent centimes</strong>.' },
      { q: 'Comment est-ce qu\'on calcule le périmètre d\'une figure ?', r: 'en additionnant les longueurs de tous ses côtés', f: ['en multipliant le nombre de ses côtés par deux', 'en comptant le nombre de ses angles droits'], e: 'Le <strong>périmètre</strong>, c\'est le tour.' },
    ],
    culture: '',
  },
  'ce-geometrie': {
    titre: 'Ce qu\'il faut retenir : l\'espace et la géométrie, au CE1 et au CE2',
    intro: 'Cette année, tu as appris à reconnaître et à tracer des <strong>figures</strong> et des <strong>solides</strong>, avec les bons instruments, et à te repérer dans l\'espace.',
    parties: [
      { titre: 'Les figures planes', texte: 'Le carré a quatre côtés égaux et quatre angles droits ; le rectangle a quatre angles droits et ses côtés opposés égaux ; le triangle a trois côtés ; le cercle est rond, tous ses points sont à la même distance du centre.' },
      { titre: 'Les solides', texte: 'Un solide a de l\'épaisseur. Le cube a six faces carrées ; le pavé a des faces rectangulaires ; la pyramide a une pointe ; le cylindre, le cône et la boule ont des surfaces courbes. On compte leurs faces, leurs arêtes et leurs sommets.' },
      { titre: 'Les instruments', texte: 'La <strong>règle</strong> trace et mesure les traits droits, l\'<strong>équerre</strong> vérifie et trace les angles droits, le <strong>compas</strong> trace les cercles. La <strong>symétrie</strong> fait correspondre deux moitiés, comme dans un miroir, de part et d\'autre d\'un axe.' },
      { titre: 'Se repérer', texte: 'Sur un quadrillage, on repère une case par une lettre et un nombre, comme à la bataille navale. Les mêmes idées servent pour lire un plan ou une carte.' },
    ],
    questions: [
      { q: 'Qu\'est-ce que tu as appris en géométrie, cette année ?', r: 'à reconnaître et tracer des figures et des solides, et à te repérer dans l\'espace', f: ['à additionner et à soustraire de grands nombres, en posant les opérations', 'à lire l\'heure sur une horloge à aiguilles et à calculer des durées'], e: '<strong>Figures</strong>, <strong>solides</strong>, repérage.' },
      { q: 'Qu\'est-ce qui distingue un solide d\'une figure plane ?', r: 'un solide a de l\'épaisseur', f: ['un solide est toujours rond', 'un solide n\'a jamais de côtés'], e: 'Le cube, le cylindre ont de l\'<strong>épaisseur</strong>.' },
      { q: 'À quoi sert l\'équerre ?', r: 'à vérifier et tracer les angles droits', f: ['à tracer des cercles', 'à mesurer des masses'], e: 'L\'<strong>équerre</strong> et l\'angle droit.' },
      { q: 'Qu\'est-ce que la symétrie ?', r: 'deux moitiés qui se correspondent de part et d\'autre d\'un axe, comme dans un miroir', f: ['une figure qui a toujours trois côtés égaux et trois angles égaux', 'une façon de compter les faces et les sommets d\'un solide'], e: 'Comme dans un <strong>miroir</strong>.' },
      { q: 'Comment est-ce qu\'on repère une case sur un quadrillage ?', r: 'par une lettre et un nombre', f: ['par sa couleur', 'par la longueur de ses côtés'], e: 'Comme à la <strong>bataille navale</strong>.' },
    ],
    culture: '',
  },
  'cm-nombres': {
    titre: 'Ce qu\'il faut retenir : les nombres et les calculs, au CM1 et au CM2',
    intro: 'Au CM, tu as découvert les <strong>grands nombres</strong>, les <strong>nombres décimaux</strong> et les <strong>fractions</strong>, et tu as appris à calculer avec eux, jusqu\'à la division euclidienne.',
    parties: [
      { titre: 'Grands nombres et nombres décimaux', texte: 'On lit les grands nombres par classes de trois chiffres : les unités, les milliers, les millions, les milliards. Un <strong>nombre décimal</strong> a une partie entière et une partie décimale, séparées par une virgule : dans <em>3,25</em>, le 2 vaut deux dixièmes et le 5 cinq centièmes.' },
      { titre: 'Les fractions', texte: 'Une fraction peut être plus petite ou plus grande que un. Des fractions différentes peuvent être égales : un demi, c\'est deux quarts. Une fraction décimale a pour dénominateur dix, cent ou mille, et peut s\'écrire avec une virgule : vingt-cinq centièmes, c\'est 0,25.' },
      { titre: 'Calculer', texte: 'On additionne et on soustrait les décimaux en alignant les virgules. La <strong>division euclidienne</strong> donne un quotient et un reste : dans <em>17 = 5 × 3 + 2</em>, le quotient est 3 et le reste 2, et le reste est toujours plus petit que le diviseur.' },
      { titre: 'Résoudre des problèmes', texte: 'Un problème demande parfois plusieurs étapes. Il faut organiser sa démarche, choisir les bonnes opérations, et estimer l\'ordre de grandeur du résultat pour repérer une erreur.' },
    ],
    questions: [
      { q: 'Qu\'est-ce que tu as découvert en nombres, au CM ?', r: 'les grands nombres, les décimaux et les fractions, et comment calculer avec eux', f: ['seulement les nombres de zéro à cent, sans les décimaux ni les fractions', 'les figures géométriques, les solides et leurs patrons, avec les instruments'], e: 'Grands nombres, <strong>décimaux</strong>, <strong>fractions</strong>.' },
      { q: 'Que représente le chiffre après la virgule dans 3,25 ?', r: 'le 2 vaut deux dixièmes', f: ['le 2 vaut deux centaines', 'le 2 vaut deux unités'], e: '<strong>Dixièmes</strong>, puis centièmes.' },
      { q: 'Est-ce que deux fractions différentes peuvent être égales ?', r: 'oui : un demi est égal à deux quarts', f: ['non : deux fractions différentes ne sont jamais égales', 'oui, mais seulement si elles ont le même dénominateur'], e: 'Un demi = <strong>deux quarts</strong>.' },
      { q: 'Qu\'est-ce que le reste d\'une division euclidienne ?', r: 'ce qui reste, toujours plus petit que le diviseur', f: ['le résultat principal de la division, appelé quotient', 'le nombre qu\'on divise, appelé dividende'], e: '17 = 5 × 3 + <strong>2</strong>.' },
      { q: 'À quoi sert d\'estimer l\'ordre de grandeur d\'un résultat ?', r: 'à repérer une erreur de calcul', f: ['à éviter de faire le calcul', 'à trouver le résultat exact sans calculer'], e: 'Une <strong>estimation</strong> aide à vérifier.' },
    ],
    culture: '',
  },
  'cm-grandeurs': {
    titre: 'Ce qu\'il faut retenir : les grandeurs et les mesures, au CM1 et au CM2',
    intro: 'Au CM, tu as appris à distinguer <strong>aire</strong> et <strong>périmètre</strong>, à mesurer les angles et les volumes, et surtout à reconnaître une situation de <strong>proportionnalité</strong>, qui est partout dans la vie.',
    parties: [
      { titre: 'Aire, périmètre et volume', texte: 'Le <strong>périmètre</strong> est la longueur du contour ; l\'<strong>aire</strong> est la surface intérieure, mesurée en carrés, comme le centimètre carré. Deux figures peuvent avoir le même périmètre et des aires différentes. Le <strong>volume</strong> mesure la place occupée par un solide : pour un pavé droit, longueur × largeur × hauteur.' },
      { titre: 'Les angles', texte: 'Un angle se mesure en <strong>degrés</strong> avec un rapporteur. L\'angle droit mesure quatre-vingt-dix degrés ; un angle aigu est plus petit, un angle obtus plus grand.' },
      { titre: 'La proportionnalité', texte: 'Deux grandeurs sont <strong>proportionnelles</strong> quand on passe de l\'une à l\'autre en multipliant toujours par le même nombre : si un cahier coûte deux euros, trois cahiers coûtent six euros. Les <strong>pourcentages</strong>, les <strong>échelles</strong> des cartes et les <strong>vitesses</strong> sont des situations de proportionnalité.' },
      { titre: 'Les conversions', texte: 'Pour changer d\'unité, on utilise les tableaux de conversion : un kilomètre vaut mille mètres, un litre vaut cent centilitres. Convertir permet de comparer des mesures exprimées dans des unités différentes.' },
    ],
    questions: [
      { q: 'Quelle est la différence entre l\'aire et le périmètre ?', r: 'le périmètre est la longueur du contour ; l\'aire est la surface intérieure', f: ['le périmètre mesure le volume ; l\'aire mesure le poids', 'il n\'y en a aucune : ce sont deux noms pour la même mesure'], e: 'Contour ou <strong>surface</strong>.' },
      { q: 'En quelle unité est-ce qu\'on mesure un angle ?', r: 'en degrés', f: ['en centimètres', 'en litres'], e: 'Avec un <strong>rapporteur</strong>, en degrés.' },
      { q: 'Quand est-ce que deux grandeurs sont proportionnelles ?', r: 'quand on passe de l\'une à l\'autre en multipliant toujours par le même nombre', f: ['quand elles sont toujours égales l\'une à l\'autre', 'quand elles augmentent toutes les deux, n\'importe comment'], e: 'Un cahier : 2 €, trois cahiers : <strong>6 €</strong>.' },
      { q: 'Quelles situations de la vie sont des situations de proportionnalité ?', r: 'les pourcentages, les échelles des cartes et les vitesses', f: ['le tirage au sort, la loterie et les jeux de hasard', 'la météo, les nuages et la couleur du ciel'], e: 'La <strong>proportionnalité</strong> est partout.' },
      { q: 'À quoi servent les conversions ?', r: 'à comparer des mesures exprimées dans des unités différentes', f: ['à transformer une longueur en masse', 'à calculer une aire sans multiplier'], e: '1 km = <strong>1 000 m</strong>.' },
    ],
    culture: '',
  },
  'cm-geometrie': {
    titre: 'Ce qu\'il faut retenir : l\'espace et la géométrie, au CM1 et au CM2',
    intro: 'Au CM, tu as appris à utiliser un vocabulaire précis : droites <strong>perpendiculaires</strong> et <strong>parallèles</strong>, triangles et quadrilatères particuliers, patrons, axes de symétrie. Tu as aussi commencé à <strong>programmer</strong> des déplacements.',
    parties: [
      { titre: 'Droites, triangles et quadrilatères', texte: 'Deux droites <strong>perpendiculaires</strong> se coupent à angle droit ; deux droites <strong>parallèles</strong> ne se coupent jamais. Parmi les triangles, on distingue le triangle rectangle, isocèle, équilatéral ; parmi les quadrilatères, le carré, le rectangle, le losange.' },
      { titre: 'Les solides et leurs patrons', texte: 'Un solide a des faces, des arêtes et des sommets : le cube a six faces, douze arêtes et huit sommets. Un <strong>patron</strong> est une figure plane qu\'on peut plier pour fabriquer le solide.' },
      { titre: 'La symétrie axiale', texte: 'Une figure a un <strong>axe de symétrie</strong> quand, pliée le long de cet axe, ses deux moitiés se superposent. Le carré en a quatre, le rectangle deux, le cercle une infinité.' },
      { titre: 'Programmer des déplacements', texte: 'Pour faire avancer un lutin sur un écran, on écrit un programme : une suite d\'instructions précises, dans le bon ordre. C\'est une façon nouvelle de faire de la géométrie : décrire un chemin sans ambiguïté.' },
    ],
    questions: [
      { q: 'Qu\'est-ce que tu as appris en géométrie, au CM ?', r: 'un vocabulaire précis pour décrire les figures et les solides, et à programmer des déplacements', f: ['à calculer des pourcentages, des échelles et des vitesses moyennes', 'à lire et à écrire les grands nombres, jusqu\'aux milliards'], e: 'Un <strong>vocabulaire précis</strong>.' },
      { q: 'Qu\'est-ce que deux droites parallèles ?', r: 'deux droites qui ne se coupent jamais', f: ['deux droites qui se coupent à angle droit', 'deux droites qui ont la même longueur'], e: 'Elles ne se <strong>coupent</strong> jamais.' },
      { q: 'Qu\'est-ce qu\'un patron ?', r: 'une figure plane qu\'on peut plier pour fabriquer un solide', f: ['un instrument pour tracer des cercles et des arcs', 'le plus grand côté d\'un triangle rectangle'], e: 'On plie le patron pour obtenir le <strong>solide</strong>.' },
      { q: 'Combien d\'axes de symétrie a un carré ?', r: 'quatre', f: ['deux', 'un seul'], e: 'Le carré a <strong>quatre</strong> axes de symétrie.' },
      { q: 'Qu\'est-ce qu\'un programme, pour faire avancer un lutin ?', r: 'une suite d\'instructions précises, dans le bon ordre', f: ['un dessin fait à main levée', 'une liste de nombres rangés au hasard'], e: 'Des instructions <strong>sans ambiguïté</strong>.' },
    ],
    culture: '',
  },
  '65-nombres': {
    titre: 'Ce qu\'il faut retenir : les nombres et les calculs, en 6e et 5e',
    intro: 'En 6e et 5e, les nombres s\'élargissent : aux nombres <strong>relatifs</strong>, négatifs ou positifs, et aux <strong>lettres</strong>, qui représentent des nombres. Tu as appris aussi les règles qui organisent tout calcul.',
    parties: [
      { titre: 'La priorité des opérations', texte: 'Dans un calcul, on fait d\'abord ce qui est entre parenthèses, puis les multiplications et les divisions, enfin les additions et les soustractions. Sans cette règle, un même calcul pourrait donner plusieurs résultats.' },
      { titre: 'Divisibilité et fractions', texte: 'Les <strong>critères de divisibilité</strong> disent rapidement si un nombre est divisible par 2, 3, 5, 9 ou 10. Une fraction peut se simplifier, se comparer, s\'additionner quand les dénominateurs sont égaux. Une fraction est aussi un quotient : trois quarts, c\'est trois divisé par quatre.' },
      { titre: 'Les nombres relatifs', texte: 'Les nombres <strong>relatifs</strong> servent à mesurer ce qui peut être en dessous de zéro : les températures, l\'altitude sous la mer, un compte en banque. On les place sur une droite graduée, et on apprend à les additionner et à les soustraire.' },
      { titre: 'Le calcul littéral', texte: 'En 5e, des <strong>lettres</strong> remplacent des nombres : la formule du périmètre d\'un carré s\'écrit <em>4 × c</em>. Une expression littérale permet d\'écrire une règle valable pour tous les nombres. C\'est le début de l\'algèbre.' },
    ],
    questions: [
      { q: 'Comment est-ce que les nombres s\'élargissent en 6e et en 5e ?', r: 'aux nombres relatifs, négatifs ou positifs, et aux lettres qui représentent des nombres', f: ['aux chiffres romains, qui remplacent les chiffres arabes', 'aux nombres décimaux, qu\'on découvre pour la première fois'], e: '<strong>Relatifs</strong> et <strong>calcul littéral</strong>.' },
      { q: 'Pourquoi est-ce qu\'il faut une règle de priorité des opérations ?', r: 'pour qu\'un même calcul donne toujours le même résultat', f: ['pour que les calculs soient plus longs', 'pour éviter de faire des multiplications'], e: 'Parenthèses, puis × et ÷, puis + et −.' },
      { q: 'À quoi servent les nombres relatifs ?', r: 'à mesurer ce qui peut être en dessous de zéro, comme les températures', f: ['à compter les objets d\'une collection, un par un', 'à écrire les très grands nombres, comme les milliards'], e: '−5 °C : un nombre <strong>négatif</strong>.' },
      { q: 'Qu\'est-ce qu\'une expression littérale ?', r: 'une expression où des lettres remplacent des nombres', f: ['une phrase écrite sans aucun chiffre', 'une opération écrite en toutes lettres'], e: 'Périmètre du carré : <strong>4 × c</strong>.' },
      { q: 'Qu\'est-ce qu\'une fraction, en plus d\'une partie d\'un tout ?', r: 'un quotient : trois quarts, c\'est trois divisé par quatre', f: ['un nombre toujours plus grand que un', 'une addition de deux nombres entiers'], e: 'La fraction est un <strong>quotient</strong>.' },
    ],
    culture: '',
  },
  '65-grandeurs': {
    titre: 'Ce qu\'il faut retenir : les grandeurs et les mesures, en 6e et 5e',
    intro: 'En 6e et 5e, tu as appris à calculer des <strong>aires</strong> et des <strong>volumes</strong> avec des formules, à utiliser la proportionnalité, et à lire des données avec les <strong>statistiques</strong> et les <strong>probabilités</strong>.',
    parties: [
      { titre: 'Le cercle, les aires et les volumes', texte: 'La longueur d\'un cercle se calcule avec le nombre <strong>pi</strong>, environ 3,14 : deux fois pi fois le rayon. L\'aire du disque vaut pi fois le rayon au carré. L\'aire du triangle vaut la base fois la hauteur, divisée par deux. Les volumes se mesurent en centimètres cubes ou en litres.' },
      { titre: 'Proportionnalité et pourcentages', texte: 'Un tableau de proportionnalité se complète avec un coefficient. Prendre un pourcentage, c\'est appliquer une proportion : vingt pour cent de cinquante, c\'est dix. Les réductions des soldes et les taux de réussite s\'expriment ainsi.' },
      { titre: 'Les statistiques', texte: 'Les <strong>statistiques</strong> organisent des données en tableaux et en graphiques, et les résument par une moyenne ou une fréquence. Un même ensemble de données peut être présenté de façons différentes : il faut lire un graphique avec attention, car il peut tromper.' },
      { titre: 'Les probabilités', texte: 'Une <strong>probabilité</strong> mesure les chances qu\'un événement se produise, entre zéro (impossible) et un (certain). Lancer un dé : la probabilité d\'obtenir six est un sixième. Le hasard a ses lois.' },
    ],
    questions: [
      { q: 'Qu\'est-ce que tu as appris en grandeurs, en 6e et 5e ?', r: 'à calculer aires et volumes avec des formules, et à lire des données avec les statistiques et les probabilités', f: ['à lire l\'heure, à compter la monnaie et à mesurer des longueurs avec une règle', 'à reconnaître les figures planes et les solides simples, sans aucune formule'], e: 'Formules, <strong>statistiques</strong>, <strong>probabilités</strong>.' },
      { q: 'Quel nombre sert à calculer la longueur d\'un cercle ?', r: 'pi, environ 3,14', f: ['dix, comme pour les conversions', 'zéro, comme pour les nombres relatifs'], e: 'Longueur = 2 × <strong>π</strong> × rayon.' },
      { q: 'Que vaut vingt pour cent de cinquante ?', r: 'dix', f: ['vingt', 'cinq'], e: '20 % de 50 = <strong>10</strong>.' },
      { q: 'Pourquoi est-ce qu\'il faut lire un graphique avec attention ?', r: 'parce qu\'un graphique peut tromper selon la façon dont il présente les données', f: ['parce que les graphiques sont toujours faux et qu\'il ne faut jamais s\'y fier', 'parce qu\'il est interdit d\'utiliser des graphiques en mathématiques'], e: 'Un graphique peut <strong>tromper</strong>.' },
      { q: 'Quelle est la probabilité d\'obtenir six avec un dé ?', r: 'un sixième', f: ['un demi', 'six'], e: 'Une chance sur six : <strong>1/6</strong>.' },
    ],
    culture: '',
  },
  '65-geometrie': {
    titre: 'Ce qu\'il faut retenir : l\'espace et la géométrie, en 6e et 5e',
    intro: 'En 6e et 5e, la géométrie devient plus rigoureuse : on utilise des <strong>notations</strong> précises, on définit les figures, et l\'on commence à <strong>démontrer</strong> des propriétés.',
    parties: [
      { titre: 'Les notations', texte: 'On note un point par une lettre majuscule, une droite <em>(AB)</em>, une demi-droite <em>[AB)</em>, un segment <em>[AB]</em> et sa longueur <em>AB</em>. Ces notations permettent de décrire une figure sans ambiguïté.' },
      { titre: 'Médiatrice et symétries', texte: 'La <strong>médiatrice</strong> d\'un segment est la droite perpendiculaire qui passe par son milieu ; tous ses points sont à égale distance des deux extrémités. La <strong>symétrie axiale</strong> retourne une figure comme un pliage ; la <strong>symétrie centrale</strong> la fait tourner d\'un demi-tour autour d\'un point. Elles conservent les longueurs et les angles.' },
      { titre: 'Les angles', texte: 'On mesure les angles au rapporteur, on reconnaît les angles adjacents, complémentaires et supplémentaires. La somme des angles d\'un triangle vaut toujours cent quatre-vingts degrés.' },
      { titre: 'Les parallélogrammes et la démonstration', texte: 'Un <strong>parallélogramme</strong> a ses côtés opposés parallèles ; ses diagonales se coupent en leur milieu. En 5e, on apprend à démontrer : partir de ce qu\'on sait, utiliser une propriété, et conclure. Une démonstration prouve qu\'une propriété est vraie dans tous les cas, pas seulement sur un dessin.' },
    ],
    questions: [
      { q: 'Comment est-ce que la géométrie change en 6e et en 5e ?', r: 'elle devient plus rigoureuse : notations précises, définitions, démonstrations', f: ['elle devient plus simple : on n\'utilise plus d\'instruments', 'elle disparaît au profit du calcul littéral et des équations'], e: 'On commence à <strong>démontrer</strong>.' },
      { q: 'Que désigne la notation [AB] ?', r: 'le segment d\'extrémités A et B', f: ['la droite qui passe par A et B', 'la longueur entre A et B'], e: '[AB] : un <strong>segment</strong>.' },
      { q: 'Qu\'est-ce que la médiatrice d\'un segment ?', r: 'la droite perpendiculaire qui passe par son milieu', f: ['la droite parallèle qui passe par une extrémité', 'le plus grand côté d\'un triangle rectangle'], e: 'Ses points sont à <strong>égale distance</strong> des extrémités.' },
      { q: 'Combien vaut la somme des angles d\'un triangle ?', r: 'cent quatre-vingts degrés', f: ['trois cent soixante degrés', 'quatre-vingt-dix degrés'], e: 'Toujours <strong>180°</strong>.' },
      { q: 'Pourquoi est-ce qu\'une démonstration vaut mieux qu\'un dessin ?', r: 'parce qu\'elle prouve qu\'une propriété est vraie dans tous les cas', f: ['parce qu\'elle est plus rapide à faire qu\'un dessin', 'parce qu\'un dessin est toujours faux, même tracé avec soin'], e: 'Le dessin <strong>montre</strong>, la démonstration <strong>prouve</strong>.' },
    ],
    culture: '',
  },
  '43-nombres': {
    titre: 'Ce qu\'il faut retenir : les nombres et les calculs, en 4e et 3e',
    intro: 'En 4e et 3e, le calcul devient <strong>algébrique</strong> : on calcule avec des lettres, on résout des équations, on étudie des fonctions. Ces outils permettent de modéliser des situations réelles.',
    parties: [
      { titre: 'Relatifs, fractions et puissances', texte: 'On multiplie et on divise les nombres relatifs selon la règle des signes. Les <strong>puissances</strong> abrègent les produits répétés : dix puissance six, c\'est un million. La <strong>notation scientifique</strong> écrit les très grands et les très petits nombres, comme la distance de la Terre au Soleil ou la taille d\'un atome.' },
      { titre: 'Le calcul littéral', texte: '<strong>Développer</strong>, c\'est transformer un produit en somme ; <strong>factoriser</strong>, c\'est l\'inverse. Les identités remarquables, comme <em>(a + b)² = a² + 2ab + b²</em>, sont des raccourcis. Ces transformations servent à simplifier et à résoudre.' },
      { titre: 'Équations et inéquations', texte: 'Une <strong>équation</strong> est une égalité avec une inconnue : la résoudre, c\'est trouver la ou les valeurs qui la rendent vraie. Mettre un problème en équation, c\'est traduire une situation en langage mathématique. Une inéquation cherche toutes les valeurs qui vérifient une inégalité.' },
      { titre: 'Nombres premiers et fonctions', texte: 'Un <strong>nombre premier</strong> n\'a que deux diviseurs, un et lui-même ; tout nombre se décompose en produit de nombres premiers, et c\'est grâce à eux qu\'on protège les messages secrets sur Internet. Une <strong>fonction</strong> associe à chaque nombre un autre nombre ; les fonctions linéaires et affines se représentent par des droites et modélisent des tarifs ou des vitesses.' },
    ],
    questions: [
      { q: 'Comment est-ce que le calcul change en 4e et en 3e ?', r: 'il devient algébrique : on calcule avec des lettres, on résout des équations, on étudie des fonctions', f: ['il devient plus simple : on n\'utilise plus que les nombres entiers, sans fractions', 'il disparaît au profit de la géométrie et des théorèmes de Pythagore et de Thalès'], e: 'Le calcul <strong>algébrique</strong>.' },
      { q: 'À quoi sert la notation scientifique ?', r: 'à écrire les très grands et les très petits nombres', f: ['à écrire les nombres en chiffres romains', 'à remplacer les fractions par des lettres'], e: 'Distances des étoiles, taille des atomes.' },
      { q: 'Quelle est la différence entre développer et factoriser ?', r: 'développer transforme un produit en somme ; factoriser fait l\'inverse', f: ['développer multiplie par dix ; factoriser divise par dix', 'il n\'y en a aucune : ce sont deux mots pour la même chose'], e: 'Deux transformations <strong>inverses</strong>.' },
      { q: 'Qu\'est-ce que résoudre une équation ?', r: 'trouver la ou les valeurs de l\'inconnue qui rendent l\'égalité vraie', f: ['tracer une droite sur un graphique, à la règle', 'écrire un nombre décimal sous forme de fraction'], e: 'Trouver l\'<strong>inconnue</strong>.' },
      { q: 'À quoi servent les nombres premiers aujourd\'hui ?', r: 'à protéger les messages secrets sur Internet', f: ['à mesurer les angles d\'un triangle', 'à calculer l\'aire d\'un disque'], e: 'La <strong>cryptographie</strong> repose sur eux.' },
    ],
    culture: '',
  },
  '43-grandeurs': {
    titre: 'Ce qu\'il faut retenir : les grandeurs et les mesures, en 4e et 3e',
    intro: 'En 4e et 3e, tu as appris à manier des grandeurs plus riches : les <strong>grandeurs composées</strong>, les volumes de solides variés, les <strong>évolutions en pourcentage</strong>, et à résumer des données par des indicateurs statistiques.',
    parties: [
      { titre: 'Probabilités et statistiques', texte: 'Une probabilité se calcule en divisant le nombre de cas favorables par le nombre de cas possibles, quand ils sont tous également probables. Pour résumer une série de données, on utilise la <strong>moyenne</strong>, la <strong>médiane</strong>, qui partage la série en deux moitiés, et l\'<strong>étendue</strong>, qui mesure la dispersion. Une moyenne seule peut cacher de grandes inégalités.' },
      { titre: 'Les grandeurs composées', texte: 'Une <strong>grandeur composée</strong> combine deux grandeurs : la vitesse est une distance divisée par une durée, en kilomètres par heure ; le débit, un volume par unité de temps ; la masse volumique, une masse divisée par un volume.' },
      { titre: 'Les volumes', texte: 'Le volume d\'une pyramide ou d\'un cône vaut le tiers de l\'aire de la base fois la hauteur ; celui d\'une boule se calcule avec le rayon au cube et le nombre pi. Un agrandissement de rapport k multiplie les longueurs par k, les aires par k au carré, les volumes par k au cube.' },
      { titre: 'Les évolutions en pourcentage', texte: 'Augmenter de vingt pour cent, c\'est multiplier par 1,2 ; diminuer de vingt pour cent, multiplier par 0,8. Attention : une hausse de vingt pour cent suivie d\'une baisse de vingt pour cent ne ramène pas au prix de départ. Savoir calculer ces évolutions permet de ne pas se laisser tromper par les chiffres.' },
    ],
    questions: [
      { q: 'Pourquoi est-ce qu\'une moyenne seule peut tromper ?', r: 'parce qu\'elle peut cacher de grandes inégalités dans une série', f: ['parce qu\'elle est toujours plus grande que la médiane', 'parce qu\'on ne peut la calculer que pour des nombres entiers'], e: 'D\'où l\'intérêt de la <strong>médiane</strong> et de l\'<strong>étendue</strong>.' },
      { q: 'Qu\'est-ce qu\'une grandeur composée, comme la vitesse ?', r: 'une grandeur qui combine deux grandeurs, comme une distance divisée par une durée', f: ['une grandeur qu\'on mesure avec deux instruments à la fois', 'une grandeur qui n\'a pas d\'unité de mesure, comme un pourcentage'], e: 'km/h : une distance <strong>par</strong> une durée.' },
      { q: 'Que devient le volume d\'un solide agrandi deux fois ?', r: 'il est multiplié par huit', f: ['il est multiplié par deux', 'il est multiplié par quatre'], e: 'Les volumes sont multipliés par <strong>k au cube</strong>.' },
      { q: 'Est-ce qu\'une hausse de vingt pour cent suivie d\'une baisse de vingt pour cent ramène au prix de départ ?', r: 'non : on obtient un prix plus bas qu\'au départ', f: ['oui : les deux évolutions s\'annulent exactement', 'non : on obtient un prix plus élevé qu\'au départ'], e: '× 1,2 puis × 0,8 = × <strong>0,96</strong>.' },
      { q: 'À quoi sert de savoir calculer les évolutions en pourcentage ?', r: 'à ne pas se laisser tromper par les chiffres', f: ['à mesurer la longueur d\'un cercle', 'à résoudre des équations du second degré'], e: 'Une protection contre les <strong>chiffres trompeurs</strong>.' },
    ],
    culture: '',
  },
  '43-geometrie': {
    titre: 'Ce qu\'il faut retenir : l\'espace et la géométrie, en 4e et 3e',
    intro: 'En 4e et 3e, tu as appris les grands <strong>théorèmes</strong> de la géométrie, Pythagore et Thalès, la <strong>trigonométrie</strong>, et les <strong>transformations</strong> qui déplacent ou agrandissent les figures. Ce sont des outils pour calculer des longueurs qu\'on ne peut pas mesurer directement.',
    parties: [
      { titre: 'Le théorème de Pythagore', texte: 'Dans un triangle rectangle, le carré de l\'hypoténuse est égal à la somme des carrés des deux autres côtés. Le théorème permet de calculer une longueur ; sa <strong>réciproque</strong> permet de prouver qu\'un triangle est rectangle. Les maçons utilisent depuis l\'Antiquité la corde à treize nœuds, qui forme un triangle de côtés trois, quatre et cinq.' },
      { titre: 'Le théorème de Thalès', texte: 'Quand deux droites parallèles coupent deux droites sécantes, elles créent des triangles dont les longueurs sont <strong>proportionnelles</strong>. On s\'en sert pour calculer la hauteur d\'un arbre ou d\'une pyramide à partir de son ombre.' },
      { titre: 'La trigonométrie', texte: 'Dans un triangle rectangle, le <strong>cosinus</strong>, le <strong>sinus</strong> et la <strong>tangente</strong> d\'un angle relient cet angle aux longueurs des côtés. Ils permettent de calculer un angle ou une longueur, par exemple la pente d\'une route ou la hauteur d\'un bâtiment.' },
      { titre: 'Les transformations', texte: 'La <strong>translation</strong> fait glisser une figure, la <strong>rotation</strong> la fait tourner autour d\'un point, l\'<strong>homothétie</strong> l\'agrandit ou la réduit. Les deux premières conservent les longueurs ; l\'homothétie les multiplie par un même rapport. On les retrouve dans les frises, les pavages et les plans à l\'échelle.' },
    ],
    questions: [
      { q: 'À quoi servent les théorèmes de la géométrie, selon le bilan ?', r: 'à calculer des longueurs qu\'on ne peut pas mesurer directement', f: ['à dessiner des figures plus jolies et plus précises', 'à éviter d\'utiliser une règle et un compas'], e: 'Pythagore, Thalès : des outils de <strong>calcul</strong>.' },
      { q: 'Que permet la réciproque du théorème de Pythagore ?', r: 'de prouver qu\'un triangle est rectangle', f: ['de calculer l\'aire d\'un disque', 'de mesurer un angle au rapporteur'], e: 'La <strong>réciproque</strong> prouve l\'angle droit.' },
      { q: 'Dans quelle situation est-ce qu\'on utilise le théorème de Thalès ?', r: 'pour calculer la hauteur d\'un arbre à partir de son ombre', f: ['pour calculer la probabilité d\'un événement', 'pour résoudre une équation du premier degré'], e: 'Des longueurs <strong>proportionnelles</strong>.' },
      { q: 'Que relient le cosinus, le sinus et la tangente ?', r: 'un angle d\'un triangle rectangle et les longueurs de ses côtés', f: ['deux nombres premiers, entre eux', 'une vitesse, une distance et une durée'], e: 'La <strong>trigonométrie</strong>.' },
      { q: 'Quelle transformation agrandit ou réduit une figure ?', r: 'l\'homothétie', f: ['la translation', 'la rotation'], e: 'L\'<strong>homothétie</strong> multiplie les longueurs.' },
    ],
    culture: '',
  },
};

(function bilansOrtho() {
  PARTIES.forEach((partie) => {
    const L = PARCOURS[partie];
    CLASSES.forEach((C) => {
      const B = BILANS[`${C.id}-${partie}`]; if (!B) return;
      const cle = `bilan-${C.id}-${partie}`;
      QUIZ[cle] = B.questions; NOTION_QUIZ[cle] = 'Le sens global du bilan';
      const n = Math.min(12, B.questions.length);
      L.push({ jeu: `${C.id}-texte-${partie}`, bilanTexte: cle.replace('bilan-', ''), titre: 'Ce qu\'il faut retenir cette année', classes: [C.id] });
      L.push({ jeu: `${C.id}-bilanquiz-${partie}`, bilanQuiz: true, quiz: cle, n, titre: 'Le sens global : des questions sur le bilan', classes: [C.id],
        consigne: `<strong>Quiz 1, sur le bilan</strong> : ${n} questions sur le sens général de ce que tu viens de lire, pas sur les détails. Si tu hésites, relis le bilan. ${regle}` });
    });
    L.forEach((e) => {
      if (e.quizCours && !e.culture && e.consigne) e.consigne = e.consigne.replace('<strong>Quiz de cours</strong>', '<strong>Quiz 2, le cours</strong>');
      if (e.culture && e.consigne) e.consigne = e.consigne.replace('<strong>Quiz de culture</strong>', '<strong>Quiz 3, la culture</strong>');
    });
  });
})();

/* le portail : Exercices, Révisions, Bilan, Quiz 1, Quiz 2, Quiz 3 */
function dessinePortailBilan() {
  const C = CLASSES.find((c) => c.id === classeAccueil);
  $('home-classes').innerHTML = CLASSES.map((c) => `<button type="button" class="classe-onglet${c.id === classeAccueil ? ' on' : ''}" data-classe="${c.id}" role="tab" aria-selected="${c.id === classeAccueil}">${c.nom}</button>`).join('');
  $('home-classes-note').textContent = `Exercices pour le ${C.cycle}. Les autres onglets restent ouverts : tu peux aller voir plus facile ou plus difficile.`;
  PARTIES.forEach((partie) => {
    const L0 = PARCOURS[partie].map((e, k) => ({ e, k })).filter(({ e }) => e.classes.includes(classeAccueil));
    const ex = ({ e }) => !e.bilan && !e.avenir && !e.quizCours && !e.bilanTexte && !e.bilanQuiz;
    const estProl = (e) => !!e.prolongement;
    const L = [...L0.filter(ex), ...L0.filter(({ e }) => e.bilan), ...L0.filter(({ e }) => e.bilanTexte), ...L0.filter(({ e }) => e.bilanQuiz),
      ...L0.filter(({ e }) => e.quizCours && !e.culture), ...L0.filter(({ e }) => e.culture), ...L0.filter(({ e }) => e.avenir)];
    const nEx = L.filter((x) => ex(x) && !x.e.savant && !x.e.prolongement).length, nRev = L.filter(({ e }) => e.bilan).length, avecBilan = L.some(({ e }) => e.bilanTexte);
    const premierRev = L.findIndex(({ e }) => e.bilan), premierBilan = L.findIndex(({ e }) => e.bilanTexte), premierQuiz = avecBilan ? -1 : L.findIndex(({ e }) => e.quizCours), premierAvenir = L.findIndex(({ e }) => e.avenir);
    const avecTables = L.some(({ e }) => e.oral), avecCulture = L.some(({ e }) => e.culture);
    const titreEx = nEx ? `<p class="home-etape"><strong>Apprendre pas à pas</strong> : ${nEx} exercices, une notion à la fois, avec des questions de plus en plus difficiles. Les questions changent à chaque partie.</p>` : '';
    const titreRev = `<p class="home-etape"><strong>Réviser</strong> : toutes les notions de la partie, mélangées${avecTables ? ', et les tables à savoir par cœur' : ''}.</p>`;
    const titreBilan = `<p class="home-etape"><strong>Faire le bilan de l'année</strong> : un texte qui dit ce que tu as travaillé et les règles à retenir, puis ${avecCulture ? 'trois quiz : sur le bilan, sur le cours, sur la culture' : 'deux quiz : sur le bilan, puis sur le cours'}.</p>`;
    const titreQuiz = '<p class="home-etape"><strong>Retenir le cours</strong> : les questions de cours à savoir par cœur. Ce sont toujours les mêmes qui reviennent.</p>';
    const titreAvenir = '<p class="home-etape"><strong>Bientôt</strong> : les exercices prévus par le programme, qui arrivent.</p>';
    let n = 0, nr = 0;
    document.querySelector(`[data-liste="${partie}"]`).innerHTML = titreEx + L.map(({ e, k }, idx) => {
      const nom = e.bilan ? (nRev > 1 ? `Révision ${++nr}` : 'Révision') : e.bilanTexte ? 'Bilan' : e.bilanQuiz ? 'Quiz 1'
        : e.culture ? 'Quiz 3' : e.quizCours ? (avecBilan ? 'Quiz 2' : 'Quiz') : e.avenir || e.savant || e.prolongement ? '' : `Exercice ${++n}`;
      const avant = (idx === premierRev ? titreRev : '') + (idx === premierBilan ? titreBilan : '') + (idx === premierQuiz ? titreQuiz : '') + (idx === premierAvenir ? titreAvenir : '');
      if (e.savant) return avant + diapoCaseAccueil(e, partie, k);
      if (estProl(e) && typeof prolongCaseAccueil === 'function') return avant + prolongCaseAccueil(e, partie, k);
      if (e.avenir) return avant + `<button type="button" class="home-mode-button avenir" disabled><span class="label">${e.titre}</span><span class="desc">bientôt</span></button>`;
      const cl = e.bilanTexte ? ' bilan bilan-lire' : e.bilanQuiz || e.quizCours ? ' bilan quiz' : e.bilan ? ' bilan' : '';
      return avant + `<button type="button" class="home-mode-button${cl}" data-partie-ex="${partie}" data-k="${k}" data-nom="${nom}"><span class="label"><strong>${nom}</strong><br>${e.titre}</span></button>`;
    }).join('') || '<p class="sous">Pas encore d\'exercice à ce niveau.</p>';
  });
  document.querySelectorAll('[data-classe]').forEach((b) => b.addEventListener('click', () => {
    classeAccueil = b.dataset.classe;
    try { localStorage.setItem('mnemomaths-classe', classeAccueil); } catch (e) {}
    dessinePortail();
  }));
  document.querySelectorAll('[data-partie-ex]').forEach((b) => b.addEventListener('click', () => {
    const p = b.dataset.partieEx, e = PARCOURS[p][Number(b.dataset.k)], C = CLASSES.find((c) => c.id === classeAccueil);
    if (e.savant) { diapoOuvreQuestions(e, p); return; }
    if (e.bilanTexte) { ouvreBilanTexte(e, p); return; }
    if (e.oral && typeof ouvreTablesOrales === 'function') { ouvreTablesOrales(); return; }
    openGame({ ...e, partie: p, titreComplet: `${C.nom} · ${PARTIES_NOM[p]} · ${e.prolongement ? 'prolongement' : b.dataset.nom.toLowerCase()} : ${e.titre}` });
  }));
  document.querySelectorAll('[data-savant-voir]').forEach((b) => b.addEventListener('click', () => {
    const p = b.dataset.savantVoir, e = PARCOURS[p][Number(b.dataset.k)];
    diapoLance(diapoSavant(e.savant), { depuis: "parcours" });
  }));
}
/* on garde ce que les versions précédentes ajoutaient après le dessin du portail (les marques de score) */
dessinePortail = function () { dessinePortailBilan.apply(this, arguments); try { portailMarque(); } catch (e) {} };

function bilanTexteBrut(B) {
  return [B.titre, B.intro, ...B.parties.map((p) => `${p.titre}. ${p.texte}`), B.culture || ''].join(' ').replace(/<[^>]+>/g, '');
}
function ouvreBilanTexte(e, partie) {
  const B = BILANS[e.bilanTexte]; if (!B) return;
  let o = $('bilan-texte');
  if (!o) {
    document.body.insertAdjacentHTML('beforeend', '<div id="bilan-texte" class="bilan-texte hidden" role="dialog" aria-modal="true"><div class="bt-carte"><div class="bt-tete"><button type="button" class="bt-ecoute">🔊 Écouter</button><button type="button" class="bt-x" aria-label="Fermer">✕</button></div><div class="bt-corps"></div><div class="bt-pied"></div></div></div>');
    o = $('bilan-texte');
    o.querySelector('.bt-x').addEventListener('click', fermeBilanTexte);
    o.addEventListener('click', (ev) => { if (ev.target === o) fermeBilanTexte(); });
  }
  o.querySelector('.bt-corps').innerHTML = `<h2>${B.titre}</h2><p class="bt-intro">${B.intro}</p>`
    + B.parties.map((p, i) => `<h3>${i + 1}. ${p.titre}</h3><p>${p.texte}</p>`).join('')
    + (B.culture ? `<h3>Pour aller plus loin</h3><p>${B.culture}</p>` : '');
  const q1 = PARCOURS[partie].findIndex((x) => x.bilanQuiz && x.classes.some((c) => e.classes.includes(c)));
  o.querySelector('.bt-pied').innerHTML = q1 >= 0 ? '<button type="button" class="primary-button bt-quiz">Vérifie que tu as compris : Quiz 1 →</button>' : '';
  o.querySelector('.bt-quiz')?.addEventListener('click', () => {
    fermeBilanTexte();
    const b = document.querySelector(`[data-partie-ex="${partie}"][data-k="${q1}"]`);
    if (b) b.click();
  });
  const ecoute = o.querySelector('.bt-ecoute');
  ecoute.onclick = () => {
    if ('speechSynthesis' in window && speechSynthesis.speaking) { speechSynthesis.cancel(); ecoute.textContent = '🔊 Écouter'; return; }
    ecoute.textContent = '⏹ Arrêter';
    try { speak(bilanTexteBrut(B), 'femme', 'phrase'); } catch (x) {}
  };
  ecoute.textContent = '🔊 Écouter';
  o.classList.remove('hidden');
  o.querySelector('.bt-carte').scrollTop = 0;
}
function fermeBilanTexte() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  $('bilan-texte')?.classList.add('hidden');
}
(function styleBilanTexte() {
  const st = document.createElement('style');
  st.textContent = `.bilan-texte{position:fixed;inset:0;z-index:300;background:rgba(20,16,10,.55);display:flex;align-items:center;justify-content:center;padding:14px}
.bilan-texte.hidden{display:none}
.bt-carte{background:#fffdf9;max-width:760px;width:100%;max-height:92vh;overflow:auto;border-radius:10px;box-shadow:0 18px 40px rgba(0,0,0,.35);padding:18px 26px 22px;font-family:Georgia,'Times New Roman',serif;color:#24313f}
.bt-tete{display:flex;justify-content:space-between;align-items:center;position:sticky;top:-18px;background:#fffdf9;padding:6px 0}
.bt-ecoute,.bt-x{border:1px solid #ded8cc;background:#fff;border-radius:18px;padding:6px 12px;cursor:pointer;font:600 .9rem Arial,sans-serif}
.bt-corps h2{font-weight:400;color:#7a5c35;margin:6px 0 10px;font-size:1.45rem}
.bt-corps h3{font:700 1rem Arial,sans-serif;color:#7a5c35;margin:16px 0 4px;letter-spacing:.02em}
.bt-corps p{line-height:1.6;margin:4px 0;text-align:justify}
.bt-intro{font-style:italic}
.bt-pied{text-align:center;margin-top:18px}
.home-mode-button.bilan.bilan-lire,.home-mode-button.bilan.bilan-lire *{background:#f3e6c9 !important;color:#5a3b1e !important}.home-mode-button.bilan.bilan-lire{border:3px solid #7a5c35 !important}.home-mode-button.bilan.bilan-lire strong{color:#7a5c35 !important}`;
  document.head.appendChild(st);
})();
/* l'étiquette au-dessus de la question : « Question sur le bilan » plutôt que « Question de cours » */
const bilanQuestionsQuiz0 = questionsQuiz;
questionsQuiz = function (cle, n) {
  const L = bilanQuestionsQuiz0(cle, n);
  if (String(cle).startsWith('bilan-')) L.forEach((q) => { q.enonce = q.enonce.replace('>Question de cours<', '>Question sur le bilan<'); });
  return L;
};
try { dessinePortail(); } catch (e) {}


/* ============================================================
   LA BATTERIE DE CULTURE DU SUPER QUIZ (29 déc. 2026, Stéphane : « équilibrer les différentes parties… au moins 3
   prolongations culturelles par partie »). Pour chaque partie, des questions de culture rangées par sorte (personnage,
   oeuvre, metier, technologie, loisir, lecture), là où les diaporamas n'en donnaient pas trois. Le super quiz
   ne prend que les sortes cochées dans « Ton parcours ». Elles se corrigent dans l'atelier des questions, comme les autres.
   ============================================================ */
const CULTURE_SUPER = {
  "ce-nombres": {
    "oeuvre": [
      {"q": "Dans quel pays se trouvent les grandes pyramides de Gizeh, construites par des bâtisseurs qui savaient très bien compter et mesurer ?", "r": "En Égypte", "f": ["En Italie", "Au Mexique"], "e": "Elles se trouvent <strong>en Égypte</strong>. La plus grande, celle de Khéops, a été la plus haute construction du monde pendant près de quatre mille ans."},
      {"q": "Quel peintre a rempli ses tableaux de lignes noires et de carrés rouges, jaunes et bleus ?", "r": "Piet Mondrian", "f": ["Claude Monet", "Vincent van Gogh"], "e": "C'est <strong>Piet Mondrian</strong>. Ses tableaux ressemblent à des grilles de couleurs."},
      {"q": "Quel peintre a fait de nombreux tableaux remplis de points de couleur ?", "r": "Georges Seurat", "f": ["Pablo Picasso", "Henri Matisse"], "e": "C'est <strong>Georges Seurat</strong>. De près, on voit des milliers de petits points ; de loin, ils forment une image."},
    ],
    "technologie": [
      {"q": "Quel objet très ancien permet de compter en faisant glisser des boules sur des tiges ?", "r": "Le boulier", "f": ["La balance", "Le sablier"], "e": "C'est <strong>le boulier</strong>. On l'utilise encore pour apprendre à calculer, en Chine et au Japon."},
      {"q": "Quelle petite machine électronique fait les additions et les multiplications à notre place ?", "r": "La calculatrice", "f": ["Le téléphone fixe", "Le réveil"], "e": "C'est <strong>la calculatrice</strong>. Il faut quand même savoir calculer pour vérifier son résultat."},
      {"q": "À la caisse du magasin, que lit le lecteur laser sur chaque produit ?", "r": "Le code-barres", "f": ["Le poids", "La couleur"], "e": "Il lit <strong>le code-barres</strong>. Ses barres noires et blanches cachent un nombre qui donne le prix."},
    ],
    "loisir": [
      {"q": "Dans quel jeu lance-t-on deux dés et avance-t-on son pion autour du plateau pour acheter des rues ?", "r": "Le Monopoly", "f": ["Les échecs", "Le Scrabble"], "e": "C'est <strong>le Monopoly</strong>. On y compte beaucoup : les cases, les loyers et l'argent."},
      {"q": "Combien de points y a-t-il en tout sur un dé à six faces ?", "r": "Vingt et un", "f": ["Six", "Trente-six"], "e": "Il y en a <strong>vingt et un</strong> : 1 + 2 + 3 + 4 + 5 + 6. Les faces opposées font toujours sept."},
      {"q": "Quel jeu de cartes consiste à poser une carte de même couleur ou de même nombre, et à crier un mot quand il n'en reste qu'une ?", "r": "Le Uno", "f": ["La bataille", "Le Mistigri"], "e": "C'est <strong>le Uno</strong>. Quand il ne te reste qu'une carte, il faut crier « Uno ! »."},
    ],
    "lecture": [
      {"q": "Dans le conte, combien de nains vivent avec Blanche-Neige ?", "r": "Sept", "f": ["Trois", "Douze"], "e": "Ils sont <strong>sept</strong>. Ils travaillent à la mine et rentrent le soir dans leur petite maison."},
      {"q": "Dans le conte des <em>Mille et Une Nuits</em>, combien de voleurs Ali Baba découvre-t-il dans la caverne ?", "r": "Quarante", "f": ["Dix", "Cent"], "e": "Ce sont <strong>quarante</strong> voleurs. Pour ouvrir la caverne, il faut dire « Sésame, ouvre-toi ! »."},
      {"q": "Dans le film de Disney, combien de chiots dalmatiens Cruella veut-elle voler pour s'en faire un manteau ?", "r": "Quatre-vingt-dix-neuf", "f": ["Dix", "Mille"], "e": "Elle veut en voler <strong>quatre-vingt-dix-neuf</strong>. Avec Pongo et Perdita, cela fait les <em>101 Dalmatiens</em>."},
    ],
  },
  "ce-grandeurs": {
    "technologie": [
      {"q": "Quel objet mesure le temps avec du sable qui coule d'une ampoule de verre dans une autre ?", "r": "Le sablier", "f": ["Le thermomètre", "La boussole"], "e": "C'est <strong>le sablier</strong>. Quand tout le sable est passé en bas, le temps choisi est écoulé."},
      {"q": "Quel appareil indique la température ?", "r": "Le thermomètre", "f": ["La balance", "Le mètre"], "e": "C'est <strong>le thermomètre</strong>. On mesure la température en degrés."},
      {"q": "Quel objet très ancien donne l'heure grâce à l'ombre d'un bâton au soleil ?", "r": "Le cadran solaire", "f": ["Le réveil", "Le baromètre"], "e": "C'est <strong>le cadran solaire</strong>. L'ombre tourne avec le soleil, comme une aiguille."},
    ],
    "loisir": [
      {"q": "Dans quel sport mesure-t-on avec un mètre à quelle distance la boule s'est arrêtée du cochonnet ?", "r": "La pétanque", "f": ["Le football", "Le judo"], "e": "C'est <strong>la pétanque</strong>. Quand deux boules sont très proches, on sort le mètre pour savoir laquelle gagne."},
      {"q": "En cuisine, quel instrument sert à peser la farine et le sucre d'une recette de gâteau ?", "r": "La balance", "f": ["Le fouet", "Le rouleau à pâtisserie"], "e": "C'est <strong>la balance</strong>. Une recette donne les masses en grammes."},
      {"q": "Combien de temps dure une mi-temps d'un match de football ?", "r": "Quarante-cinq minutes", "f": ["Dix minutes", "Deux heures"], "e": "Elle dure <strong>quarante-cinq minutes</strong>. Un match entier dure donc quatre-vingt-dix minutes, sans les arrêts de jeu."},
    ],
  },
  "ce-geometrie": {
    "technologie": [
      {"q": "Quel instrument sert à tracer des cercles ?", "r": "Le compas", "f": ["L'équerre", "La gomme"], "e": "C'est <strong>le compas</strong>. Sa pointe reste au centre, et la mine tourne autour."},
      {"q": "Quel instrument sert à vérifier qu'un angle est droit ?", "r": "L'équerre", "f": ["Le compas", "Le rapporteur"], "e": "C'est <strong>l'équerre</strong>. Les maçons et les menuisiers en utilisent de très grandes."},
      {"q": "Quelle machine fabrique des objets en déposant de fines couches de plastique les unes sur les autres ?", "r": "L'imprimante 3D", "f": ["Le lave-vaisselle", "Le photocopieur"], "e": "C'est <strong>l'imprimante 3D</strong>. Elle suit un modèle dessiné sur l'ordinateur, couche par couche."},
    ],
  },
  "cm-nombres": {
    "oeuvre": [
      {"q": "Quel grand peintre allemand a placé un carré magique dans sa gravure <em>Melencolia I</em>, en 1514 ?", "r": "Albrecht Dürer", "f": ["Léonard de Vinci", "Rembrandt"], "e": "C'est <strong>Albrecht Dürer</strong>. Dans son carré, chaque ligne, chaque colonne et chaque diagonale font trente-quatre."},
      {"q": "Quel monument de Paris a été construit avec environ dix-huit mille pièces de fer, pour l'Exposition universelle de 1889 ?", "r": "La tour Eiffel", "f": ["L'Arc de triomphe", "Le Panthéon"], "e": "C'est <strong>la tour Eiffel</strong>. Tous ses calculs ont été faits à la main par les ingénieurs de Gustave Eiffel."},
      {"q": "Quel artiste américain a peint de grands tableaux de chiffres, comme <em>0 à 9</em> ?", "r": "Jasper Johns", "f": ["Andy Warhol", "Claude Monet"], "e": "C'est <strong>Jasper Johns</strong>. Il aimait peindre des choses que tout le monde connaît : des chiffres, des drapeaux, des cibles."},
    ],
    "technologie": [
      {"q": "Quelle machine à calculer, inventée par Blaise Pascal en 1642, faisait des additions avec des roues dentées ?", "r": "La pascaline", "f": ["La calculatrice de poche", "Le boulier"], "e": "C'est <strong>la pascaline</strong>. Pascal l'a inventée à dix-neuf ans, pour aider son père, qui collectait les impôts."},
      {"q": "Avec seulement deux chiffres, lesquels, les ordinateurs écrivent-ils tous les nombres ?", "r": "0 et 1", "f": ["1 et 2", "5 et 10"], "e": "Ils n'utilisent que <strong>0 et 1</strong> : c'est le système binaire. Le courant passe, ou ne passe pas."},
      {"q": "Quel petit carré de points noirs et blancs, lu par un téléphone, ouvre une page sur internet ?", "r": "Le QR code", "f": ["Le code-barres", "Le code postal"], "e": "C'est <strong>le QR code</strong>. Il contient bien plus d'informations qu'un code-barres."},
    ],
    "lecture": [
      {"q": "Dans <em>Le Petit Prince</em>, que les grandes personnes aiment-elles, selon le narrateur ?", "r": "Les chiffres", "f": ["Les fleurs", "Les dessins"], "e": "Elles aiment <strong>les chiffres</strong> : pour connaître une maison, elles veulent savoir combien elle coûte."},
      {"q": "Dans <em>Le Tour du monde en quatre-vingts jours</em>, pourquoi Phileas Fogg gagne-t-il son pari alors qu'il croit avoir un jour de retard ?", "r": "Il a gagné un jour en voyageant vers l'est", "f": ["Il a pris un raccourci", "Il a triché avec sa montre"], "e": "<strong>Il a gagné un jour en voyageant vers l'est</strong>. À chaque fuseau horaire franchi, sa journée était un peu plus courte."},
      {"q": "Dans quel dessin animé de Disney Donald découvre-t-il les mathématiques au pays des mathémagiques ?", "r": "<em>Donald au pays des mathémagiques</em>", "f": ["<em>Fantasia</em>", "<em>Pinocchio</em>"], "e": "C'est <strong><em>Donald au pays des mathémagiques</em></strong>, de 1959. Donald y découvre les nombres dans la musique, les jeux et la nature."},
    ],
  },
  "cm-grandeurs": {
    "technologie": [
      {"q": "Pendant quelle période de l'histoire de France a-t-on inventé le mètre, pour remplacer les anciennes mesures ?", "r": "La Révolution française", "f": ["Le Moyen Âge", "L'Antiquité"], "e": "Elle a été définie pendant <strong>la Révolution française</strong>. Avant, chaque région avait ses propres mesures."},
      {"q": "Quel appareil, dans une voiture, indique la vitesse ?", "r": "Le compteur de vitesse", "f": ["Le rétroviseur", "Le klaxon"], "e": "C'est <strong>le compteur de vitesse</strong>. Il indique la vitesse en kilomètres par heure."},
      {"q": "Grâce à quoi le GPS d'un téléphone sait-il où l'on se trouve ?", "r": "Grâce à des satellites", "f": ["Grâce à la boussole", "Grâce aux étoiles"], "e": "Il le sait <strong>grâce à des satellites</strong>. Il mesure la distance qui le sépare de plusieurs d'entre eux."},
    ],
    "loisir": [
      {"q": "Quelle est la longueur d'une course de marathon ?", "r": "Environ quarante-deux kilomètres", "f": ["Cent mètres", "Mille kilomètres"], "e": "C'est <strong>environ quarante-deux kilomètres</strong>, exactement 42,195 kilomètres."},
      {"q": "Dans quel jeu fait-on tomber des quilles avec une grosse boule ?", "r": "Le bowling", "f": ["Le billard", "Le golf"], "e": "C'est <strong>le bowling</strong>. Il y a dix quilles, placées en triangle."},
      {"q": "Quel jeu de construction danois, avec des briques qui s'emboîtent, permet de bâtir à toutes les tailles ?", "r": "Les Lego", "f": ["Les Kapla", "Le Meccano"], "e": "Ce sont <strong>les Lego</strong>. Toutes les briques respectent des mesures précises, pour s'emboîter parfaitement."},
    ],
    "lecture": [
      {"q": "Dans le roman de Jonathan Swift, comment s'appelle le pays des tout petits hommes, où arrive Gulliver ?", "r": "Lilliput", "f": ["Narnia", "Utopia"], "e": "C'est <strong>Lilliput</strong>. Gulliver y paraît douze fois plus grand que les habitants."},
      {"q": "Dans <em>Alice au pays des merveilles</em>, que se passe-t-il quand Alice boit le contenu de la petite bouteille ?", "r": "Elle rapetisse", "f": ["Elle s'envole", "Elle devient invisible"], "e": "<strong>Elle rapetisse</strong>, puis elle grandit en mangeant un gâteau. Lewis Carroll était professeur de mathématiques."},
      {"q": "Dans le conte de Perrault, quelles bottes le Petit Poucet prend-il à l'ogre pour faire de très grands pas ?", "r": "Les bottes de sept lieues", "f": ["Les bottes de cuir", "Les bottes de pluie"], "e": "Ce sont <strong>les bottes de sept lieues</strong>. Une lieue mesurait environ quatre kilomètres."},
    ],
  },
  "cm-geometrie": {
    "oeuvre": [
      {"q": "Quel artiste néerlandais a dessiné des escaliers impossibles et des oiseaux qui se transforment en poissons ?", "r": "M. C. Escher", "f": ["Rembrandt", "Vermeer"], "e": "C'est <strong>Maurits Cornelis Escher</strong>. Ses dessins jouent avec la géométrie et trompent l'œil."},
      {"q": "Quel dessin de Léonard de Vinci montre un homme inscrit dans un cercle et dans un carré ?", "r": "L'<em>Homme de Vitruve</em>", "f": ["La <em>Joconde</em>", "La <em>Cène</em>"], "e": "C'est <strong>l'<em>Homme de Vitruve</em></strong>. Léonard y étudie les proportions du corps humain."},
      {"q": "Quelle pyramide de verre, construite en 1989, sert d'entrée au musée du Louvre ?", "r": "La pyramide du Louvre", "f": ["La pyramide de Khéops", "La Géode"], "e": "C'est <strong>la pyramide du Louvre</strong>, de l'architecte Ieoh Ming Pei. Elle est faite de losanges et de triangles de verre."},
    ],
    "technologie": [
      {"q": "Quel instrument sert à mesurer les angles ?", "r": "Le rapporteur", "f": ["Le compas", "La règle"], "e": "C'est <strong>le rapporteur</strong>. Les angles se mesurent en degrés."},
      {"q": "Pourquoi les alvéoles des ruches des abeilles sont-elles des hexagones ?", "r": "Pour ranger le plus de miel avec le moins de cire", "f": ["Pour être plus jolies", "Parce que les abeilles ont six pattes"], "e": "C'est <strong>pour ranger le plus de miel avec le moins de cire</strong>. Les hexagones s'emboîtent sans laisser de trou."},
      {"q": "Sur l'ordinateur, quel logiciel permet de construire des figures géométriques avec la souris ?", "r": "GeoGebra", "f": ["Word", "Paint"], "e": "C'est <strong>GeoGebra</strong>. On peut y déplacer un point et voir la figure changer."},
    ],
    "loisir": [
      {"q": "Quel casse-tête chinois de sept pièces permet de former des animaux et des personnages ?", "r": "Le tangram", "f": ["Le sudoku", "Le Rubik's Cube"], "e": "C'est <strong>le tangram</strong> : cinq triangles, un carré et un parallélogramme."},
      {"q": "Comment s'appelle l'art japonais de plier une feuille de papier pour en faire une figure ?", "r": "L'origami", "f": ["Le manga", "Le judo"], "e": "C'est <strong>l'origami</strong>. On ne coupe pas et on ne colle pas : on plie seulement."},
      {"q": "Quel cube coloré, inventé en 1974 par un Hongrois, faut-il tourner pour que chaque face soit d'une seule couleur ?", "r": "Le Rubik's Cube", "f": ["Le Lego", "Le dé"], "e": "C'est <strong>le Rubik's Cube</strong>, d'Ernő Rubik. Il a plus de quarante milliards de milliards de positions."},
    ],
    "lecture": [
      {"q": "Dans <em>Le Petit Prince</em>, que le petit garçon demande-t-il au pilote de lui dessiner ?", "r": "Un mouton", "f": ["Une maison", "Un avion"], "e": "Il demande <strong>un mouton</strong>. Le pilote finit par dessiner une caisse : le mouton est dedans."},
      {"q": "Quel roman d'Edwin Abbott raconte la vie d'un carré dans un monde tout plat, à deux dimensions ?", "r": "<em>Flatland</em>", "f": ["<em>Utopia</em>", "<em>Gulliver</em>"], "e": "C'est <strong><em>Flatland</em></strong>, publié en 1884. Un carré y découvre qu'il existe une troisième dimension."},
      {"q": "Dans le roman de Jules Verne, quel sous-marin pilote le capitaine Nemo ?", "r": "Le <em>Nautilus</em>", "f": ["Le <em>Titanic</em>", "Le <em>Pourquoi-Pas ?</em>"], "e": "C'est <strong>le <em>Nautilus</em></strong>, dans <em>Vingt mille lieues sous les mers</em>. Sa forme est celle d'un long fuseau."},
    ],
  },
  "65-nombres": {
    "oeuvre": [
      {"q": "Quel nombre, environ 1,618, a-t-on cherché dans les proportions du Parthénon et de nombreux tableaux ?", "r": "Le nombre d'or", "f": ["Le nombre pi", "Le zéro"], "e": "C'est <strong>le nombre d'or</strong>. Beaucoup d'artistes de la Renaissance l'ont utilisé pour leurs compositions."},
      {"q": "Quelle œuvre d'Albrecht Dürer contient un carré magique dont toutes les lignes font trente-quatre ?", "r": "<em>Melencolia I</em>", "f": ["<em>Le Lièvre</em>", "<em>Les Mains en prière</em>"], "e": "C'est <strong><em>Melencolia I</em></strong>, de 1514. La date 1514 est même cachée dans la dernière ligne du carré."},
      {"q": "Quel artiste a peint <em>Carré noir sur fond blanc</em>, en 1915 ?", "r": "Kasimir Malevitch", "f": ["Piet Mondrian", "Wassily Kandinsky"], "e": "C'est <strong>Kasimir Malevitch</strong>. Avec une seule forme géométrique, il voulait aller à l'essentiel de la peinture."},
    ],
    "metier": [
      {"q": "Quel métier consiste à tenir les comptes d'une entreprise ?", "r": "Comptable", "f": ["Architecte", "Géomètre"], "e": "C'est le métier de <strong>comptable</strong>. Il enregistre toutes les dépenses et toutes les recettes."},
      {"q": "Quel métier consiste à étudier des nombres en grande quantité, pour faire des sondages ou des prévisions ?", "r": "Statisticien", "f": ["Pharmacien", "Bibliothécaire"], "e": "C'est le métier de <strong>statisticien</strong>. Il calcule des moyennes et des pourcentages."},
      {"q": "Quel métier consiste à écrire les programmes qui font fonctionner les ordinateurs et les applications ?", "r": "Développeur informatique", "f": ["Électricien", "Imprimeur"], "e": "C'est le métier de <strong>développeur informatique</strong>. Ses programmes sont faits de calculs et de conditions."},
    ],
    "technologie": [
      {"q": "Quel fut l'un des premiers ordinateurs électroniques, construit aux États-Unis en 1945, qui pesait trente tonnes ?", "r": "L'ENIAC", "f": ["Le Minitel", "Le Macintosh"], "e": "C'est <strong>l'ENIAC</strong>. Il occupait une grande salle et faisait des milliers d'additions par seconde."},
      {"q": "Dans quel logiciel range-t-on des nombres dans des cases, pour faire calculer des sommes et des moyennes ?", "r": "Un tableur", "f": ["Un traitement de texte", "Un navigateur"], "e": "C'est <strong>un tableur</strong>. Une formule recalcule tout dès qu'un nombre change."},
      {"q": "Comment s'appelle une suite d'instructions précises pour résoudre un problème, comme une recette ?", "r": "Un algorithme", "f": ["Un théorème", "Un logarithme"], "e": "C'est <strong>un algorithme</strong>. Le mot vient du nom du savant persan al-Khwarizmi."},
    ],
    "loisir": [
      {"q": "Quelle grille de neuf cases sur neuf faut-il remplir avec les chiffres de 1 à 9, sans répétition ?", "r": "Le sudoku", "f": ["Les mots croisés", "Le morpion"], "e": "C'est <strong>le sudoku</strong>. Chaque ligne, chaque colonne et chaque carré contient une seule fois chaque chiffre."},
      {"q": "Selon la légende des échecs, que demande l'inventeur du jeu : un grain de blé sur la première case, puis…", "r": "Le double sur chaque case suivante", "f": ["Un grain de plus sur chaque case", "Dix grains sur chaque case"], "e": "Il demande <strong>le double sur chaque case suivante</strong>. Sur la soixante-quatrième case, il faudrait plus de blé que le monde n'en produit."},
      {"q": "Dans quel jeu de société faut-il deviner une combinaison secrète de couleurs grâce à des indices ?", "r": "Le Mastermind", "f": ["Le Monopoly", "Le Cluedo"], "e": "C'est <strong>le Mastermind</strong>. Il faut raisonner logiquement pour trouver la solution en peu d'essais."},
    ],
    "lecture": [
      {"q": "Dans <em>Le Démon des maths</em>, de Hans Magnus Enzensberger, qui vient rendre visite au jeune Robert dans ses rêves ?", "r": "Un démon des nombres", "f": ["Un dragon", "Un fantôme"], "e": "C'est <strong>un démon des nombres</strong>. Pendant douze nuits, il lui fait découvrir les nombres en s'amusant."},
      {"q": "Quel film raconte l'histoire de trois mathématiciennes afro-américaines qui ont aidé la NASA à envoyer des astronautes dans l'espace ?", "r": "<em>Les Figures de l'ombre</em>", "f": ["<em>Apollo 13</em>", "<em>Gravity</em>"], "e": "C'est <strong><em>Les Figures de l'ombre</em></strong>. Katherine Johnson y vérifie à la main les calculs des trajectoires."},
      {"q": "Dans le roman de Denis Guedj, <em>Le Théorème du perroquet</em>, qui aide la famille à découvrir l'histoire des mathématiques ?", "r": "Un perroquet", "f": ["Un chat", "Un robot"], "e": "C'est <strong>un perroquet</strong>, qui parle et qui sait beaucoup de choses. Le roman raconte l'histoire des grands mathématiciens."},
    ],
  },
  "65-grandeurs": {
    "oeuvre": [
      {"q": "Quel architecte a imaginé le Modulor, une échelle de mesures fondée sur la taille d'un homme ?", "r": "Le Corbusier", "f": ["Gustave Eiffel", "Jean Nouvel"], "e": "C'est <strong>Le Corbusier</strong>. Il s'en servait pour donner aux maisons des dimensions faites pour l'homme."},
      {"q": "Quel tableau de Salvador Dalí montre des montres molles qui coulent ?", "r": "<em>La Persistance de la mémoire</em>", "f": ["<em>La Joconde</em>", "<em>Guernica</em>"], "e": "C'est <strong><em>La Persistance de la mémoire</em></strong>, de 1931. Le temps semble y fondre comme du fromage au soleil."},
      {"q": "Quelle grande sphère, au parc de la Villette à Paris, abrite un cinéma au plafond en forme de coupole ?", "r": "La Géode", "f": ["L'Atomium", "Le Panthéon"], "e": "C'est <strong>la Géode</strong>, couverte de plus de six mille triangles d'acier."},
    ],
    "technologie": [
      {"q": "Quel appareil mesure la pression de l'air, pour prévoir le temps qu'il va faire ?", "r": "Le baromètre", "f": ["Le thermomètre", "Le chronomètre"], "e": "C'est <strong>le baromètre</strong>. Quand la pression baisse, la pluie arrive souvent."},
      {"q": "Quel appareil mesure le temps au centième de seconde, dans les courses ?", "r": "Le chronomètre", "f": ["Le baromètre", "Le sablier"], "e": "C'est <strong>le chronomètre</strong>. Aux Jeux olympiques, le temps est mesuré au millième de seconde."},
      {"q": "Quel radar, au bord des routes, mesure la vitesse des voitures ?", "r": "Le radar de vitesse", "f": ["Le radar météo", "Le sonar"], "e": "C'est <strong>le radar de vitesse</strong>. Il envoie une onde qui rebondit sur la voiture."},
    ],
    "lecture": [
      {"q": "Dans quel film des parents rétrécissent-ils par erreur leurs enfants à la taille d'une fourmi ?", "r": "<em>Chérie, j'ai rétréci les gosses</em>", "f": ["<em>Maman, j'ai raté l'avion</em>", "<em>Jumanji</em>"], "e": "C'est <strong><em>Chérie, j'ai rétréci les gosses</em></strong>. Dans le jardin, un brin d'herbe devient un arbre."},
      {"q": "Dans <em>Les Voyages de Gulliver</em>, comment s'appelle le pays des géants ?", "r": "Brobdingnag", "f": ["Lilliput", "Laputa"], "e": "C'est <strong>Brobdingnag</strong>. Gulliver y est aussi petit qu'un Lilliputien l'était pour lui."},
      {"q": "Dans le roman de Jules Verne, quelle distance le <em>Nautilus</em> parcourt-il sous les mers, selon le titre ?", "r": "Vingt mille lieues", "f": ["Mille kilomètres", "Cent milles"], "e": "Il parcourt <strong>vingt mille lieues</strong>, soit environ quatre-vingt mille kilomètres : deux fois le tour de la Terre."},
    ],
  },
  "65-geometrie": {
    "metier": [
      {"q": "Quel métier consiste à dessiner les plans des maisons et des bâtiments ?", "r": "Architecte", "f": ["Comptable", "Boulanger"], "e": "C'est le métier d'<strong>architecte</strong>. Ses plans sont tracés à l'échelle."},
      {"q": "Quel métier consiste à mesurer les terrains et à tracer leurs limites ?", "r": "Géomètre", "f": ["Géologue", "Géographe"], "e": "C'est le métier de <strong>géomètre</strong>. Le mot veut dire, en grec, « celui qui mesure la terre »."},
      {"q": "Quel métier consiste à dessiner les cartes de géographie ?", "r": "Cartographe", "f": ["Photographe", "Calligraphe"], "e": "C'est le métier de <strong>cartographe</strong>. Une carte est une figure à l'échelle du territoire."},
    ],
    "technologie": [
      {"q": "Quel appareil de géomètre, posé sur un trépied, mesure les angles avec précision ?", "r": "Le théodolite", "f": ["Le télescope", "Le microscope"], "e": "C'est <strong>le théodolite</strong>. Il permet de mesurer des terrains et de tracer des routes."},
      {"q": "Quelle forme ont la plupart des antennes paraboliques, qui renvoient les ondes vers un seul point ?", "r": "Une forme de parabole", "f": ["Une forme de cube", "Une forme de pyramide"], "e": "Elles ont <strong>une forme de parabole</strong>. Toutes les ondes reçues se concentrent au même point."},
      {"q": "Quel logiciel permet aux architectes et aux ingénieurs de dessiner des objets en trois dimensions ?", "r": "Un logiciel de CAO", "f": ["Un tableur", "Un traitement de texte"], "e": "C'est <strong>un logiciel de CAO</strong>, de conception assistée par ordinateur."},
    ],
    "loisir": [
      {"q": "Quel jeu vidéo consiste à emboîter des pièces de quatre carrés qui tombent, pour compléter des lignes ?", "r": "Tetris", "f": ["Mario", "Pac-Man"], "e": "C'est <strong>Tetris</strong>, inventé en 1984 par le Russe Alexeï Pajitnov."},
      {"q": "Sur un ballon de football classique, quelles formes sont cousues ensemble ?", "r": "Des hexagones et des pentagones", "f": ["Des carrés et des triangles", "Des cercles"], "e": "Ce sont <strong>des hexagones et des pentagones</strong> : vingt hexagones blancs et douze pentagones noirs."},
      {"q": "Dans quel jeu de plateau chinois pose-t-on des pierres noires et blanches pour encercler des territoires ?", "r": "Le jeu de go", "f": ["Les échecs", "Les dames"], "e": "C'est <strong>le jeu de go</strong>. Son plateau a dix-neuf lignes sur dix-neuf."},
    ],
    "lecture": [
      {"q": "Dans le roman de Jules Verne, quelle machine en forme de grand obus envoie trois hommes autour de la Lune ?", "r": "Un obus tiré par un canon géant", "f": ["Une fusée à étages", "Une montgolfière"], "e": "C'est <strong>un obus tiré par un canon géant</strong>, dans <em>De la Terre à la Lune</em>. Jules Verne a fait de vrais calculs de trajectoire."},
      {"q": "Quel film d'animation de Pixar se passe en grande partie à l'intérieur de la tête d'une petite fille, Riley ?", "r": "<em>Vice-Versa</em>", "f": ["<em>Toy Story</em>", "<em>Cars</em>"], "e": "C'est <strong><em>Vice-Versa</em></strong>. Le film a été dessiné en trois dimensions, avec des milliers de calculs géométriques."},
      {"q": "Dans le conte de Perrault <em>Peau d'Âne</em>, quelle robe la princesse demande-t-elle en premier ?", "r": "Une robe couleur du temps", "f": ["Une robe couleur de la nuit", "Une robe en papier"], "e": "Elle demande <strong>une robe couleur du temps</strong>, puis couleur de la lune, puis couleur du soleil."},
    ],
  },
  "43-nombres": {
    "oeuvre": [
      {"q": "Quel artiste hongrois-français a créé des tableaux d'illusion d'optique faits de carrés et de cercles, dans l'art optique ?", "r": "Victor Vasarely", "f": ["Pierre Soulages", "Yves Klein"], "e": "C'est <strong>Victor Vasarely</strong>. Ses grilles semblent se gonfler ou se creuser."},
      {"q": "Quel artiste, Roman Opałka, a peint toute sa vie la suite des nombres, de 1 jusqu'à plus de cinq millions ?", "r": "Roman Opałka", "f": ["Jasper Johns", "Andy Warhol"], "e": "C'est <strong>Roman Opałka</strong>. À partir de 1965, il a peint les nombres un à un, en blanc sur des fonds de plus en plus clairs."},
      {"q": "Quel monument de Bruxelles représente un cristal de fer agrandi cent soixante-cinq milliards de fois ?", "r": "L'Atomium", "f": ["La Géode", "Le Manneken-Pis"], "e": "C'est <strong>l'Atomium</strong>, construit pour l'Exposition universelle de 1958. Ses neuf sphères représentent des atomes."},
    ],
    "technologie": [
      {"q": "Quel mathématicien britannique a contribué à casser le code de la machine Enigma, pendant la Seconde Guerre mondiale ?", "r": "Alan Turing", "f": ["Isaac Newton", "Albert Einstein"], "e": "C'est <strong>Alan Turing</strong>, considéré comme l'un des pères de l'informatique."},
      {"q": "Sur quoi repose la sécurité des paiements par carte bancaire sur internet ?", "r": "Sur le chiffrement des données", "f": ["Sur la couleur de la carte", "Sur la vitesse de la connexion"], "e": "Elle repose <strong>sur le chiffrement des données</strong>, grâce à des calculs sur de très grands nombres premiers."},
      {"q": "Quelle intelligence artificielle de Google a battu en 2016 le champion du monde de go ?", "r": "AlphaGo", "f": ["Siri", "Deep Blue"], "e": "C'est <strong>AlphaGo</strong>. Deep Blue, d'IBM, avait battu le champion du monde d'échecs en 1997."},
    ],
    "loisir": [
      {"q": "Au loto, pourquoi est-il très difficile de gagner le gros lot ?", "r": "Parce qu'il y a des millions de combinaisons possibles", "f": ["Parce que les boules sont truquées", "Parce qu'il n'y a que dix numéros"], "e": "C'est <strong>parce qu'il y a des millions de combinaisons possibles</strong>. Les probabilités l'expliquent très bien."},
      {"q": "Dans quel jeu de cartes faut-il approcher le total de vingt et un sans le dépasser ?", "r": "Le blackjack", "f": ["Le tarot", "La belote"], "e": "C'est <strong>le blackjack</strong>. Les joueurs calculent leurs chances de tirer une bonne carte."},
      {"q": "Dans quel jeu télévisé les candidats doivent-ils atteindre un nombre avec six plaques et les quatre opérations ?", "r": "<em>Des chiffres et des lettres</em>", "f": ["<em>Questions pour un champion</em>", "<em>Fort Boyard</em>"], "e": "C'est <strong><em>Des chiffres et des lettres</em></strong>, avec son célèbre « Le compte est bon »."},
    ],
    "lecture": [
      {"q": "Quel film raconte comment Alan Turing et son équipe ont cassé le code Enigma ?", "r": "<em>Imitation Game</em>", "f": ["<em>Interstellar</em>", "<em>Titanic</em>"], "e": "C'est <strong><em>Imitation Game</em></strong>, sorti en 2014. Turing y construit une machine pour décoder les messages."},
      {"q": "Dans le film <em>Will Hunting</em>, quel métier exerce le jeune génie des mathématiques au début de l'histoire ?", "r": "Agent d'entretien dans une université", "f": ["Professeur", "Banquier"], "e": "Il est <strong>agent d'entretien dans une université</strong>. Il résout en cachette un problème laissé au tableau."},
      {"q": "Quel film raconte la vie du mathématicien John Nash, prix Nobel d'économie ?", "r": "<em>Un homme d'exception</em>", "f": ["<em>Forrest Gump</em>", "<em>Le Cercle des poètes disparus</em>"], "e": "C'est <strong><em>Un homme d'exception</em></strong>, sorti en 2001."},
    ],
  },
  "43-grandeurs": {
    "technologie": [
      {"q": "Quelle horloge, la plus précise du monde, mesure le temps grâce aux vibrations des atomes ?", "r": "L'horloge atomique", "f": ["L'horloge à pendule", "Le cadran solaire"], "e": "C'est <strong>l'horloge atomique</strong>. Elle ne se décale que d'une seconde en des millions d'années."},
      {"q": "Quelle unité mesure la puissance d'un appareil électrique, comme une ampoule ?", "r": "Le watt", "f": ["Le mètre", "Le litre"], "e": "C'est <strong>le watt</strong>, du nom de l'ingénieur écossais James Watt."},
      {"q": "Depuis 2019, sur quoi repose la définition du kilogramme ?", "r": "Sur une constante de la physique", "f": ["Sur un cylindre de métal gardé à Sèvres", "Sur un litre d'eau"], "e": "Elle repose <strong>sur une constante de la physique</strong>, la constante de Planck. Avant, c'était un cylindre de platine gardé près de Paris."},
    ],
    "lecture": [
      {"q": "Dans le film <em>Interstellar</em>, pourquoi le temps passe-t-il plus lentement pour les astronautes près du trou noir ?", "r": "À cause de la gravité très forte", "f": ["À cause du froid", "À cause de leurs montres cassées"], "e": "C'est <strong>à cause de la gravité très forte</strong>. Une heure là-bas vaut sept ans sur Terre, comme le prévoit la relativité d'Einstein."},
      {"q": "Dans <em>De la Terre à la Lune</em>, de Jules Verne, d'où l'énorme canon tire-t-il l'obus vers la Lune ?", "r": "De Floride", "f": ["De Paris", "De Moscou"], "e": "Il tire <strong>de Floride</strong>. Un siècle plus tard, les fusées Apollo partiront justement de Floride."},
      {"q": "Quel roman de H. G. Wells imagine une machine pour voyager dans le temps ?", "r": "<em>La Machine à explorer le temps</em>", "f": ["<em>La Guerre des mondes</em>", "<em>L'Homme invisible</em>"], "e": "C'est <strong><em>La Machine à explorer le temps</em></strong>, publié en 1895."},
    ],
  },
  "43-geometrie": {
    "technologie": [
      {"q": "Grâce à quel calcul le GPS trouve-t-il notre position à partir des distances à plusieurs satellites ?", "r": "La trilatération", "f": ["La multiplication", "La division"], "e": "C'est <strong>la trilatération</strong>. Chaque distance donne une sphère ; leur point commun est notre position."},
      {"q": "Quelle technique permet de représenter un objet en trois dimensions sur un écran plat, dans les jeux vidéo ?", "r": "La modélisation 3D", "f": ["La photographie", "L'aquarelle"], "e": "C'est <strong>la modélisation 3D</strong>. Les objets y sont faits de milliers de petits triangles."},
      {"q": "Quel savant grec aurait mesuré le tour de la Terre en comparant des ombres dans deux villes d'Égypte ?", "r": "Ératosthène", "f": ["Pythagore", "Thalès"], "e": "C'est <strong>Ératosthène</strong>, au IIIe siècle avant notre ère. Son résultat était très proche de la réalité."},
    ],
    "loisir": [
      {"q": "Au billard, quelle règle géométrique aide à viser une bande ?", "r": "L'angle d'arrivée est égal à l'angle de départ", "f": ["La boule va toujours tout droit", "La boule tourne en cercle"], "e": "On utilise le fait que <strong>l'angle d'arrivée est égal à l'angle de départ</strong>, comme pour la lumière sur un miroir."},
      {"q": "Quel jeu de construction en bois consiste à empiler des planchettes toutes identiques ?", "r": "Les Kapla", "f": ["Les Lego", "Le Meccano"], "e": "Ce sont <strong>les Kapla</strong>. Leurs planchettes ont des dimensions dans le rapport 1, 3 et 15."},
      {"q": "Quel sport se joue sur un terrain de cent cinq mètres sur soixante-huit environ, avec des buts rectangulaires ?", "r": "Le football", "f": ["Le tennis", "Le basket-ball"], "e": "C'est <strong>le football</strong>. Le rond central a un rayon de 9,15 mètres."},
    ],
    "lecture": [
      {"q": "Quel film de Christopher Nolan montre une ville qui se replie sur elle-même, comme une feuille ?", "r": "<em>Inception</em>", "f": ["<em>Titanic</em>", "<em>Avatar</em>"], "e": "C'est <strong><em>Inception</em></strong>. Les décors s'inspirent des escaliers impossibles de Penrose et d'Escher."},
      {"q": "Quel roman d'Edwin Abbott raconte la vie d'un carré dans un monde à deux dimensions ?", "r": "<em>Flatland</em>", "f": ["<em>Utopia</em>", "<em>Candide</em>"], "e": "C'est <strong><em>Flatland</em></strong>. Le carré y découvre, stupéfait, une sphère venue d'un monde à trois dimensions."},
      {"q": "Dans quel dessin animé de Disney de 1959 Donald découvre-t-il le nombre d'or dans les pentagrammes et les monuments ?", "r": "<em>Donald au pays des mathémagiques</em>", "f": ["<em>Fantasia</em>", "<em>Bambi</em>"], "e": "C'est <strong><em>Donald au pays des mathémagiques</em></strong>. Il y voit le rectangle d'or dans le Parthénon."},
    ],
  },
};


/* 29 déc. 2026 (Stéphane : « remettre certains diaporamas d'un niveau sur un autre niveau, comme une espèce de rappel…
   il faut que ça ait un sens par rapport à la leçon ») : pour chaque thème, les diaporamas des niveaux précédents qui le
   rappellent, choisis un par un. ../themes.js les montre dans le pavé du thème, avec l'étiquette « Rappel ». */
const RAPPELS_THEMES = {
 "ce-nombres": {
  "ce-num": [
   "gerbert",
   "ahmes"
  ],
  "ce-comp": [
   "lo-course",
   "me-commercant",
   "brahmagupta"
  ],
  "ce-addsous": [
   "me-banque"
  ],
  "ce-tables": [
   "grandeurs:lo-des"
  ],
  "ce-mult": [
   "grandeurs:oe-tricheurs"
  ],
  "ce-frac": [
   "stevin"
  ],
  "ce-pb": [
   "geometrie:me-ingenieur"
  ]
 },
 "cm-nombres": {
  "cm-grands": [
   "khwarizmi",
   "brahmagupta"
  ],
  "cm-dec": [],
  "cm-frac": [
   "ahmes",
   "grandeurs:lo-des"
  ],
  "cm-calc": [
   "pascal",
   "lovelace",
   "me-serveur"
  ],
  "cm-div": [
   "fibonacci",
   "me-banque"
  ],
  "cm-pb": [
   "grandeurs:nightingale"
  ]
 },
 "65-nombres": {
  "65-prio": [
   "pascal",
   "napier",
   "lovelace"
  ],
  "65-divis": [
   "germain",
   "fibonacci",
   "khwarizmi"
  ],
  "65-frac": [
   "stevin"
  ],
  "65-rel": [
   "me-banque"
  ],
  "65-litt": [
   "galois",
   "geometrie:pythagore"
  ]
 },
 "43-nombres": {
  "43-mul": [
   "brahmagupta",
   "napier",
   "stevin"
  ],
  "43-puis": [
   "pascal",
   "grandeurs:eratosthene"
  ],
  "43-dev": [
   "khwarizmi",
   "descartes"
  ],
  "43-equ": [
   "ahmes"
  ],
  "43-arith": [
   "fibonacci",
   "geometrie:euclide"
  ],
  "43-fonc": [
   "me-commercant"
  ]
 },
 "ce-grandeurs": {
  "ce-heure": [
   "me-chauffeur"
  ],
  "ce-durees": [
   "lo-tour-de-france",
   "me-infirmier"
  ],
  "ce-long": [
   "eratosthene"
  ],
  "ce-masse": [
   "me-cuisinier",
   "me-magasinier"
  ],
  "ce-monnaie": [
   "me-vendeur",
   "pacioli"
  ],
  "ce-perim": [
   "oe-mondrian",
   "me-peintre-batiment"
  ]
 },
 "cm-grandeurs": {
  "cm-aire": [
   "me-peintre-batiment",
   "eiffel"
  ],
  "cm-angle": [
   "delambre"
  ],
  "cm-prop": [
   "pacioli"
  ],
  "cm-pct": [
   "me-vendeur",
   "me-chauffeur",
   "me-caissier"
  ],
  "cm-conv": [
   "huygens"
  ],
  "cm-vol": []
 },
 "65-grandeurs": {
  "65-cercle": [
   "archimede",
   "eratosthene",
   "geometrie:oe-kandinsky-cercles"
  ],
  "65-aires": [
   "oe-mondrian"
  ],
  "65-vol": [
   "me-magasinier",
   "me-cuisinier",
   "geometrie:kheops"
  ],
  "65-prop": [
   "me-infirmier",
   "me-vendeur"
  ],
  "65-stat": [
   "lo-tour-de-france",
   "nombres:lo-course"
  ],
  "65-proba": [
   "fermat",
   "oe-tricheurs"
  ]
 },
 "43-grandeurs": {
  "43-proba": [
   "lo-des",
   "pacioli"
  ],
  "43-stat": [
   "nightingale",
   "nombres:lo-course"
  ],
  "43-comp": [
   "me-infirmier"
  ],
  "43-vol": [
   "archimede",
   "me-magasinier",
   "me-cuisinier"
  ],
  "43-pct": [
   "me-caissier"
  ]
 },
 "ce-geometrie": {
  "ce-figures": [
   "platon",
   "euclide"
  ],
  "ce-solides": [],
  "ce-angle": [
   "me-macon",
   "pythagore"
  ],
  "ce-sym": [
   "oe-alhambra",
   "oe-cene"
  ],
  "ce-cercle": []
 },
 "cm-geometrie": {
  "cm-droites": [
   "me-menuisier",
   "euclide"
  ],
  "cm-poly": [
   "oe-carre-noir",
   "kheops",
   "pythagore"
  ],
  "cm-patron": [
   "monge",
   "me-ingenieur"
  ],
  "cm-sym": [
   "oe-alhambra",
   "oe-cene",
   "durer"
  ],
  "cm-solides": [
   "euler"
  ],
  "cm-prog": [
   "me-livreur",
   "lo-echecs",
   "nombres:descartes"
  ]
 },
 "65-geometrie": {
  "65-nota": [
   "thales",
   "euler"
  ],
  "65-medi": [
   "me-ingenieur"
  ],
  "65-sym": [
   "durer",
   "oe-alhambra"
  ],
  "65-angles": [
   "me-menuisier"
  ],
  "65-para": [
   "oe-carre-noir"
  ]
 },
 "43-geometrie": {
  "43-pyth": [
   "kheops"
  ],
  "43-transl": [
   "durer",
   "lo-echecs"
  ],
  "43-thales": [
   "hypatie"
  ],
  "43-trigo": [
   "grandeurs:delambre"
  ],
  "43-homo": [
   "oe-cene",
   "monge"
  ]
 }
};
