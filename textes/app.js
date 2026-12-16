/* MNEMOTEXTES v25 — app.js (assemblé) */
/* ============================================================
   MNEMOTEXTES — programme de l'application
   Lire, écrire et dire des textes, du CE1 à la 3e (8 déc. 2026, projet de Stéphane).
   Même ossature que MNEMORTHO, MNEMOGRAM, MNEMOMATHS et MNEMOSCIENCES (bandeau, ambiances, comptes, scores, bilan).
   Trois parties à chaque niveau :
     Lire     : comprendre un texte ; reconnaître son genre (le contenu de l'histoire : conte, fable, policier…)
                et son registre (l'impression qu'il laisse : comique, pathétique, tragique…) — on ne les confond pas ;
     Écrire   : écrire à la manière du modèle, par une écriture guidée que l'application corrige ;
     Dire     : apprendre des textes par cœur et les réciter au micro (comme les tables de MNEMOMATHS).
   Tous les textes cités sont du domaine public (auteurs morts depuis plus de 70 ans) ou écrits pour l'application.
   ============================================================ */
'use strict';

/* Numéro de version affiché à l'écran (bandeau du haut) : à augmenter à chaque modification.
   v1 : l'ossature (copie du moteur de MNEMORTHO v42) ; les quatre niveaux, Lire, Écrire, Dire ; la récitation au micro ;
        les premiers films d'écrivains ; la mosaïque de portraits d'écrivains.
   v2 : l'aide (ℹ️) et la fiche « réciter » disent quels navigateurs savent écouter au micro (Chrome, Edge, Safari avec la dictée, Samsung Internet ; pas Firefox ni Opera).
   v3 : la fiche du joueur ne s'ouvre plus toute seule à l'ouverture de l'application (on la remplit dans « Mon compte ») ;
        si l'enfant a déjà une fiche dans une autre application de Mneméducation, MNEMOTEXTES la reprend.
   v4 : LIRE, un exercice = un texte. Quatre pavés par niveau (récits, poèmes, théâtre, documentaires), trois textes chacun,
        avec une illustration ; la voix lit le texte, puis toutes les questions portent sur lui ; la fois suivante, un autre texte.
   v5 : ÉCRIRE, un exercice = un texte modèle (les mêmes quatre pavés et les mêmes textes que Lire) : remettre un passage
        dans l'ordre, retrouver le mot de liaison ou la rime effacés, choisir la phrase qui imite le mieux l'auteur.
   v6 : des textes d'auteurs seulement (Perrault, Colette, Molière, Hugo, Fabre, Verne, Labiche, Ségur, Daudet…) ;
        deux nouveaux genres, la LETTRE et la BANDE DESSINÉE (Benjamin Rabier, Töpffer) ; le texte en plein tableau,
        lignes numérotées, la question dans la marge ; une question pour citer une ligne ; « Quels mots montrent que ce
        texte fait partie du genre des contes ? » ; à la fin, un bilan (notions en jaune), la présentation orale
        enregistrée et comparée au bilan, et la suite du texte.
   v7 : le texte remplit tout le tableau noir (la largeur des lignes s'adapte à l'écran) ; la première question porte
        toujours sur le narrateur ; la citation à relever est une expression courte, liée à la question qui suit ;
        plusieurs images par texte ; après les questions, une page « Composer un bilan » (écouter deux fois, puis
        « Fais ton propre bilan »), puis « Veux-tu connaître la fin de cette histoire ? », puis le score.
   v8 : le texte est justifié (sans barre de défilement) ; le bilan a trois pages bien séparées (1. écouter le bilan
        deux fois, puis « Fais toi-même ton propre bilan » ; 2. s'enregistrer et être corrigé ; 3. « Veux-tu connaître
        la fin de cette histoire ? ») ; la flèche ← revient à la page précédente du bilan.
   v9 : après les questions, une seule page de bilan (lu par la voix, à réécouter, à savoir reformuler soi-même) ;
        plus d'enregistrement de la présentation orale ni de « fin de l'histoire ».
   v10 : la page du bilan : la voix explique d'abord qu'on va apprendre à rédiger le bilan d'un texte (à l'écrit ou à
         l'oral), lit le bilan, puis le fait disparaître en disant « tu dois pouvoir le reformuler toi-même » ; un bouton
         le fait réapparaître ou disparaître, pour s'entraîner.
   v11 : au théâtre, la voix ne lit que les répliques (ni les noms, ni les didascalies) ; l'introduction de la scène
         est à part, dans un encadré « Avant la scène » ; « les mots-clés de la lecture » sur la page du bilan.
   v12 : deux parties seulement : Lire et comprendre (récits, poèmes, théâtre, lettres, documentaires) et Dire et réciter ;
         « Écrire à la manière du modèle » et la bande dessinée sont retirés pour l'instant.
   v13 : textes plus longs (environ 20, 30, 40 et 50 lignes du CE à la 3e), questions dans l'ordre forme → narrateur →
         sens → procédés d'écriture, deux colonnes et lettres de 15 px au moins pour les longs textes, 8 nouveaux diaporamas
         d'écrivains, quiz de culture du niveau et quiz de culture cumulatif.
   v14 : deux questions en double retirées (L'Odyssée : « à qui s'adresse le poète ? » ; Chanson d'automne : la comparaison
         avec la feuille morte).
   v15 : la mise en page de Stéphane : théâtre en vers comme dans les éditions (Le Cid, Ruy Blas, Cyrano : le nom du
         personnage seul, un vers par ligne, centré et numéroté) ; poèmes centrés à tous les niveaux ; en 6e – 5e et
         4e – 3e, des lettres de taille confortable et un ascenseur pour descendre dans les textes longs.
   v16 : sur téléphone, plus de retours à la ligne au milieu des phrases (les lignes sont coupées à la largeur de
         l'écran), et des lettres plus grandes (19 px).
   v17 : la voix dit à la fin l'auteur, le titre du livre et la date ; dans les vers, elle ne s'arrête plus en fin de vers
         sans ponctuation (enjambement) ni avant un rejet (Le Dormeur du val : « des haillons / D'argent », « fière, / Luit : »).
   v18 : L'Odyssée (6e – 5e) dans la traduction de Victor Bérard (1924), plus claire que celle de Leconte de Lisle ;
         les questions, les procédés et les bilans suivent le nouveau texte.
   v19 : sur tablette en hauteur (largeur ≤ 900 px), le texte occupe toute la largeur du tableau (il était dans une colonne étroite).
   v20 : sur tablette et téléphone (largeur ≤ 900 px), la question et les réponses sont AU-DESSUS du texte ; l'image devient
         une petite vignette sur tablette et disparaît sur téléphone, pour laisser la place au texte.
   v21 : dans les diaporamas des écrivains, tous les titres d'œuvres sont en italique (texte défilant, légendes des images,
         présentation dans la liste, questions et réponses).
   v22 : quiz de culture (et questions de diaporama reprises dans le quiz de cours) : si la question ne nomme pas
         l'écrivain, son nom est mis devant (« Colette : comment appelait-elle sa mère ? ») ; titres en italique.
   v23 : poèmes en entier (L'Albatros en lecture et en récitation, Le Loup et l'Agneau en récitation) ; bilans progressifs
         (CE : 5-6 lignes ; CM : 8-10 lignes ; 6e – 5e : deux thèmes et le style ; 4e – 3e : petit commentaire composé en trois parties).
   v24 : un lecteur pour les textes, comme dans les diaporamas : pause, reprise, phrase précédente ou suivante, arrêt ;
         la phrase lue est éclairée et le texte défile au rythme de la voix ; « acte I » se dit « acte 1 ».
         Jouer une scène de théâtre (Réciter) : le joueur choisit un rôle, la voix joue les autres personnages.
*/
const APP_VERSION = 'v32';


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
   Deux gentils : Maître Plume et Dame Loupe. Deux grincheux : Maître Pâté (la tache d'encre) et Dame Étourderie.
   Trois sortes de messages par personnage :
   - « messages » : pour tout le monde (joueur sans compte) ;
   - « perso » : avec le prénom de l'enfant ({E}) ;
   - « famille » : avec un adulte de la fiche ({adulte} = « ton papa Marc », {Adulte} = « Ton papa Marc »,
     {fier} = fier / fière selon l'adulte).
   {rep} = la bonne réponse (« beaucoup », « ses »).
   ------------------------------------------------------------ */
const CHARACTERS = {
  plume: {
    nom: 'Maître Plume', camp: 'good', voix: 'homme',
    messages: [
      'Bravo ! C\'est bien {rep} !',
      'Magnifique ! Ma plume en frétille de joie !',
      'Exactement ! {Rep}, tu l\'as trouvé !',
      'Quelle mémoire ! Je suis fier de toi.',
      'Parfait ! Pas une seule faute !',
    ],
    perso: [
      '{E}, c\'est parfait, tu as réussi !',
      '{E}, tu lis comme un vrai lecteur !',
      'Bravo {E} ! C\'est bien {rep} !',
      'Bien observé, {E} !',
    ],
    famille: [
      'Bravo {E} ! {Adulte} sera {fier} de toi !',
      '{Adulte} sera très {fier} de toi, {E} !',
    ],
  },
  loupe: {
    nom: 'Dame Loupe', camp: 'good', voix: 'femme',
    messages: [
      'Bravo ! C\'est bien {rep} !',
      'Formidable ! Tu deviens un vrai lecteur !',
      'Oui ! {Rep} ! Tu as tout compris.',
      'Superbe ! Continue comme ça !',
      'Excellent ! Aucune faute n\'échappe à ta loupe !',
    ],
    perso: [
      '{E}, c\'est parfait, tu as réussi !',
      'Formidable, {E} ! C\'est bien {rep} !',
      '{E}, tu es une vraie tête chercheuse !',
      'Superbe, {E} ! Continue comme ça !',
    ],
    famille: [
      '{Adulte} sera très {fier} de toi, {E} !',
      'Bravo {E} ! Il faudra raconter ça à {adulte} !',
    ],
  },
  pate: {
    nom: 'Maître Pâté', camp: 'bad', voix: 'homme',
    messages: [
      'Splotch… Ce n\'est pas ça. Réfléchis encore et recommence.',
      'Dommage ! Ce n\'est pas la bonne réponse, mais je suis sûr que tu peux trouver.',
      'Pas tout à fait… Allez, encore un petit effort !',
      'Tss tss… Relis bien, tu vas y arriver.',
    ],
    perso: [
      'Splotch… Ce n\'est pas ça, {E}. Réfléchis encore et recommence.',
      'Dommage, {E} ! Ce n\'est pas la bonne réponse, mais je suis sûr que tu peux trouver.',
      'Allez {E}, encore un petit effort !',
    ],
    famille: [
      'Pas tout à fait, {E}… {Adulte} sait que tu peux trouver !',
    ],
  },
  etourdie: {
    nom: 'Dame Étourderie', camp: 'bad', voix: 'femme',
    messages: [
      'Oh là là… Ce n\'est pas la bonne réponse. Recommence !',
      'Perdu ! Mais ne te décourage pas, essaie encore.',
      'Hmm… Relis bien la question, et réessaie.',
      'Dommage ! Courage, la bonne écriture n\'est pas loin.',
    ],
    perso: [
      'Oh là là, {E}… Ce n\'est pas la bonne réponse. Recommence !',
      'Perdu, {E} ! Mais ne te décourage pas, essaie encore.',
      'Courage {E}, la bonne écriture n\'est pas loin !',
    ],
    famille: [
      'Dommage, {E}… Mais {adulte} compte sur toi : essaie encore !',
    ],
  },
};

/* Dessins en SVG : un sorcier et une sorcière gentils, un sorcier et une sorcière grincheux.
   Sur leurs robes, des lettres et des accents à la place des étoiles. */
function characterSvg(id) {
  const peauClaire = '#f6cfa8', peauPale = '#efe2cf';
  const signe = (x, y, t, s, c) => `<text x="${x}" y="${y}" font-family="Georgia,serif" font-weight="700" font-size="${s}" fill="${c}" text-anchor="middle">${t}</text>`;
  const atome = (x, y, r, c) => `<g fill="none" stroke="${c}" stroke-width="2.2"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}" transform="rotate(60 ${x} ${y})"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}" transform="rotate(-60 ${x} ${y})"/></g><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="${c}"/>`;
  const tache = (x, y, r, c) => `<path d="M${x - r} ${y} q${r * 0.2} ${-r} ${r} ${-r} q${r * 0.9} ${r * 0.1} ${r} ${r} q${-r * 0.1} ${r * 0.9} ${-r} ${r} q${-r * 0.7} ${-r * 0.2} ${-r} ${-r}Z" fill="${c}"/><circle cx="${x + r * 1.3}" cy="${y + r * 0.6}" r="${r * 0.25}" fill="${c}"/><circle cx="${x - r * 1.2}" cy="${y - r * 0.7}" r="${r * 0.18}" fill="${c}"/>`;
  const eclair = (x, y, s, c) => `<path d="M${x} ${y} l${-6 * s} ${12 * s} h${6 * s} l${-4 * s} ${12 * s} l${12 * s} ${-16 * s} h${-6 * s} l${4 * s} ${-8 * s} Z" fill="${c}"/>`;
  if (id === 'plume') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Maître Plume">
      <path d="M60 165 Q40 240 34 318 H186 Q180 240 160 165 Z" fill="#284b8f"/>
      <path d="M100 168 L110 318 H120 L114 168Z" fill="#1f3b72"/>
      ${signe(66, 258, 'é', 24, '#f2c94c')}${signe(150, 238, 'ç', 24, '#f2c94c')}${signe(144, 300, 'â', 22, '#f2c94c')}${signe(78, 306, 'ph', 20, '#f2c94c')}
      <path d="M150 190 Q178 205 186 180" stroke="#284b8f" stroke-width="20" fill="none" stroke-linecap="round"/>
      <path d="M184 190 Q192 120 216 62 Q222 104 204 146 Q196 168 188 192 Z" fill="#fbfbf7" stroke="#c9b59a" stroke-width="2"/>
      <path d="M186 190 Q198 130 214 70" stroke="#c9b59a" stroke-width="2" fill="none"/>
      <path d="M200 100 l10 -6 M198 116 l12 -6 M196 132 l11 -6 M193 148 l9 -5" stroke="#c9b59a" stroke-width="1.6"/>
      <path d="M183 192 l-3 10" stroke="#2b2118" stroke-width="3" stroke-linecap="round"/>
      <circle cx="186" cy="184" r="10" fill="${peauClaire}"/>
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
      ${signe(112, 74, 'A', 26, '#f2c94c')}
    </svg>`;
  }
  if (id === 'loupe') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Dame Loupe">
      <path d="M58 175 Q40 250 30 318 H190 Q180 250 162 175 Z" fill="#8a3f8f"/>
      <path d="M86 175 L110 230 L134 175Z" fill="#f2e6c9"/>
      <path d="M30 318 Q110 300 190 318" stroke="#f2c94c" stroke-width="5" fill="none"/>
      <path d="M56 274 q8 -22 22 -24 q-2 18 -22 24z M66 262 l-6 16" fill="#7ee07e" stroke="#f2c94c" stroke-width="1.5"/>
      ${signe(152, 282, 'Aa', 24, '#f2c94c')}
      <path d="M150 200 Q180 210 190 184" stroke="#8a3f8f" stroke-width="18" fill="none" stroke-linecap="round"/>
      <line x1="192" y1="178" x2="178" y2="150" stroke="#7a5530" stroke-width="8" stroke-linecap="round"/>
      <circle cx="172" cy="128" r="23" fill="#dff3f7" fill-opacity=".45" stroke="#f2c94c" stroke-width="6"/>
      <path d="M160 120 q6 -8 14 -8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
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
      <circle cx="116" cy="62" r="7" fill="none" stroke="#f2c94c" stroke-width="2.5"/><circle cx="116" cy="62" r="2.5" fill="#f2c94c"/>
      <path d="M116 51 v-4 M116 73 v4 M105 62 h-4 M127 62 h4" stroke="#f2c94c" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }
  if (id === 'pate') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Maître Pâté">
      <path d="M62 165 Q44 240 36 318 H184 Q176 240 158 165 Z" fill="#23272d"/>
      <path d="M92 165 L110 200 L128 165Z" fill="#7a2e2e"/>
      <path d="M70 200 Q110 230 150 200 Q140 220 110 226 Q80 220 70 200Z" fill="#1a1d22"/>
      <path d="M150 210 Q120 222 100 214" stroke="#23272d" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M70 210 Q100 222 120 214" stroke="#2b3037" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M146 246 Q146 232 160 232 H178 Q192 232 192 246 V272 H146 Z" fill="#3b4a6b" stroke="#9aa0a6" stroke-width="3"/><rect x="156" y="222" width="26" height="12" rx="3" fill="#9aa0a6"/>
      ${tache(166, 256, 9, '#0d1b3a')}${tache(128, 226, 8, '#1b2a55')}${tache(198, 206, 6, '#1b2a55')}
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
      ${tache(112, 64, 8, '#9aa0a6')}
    </svg>`;
  }
  /* etourdie */
  return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Dame Étourderie">
      <path d="M60 172 Q42 248 32 318 H188 Q178 248 160 172 Z" fill="#3f4a23"/>
      <path d="M88 172 L110 196 L132 172Z" fill="#2a3117"/>
      <path d="M32 318 Q110 304 188 318" stroke="#7a8a3f" stroke-width="5" fill="none"/>
      ${signe(70, 262, '?', 26, '#c9b46a')}${signe(148, 296, 'é?', 22, '#c9b46a')}
      <path d="M152 200 Q176 196 178 164" stroke="#3f4a23" stroke-width="18" fill="none" stroke-linecap="round"/>
      <circle cx="184" cy="128" r="26" fill="#f4f1e6" stroke="#c9a227" stroke-width="5"/>
      <path d="M184 106 v6 M184 144 v6 M162 128 h6 M200 128 h6" stroke="#7a8a3f" stroke-width="2.5"/>
      <path d="M184 128 L170 112 L186 124 Z" fill="#c0392b"/><path d="M184 128 L198 146 L182 132 Z" fill="#5e6266"/>
      <path d="M156 100 q-8 -10 2 -16 M212 100 q8 -10 -2 -16" stroke="#c9b46a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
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
      ${signe(112, 76, '✗', 18, '#c9b46a')}
    </svg>`;
}
/* ------------------------------------------------------------
   VOIX DE SYNTHÈSE (5 niveaux de volume, 0 = muet), réglage gardé d'une visite à l'autre
   ------------------------------------------------------------ */
let volumeLevel = 3;
try { const v = localStorage.getItem('mnemotextes-volume'); if (v !== null) volumeLevel = Number(v); } catch (e) {}
function refreshVolumeBars() {
  document.querySelectorAll('.volume-bar').forEach((b) => b.classList.toggle('on', Number(b.dataset.level) <= volumeLevel));
}
document.querySelectorAll('.volume-bar').forEach((b) => b.addEventListener('click', () => {
  const lvl = Number(b.dataset.level);
  volumeLevel = (lvl === volumeLevel) ? lvl - 1 : lvl;   /* un clic sur la dernière barre allumée baisse d'un cran (jusqu'à muet) */
  try { localStorage.setItem('mnemotextes-volume', String(volumeLevel)); } catch (e) {}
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
  'sœur': 'seur',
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
  'vont à': 'von ta', 'fait un': 'fai tun', 'en amérique': 'en nAmérique',
  'nez orange': 'né orange', 'chacun aura': 'chacun, aura',
  'chassent': 'chasse', 'montons': 'mon-tons', 'gelaient': 'jelè', 'levons': 'leuvons',
  'les os': 'lé zo', 'des os': 'dé zo', 'ses os': 'sé zo',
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
/* ATELIER DE PRONONCIATION COMMUN AUX TROIS APPLICATIONS (MNEMOGRAM, MNEMOMATHS, MNEMOTEXTES)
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
const LETTRE_DITE = { a: 'a', b: 'bé', c: 'cé', d: 'dé', e: 'eu', é: 'é', è: 'è', ê: 'ê', f: 'èf', g: 'jé', h: 'ache', i: 'i', î: 'i', j: 'ji', k: 'ka', l: 'èl', m: 'èm', n: 'èn', o: 'o', ô: 'ô', p: 'pé', q: 'ku', r: 'èr', s: 'èss', t: 'té', u: 'u', û: 'u', v: 'vé', w: 'double vé', x: 'iks', y: 'i grec', z: 'zèd', ç: 'cé cédille', â: 'â' };
const GENT_NOMS = new Set(['argent', 'agent', 'agents', 'urgent', 'sergent', 'régent', 'négligent', 'intelligent', 'diligent', 'indulgent', 'émergent', 'gent', 'entregent', 'contingent', 'tangent', 'convergent', 'divergent']);
function reglesPrononciation(out) {
  /* une terminaison écrite seule (-ez, -ons, -ent, -er) se lit lettre par lettre : « e, z » et non « é » */
  out = out.replace(/(^|[\s«(])-([a-zàâçéèêîôûœ]{1,5})(?=[\s»,.;:)!?]|$)/giu, (m, a, t) => `${a}${[...t.toLowerCase()].map((l) => LETTRE_DITE[l] || l).join(', ')}`);
  /* futur et conditionnel en -rr- (courir, mourir, pouvoir, voir, envoyer, acquérir) : on fait entendre le double r */
  out = out.replace(/(?<![\p{L}])(\p{L}*?(?:cour|mour|pour|ver|enver|acquer))r(ai|as|a|ons|ez|ont|ais|ait|ions|iez|aient)(?![\p{L}])/giu, '$1-r$2');
  /* les verbes en -ger au pluriel (rangent, rechargent) : la voix les lisait comme des participes (« rangeant ») */
  out = out.replace(/(?<![\p{L}])(\p{L}+)gent(?![\p{L}])/giu, (m, b) => (GENT_NOMS.has(m.toLowerCase()) ? m : `${b}ge`));
  /* dix et six : « di » devant une consonne, « diz » devant une voyelle, « disse » en fin de groupe */
  /* MNEMOTEXTES : devant « plus, moins, fois, divisé, égale, et demi », on dit « disse », « sisse » (six plus quatre) */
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
function fixPronunciation(text, voice) {
  let out = reglesPrononciation(String(text || ''));
  const NB = '(?<![\\p{L}\\p{N}])', NA = '(?![\\p{L}\\p{N}])';
  const vo = pronOverrides(voice) || {};
  const keys = [...new Set([...Object.keys(PRON_COMMUNE), ...Object.keys(vo)])].sort((a, b) => b.length - a.length);   /* expressions avant les mots seuls */
  keys.forEach((k) => {
    const right = Object.prototype.hasOwnProperty.call(vo, k) ? vo[k] : PRON_COMMUNE[k];
    if (right === '' || right === undefined) return;
    const pluriel = /\s/.test(k) ? '' : '(?:s|x)?';
    out = out.replace(new RegExp(`${NB}${reEsc(k)}${pluriel}${NA}`, 'giu'), right);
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
  poeme: { rate: 0.88, pitch: 1 },   /* MNEMOTEXTES v17 : la poésie, lue plus doucement */
};
/* v7 : la voix lisait « -oser » lettre par lettre : on retire les tirets des terminaisons et des préfixes
   (-oser, -tion, ad-), les crochets des sons ([è]) et les flèches, avant de lui donner le texte */
/* 3 déc. 2026 : une lettre citée seule se dit par son nom : « on double le m. » était lu « on double le monsieur »
   (M. = monsieur). On ne touche qu'aux lettres entre guillemets ou après « le, du, un, au, double… ». */
const NOMS_LETTRES = { b: 'bé', c: 'cé', d: 'dé', f: 'èf', g: 'gé', h: 'ache', j: 'ji', k: 'ka', l: 'èl', m: 'èm', n: 'èn', p: 'pé', q: 'ku', r: 'èr', s: 'esse', t: 'té', v: 'vé', w: 'double vé', x: 'ixe', y: 'i grec', z: 'zèd' };
const nomLettre = (l) => NOMS_LETTRES[l.toLowerCase()] || l;
/* 7 déc. 2026 : une terminaison citée (« er », « ez », « ent »…) s'épelle lettre par lettre ; « œ » se dit « o, e collés » */
const GROUPES_EPELES = new Set(['er', 'ez', 'ent', 'nt', 'ts', 'ds', 'ss', 'rr', 'll', 'mm', 'nn', 'tt', 'pp', 'ff', 'cc', 'gg', 'gu', 'qu', 'ch', 'ph', 'th', 'sc', 'eau', 'eaux', 'aux', 'oeu', 'œu']);
const NOM_LETTRE_EPELEE = (l) => ({ e: 'e', a: 'a', i: 'i', o: 'o', u: 'u', y: 'i grec', é: 'é', è: 'è' }[l] || NOMS_LETTRES[l] || l);
function groupesEpeles(t) {
  return String(t || '')
    .replace(/«[\s\u00a0\u202f]*(?:<[^>]+>)*(œ)(?:<\/[^>]+>)*[\s\u00a0\u202f]*»/gi, '« o, e collés »')
    .replace(/(?<![\p{L}])(?:<[^>]+>)*œ(?:<\/[^>]+>)*(?![\p{L}])/gu, 'o, e collés')
    .replace(/«[\s\u00a0\u202f]*(?:<[^>]+>)*([a-zœ]{2,4})(?:<\/[^>]+>)*[\s\u00a0\u202f]*»/gi, (m, g) => (GROUPES_EPELES.has(g.toLowerCase()) ? `« ${[...g.toLowerCase()].map(NOM_LETTRE_EPELEE).join(', ')} »` : m));
}
function lettresDites(t) {
  return groupesEpeles(t)
    .replace(/«[\s\u00a0\u202f]*(?:<[^>]+>)*([b-df-hj-np-tv-zB-DF-HJ-NP-TV-Z])(?:<\/[^>]+>)*[\s\u00a0\u202f]*»/g, (m, l) => `« ${nomLettre(l)} »`)
    .replace(/(^|[\s(])(le|du|un|au|deux|double|ce|son|leur|des|les)\s+(?:<[^>]+>)*([b-df-hj-np-tv-zB-DF-HJ-NP-TV-Z])(?:<\/[^>]+>)*(?=[\s.,;:!?)]|$)/gi, (m, d, art, l) => `${d}${art} ${nomLettre(l)}`);
}
/* v24 : « acte I », « scène V », « chant IX » : la voix lisait « acte i » ; on dit le nombre (acte 1, scène 5, chant 9) */
function romainEnNombre(r) {
  const V = { I: 1, V: 5, X: 10, L: 50, C: 100 };
  let n = 0;
  for (let i = 0; i < r.length; i++) { const a = V[r[i]], b = V[r[i + 1]] || 0; n += a < b ? -a : a; }
  return n;
}
function lisibleParLaVoix(t) {
  return lettresDites(String(t).replace(/(\b(?:acte|actes|scène|scènes|chant|chants|livre|tome|chapitre|partie|lettre)\s+)([IVXLC]+)\b/giu, (m, mot, r) => (/^[IVXLC]+$/.test(r) ? `${mot}${romainEnNombre(r)}` : m)))
    .replace(/<\/?(?:strong|em|b|i|u|span|mark|sup|sub|small)\b[^>]*>/gi, '')   /* v14 : une balise dans un mot ne le coupe pas */
    .replace(/(^|[\s(«"'/,;:])-(?=\p{L})/gu, '$1')
    .replace(/\s*[«»“”]\s*/g, ' ')   /* v13 : les guillemets ne se disent pas ; certaines voix lisaient mal le mot cité */
    .replace(/(\p{L})-(?=[\s,.;:!?)»/]|$)/gu, '$1')
    .replace(/\[([^\]\s]{1,4})\]/g, '$1')
    .replace(/\s*→\s*/g, ', ')
    .replace(/[\s\S]*/, (x) => (typeof formulesEnMots === 'function' ? formulesEnMots(x) : x))   /* v25 : ni « plus » ni « égale » */
    .replace(/\s+\/\s+/g, ', ');
}
function speak(text, prefer, style = 'good', enchaine = false, auDebut = null, aLaFin = null) {
  if (!volumeLevel || !('speechSynthesis' in window)) { if (aLaFin) aLaFin(); return; }
  if (!enchaine) { speechSynthesis.cancel(); window.LX_JETON = (window.LX_JETON || 0) + 1; }   /* enchaine = true : se dit après la phrase en cours, sans la couper */
  const v = pickFrenchVoice(prefer);
  const u = new SpeechSynthesisUtterance(fixPronunciation(lisibleParLaVoix(text), v).replace(/…/g, ', '));
  u.lang = 'fr-FR';
  if (v) u.voice = v;
  const st = VOICE_STYLES[style] || VOICE_STYLES.good;
  u.volume = volumeLevel / 5;
  u.rate = st.rate;
  u.pitch = st.pitch;
  if (aLaFin) { u.onend = aLaFin; u.onerror = aLaFin; }   /* MNEMOTEXTES v7 : savoir quand la voix a fini (le bilan écouté deux fois) */
  if (auDebut) u.onstart = auDebut;   /* v13 : pour faire apparaître une flèche au moment où la voix arrive à ce morceau */
  speechSynthesis.speak(u);
}
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};


/* ------------------------------------------------------------
   LA VOIX ET LES MATHÉMATIQUES
   La voix lit mal les signes et les abréviations : on les écrit en toutes lettres avant de la faire parler.
   « 7 × 8 = ? » → « 7 fois 8 égale combien ? » ; « 3 cm » → « 3 centimètres » ; « 3 h 15 » → « 3 heures 15 ».
   ------------------------------------------------------------ */
const UNITES_DITES = { mm: 'millimètres', cm: 'centimètres', dm: 'décimètres', m: 'mètres', dam: 'décamètres', hm: 'hectomètres', km: 'kilomètres', mg: 'milligrammes', cg: 'centigrammes', dg: 'décigrammes', g: 'grammes', dag: 'décagrammes', hg: 'hectogrammes', kg: 'kilogrammes', mL: 'millilitres', cL: 'centilitres', dL: 'décilitres', L: 'litres', daL: 'décalitres', hL: 'hectolitres', kL: 'kilolitres', min: 'minutes', s: 'secondes', V: 'volts', h: 'heures' };
const UNITES_RE = '(?:dam|daL|dag|hm|hg|hL|kL|km|kg|mm|mg|mL|cm|cg|cL|dm|dg|dL|min|m|g|L|s|V)';
/* v25 : traduit en mots les formules du tableau (« dé + coller = décoller ») pour que la voix fasse une vraie phrase */
function formulesEnMots(s) {
  return String(s || '')
    .replace(/\(\s*=\s*/g, "(c'est-à-dire ")
    .replace(/([^,.;:()?!«»]+?)\s\+\s([^,.;:()!=«»]+?)\s=\s/g, '$1, suivi de $2, donne ')   /* dé + coller = décoller → dé, suivi de coller, donne décoller */
    .replace(/\s=\s/g, ", c'est-à-dire ")
    .replace(/\s\+\s/g, ', suivi de ')
    .replace(/suivi de (le|les) /g, (m, a) => (a === 'le' ? 'suivi du ' : 'suivi des '))
    .replace(/suivi de (verbe|nom|sujet|pronom|déterminant|participe|complément|radical|préfixe|suffixe|mot)\b/g, 'suivi du $1')
    .replace(/suivi de (adjectif|adverbe|infinitif|auxiliaire|attribut)\b/g, "suivi de l'$1");
}
function voixMaths(t) {
  /* v14 : une balise de mise en forme (gras, rouge…) collée dans un mot (« <strong>lait</strong>ier ») ne doit pas le couper :
     on l'enlève sans mettre d'espace, sinon la voix lisait « lait… ier » en morceaux. Les balises de bloc (br, p, div…) restent des pauses. */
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
  /* MNEMORTHO : les degrés, et les flèches des chaînes (« herbe → lapin ») lues comme une pause */
  s = s.replace(/(\d+(?:,\d+)?) ?°C/g, (m, n) => `${n} degré${n === '1' || n === '0' ? '' : 's'}`).replace(/°C/g, 'degrés').replace(/→/g, ', ');                     /* 3 452 → 3452 : la voix lit le nombre entier */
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
  const fin = '(?![\\p{L}\\p{N}])';
  s = s.replace(new RegExp(`(\\d+(?:,\\d+)?) ?(${UNITES_RE})${fin}`, 'gu'), (m, n, u) => nb(n, UNITES_DITES[u]));
  s = s.replace(new RegExp(`combien de (${UNITES_RE})${fin}`, 'gu'), (m, u) => `combien de ${UNITES_DITES[u]}`);
  s = formulesEnMots(s);   /* v25 : en orthographe, « + » et « = » se disent en phrase, jamais « plus » ni « égale » */
  s = s.replace(/×/g, ' fois ').replace(/÷/g, ' divisé par ').replace(/\+/g, ' plus ').replace(/−/g, ' moins ').replace(/ - /g, ' moins ');
  s = s.replace(/= ?\?/g, ' égale combien ?').replace(/=/g, ' égale ').replace(/</g, ' est plus petit que ').replace(/>/g, ' est plus grand que ');
  s = s.replace(/…/g, ' ').replace(/\?/g, ' ?').replace(/\s+/g, ' ').trim();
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
   MNEMOTEXTES — LE PORTAIL DES NIVEAUX
   Quatre onglets (CE, CM, 6e – 5e, 4e – 3e) au-dessus de trois parties : Lire, Écrire, Dire.
   gen : le fabricant de questions (GEN), appelé avec le niveau ; mix : un bilan ; quiz : un quiz de cours ;
   recite : un texte à apprendre par cœur et à réciter au micro (voir x-recitation.js).
   Rappel de Stéphane : le GENRE se reconnaît au contenu de l'histoire (conte, fable, policier, fantastique…) ;
   le REGISTRE, c'est l'impression que laisse le texte (comique, pathétique, tragique, lyrique…). Ne pas les confondre.
   ------------------------------------------------------------ */
const CLASSES = [
  { id: 'ce', nom: 'CE1 – CE2', cycle: 'cycle 2' },
  { id: 'cm', nom: 'CM1 – CM2', cycle: 'cycle 3' },
  { id: '65', nom: '6e – 5e', cycle: 'fin du cycle 3, début du cycle 4' },
  { id: '43', nom: '4e – 3e', cycle: 'cycle 4' },
];
const PARTIES = ['lire', 'dire'];   /* v12 (9 déc. 2026) : « Écrire à la manière du modèle » est retiré pour l'instant (PARCOURS.ecrire reste écrit, mais n'est plus proposé) */
const GENRES_LECTURE_TITRES = { recit: 'Lire un récit : contes, aventures, souvenirs…', poesie: 'Lire un poème', theatre: 'Lire une scène de théâtre', lettre: 'Lire une lettre', bd: 'Lire une bande dessinée', doc: 'Lire un documentaire' };
const GENRES_6 = ['recit', 'poesie', 'theatre', 'lettre', 'doc'];   /* v12 : la BD est retirée (planches trop anciennes, trop éloignées des élèves) */
const PARTIES_NOM = { lire: 'Lire et comprendre', ecrire: 'Écrire à la manière du modèle', dire: 'Dire et réciter' };
const regle = '<strong>Si tu te trompes, tu as droit à un deuxième essai.</strong> Chaque bonne réponse du premier coup vaut 1 point.';
const NIV = { ce: 'CE', cm: 'CM', 65: '6e – 5e', 43: '4e – 3e' };
/* une entrée de recitation : le texte vient de RECITATIONS (t-dire.js) */
const rec = (cls, id, titre) => ({ jeu: `${cls}-dire-${id}`, recite: id, titre: `Par cœur : ${titre}`, classes: [cls],
  consigne: `<strong>Apprendre par cœur</strong> : d'abord 👂 <strong>j'écoute</strong> le texte, ligne après ligne ; puis 🗣 <strong>je répète</strong> chaque ligne après la voix ; enfin 🎤 <strong>je récite tout seul</strong>, au micro. Si je me trompe, la voix m'arrête, me redit la bonne ligne, et je la répète avant de continuer. Le micro marche avec <strong>Chrome</strong> (ou Safari sur iPhone et iPad).` });

/* v24 (15 déc. 2026, idée de Stéphane) : jouer une scène de théâtre : le joueur choisit son rôle, la voix fait les autres (x-theatre.js) */
const scene = (cls, id, titre) => ({ jeu: `${cls}-scene-${id}`, recite: `scene:${id}`, titre: `Jouer une scène : ${titre}`, classes: [cls],
  consigne: `<strong>Jouer une scène de théâtre</strong> : d'abord 👂 <strong>j'écoute</strong> la scène ; puis 🎭 je choisis mon rôle. La voix joue les autres personnages, et moi je dis mes répliques au micro, quand mon nom s'allume. Quand je connais mon rôle, je coche <strong>« de mémoire »</strong> : mes répliques sont cachées, et si j'oublie, la voix me souffle la suite.` });
const PARCOURS = {
  /* v4 (8 déc. 2026, demande de Stéphane) : un exercice = un texte. Quatre pavés par niveau (récits, poèmes, théâtre,
     documentaires) ; à chaque partie, un autre texte du pavé (t-lectures.js), lu par la voix, puis des questions sur lui seul. */
  lire: CLASSES.flatMap((C) => [
    ...GENRES_6.map((g) => ({
      jeu: `${C.id}-${{ recit: 'recits', poesie: 'poemes', theatre: 'theatre', lettre: 'lettres', bd: 'bd', doc: 'docs' }[g]}`, lecture: g, niv: C.id, classes: [C.id],
      titre: `${GENRES_LECTURE_TITRES[g]}`,
      consigne: `<strong>Un texte, rien qu'un texte.</strong> La voix lit d'abord le texte : suis-le des yeux. Les lignes sont numérotées : tu en auras besoin pour citer le texte. Les questions sont dans la marge, toutes sur ce texte. À la fin, un petit bilan te présente le texte, et tu le présentes à ton tour, au micro. La prochaine fois, ce sera un autre texte. ${regle}`,
    })),
    { jeu: `${C.id}-quiz-lire`, quiz: `${C.id}-lire`, n: 10, titre: C.id === 'ce' ? 'Quiz de cours : lire' : `Quiz de cours : lire (${C.nom})`, classes: [C.id], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : les mots à connaître pour parler des textes (genres, registres, vers, strophe, réplique, didascalie…). Ce sont toujours les mêmes questions : à la fin, tu les sauras par cœur.' },
  ]),
  /* v5 (8 déc. 2026) : écrire, un exercice = un texte modèle (les mêmes textes que pour Lire), voir t-ecrire-modele.js */
  ecrire: CLASSES.flatMap((C) => GENRES_6.map((g) => ({
    jeu: `${C.id}-ecrire-${g}`, lecture: g, ecriture: true, niv: C.id, classes: [C.id],
    titre: { recit: 'Écrire un récit à la manière du modèle', poesie: 'Écrire un poème à la manière du modèle', theatre: 'Écrire une scène de théâtre à la manière du modèle', lettre: 'Écrire une lettre à la manière du modèle', bd: 'Écrire une bande dessinée à la manière du modèle', doc: 'Écrire un documentaire à la manière du modèle' }[g],
    consigne: `<strong>Un modèle, rien qu'un modèle.</strong> La voix lit d'abord le texte modèle. Ensuite, tous les exercices portent sur lui : remettre un passage dans l'ordre, retrouver un mot effacé, et choisir la phrase qui imite le mieux l'auteur (même temps, même personne, même ton). La prochaine fois, ce sera un autre modèle. ${regle}`,
  }))),
  dire: [
    rec('ce', 'grenouille', 'La Grenouille qui se veut faire aussi grosse que le Bœuf (La Fontaine)'),
    rec('ce', 'corbeau', 'Le Corbeau et le Renard (La Fontaine)'),
    rec('ce', 'cigale', 'La Cigale et la Fourmi (La Fontaine)'),
    scene('ce', 'diner', 'Le dîner est en retard (Colette)'),
    scene('ce', 'malade', 'Le Malade imaginaire (Molière)'),
    rec('cm', 'chaperon', 'Le début du Petit Chaperon rouge (Perrault)'),
    rec('cm', 'loup-agneau', 'Le Loup et l\'Agneau (La Fontaine)'),
    rec('cm', 'ciel-toit', 'Le ciel est, par-dessus le toit (Verlaine)'),
    scene('cm', 'medecin', 'Le Médecin malgré lui (Molière)'),
    scene('cm', 'grammaire', 'La Grammaire (Labiche)'),
    scene('cm', 'perrichon', 'Le Voyage de monsieur Perrichon (Labiche)'),
    rec('65', 'chanson-automne', 'Chanson d\'automne (Verlaine)'),
    rec('65', 'demain', 'Demain, dès l\'aube (Hugo)'),
    rec('65', 'mignonne', 'Mignonne, allons voir si la rose (Ronsard)'),
    scene('65', 'scapin', 'Les Fourberies de Scapin (Molière)'),
    scene('65', 'jourdain', 'Le Bourgeois gentilhomme (Molière)'),
    rec('43', 'dormeur', 'Le Dormeur du val (Rimbaud)'),
    rec('43', 'albatros', 'L\'Albatros (Baudelaire)'),
    rec('43', 'mirabeau', 'Le Pont Mirabeau (Apollinaire)'),
    scene('43', 'cid', 'Le Cid (Corneille)'),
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
  if (element === 'centre') s += `<circle cx="${cx}" cy="${cy}" r="8" fill="${JAUNE}"/><path d="M${cx - 16} ${cy - 16} l-14 -14" stroke="${JAUNE}" stroke-width="3" stroke-linecap="round"/>`;
  return svgArdoise(300, 220, s, 'Un cercle');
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

/* ============================================================
   MNEMOTEXTES : LE TIRAGE DES QUESTIONS
   ============================================================ */
const GEN = {};
/* le trou dans une phrase */
const T = '<span class="mm-trou">…</span>';

/* --- Le tirage dans une banque ---
   Chaque question de banque : { q: énoncé, r: bonne réponse, f: [mauvaises réponses], e: explication,
   n: 0 (facile, 1re année du cycle) ou 1 (plus difficile, 2e année), v: phrase lue,
   mot: true pour une réponse à écrire (dictée de mots), aussi: [autres graphies acceptées] }.
   Au début de la partie on tire surtout des questions faciles, à la fin surtout des difficiles. */
function genBanque(B, notion) {
  /* la banque se souvient des questions qu'elle vient de poser, pour ne pas les reposer de sitôt */
  let recents = [];
  return (p) => {
    const neuf = (L) => L.filter((x) => !recents.includes(x));
    const faciles = B.filter((x) => !x.n), dures = B.filter((x) => x.n);
    const voulu = p < 0.45 ? faciles : dures;
    let L = neuf(voulu);
    if (!L.length || Math.random() < 0.15) L = neuf(B);
    if (!L.length) L = B;
    const x = pick(L);
    recents = [...recents, x].slice(-(B.length - 1));
    return depuisBanque(x, notion);
  };
}
function depuisBanque(x, notion) {
  const base = { enonce: x.q, explication: x.e, oral: x.o, notion, voix: x.v, img: x.img, court: x.q.replace(/<[^>]+>/g, '').slice(0, 90) };
  if (x.mot) return { ...base, saisie: { type: 'mot', bonnes: [x.r, ...(x.aussi || [])] }, dire: x.dire, rep: x.r };
  if (typeof x.r === 'number') return { ...base, saisie: { type: 'nombre', bonne: x.r, unite: x.u, neg: x.r < 0, tol: x.tol }, rep: `${fmtN(x.r)}${x.u ? ` ${x.u}` : ''}` };
  return { ...base, choix: shuffle([x.r, ...x.f]).map((v) => ({ v, html: txEm(v) })), bonne: x.r, rep: txPlat(x.r) };
}
/* une partie avec des questions fabriquées (fonction) et des questions de banque, mélangées */
function genMixte(B, notion, fab, part = 0.4) {
  const g = genBanque(B, notion);
  return (p) => (Math.random() >= part ? g(p) : fab(p));
}
/* comparer deux écritures : on ignore les espaces en trop, la majuscule du début et la forme de l'apostrophe,
   mais pas les accents ni les lettres (c'est justement ce qu'on apprend) */
const normMot = (s) => String(s || '').normalize('NFC').replace(/[’ʼ`´]/g, '\'').replace(/\s+/g, ' ').trim().replace(/^./, (c) => c.toLowerCase());
/* ============================================================
   MNEMOTEXTES — LES TEXTES À LIRE ET LEURS QUESTIONS
   Domaine public (La Fontaine, Perrault, Daudet, Homère traduit par Leconte de Lisle, Molière, Hugo, Maupassant,
   Rimbaud, Baudelaire, Zola), ou textes écrits pour l'application (signalés « texte écrit pour MNEMOTEXTES »).
   Chaque question : [question, bonne réponse, [deux mauvaises réponses], explication].
   ============================================================ */
const MNEMO = 'texte écrit pour MNEMOTEXTES';
const TEXTES = {
  ce: [
    { titre: 'Le Corbeau et le Renard', source: 'Jean de La Fontaine, <em>Fables</em>, 1668', vers: true, texte: `Maître Corbeau, sur un arbre perché,
Tenait en son bec un fromage.
Maître Renard, par l'odeur alléché,
Lui tint à peu près ce langage :
« Hé ! bonjour, Monsieur du Corbeau.
Que vous êtes joli ! que vous me semblez beau !
Sans mentir, si votre ramage
Se rapporte à votre plumage,
Vous êtes le Phénix des hôtes de ces bois. »
À ces mots le Corbeau ne se sent pas de joie ;
Et pour montrer sa belle voix,
Il ouvre un large bec, laisse tomber sa proie.
Le Renard s'en saisit, et dit : « Mon bon Monsieur,
Apprenez que tout flatteur
Vit aux dépens de celui qui l'écoute :
Cette leçon vaut bien un fromage, sans doute. »
Le Corbeau, honteux et confus,
Jura, mais un peu tard, qu'on ne l'y prendrait plus.`, q: [
      ['Que tient le Corbeau dans son bec ?', 'un fromage', ['une galette', 'un morceau de pain'], 'Le deuxième vers le dit : il « tenait en son bec <strong>un fromage</strong> ».'],
      ['Pourquoi le Renard fait-il des compliments au Corbeau ?', 'pour lui prendre son fromage', ['parce qu\'il le trouve vraiment beau', 'pour devenir son ami'], 'Le Renard est « par l\'odeur alléché » : il veut le fromage. Ses compliments sont un piège : il flatte le Corbeau <strong>pour lui prendre son fromage</strong>.'],
      ['Que se passe-t-il quand le Corbeau ouvre son bec pour chanter ?', 'il laisse tomber le fromage', ['il chante très bien', 'il s\'envole'], 'Il « ouvre un large bec, <strong>laisse tomber sa proie</strong> » : le fromage tombe, et le Renard s\'en saisit.'],
      ['Que veut dire « tout flatteur vit aux dépens de celui qui l\'écoute » ?', 'celui qui fait des compliments en profite', ['il faut toujours écouter les compliments', 'les flatteurs sont pauvres'], 'C\'est la <strong>morale</strong> : celui qui fait de faux compliments <strong>en profite</strong>, aux dépens de celui qui le croit.'],
      ['À la fin, comment se sent le Corbeau ?', 'honteux', ['fier', 'content'], 'Le Corbeau est « <strong>honteux</strong> et confus » : il a compris qu\'il s\'est fait avoir.'],
      ['Quel est le genre de ce texte ?', 'une fable', ['un conte', 'un documentaire'], 'Des animaux qui parlent, une petite histoire, et une leçon, la morale : c\'est une <strong>fable</strong>.'],
    ] },
    { titre: 'Le secret de Lou', source: MNEMO, texte: `Ce matin-là, Lou se réveilla très tôt. Dehors, il neigeait. Elle enfila ses bottes rouges et courut dans le jardin. Près du vieux pommier, elle découvrit de petites traces dans la neige. « Qui est passé par ici ? » se demanda-t-elle. Elle suivit les traces jusqu'à la cabane du jardin. Là, blotti dans un panier, un chaton tout gris tremblait de froid. Lou le prit dans ses bras et le ramena à la maison. Depuis ce jour, Flocon ne la quitte plus.`, q: [
      ['À quel moment de l\'année se passe l\'histoire ?', 'en hiver', ['en été', 'au printemps'], 'Il <strong>neige</strong> et le chaton tremble de froid : nous sommes <strong>en hiver</strong>. Le texte ne le dit pas, mais les indices le montrent.'],
      ['Où Lou découvre-t-elle les traces ?', 'près du vieux pommier', ['devant la maison', 'dans la cabane'], 'Le texte le dit : « <strong>Près du vieux pommier</strong>, elle découvrit de petites traces dans la neige. »'],
      ['Qui a laissé les traces dans la neige ?', 'un chaton', ['un renard', 'un oiseau'], 'Les traces mènent à la cabane, où Lou trouve <strong>un chaton</strong> tout gris.'],
      ['Pourquoi le chaton tremble-t-il ?', 'parce qu\'il a froid', ['parce qu\'il a peur de Lou', 'parce qu\'il a faim'], 'Le texte le dit : il « tremblait <strong>de froid</strong> ».'],
      ['Qui est Flocon ?', 'le chaton', ['le chien de Lou', 'le frère de Lou'], 'À la fin, <strong>Flocon</strong>, c\'est le nom donné <strong>au chaton</strong> : il ne quitte plus Lou.'],
      ['Pourquoi le chaton s\'appelle-t-il Flocon ?', 'parce que Lou l\'a trouvé dans la neige', ['parce qu\'il est tout blanc', 'parce qu\'il aime le froid'], 'Lou l\'a <strong>trouvé un jour de neige</strong> : un flocon, c\'est un petit morceau de neige. (Le chaton est gris, pas blanc !)'],
    ] },
    { titre: 'Le Petit Chaperon rouge (le début)', source: 'Charles Perrault, <em>Contes</em>, 1697', texte: `Il était une fois une petite fille de Village, la plus jolie qu'on eût su voir ; sa mère en était folle, et sa mère-grand plus folle encore. Cette bonne femme lui fit faire un petit chaperon rouge, qui lui seyait si bien, que partout on l'appelait le Petit Chaperon rouge. Un jour, sa mère, ayant cuit et fait des galettes, lui dit : « Va voir comment se porte ta mère-grand, car on m'a dit qu'elle était malade. Porte-lui une galette et ce petit pot de beurre. » Le petit Chaperon rouge partit aussitôt pour aller chez sa mère-grand, qui demeurait dans un autre Village.`, q: [
      ['Pourquoi appelle-t-on la petite fille « le Petit Chaperon rouge » ?', 'parce qu\'elle porte un petit chaperon rouge', ['parce qu\'elle a les cheveux roux', 'parce qu\'elle aime les fraises'], 'Sa mère-grand lui a fait faire <strong>un petit chaperon rouge</strong>, une sorte de capuche, qui lui va si bien qu\'on l\'appelle ainsi.'],
      ['Que veut dire « mère-grand » ?', 'grand-mère', ['grande sœur', 'marraine'], 'C\'est l\'ancienne façon de dire <strong>grand-mère</strong> : ce conte a plus de trois cents ans.'],
      ['Pourquoi sa mère l\'envoie-t-elle chez sa mère-grand ?', 'parce que la mère-grand est malade', ['pour qu\'elle apprenne à cuisiner', 'parce que c\'est son anniversaire'], 'La mère dit : « on m\'a dit qu\'elle <strong>était malade</strong> ».'],
      ['Que doit porter le Petit Chaperon rouge ?', 'une galette et un petit pot de beurre', ['un panier de fraises', 'un bouquet de fleurs'], '« Porte-lui <strong>une galette et ce petit pot de beurre</strong>. »'],
      ['Quels mots montrent que c\'est un conte ?', '« Il était une fois »', ['« Un jour, sa mère »', '« dans un autre Village »'], '<strong>« Il était une fois »</strong> : c\'est la formule qui ouvre les contes.'],
      ['Où habite la mère-grand ?', 'dans un autre village', ['dans la même maison', 'dans un château'], 'Elle « demeurait <strong>dans un autre Village</strong> » : demeurer veut dire habiter.'],
    ] },
    { titre: 'Le hérisson', source: MNEMO, texte: `Le hérisson est un petit mammifère. Son dos est couvert de piquants : il en a environ six mille ! Quand il a peur, il se roule en boule. Le hérisson chasse la nuit : il mange des insectes, des limaces et des vers de terre. En hiver, quand il fait froid et qu'il n'y a plus d'insectes, il s'endort dans un nid de feuilles : il hiberne jusqu'au printemps.`, q: [
      ['Combien de piquants le hérisson a-t-il, environ ?', 'six mille', ['six cents', 'soixante'], 'Le texte le dit : « il en a environ <strong>six mille</strong> ! »'],
      ['Que fait le hérisson quand il a peur ?', 'il se roule en boule', ['il s\'enfuit très vite', 'il creuse un trou'], '« Quand il a peur, <strong>il se roule en boule</strong> » : ses piquants le protègent.'],
      ['Quand le hérisson chasse-t-il ?', 'la nuit', ['le matin', 'à midi'], '« Le hérisson chasse <strong>la nuit</strong>. »'],
      ['Que veut dire « il hiberne » ?', 'il dort tout l\'hiver', ['il part dans un pays chaud', 'il change de couleur'], 'Hiberner, c\'est <strong>dormir tout l\'hiver</strong>, jusqu\'au printemps, quand il n\'y a plus rien à manger.'],
      ['Ce texte est-il une histoire inventée ?', 'non, il explique le vrai monde', ['oui, c\'est un conte', 'oui, c\'est une fable'], 'Il n\'y a pas de personnage ni d\'histoire : le texte <strong>explique</strong> comment vit le hérisson. C\'est un <strong>documentaire</strong>.'],
    ] },
  ],
  cm: [
    { titre: 'La Chèvre de monsieur Seguin (le début)', source: 'Alphonse Daudet, <em>Lettres de mon moulin</em>, 1869', texte: `M. Seguin n'avait jamais eu de bonheur avec ses chèvres. Il les perdait toutes de la même façon : un beau matin, elles cassaient leur corde, s'en allaient dans la montagne, et là-haut le loup les mangeait. Ni les caresses de leur maître, ni la peur du loup, rien ne les retenait. C'étaient, paraît-il, des chèvres indépendantes, voulant à tout prix le grand air et la liberté.`, q: [
      ['Que veut dire « n\'avait jamais eu de bonheur avec ses chèvres » ?', 'il n\'avait jamais eu de chance avec elles', ['il n\'aimait pas ses chèvres', 'ses chèvres étaient tristes'], 'Ici, « bonheur » veut dire <strong>chance</strong> : toutes ses chèvres finissaient mal.'],
      ['Que finissait-il par arriver à chaque chèvre ?', 'le loup la mangeait dans la montagne', ['elle tombait malade', 'elle revenait le soir'], 'Elles cassaient leur corde, partaient dans la montagne, et « là-haut <strong>le loup les mangeait</strong> ».'],
      ['Pourquoi les chèvres partaient-elles ?', 'elles voulaient la liberté', ['elles avaient faim', 'leur maître était méchant'], 'Elles voulaient « à tout prix le grand air et <strong>la liberté</strong> », malgré les caresses de leur maître.'],
      ['Que peut-on deviner pour la prochaine chèvre de M. Seguin ?', 'elle risque de partir à son tour', ['elle restera toujours dans l\'enclos', 'elle mangera le loup'], 'C\'est une <strong>inférence</strong> : toutes les chèvres sont parties de la même façon ; le lecteur devine que la suivante risque d\'en faire autant.'],
      ['Que montrent les mots « paraît-il » ?', 'le narrateur rapporte ce qu\'on dit', ['le narrateur a vu les chèvres', 'c\'est M. Seguin qui parle'], 'Avec « <strong>paraît-il</strong> », le narrateur rapporte ce qu\'on raconte, sans l\'affirmer lui-même.'],
    ] },
    { titre: 'La tempête', source: MNEMO, texte: `Le vent se leva d'un coup. En quelques minutes, le ciel devint noir comme de l'encre et les vagues grossirent. Je m'agrippai au mât de toutes mes forces. Le capitaine hurlait des ordres que personne n'entendait. Soudain, une vague énorme balaya le pont et emporta notre dernier canot. Je fermai les yeux. Quand je les rouvris, la mer s'était calmée, et, au loin, une ligne verte se dessinait : une île.`, q: [
      ['Qui raconte cette histoire ?', 'un personnage qui était sur le bateau', ['le capitaine', 'un narrateur qui n\'est pas dans l\'histoire'], 'Le narrateur dit « <strong>je</strong> » : il était sur le bateau, il participe à l\'histoire. C\'est un récit à la première personne.'],
      ['Que ressent le narrateur pendant la tempête ?', 'de la peur', ['de la joie', 'de l\'ennui'], 'Il ne le dit pas, mais on le devine : il s\'<strong>agrippe</strong> au mât et <strong>ferme les yeux</strong>. C\'est une inférence.'],
      ['Quel mot annonce un événement brusque ?', 'soudain', ['quand', 'au loin'], '<strong>Soudain</strong> annonce un événement brusque et inattendu : la vague énorme.'],
      ['« Le ciel devint noir comme de l\'encre » : de quoi s\'agit-il ?', 'une comparaison', ['une morale', 'une réplique'], 'Le ciel est comparé à l\'encre avec le mot « <strong>comme</strong> » : c\'est une <strong>comparaison</strong>, qui aide à voir.'],
      ['Que découvre le narrateur à la fin ?', 'une île', ['un autre bateau', 'le port'], '« Au loin, une ligne verte se dessinait : <strong>une île</strong>. »'],
      ['À quel genre appartient ce texte ?', 'un récit d\'aventure', ['un récit policier', 'une fable'], 'Un voyage, un danger, la découverte d\'une île : c\'est un <strong>récit d\'aventure</strong>.'],
    ] },
    { titre: 'Le Loup et l\'Agneau (le début)', source: 'Jean de La Fontaine, <em>Fables</em>, 1668', vers: true, texte: `La raison du plus fort est toujours la meilleure :
Nous l'allons montrer tout à l'heure.
Un Agneau se désaltérait
Dans le courant d'une onde pure.
Un Loup survient à jeun, qui cherchait aventure,
Et que la faim en ces lieux attirait.
« Qui te rend si hardi de troubler mon breuvage ?
Dit cet animal plein de rage :
Tu seras châtié de ta témérité. »`, q: [
      ['Où se trouve la morale de cette fable ?', 'au début', ['à la fin', 'il n\'y en a pas'], 'Ici, La Fontaine annonce la morale <strong>dès le premier vers</strong> : « La raison du plus fort est toujours la meilleure ».'],
      ['Que fait l\'Agneau ?', 'il boit dans un ruisseau', ['il dort dans un pré', 'il cherche sa mère'], '« Se désaltérer », c\'est <strong>boire</strong> pour calmer sa soif ; « une onde pure », c\'est une eau claire.'],
      ['Que veut dire « à jeun » ?', 'qui n\'a pas mangé', ['qui est très jeune', 'qui est fatigué'], 'Être <strong>à jeun</strong>, c\'est n\'avoir rien mangé : le Loup a faim.'],
      ['Pourquoi le Loup accuse-t-il l\'Agneau ?', 'pour avoir un prétexte pour le manger', ['parce que l\'Agneau a vraiment sali l\'eau', 'pour lui faire peur et s\'en aller'], 'Le Loup a faim : son accusation est un <strong>prétexte</strong>. C\'est ce que dit la morale : le plus fort trouve toujours une « raison ».'],
      ['Que veut dire la morale ?', 'le plus fort impose sa loi, même injuste', ['le plus fort a toujours raison, c\'est juste', 'il faut être fort pour gagner'], 'La Fontaine dénonce l\'injustice : <strong>le plus fort impose sa loi</strong>, même quand il a tort.'],
    ] },
    { titre: 'Le voleur de tarte', source: MNEMO, texte: `Quand le commissaire Bastide entra dans la cuisine, la fenêtre était grande ouverte et la tarte aux pommes avait disparu. Sur le rebord, il remarqua de la farine et une petite plume grise. Dans le jardin, des empreintes menaient jusqu'au poulailler. Le commissaire sourit : « Inutile de chercher plus loin, dit-il. Notre voleur a des ailes ! »`, q: [
      ['Quels indices le commissaire trouve-t-il ?', 'de la farine, une plume grise et des empreintes', ['un gant et une lettre', 'des miettes sur la table'], 'Il remarque <strong>de la farine</strong> et <strong>une plume grise</strong> sur le rebord, puis <strong>des empreintes</strong> jusqu\'au poulailler.'],
      ['Qui est le voleur ?', 'un oiseau du poulailler', ['le cuisinier', 'un enfant de la maison'], 'Une plume, des empreintes vers le poulailler, « un voleur qui a des ailes » : c\'est <strong>une poule ou un oiseau du poulailler</strong>. Le texte ne le dit pas : il faut le déduire des indices.'],
      ['À quel genre appartient ce texte ?', 'un récit policier', ['un conte', 'un mythe'], 'Un commissaire, un vol, des indices, une enquête : c\'est un <strong>récit policier</strong>.'],
      ['Quel est le registre de ce texte ?', 'comique', ['tragique', 'pathétique'], 'La fin fait sourire : le voleur est un oiseau ! Le registre est <strong>comique</strong>. Un récit policier (genre) n\'est pas toujours dramatique.'],
      ['Que désigne « le rebord » ?', 'le bord de la fenêtre', ['le bord de la tarte', 'le bord du jardin'], 'C\'est le <strong>rebord de la fenêtre</strong> grande ouverte, par où le voleur est passé.'],
    ] },
  ],
  65: [
    { titre: 'L\'Odyssée (le début)', source: 'Homère, <em>L\'Odyssée</em>, traduction de Leconte de Lisle, 1867', texte: `Dis-moi, Muse, cet homme subtil qui erra si longtemps, après qu'il eut renversé la citadelle sacrée de Troie. Et il vit les cités de peuples nombreux, et il connut leur esprit ; et, dans son cœur, il endura beaucoup de maux, sur la mer, pour sa propre vie et le retour de ses compagnons.`, q: [
      ['Qui est « cet homme subtil » ?', 'Ulysse', ['Achille', 'Hercule'], 'C\'est <strong>Ulysse</strong>, le héros de l\'Odyssée, célèbre pour sa ruse (le cheval de Troie).'],
      ['À qui s\'adresse le poète ?', 'à la Muse', ['à Ulysse', 'aux dieux de l\'Olympe'], '« Dis-moi, <strong>Muse</strong> » : le poète demande à la Muse, déesse de l\'inspiration, de l\'aider à chanter le héros.'],
      ['Que veut dire « subtil » ici ?', 'rusé, ingénieux', ['très fort', 'très beau'], 'Ulysse est <strong>rusé</strong> : c\'est son intelligence, plus que sa force, qui le sauve.'],
      ['Quelle ville Ulysse a-t-il renversée ?', 'Troie', ['Athènes', 'Rome'], 'Ulysse a pris la citadelle de <strong>Troie</strong> grâce à la ruse du cheval de bois.'],
      ['Quel est le registre de ce début ?', 'épique', ['comique', 'lyrique'], 'Le texte grandit les exploits et les souffrances d\'un héros : c\'est le registre <strong>épique</strong>.'],
      ['À quel genre appartient l\'Odyssée ?', 'l\'épopée', ['le roman policier', 'la fable'], 'Un long poème qui chante les exploits d\'un héros et l\'intervention des dieux : c\'est une <strong>épopée</strong>.'],
    ] },
    { titre: 'L\'Avare (acte IV, scène 7)', source: 'Molière, <em>L\'Avare</em>, 1668', texte: `HARPAGON. <em>(Il crie au voleur dès le jardin, et vient sans chapeau.)</em> Au voleur ! au voleur ! à l'assassin ! au meurtrier ! Justice, juste Ciel ! je suis perdu, je suis assassiné, on m'a coupé la gorge, on m'a dérobé mon argent. Qui peut-ce être ? Qu'est-il devenu ? Où est-il ? Où se cache-t-il ? Que ferai-je pour le trouver ? Où courir ? Où ne pas courir ?`, q: [
      ['Qu\'a-t-on volé à Harpagon ?', 'son argent', ['son chapeau', 'sa maison'], '« On m\'a dérobé <strong>mon argent</strong> » : sa cassette pleine d\'or.'],
      ['Harpagon a-t-il vraiment été assassiné ?', 'non, il exagère', ['oui, il est blessé', 'on ne le sait pas'], 'Il <strong>exagère</strong> : perdre son argent, pour cet avare, c\'est comme mourir. C\'est une hyperbole, qui fait rire.'],
      ['Comment appelle-t-on la phrase en italique entre parenthèses ?', 'une didascalie', ['une réplique', 'un aparté'], 'C\'est une <strong>didascalie</strong> : une indication pour l\'acteur, qui n\'est pas dite sur scène.'],
      ['Harpagon est seul en scène et parle longtemps : c\'est…', 'un monologue', ['un dialogue', 'un aparté'], 'Un personnage seul qui parle, c\'est un <strong>monologue</strong>.'],
      ['Quel est le registre de cette scène ?', 'comique', ['tragique', 'épique'], 'Les exagérations et les questions qui s\'enchaînent font rire : le registre est <strong>comique</strong>. L\'Avare est une comédie.'],
    ] },
    { titre: 'Demain, dès l\'aube', source: 'Victor Hugo, <em>Les Contemplations</em>, 1856', vers: true, texte: `Demain, dès l'aube, à l'heure où blanchit la campagne,
Je partirai. Vois-tu, je sais que tu m'attends.
J'irai par la forêt, j'irai par la montagne.
Je ne puis demeurer loin de toi plus longtemps.

Je marcherai les yeux fixés sur mes pensées,
Sans rien voir au dehors, sans entendre aucun bruit,
Seul, inconnu, le dos courbé, les mains croisées,
Triste, et le jour pour moi sera comme la nuit.

Je ne regarderai ni l'or du soir qui tombe,
Ni les voiles au loin descendant vers Harfleur,
Et quand j'arriverai, je mettrai sur ta tombe
Un bouquet de houx vert et de bruyère en fleur.`, q: [
      ['Où va le poète, à la fin ?', 'sur une tombe', ['à un rendez-vous d\'amour', 'au bord de la mer'], 'Le dernier vers révèle tout : « je mettrai <strong>sur ta tombe</strong> ». Hugo va sur la tombe de sa fille Léopoldine, morte noyée.'],
      ['Pourquoi le lecteur est-il surpris à la fin ?', 'on croyait à un rendez-vous, c\'est un deuil', ['le poète change d\'avis', 'il fait nuit'], '« Je sais que tu m\'attends » fait penser à un rendez-vous : la chute révèle que <strong>la personne est morte</strong>.'],
      ['Quel est le registre de ce poème ?', 'lyrique', ['comique', 'épique'], 'Le poète dit « je » et exprime ses sentiments, son chagrin : c\'est le registre <strong>lyrique</strong>.'],
      ['« Le jour pour moi sera comme la nuit » : de quoi s\'agit-il ?', 'une comparaison', ['une didascalie', 'une morale'], 'Avec « <strong>comme</strong> », le jour est comparé à la nuit : le chagrin assombrit tout.'],
      ['Combien de syllabes ont les vers de ce poème ?', 'douze : ce sont des alexandrins', ['huit : des octosyllabes', 'dix : des décasyllabes'], 'De-main-dès-l\'au-be-à-l\'heu-re-où-blan-chit-la-cam-pa(gne) : <strong>douze</strong> syllabes. Un vers de douze syllabes est un <strong>alexandrin</strong>.'],
    ] },
    { titre: 'Le Renard et la Cigogne (le début)', source: 'Jean de La Fontaine, <em>Fables</em>, 1668', vers: true, texte: `Compère le Renard se mit un jour en frais,
Et retint à dîner commère la Cigogne.
Le régal fut petit, et sans beaucoup d'apprêts :
Le galand pour toute besogne
Avait un brouet clair ; il vivait chichement.
Ce brouet fut par lui servi sur une assiette :
La Cigogne au long bec n'en put attraper miette ;
Et le drôle eut lapé le tout en un moment.`, q: [
      ['Pourquoi la Cigogne ne peut-elle rien manger ?', 'la soupe est servie dans une assiette plate', ['elle n\'a pas faim', 'le Renard a tout mangé avant elle'], 'Avec son <strong>long bec</strong>, la Cigogne ne peut rien attraper dans <strong>une assiette plate</strong> : c\'est le piège du Renard.'],
      ['Que veut dire « il vivait chichement » ?', 'il dépensait le moins possible', ['il vivait heureux', 'il vivait seul'], 'Vivre <strong>chichement</strong>, c\'est dépenser très peu, par avarice.'],
      ['Qui est « le drôle » à la fin ?', 'le Renard', ['la Cigogne', 'le brouet'], '« <strong>Le drôle</strong> », ici, c\'est le coquin : <strong>le Renard</strong>, qui lape tout.'],
      ['Que va faire la Cigogne, dans la suite de la fable ?', 'rendre la pareille au Renard', ['pardonner et oublier', 'manger le Renard'], 'La Cigogne invitera le Renard et servira le repas dans un vase au long col : il ne pourra rien manger. La morale : « <strong>Trompeurs, attendez-vous à la pareille</strong> ».'],
      ['Quel est le registre de ce début ?', 'comique', ['pathétique', 'tragique'], 'Le Renard radin et la Cigogne qui n\'attrape « miette » font sourire : le registre est <strong>comique</strong>.'],
    ] },
  ],
  43: [
    { titre: 'Le Horla (le début)', source: 'Guy de Maupassant, <em>Le Horla</em>, 1887', texte: `8 mai. — Quelle journée admirable ! J'ai passé toute la matinée étendu sur l'herbe, devant ma maison, sous l'énorme platane qui la couvre, l'abrite et l'ombrage tout entière. J'aime ce pays, et j'aime y vivre parce que j'y ai mes racines, ces profondes et délicates racines, qui attachent un homme à la terre où sont nés et morts ses aïeux.`, q: [
      ['Sous quelle forme ce récit est-il écrit ?', 'un journal intime', ['une lettre', 'une pièce de théâtre'], 'Une date (« 8 mai »), un « je » qui note ses impressions du jour : c\'est un <strong>journal intime</strong>.'],
      ['Que veut dire « aïeux » ?', 'ancêtres', ['voisins', 'enfants'], 'Les <strong>aïeux</strong>, ce sont les ancêtres : les parents, grands-parents et ceux d\'avant.'],
      ['« J\'y ai mes racines » : comment comprendre ce mot ?', 'au sens figuré : ce qui l\'attache à son pays', ['au sens propre : des racines d\'arbre', 'comme une maladie'], 'C\'est une <strong>métaphore</strong> : comme un arbre, l\'homme est attaché à la terre de sa famille.'],
      ['Quel est le registre de ce début ?', 'lyrique, heureux', ['tragique', 'polémique'], 'Le narrateur exprime son bonheur et son amour du pays : registre <strong>lyrique</strong>. La suite va basculer dans l\'angoisse.'],
      ['Le Horla est une nouvelle fantastique : qu\'est-ce que cela veut dire ?', 'le narrateur hésite entre folie et surnaturel', ['il y a des fées et des magiciens', 'tout est inventé pour faire rire'], 'Dans le <strong>fantastique</strong>, le personnage (et le lecteur) hésite : est-il fou, ou un être invisible existe-t-il vraiment ? Ce n\'est pas le merveilleux des contes.'],
    ] },
    { titre: 'Le Dormeur du val', source: 'Arthur Rimbaud, <em>Cahier de Douai</em>, 1870', vers: true, texte: `C'est un trou de verdure où chante une rivière
Accrochant follement aux herbes des haillons
D'argent ; où le soleil, de la montagne fière,
Luit : c'est un petit val qui mousse de rayons.

Un soldat jeune, bouche ouverte, tête nue,
Et la nuque baignant dans le frais cresson bleu,
Dort ; il est étendu dans l'herbe, sous la nue,
Pâle dans son lit vert où la lumière pleut.

Les pieds dans les glaïeuls, il dort. Souriant comme
Sourirait un enfant malade, il fait un somme :
Nature, berce-le chaudement : il a froid.

Les parfums ne font pas frissonner sa narine ;
Il dort dans le soleil, la main sur sa poitrine
Tranquille. Il a deux trous rouges au côté droit.`, q: [
      ['Que comprend-on au dernier vers ?', 'le soldat est mort', ['le soldat se réveille', 'le soldat est blessé mais vivant'], '« Deux trous rouges au côté droit » : deux balles. Le soldat ne dort pas, <strong>il est mort</strong>. C\'est la chute du poème.'],
      ['Quelle est la forme de ce poème ?', 'un sonnet', ['une fable', 'une ballade'], 'Deux strophes de quatre vers (quatrains), puis deux de trois vers (tercets) : c\'est un <strong>sonnet</strong>.'],
      ['« Où chante une rivière » : quelle figure de style ?', 'une personnification', ['une comparaison', 'une hyperbole'], 'La rivière « chante » comme une personne : c\'est une <strong>personnification</strong>.'],
      ['Quels indices annoncent la fin, avant le dernier vers ?', '« pâle », « enfant malade », « il a froid »', ['« trou de verdure », « rivière »', '« soleil », « rayons »'], 'Il est <strong>pâle</strong>, sourit comme un <strong>enfant malade</strong>, <strong>a froid</strong> en plein soleil : le lecteur attentif devine.'],
      ['Que dénonce Rimbaud dans ce poème ?', 'la guerre, qui tue les jeunes gens', ['la pollution des rivières', 'la paresse des soldats'], 'Écrit pendant la guerre de 1870, le poème oppose la nature pleine de vie à ce jeune soldat mort : il <strong>dénonce la guerre</strong>.'],
    ] },
    { titre: 'Germinal (le début)', source: 'Émile Zola, <em>Germinal</em>, 1885', texte: `Dans la plaine rase, sous la nuit sans étoiles, d'une obscurité et d'une épaisseur d'encre, un homme suivait seul la grande route de Marchiennes à Montsou, dix kilomètres de pavé coupant tout droit, à travers les champs de betteraves.`, q: [
      ['Quelle impression laisse ce début ?', 'une impression de noirceur et de solitude', ['une impression de fête', 'une impression de chaleur'], 'La nuit « sans étoiles », l\'obscurité « d\'encre », l\'homme « seul » : tout est <strong>noir et désolé</strong>.'],
      ['« Une obscurité et une épaisseur d\'encre » : quelle figure ?', 'une métaphore', ['une personnification', 'une antithèse'], 'La nuit est assimilée à de l\'encre, sans « comme » : c\'est une <strong>métaphore</strong>.'],
      ['À quel mouvement appartient Germinal ?', 'le naturalisme, prolongement du réalisme', ['le romantisme', 'le surréalisme'], 'Zola est le chef du <strong>naturalisme</strong> : il montre la société, ici les mineurs, avec précision, comme un savant.'],
      ['Pourquoi Zola donne-t-il des noms de lieux et des distances précises ?', 'pour faire vrai, comme dans la réalité', ['pour rendre le texte comique', 'pour faire peur au lecteur'], 'Les détails précis (Marchiennes, Montsou, dix kilomètres) donnent un <strong>effet de réel</strong> : c\'est la marque du réalisme.'],
    ] },
    { titre: 'L\'Albatros', source: 'Charles Baudelaire, <em>Les Fleurs du mal</em>, 1861', vers: true, texte: `Souvent, pour s'amuser, les hommes d'équipage
Prennent des albatros, vastes oiseaux des mers,
Qui suivent, indolents compagnons de voyage,
Le navire glissant sur les gouffres amers.

À peine les ont-ils déposés sur les planches,
Que ces rois de l'azur, maladroits et honteux,
Laissent piteusement leurs grandes ailes blanches
Comme des avirons traîner à côté d'eux.

Ce voyageur ailé, comme il est gauche et veule !
Lui, naguère si beau, qu'il est comique et laid !
L'un agace son bec avec un brûle-gueule,
L'autre mime, en boitant, l'infirme qui volait !

Le Poète est semblable au prince des nuées
Qui hante la tempête et se rit de l'archer ;
Exilé sur le sol au milieu des huées,
Ses ailes de géant l'empêchent de marcher.`, q: [
      ['« Ces rois de l\'azur » : quelle figure de style ?', 'une métaphore', ['une comparaison', 'une hyperbole'], 'Les albatros sont appelés « rois de l\'azur », sans outil de comparaison : c\'est une <strong>métaphore</strong>, qui dit leur majesté dans le ciel.'],
      ['« Comme des avirons » : quelle figure de style ?', 'une comparaison', ['une métaphore', 'une personnification'], 'Avec « <strong>comme</strong> », les ailes sont comparées à des rames : c\'est une <strong>comparaison</strong>.'],
      ['À qui le poète est-il comparé ?', 'à l\'albatros', ['aux marins', 'à l\'archer'], '« Le Poète est semblable au prince des nuées » : comme l\'<strong>albatros</strong>, il est magnifique dans le ciel de la poésie, mais maladroit parmi les hommes.'],
      ['Quel contraste le poème met-il en valeur ?', 'la grandeur dans le ciel, la maladresse sur le pont', ['le jour et la nuit', 'l\'été et l\'hiver'], 'Rois de l\'azur, mais « maladroits et honteux » sur les planches : c\'est une <strong>antithèse</strong>.'],
      ['Que représentent les marins qui se moquent ?', 'la foule qui ne comprend pas le poète', ['les amis du poète', 'les ennemis de l\'albatros dans la nature'], 'Les « huées » des marins, c\'est <strong>la foule</strong> qui se moque de ce qu\'elle ne comprend pas.'],
    ] },
  ],
};
/* ============================================================
   MNEMOTEXTES — LIRE ET COMPRENDRE
   Les fabricants de questions (GEN) : comprendre, genre, registre, reprises (CE), narrateur (CM),
   théâtre (6e – 5e), figures de style (4e – 3e). Le niveau vient de l'exercice choisi (currentGame.niv).
   Rappel : le GENRE = le contenu de l'histoire ; le REGISTRE = l'impression qu'elle laisse.
   ============================================================ */
const nivJeu = () => (typeof currentGame !== 'undefined' && currentGame && currentGame.niv) || 'ce';
const capTx = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);
/* une question à choix : la bonne réponse et deux ou trois mauvaises */
const qcm = (enonce, r, faux, e, o = {}) => ({ enonce, choix: shuffle([r, ...faux]).map((x) => ({ v: x, html: capTx(x) })), bonne: r, rep: r, explication: e, ...o });
/* le texte, présenté comme une page (les vers gardent leurs retours à la ligne) */
function txBloc(T) {
  const corps = T.vers ? T.texte.split('\n').map((l) => (l.trim() ? `<span class="tx-vers">${l}</span>` : '<span class="tx-blanc"></span>')).join('') : T.texte.split('\n').map((p) => `<span class="tx-par">${p}</span>`).join('');
  return `<div class="tx-texte${T.vers ? ' tx-poeme' : ''}"><p class="tx-titre">${T.titre}</p><div class="tx-corps">${corps}</div><p class="tx-source">${T.source}</p></div>`;
}
/* tire une question pas encore posée dans la partie (les doublons sont aussi évités par le moteur) */
const piocher = (L) => pick(L);

GEN.comprendre = () => {
  const T = pick(TEXTES[nivJeu()]);
  const [q, r, f, e] = pick(T.q);
  return qcm(`${txBloc(T)}<p class="tx-question">${q}</p>`, r, f, e, { voix: q, notion: 'Comprendre un texte' });
};

/* ---------- LE GENRE : ce que raconte le texte ---------- */
const GENRES = {
  ce: { choix: ['un conte', 'une fable', 'un poème', 'un documentaire', 'une pièce de théâtre', 'une lettre'], items: [
    ['Il était une fois une princesse qui vivait dans un château de glace. Une méchante fée lui jeta un sort : elle dormirait cent ans…', 'un conte', '« Il était une fois », une princesse, une fée, un sort : c\'est un <strong>conte</strong>, une histoire merveilleuse.'],
    ['Un lièvre se moquait d\'une tortue : « Tu es si lente ! » La tortue le défia à la course… et gagna. Rien ne sert de courir ; il faut partir à point.', 'une fable', 'Des animaux qui parlent, une courte histoire et une leçon à la fin, la <strong>morale</strong> : c\'est une <strong>fable</strong>.'],
    ['Le petit chat dort au soleil,<br>Il fait un rêve de merveille ;<br>Il voit des souris par milliers<br>Danser autour de l\'encrier.', 'un poème', 'Des lignes courtes, les <strong>vers</strong>, qui riment (soleil/merveille, milliers/encrier) : c\'est un <strong>poème</strong>.'],
    ['Les abeilles vivent dans une ruche. Une seule reine pond les œufs ; les ouvrières fabriquent le miel avec le nectar des fleurs.', 'un documentaire', 'Pas d\'histoire inventée : le texte <strong>explique</strong> comment vivent les abeilles. C\'est un <strong>documentaire</strong>.'],
    ['LE ROI. — Qui frappe à ma porte ?<br>LE BERGER, <em>en tremblant</em>. — C\'est moi, Majesté. J\'ai retrouvé votre couronne.', 'une pièce de théâtre', 'Des noms de personnages devant ce qu\'ils disent, une indication en italique pour l\'acteur : c\'est une <strong>pièce de théâtre</strong>, écrite pour être jouée.'],
    ['Cher Papi,<br>Je suis bien arrivé à la mer. Hier, j\'ai pêché un crabe ! Je t\'embrasse très fort.<br>Ton petit-fils, Jules', 'une lettre', 'On écrit à quelqu\'un (« Cher Papi »), on donne des nouvelles, on signe à la fin : c\'est une <strong>lettre</strong>.'],
    ['Il était une fois un ogre qui mangeait les petits enfants. Un jour, sept frères se perdirent dans la forêt et arrivèrent chez lui…', 'un conte', 'Un ogre, des enfants perdus dans la forêt, « Il était une fois » : c\'est un <strong>conte</strong>.'],
    ['La Cigale, ayant chanté tout l\'été, se trouva fort dépourvue quand la bise fut venue…', 'une fable', 'C\'est le début d\'une <strong>fable</strong> de La Fontaine : des animaux, une petite histoire, et bientôt une morale.'],
    ['Le loup gris vit en meute. Il peut parcourir plus de quarante kilomètres en une nuit pour chasser.', 'un documentaire', 'Le texte donne des informations vraies sur le loup : c\'est un <strong>documentaire</strong>. Dans un conte, le loup parlerait !'],
    ['Il pleut sur la ville,<br>Il pleut sur les toits,<br>Et la petite pluie<br>Chante pour toi.', 'un poème', 'Des vers courts, des répétitions (« Il pleut »), une musique : c\'est un <strong>poème</strong>.'],
  ] },
  cm: { choix: ['un conte', 'une fable', 'un mythe', 'un récit d\'aventure', 'un récit policier', 'une pièce de théâtre', 'un poème', 'un récit de science-fiction'], items: [
    ['Zeus, le roi des dieux, régnait sur l\'Olympe. Un jour, Prométhée lui vola le feu pour l\'offrir aux hommes…', 'un mythe', 'Des dieux de l\'Antiquité, une histoire qui explique l\'origine des choses (ici, le feu) : c\'est un <strong>mythe</strong>.'],
    ['Le navire s\'éloignait des côtes. Devant nous, l\'océan inconnu ; derrière, la civilisation. Nous partions à la recherche de l\'île au trésor.', 'un récit d\'aventure', 'Un voyage, l\'inconnu, un trésor à trouver : c\'est un <strong>récit d\'aventure</strong>.'],
    ['L\'inspecteur se pencha sur le corps. Pas de trace de lutte, la porte fermée de l\'intérieur… Qui avait pu entrer ?', 'un récit policier', 'Un inspecteur, un crime, une énigme à résoudre : c\'est un <strong>récit policier</strong>. Le policier est un genre, puisqu\'il est lié à un type d\'histoire : l\'enquête.'],
    ['En l\'an 3020, la fusée quitta la Terre pour la planète Kepler. À bord, les robots veillaient sur les passagers endormis.', 'un récit de science-fiction', 'Le futur, une fusée, des robots, une planète lointaine : c\'est un <strong>récit de science-fiction</strong>, qui imagine ce que la science pourrait rendre possible.'],
    ['Il était une fois un meunier qui ne laissa pour tout héritage à son plus jeune fils qu\'un chat. Mais ce chat savait parler…', 'un conte', '« Il était une fois », un chat qui parle (le Chat botté) : c\'est un <strong>conte</strong>.'],
    ['ARGAN. — Toinette !<br>TOINETTE, <em>entrant</em>. — Me voilà, me voilà, Monsieur.', 'une pièce de théâtre', 'Des noms de personnages en majuscules, des répliques, une didascalie en italique : c\'est du <strong>théâtre</strong>.'],
    ['Le Lion, terreur des forêts, chargé d\'ans et pleurant son antique prouesse… La morale : quand on est faible, chacun vous attaque.', 'une fable', 'Des animaux qui représentent les hommes, et une <strong>morale</strong> : c\'est une <strong>fable</strong>.'],
    ['Héraclès dut accomplir douze travaux : tuer le lion de Némée, l\'hydre de Lerne aux têtes qui repoussaient…', 'un mythe', 'Un héros grec, fils de Zeus, et ses exploits légendaires : c\'est un <strong>mythe</strong>.'],
    ['Le ciel est, par-dessus le toit,<br>Si bleu, si calme !<br>Un arbre, par-dessus le toit,<br>Berce sa palme.', 'un poème', 'Des vers, des rimes, des répétitions : c\'est un <strong>poème</strong> (de Paul Verlaine).'],
    ['Le détective examina la tasse de thé : une odeur d\'amande amère. « Du poison, murmura-t-il. Et seul le jardinier avait la clé. »', 'un récit policier', 'Un détective, un indice, un suspect : c\'est un <strong>récit policier</strong>.'],
  ] },
  65: { choix: ['une épopée', 'un roman de chevalerie', 'une comédie', 'une fable', 'un conte', 'un poème lyrique', 'un récit fantastique', 'un récit d\'aventure'], items: [
    ['Chante, déesse, la colère d\'Achille, fils de Pélée, colère funeste qui causa tant de maux aux Grecs…', 'une épopée', 'Un long poème qui invoque une déesse et chante les exploits et les malheurs d\'un héros de la guerre de Troie : c\'est une <strong>épopée</strong> (l\'Iliade).'],
    ['Le chevalier Lancelot traversa le pont de l\'épée, tranchant comme une lame, pour délivrer la reine Guenièvre.', 'un roman de chevalerie', 'Un chevalier, une épreuve, une reine à délivrer, le Moyen Âge : c\'est un <strong>roman de chevalerie</strong> (Chrétien de Troyes).'],
    ['SGANARELLE. — Ah ! Monsieur, voilà qui est bien parlé. Mais je ne suis pas médecin !<br>VALÈRE. — Vous l\'êtes, vous dis-je ! Et on vous battra jusqu\'à ce que vous l\'avouiez.', 'une comédie', 'Une pièce de théâtre avec des quiproquos et des coups de bâton, qui fait rire et finit bien : c\'est une <strong>comédie</strong> (Molière).'],
    ['Je suis triste ce soir ; le vent pleure à ma porte,<br>Et je pense à celle qui ne reviendra plus.', 'un poème lyrique', 'Un « je » qui exprime ses sentiments, en vers : c\'est un <strong>poème lyrique</strong>.'],
    ['La nuit, dans la vieille maison, j\'entendis des pas au grenier. Pourtant, j\'habitais seul. Rêvais-je ? Devenais-je fou ?', 'un récit fantastique', 'Un événement étrange dans le monde réel, et le narrateur qui hésite entre folie et surnaturel : c\'est un <strong>récit fantastique</strong>.'],
    ['Robinson regarda autour de lui : la mer de tous côtés. Il était seul sur une île déserte, sans arme ni nourriture.', 'un récit d\'aventure', 'Un naufragé, une île déserte, la survie : c\'est un <strong>récit d\'aventure</strong>.'],
    ['Ulysse et ses compagnons arrivèrent dans l\'île du Cyclope, géant à l\'œil unique, fils de Poséidon.', 'une épopée', 'Un héros, un monstre, les dieux : c\'est un épisode d\'<strong>épopée</strong> (l\'Odyssée).'],
    ['Perceval, jeune garçon élevé dans la forêt, vit passer cinq chevaliers aux armures étincelantes et les prit pour des anges.', 'un roman de chevalerie', 'Des chevaliers, un jeune héros qui va devenir chevalier : c\'est un <strong>roman de chevalerie</strong>.'],
    ['Il était une fois une jeune fille que sa marâtre faisait travailler du matin au soir ; on l\'appelait Cendrillon.', 'un conte', '« Il était une fois », une méchante belle-mère, une héroïne malheureuse que la magie va sauver : c\'est un <strong>conte</strong>.'],
    ['Le chêne un jour dit au roseau : « Vous avez bien sujet d\'accuser la nature… » Le vent souffla : le chêne fut déraciné, le roseau plia et ne rompit pas.', 'une fable', 'Des plantes qui parlent et une leçon sur l\'orgueil : c\'est une <strong>fable</strong>.'],
  ] },
  43: { choix: ['une nouvelle réaliste', 'une nouvelle fantastique', 'une tragédie', 'une autobiographie', 'un roman d\'anticipation', 'un récit policier', 'un sonnet', 'une comédie'], items: [
    ['Mme Loisel était de ces jolies filles nées, comme par une erreur du destin, dans une famille d\'employés. Elle souffrait de la pauvreté de son logement, de la misère des murs.', 'une nouvelle réaliste', 'Une femme ordinaire, la vie modeste d\'une famille d\'employés, des détails vrais : c\'est une <strong>nouvelle réaliste</strong> (La Parure, Maupassant).'],
    ['Quelqu\'un avait bu l\'eau de ma carafe pendant que je dormais. J\'avais fermé ma porte à clé. Était-ce moi ? Était-ce un autre ? Je sentais que je devenais fou.', 'une nouvelle fantastique', 'Un fait inexplicable, et le narrateur qui hésite entre la folie et un être invisible : c\'est une <strong>nouvelle fantastique</strong> (Le Horla).'],
    ['Je suis né à Paris, en 1905. Mon père est mort quand j\'avais quinze mois ; ma mère est retournée vivre chez ses parents.', 'une autobiographie', 'L\'auteur raconte sa propre vie, à la première personne, depuis sa naissance : c\'est une <strong>autobiographie</strong>.'],
    ['RODRIGUE. — Ô cruel souvenir de ma gloire passée !<br>Si je venge mon père, je perds celle que j\'aime ; si je ne le venge pas, je perds l\'honneur.', 'une tragédie', 'Un héros pris entre deux devoirs impossibles à concilier : c\'est une pièce <strong>tragique</strong>, une <strong>tragédie</strong> (ici, le dilemme du Cid de Corneille, résumé).'],
    ['En 2440, les villes n\'avaient plus de pauvres ; les machines travaillaient à la place des hommes, et chacun lisait le journal sur un écran lumineux.', 'un roman d\'anticipation', 'Le récit imagine le futur de la société : c\'est un roman d\'<strong>anticipation</strong>, cousin de la science-fiction.'],
    ['Holmes examina la canne : « Son propriétaire est un médecin de campagne, gaucher, qui possède un chien. » Watson n\'en revenait pas.', 'un récit policier', 'Un détective qui déduit tout de petits indices : c\'est un <strong>récit policier</strong>. Le policier est un genre, pas un registre !'],
    ['Quatorze vers : deux quatrains, deux tercets, et une chute qui frappe le lecteur.', 'un sonnet', 'Deux strophes de quatre vers et deux de trois vers : c\'est la forme du <strong>sonnet</strong>.'],
    ['La nuit, la statue de bronze descendit de son socle et marcha jusqu\'à la chambre du jeune homme. Au matin, on le trouva mort, une marque de doigts sur la poitrine.', 'une nouvelle fantastique', 'Une statue qui s\'anime peut-être, une mort inexplicable : c\'est une <strong>nouvelle fantastique</strong> (La Vénus d\'Ille, Mérimée).'],
    ['Gervaise attendait Lantier jusqu\'à deux heures du matin, dans la chambre étroite de l\'hôtel, au-dessus du boulevard où passaient les ouvriers.', 'une nouvelle réaliste', 'Des ouvriers, un hôtel modeste, une attente précise : c\'est un récit <strong>réaliste</strong> (Zola parle même de naturalisme).'],
    ['ALCESTE. — Je veux qu\'on soit sincère, et qu\'en homme d\'honneur, on ne lâche aucun mot qui ne parte du cœur.<br>PHILINTE. — Mais quand on vous embrasse, il faut bien rendre la pareille…', 'une comédie', 'Des personnages qui débattent, un caractère excessif dont on sourit : c\'est une <strong>comédie</strong> (Le Misanthrope, Molière).'],
  ] },
};
GEN.genre = () => {
  const G = GENRES[nivJeu()], [t, r, e] = pick(G.items);
  const faux = shuffle(G.choix.filter((x) => x !== r)).slice(0, 3);
  return qcm(`<div class="tx-texte tx-court">${t}</div><p class="tx-question">À quel <strong>genre</strong> appartient ce texte ?</p>`, r, faux, e, { voix: 'À quel genre appartient ce texte ?', notion: 'Le genre' });
};

/* ---------- LE REGISTRE : l'impression que laisse le texte ---------- */
const REGISTRES = {
  ce: { choix: ['drôle (registre comique)', 'triste', 'qui fait peur', 'qui émerveille (registre merveilleux)'], items: [
    ['Le roi voulut s\'asseoir sur son trône, mais le chat avait pris sa place. Le roi s\'assit… sur le chat ! « Miaou ! » cria le chat, et le roi sauta jusqu\'au plafond.', 'drôle (registre comique)', 'Le roi assis sur le chat, qui saute jusqu\'au plafond : c\'est fait pour faire rire. Le registre est <strong>comique</strong>.'],
    ['Le petit chien attendit son maître devant la porte. Il attendit le soir, puis la nuit. Mais son maître ne revint jamais.', 'triste', 'Le chien seul qui attend un maître qui ne reviendra pas : le texte rend <strong>triste</strong>.'],
    ['Dans la forêt noire, quelque chose craqua derrière lui. Deux yeux jaunes brillaient entre les arbres. Le loup approchait.', 'qui fait peur', 'La nuit, la forêt, les yeux jaunes, le loup qui approche : le texte <strong>fait peur</strong>.'],
    ['La fée toucha la citrouille de sa baguette, et la citrouille se changea en un magnifique carrosse doré, tiré par six chevaux blancs.', 'qui émerveille (registre merveilleux)', 'Une fée, de la magie, un carrosse doré : le texte <strong>émerveille</strong>. C\'est le registre <strong>merveilleux</strong>.'],
    ['Le clown voulut saluer, glissa sur une peau de banane, fit trois culbutes et atterrit dans le seau d\'eau.', 'drôle (registre comique)', 'Les chutes du clown sont faites pour faire rire : registre <strong>comique</strong>.'],
    ['L\'oiseau blessé ne pouvait plus voler. Ses amis partirent vers le sud, et il resta seul dans le froid.', 'triste', 'L\'oiseau seul, abandonné dans le froid : le texte rend <strong>triste</strong>.'],
    ['La porte du grenier grinça toute seule. Une voix murmura dans le noir : « Qui ose entrer chez moi ? »', 'qui fait peur', 'Une porte qui s\'ouvre seule, une voix dans le noir : le texte <strong>fait peur</strong>.'],
    ['Au fond du lac vivait une sirène aux cheveux d\'argent. Quand elle chantait, les poissons dansaient et les fleurs s\'ouvraient.', 'qui émerveille (registre merveilleux)', 'Une sirène, une musique magique : le texte <strong>émerveille</strong>.'],
  ] },
  cm: { choix: ['comique', 'pathétique', 'dramatique', 'merveilleux'], items: [
    ['Monsieur Dupont chercha ses lunettes partout : sous le lit, dans le frigo, dans la niche du chien. Elles étaient sur son nez.', 'comique', 'Chercher partout des lunettes qu\'on a sur le nez : c\'est fait pour faire rire. Registre <strong>comique</strong>.'],
    ['La petite marchande d\'allumettes grelottait dans la neige. Personne ne lui avait rien acheté de la journée, et elle n\'osait pas rentrer chez elle.', 'pathétique', 'L\'enfant pauvre, seule dans le froid : le texte cherche à émouvoir, à faire pitié. Registre <strong>pathétique</strong>.'],
    ['La corde craqua. Le grimpeur glissa, se rattrapa d\'une main à une racine. Sous lui, cent mètres de vide. La racine commençait à céder…', 'dramatique', 'Un danger, une tension qui monte : on a peur pour le personnage. Registre <strong>dramatique</strong>.'],
    ['Le génie sortit de la lampe dans un nuage d\'or : « Maître, fais trois vœux, et ils seront exaucés ! »', 'merveilleux', 'Un génie, une lampe magique, des vœux : le texte émerveille par la magie. Registre <strong>merveilleux</strong>.'],
    ['Le commissaire, très fier de lui, arrêta le coupable… qui était son propre reflet dans le miroir.', 'comique', 'Le commissaire qui arrête son reflet : on rit. C\'est un récit policier (genre) au registre <strong>comique</strong>.'],
    ['Le vieux cheval, qui avait travaillé toute sa vie, fut vendu à la ferme voisine. Il regarda longtemps son pré, avant qu\'on l\'emmène.', 'pathétique', 'Le vieux cheval qui quitte son pré : on a pitié de lui. Registre <strong>pathétique</strong>.'],
    ['Le feu gagnait l\'étage. Derrière la porte bloquée, on entendait les cris des enfants. Les pompiers n\'arrivaient toujours pas.', 'dramatique', 'Un incendie, des enfants en danger, l\'attente : la tension est forte. Registre <strong>dramatique</strong>.'],
    ['Quand la princesse posa le pied sur le pont de cristal, mille étoiles s\'allumèrent sous ses pas.', 'merveilleux', 'Un pont de cristal, des étoiles qui s\'allument : c\'est magique. Registre <strong>merveilleux</strong>.'],
  ] },
  65: { choix: ['comique', 'pathétique', 'épique', 'lyrique', 'merveilleux'], items: [
    ['Seul contre cent guerriers, Roland frappait de sa bonne épée Durendal ; à chaque coup, dix ennemis tombaient.', 'épique', 'Un héros seul contre cent, des exploits grandis jusqu\'à l\'exagération : c\'est le registre <strong>épique</strong>.'],
    ['Ô mon amour perdu, chaque soir je t\'attends, et le vent qui soupire a la voix de ton nom.', 'lyrique', 'Un « je » qui exprime son amour et son chagrin, avec musique : c\'est le registre <strong>lyrique</strong>.'],
    ['L\'enfant mourait de faim dans la mansarde glacée ; sa mère n\'avait plus rien à lui donner que ses larmes.', 'pathétique', 'L\'enfant affamé, la mère impuissante : le texte cherche à faire pitié. Registre <strong>pathétique</strong>.'],
    ['Le médecin prit le pouls de Géronte… à son propre bras. « Hum ! dit-il, votre fille est bien malade. »', 'comique', 'Un médecin ridicule qui se trompe de bras : on rit. Registre <strong>comique</strong>, comme dans les comédies de Molière.'],
    ['La fée Mélusine déploya ses ailes et s\'envola par la fenêtre, laissant derrière elle un parfum de rose.', 'merveilleux', 'Une fée, la magie acceptée comme normale : registre <strong>merveilleux</strong>.'],
    ['Ulysse banda l\'arc que nul prétendant n\'avait pu tendre, et sa flèche traversa les douze haches.', 'épique', 'Le héros qui réussit l\'exploit impossible : registre <strong>épique</strong>.'],
    ['Mignonne, allons voir si la rose, qui ce matin avait déclose sa robe de pourpre au soleil…', 'lyrique', 'Le poète s\'adresse à celle qu\'il aime et exprime ses sentiments sur le temps qui passe : registre <strong>lyrique</strong> (Ronsard).'],
    ['Le vieux soldat revint au village après vingt ans de guerre. Personne ne le reconnut, pas même sa fille.', 'pathétique', 'Le vieil homme que personne ne reconnaît : on a pitié de lui. Registre <strong>pathétique</strong>.'],
  ] },
  43: { choix: ['tragique', 'pathétique', 'lyrique', 'épique', 'satirique', 'polémique', 'comique'], items: [
    ['Phèdre le savait : cet amour la condamnait. Les dieux l\'avaient voulu, et rien ne pourrait la sauver de son destin.', 'tragique', 'L\'héroïne sait qu\'elle ne peut échapper à son destin voulu par les dieux : c\'est le registre <strong>tragique</strong>.'],
    ['Les médecins de la cour, en robe noire et chapeau pointu, parlaient latin pour cacher qu\'ils ne savaient rien ; et le malade mourait guéri, selon les règles.', 'satirique', 'L\'auteur se moque des médecins pour critiquer leur ignorance : c\'est le registre <strong>satirique</strong>.'],
    ['J\'accuse le général Mercier de s\'être rendu complice d\'une des plus grandes iniquités du siècle !', 'polémique', 'L\'auteur attaque violemment, nommément, pour combattre une injustice : c\'est le registre <strong>polémique</strong> (Zola, « J\'accuse… ! », 1898).'],
    ['Ô souvenirs ! printemps ! aurore ! Doux rayon triste et réchauffant ! Quand elle était petite encore, que sa sœur était tout enfant…', 'lyrique', 'Le poète exprime son émotion, ses souvenirs, avec des exclamations : registre <strong>lyrique</strong> (Hugo).'],
    ['La mère, à genoux près du petit lit vide, serrait encore le jouet de son enfant mort.', 'pathétique', 'La douleur de la mère est montrée pour émouvoir le lecteur : registre <strong>pathétique</strong>.'],
    ['Les soldats de l\'an II, pieds nus, sans pain, sourds aux lâches alarmes, allaient, superbes, vers la gloire.', 'épique', 'Des soldats grandis en héros, une foule en marche vers la gloire : registre <strong>épique</strong>.'],
    ['Œdipe chercha le meurtrier du roi pour sauver Thèbes ; il découvrit que c\'était lui-même, et que l\'oracle s\'était accompli.', 'tragique', 'Plus le héros cherche à échapper à l\'oracle, plus il l\'accomplit : c\'est le registre <strong>tragique</strong>.'],
    ['Monsieur Jourdain apprit avec joie qu\'il faisait de la prose depuis plus de quarante ans sans le savoir.', 'comique', 'Le bourgeois naïf qui s\'émerveille de faire de la prose : on rit de lui. Registre <strong>comique</strong> (Molière).'],
  ] },
};
GEN.registre = () => {
  const R = REGISTRES[nivJeu()], [t, r, e] = pick(R.items);
  const faux = shuffle(R.choix.filter((x) => x !== r)).slice(0, 3);
  const q = nivJeu() === 'ce' ? 'Quelle <strong>impression</strong> laisse ce texte ?' : 'Quel est le <strong>registre</strong> de ce texte ?';
  return qcm(`<div class="tx-texte tx-court">${t}</div><p class="tx-question">${q}</p>`, r, faux, e, { voix: q.replace(/<[^>]+>/g, ''), notion: 'Le registre' });
};

/* ---------- CE : qui est « il » ? (les reprises) ---------- */
const REPRISES = [
  ['Le petit ours sortit de sa grotte. <strong>Il</strong> avait très faim après son long sommeil.', 'il', 'le petit ours', ['la grotte', 'le sommeil'], '« Il » remplace <strong>le petit ours</strong> : c\'est lui qui avait faim après l\'hiver.'],
  ['Léa a perdu son chat. <strong>Elle</strong> le cherche partout dans le quartier.', 'elle', 'Léa', ['le chat', 'le quartier'], '« Elle » remplace <strong>Léa</strong> : c\'est Léa qui cherche son chat.'],
  ['Léa a perdu son chat. Elle <strong>le</strong> cherche partout dans le quartier.', 'le', 'le chat', ['Léa', 'le quartier'], '« Le », devant le verbe, remplace <strong>le chat</strong> : c\'est le chat que Léa cherche.'],
  ['Le loup aperçut le Petit Chaperon rouge. <strong>La fillette</strong> ne se méfiait pas.', 'la fillette', 'le Petit Chaperon rouge', ['le loup', 'la mère-grand'], '« La fillette » est une autre façon de nommer <strong>le Petit Chaperon rouge</strong>.'],
  ['Tom et Nina jouaient au ballon. Soudain, <strong>ils</strong> entendirent un bruit de verre cassé.', 'ils', 'Tom et Nina', ['les voisins', 'le ballon et la vitre'], '« Ils » remplace <strong>Tom et Nina</strong> : ce sont eux qui entendent le bruit.'],
  ['Le renard s\'approcha du poulailler. <strong>Le rusé animal</strong> attendait que le fermier s\'endorme.', 'le rusé animal', 'le renard', ['le fermier', 'le poulailler'], '« Le rusé animal » désigne <strong>le renard</strong> : on évite de répéter son nom.'],
  ['La reine regarda son miroir. « Miroir, dis-moi qui est la plus belle », <strong>lui</strong> demanda-t-elle.', 'lui', 'le miroir', ['la reine', 'Blanche-Neige'], '« Lui » remplace <strong>le miroir</strong> : c\'est au miroir que la reine pose la question.'],
  ['Mamie a fait un gâteau au chocolat. Les enfants <strong>l\'</strong>ont mangé en cinq minutes !', 'l\'', 'le gâteau', ['Mamie', 'le chocolat'], '« L\' » remplace <strong>le gâteau</strong> : c\'est le gâteau que les enfants ont mangé.'],
  ['Le chevalier monta sur son cheval. <strong>Le jeune homme</strong> partit combattre le dragon.', 'le jeune homme', 'le chevalier', ['le cheval', 'le dragon'], '« Le jeune homme » désigne <strong>le chevalier</strong>.'],
  ['Les oiseaux construisent leur nid. <strong>Ils</strong> y pondront bientôt leurs œufs.', 'ils', 'les oiseaux', ['les œufs', 'les nids'], '« Ils » remplace <strong>les oiseaux</strong> : ce sont eux qui pondront.'],
];
GEN.reprises = () => {
  const [t, mot, r, faux, e] = pick(REPRISES);
  return qcm(`<div class="tx-texte tx-court">${t}</div><p class="tx-question">Qui est désigné par « ${mot} » ?</p>`, r, faux, e, { voix: `Qui est désigné par ${mot} ?`, notion: 'Les reprises' });
};

/* ---------- CM : qui raconte ? ---------- */
const NARRATEURS = [
  ['Je n\'oublierai jamais ce jour d\'été où j\'ai trouvé la vieille carte dans le grenier de mon grand-père.', 'un narrateur personnage, qui dit « je »', ['un narrateur extérieur, qui dit « il »', 'il n\'y a pas de narrateur'], 'Le narrateur dit « <strong>je</strong> » et vit l\'histoire : c\'est un <strong>narrateur personnage</strong>, le récit est à la première personne.'],
  ['Le jeune garçon trouva une vieille carte dans le grenier de son grand-père. Il la déplia avec précaution.', 'un narrateur extérieur, qui dit « il »', ['un narrateur personnage, qui dit « je »', 'c\'est le grand-père qui raconte'], 'Le narrateur raconte l\'histoire d\'un autre (« <strong>il</strong> ») sans y participer : récit à la troisième personne.'],
  ['Nous avons marché toute la nuit. Au matin, nous avons aperçu les tours du château.', 'un narrateur personnage, qui dit « nous »', ['un narrateur extérieur', 'le château'], 'Avec « <strong>nous</strong> », le narrateur fait partie du groupe : il est personnage de l\'histoire.'],
  ['Robinson Crusoé a écrit son histoire. Mais qui l\'a vraiment écrite ?', 'l\'auteur, Daniel Defoe ; Robinson est le narrateur', ['Robinson lui-même, qui a existé', 'personne'], 'Il ne faut pas confondre : <strong>l\'auteur</strong> (Daniel Defoe) a écrit le livre ; <strong>le narrateur</strong> (Robinson) raconte l\'histoire.'],
  ['« Viens ici ! » cria le capitaine. Le mousse accourut en tremblant.', 'un narrateur extérieur, qui rapporte les paroles', ['le capitaine', 'le mousse'], 'Le narrateur rapporte ce que dit le capitaine et ce que fait le mousse, sans être dans l\'histoire : narrateur <strong>extérieur</strong>.'],
  ['Moi, Poil de Carotte, je n\'ai jamais été le préféré de ma mère.', 'un narrateur personnage, qui dit « je »', ['un narrateur extérieur', 'la mère'], '« <strong>Moi</strong>, je » : le personnage raconte lui-même son histoire.'],
  ['Dans « Le Petit Prince », qui raconte : l\'aviateur ou le petit prince ?', 'l\'aviateur, qui dit « je »', ['le petit prince', 'le renard'], 'C\'est <strong>l\'aviateur</strong> qui raconte, à la première personne, sa rencontre avec le petit prince.'],
  ['Il était une fois un roi et une reine qui étaient si fâchés de n\'avoir point d\'enfants…', 'un narrateur extérieur, qui dit « il »', ['la reine', 'le roi'], 'Dans les contes, le narrateur est le plus souvent <strong>extérieur</strong> : il raconte l\'histoire des autres.'],
];
GEN.narrateur = () => {
  const [t, r, f, e] = pick(NARRATEURS);
  return qcm(`<div class="tx-texte tx-court">${t}</div><p class="tx-question">Qui raconte ?</p>`, r, f, e, { voix: 'Qui raconte ?', notion: 'Le narrateur' });
};

/* ---------- 6e – 5e : le théâtre ---------- */
const THEATRE = [
  ['HARPAGON, <em>à part</em>. — Il me semble qu\'il me regarde la bourse…', 'un aparté', ['un monologue', 'une tirade'], '« <em>À part</em> » : Harpagon parle pour le public, l\'autre personnage n\'est pas censé l\'entendre. C\'est un <strong>aparté</strong>.'],
  ['<em>(Il entre en courant, un bâton à la main.)</em>', 'une didascalie', ['une réplique', 'un aparté'], 'En italique, entre parenthèses : c\'est une <strong>didascalie</strong>, une indication de mise en scène pour l\'acteur.'],
  ['Un personnage, seul en scène, parle à voix haute pour exprimer ce qu\'il pense.', 'un monologue', ['un dialogue', 'un aparté'], 'Un personnage seul qui parle : c\'est un <strong>monologue</strong>.'],
  ['Un personnage parle longuement, sans être interrompu, devant les autres personnages.', 'une tirade', ['une stichomythie', 'une didascalie'], 'Une longue réplique, devant d\'autres personnages : c\'est une <strong>tirade</strong>.'],
  ['Une pièce de théâtre qui fait rire, avec des personnages ordinaires, et qui finit bien.', 'une comédie', ['une tragédie', 'une épopée'], 'Elle fait rire et finit bien : c\'est une <strong>comédie</strong> (Molière en a écrit beaucoup).'],
  ['Une pièce de théâtre dont les héros, souvent des rois, sont écrasés par le destin, et qui finit mal.', 'une tragédie', ['une comédie', 'une farce'], 'Des héros nobles, un destin inévitable, une fin malheureuse : c\'est une <strong>tragédie</strong> (Racine, Corneille).'],
  ['Les grandes parties d\'une pièce de théâtre s\'appellent…', 'des actes', ['des chapitres', 'des strophes'], 'Une pièce est divisée en <strong>actes</strong>, eux-mêmes divisés en <strong>scènes</strong>.'],
  ['Chaque fois qu\'un personnage entre ou sort, on change de…', 'scène', ['acte', 'chapitre'], 'On change de <strong>scène</strong> à chaque entrée ou sortie d\'un personnage.'],
  ['SGANARELLE. — Je ne suis pas médecin.<br>VALÈRE. — Vous l\'êtes.<br>SGANARELLE. — Je ne le suis pas.<br>VALÈRE. — Vous l\'êtes !', 'une stichomythie, des répliques très courtes qui s\'enchaînent', ['une tirade', 'un monologue'], 'Des répliques très courtes, du tac au tac : c\'est une <strong>stichomythie</strong>. Ici, elle fait rire.'],
  ['Ce que dit un personnage, d\'une seule traite, au théâtre, s\'appelle…', 'une réplique', ['une didascalie', 'un vers'], 'Chaque prise de parole d\'un personnage est une <strong>réplique</strong>.'],
];
GEN.theatre = () => {
  const [t, r, f, e] = pick(THEATRE);
  const q = /^[A-ZÉ]{3,}|^</.test(t) ? 'Comment appelle-t-on ce passage ?' : 'De quoi s\'agit-il ?';
  return qcm(`<div class="tx-texte tx-court">${t}</div><p class="tx-question">${q}</p>`, r, f, e, { voix: q, notion: 'Le théâtre' });
};

/* ---------- 4e – 3e : les figures de style ---------- */
const FIGURES = [
  ['Ses yeux brillaient comme deux étoiles.', 'une comparaison', 'Deux éléments rapprochés par un outil de comparaison, « <strong>comme</strong> » : c\'est une <strong>comparaison</strong>.'],
  ['Ses yeux étaient deux étoiles.', 'une métaphore', 'Les yeux sont assimilés aux étoiles <strong>sans outil de comparaison</strong> : c\'est une <strong>métaphore</strong>.'],
  ['Le vent hurlait sa colère contre les volets.', 'une personnification', 'Le vent « hurle sa colère » comme une personne : c\'est une <strong>personnification</strong>.'],
  ['Je te l\'ai dit mille fois !', 'une hyperbole', '« Mille fois » est une <strong>exagération</strong> : c\'est une <strong>hyperbole</strong>.'],
  ['Paris ! Paris outragé ! Paris brisé ! Paris martyrisé ! mais Paris libéré !', 'une anaphore', 'Le même mot, « <strong>Paris</strong> », est répété en début de chaque groupe : c\'est une <strong>anaphore</strong> (de Gaulle, 1944).'],
  ['Il est si petit et pourtant si grand.', 'une antithèse', 'Deux idées opposées, petit et grand, sont rapprochées : c\'est une <strong>antithèse</strong>.'],
  ['Le Poète est semblable au prince des nuées.', 'une comparaison', '« <strong>Semblable à</strong> » est un outil de comparaison : c\'est une <strong>comparaison</strong> (Baudelaire).'],
  ['Il est rusé comme un vieux renard.', 'une comparaison', 'Avec « <strong>comme</strong> », l\'homme est comparé au renard, l\'animal rusé des fables : c\'est une <strong>comparaison</strong>.'],
  ['La rivière chante dans le trou de verdure.', 'une personnification', 'La rivière « chante » comme une personne : c\'est une <strong>personnification</strong>.'],
  ['Je meurs de soif.', 'une hyperbole', 'On ne meurt pas vraiment : c\'est une <strong>exagération</strong>, une <strong>hyperbole</strong>.'],
  ['Cette obscure clarté qui tombe des étoiles…', 'un oxymore', 'Deux mots contraires sont collés l\'un à l\'autre (« obscure » et « clarté ») : c\'est un <strong>oxymore</strong> (Corneille).'],
  ['La vie est un long fleuve tranquille.', 'une métaphore', 'La vie est assimilée à un fleuve, sans outil de comparaison : c\'est une <strong>métaphore</strong>.'],
];
const FIG_NOMS = ['une comparaison', 'une métaphore', 'une personnification', 'une hyperbole', 'une anaphore', 'une antithèse', 'un oxymore'];
GEN.figures = () => {
  const [t, r, e] = pick(FIGURES);
  const faux = shuffle(FIG_NOMS.filter((x) => x !== r)).slice(0, 3);
  return qcm(`<div class="tx-texte tx-court">« ${t} »</div><p class="tx-question">Quelle <strong>figure de style</strong> reconnais-tu ?</p>`, r, faux, e, { voix: `${t} Quelle figure de style reconnais-tu ?`, notion: 'Les figures de style' });
};
/* ============================================================
   MNEMOTEXTES — ÉCRIRE À LA MANIÈRE DU MODÈLE (écriture guidée, corrigée par l'application)
   ordre (CE, CM), maniere (tous niveaux), liens (CE), dialogue (CM), decrire et transformer (6e – 5e),
   argumenter et figuresEcrire (4e – 3e).
   ============================================================ */

/* ---------- remettre l'histoire dans l'ordre ---------- */
const HISTOIRES = {
  ce: [
    { t: 'La galette', p: ['Il était une fois une petite poule qui trouva des grains de blé.', 'Elle demanda à ses amis : « Qui veut m\'aider à les semer ? » Personne ne voulut.', 'Alors elle sema, récolta et fit cuire une belle galette toute seule.', 'Quand la galette fut prête, tous voulurent en manger ; mais la petite poule la mangea avec ses poussins.'] },
    { t: 'Le chaton perdu', p: ['Un matin, Tom trouva un chaton dans son jardin.', 'Le chaton miaulait : il avait perdu sa maman.', 'Tom chercha partout dans le quartier avec lui.', 'Enfin, derrière la boulangerie, la maman chatte attendait : le chaton courut vers elle.'] },
    { t: 'Le géant et le soleil', p: ['Il était une fois un géant qui vivait au sommet d\'une montagne.', 'Un jour, il décida d\'attraper le soleil pour l\'avoir rien qu\'à lui.', 'Il tendit le bras, mais le soleil lui brûla les doigts.', 'Depuis ce jour, le géant se contente de regarder le soleil se lever.'] },
    { t: 'La fusée en carton', p: ['Pendant les vacances, Inès construisit une fusée en carton.', 'Le soir, elle s\'installa dedans et ferma les yeux.', 'Elle rêva qu\'elle s\'envolait jusqu\'à la Lune et y rencontrait un petit lapin blanc.', 'Au matin, elle se réveilla dans sa fusée, avec un grand sourire.'] },
  ],
  cm: [
    { t: 'Le trésor du phare', p: ['Dans un petit port de Bretagne vivait un vieux gardien de phare, qui s\'ennuyait un peu.', 'Une nuit de tempête, il découvrit, sous une dalle du phare, une carte couverte d\'étranges signes.', 'Il suivit les indices de la carte : la grotte des mouettes, le rocher du chien, la vieille épave.', 'Au fond de l\'épave, il trouva enfin un coffre plein de lettres d\'amour, écrites par le premier gardien.', 'Depuis, il les lit chaque soir aux enfants du port, et ne s\'ennuie plus jamais.'] },
    { t: 'Le dragon qui avait peur', p: ['Dans une caverne vivait un dragon qui avait peur de tout, même de son ombre.', 'Un jour, les villageois vinrent lui demander de chasser un loup qui terrorisait leurs moutons.', 'Le dragon trembla, se cacha, s\'enfuit, puis revint, encouragé par une petite fille.', 'Face au loup, il éternua de peur : une flamme jaillit, et le loup s\'enfuit pour toujours.', 'Le dragon devint le héros du village, même s\'il a toujours un peu peur de son ombre.'] },
    { t: 'L\'horloge arrêtée', p: ['Au village, la grande horloge sonnait les heures depuis cent ans.', 'Un matin, elle s\'arrêta net, et plus personne ne savait l\'heure.', 'Le boulanger, l\'instituteur et le maire essayèrent de la réparer, sans succès.', 'Une petite horlogère venue de la ville découvrit qu\'un nid d\'hirondelles bloquait les rouages.', 'L\'horloge repartit, et les hirondelles s\'installèrent dans un nid tout neuf, juste à côté.'] },
  ],
};
const ETAPES_CM = ['la situation initiale', 'l\'élément perturbateur', 'les péripéties', 'l\'élément de résolution', 'la situation finale'];
const LETTRES = ['A', 'B', 'C', 'D', 'E'];
GEN.ordre = () => {
  const niv = nivJeu() === 'ce' ? 'ce' : 'cm', H = pick(HISTOIRES[niv]);
  if (niv === 'cm' && Math.random() < 0.55) {
    const k = rnd(0, 4);
    return qcm(`<div class="tx-texte tx-court"><p class="tx-titre">${H.t}</p>« ${H.p[k]} »</div><p class="tx-question">Dans le schéma du récit, cette phrase est…</p>`, ETAPES_CM[k], shuffle(ETAPES_CM.filter((x, i) => i !== k)).slice(0, 2),
      `C'est <strong>${ETAPES_CM[k]}</strong>. ${['On présente le personnage et le lieu, avant que tout bascule.', 'C\'est l\'événement qui vient tout bouleverser.', 'Ce sont les actions et les aventures du personnage.', 'C\'est l\'événement qui règle le problème.', 'C\'est la nouvelle situation, à la fin du récit.'][k]}`,
      { voix: `${H.p[k]} Dans le schéma du récit, cette phrase est…`, notion: 'Le schéma du récit' });
  }
  /* les phrases mélangées, à remettre dans l'ordre */
  const n = H.p.length, ordre = shuffle(H.p.map((x, i) => i)), lettreDe = {};
  ordre.forEach((iOrig, pos) => { lettreDe[iOrig] = LETTRES[pos]; });
  const bonne = H.p.map((x, i) => lettreDe[i]).join(' – ');
  const opts = new Set([bonne]);
  while (opts.size < 3) { const o = shuffle(H.p.map((x, i) => lettreDe[i])); if (o[0] !== lettreDe[0] || Math.random() < 0.3) opts.add(o.join(' – ')); }
  const liste = ordre.map((iOrig, pos) => `<span class="tx-par"><strong>${LETTRES[pos]}.</strong> ${H.p[iOrig]}</span>`).join('');
  return { enonce: `<div class="tx-texte"><p class="tx-titre">${H.t}</p><div class="tx-corps">${liste}</div></div><p class="tx-question">Dans quel ordre faut-il mettre les phrases ?</p>`,
    voix: 'Les phrases de l\'histoire sont mélangées. Dans quel ordre faut-il les mettre ?',
    choix: shuffle([...opts]).map((v) => ({ v, html: v })), bonne, rep: bonne, notion: 'L\'ordre du récit',
    explication: `Le bon ordre est <strong>${bonne}</strong> : ${niv === 'ce' ? 'le début présente le personnage, puis vient le problème, ce qu\'il fait, et enfin la fin de l\'histoire' : 'situation initiale, élément perturbateur, péripéties, résolution, situation finale'}. Les mots comme « un jour », « alors », « enfin » t'aident à retrouver l'ordre.` };
};

/* ---------- écrire à la manière du modèle : choisir la suite qui respecte le genre et le registre ---------- */
const MANIERES = {
  ce: [
    ['Tu écris un conte. Quelle est la meilleure première phrase ?', 'Il était une fois un petit lutin qui vivait sous un champignon.', ['Le lutin est un animal qui mange des feuilles.', 'Hier, j\'ai mangé une pizza avec mes copains.'], 'Un conte commence souvent par <strong>« Il était une fois »</strong> et présente un personnage merveilleux.'],
    ['Tu écris une fable. Quelle phrase peut être sa morale ?', 'Il ne faut pas se moquer des plus petits que soi.', ['Le renard mange des poules.', 'Il était une fois un renard.'], 'La <strong>morale</strong> est une leçon pour tout le monde, à la fin de la fable : « Il ne faut pas… ».'],
    ['Tu écris un conte. Quelle est la meilleure dernière phrase ?', 'Ils vécurent heureux et eurent beaucoup d\'enfants.', ['Il était une fois une princesse.', 'Le château mesure trente mètres de haut.'], 'Une formule de fin de conte : <strong>« Ils vécurent heureux… »</strong>.'],
    ['Tu écris un documentaire sur le chat. Quelle phrase convient ?', 'Le chat dort entre douze et seize heures par jour.', ['Le chat Pacha parlait aux étoiles.', 'Il était une fois un chat botté.'], 'Un documentaire donne des <strong>informations vraies</strong>, sans inventer.'],
    ['Tu écris un poème. Quel vers rime avec « Le soleil se lève sur la colline » ?', 'Et chante doucement la petite Pauline.', ['Et le chat dort sous la table.', 'Le soir, il fait très froid.'], 'Colline / Pauline : les deux vers finissent par le même son, <strong>[ine]</strong> : ils riment.'],
    ['Tu écris une histoire qui fait peur. Quelle phrase convient ?', 'Dans le noir, une main glacée se posa sur son épaule.', ['Le clown fit une grimace et tout le monde rit.', 'La fée transforma la citrouille en carrosse.'], 'La main glacée dans le noir <strong>fait peur</strong> ; les autres phrases font rire ou émerveillent.'],
    ['Tu écris une histoire drôle. Quelle phrase convient ?', 'Le loup ouvrit sa grande bouche… et éternua si fort qu\'il s\'envola.', ['Le loup dévora la pauvre grand-mère.', 'Le loup gris vit en meute dans les forêts.'], 'Un loup qui s\'envole en éternuant, c\'est <strong>drôle</strong> : registre comique.'],
  ],
  cm: [
    ['Voici le début : « Il était une fois un roi qui avait trois fils. » Quelle suite garde le genre du conte ?', 'Avant de mourir, il leur dit : « Celui qui me rapportera l\'oiseau d\'or aura mon royaume. »', ['Le roi prit le métro pour aller au bureau.', 'Le roi mesure un mètre quatre-vingts.'], 'Une épreuve à réussir, un oiseau d\'or : on reste dans le <strong>merveilleux du conte</strong>.'],
    ['Voici le début d\'une fable : « Une grenouille voulut devenir aussi grosse qu\'un bœuf. » Quelle morale convient ?', 'Qui veut paraître plus qu\'il n\'est finit par se perdre.', ['Les grenouilles vivent dans les mares.', 'Le bœuf est un animal de la ferme.'], 'La <strong>morale</strong> tire la leçon de l\'histoire : vouloir paraître plus grand qu\'on n\'est mène à la catastrophe.'],
    ['Récit d\'aventure : « Le radeau dérivait depuis trois jours. » Quelle suite crée du suspense ?', 'Soudain, à l\'horizon, une voile noire apparut : des pirates !', ['Ils mangèrent une bonne soupe et allèrent se coucher.', 'Le radeau est fait de bois et de corde.'], 'Le mot <strong>« soudain »</strong> et la menace des pirates créent le <strong>suspense</strong>, propre au récit d\'aventure.'],
    ['Récit policier : « Le collier avait disparu du coffre-fort. » Quelle suite convient ?', 'Sur le tapis, l\'inspecteur ramassa un bouton doré arraché à une veste.', ['Une fée rendit le collier en agitant sa baguette.', 'Les colliers sont faits de perles.'], 'Un <strong>indice</strong> découvert par l\'enquêteur : c\'est la marque du récit policier. La fée serait hors du genre.'],
    ['Tu veux un registre comique. Quelle phrase choisis-tu ?', 'Le magicien voulut faire apparaître un lapin… et sortit de son chapeau sa propre grand-mère.', ['Le magicien, seul et malade, pleurait son lapin disparu.', 'Le magicien fit apparaître un château de diamants.'], 'La grand-mère dans le chapeau fait rire : registre <strong>comique</strong>. La deuxième phrase est pathétique, la troisième merveilleuse.'],
    ['Tu veux un registre pathétique. Quelle phrase choisis-tu ?', 'Le petit orphelin regardait, derrière la vitre, les familles réunies autour du sapin.', ['Le petit garçon glissa sur une peau de banane.', 'Le petit garçon combattit trois dragons à la fois.'], 'L\'enfant seul qui regarde le bonheur des autres fait pitié : registre <strong>pathétique</strong>.'],
    ['Mythe : « Pourquoi y a-t-il des saisons ? » Quelle explication est un mythe ?', 'Quand Perséphone descend aux Enfers, sa mère Déméter pleure, et la terre devient froide.', ['La Terre tourne autour du Soleil en étant penchée.', 'Les saisons changent tous les trois mois.'], 'Le <strong>mythe</strong> explique le monde par les dieux. La deuxième réponse est l\'explication scientifique.'],
  ],
  65: [
    ['Épopée : « Ulysse vit le Cyclope s\'avancer. » Quelle suite garde le registre épique ?', 'Le héros, sans trembler, saisit le pieu brûlant et l\'enfonça dans l\'œil du géant.', ['Ulysse eut un peu peur et alla se cacher sous son lit.', 'Le Cyclope est une créature de la mythologie grecque.'], 'Le héros courageux, l\'exploit grandi : registre <strong>épique</strong>.'],
    ['Fable à la manière de La Fontaine : quelle morale convient à l\'histoire d\'un lièvre trop sûr de lui, battu par une tortue ?', 'Rien ne sert de courir ; il faut partir à point.', ['Les lièvres courent plus vite que les tortues.', 'Il était une fois un lièvre.'], 'C\'est la morale de La Fontaine : la persévérance vaut mieux que la vitesse.'],
    ['Comédie : le faux médecin Sganarelle examine la fille de Géronte, qui ne parle plus. Quelle réplique continue dans le registre comique ?', 'GÉRONTE. — « Je voudrais bien que vous me pussiez dire d\'où cela vient. » SGANARELLE. — « Il n\'est rien plus aisé : cela vient de ce qu\'elle a perdu la parole. »', ['GÉRONTE. — « Ma fille va mourir, et je mourrai de douleur. »', 'GÉRONTE. — « Le mutisme est un trouble de la parole. »'], 'L\'explication ridicule du faux médecin fait rire : registre <strong>comique</strong> (Molière, <em>Le Médecin malgré lui</em>).'],
    ['Roman de chevalerie : « Le chevalier arriva devant le pont de l\'épée. » Quelle suite convient ?', 'Sans hésiter, il ôta ses gantelets et s\'avança sur la lame tranchante, pour l\'amour de sa dame.', ['Il prit l\'autoroute jusqu\'au château.', 'Les ponts sont construits en pierre ou en métal.'], 'Une épreuve, le courage, l\'amour courtois : on reste dans le <strong>roman de chevalerie</strong>.'],
    ['Poème lyrique : quel vers exprime les sentiments du poète ?', 'Mon cœur est un oiseau qui s\'envole vers toi.', ['L\'oiseau est un vertébré à plumes.', 'Il y avait douze oiseaux sur la branche.'], 'Le « <strong>je</strong> » qui exprime son amour, avec une image : registre <strong>lyrique</strong>.'],
    ['Récit fantastique : « La nuit, j\'entendis gratter à ma porte. » Quelle suite garde l\'hésitation du fantastique ?', 'J\'ouvris : il n\'y avait personne. Pourtant, sur le parquet, de petites traces humides menaient jusqu\'à mon lit.', ['J\'ouvris : c\'était mon chat, qui voulait rentrer.', 'J\'ouvris : une fée me donna trois vœux.'], 'Rien n\'est expliqué, le doute reste : c\'est le <strong>fantastique</strong>. Le chat explique tout (réel) ; la fée relève du merveilleux.'],
  ],
  43: [
    ['Nouvelle réaliste : « Mathilde rentra du bal. » Quelle suite est réaliste ?', 'Elle monta les six étages de l\'escalier sombre et retrouva sa petite chambre aux murs tachés d\'humidité.', ['Une fée l\'attendait pour transformer sa robe en ailes.', 'Elle s\'envola jusqu\'à la Lune.'], 'Des détails vrais, précis, ordinaires (six étages, murs tachés) : c\'est le <strong>réalisme</strong>.'],
    ['Nouvelle fantastique : « Le portrait de mon aïeul me regardait. » Quelle suite garde l\'hésitation ?', 'Ses yeux semblaient me suivre dans la pièce. Était-ce un effet de la lumière, ou ma fatigue ?', ['Le portrait sortit du cadre et m\'invita à danser.', 'Le portrait avait été peint en 1820 par un artiste local.'], 'Le narrateur <strong>hésite</strong> entre une explication naturelle et le surnaturel : c\'est le <strong>fantastique</strong>.'],
    ['Autobiographie : quelle phrase convient ?', 'Je revois encore la cuisine de ma grand-mère, l\'odeur des confitures, et la toile cirée où je faisais mes devoirs.', ['Il revit la cuisine de sa grand-mère.', 'Les cuisines anciennes avaient des toiles cirées.'], 'L\'autobiographie raconte sa propre vie, au « <strong>je</strong> », avec des souvenirs précis.'],
    ['Registre tragique : quelle réplique convient ?', '« Quoi que je fasse, je suis perdu : les dieux ont parlé, et nul ne leur échappe. »', ['« Je suis perdu… mais j\'ai retrouvé mes clés ! »', '« Je suis perdu, prenons un plan de la ville. »'], 'Le héros sait qu\'il ne peut échapper au <strong>destin</strong> : registre <strong>tragique</strong>.'],
    ['Registre satirique : quelle phrase convient ?', 'Le ministre, qui n\'avait jamais lu un livre, inaugura la bibliothèque avec un discours sur l\'amour de la lecture.', ['Le ministre inaugura la bibliothèque.', 'Le ministre pleura devant la bibliothèque détruite.'], 'L\'ironie souligne le ridicule du ministre pour le <strong>critiquer</strong> : registre <strong>satirique</strong>.'],
    ['Registre lyrique : quelle phrase convient ?', 'Ô mer, toi qui berças mon enfance, rends-moi les jours où je courais sur tes plages !', ['La mer recouvre soixante et onze pour cent de la Terre.', 'Il alla à la plage et se baigna.'], 'Le « je » qui s\'adresse à la mer et exprime sa nostalgie : registre <strong>lyrique</strong>.'],
  ],
};
GEN.maniere = () => {
  const [q, r, f, e] = pick(MANIERES[nivJeu()]);
  return qcm(`<p class="tx-question">${q}</p>`, r, f, e, { voix: q, notion: 'Écrire à la manière du modèle' });
};

/* ---------- CE : les mots pour enchaîner ---------- */
const MOTS_LIENS = [
  ['<strong>…</strong>, le petit cochon construisit une maison de paille.', 'D\'abord', ['Enfin', 'Le soir'], 'C\'est la première action de l\'histoire : on commence par <strong>« D\'abord »</strong>.'],
  ['Le loup souffla, souffla, et <strong>…</strong> la maison s\'envola.', 'soudain', ['d\'abord', 'hier'], '<strong>« Soudain »</strong> montre que quelque chose arrive brusquement.'],
  ['Les trois petits cochons se réfugièrent dans la maison de briques. <strong>…</strong>, ils vécurent tranquilles.', 'Enfin', ['D\'abord', 'Soudain'], 'C\'est la fin de l\'histoire : <strong>« Enfin »</strong>.'],
  ['Elle prit son cartable, <strong>…</strong> elle ferma la porte et partit à l\'école.', 'puis', ['d\'abord', 'il était une fois'], '<strong>« Puis »</strong> enchaîne deux actions l\'une après l\'autre.'],
  ['Le chat vit la souris. <strong>…</strong>, il bondit pour l\'attraper.', 'Alors', ['Il était une fois', 'D\'abord'], '<strong>« Alors »</strong> montre ce qui se passe à cause de ce qui précède.'],
  ['Ils partirent en voyage. <strong>…</strong>, ils arrivèrent au bord de la mer.', 'Le lendemain', ['Il était une fois', 'Soudain d\'abord'], '<strong>« Le lendemain »</strong> indique que le temps a passé : un jour plus tard.'],
  ['<strong>…</strong> une petite fille qui s\'appelait Boucle d\'or.', 'Il était une fois', ['Enfin', 'Puis'], 'C\'est le début d\'un conte : <strong>« Il était une fois »</strong>.'],
  ['Il mangea sa soupe, <strong>…</strong> il alla se coucher.', 'ensuite', ['il était une fois', 'soudain d\'abord'], '<strong>« Ensuite »</strong> indique l\'action qui vient après.'],
  ['Le ciel était bleu. <strong>…</strong>, un gros nuage noir cacha le soleil.', 'Tout à coup', ['D\'abord', 'Il était une fois'], '<strong>« Tout à coup »</strong> annonce un changement brusque, comme « soudain ».'],
  ['Elle chercha sa clé partout. <strong>…</strong>, elle la trouva dans sa poche !', 'Finalement', ['D\'abord', 'Il était une fois'], '<strong>« Finalement »</strong> annonce le résultat, à la fin.'],
];
GEN.liens = () => {
  const [t, r, f, e] = pick(MOTS_LIENS);
  return qcm(`<div class="tx-texte tx-court">${t}</div><p class="tx-question">Quel mot faut-il mettre à la place des points ?</p>`, r, f, e, { voix: 'Quel mot faut-il mettre à la place des points ?', notion: 'Les mots pour enchaîner' });
};

/* ---------- CM : le dialogue ---------- */
const DIALOGUES = [
  ['Quelle phrase est bien ponctuée ?', '« Viens vite ! cria Léo. Le bateau va partir. »', ['Viens vite ! cria Léo. Le bateau va partir.', '« Viens vite » ! cria Léo « Le bateau va partir ».'], 'Les paroles sont entre <strong>guillemets</strong> « » ; la petite phrase « cria Léo », au milieu, reste à l\'intérieur des guillemets.'],
  ['Pour montrer qu\'un autre personnage prend la parole, on met…', 'un tiret, en allant à la ligne', ['une virgule', 'un point d\'interrogation'], 'Dans un dialogue, on va à la ligne et on met un <strong>tiret</strong> (—) à chaque changement de personnage.'],
  ['Quel verbe de parole montre que le personnage parle très bas ?', 'murmura', ['hurla', 's\'écria'], '<strong>Murmurer</strong>, c\'est parler très bas. Hurler et s\'écrier, c\'est parler fort.'],
  ['Quel verbe de parole montre que le personnage pose une question ?', 'demanda', ['affirma', 'ordonna'], '<strong>Demander</strong> introduit une question.'],
  ['Quel verbe de parole montre que le personnage est en colère ?', 'gronda', ['chuchota', 'répondit gentiment'], '<strong>Gronder</strong> montre la colère.'],
  ['« J\'ai gagné ! … Inès en sautant de joie. » Quel verbe convient ?', 's\'écria', ['soupira', 'murmura'], 'Inès saute de joie : elle <strong>s\'écrie</strong>, elle parle fort et avec enthousiasme.'],
  ['« Je n\'y arriverai jamais… … Hugo, découragé. » Quel verbe convient ?', 'soupira', ['s\'esclaffa', 'cria'], 'Hugo est découragé : il <strong>soupire</strong>.'],
  ['Dans « — Où vas-tu ? demanda la mère. », que montre « demanda la mère » ?', 'qui parle', ['à qui on parle', 'où l\'on va'], 'C\'est l\'<strong>incise</strong> : elle indique <strong>qui parle</strong> et comment.'],
];
GEN.dialogue = () => {
  const [q, r, f, e] = pick(DIALOGUES);
  return qcm(`<p class="tx-question">${q}</p>`, r, f, e, { voix: q, notion: 'Le dialogue' });
};

/* ---------- 6e – 5e : décrire ---------- */
const DESCRIRE = [
  ['Pour décrire une pièce, quel ordre est le plus clair ?', 'de l\'entrée vers le fond de la pièce', ['au hasard, comme cela vient', 'en commençant par le plus petit objet'], 'Une description suit un <strong>ordre</strong> : de près à loin, de gauche à droite, de haut en bas… Le lecteur s\'y retrouve.'],
  ['Quelle phrase fait appel à l\'odorat ?', 'Une odeur de pain chaud montait de la boulangerie.', ['Le ciel était d\'un bleu éclatant.', 'On entendait les cloches de l\'église.'], 'L\'<strong>odeur</strong> du pain : c\'est le sens de l\'odorat. Une bonne description utilise les cinq sens.'],
  ['Quelle phrase fait appel à l\'ouïe ?', 'Le parquet craquait sous nos pas.', ['La soupe était brûlante.', 'Le mur était couvert de lierre.'], 'Le parquet qui <strong>craque</strong> : c\'est un bruit, le sens de l\'<strong>ouïe</strong>.'],
  ['Quelle description du personnage est la plus précise ?', 'Un vieil homme voûté, au manteau rapiécé, avançait en s\'appuyant sur une canne de bois noueux.', ['Un homme marchait.', 'Un homme était là, il était vieux.'], 'Des <strong>adjectifs</strong> et des détails précis (voûté, rapiécé, noueux) font voir le personnage.'],
  ['Quelle phrase contient une comparaison qui fait voir le paysage ?', 'Les champs de blé ondulaient comme une mer dorée.', ['Les champs de blé étaient grands.', 'Il y avait du blé dans les champs.'], 'La <strong>comparaison</strong> (comme une mer dorée) fait voir le mouvement et la couleur du blé.'],
  ['Pour décrire un château vu de loin, puis de près, on commence par…', 'sa silhouette sur la colline', ['la serrure de la porte', 'les fourchettes de la cuisine'], 'On va <strong>du général au particulier</strong> : d\'abord la silhouette, puis les détails en s\'approchant.'],
  ['Quelle phrase fait appel au toucher ?', 'L\'écorce du vieux chêne était rugueuse sous mes doigts.', ['Le chêne était immense.', 'Un oiseau chantait dans le chêne.'], 'Rugueuse « sous mes doigts » : c\'est le <strong>toucher</strong>.'],
  ['Dans une description, quel temps emploie-t-on le plus souvent, dans un récit au passé ?', 'l\'imparfait', ['le passé simple', 'le futur'], 'La description, c\'est le décor : on l\'écrit à l\'<strong>imparfait</strong>. Les actions, au <strong>passé simple</strong>.'],
];
GEN.decrire = () => { const [q, r, f, e] = pick(DESCRIRE); return qcm(`<p class="tx-question">${q}</p>`, r, f, e, { voix: q, notion: 'Décrire' }); };

/* ---------- 6e – 5e : transformer ---------- */
const TRANSFORMER = [
  ['« Il ouvrit la porte et entra dans la cuisine. » Récris-la à la première personne.', 'J\'ouvris la porte et entrai dans la cuisine.', ['Il ouvre la porte et entre dans la cuisine.', 'Nous ouvrirons la porte et entrerons dans la cuisine.'], 'À la <strong>première personne</strong>, « il » devient « je » : j\'ouvris, j\'entrai. Le temps (passé simple) ne change pas.'],
  ['« Je marche dans la forêt. » Récris-la au passé, dans un récit.', 'Je marchais dans la forêt.', ['Je marcherai dans la forêt.', 'Il marche dans la forêt.'], 'Au passé, pour une action qui dure (le décor, l\'habitude), on emploie l\'<strong>imparfait</strong> : je marchais.'],
  ['« Le chat dort sur le canapé. » Transforme-la dans un registre comique.', 'Le chat dort sur le canapé, les quatre pattes en l\'air, en ronflant comme un tracteur.', ['Le chat dort sur le canapé, seul et malade.', 'Le chat dort, et les étoiles chantent pour lui.'], 'Les pattes en l\'air et le ronflement « comme un tracteur » font rire : registre <strong>comique</strong>.'],
  ['« Le chat dort sur le canapé. » Transforme-la dans un registre pathétique.', 'Le vieux chat, que plus personne ne caressait, dormait seul sur le canapé de la maison vide.', ['Le chat dort, et ronfle comme un tracteur.', 'Le chat dort sur un nuage d\'or.'], 'Le vieux chat seul, abandonné : on a pitié de lui. Registre <strong>pathétique</strong>.'],
  ['Récris au discours indirect : Il dit : « Je suis fatigué. »', 'Il dit qu\'il était fatigué.', ['Il dit : je suis fatigué.', 'Il dit qu\'il est fatigué, a-t-il dit.'], 'Au <strong>discours indirect</strong>, les paroles sont rapportées dans une subordonnée (« que… ») et « je » devient « il ».'],
  ['« Nous partons demain. » Récris-la à la troisième personne du pluriel.', 'Ils partent demain.', ['Il part demain.', 'Nous partirons demain.'], 'Troisième personne du pluriel : <strong>ils</strong>. Le verbe s\'accorde : ils partent.'],
  ['« Il s\'avança vers le dragon. » Rends-la épique.', 'Le héros, plus grand que les tours, s\'avança vers le dragon qui faisait trembler la terre.', ['Il s\'avança vers le dragon, un peu inquiet.', 'Il s\'avança vers le dragon en bâillant.'], 'L\'exagération grandit le héros et le monstre : registre <strong>épique</strong>.'],
];
GEN.transformer = () => { const [q, r, f, e] = pick(TRANSFORMER); return qcm(`<p class="tx-question">${q}</p>`, r, f, e, { voix: q, notion: 'Transformer un texte' }); };

/* ---------- 4e – 3e : argumenter ---------- */
const ARGUMENTER = [
  ['« Les écrans abîment le sommeil des enfants. » Cette phrase est…', 'un argument', ['un exemple', 'un connecteur'], 'C\'est une <strong>raison</strong> qui appuie une thèse (il faut limiter les écrans) : c\'est un <strong>argument</strong>.'],
  ['« Il faut limiter le temps passé sur les écrans. » Cette phrase est…', 'une thèse', ['un exemple', 'un argument'], 'C\'est l\'<strong>opinion</strong> défendue : la <strong>thèse</strong>.'],
  ['« Mon cousin, qui joue jusqu\'à minuit, s\'endort en classe. » Cette phrase est…', 'un exemple', ['une thèse', 'un connecteur'], 'Un cas précis qui illustre l\'argument : c\'est un <strong>exemple</strong>.'],
  ['« Les écrans fatiguent les yeux ; … , ils empêchent de bien dormir. » Quel connecteur ajoute un argument ?', 'de plus', ['cependant', 'donc'], '<strong>De plus</strong> (ou en outre) ajoute un nouvel argument.'],
  ['« Les écrans sont utiles pour apprendre ; … , il ne faut pas en abuser. » Quel connecteur marque une opposition ?', 'cependant', ['de plus', 'en effet'], '<strong>Cependant</strong> (ou pourtant, mais) marque une <strong>opposition</strong>, une concession.'],
  ['« Il faut lire chaque jour ; … , la lecture enrichit le vocabulaire. » Quel connecteur introduit une explication ?', 'en effet', ['pourtant', 'donc'], '<strong>En effet</strong> (ou car) introduit une explication, une cause.'],
  ['« La lecture enrichit le vocabulaire ; … , il faut lire chaque jour. » Quel connecteur introduit une conséquence ?', 'donc', ['cependant', 'car'], '<strong>Donc</strong> (ou c\'est pourquoi) introduit la <strong>conséquence</strong>.'],
  ['Quel argument défend le mieux la thèse « Il faut protéger les forêts » ?', 'Les forêts abritent la moitié des espèces vivantes et produisent de l\'oxygène.', ['Les forêts sont vertes.', 'J\'aime me promener le dimanche.'], 'Un bon argument est une <strong>raison solide</strong>, générale, qui prouve la thèse.'],
  ['Dans une lettre pour convaincre le maire, quelle formule de fin convient ?', 'Je vous prie d\'agréer, Monsieur le Maire, l\'expression de mes salutations respectueuses.', ['Salut, à plus !', 'Gros bisous.'], 'Une lettre officielle demande une <strong>formule de politesse</strong> adaptée au destinataire.'],
  ['Pour réfuter un argument adverse, on peut commencer par…', 'Certes…, mais…', ['Il était une fois…', 'Premièrement, deuxièmement, troisièmement…'], '« <strong>Certes</strong>… <strong>mais</strong>… » : on reconnaît une part de vrai à l\'adversaire, puis on le réfute. C\'est une concession.'],
];
GEN.argumenter = () => { const [q, r, f, e] = pick(ARGUMENTER); return qcm(`<p class="tx-question">${q}</p>`, r, f, e, { voix: q, notion: 'Argumenter' }); };

/* ---------- 4e – 3e : écrire avec des figures ---------- */
const FIG_ECRIRE = [
  ['Transforme « La lune est ronde » en <strong>comparaison</strong>.', 'La lune est ronde comme une pièce d\'or.', ['La lune est une pièce d\'or.', 'La lune sourit aux enfants.'], 'Une <strong>comparaison</strong> utilise un outil : comme, tel, semblable à…'],
  ['Transforme « La lune est ronde » en <strong>métaphore</strong>.', 'La lune, pièce d\'or perdue dans le ciel, brillait.', ['La lune est ronde comme une pièce d\'or.', 'La lune est très très ronde.'], 'Une <strong>métaphore</strong> assimile sans outil de comparaison.'],
  ['Transforme « Le vent souffle » en <strong>personnification</strong>.', 'Le vent gémit et frappe aux carreaux.', ['Le vent souffle à cent kilomètres à l\'heure.', 'Le vent souffle comme une tempête.'], 'Le vent « gémit et frappe » comme une personne : <strong>personnification</strong>.'],
  ['Transforme « Il fait chaud » en <strong>hyperbole</strong>.', 'Il fait une chaleur à faire fondre les pierres.', ['Il fait chaud comme en été.', 'Il fait chaud, mais il fait froid.'], 'Faire fondre les pierres : c\'est une <strong>exagération</strong>, une hyperbole.'],
  ['Écris une <strong>anaphore</strong> pour parler de la mer.', 'La mer qui gronde, la mer qui berce, la mer qui nous attend.', ['La mer est bleue comme le ciel.', 'La mer est immense.'], 'Le même groupe, « <strong>la mer</strong> », est répété en tête : c\'est une <strong>anaphore</strong>.'],
  ['Écris une <strong>antithèse</strong> sur la ville.', 'Le jour, la ville crie ; la nuit, elle se tait.', ['La ville crie comme une foule.', 'La ville est très grande.'], 'Le jour et la nuit, crier et se taire : deux idées <strong>opposées</strong>, c\'est une antithèse.'],
  ['Transforme « Le soleil se couche » en <strong>métaphore</strong>.', 'Le soleil, braise rouge, s\'éteint dans la mer.', ['Le soleil se couche comme une braise.', 'Le soleil se couche très tôt.'], 'Le soleil est assimilé à une braise, sans « comme » : <strong>métaphore</strong>.'],
];
GEN.figuresEcrire = () => { const [q, r, f, e] = pick(FIG_ECRIRE); return qcm(`<p class="tx-question">${q}</p>`, r, f, e, { voix: q.replace(/<[^>]+>/g, ''), notion: 'Écrire avec des figures' }); };
/* ============================================================
   MNEMOTEXTES — DIRE ET RÉCITER : LES TEXTES À APPRENDRE PAR CŒUR
   Tous du domaine public. Une ligne = un vers (ou une phrase, pour la prose).
   ============================================================ */
const RECITATIONS = {
  grenouille: { titre: 'La Grenouille qui se veut faire aussi grosse que le Bœuf', auteur: 'Jean de La Fontaine', source: 'Fables, 1668', texte: `Une Grenouille vit un Bœuf
Qui lui sembla de belle taille.
Elle, qui n'était pas grosse en tout comme un œuf,
Envieuse, s'étend, et s'enfle, et se travaille
Pour égaler l'animal en grosseur,
Disant : « Regardez bien, ma sœur ;
Est-ce assez ? dites-moi ; n'y suis-je point encore ?
— Nenni. — M'y voici donc ? — Point du tout. — M'y voilà ?
— Vous n'en approchez point. » La chétive pécore
S'enfla si bien qu'elle creva.
Le monde est plein de gens qui ne sont pas plus sages :
Tout bourgeois veut bâtir comme les grands seigneurs,
Tout petit prince a des ambassadeurs,
Tout marquis veut avoir des pages.` },
  corbeau: { titre: 'Le Corbeau et le Renard', auteur: 'Jean de La Fontaine', source: 'Fables, 1668', texte: `Maître Corbeau, sur un arbre perché,
Tenait en son bec un fromage.
Maître Renard, par l'odeur alléché,
Lui tint à peu près ce langage :
« Hé ! bonjour, Monsieur du Corbeau.
Que vous êtes joli ! que vous me semblez beau !
Sans mentir, si votre ramage
Se rapporte à votre plumage,
Vous êtes le Phénix des hôtes de ces bois. »
À ces mots le Corbeau ne se sent pas de joie ;
Et pour montrer sa belle voix,
Il ouvre un large bec, laisse tomber sa proie.
Le Renard s'en saisit, et dit : « Mon bon Monsieur,
Apprenez que tout flatteur
Vit aux dépens de celui qui l'écoute :
Cette leçon vaut bien un fromage, sans doute. »
Le Corbeau, honteux et confus,
Jura, mais un peu tard, qu'on ne l'y prendrait plus.` },
  cigale: { titre: 'La Cigale et la Fourmi', auteur: 'Jean de La Fontaine', source: 'Fables, 1668', texte: `La Cigale, ayant chanté
Tout l'été,
Se trouva fort dépourvue
Quand la bise fut venue :
Pas un seul petit morceau
De mouche ou de vermisseau.
Elle alla crier famine
Chez la Fourmi sa voisine,
La priant de lui prêter
Quelque grain pour subsister
Jusqu'à la saison nouvelle.
« Je vous paierai, lui dit-elle,
Avant l'Oût, foi d'animal,
Intérêt et principal. »
La Fourmi n'est pas prêteuse :
C'est là son moindre défaut.
« Que faisiez-vous au temps chaud ?
Dit-elle à cette emprunteuse.
— Nuit et jour à tout venant
Je chantais, ne vous déplaise.
— Vous chantiez ? j'en suis fort aise.
Eh bien ! dansez maintenant. »` },
  chaperon: { titre: 'Le Petit Chaperon rouge (le début)', auteur: 'Charles Perrault', source: 'Contes, 1697', texte: `Il était une fois une petite fille de Village,
la plus jolie qu'on eût su voir ;
sa mère en était folle,
et sa mère-grand plus folle encore.
Cette bonne femme lui fit faire un petit chaperon rouge,
qui lui seyait si bien,
que partout on l'appelait le Petit Chaperon rouge.` },
  'loup-agneau': { titre: 'Le Loup et l\'Agneau', auteur: 'Jean de La Fontaine', source: 'Fables, 1668', texte: `La raison du plus fort est toujours la meilleure :
Nous l'allons montrer tout à l'heure.
Un Agneau se désaltérait
Dans le courant d'une onde pure.
Un Loup survient à jeun, qui cherchait aventure,
Et que la faim en ces lieux attirait.
« Qui te rend si hardi de troubler mon breuvage ?
Dit cet animal plein de rage :
Tu seras châtié de ta témérité.
— Sire, répond l'Agneau, que Votre Majesté
Ne se mette pas en colère ;
Mais plutôt qu'elle considère
Que je me vas désaltérant
Dans le courant,
Plus de vingt pas au-dessous d'Elle ;
Et que par conséquent, en aucune façon,
Je ne puis troubler sa boisson. »
« Tu la troubles, reprit cette bête cruelle,
Et je sais que de moi tu médis l'an passé.
— Comment l'aurais-je fait si je n'étais pas né ?
Reprit l'Agneau ; je tette encor ma mère.
— Si ce n'est toi, c'est donc ton frère.
— Je n'en ai point. — C'est donc quelqu'un des tiens :
Car vous ne m'épargnez guère,
Vous, vos bergers et vos chiens.
On me l'a dit : il faut que je me venge. »
Là-dessus, au fond des forêts
Le Loup l'emporte, et puis le mange,
Sans autre forme de procès.` },
  'ciel-toit': { titre: 'Le ciel est, par-dessus le toit', auteur: 'Paul Verlaine', source: 'Sagesse, 1881', texte: `Le ciel est, par-dessus le toit,
Si bleu, si calme !
Un arbre, par-dessus le toit,
Berce sa palme.

La cloche, dans le ciel qu'on voit,
Doucement tinte.
Un oiseau sur l'arbre qu'on voit
Chante sa plainte.

Mon Dieu, mon Dieu, la vie est là,
Simple et tranquille.
Cette paisible rumeur-là
Vient de la ville.

— Qu'as-tu fait, ô toi que voilà
Pleurant sans cesse,
Dis, qu'as-tu fait, toi que voilà,
De ta jeunesse ?` },
  'chanson-automne': { titre: 'Chanson d\'automne', auteur: 'Paul Verlaine', source: 'Poèmes saturniens, 1866', texte: `Les sanglots longs
Des violons
De l'automne
Blessent mon cœur
D'une langueur
Monotone.

Tout suffocant
Et blême, quand
Sonne l'heure,
Je me souviens
Des jours anciens
Et je pleure ;

Et je m'en vais
Au vent mauvais
Qui m'emporte
Deçà, delà,
Pareil à la
Feuille morte.` },
  demain: { titre: 'Demain, dès l\'aube', auteur: 'Victor Hugo', source: 'Les Contemplations, 1856', texte: `Demain, dès l'aube, à l'heure où blanchit la campagne,
Je partirai. Vois-tu, je sais que tu m'attends.
J'irai par la forêt, j'irai par la montagne.
Je ne puis demeurer loin de toi plus longtemps.

Je marcherai les yeux fixés sur mes pensées,
Sans rien voir au dehors, sans entendre aucun bruit,
Seul, inconnu, le dos courbé, les mains croisées,
Triste, et le jour pour moi sera comme la nuit.

Je ne regarderai ni l'or du soir qui tombe,
Ni les voiles au loin descendant vers Harfleur,
Et quand j'arriverai, je mettrai sur ta tombe
Un bouquet de houx vert et de bruyère en fleur.` },
  mignonne: { titre: 'Mignonne, allons voir si la rose', auteur: 'Pierre de Ronsard', source: 'Odes, 1553', texte: `Mignonne, allons voir si la rose
Qui ce matin avait déclose
Sa robe de pourpre au soleil,
A point perdu cette vesprée
Les plis de sa robe pourprée,
Et son teint au vôtre pareil.

Las ! voyez comme en peu d'espace,
Mignonne, elle a dessus la place
Las ! las ! ses beautés laissé choir !
Ô vraiment marâtre Nature,
Puis qu'une telle fleur ne dure
Que du matin jusques au soir !

Donc, si vous me croyez, mignonne,
Tandis que votre âge fleuronne
En sa plus verte nouveauté,
Cueillez, cueillez votre jeunesse :
Comme à cette fleur la vieillesse
Fera ternir votre beauté.` },
  dormeur: { titre: 'Le Dormeur du val', auteur: 'Arthur Rimbaud', source: 'Cahier de Douai, 1870', texte: `C'est un trou de verdure où chante une rivière
Accrochant follement aux herbes des haillons
D'argent ; où le soleil, de la montagne fière,
Luit : c'est un petit val qui mousse de rayons.

Un soldat jeune, bouche ouverte, tête nue,
Et la nuque baignant dans le frais cresson bleu,
Dort ; il est étendu dans l'herbe, sous la nue,
Pâle dans son lit vert où la lumière pleut.

Les pieds dans les glaïeuls, il dort. Souriant comme
Sourirait un enfant malade, il fait un somme :
Nature, berce-le chaudement : il a froid.

Les parfums ne font pas frissonner sa narine ;
Il dort dans le soleil, la main sur sa poitrine
Tranquille. Il a deux trous rouges au côté droit.` },
  albatros: { titre: 'L\'Albatros', auteur: 'Charles Baudelaire', source: 'Les Fleurs du mal, 1861', texte: `Souvent, pour s'amuser, les hommes d'équipage
Prennent des albatros, vastes oiseaux des mers,
Qui suivent, indolents compagnons de voyage,
Le navire glissant sur les gouffres amers.

À peine les ont-ils déposés sur les planches,
Que ces rois de l'azur, maladroits et honteux,
Laissent piteusement leurs grandes ailes blanches
Comme des avirons traîner à côté d'eux.

Ce voyageur ailé, comme il est gauche et veule !
Lui, naguère si beau, qu'il est comique et laid !
L'un agace son bec avec un brûle-gueule,
L'autre mime, en boitant, l'infirme qui volait !

Le Poète est semblable au prince des nuées
Qui hante la tempête et se rit de l'archer ;
Exilé sur le sol au milieu des huées,
Ses ailes de géant l'empêchent de marcher.` },
  mirabeau: { titre: 'Le Pont Mirabeau', auteur: 'Guillaume Apollinaire', source: 'Alcools, 1913', texte: `Sous le pont Mirabeau coule la Seine
Et nos amours
Faut-il qu'il m'en souvienne
La joie venait toujours après la peine

Vienne la nuit sonne l'heure
Les jours s'en vont je demeure

Les mains dans les mains restons face à face
Tandis que sous
Le pont de nos bras passe
Des éternels regards l'onde si lasse

Vienne la nuit sonne l'heure
Les jours s'en vont je demeure

L'amour s'en va comme cette eau courante
L'amour s'en va
Comme la vie est lente
Et comme l'Espérance est violente

Vienne la nuit sonne l'heure
Les jours s'en vont je demeure

Passent les jours et passent les semaines
Ni temps passé
Ni les amours reviennent
Sous le pont Mirabeau coule la Seine

Vienne la nuit sonne l'heure
Les jours s'en vont je demeure` },
};
/* ============================================================
   MNEMOTEXTES v4 (données reprises en v6) — LIRE : UN EXERCICE = UN TEXTE (demande de Stéphane, 8 déc. 2026)
   À chaque niveau, quatre pavés : les récits, les poèmes, le théâtre, les documentaires.
   Quand l'élève ouvre un pavé, l'application choisit UN texte (un autre à chaque fois), l'affiche avec une
   illustration, la voix le lit, puis viennent les questions sur ce texte seulement.
   Les textes sont dans le domaine public, ou écrits pour l'application (« texte écrit pour MNEMOTEXTES »).
   Chaque question : [question, bonne réponse, [deux mauvaises réponses], explication].
   img : un fichier de Wikimedia Commons ; leg : sa légende.
   ============================================================ */
const GENRES_LECTURE = {
  recit: { nom: 'Les récits', titre: 'Lire un récit', icone: '📖' },
  poesie: { nom: 'Les poèmes', titre: 'Lire un poème', icone: '🪶' },
  theatre: { nom: 'Le théâtre', titre: 'Lire une scène de théâtre', icone: '🎭' },
  lettre: { nom: 'Les lettres', titre: 'Lire une lettre', icone: '✉️' },
  bd: { nom: 'Les bandes dessinées', titre: 'Lire une bande dessinée', icone: '💬' },
  doc: { nom: 'Les documentaires', titre: 'Lire un documentaire', icone: '🔎' },
};
/* reprendre un texte déjà écrit (TEXTES, RECITATIONS), en lui ajoutant une image et des questions */
const lxTexte = (niv, titre, plus = {}) => { const T = TEXTES[niv].find((t) => t.titre === titre); return { ...T, ...plus, q: [...T.q, ...(plus.q || [])] }; };
const lxRecit = (id, plus = {}) => {
  const R = RECITATIONS[id];
  const src = /^\d+$/.test(R.source) ? `${R.auteur}, ${R.source}` : `${R.auteur}, <em>${R.source.replace(/, (\d+)$/, '</em>, $1')}`;
  return { titre: R.titre, source: src, vers: true, texte: R.texte, ...plus };
};
const SCENE = (lignes) => lignes.trim().split('\n').map((l) => l.trim()).join('\n');

/* v6 : ces anciennes lectures ne sont plus proposées telles quelles ; t-corpus.js en reprend certaines (avec leurs questions) */
const LECTURES_V5 = {
  /* =================================== CE1 – CE2 =================================== */
  ce: {
    recit: [
      lxTexte('ce', 'Le Petit Chaperon rouge (le début)', { img: 'Little Red Riding Hood Gustav Doré illustration for Charles Perrault - Il libro delle fate, Longanesi, Milano, 1891.jpg', leg: 'Le Petit Chaperon rouge, gravure de Gustave Doré (1862)', q: [
        ['À quel genre appartient ce texte ?', 'un conte', ['un documentaire', 'une pièce de théâtre'], '« Il était une fois », une petite fille, un voyage chez la mère-grand : c\'est un <strong>conte</strong>.'],
      ] }),
      lxTexte('ce', 'Le secret de Lou', { img: 'Felis catus-cat on snow.jpg', leg: 'Un chat dans la neige', q: [
        ['Quel est le genre de ce texte ?', 'une histoire inventée, un récit', ['un documentaire sur les chats', 'un poème'], 'Le texte raconte ce qui arrive à un personnage, Lou : c\'est un <strong>récit</strong>.'],
        ['Quelle impression laisse la fin de l\'histoire ?', 'elle est douce et heureuse', ['elle fait peur', 'elle est triste'], 'Lou sauve le chaton, qui ne la quitte plus : la fin est <strong>heureuse</strong>.'],
      ] }),
      { id: 'dragon', titre: 'Le dragon qui avait peur du noir', source: MNEMO, img: 'Paolo Uccello - Saint George and the Dragon (National Gallery).jpg', leg: 'Saint Georges et le dragon, peint par Paolo Uccello vers 1470', texte: `Au sommet d'une montagne vivait un dragon nommé Barnabé. Il avait des ailes immenses, des griffes pointues, et il crachait du feu. Tous les chevaliers du royaume tremblaient devant lui.
Mais Barnabé avait un secret : il avait peur du noir ! Chaque soir, quand le soleil se couchait, il allumait de petits feux tout autour de sa grotte.
Une nuit, une grosse pluie éteignit tous ses feux. Barnabé se mit à pleurer de grosses larmes fumantes. Une petite luciole passait par là. « Ne pleure pas, lui dit-elle, je vais t'éclairer. » Elle se posa sur le bout de son nez, et toute la nuit, elle brilla pour lui.
Depuis ce jour, le plus terrible des dragons a une veilleuse : une luciole.`, q: [
        ['Où vit le dragon Barnabé ?', 'au sommet d\'une montagne', ['au fond d\'un lac', 'dans un château'], 'Le texte commence ainsi : « <strong>Au sommet d\'une montagne</strong> vivait un dragon ».'],
        ['Quel est le secret de Barnabé ?', 'il a peur du noir', ['il ne sait pas cracher du feu', 'il aime les chevaliers'], '« Il avait un secret : <strong>il avait peur du noir</strong> ! » C\'est drôle pour un dragon si terrible.'],
        ['Pourquoi Barnabé allume-t-il des feux chaque soir ?', 'pour ne pas être dans le noir', ['pour faire cuire son dîner', 'pour faire peur aux chevaliers'], 'Il allume des feux quand le soleil se couche, parce qu\'il a <strong>peur du noir</strong>.'],
        ['Qu\'est-ce qui éteint les feux ?', 'une grosse pluie', ['le vent', 'un chevalier'], '« Une nuit, <strong>une grosse pluie</strong> éteignit tous ses feux. »'],
        ['Qui vient aider Barnabé ?', 'une petite luciole', ['une fée', 'un chevalier'], 'Une <strong>luciole</strong> est un petit insecte qui brille dans la nuit.'],
        ['Que veut dire « une veilleuse » ?', 'une petite lumière qu\'on laisse allumée la nuit', ['une personne qui surveille le château', 'une bougie d\'anniversaire'], 'Beaucoup d\'enfants ont une <strong>veilleuse</strong> dans leur chambre. Barnabé, lui, a une luciole !'],
        ['À quel genre appartient ce texte ?', 'un conte', ['un documentaire', 'une fable avec une morale'], 'Un dragon, une luciole qui parle : c\'est une histoire inventée, merveilleuse, un <strong>conte</strong>.'],
        ['Quelle impression laisse ce texte ?', 'il est drôle et tendre', ['il fait très peur', 'il est triste'], 'Un dragon terrible qui a peur du noir, c\'est <strong>drôle</strong> ; et la luciole qui l\'aide, c\'est <strong>tendre</strong>.'],
      ] },
    ],
    poesie: [
      lxTexte('ce', 'Le Corbeau et le Renard', { img: 'Tardieu-oudry -La Fontaine-Le corbeau et le renard.jpg', leg: 'Le Corbeau et le Renard, gravure d\'après Jean-Baptiste Oudry (1755)', q: [
        ['Comment appelle-t-on chaque ligne de ce poème ?', 'un vers', ['une phrase', 'un paragraphe'], 'Un poème est écrit en <strong>vers</strong> : on va à la ligne même si la phrase n\'est pas finie.'],
        ['Quels mots riment ?', '« perché » et « alléché »', ['« Corbeau » et « fromage »', '« Renard » et « langage »'], 'Perch<strong>é</strong>, allé<strong>ché</strong> : ils finissent par le même son, ils <strong>riment</strong>.'],
      ] }),
      lxRecit('cigale', { img: 'Grandville - Fables de La Fontaine - 01-01 . La cigale et la fourmi.jpg', leg: 'La Cigale et la Fourmi, dessinées par Grandville (1838)', q: [
        ['Qu\'a fait la Cigale pendant tout l\'été ?', 'elle a chanté', ['elle a travaillé', 'elle a dormi'], '« La Cigale, ayant <strong>chanté</strong> / Tout l\'été » : elle n\'a pas fait de provisions.'],
        ['Que veut dire « la bise fut venue » ?', 'le vent froid de l\'hiver est arrivé', ['un baiser est arrivé', 'la fourmi est venue'], 'La <strong>bise</strong>, c\'est le vent froid du nord : l\'<strong>hiver</strong> est là.'],
        ['Que demande la Cigale à la Fourmi ?', 'de lui prêter un peu de grain', ['de chanter avec elle', 'de lui donner une maison'], 'Elle la prie « de lui <strong>prêter</strong> / Quelque grain pour subsister », c\'est-à-dire pour vivre.'],
        ['« La Fourmi n\'est pas prêteuse » : que veut dire cette phrase ?', 'elle n\'aime pas prêter', ['elle n\'a rien à prêter', 'elle est pressée'], 'La Fourmi <strong>refuse de prêter</strong> : c\'est son défaut, dit La Fontaine.'],
        ['Que répond la Fourmi à la fin ?', '« Eh bien ! dansez maintenant »', ['« Je vous donne tout »', '« Revenez demain »'], 'Elle se moque de la Cigale : tu as chanté, eh bien, <strong>danse</strong> maintenant ! Elle refuse de l\'aider.'],
        ['Quel est le genre de ce texte ?', 'une fable, écrite en vers', ['un conte', 'un documentaire sur les insectes'], 'Des animaux qui parlent, une petite histoire, une leçon : c\'est une <strong>fable</strong>, et elle est écrite en vers, comme un poème.'],
      ] }),
      lxRecit('grenouille', { img: 'Grandville - Fables de La Fontaine - 01-03 . La grenouille qui veut se faire aussi grosse que le bœuf.jpg', leg: 'La Grenouille et le Bœuf, dessinés par Grandville (1838)', q: [
        ['Que veut faire la Grenouille ?', 'devenir aussi grosse que le Bœuf', ['devenir amie avec le Bœuf', 'sauter plus haut que le Bœuf'], 'Le titre le dit : elle veut se faire <strong>aussi grosse que le Bœuf</strong>.'],
        ['Que fait-elle pour y arriver ?', 'elle se gonfle', ['elle mange beaucoup', 'elle monte sur un rocher'], 'Elle « s\'étend, et <strong>s\'enfle</strong> » : elle se gonfle d\'air.'],
        ['Que veut dire « Nenni » ?', 'non', ['oui', 'peut-être'], '« <strong>Nenni</strong> », c\'est une vieille façon de dire <strong>non</strong>. La sœur répond : non, pas encore !'],
        ['Que se passe-t-il à la fin ?', 'la Grenouille éclate', ['la Grenouille devient grosse comme le Bœuf', 'le Bœuf se met à rire'], '« Elle s\'enfla si bien qu\'elle <strong>creva</strong> » : elle a éclaté.'],
        ['Qui la Grenouille envie-t-elle ?', 'le Bœuf', ['sa sœur', 'les seigneurs'], 'Elle est « envieuse » : elle veut ce que <strong>le Bœuf</strong> a, sa grande taille.'],
        ['Quelle est la leçon de cette fable ?', 'il ne faut pas vouloir paraître plus grand qu\'on n\'est', ['il faut manger beaucoup', 'les bœufs sont méchants'], 'La morale : beaucoup de gens veulent <strong>imiter les plus grands</strong>, et cela finit mal.'],
      ] }),
    ],
    theatre: [
      { id: 'dent', titre: 'La dent de Léo', source: MNEMO, theatre: true, img: "Hortense Haudebourt-Lescot - A Commedia dell'arte street play, 1820.jpg", leg: 'Une comédie jouée dans la rue, peinte par Hortense Haudebourt-Lescot en 1820', texte: SCENE(`
<em>Le soir, dans la chambre de Léo. Papa entre.</em>
PAPA. — Alors, Léo, tu dors ?
LÉO, <em>la main sur la bouche</em>. — Ve peux pas dormir, papa. Ma dent bouve.
PAPA. — Ta dent bouge ? Montre-moi. <em>(Il regarde.)</em> Oh ! Elle va tomber cette nuit, c'est sûr.
LÉO. — Et la petite fouris, elle va venir ?
PAPA. — Bien sûr. Mais seulement si tu dors.
LÉO, <em>il ferme les yeux très fort</em>. — Ve dors ! Ve dors déjà !
PAPA, <em>en riant</em>. — Un dormeur qui parle, je n'en ai jamais vu…
<em>Papa sort sur la pointe des pieds.</em>`), q: [
        ['Combien de personnages parlent dans cette scène ?', 'deux : Léo et son papa', ['un seul : Léo', 'trois : Léo, papa et la souris'], 'Les noms écrits avant chaque réplique montrent qui parle : <strong>PAPA</strong> et <strong>LÉO</strong>. La souris est seulement nommée.'],
        ['Pourquoi Léo dit-il « ve » au lieu de « je » ?', 'parce que sa dent bouge et qu\'il parle mal', ['parce qu\'il est enrhumé', 'parce qu\'il est très petit'], 'Léo a <strong>la main sur la bouche</strong> et une dent qui bouge : il zozote. C\'est ce qui rend la scène drôle.'],
        ['Qui doit venir pendant la nuit ?', 'la petite souris', ['le Père Noël', 'le dentiste'], 'Quand une dent de lait tombe, la tradition dit que <strong>la petite souris</strong> la remplace par un cadeau.'],
        ['À quoi servent les mots écrits en italique, comme « Il regarde » ?', 'à dire aux acteurs ce qu\'ils doivent faire', ['à dire ce que pense le public', 'à donner le titre'], 'Ce sont les <strong>didascalies</strong> : elles disent où on est, ce que font les personnages, comment ils parlent. On ne les dit pas à voix haute.'],
        ['Pourquoi Papa rit-il à la fin ?', 'parce que Léo dit « je dors » alors qu\'il parle', ['parce que la dent est tombée', 'parce que la souris est arrivée'], 'Quelqu\'un qui dort ne peut pas dire « je dors » ! C\'est un <strong>dormeur qui parle</strong>.'],
        ['Ce texte est écrit…', 'pour être joué par des acteurs : c\'est du théâtre', ['pour expliquer les dents : c\'est un documentaire', 'en vers : c\'est un poème'], 'Des personnages qui parlent, des didascalies : c\'est un texte de <strong>théâtre</strong>.'],
        ['Quelle impression laisse cette scène ?', 'elle est drôle', ['elle fait peur', 'elle est triste'], 'Léo qui zozote et qui fait semblant de dormir : c\'est <strong>drôle</strong>, c\'est le registre comique.'],
      ] },
      { id: 'glaces', titre: 'Chez le marchand de glaces', source: MNEMO, theatre: true, img: 'Marionnettes des Champs-Élysées.jpg', leg: 'Le théâtre de marionnettes des Champs-Élysées, à Paris', texte: SCENE(`
<em>Une plage, en été. Un marchand de glaces derrière sa charrette. Une petite fille, Zoé, s'approche.</em>
ZOÉ. — Bonjour, monsieur. Je voudrais une glace, s'il vous plaît.
LE MARCHAND. — Avec plaisir ! Quel parfum ? J'ai vanille, chocolat, fraise, citron et pistache.
ZOÉ. — Hum… Vanille. Non, chocolat ! Non, attendez… fraise !
LE MARCHAND. — Fraise, très bien.
ZOÉ. — Oh, et pistache ! Et citron aussi !
LE MARCHAND, <em>il empile les boules</em>. — Fraise, pistache, citron… Et voilà !
ZOÉ, <em>elle regarde la glace, toute haute</em>. — Euh… Monsieur ? Vous auriez une cuillère ? Et une échelle ?`), q: [
        ['Où se passe la scène ?', 'sur une plage', ['dans une cuisine', 'à l\'école'], 'La didascalie du début le dit : « <strong>Une plage, en été</strong>. »'],
        ['Quel est le problème de Zoé ?', 'elle n\'arrive pas à choisir un parfum', ['elle n\'a pas d\'argent', 'elle n\'aime pas les glaces'], 'Vanille, non chocolat, non fraise… <strong>Elle change sans cesse d\'avis</strong>.'],
        ['Combien de boules a la glace de Zoé à la fin ?', 'trois', ['une', 'cinq'], 'Fraise, pistache, citron : <strong>trois boules</strong>, empilées.'],
        ['Pourquoi Zoé demande-t-elle une échelle ?', 'pour plaisanter : sa glace est très haute', ['pour monter dans la charrette', 'parce qu\'elle est tombée'], 'Bien sûr, on n\'a pas besoin d\'une vraie échelle : c\'est une <strong>exagération</strong> pour faire rire.'],
        ['Comment sait-on qui parle ?', 'le nom du personnage est écrit avant ce qu\'il dit', ['grâce aux guillemets', 'grâce au narrateur'], 'Au théâtre, il n\'y a pas de narrateur : on écrit le <strong>nom du personnage</strong>, puis sa <strong>réplique</strong>.'],
        ['« Il empile les boules » : comment appelle-t-on ces mots en italique ?', 'une didascalie', ['une réplique', 'une rime'], 'Une <strong>didascalie</strong> dit ce que fait le personnage. L\'acteur ne la prononce pas : il la joue.'],
        ['Quelle impression laisse cette scène ?', 'elle est drôle', ['elle est triste', 'elle fait peur'], 'Une petite fille qui ne sait pas choisir et une glace géante : c\'est <strong>comique</strong>.'],
      ] },
      { id: 'cochons', titre: 'Le loup et le troisième petit cochon', source: MNEMO + ', d\'après un conte traditionnel', theatre: true, img: 'Guignol - marionnette traditionnelle du théâtre de Guignol - btv1b550128875 (06 of 11).jpg', leg: 'Guignol, marionnette traditionnelle de Lyon', texte: SCENE(`
<em>Devant la maison de briques du troisième petit cochon. Le Loup frappe à la porte.</em>
LE LOUP, <em>d'une voix très douce</em>. — Petit cochon, petit cochon, laisse-moi entrer !
LE PETIT COCHON, <em>derrière la porte</em>. — Non, non, par les poils de mon petit menton !
LE LOUP, <em>en colère</em>. — Alors je vais souffler, et ta maison va s'envoler !
<em>Le Loup souffle, souffle, souffle… La maison ne bouge pas.</em>
LE LOUP, <em>tout essoufflé</em>. — Ouf… Pff… Elle est solide, ta maison.
LE PETIT COCHON. — Elle est en briques, monsieur le Loup ! Mes frères avaient construit en paille et en bois. Moi, j'ai pris mon temps.
LE LOUP, <em>au public</em>. — Je crois que je vais devenir végétarien.`), q: [
        ['Que veut le Loup ?', 'entrer dans la maison du petit cochon', ['devenir l\'ami du cochon', 'construire une maison'], '« Laisse-moi <strong>entrer</strong> ! » Le Loup veut entrer… pour manger le cochon.'],
        ['Pourquoi la maison ne s\'envole-t-elle pas ?', 'parce qu\'elle est en briques', ['parce que le Loup ne souffle pas', 'parce qu\'elle est attachée'], 'Les maisons en paille et en bois s\'étaient envolées. Celle-ci est <strong>en briques</strong>, solide.'],
        ['Que montre la didascalie « d\'une voix très douce » ?', 'le Loup fait semblant d\'être gentil', ['le Loup est malade', 'le Loup est fatigué'], 'Le Loup prend <strong>une voix douce</strong> pour tromper le cochon. Plus loin, il est « en colère ».'],
        ['À qui parle le Loup dans sa dernière réplique ?', 'au public', ['au petit cochon', 'à ses frères'], 'La didascalie le dit : « <strong>au public</strong> ». Le Loup se tourne vers les spectateurs.'],
        ['Que veut dire « végétarien » ?', 'qui ne mange pas de viande', ['qui mange beaucoup', 'qui aime les maisons'], 'Le Loup renonce à manger des cochons ! Il deviendra <strong>végétarien</strong> : c\'est drôle.'],
        ['De quel conte vient cette scène ?', 'Les Trois Petits Cochons', ['Le Petit Chaperon rouge', 'Cendrillon'], 'Trois frères cochons, des maisons en paille, en bois et en briques : c\'est le conte des <strong>Trois Petits Cochons</strong>.'],
        ['Quelle impression laisse cette scène ?', 'elle est drôle', ['elle fait très peur', 'elle est triste'], 'Le Loup tout essoufflé, qui veut devenir végétarien : c\'est <strong>comique</strong>.'],
      ] },
    ],
    doc: [
      lxTexte('ce', 'Le hérisson', { img: 'Erinaceus europaeus (Linnaeus, 1758).jpg', leg: 'Un hérisson d\'Europe', q: [
        ['Le hérisson est…', 'un mammifère', ['un insecte', 'un oiseau'], 'Le texte le dit dès la première phrase : c\'est un petit <strong>mammifère</strong>.'],
        ['Que mange le hérisson ?', 'des insectes, des limaces et des vers de terre', ['des fruits et des graines', 'des souris'], 'Il chasse la nuit et mange <strong>des insectes, des limaces et des vers de terre</strong>.'],
      ] }),
      { id: 'castor', titre: 'Le castor, un animal bâtisseur', source: MNEMO, img: 'Bever - Eurasian beaver - Castor fiber 6.jpg', leg: 'Un castor d\'Europe', texte: `Le castor est le plus grand rongeur d'Europe. Il peut peser vingt kilos ! Il vit au bord des rivières.
Ses dents de devant sont orange et très solides : elles ne s'arrêtent jamais de pousser. Avec elles, le castor abat des arbres.
Avec les branches et la boue, il construit un barrage sur la rivière. L'eau monte et forme un petit lac. Au milieu, il bâtit sa maison, la hutte. On y entre par une porte cachée sous l'eau : ainsi, le renard ne peut pas y entrer.
Sa queue plate, couverte d'écailles, lui sert de gouvernail quand il nage.`, q: [
        ['Le castor est…', 'un rongeur', ['un poisson', 'un oiseau'], 'Le texte le dit : c\'est <strong>le plus grand rongeur</strong> d\'Europe. Un rongeur a de grandes dents de devant.'],
        ['Que fait le castor avec ses dents ?', 'il abat des arbres', ['il attrape des poissons', 'il creuse la terre'], 'Ses dents sont si solides qu\'il <strong>abat des arbres</strong>.'],
        ['Que construit-il avec les branches et la boue ?', 'un barrage', ['un nid dans un arbre', 'un terrier'], 'Il construit un <strong>barrage</strong> : l\'eau monte et forme un petit lac.'],
        ['Comment s\'appelle sa maison ?', 'la hutte', ['le terrier', 'le nid'], 'Au milieu du lac, il bâtit sa <strong>hutte</strong>.'],
        ['Pourquoi la porte de la hutte est-elle sous l\'eau ?', 'pour que le renard ne puisse pas entrer', ['pour que l\'eau entre', 'pour aller plus vite'], 'Le renard ne nage pas sous l\'eau : la porte cachée <strong>protège</strong> le castor.'],
        ['À quoi lui sert sa queue plate ?', 'à se diriger quand il nage', ['à se défendre', 'à porter les branches'], 'Elle lui sert de <strong>gouvernail</strong> : comme un bateau, il se dirige avec.'],
        ['Ce texte est…', 'un documentaire : il explique le vrai monde', ['un conte inventé', 'un poème'], 'Rien n\'est inventé : le texte <strong>explique</strong> comment vit le castor. C\'est un <strong>documentaire</strong>.'],
      ] },
      { id: 'abeille', titre: 'La vie des abeilles', source: MNEMO, img: 'Apis mellifera 2 Luc Viatour.JPG', leg: 'Une abeille butine une fleur de lavande', texte: `Les abeilles vivent en grandes familles : une ruche peut abriter cinquante mille abeilles !
Dans chaque ruche, il y a une seule reine. Elle pond des œufs toute la journée. Les ouvrières font tout le reste : elles nettoient la ruche, nourrissent les petits et vont butiner les fleurs.
En butinant, l'abeille aspire le nectar, un jus sucré caché au fond des fleurs. De retour à la ruche, elle le transforme en miel.
En passant de fleur en fleur, l'abeille transporte aussi le pollen. Grâce à elle, les fleurs donnent des fruits : sans les abeilles, il y aurait beaucoup moins de pommes et de cerises !`, q: [
        ['Combien d\'abeilles peut abriter une ruche ?', 'cinquante mille', ['cinquante', 'cinq cents'], 'Le texte le dit : une ruche peut abriter <strong>cinquante mille</strong> abeilles.'],
        ['Combien y a-t-il de reines dans une ruche ?', 'une seule', ['deux', 'des centaines'], 'Il y a <strong>une seule reine</strong> : elle pond les œufs.'],
        ['Qui va butiner les fleurs ?', 'les ouvrières', ['la reine', 'les petits'], 'Les <strong>ouvrières</strong> font tout le travail, et vont butiner.'],
        ['Qu\'est-ce que le nectar ?', 'un jus sucré au fond des fleurs', ['une sorte de miel', 'une poudre jaune'], 'Le <strong>nectar</strong> est un jus sucré. La poudre jaune, c\'est le pollen.'],
        ['Que devient le nectar dans la ruche ?', 'du miel', ['de la cire', 'du pollen'], 'L\'abeille <strong>transforme le nectar en miel</strong>.'],
        ['Pourquoi les abeilles sont-elles utiles aux arbres fruitiers ?', 'elles transportent le pollen, et les fleurs donnent des fruits', ['elles mangent les insectes', 'elles arrosent les fleurs'], 'En transportant le <strong>pollen</strong> de fleur en fleur, elles aident les fleurs à devenir des fruits.'],
        ['Ce texte est…', 'un documentaire', ['un conte', 'une fable'], 'Il explique la vraie vie des abeilles, sans rien inventer : c\'est un <strong>documentaire</strong>.'],
      ] },
    ],
  },
  /* =================================== CM1 – CM2 =================================== */
  cm: {
    recit: [
      lxTexte('cm', 'La Chèvre de monsieur Seguin (le début)', { img: 'Etude de chevre - Rosa Bonheur.jpg', leg: 'Une chèvre, étude de Rosa Bonheur', q: [
        ['Quel est le genre de ce texte ?', 'un conte', ['un documentaire sur les chèvres', 'une pièce de théâtre'], 'Daudet raconte une histoire inventée, avec un loup et une chèvre qui pense comme une personne : c\'est un <strong>conte</strong>.'],
        ['Quelle impression laisse ce début ?', 'de l\'inquiétude : on devine que la prochaine chèvre est en danger', ['de la joie', 'du rire'], 'Toutes les chèvres finissent mangées par le loup : on a <strong>peur pour la suite</strong>. Le conte finira de façon pathétique.'],
      ] }),
      lxTexte('cm', 'La tempête', { img: 'Aivazovsky, Ivan - The Ninth Wave.jpg', leg: 'La Neuvième Vague, peinte par Ivan Aïvazovski en 1850', q: [
        ['Le récit est raconté…', 'à la première personne : le narrateur dit « je »', ['à la troisième personne : le narrateur dit « il »', 'par le capitaine'], '« <strong>Je</strong> m\'agrippai au mât » : le narrateur est un personnage de l\'histoire.'],
        ['Quel est le registre de ce texte ?', 'dramatique : on tremble pour le narrateur', ['comique', 'merveilleux'], 'La tempête, la vague, le danger : le texte crée du suspense. Il est <strong>dramatique</strong>.'],
      ] }),
      lxTexte('cm', 'Le voleur de tarte', { img: 'Sherlock Holmes & Watson - The Greek Interpreter - Sidney Paget.jpg', leg: 'Sherlock Holmes et le docteur Watson, dessinés par Sidney Paget en 1893', q: [
        ['Qui mène l\'enquête ?', 'le commissaire Bastide', ['le fermier', 'une poule'], 'C\'est le <strong>commissaire Bastide</strong> qui observe les indices.'],
        ['Pourquoi le commissaire dit-il « notre voleur a des ailes » ?', 'les indices montrent que le voleur est un oiseau', ['le voleur s\'est envolé en avion', 'le voleur est un ange'], 'La plume grise et les empreintes vers le poulailler : le voleur est <strong>un oiseau</strong> du poulailler !'],
      ] }),
    ],
    poesie: [
      lxRecit('loup-agneau', { img: 'Jean-Baptiste Oudry - Le loup et l\'agneau.jpg', leg: 'Le Loup et l\'Agneau, peints par Jean-Baptiste Oudry', q: TEXTES.cm.find((t) => t.titre.startsWith('Le Loup et l')).q.concat([
        ['Quel est le registre de cette fable ?', 'pathétique : l\'Agneau innocent est la victime', ['comique', 'merveilleux'], 'L\'Agneau n\'a rien fait, et il est mangé : on a <strong>pitié</strong> de lui. C\'est pathétique.'],
      ]) }),
      lxRecit('ciel-toit', { img: 'Vue de toits (Effet de neige) - Gustave Caillebotte.jpg', leg: 'Vue de toits, effet de neige, peinte par Gustave Caillebotte en 1878', q: [
        ['Que voit le poète par-dessus le toit ?', 'le ciel, bleu et calme', ['la mer', 'la pluie'], '« Le ciel est, par-dessus le toit, / Si <strong>bleu</strong>, si <strong>calme</strong> ! »'],
        ['Quels bruits entend-il ?', 'une cloche et un oiseau', ['une voiture et un chien', 'des enfants qui jouent'], 'Une <strong>cloche</strong> « doucement tinte » et un <strong>oiseau</strong> « chante sa plainte ».'],
        ['Où se trouve le poète quand il écrit ce poème ?', 'enfermé, en prison', ['sur un bateau', 'dans une forêt'], 'Verlaine a écrit ce poème <strong>en prison</strong> : il ne voit le ciel que par-dessus le toit. D\'où sa tristesse.'],
        ['Que regrette le poète à la fin ?', 'sa jeunesse gâchée', ['ses vacances', 'son chat'], '« Qu\'as-tu fait, ô toi que voilà, / De ta <strong>jeunesse</strong> ? » Il se reproche ce qu\'il en a fait.'],
        ['Quel est le registre de ce poème ?', 'lyrique et mélancolique : il exprime la tristesse du poète', ['comique', 'épique'], 'Le poète exprime ses <strong>sentiments</strong>, sa tristesse : c\'est le registre <strong>lyrique</strong>.'],
        ['Comment appelle-t-on un groupe de vers séparé par un blanc ?', 'une strophe', ['un paragraphe', 'un chapitre'], 'Dans un poème, les vers sont groupés en <strong>strophes</strong>.'],
      ] }),
      lxTexte('65', 'Le Renard et la Cigogne (le début)', { img: 'Jean-Baptiste Oudry - Renard et la cigogne (1747).jpg', leg: 'Le Renard et la Cigogne, peints par Jean-Baptiste Oudry en 1747', q: [
        ['Quel est le genre de ce texte ?', 'une fable, en vers', ['un conte', 'un documentaire'], 'Des animaux qui parlent, une petite histoire en vers, et bientôt une morale : c\'est une <strong>fable</strong>.'],
      ] }),
    ],
    theatre: [
      { id: 'medecin', titre: 'Le Médecin malgré lui (acte I, scène 1)', source: 'Molière, <em>Le Médecin malgré lui</em>, 1666', theatre: true, img: 'Molière le Médecin malgré lui.jpg', leg: 'Le Médecin malgré lui, gravure ancienne', texte: SCENE(`
SGANARELLE. — Non, je te dis que je n'en veux rien faire, et que c'est à moi de parler et d'être le maître.
MARTINE. — Et je te dis, moi, que je veux que tu vives à ma fantaisie, et que je ne me suis point mariée avec toi pour souffrir tes fredaines.
SGANARELLE. — Ô la grande fatigue que d'avoir une femme !
MARTINE. — Voyez un peu l'habile homme !
SGANARELLE. — Oui, habile homme : trouve-moi un faiseur de fagots qui sache, comme moi, raisonner des choses, qui ait servi six ans un fameux médecin, et qui ait su, dans son jeune âge, son rudiment par cœur.`), q: [
        ['Qui sont Sganarelle et Martine ?', 'un mari et sa femme', ['un père et sa fille', 'un médecin et sa malade'], '« Je ne me suis point <strong>mariée</strong> avec toi » : ce sont <strong>mari et femme</strong>.'],
        ['Que font-ils au début de la pièce ?', 'ils se disputent', ['ils se marient', 'ils soignent un malade'], 'Chacun veut être le maître : ils <strong>se disputent</strong>. C\'est une scène de ménage.'],
        ['Quel est le métier de Sganarelle ?', 'faiseur de fagots : il coupe du bois', ['médecin', 'boulanger'], 'Il se dit lui-même « <strong>faiseur de fagots</strong> » : il fait des fagots, des paquets de petit bois.'],
        ['De quoi Sganarelle se vante-t-il ?', 'd\'avoir servi un fameux médecin et d\'être savant', ['d\'être très riche', 'd\'être très fort'], 'Il a <strong>servi six ans un médecin</strong> : il se croit savant. Ce détail prépare la suite : on le fera passer pour un médecin !'],
        ['Que veut dire « vivre à ma fantaisie » ?', 'vivre comme je le veux', ['vivre dans un rêve', 'vivre loin de moi'], 'Martine veut que son mari vive <strong>comme elle le veut</strong>.'],
        ['Comment s\'appelle ce qu\'un personnage dit avant qu\'un autre lui réponde ?', 'une réplique', ['une didascalie', 'un vers'], 'Chaque prise de parole est une <strong>réplique</strong>. Les répliques s\'enchaînent : c\'est le dialogue.'],
        ['Quel est le genre de ce texte ?', 'une comédie, pièce de théâtre qui fait rire', ['une tragédie', 'un roman'], 'Molière a écrit des <strong>comédies</strong> : des pièces de théâtre qui font rire et finissent bien.'],
      ] },
      { id: 'proces', titre: 'Le procès du Renard', source: MNEMO + ', d\'après le Roman de Renart', theatre: true, img: 'ProcesDeRenart-BNF.jpg', leg: 'Le procès de Renart, enluminure d\'un manuscrit du Moyen Âge (Bibliothèque nationale de France)', texte: SCENE(`
<em>La cour du roi Noble, le lion. Tous les animaux sont réunis. Renart est amené devant le trône.</em>
NOBLE, <em>d'une voix puissante</em>. — Renart, tu es accusé d'avoir volé les jambons d'Ysengrin le loup. Qu'as-tu à dire ?
RENART, <em>la main sur le cœur</em>. — Majesté, je suis innocent comme un agneau qui vient de naître !
YSENGRIN, <em>furieux</em>. — Menteur ! On a trouvé du jambon dans ton terrier !
RENART. — Bien sûr, j'en garde toujours pour l'offrir à mes amis… Ysengrin, veux-tu goûter ?
<em>Les animaux éclatent de rire. Ysengrin devient rouge de colère.</em>
NOBLE, <em>à part</em>. — Ce Renart est un coquin… mais qu'il a de l'esprit !`), q: [
        ['Qui est le roi des animaux ?', 'Noble, le lion', ['Ysengrin, le loup', 'Renart'], 'La didascalie le dit : « la cour du roi <strong>Noble, le lion</strong> ».'],
        ['De quoi Renart est-il accusé ?', 'd\'avoir volé les jambons d\'Ysengrin', ['d\'avoir mangé un agneau', 'd\'avoir menti au roi'], 'Le roi le dit : il est accusé d\'avoir <strong>volé les jambons</strong> d\'Ysengrin.'],
        ['« Innocent comme un agneau qui vient de naître » : de quelle figure de style s\'agit-il ?', 'une comparaison', ['une métaphore', 'une rime'], 'L\'outil « <strong>comme</strong> » relie Renart et l\'agneau : c\'est une <strong>comparaison</strong>. Et c\'est drôle, venant d\'un voleur !'],
        ['Comment Renart se défend-il ?', 'il ment et fait rire tout le monde', ['il avoue tout', 'il s\'enfuit'], 'Il prétend garder le jambon pour l\'offrir… et en propose à sa victime ! Il <strong>ruse</strong> et fait rire.'],
        ['Que veut dire « à part » dans la dernière didascalie ?', 'le roi parle pour lui, les autres ne l\'entendent pas', ['le roi sort de scène', 'le roi parle très fort'], 'Un <strong>aparté</strong> : le personnage dit une phrase que seuls les spectateurs entendent.'],
        ['Que pense le roi de Renart ?', 'c\'est un coquin, mais il est très malin', ['il est innocent', 'il est bête'], '« Un <strong>coquin</strong>… mais qu\'il a de l\'<strong>esprit</strong> ! » Le roi admire sa ruse.'],
        ['Quel est le registre de cette scène ?', 'comique', ['tragique', 'pathétique'], 'Le mensonge énorme de Renart, le rire des animaux, la colère d\'Ysengrin : la scène est <strong>comique</strong>.'],
      ] },
      { id: 'interro', titre: 'L\'interrogatoire', source: MNEMO, theatre: true, img: 'Sherlock Holmes & Watson - The Adventure of the Empty House - Sidney Paget.jpg', leg: 'Sherlock Holmes, dessiné par Sidney Paget en 1903', texte: SCENE(`
<em>Le bureau de l'inspectrice Martin. Le jardinier, Monsieur Ronce, est assis en face d'elle.</em>
L'INSPECTRICE. — Monsieur Ronce, le collier de la comtesse a disparu hier soir, vers neuf heures. Où étiez-vous ?
M. RONCE. — Moi ? J'étais chez moi, inspectrice. Je dormais, comme tous les soirs.
L'INSPECTRICE. — Vous dormiez ? Pourtant, il a plu toute la soirée, et vos bottes sont pleines de boue fraîche.
M. RONCE, <em>il cache ses pieds sous la chaise</em>. — Euh… J'ai arrosé mes fleurs.
L'INSPECTRICE. — Sous la pluie ? À neuf heures du soir ?
M. RONCE, <em>il baisse la tête</em>. — … Bon. Je vais tout vous dire.`), q: [
        ['Qu\'est-ce qui a disparu ?', 'le collier de la comtesse', ['les bottes du jardinier', 'des fleurs'], 'L\'inspectrice le dit : <strong>le collier de la comtesse</strong> a disparu.'],
        ['Que prétend le jardinier ?', 'qu\'il dormait chez lui', ['qu\'il était au jardin', 'qu\'il était chez la comtesse'], 'Il dit : « <strong>Je dormais</strong>, comme tous les soirs. »'],
        ['Quel indice montre qu\'il ment ?', 'ses bottes pleines de boue fraîche', ['son collier', 'son chapeau mouillé'], 'S\'il avait dormi, ses bottes ne seraient pas pleines de <strong>boue fraîche</strong> : il est sorti sous la pluie.'],
        ['Que montre la didascalie « il cache ses pieds sous la chaise » ?', 'il est gêné : il a quelque chose à cacher', ['il a froid aux pieds', 'il veut dormir'], 'Ce geste montre sa <strong>gêne</strong> : il ne veut pas qu\'on regarde ses bottes.'],
        ['Pourquoi l\'explication « j\'ai arrosé mes fleurs » est-elle absurde ?', 'on n\'arrose pas sous la pluie, la nuit', ['il n\'a pas de fleurs', 'les fleurs n\'aiment pas l\'eau'], 'Il pleuvait, et il était neuf heures du soir : <strong>personne n\'arrose dans ces conditions</strong>.'],
        ['Quel est le genre de cette histoire ?', 'une histoire policière, jouée au théâtre', ['un conte merveilleux', 'une fable'], 'Une disparition, une enquêtrice, des indices, un suspect : c\'est une <strong>enquête policière</strong>, écrite comme une scène de théâtre.'],
        ['Quel est le registre de cette scène ?', 'dramatique : on attend de savoir la vérité', ['lyrique', 'merveilleux'], 'Les questions précises, le suspect qui se trouble : la tension monte jusqu\'à l\'aveu. C\'est <strong>dramatique</strong>.'],
      ] },
    ],
    doc: [
      { id: 'volcans', titre: 'Les volcans', source: MNEMO, img: 'Joseph Wright of Derby - Vesuvius from Portici.jpg', leg: 'Le Vésuve en éruption, peint par Joseph Wright of Derby vers 1774', texte: `Sous nos pieds, à des dizaines de kilomètres de profondeur, il fait si chaud que les roches fondent : elles forment le magma.
Le magma est plus léger que les roches qui l'entourent : il monte lentement vers la surface. Quand il trouve une fissure, il jaillit : c'est une éruption. Le magma qui sort s'appelle alors la lave.
Certains volcans sont calmes : la lave coule comme une rivière de feu. D'autres sont explosifs : ils projettent des cendres et des blocs de roche très haut dans le ciel.
En l'an soixante-dix-neuf, le Vésuve, en Italie, a enseveli la ville romaine de Pompéi sous les cendres. Les archéologues l'ont retrouvée presque intacte, dix-sept siècles plus tard.`, q: [
        ['Comment s\'appelle la roche fondue sous la terre ?', 'le magma', ['la lave', 'le cratère'], 'Sous la terre, c\'est le <strong>magma</strong> ; quand il sort, on l\'appelle la <strong>lave</strong>.'],
        ['Pourquoi le magma monte-t-il ?', 'parce qu\'il est plus léger que les roches autour', ['parce qu\'il est attiré par le soleil', 'parce que la pluie le pousse'], 'Le texte l\'explique : il est <strong>plus léger</strong>, alors il monte.'],
        ['Comment appelle-t-on la sortie du magma ?', 'une éruption', ['un tremblement de terre', 'une avalanche'], 'Quand le magma jaillit, c\'est une <strong>éruption</strong>.'],
        ['Que projettent les volcans explosifs ?', 'des cendres et des blocs de roche', ['de l\'eau chaude', 'de la neige'], 'Ils projettent <strong>des cendres et des blocs de roche</strong>.'],
        ['Quelle ville le Vésuve a-t-il ensevelie ?', 'Pompéi', ['Rome', 'Paris'], 'En soixante-dix-neuf, la ville romaine de <strong>Pompéi</strong> a été ensevelie sous les cendres.'],
        ['Ce texte est…', 'un documentaire scientifique', ['un récit d\'aventure', 'un conte'], 'Il explique un phénomène réel, sans personnage inventé : c\'est un <strong>documentaire</strong>.'],
      ] },
      { id: 'chateau', titre: 'La vie au château fort', source: MNEMO, img: 'Les Très Riches Heures du duc de Berry septembre.jpg', leg: 'Le château de Saumur, dans les Très Riches Heures du duc de Berry, vers 1440', texte: `Au Moyen Âge, le seigneur vit dans un château fort. D'abord en bois, les châteaux sont construits en pierre à partir du onzième siècle.
Le château est fait pour se défendre. Il est entouré de hauts murs, les remparts, et souvent d'un fossé rempli d'eau, les douves. Pour entrer, il faut passer sur le pont-levis, qu'on relève en cas d'attaque.
Au centre se dresse le donjon, la plus haute tour. C'est là que vit la famille du seigneur, et c'est le dernier refuge si l'ennemi entre.
Autour du château, les paysans cultivent les terres du seigneur. En échange de leur travail, il doit les protéger : en cas de guerre, ils se réfugient derrière les remparts.`, q: [
        ['Qui vit dans le château fort ?', 'le seigneur et sa famille', ['les paysans', 'le roi seulement'], 'Le <strong>seigneur</strong> vit dans le château, avec sa famille, dans le donjon.'],
        ['Comment s\'appellent les hauts murs du château ?', 'les remparts', ['les douves', 'le donjon'], 'Les murs sont les <strong>remparts</strong> ; le fossé plein d\'eau, ce sont les <strong>douves</strong>.'],
        ['À quoi sert le pont-levis ?', 'à empêcher l\'ennemi d\'entrer, en le relevant', ['à traverser la rivière', 'à monter dans le donjon'], 'On <strong>relève</strong> le pont-levis en cas d\'attaque : l\'ennemi ne peut plus passer.'],
        ['Qu\'est-ce que le donjon ?', 'la plus haute tour, au centre', ['la porte du château', 'la cave'], 'Le <strong>donjon</strong> est la plus haute tour, le dernier refuge.'],
        ['Que doit le seigneur aux paysans ?', 'il doit les protéger', ['il doit leur donner le château', 'il doit leur payer un salaire'], 'En échange de leur travail, il doit les <strong>protéger</strong>.'],
        ['À quelle période se passe ce qui est décrit ?', 'au Moyen Âge', ['dans l\'Antiquité', 'aujourd\'hui'], 'Le texte le dit dès le début : <strong>au Moyen Âge</strong>.'],
        ['Ce texte est…', 'un documentaire historique', ['un récit de chevalerie inventé', 'une pièce de théâtre'], 'Il explique comment on vivait vraiment au Moyen Âge : c\'est un <strong>documentaire</strong> d\'histoire.'],
      ] },
      { id: 'dinosaures', titre: 'Sur la piste des dinosaures', source: MNEMO, img: 'Concept drawing of Crystal Palace Dinosaurs (1854).jpg', leg: 'Les dinosaures du Crystal Palace, à Londres : le dessin de leurs sculptures, en 1854', texte: `Les dinosaures ont vécu sur la Terre pendant plus de cent cinquante millions d'années. Ils ont disparu il y a soixante-six millions d'années, bien avant l'apparition des premiers hommes.
Comment le sait-on ? Grâce aux fossiles : des os, des dents, des œufs ou des empreintes, transformés en pierre au fil du temps. Les savants qui les étudient sont les paléontologues.
Au dix-neuvième siècle, on connaissait encore très mal les dinosaures. À Londres, en 1854, on en a sculpté de grandeur nature : l'iguanodon y ressemble à un gros lézard à quatre pattes, avec une corne sur le nez. Aujourd'hui, on sait que cette « corne » était en fait… un pouce !
Les découvertes continuent : on sait maintenant que beaucoup de dinosaures avaient des plumes, et que les oiseaux sont leurs descendants.`, q: [
        ['Il y a combien de temps les dinosaures ont-ils disparu ?', 'soixante-six millions d\'années', ['six mille ans', 'cent ans'], 'Ils ont disparu il y a <strong>soixante-six millions d\'années</strong>, bien avant les premiers hommes.'],
        ['Qu\'est-ce qu\'un fossile ?', 'un reste d\'animal ou de plante transformé en pierre', ['un dinosaure vivant', 'un dessin ancien'], 'Os, dents, œufs, empreintes <strong>transformés en pierre</strong> : ce sont les fossiles.'],
        ['Comment s\'appellent les savants qui étudient les fossiles ?', 'les paléontologues', ['les astronomes', 'les archéologues'], 'Ce sont les <strong>paléontologues</strong>. (Les archéologues, eux, étudient les traces des hommes.)'],
        ['Quelle erreur faisait-on sur l\'iguanodon en 1854 ?', 'on prenait son pouce pour une corne sur le nez', ['on le croyait vivant', 'on pensait qu\'il volait'], 'Sa « corne » était en réalité <strong>un pouce</strong> ! Les savants se trompent parfois, puis corrigent.'],
        ['Qui sont les descendants des dinosaures ?', 'les oiseaux', ['les lézards', 'les crocodiles'], 'On sait aujourd\'hui que <strong>les oiseaux</strong> descendent des dinosaures.'],
        ['Ce texte est…', 'un documentaire', ['un récit inventé', 'un poème'], 'Il présente des connaissances scientifiques et leur histoire : c\'est un <strong>documentaire</strong>.'],
      ] },
    ],
  },
  /* =================================== 6e – 5e =================================== */
  65: {
    recit: [
      lxTexte('65', 'L\'Odyssée (le début)', { img: 'John William Waterhouse - Ulysses and the Sirens - Google Art Project.jpg', leg: 'Ulysse et les Sirènes, peint par John William Waterhouse en 1891', q: [
        ['Qui raconte, dans ce début ?', 'le poète, qui demande l\'aide de la Muse', ['Ulysse lui-même', 'Troie'], 'C\'est le <strong>poète</strong> (Homère) qui parle : il invoque la Muse pour chanter Ulysse.'],
      ] }),
      { id: 'cyclope', titre: 'Ulysse chez le Cyclope', source: MNEMO + ', d\'après Homère, <em>L\'Odyssée</em>, chant IX', img: 'Jakob Jordaens 009.jpg', leg: 'Ulysse dans la caverne de Polyphème, peint par Jacob Jordaens vers 1635', texte: `Ulysse et ses compagnons, poussés par la tempête, abordèrent l'île des Cyclopes, des géants qui n'ont qu'un œil au milieu du front. Ils entrèrent dans une immense caverne remplie de fromages.
Le soir, le maître des lieux rentra avec ses moutons : c'était Polyphème, un Cyclope énorme. Il ferma l'entrée avec un rocher que vingt chariots n'auraient pu déplacer, aperçut les étrangers, en saisit deux et les dévora.
Ulysse, au lieu de trembler, réfléchit. Il offrit au géant un vin très fort. « Quel est ton nom ? demanda Polyphème. — Mon nom est Personne », répondit Ulysse. Le Cyclope but, et s'endormit lourdement.
Alors les Grecs enfoncèrent un pieu brûlant dans son œil unique. Polyphème hurla ; les autres Cyclopes accoururent : « Qui t'attaque ? — Personne ! Personne me tue ! » Croyant qu'il délirait, ils repartirent.
Le lendemain, cachés sous le ventre des moutons, Ulysse et ses compagnons sortirent de la caverne.`, q: [
        ['Qu\'ont de particulier les Cyclopes ?', 'un seul œil au milieu du front', ['quatre bras', 'des ailes'], 'Les Cyclopes sont des géants qui n\'ont <strong>qu\'un œil</strong> au milieu du front.'],
        ['Pourquoi Ulysse et ses compagnons ne peuvent-ils pas sortir ?', 'un rocher énorme ferme la caverne', ['la porte est fermée à clé', 'la mer monte'], 'Polyphème ferme l\'entrée avec un <strong>rocher</strong> que vingt chariots n\'auraient pu déplacer.'],
        ['Pourquoi Ulysse dit-il s\'appeler « Personne » ?', 'pour que les autres Cyclopes ne comprennent pas qui attaque', ['parce qu\'il a oublié son nom', 'pour être poli'], 'Quand Polyphème crie « <strong>Personne</strong> me tue ! », les autres croient que personne ne l\'attaque. C\'est la <strong>ruse</strong> d\'Ulysse.'],
        ['Comment les Grecs sortent-ils de la caverne ?', 'cachés sous le ventre des moutons', ['en volant', 'en creusant un tunnel'], 'Le Cyclope aveugle tâte le dos des moutons ; les Grecs sont <strong>sous leur ventre</strong>.'],
        ['Quelle qualité d\'Ulysse ce récit met-il en valeur ?', 'la ruse, l\'intelligence', ['la force', 'la beauté'], 'Ulysse ne peut pas vaincre le géant par la force : il le vainc par la <strong>ruse</strong>.'],
        ['À quel genre appartient l\'Odyssée ?', 'l\'épopée', ['le roman policier', 'le documentaire'], 'Un long récit des exploits d\'un héros, avec des créatures merveilleuses et des dieux : c\'est une <strong>épopée</strong>.'],
        ['Quel est le registre de ce récit ?', 'épique : il grandit les exploits d\'un héros', ['lyrique', 'comique seulement'], 'Un géant, un danger mortel, un héros qui triomphe : c\'est <strong>épique</strong>. (Le jeu de mots sur « Personne » ajoute un peu de comique.)'],
      ] },
      { id: 'renart', titre: 'Renart et les anguilles', source: MNEMO + ', d\'après le <em>Roman de Renart</em> (XIIe siècle)', img: 'RenartPuisDet.jpg', leg: 'Renart, dans un manuscrit du Roman de Renart (Moyen Âge)', texte: `C'était l'hiver. Renart n'avait plus rien à manger, et sa famille mourait de faim. Au bord du chemin, il vit arriver la charrette de deux marchands de poissons, chargée de paniers d'anguilles et de harengs.
Renart eut une idée. Il se coucha au milieu du chemin, les pattes en l'air, la langue pendante, comme s'il était mort. « Regarde, un renard mort ! dit un marchand. Sa fourrure vaut bien quelques sous ! » Ils le jetèrent sur la charrette, au milieu des poissons.
Pendant que les marchands bavardaient, Renart, sans bruit, avala des harengs et se passa autour du cou des colliers d'anguilles. Puis il sauta de la charrette.
« Merci, messieurs ! leur cria-t-il. Gardez la fourrure, je garde les anguilles ! » Et il s'enfuit vers son terrier, où sa femme Hermeline et ses enfants l'accueillirent avec joie.`, q: [
        ['Pourquoi Renart cherche-t-il de la nourriture ?', 'c\'est l\'hiver et sa famille meurt de faim', ['il veut faire une fête', 'il veut vendre des poissons'], 'Le texte commence ainsi : <strong>c\'est l\'hiver</strong>, et sa famille <strong>meurt de faim</strong>.'],
        ['Quelle ruse Renart utilise-t-il ?', 'il fait semblant d\'être mort', ['il se déguise en marchand', 'il achète les poissons'], 'Il se couche les pattes en l\'air, la langue pendante : il <strong>fait le mort</strong>.'],
        ['Pourquoi les marchands le prennent-ils sur la charrette ?', 'pour vendre sa fourrure', ['pour le soigner', 'pour le manger'], '« Sa <strong>fourrure</strong> vaut bien quelques sous ! » Ils pensent en tirer de l\'argent.'],
        ['Qui est Hermeline ?', 'la femme de Renart', ['une marchande', 'une anguille'], 'Hermeline est <strong>la femme de Renart</strong>, qui l\'attend au terrier.'],
        ['Que montre la dernière phrase de Renart aux marchands ?', 'il se moque d\'eux', ['il les remercie sincèrement', 'il s\'excuse'], '« Gardez la fourrure, je garde les anguilles ! » Il <strong>se moque</strong> d\'eux : ce sont eux qui ont été dupés.'],
        ['De quand date le Roman de Renart ?', 'du Moyen Âge', ['de l\'Antiquité', 'du vingtième siècle'], 'Le Roman de Renart a été écrit au <strong>Moyen Âge</strong>, à partir du douzième siècle.'],
        ['Quel est le registre de ce récit ?', 'comique', ['tragique', 'lyrique'], 'Le rusé qui trompe les naïfs et se moque d\'eux : c\'est <strong>comique</strong>.'],
      ] },
    ],
    poesie: [
      lxTexte('65', 'Demain, dès l\'aube', { img: 'Villequier.JPG', leg: 'Villequier, au bord de la Seine, où repose Léopoldine Hugo', q: [
        ['Combien de strophes compte ce poème ?', 'trois', ['quatre', 'deux'], 'Le poème compte <strong>trois strophes</strong> de quatre vers : trois quatrains.'],
      ] }),
      lxRecit('mignonne', { img: 'Redoute - Rosa gallica pontiana.jpg', leg: 'Une rose, peinte par Pierre-Joseph Redouté (début du XIXe siècle)', q: [
        ['À qui parle le poète ?', 'à une jeune fille, sa « Mignonne »', ['à une rose', 'à un ami'], 'Il s\'adresse à une jeune fille qu\'il appelle « <strong>Mignonne</strong> ».'],
        ['Que propose le poète au début ?', 'd\'aller voir une rose', ['de cueillir des fruits', 'de faire un voyage'], '« Mignonne, allons voir si la <strong>rose</strong>… »'],
        ['Qu\'est-il arrivé à la rose le soir ?', 'elle a perdu sa beauté', ['elle s\'est ouverte', 'elle a été cueillie'], 'Le matin, elle était belle ; le soir, ses <strong>beautés sont tombées</strong>.'],
        ['Que représente la rose dans ce poème ?', 'la jeunesse et la beauté, qui passent vite', ['l\'amour éternel', 'le jardin du poète'], 'La rose qui fane en un jour montre que <strong>la jeunesse passe vite</strong>.'],
        ['Que conseille le poète à la fin ?', 'de profiter de sa jeunesse', ['de planter des roses', 'de rester chez soi'], '« <strong>Cueillez</strong> votre jeunesse » : profitez-en avant qu\'elle ne fane.'],
        ['Quel est le registre de ce poème ?', 'lyrique', ['épique', 'comique'], 'Le poète exprime ses sentiments et une méditation sur le temps : c\'est <strong>lyrique</strong>.'],
      ] }),
      lxRecit('chanson-automne', { img: 'Levitan Autumn leaves 1879 gtg.jpg', leg: 'Feuilles d\'automne, peintes par Isaac Levitan en 1879', q: [
        ['Quelle saison évoque ce poème ?', 'l\'automne', ['le printemps', 'l\'été'], 'Le titre et les « violons de l\'<strong>automne</strong> » le disent.'],
        ['« Les sanglots longs des violons » : à quoi le son des violons est-il comparé ?', 'à des pleurs', ['à des rires', 'à des chants d\'oiseaux'], 'Les <strong>sanglots</strong>, ce sont des pleurs : la musique semble pleurer.'],
        ['Les vers de ce poème sont…', 'très courts', ['très longs', 'tous de douze syllabes'], 'Les vers ont seulement <strong>quatre ou trois syllabes</strong> : cela donne une musique lente et triste.'],
        ['À quoi le poète se compare-t-il à la fin ?', 'à une feuille morte emportée par le vent', ['à un violon', 'à un arbre'], '« Pareil à la / <strong>Feuille morte</strong> » : il se sent emporté, sans force.'],
        ['Quel sentiment exprime le poète ?', 'la tristesse, la mélancolie', ['la colère', 'la joie'], 'Pleurs, souvenirs, feuille morte : c\'est la <strong>mélancolie</strong>.'],
        ['Quel est le registre de ce poème ?', 'lyrique', ['comique', 'épique'], 'Le poète exprime ses sentiments personnels : c\'est <strong>lyrique</strong>.'],
      ] }),
    ],
    theatre: [
      lxTexte('65', 'L\'Avare (acte IV, scène 7)', { theatre: true, img: 'Harpagon, dans la piece de l\'Avare (de Moliere) (BM 1871,1209.2550).jpg', leg: 'Harpagon, dans L\'Avare de Molière, gravure (British Museum)', q: [
        ['Pourquoi Harpagon pose-t-il tant de questions sans réponse ?', 'il est affolé et ne sait plus quoi faire', ['il interroge le public pour un jeu', 'il fait un exercice de grammaire'], 'Qui ? Où ? Que faire ? Ces questions montrent son <strong>affolement</strong>.'],
      ] }),
      { id: 'jourdain', titre: 'Le Bourgeois gentilhomme (acte II, scène 4)', source: 'Molière, <em>Le Bourgeois gentilhomme</em>, 1670', theatre: true, img: 'Man en vrouw in duel met degens Le Bourgeois Gentil-Homme (titel op object), RP-P-OB-66.278.jpg', leg: 'Une scène du Bourgeois gentilhomme, gravure ancienne (Rijksmuseum)', texte: SCENE(`
MAÎTRE DE PHILOSOPHIE. — Tout ce qui n'est point prose est vers ; et tout ce qui n'est point vers est prose.
MONSIEUR JOURDAIN. — Et comme l'on parle, qu'est-ce que c'est donc que cela ?
MAÎTRE DE PHILOSOPHIE. — De la prose.
MONSIEUR JOURDAIN. — Quoi ? quand je dis : « Nicole, apportez-moi mes pantoufles, et me donnez mon bonnet de nuit », c'est de la prose ?
MAÎTRE DE PHILOSOPHIE. — Oui, Monsieur.
MONSIEUR JOURDAIN. — Par ma foi ! il y a plus de quarante ans que je dis de la prose sans que j'en susse rien, et je vous suis le plus obligé du monde de m'avoir appris cela.`), q: [
        ['Qui donne une leçon à Monsieur Jourdain ?', 'le maître de philosophie', ['Nicole', 'un médecin'], 'C\'est le <strong>maître de philosophie</strong>, l\'un des professeurs que Monsieur Jourdain paie.'],
        ['Qu\'est-ce que la prose ?', 'la façon d\'écrire et de parler ordinaire, sans vers', ['la poésie', 'une langue étrangère'], 'La <strong>prose</strong>, c\'est le langage ordinaire, qui n\'est pas découpé en vers.'],
        ['Qu\'apprend Monsieur Jourdain avec étonnement ?', 'qu\'il fait de la prose depuis toujours', ['qu\'il est poète', 'qu\'il parle mal'], 'Il découvre qu\'il « dit de la prose » depuis <strong>plus de quarante ans</strong> sans le savoir.'],
        ['Pourquoi cette scène fait-elle rire ?', 'Monsieur Jourdain s\'émerveille d\'une chose très simple', ['le maître tombe par terre', 'Nicole se met en colère'], 'Il est ébahi par une évidence : son <strong>naïveté</strong> fait rire. C\'est le comique de caractère.'],
        ['Que veut Monsieur Jourdain, le « bourgeois gentilhomme » ?', 'devenir un noble, un homme de qualité', ['devenir professeur', 'devenir pauvre'], 'Bourgeois riche, il veut <strong>imiter les nobles</strong> : d\'où ses leçons de danse, d\'armes et de philosophie.'],
        ['Cette pièce est écrite…', 'en prose', ['en vers', 'en alexandrins'], 'Justement : les personnages parlent <strong>en prose</strong>, comme dans la vie.'],
        ['Quel est le genre de cette pièce ?', 'une comédie', ['une tragédie', 'une épopée'], 'Molière se moque d\'un personnage ridicule pour faire rire : c\'est une <strong>comédie</strong>.'],
      ] },
      { id: 'scapin', titre: 'Les Fourberies de Scapin (acte II, scène 7)', source: 'Molière, <em>Les Fourberies de Scapin</em>, 1671 (extrait)', theatre: true, img: 'Daumier - Scapin, 1860-1862.jpg', leg: 'Scapin, peint par Honoré Daumier vers 1860', texte: SCENE(`
<em>Scapin fait croire au vieux Géronte que son fils Léandre a été enlevé par un Turc, sur une galère, et que le Turc réclame cinq cents écus.</em>
SCAPIN. — C'est à vous, Monsieur, d'aviser promptement aux moyens de sauver des fers un fils que vous aimez avec tant de tendresse.
GÉRONTE. — Que diable allait-il faire dans cette galère ?
SCAPIN. — Il ne songeait pas à ce qui est arrivé.
GÉRONTE. — Va-t'en, Scapin, va-t'en vite dire à ce Turc que je vais envoyer la justice après lui.
SCAPIN. — La justice en pleine mer ! Vous moquez-vous des gens ?
GÉRONTE. — Que diable allait-il faire dans cette galère ?`), q: [
        ['Qui est Scapin ?', 'un valet rusé', ['le fils de Géronte', 'un Turc'], 'Scapin est un <strong>valet</strong> plein de ruses : le titre parle de ses « fourberies », ses tromperies.'],
        ['Que réclame le Turc, d\'après Scapin ?', 'cinq cents écus', ['une galère', 'Géronte lui-même'], 'Il réclame une rançon de <strong>cinq cents écus</strong>. En vérité, Scapin a tout inventé pour tirer de l\'argent au vieil avare.'],
        ['Quelle réplique Géronte répète-t-il ?', '« Que diable allait-il faire dans cette galère ? »', ['« Au voleur ! »', '« Va-t\'en, Scapin »'], 'Il la répète sans cesse : c\'est un <strong>comique de répétition</strong>. La réplique est devenue proverbiale.'],
        ['Pourquoi Géronte répète-t-il cette question au lieu de payer ?', 'il est avare et ne veut pas donner son argent', ['il est sourd', 'il ne comprend pas le français'], 'Plutôt que de payer pour sauver son fils, il se lamente : il est <strong>avare</strong>.'],
        ['Pourquoi l\'idée d\'envoyer « la justice en pleine mer » est-elle ridicule ?', 'on ne peut pas poursuivre un bateau en haute mer avec des juges', ['la mer est trop froide', 'le Turc est un juge'], 'Scapin se moque : la justice ne peut rien <strong>en pleine mer</strong>. Géronte cherche n\'importe quelle solution pour ne pas payer.'],
        ['À quoi sert la phrase en italique au début ?', 'à expliquer la situation avant la scène', ['à dire une réplique', 'à donner la morale'], 'C\'est une <strong>didascalie</strong> ajoutée pour comprendre ce qui se passe avant l\'extrait.'],
        ['Quel est le registre de cette scène ?', 'comique', ['tragique', 'lyrique'], 'Le valet rusé qui berne le vieil avare, la répétition : c\'est <strong>comique</strong>.'],
      ] },
    ],
    doc: [
      { id: 'olympie', titre: 'Les Jeux olympiques de l\'Antiquité', source: MNEMO, img: 'Discobolus in National Roman Museum Palazzo Massimo alle Terme.JPG', leg: 'Le Discobole, copie romaine d\'une statue grecque de Myron (Ve siècle avant notre ère), Rome', texte: `Les premiers Jeux olympiques ont eu lieu en Grèce, à Olympie, en 776 avant notre ère, selon la tradition. Ils se déroulaient tous les quatre ans, en l'honneur de Zeus, le roi des dieux.
Pendant les Jeux, une trêve sacrée était proclamée : les cités grecques arrêtaient de se faire la guerre, pour que les athlètes et les spectateurs puissent voyager sans danger.
Les épreuves étaient la course à pied, la lutte, le pugilat, ancêtre de la boxe, les courses de chars, et le pentathlon : course, saut, lancer du disque, lancer du javelot et lutte. Les athlètes concouraient nus.
Le vainqueur ne recevait ni or ni argent, mais une couronne d'olivier. Dans sa cité, pourtant, il devenait un héros : on composait des poèmes en son honneur et on sculptait sa statue.`, q: [
        ['Où avaient lieu les Jeux olympiques ?', 'à Olympie, en Grèce', ['à Rome', 'à Athènes'], 'Le nom des Jeux vient de la ville d\'<strong>Olympie</strong>, en Grèce.'],
        ['En l\'honneur de quel dieu étaient-ils organisés ?', 'Zeus', ['Apollon', 'Poséidon'], 'Les Jeux honoraient <strong>Zeus</strong>, le roi des dieux.'],
        ['Qu\'était la trêve sacrée ?', 'un arrêt des guerres pendant les Jeux', ['une course sacrée', 'une prière à Zeus'], 'Les cités <strong>arrêtaient de se faire la guerre</strong> pour que chacun puisse venir aux Jeux.'],
        ['Qu\'est-ce que le pentathlon ?', 'une épreuve de cinq disciplines', ['une course de chars', 'un combat de boxe'], 'Penta veut dire « cinq » en grec : course, saut, disque, javelot et lutte, <strong>cinq épreuves</strong>.'],
        ['Que recevait le vainqueur ?', 'une couronne d\'olivier', ['une médaille d\'or', 'un sac d\'argent'], 'Il recevait seulement une <strong>couronne d\'olivier</strong>, mais une gloire immense.'],
        ['Que montre la statue du Discobole ?', 'un athlète qui lance le disque', ['un dieu grec', 'un soldat'], 'Le <strong>Discobole</strong>, c\'est le lanceur de disque, l\'une des épreuves du pentathlon.'],
        ['Ce texte est…', 'un documentaire historique', ['un mythe', 'une épopée'], 'Il présente des faits d\'histoire, sans personnage inventé : c\'est un <strong>documentaire</strong>.'],
      ] },
      { id: 'cathedrale', titre: 'Les cathédrales gothiques', source: MNEMO, img: 'Facade de la Cathédrale de Reims - Parvis.jpg', leg: 'La façade de la cathédrale Notre-Dame de Reims', texte: `À partir du douzième siècle, on construit en France de grandes cathédrales d'un style nouveau, qu'on appellera plus tard « gothique » : Saint-Denis, Chartres, Reims, Amiens.
Leur secret, c'est la croisée d'ogives : des arcs de pierre qui se croisent sous la voûte et répartissent son poids sur des piliers. À l'extérieur, les arcs-boutants épaulent les murs. Ainsi, les murs n'ont plus besoin d'être épais : on peut les percer de grandes fenêtres.
Ces fenêtres sont fermées par des vitraux, des morceaux de verre coloré assemblés avec du plomb. Ils racontent la Bible en images à des fidèles qui, pour la plupart, ne savaient pas lire.
Bâtir une cathédrale demandait souvent plus d'un siècle de travail, et des centaines d'ouvriers : tailleurs de pierre, charpentiers, verriers, sculpteurs.`, q: [
        ['À partir de quand construit-on les cathédrales gothiques ?', 'à partir du douzième siècle', ['dans l\'Antiquité', 'au vingtième siècle'], 'Le texte le dit : <strong>à partir du douzième siècle</strong>, en plein Moyen Âge.'],
        ['À quoi sert la croisée d\'ogives ?', 'à répartir le poids de la voûte sur des piliers', ['à décorer les fenêtres', 'à faire sonner les cloches'], 'Les arcs de pierre qui se croisent <strong>répartissent le poids</strong> de la voûte.'],
        ['Que permettent les arcs-boutants ?', 'des murs moins épais, percés de grandes fenêtres', ['des tours plus hautes', 'des cloches plus lourdes'], 'Les arcs-boutants épaulent les murs : ils peuvent être plus minces, avec de <strong>grandes fenêtres</strong>.'],
        ['Qu\'est-ce qu\'un vitrail ?', 'des morceaux de verre coloré assemblés avec du plomb', ['un tableau peint sur le mur', 'une statue de pierre'], 'Le <strong>vitrail</strong> est fait de verre coloré tenu par du plomb.'],
        ['Pourquoi les vitraux racontent-ils la Bible en images ?', 'la plupart des fidèles ne savaient pas lire', ['les images étaient moins chères', 'les livres étaient interdits'], 'Les images permettaient de comprendre les histoires <strong>sans savoir lire</strong>.'],
        ['Combien de temps durait souvent la construction ?', 'plus d\'un siècle', ['quelques mois', 'dix ans'], 'Bâtir une cathédrale demandait souvent <strong>plus d\'un siècle</strong>.'],
        ['Ce texte est…', 'un documentaire', ['un récit de chevalerie', 'un poème'], 'Il explique, avec des mots techniques définis, comment on bâtissait : c\'est un <strong>documentaire</strong>.'],
      ] },
      { id: 'carcassonne', titre: 'Carcassonne, une ville fortifiée', source: MNEMO, img: 'Ramparts of the historic fortified city of Carcassone 05.jpg', leg: 'Les remparts de la cité de Carcassonne', texte: `Sur une colline du sud de la France se dresse la cité de Carcassonne. Avec ses deux enceintes de remparts, longues de trois kilomètres, et ses cinquante-deux tours, c'est l'une des plus grandes villes fortifiées d'Europe.
Les premiers murs ont été construits par les Romains. Au Moyen Âge, la cité a été agrandie et renforcée : entre les deux enceintes, un espace découvert, les lices, permettait de piéger les assaillants.
Au dix-neuvième siècle, la cité tombait en ruine, et l'on pensait la démolir. L'architecte Viollet-le-Duc l'a restaurée entre 1853 et 1879. Il lui a rendu ses tours, mais il a parfois imaginé ce qu'il ne savait pas : les toits pointus d'ardoise, par exemple, ressemblent plus aux châteaux du nord qu'à ceux du Midi.
Aujourd'hui, Carcassonne est inscrite au patrimoine mondial de l'Unesco, et des millions de visiteurs viennent chaque année parcourir ses remparts.`, q: [
        ['Combien Carcassonne a-t-elle d\'enceintes de remparts ?', 'deux', ['une', 'cinq'], 'La cité a <strong>deux enceintes</strong>, avec cinquante-deux tours.'],
        ['Qui a construit les premiers murs ?', 'les Romains', ['les Grecs', 'Viollet-le-Duc'], 'Les premiers murs sont <strong>romains</strong> ; ils ont été renforcés au Moyen Âge.'],
        ['À quoi servaient les lices ?', 'à piéger les assaillants entre les deux enceintes', ['à organiser des fêtes', 'à garder les chevaux'], 'Les assaillants qui franchissaient la première enceinte étaient <strong>piégés</strong> à découvert.'],
        ['Qui a restauré la cité au dix-neuvième siècle ?', 'l\'architecte Viollet-le-Duc', ['un roi de France', 'les Romains'], '<strong>Viollet-le-Duc</strong> l\'a restaurée, et l\'a sauvée de la démolition.'],
        ['Quel reproche peut-on faire à cette restauration ?', 'Viollet-le-Duc a imaginé des détails, comme les toits d\'ardoise', ['il a démoli des tours', 'il a construit trop vite'], 'Il a parfois <strong>inventé</strong> : les toits pointus d\'ardoise ne sont pas ceux du Midi.'],
        ['Ce texte est…', 'un documentaire', ['un récit de chevalerie', 'une pièce de théâtre'], 'Il présente un monument réel et son histoire : c\'est un <strong>documentaire</strong>.'],
      ] },
    ],
  },
  /* =================================== 4e – 3e =================================== */
  43: {
    recit: [
      lxTexte('43', 'Le Horla (le début)', { img: 'Horla-Apparition.png', leg: 'Une illustration du Horla de Maupassant (édition de 1908)', q: [
        ['Quel est le genre du Horla ?', 'une nouvelle fantastique', ['un roman policier', 'une fable'], 'Un récit court, où le narrateur sera hanté par un être invisible : c\'est une <strong>nouvelle fantastique</strong>.'],
      ] }),
      lxTexte('43', 'Germinal (le début)', { img: 'Mineur par Constantin Meunier (Charleroi) - 03.jpg', leg: 'Un mineur, sculpté par Constantin Meunier (Charleroi)', q: [
        ['Quel est le genre de Germinal ?', 'un roman naturaliste', ['une épopée', 'une nouvelle fantastique'], 'Zola veut montrer la vie des mineurs avec la précision d\'un savant : c\'est un <strong>roman naturaliste</strong>.'],
        ['Que suggère ce personnage seul dans la nuit ?', 'un homme perdu, sans abri ni travail', ['un voyageur heureux', 'un soldat en mission'], 'Seul, sur une route droite, dans le noir : c\'est un homme <strong>démuni</strong>. Il s\'appelle Étienne Lantier et cherche du travail.'],
      ] }),
      { id: 'parure', titre: 'La Parure (le début)', source: 'Guy de Maupassant, <em>La Parure</em>, 1884', img: 'La Parure - Gil Blas.jpg', leg: 'La Parure, dans le journal Gil Blas', texte: `C'était une de ces jolies et charmantes filles, nées, comme par une erreur du destin, dans une famille d'employés. Elle n'avait pas de dot, pas d'espérances, aucun moyen d'être connue, comprise, aimée, épousée par un homme riche et distingué ; et elle se laissa marier avec un petit commis du ministère de l'Instruction publique.`, q: [
        ['Dans quel milieu est née l\'héroïne ?', 'dans une famille d\'employés, modeste', ['dans une famille noble', 'dans une famille de paysans'], 'Elle est née « dans une famille d\'<strong>employés</strong> » : un milieu modeste.'],
        ['« Comme par une erreur du destin » : que pense l\'héroïne ?', 'qu\'elle méritait une vie plus riche', ['qu\'elle est heureuse', 'qu\'elle a eu de la chance'], 'Elle se croit faite pour le luxe : sa naissance modeste lui semble une <strong>erreur</strong>.'],
        ['Qu\'est-ce qu\'une dot ?', 'l\'argent qu\'une jeune fille apportait en se mariant', ['un bijou', 'un diplôme'], 'Au dix-neuvième siècle, la <strong>dot</strong> était la somme apportée par la famille de la mariée.'],
        ['« Connue, comprise, aimée, épousée » : quel procédé reconnaît-on ?', 'une gradation, une énumération qui monte', ['une comparaison', 'une antithèse'], 'Les verbes s\'enchaînent jusqu\'au rêve suprême, « épousée » par un riche : c\'est une <strong>gradation</strong>.'],
        ['Qui épouse-t-elle finalement ?', 'un petit commis de ministère', ['un homme riche et distingué', 'un ministre'], '« Elle se laissa marier avec un <strong>petit commis</strong> » : un employé de bureau modeste.'],
        ['« Elle se laissa marier » : que suggère cette expression ?', 'elle subit ce mariage sans enthousiasme', ['elle est folle de joie', 'elle choisit son mari avec soin'], 'Elle « se laisse » faire : ce mariage est une <strong>résignation</strong>, pas un choix amoureux.'],
        ['À quel mouvement littéraire appartient Maupassant ?', 'le réalisme', ['le romantisme', 'le classicisme'], 'Maupassant peint la société telle qu\'elle est, avec ses rêves et ses humiliations : c\'est le <strong>réalisme</strong>.'],
      ] },
    ],
    poesie: [
      lxTexte('43', 'Le Dormeur du val', { img: 'Gustave Courbet - The Source of the Loue - WGA05511.jpg', leg: 'La Source de la Loue, peinte par Gustave Courbet vers 1864', q: [
        ['Quel est le registre dominant à la fin du poème ?', 'pathétique et tragique : un jeune soldat est mort', ['comique', 'merveilleux'], 'La découverte du soldat mort bouleverse le lecteur : le poème devient <strong>pathétique</strong>.'],
      ] }),
      lxTexte('43', 'L\'Albatros', { img: 'Wandering Albatross- east of the Tasman Peninsula.jpg', leg: 'Un albatros hurleur en vol, au large de la Tasmanie', q: [
        ['Quel est le registre de ce poème ?', 'lyrique : le poète parle de sa propre condition', ['comique', 'épique'], 'Le poète se reconnaît dans l\'oiseau : il exprime sa <strong>souffrance</strong> d\'être incompris. C\'est lyrique.'],
      ] }),
      lxRecit('mirabeau', { img: 'Paris 16e - Pont Mirabeau - La Ville de Paris (Jean-Antoine Injalbert) 01.jpg', leg: 'Une statue du pont Mirabeau, à Paris, par Jean-Antoine Injalbert', q: [
        ['Que voit couler le poète sous le pont Mirabeau ?', 'la Seine', ['le Rhône', 'la Loire'], '« Sous le pont Mirabeau coule <strong>la Seine</strong> » : le pont est à Paris.'],
        ['Qu\'est-ce que la Seine qui coule représente ?', 'le temps qui passe et l\'amour qui s\'en va', ['la joie de vivre', 'la guerre'], 'L\'eau qui coule sans revenir, c\'est <strong>le temps</strong>, et l\'amour perdu.'],
        ['Que remarque-t-on dans la ponctuation du poème ?', 'il n\'y a aucune ponctuation', ['il y a beaucoup de points d\'exclamation', 'chaque vers finit par un point'], 'Apollinaire a <strong>supprimé la ponctuation</strong> : les vers coulent comme l\'eau.'],
        ['« Vienne la nuit sonne l\'heure / Les jours s\'en vont je demeure » : comment appelle-t-on ces vers qui reviennent ?', 'un refrain', ['une rime', 'une strophe'], 'Ils reviennent entre les strophes, comme dans une chanson : c\'est un <strong>refrain</strong>.'],
        ['« Les jours s\'en vont je demeure » : quelle opposition le poète exprime-t-il ?', 'le temps passe, mais lui reste avec son chagrin', ['le jour et la nuit', 'la ville et la campagne'], 'Tout s\'en va, lui <strong>demeure</strong> : c\'est une <strong>antithèse</strong> qui dit la solitude.'],
        ['Quel est le registre de ce poème ?', 'lyrique', ['épique', 'satirique'], 'Le poète exprime la mélancolie d\'un amour perdu : c\'est <strong>lyrique</strong>.'],
      ] }),
    ],
    theatre: [
      { id: 'cid', titre: 'Le Cid (acte I, scène 5)', source: 'Pierre Corneille, <em>Le Cid</em>, 1637 (extrait)', theatre: true, vers: true, img: 'Rodrigue as-tu du coeur? (Le Cid) LACMA 54.71.72.jpg', leg: '« Rodrigue, as-tu du cœur ? », caricature d\'Honoré Daumier (XIXe siècle)', texte: SCENE(`
<em>Don Diègue, vieux et glorieux guerrier, vient d'être giflé par le Comte, le père de Chimène, que son fils Rodrigue aime.</em>
DON DIÈGUE. — Rodrigue, as-tu du cœur ?
DON RODRIGUE. — Tout autre que mon père / L'éprouverait sur l'heure.
DON DIÈGUE. — Agréable colère ! / Digne ressentiment à ma douleur bien doux ! / Je reconnais mon sang à ce noble courroux ; / Ma jeunesse revit en cette ardeur si prompte. / Viens, mon fils, viens, mon sang, viens réparer ma honte ; / Viens me venger.
DON RODRIGUE. — De quoi ?
DON DIÈGUE. — D'un affront si cruel, / Qu'à l'honneur de tous deux il porte un coup mortel : / D'un soufflet.`), q: [
        ['Que veut dire « as-tu du cœur ? » ici ?', 'as-tu du courage ?', ['es-tu amoureux ?', 'es-tu malade ?'], 'Au dix-septième siècle, le <strong>cœur</strong> désigne aussi le <strong>courage</strong>.'],
        ['Pourquoi Rodrigue répond-il « Tout autre que mon père l\'éprouverait sur l\'heure » ?', 'il se sent offensé par la question, et le prouverait à tout autre', ['il refuse d\'aider son père', 'il ne comprend pas la question'], 'Douter de son courage est une insulte : tout autre que son père, il le <strong>provoquerait en duel</strong>.'],
        ['Qu\'est-ce qu\'un « soufflet » ?', 'une gifle', ['un coup d\'épée', 'une insulte écrite'], 'Le <strong>soufflet</strong> est une gifle : un affront terrible pour un noble.'],
        ['Que demande Don Diègue à son fils ?', 'de le venger', ['de partir à la guerre', 'd\'épouser Chimène'], '« Viens <strong>me venger</strong> » : trop vieux pour se battre, il confie sa vengeance à son fils.'],
        ['Pourquoi cette vengeance est-elle un dilemme tragique pour Rodrigue ?', 'il devra combattre le père de la femme qu\'il aime', ['il ne sait pas se battre', 'il a peur de son père'], 'L\'offenseur est le père de <strong>Chimène</strong> : venger son père, c\'est perdre son amour. C\'est le célèbre <strong>dilemme cornélien</strong>.'],
        ['Comment sont écrits ces vers ?', 'en alexandrins, partagés entre les personnages', ['en vers de huit syllabes', 'en prose'], 'Les vers ont <strong>douze syllabes</strong> ; certains sont partagés entre deux répliques (« Rodrigue, as-tu du cœur ? — Tout autre que mon père »).'],
        ['À quel genre appartient Le Cid ?', 'la tragi-comédie, proche de la tragédie', ['la farce', 'le roman'], 'Corneille l\'a appelée <strong>tragi-comédie</strong> : des héros nobles, un dilemme, mais une fin heureuse.'],
      ] },
      { id: 'ruyblas', titre: 'Ruy Blas (acte III, scène 2)', source: 'Victor Hugo, <em>Ruy Blas</em>, 1838 (le début de la tirade)', theatre: true, vers: true, img: 'Ruy Blas 3e costume, 3178.jpg', leg: 'Un costume de Ruy Blas, dessin du XIXe siècle (Maison de Victor Hugo)', texte: SCENE(`
<em>Ruy Blas, devenu ministre, surprend les autres ministres en train de se partager les richesses de l'Espagne.</em>
RUY BLAS. — Bon appétit, messieurs ! — Ô ministres intègres ! / Conseillers vertueux ! voilà votre façon / De servir, serviteurs qui pillez la maison ! / Donc vous n'avez pas honte et vous choisissez l'heure, / L'heure sombre où l'Espagne agonisante pleure ! / Donc vous n'avez ici pas d'autres intérêts / Que d'emplir votre poche et vous enfuir après !`), q: [
        ['À qui s\'adresse Ruy Blas ?', 'aux ministres du roi', ['au roi', 'au peuple'], 'Il interpelle les <strong>ministres</strong> : « Bon appétit, messieurs ! »'],
        ['« Bon appétit, messieurs ! » : quel est le sens de cette formule ?', 'elle est ironique : les ministres dévorent les richesses du pays', ['Ruy Blas les invite à dîner', 'Ruy Blas a faim'], 'Ils ne mangent pas : ils <strong>pillent</strong>. La politesse est <strong>ironique</strong>.'],
        ['« Ô ministres intègres ! Conseillers vertueux ! » : quelle figure reconnaît-on ?', 'l\'antiphrase : dire le contraire de ce qu\'on pense', ['la comparaison', 'la personnification'], 'Ruy Blas pense qu\'ils sont malhonnêtes : il dit « intègres » pour dire le contraire. C\'est une <strong>antiphrase</strong>, une forme d\'ironie.'],
        ['« L\'Espagne agonisante pleure » : quelle figure de style ?', 'une personnification', ['une antithèse', 'une hyperbole seulement'], 'Le pays est présenté comme une <strong>personne mourante</strong> qui pleure.'],
        ['Que reproche Ruy Blas aux ministres ?', 'de penser à s\'enrichir au lieu de servir le pays', ['d\'être trop vieux', 'de faire la guerre'], 'Ils n\'ont « pas d\'autres intérêts / Que <strong>remplir leur poche</strong> ».'],
        ['Comment appelle-t-on une longue réplique comme celle-ci ?', 'une tirade', ['un aparté', 'une stichomythie'], 'Une longue réplique, adressée à d\'autres personnages présents, est une <strong>tirade</strong>.'],
        ['Quel est le registre de cette tirade ?', 'polémique et satirique : elle attaque et dénonce', ['comique seulement', 'lyrique'], 'Ruy Blas <strong>dénonce</strong> avec violence la corruption : c\'est un registre <strong>polémique</strong>.'],
      ] },
      { id: 'cyrano', titre: 'Cyrano de Bergerac (acte I, scène 4)', source: 'Edmond Rostand, <em>Cyrano de Bergerac</em>, 1897 (le début de la tirade du nez)', theatre: true, vers: true, img: 'M. Coquelin aîné. Porte Saint-Martin. Cyrano de Bergerac - btv1b53215826b.jpg', leg: 'Constant Coquelin, le premier Cyrano, au théâtre de la Porte-Saint-Martin en 1897 (Bibliothèque nationale de France)', texte: SCENE(`
<em>Un vicomte prétentieux a voulu se moquer de Cyrano : « Vous… vous avez un nez… heu… un nez… très grand. »</em>
CYRANO. — Ah ! non ! c'est un peu court, jeune homme ! / On pouvait dire… Oh ! Dieu ! … bien des choses en somme… / En variant le ton, — par exemple, tenez : / Agressif : « Moi, monsieur, si j'avais un tel nez, / Il faudrait sur-le-champ que je me l'amputasse ! » / Amical : « Mais il doit tremper dans votre tasse : / Pour boire, faites-vous fabriquer un hanap ! » / Descriptif : « C'est un roc ! … c'est un pic ! … c'est un cap ! / Que dis-je, c'est un cap ? … C'est une péninsule ! »`), q: [
        ['Que reproche Cyrano au vicomte ?', 'sa moquerie est trop courte, trop pauvre', ['il a été trop méchant', 'il a menti'], '« C\'est un peu <strong>court</strong>, jeune homme ! » Le vicomte manque d\'esprit.'],
        ['Que fait Cyrano dans cette tirade ?', 'il se moque lui-même de son nez, mieux que le vicomte', ['il pleure sur son nez', 'il provoque le vicomte en duel immédiatement'], 'Il montre tout ce qu\'on aurait pu dire, « en variant le ton » : il <strong>se moque de lui-même</strong> avec plus d\'esprit.'],
        ['« C\'est un roc ! … c\'est un pic ! … c\'est un cap ! … C\'est une péninsule ! » : quelle figure reconnaît-on ?', 'une gradation hyperbolique', ['une litote', 'une personnification'], 'Chaque mot est plus grand que le précédent : c\'est une <strong>gradation</strong>, une exagération (hyperbole) de plus en plus forte.'],
        ['Qu\'est-ce qu\'un « hanap » ?', 'une grande coupe à boire', ['un chapeau', 'une épée'], 'Le <strong>hanap</strong> est une grande coupe : le nez tremperait dans une tasse ordinaire !'],
        ['« Agressif », « Amical », « Descriptif » : à quoi servent ces mots ?', 'ils annoncent chaque ton de la moquerie', ['ce sont des noms de personnages', 'ce sont des didascalies pour l\'éclairage'], 'Cyrano <strong>varie le ton</strong> : chaque mot annonce une façon différente de se moquer.'],
        ['Quel est le registre de cette tirade ?', 'comique, avec beaucoup d\'esprit', ['tragique', 'pathétique'], 'Le jeu sur les mots et les exagérations font <strong>rire</strong> : c\'est comique.'],
        ['Que révèle ce passage sur Cyrano ?', 'sa fierté et son esprit brillant', ['sa timidité', 'sa méchanceté'], 'Il retourne l\'insulte avec <strong>panache</strong> : fierté et virtuosité des mots.'],
      ] },
    ],
    doc: [
      { id: 'misere', titre: 'Discours sur la misère (extrait)', source: 'Victor Hugo, discours à l\'Assemblée nationale, 9 juillet 1849', img: 'Victor Hugo by Étienne Carjat 1876 - full.jpg', leg: 'Victor Hugo, photographié par Étienne Carjat en 1876', texte: `Je ne suis pas, messieurs, de ceux qui croient qu'on peut supprimer la souffrance en ce monde ; la souffrance est une loi divine ; mais je suis de ceux qui pensent et qui affirment qu'on peut détruire la misère.
Remarquez-le bien, messieurs, je ne dis pas diminuer, amoindrir, limiter, circonscrire, je dis détruire. La misère est une maladie du corps social comme la lèpre était une maladie du corps humain ; la misère peut disparaître comme la lèpre a disparu.`, q: [
        ['À qui Victor Hugo s\'adresse-t-il ?', 'aux députés de l\'Assemblée', ['à ses lecteurs', 'aux pauvres'], '« <strong>Messieurs</strong> » : il parle aux <strong>députés</strong>, à l\'Assemblée nationale.'],
        ['Quelle est la thèse de Victor Hugo ?', 'on peut détruire la misère', ['on peut supprimer toute souffrance', 'la misère est une fatalité'], 'Sa thèse : « on peut <strong>détruire la misère</strong> ».'],
        ['Que distingue-t-il soigneusement ?', 'la souffrance, inévitable, et la misère, qu\'on peut détruire', ['les riches et les pauvres', 'la lèpre et la peste'], 'Il <strong>concède</strong> que la souffrance existera toujours, pour mieux affirmer que la misère, elle, peut disparaître.'],
        ['« Diminuer, amoindrir, limiter, circonscrire » : pourquoi cette énumération ?', 'pour rejeter les solutions timides et insister sur « détruire »', ['pour montrer son vocabulaire', 'pour décrire la misère'], 'Il écarte les mots trop faibles pour frapper avec le seul qui compte : <strong>détruire</strong>.'],
        ['« La misère est une maladie du corps social comme la lèpre » : quel est le rôle de cette comparaison ?', 'convaincre que la misère peut disparaître, comme la lèpre', ['faire peur aux députés', 'parler de médecine'], 'Puisque la lèpre a disparu, la misère le peut aussi : c\'est un <strong>argument par analogie</strong>.'],
        ['Ce texte est…', 'un discours argumentatif', ['un récit', 'un poème lyrique'], 'Hugo défend une thèse avec des arguments, pour convaincre : c\'est un texte <strong>argumentatif</strong>.'],
        ['Quel est son registre ?', 'polémique et oratoire : il veut convaincre et émouvoir', ['comique', 'merveilleux'], 'Ton solennel, adresses aux députés, répétitions : c\'est l\'<strong>éloquence</strong> d\'un orateur engagé.'],
      ] },
      { id: 'photo', titre: 'L\'invention de la photographie', source: MNEMO, img: 'Boulevard du Temple by Daguerre.jpg', leg: 'Le boulevard du Temple, à Paris, photographié par Louis Daguerre en 1838', texte: `En 1826 ou 1827, à sa fenêtre de Saint-Loup-de-Varennes, en Bourgogne, Nicéphore Niépce a obtenu la plus ancienne photographie conservée : une vue de toits et d'arbres. La pose avait duré de longues heures.
Louis Daguerre, son associé, a perfectionné le procédé. Le daguerréotype, présenté à Paris en 1839, donnait en quelques minutes une image très précise sur une plaque de cuivre argentée. Mais c'était une image unique, impossible à reproduire.
En 1838, Daguerre a photographié le boulevard du Temple, à Paris. La rue était pleine de voitures et de passants ; pourtant, elle paraît vide : tout ce qui bougeait a disparu pendant la longue pose. Seul un homme qui se faisait cirer les chaussures, immobile assez longtemps, est resté sur l'image. C'est le plus ancien portrait humain que l'on connaisse en photographie.
La photographie a bouleversé la peinture : libérés de l'obligation de reproduire exactement la réalité, les peintres impressionnistes ont cherché à peindre la lumière et les sensations.`, q: [
        ['Qui a réalisé la plus ancienne photographie conservée ?', 'Nicéphore Niépce', ['Louis Daguerre', 'Claude Monet'], 'C\'est <strong>Nicéphore Niépce</strong>, en Bourgogne.'],
        ['Qu\'est-ce que le daguerréotype ?', 'une image unique sur une plaque de cuivre argentée', ['un appareil de cinéma', 'une peinture à l\'huile'], 'Le <strong>daguerréotype</strong> donne une image précise mais <strong>unique</strong>, sur cuivre argenté.'],
        ['Pourquoi le boulevard du Temple paraît-il vide ?', 'la pose était longue : ce qui bougeait n\'a pas laissé de trace', ['la photo a été prise la nuit', 'la rue était fermée'], 'Pendant la <strong>longue pose</strong>, voitures et passants ont bougé : ils ont disparu de l\'image.'],
        ['Pourquoi un homme apparaît-il sur la photo ?', 'il est resté immobile pendant qu\'on lui cirait les chaussures', ['il a posé exprès', 'c\'était Daguerre lui-même'], 'Il est resté <strong>immobile</strong> assez longtemps pour s\'imprimer sur la plaque.'],
        ['Quelle a été la conséquence de la photographie sur la peinture ?', 'les impressionnistes ont cherché à peindre la lumière et les sensations', ['la peinture a disparu', 'les peintres ont copié les photos'], 'Libérés de la copie exacte du réel, les peintres ont exploré <strong>la lumière et les sensations</strong>.'],
        ['Comment le texte est-il organisé ?', 'dans l\'ordre chronologique', ['du plus important au moins important', 'par ordre alphabétique'], 'De Niépce à l\'impressionnisme : le texte suit l\'<strong>ordre chronologique</strong>.'],
        ['Ce texte est…', 'un documentaire, explicatif', ['un récit fantastique', 'un texte polémique'], 'Il explique une invention et ses conséquences : c\'est un texte <strong>explicatif</strong>, un documentaire.'],
      ] },
      { id: 'haussmann', titre: 'Paris transformé par Haussmann', source: MNEMO, img: 'Charles Marville, Mairie du 11e Arrondissement.jpg', leg: 'Une rue de Paris photographiée par Charles Marville, photographe de la ville sous Haussmann', texte: `Au milieu du dix-neuvième siècle, Paris est une ville étouffante : ruelles étroites et sombres, maisons insalubres, pas d'égouts. Le choléra y fait des milliers de morts.
En 1853, l'empereur Napoléon III confie au préfet Haussmann la transformation de la capitale. En dix-sept ans, des milliers d'immeubles anciens sont démolis. On perce de larges boulevards rectilignes, bordés d'immeubles de pierre aux façades alignées, avec leur balcon au deuxième et au cinquième étage.
Haussmann fait aussi construire des égouts, des fontaines, des gares, et aménager des parcs, comme les Buttes-Chaumont.
Ces travaux ont rendu Paris plus sain et plus beau. Mais ils ont aussi chassé les ouvriers vers les faubourgs, car les loyers des nouveaux immeubles étaient trop chers. Et certains y ont vu une arrière-pensée : des boulevards larges et droits sont difficiles à barrer de barricades, et faciles à parcourir pour la troupe.`, q: [
        ['Pourquoi fallait-il transformer Paris ?', 'la ville était insalubre et le choléra tuait des milliers de gens', ['la ville était trop petite pour l\'empereur', 'il fallait construire une tour'], 'Ruelles sombres, pas d\'égouts, <strong>choléra</strong> : la ville était <strong>insalubre</strong>.'],
        ['Qui a confié les travaux à Haussmann ?', 'l\'empereur Napoléon III', ['le roi Louis XIV', 'le général de Gaulle'], 'En 1853, <strong>Napoléon III</strong> confie ces travaux au préfet Haussmann.'],
        ['Que reconnaît-on à un immeuble haussmannien ?', 'des façades de pierre alignées, avec des balcons au deuxième et au cinquième étage', ['des murs de brique rouge', 'des toits de chaume'], 'Pierre, façades alignées, <strong>balcons au deuxième et au cinquième</strong> : le style haussmannien.'],
        ['Quelle conséquence sociale le texte souligne-t-il ?', 'les ouvriers ont été chassés vers les faubourgs', ['les ouvriers sont devenus riches', 'les nobles ont quitté Paris'], 'Les loyers trop chers ont <strong>chassé les ouvriers</strong> vers les faubourgs.'],
        ['Quelle « arrière-pensée » certains ont-ils prêtée à Haussmann ?', 'empêcher les barricades et faciliter le passage de la troupe', ['faire de la place pour les voitures', 'construire des églises'], 'De larges boulevards sont <strong>difficiles à barricader</strong> : un argument politique, celui du maintien de l\'ordre.'],
        ['Comment le texte présente-t-il les travaux ?', 'en donnant leurs avantages et leurs inconvénients', ['seulement en les louant', 'seulement en les critiquant'], 'Il montre les <strong>bienfaits</strong> (santé, beauté) puis les <strong>critiques</strong> : il nuance.'],
        ['Ce texte est…', 'un documentaire historique', ['un récit réaliste', 'un poème'], 'Il explique et analyse des faits historiques : c\'est un <strong>documentaire</strong>.'],
      ] },
    ],
  },
};

/* ============================================================
   MNEMOTEXTES v5 — ÉCRIRE À LA MANIÈRE DU MODÈLE : UN EXERCICE = UN TEXTE MODÈLE (demande de Stéphane, 8 déc. 2026)
   Mêmes quatre pavés que pour Lire (récits, poèmes, théâtre, documentaires), avec les mêmes textes comme modèles.
   Une partie : le modèle s'affiche, la voix le lit, puis tous les exercices d'écriture portent sur lui :
   - remettre dans l'ordre un passage du modèle (phrases, vers ou répliques mélangés) ;
   - retrouver le mot de liaison effacé (récits, documentaires) ou le mot qui fait la rime (poèmes) ;
   - choisir la suite, la phrase ou le vers qui imite le mieux le modèle (questions écrites à la main, ci-dessous).
   ============================================================ */

/* ---------- les questions écrites pour chaque modèle : [question, bonne réponse, [deux mauvaises], explication] ---------- */
const IMITER = {
  /* ----- CE ----- */
  'Le Petit Chaperon rouge (le début)': [
    ['Pour continuer le conte, quelle phrase garde le style de Perrault ?', 'En passant dans un bois, elle rencontra compère le Loup, qui eut bien envie de la manger.', ['Elle prit le bus pour aller plus vite.', 'Le loup est un mammifère carnivore qui vit en meute.'], 'Le modèle raconte au <strong>passé simple</strong> (« partit »), avec des mots anciens et un personnage de conte : le Loup.'],
    ['Tu inventes un autre conte sur le même modèle. Quel début choisis-tu ?', 'Il était une fois un petit garçon de Village, le plus malin qu\'on eût su voir.', ['Hier, au supermarché, j\'ai vu un petit garçon.', 'Le village compte trois cents habitants.'], 'On reprend la formule <strong>« Il était une fois »</strong> et la même tournure que Perrault (« la plus jolie qu\'on eût su voir »).'],
  ],
  'Le secret de Lou': [
    ['Tu écris une suite. Quelle phrase garde le temps et le personnage du modèle ?', 'Le lendemain, Lou installa un coussin près du radiateur pour Flocon.', ['Demain, Lou installera un coussin.', 'Les chats aiment dormir près du radiateur.'], 'Le modèle raconte au <strong>passé simple</strong> (« se réveilla », « découvrit ») avec Lou comme héroïne.'],
    ['Tu écris une histoire semblable, avec un autre animal. Quel début choisis-tu ?', 'Ce soir-là, Max entendit un petit bruit dans le grenier.', ['Le grenier est la pièce située sous le toit.', 'Je vais te raconter une histoire drôle.'], 'Le modèle commence par un <strong>moment</strong> (« Ce matin-là »), un <strong>personnage</strong> et un <strong>mystère</strong>.'],
  ],
  'dragon': [
    ['Tu écris une autre histoire drôle sur le même modèle. Quelle phrase choisis-tu ?', 'Le plus féroce des loups avait un secret : il avait peur des souris !', ['Le loup est un animal sauvage.', 'Le loup dévora trois moutons et s\'endormit.'], 'Comme Barnabé, un animal terrible qui a une <strong>peur étonnante</strong> : c\'est ce contraste qui fait rire.'],
    ['Quelle fin ressemble à celle du modèle ?', 'Depuis ce jour, le loup le plus féroce de la forêt a une amie : une petite souris.', ['Et le loup mourut de peur.', 'Fin.'], 'Le modèle finit par <strong>« Depuis ce jour »</strong> et une <strong>chute</strong> drôle et tendre.'],
  ],
  'Le Corbeau et le Renard': [
    ['Tu écris une fable sur le même modèle. Quelle morale choisis-tu ?', 'Apprenez que le menteur vit aux dépens de celui qui le croit.', ['Le corbeau est un oiseau noir.', 'Il était une fois un renard.'], 'On imite la morale de La Fontaine : <strong>« Apprenez que… »</strong>, une leçon pour tout le monde.'],
    ['Quel vers peut rimer avec « Maître Lapin, dans son terrier caché, » ?', 'Par un bruit de pas fut soudain effrayé.', ['Mangeait une carotte.', 'Dormait tranquillement.'], 'Cach<strong>é</strong> / effray<strong>é</strong> : même son à la fin, comme perch<strong>é</strong> / allé<strong>ché</strong>.'],
  ],
  'La Cigale et la Fourmi': [
    ['Tu réécris la fable avec d\'autres animaux. Quel début choisis-tu ?', 'Le Lézard, ayant dormi / Tout l\'été au soleil…', ['Les lézards aiment le soleil.', 'Il était une fois un lézard très gentil.'], 'On garde la même <strong>construction</strong> : un animal, ce qu\'il a fait tout l\'été, en vers.'],
    ['Quelle réplique imite la réponse moqueuse de la Fourmi ?', '« Vous dormiez ? j\'en suis fort aise. Eh bien ! réveillez-vous maintenant. »', ['« Oh, pauvre de vous ! Prenez tout. »', '« Je ne sais pas. »'], 'Même <strong>ironie</strong> que « Vous chantiez ? j\'en suis fort aise. Eh bien ! dansez maintenant. »'],
  ],
  'La Grenouille qui se veut faire aussi grosse que le Bœuf': [
    ['Tu écris une fable semblable. Quel début choisis-tu ?', 'Une Souris vit un Éléphant / Qui lui sembla de belle taille.', ['Les souris ont peur des chats.', 'L\'éléphant est le plus grand animal terrestre.'], 'Un petit animal envieux d\'un très grand : la même <strong>situation</strong>, et le même vers repris.'],
    ['Quelle phrase imite la morale « Tout bourgeois veut bâtir comme les grands seigneurs » ?', 'Tout écolier veut briller comme les champions.', ['Les écoliers vont à l\'école.', 'Il ne faut pas manger trop vite.'], 'Même <strong>construction</strong> : « Tout… veut… comme… », pour dire qu\'on imite les plus grands.'],
  ],
  'dent': [
    ['Tu ajoutes une réplique à Léo. Laquelle garde son caractère et sa façon de parler ?', 'LÉO. — Papa ! Ve crois que ve l\'entends, la fouris !', ['LÉO. — Je dors profondément, cher père.', 'LÉO. — La souris est un rongeur.'], 'Léo <strong>zozote</strong> (« ve », « fouris ») et ne peut pas s\'empêcher de parler : c\'est ce qui rend la scène drôle.'],
    ['Quelle didascalie peut-on ajouter quand Léo se réveille le matin ?', 'Le matin. Léo soulève son oreiller et pousse un cri de joie.', ['Léo dit : « J\'ai une pièce ! »', 'Il était une fois un matin.'], 'Une <strong>didascalie</strong> dit ce qu\'on voit et ce que font les personnages, sans réplique.'],
  ],
  'glaces': [
    ['Tu ajoutes une réplique au marchand. Laquelle continue la scène de façon comique ?', 'LE MARCHAND. — Une échelle, non. Mais j\'ai un parachute, si elle tombe !', ['LE MARCHAND. — Cela fait deux euros, merci.', 'LE MARCHAND. — La glace est faite avec du lait.'], 'On garde l\'<strong>exagération</strong> qui fait rire : une glace si haute qu\'il faudrait un parachute.'],
    ['Tu écris une scène semblable chez le boulanger. Quel début choisis-tu ?', 'TOM. — Bonjour, madame. Je voudrais un gâteau. Non, deux ! Non, attendez…', ['Le boulanger se lève à quatre heures.', 'Il était une fois un boulanger.'], 'Même <strong>forme</strong> (nom, tiret, réplique) et même <strong>comique</strong> : un enfant qui ne sait pas choisir.'],
  ],
  'cochons': [
    ['Quelle didascalie convient avant que le Loup essaie la cheminée ?', 'Le Loup grimpe sur le toit, en soufflant et en grognant.', ['Le Loup dit : « Je vais grimper ! »', 'Les loups vivent dans la forêt.'], 'La <strong>didascalie</strong> décrit une action, sans que personne ne parle.'],
    ['Quelle réplique du Loup, dite « au public », garde l\'esprit du modèle ?', 'LE LOUP, au public. — Finalement, la soupe aux légumes, ce n\'est pas si mauvais…', ['LE LOUP. — Je vais vous manger tous !', 'LE PETIT COCHON. — Au secours !'], 'Le Loup s\'adresse aux spectateurs et <strong>renonce</strong> à manger le cochon : c\'est drôle, comme « Je crois que je vais devenir végétarien ».'],
  ],
  'Le hérisson': [
    ['Tu écris un documentaire sur un autre animal. Quelle phrase imite le modèle ?', 'L\'écureuil est un petit rongeur. En automne, il cache des noisettes pour l\'hiver.', ['Il était une fois un écureuil.', 'L\'écureuil était mon meilleur ami.'], 'Comme le modèle, on donne des <strong>informations vraies</strong>, au <strong>présent</strong>.'],
    ['Quelle phrase pourrait être ajoutée au documentaire sur le hérisson ?', 'Le hérisson peut parcourir deux kilomètres en une nuit.', ['Le hérisson Pic rêvait de voler.', 'Le hérisson est très mignon, je l\'adore.'], 'Un documentaire ajoute un <strong>fait précis</strong>, sans inventer ni donner son avis.'],
  ],
  'castor': [
    ['Quelle phrase pourrait être ajoutée au documentaire sur le castor ?', 'Le castor peut rester sous l\'eau pendant un quart d\'heure.', ['Un jour, le castor Toto perdit ses dents.', 'Le castor est l\'animal le plus gentil du monde.'], 'Un <strong>fait précis</strong>, au présent : c\'est le ton du documentaire.'],
    ['Tu présentes un autre animal bâtisseur. Quel début choisis-tu ?', 'L\'hirondelle construit son nid avec de la boue et de la paille.', ['Il était une fois une hirondelle.', 'J\'ai vu une hirondelle hier.'], 'Comme le modèle : un animal, ce qu\'il construit, et avec quoi.'],
  ],
  'abeille': [
    ['Quelle phrase pourrait être ajoutée au documentaire sur les abeilles ?', 'Pour indiquer où se trouvent les fleurs, l\'abeille fait une danse devant les autres.', ['L\'abeille Maya part à l\'aventure.', 'Les abeilles sont méchantes, elles piquent.'], 'Une <strong>information vraie</strong> et étonnante, sans jugement : le ton du documentaire.'],
    ['Comment le modèle finit-il, et quelle fin l\'imite pour un texte sur les vers de terre ?', 'Grâce aux vers de terre, la terre reste légère : sans eux, les plantes pousseraient beaucoup moins bien !', ['Les vers de terre, c\'est dégoûtant.', 'Fin du texte.'], 'Le modèle finit en expliquant <strong>à quoi servent</strong> les abeilles. On fait de même pour les vers de terre.'],
  ],
  /* ----- CM ----- */
  'La Chèvre de monsieur Seguin (le début)': [
    ['Quelle suite garde le ton du conteur Daudet ?', 'Celle-ci était une petite chèvre blanche, si jolie avec ses yeux doux et sa barbiche de sous-officier !', ['La chèvre est un mammifère ruminant.', 'Bref, la chèvre partit.'], 'Daudet raconte comme un <strong>conteur</strong> qui parle au lecteur, avec tendresse et humour.'],
    ['Tu écris un début semblable, sur un autre maître. Quel début choisis-tu ?', 'M. Bruno n\'avait jamais eu de chance avec ses chats : tous finissaient par partir courir les toits.', ['Les chats aiment les toits.', 'Il était une fois un roi.'], 'On garde la <strong>construction</strong> du modèle : un maître malchanceux, et des animaux qui veulent la liberté.'],
  ],
  'La tempête': [
    ['Quelle suite garde le récit à la première personne et au passé ?', 'Je nageai jusqu\'au rivage, à bout de forces, et m\'effondrai sur le sable.', ['Il nagera jusqu\'au rivage.', 'Une île est une terre entourée d\'eau.'], 'Le modèle dit « <strong>je</strong> » et raconte au <strong>passé simple</strong>.'],
    ['Quelle phrase imite la comparaison « le ciel devint noir comme de l\'encre » ?', 'La mer devint blanche comme du lait.', ['La mer était agitée.', 'La mer est salée.'], 'Même construction : <strong>adjectif + comme + nom</strong>.'],
  ],
  'Le voleur de tarte': [
    ['Tu écris une autre enquête sur le même modèle. Quel indice choisis-tu ?', 'Sur le gâteau, il restait l\'empreinte de petites dents pointues.', ['Une fée avait fait disparaître le gâteau.', 'Le gâteau était délicieux.'], 'Une enquête repose sur des <strong>indices</strong> que l\'enquêteur observe.'],
    ['Quelle fin imite la chute du modèle ?', 'Le commissaire sourit : « Inutile de chercher plus loin. Notre voleur a des moustaches et miaule ! »', ['Le commissaire ne trouva jamais le voleur.', 'Le commissaire rentra chez lui.'], 'Une <strong>chute</strong> drôle, où l\'enquêteur devine que le voleur est un animal.'],
  ],
  'Le Loup et l\'Agneau': [
    ['Tu écris une fable qui commence par sa morale, comme celle-ci. Quel premier vers choisis-tu ?', 'Le plus malin n\'est pas toujours le plus fort :', ['Il était une fois un loup.', 'Le loup a de grandes dents.'], 'La Fontaine commence par la <strong>morale</strong> (« La raison du plus fort… ») avant de la montrer.'],
    ['Quelle réplique imite la fausse accusation du Loup ?', '« Tu as mangé mes noisettes l\'an dernier ! — Comment l\'aurais-je fait, si je ne suis pas né ? »', ['« Bonjour, cher Agneau. »', '« Je vais rentrer chez moi. »'], 'Comme le Loup, on <strong>accuse sans raison</strong>, et la victime se défend avec logique.'],
  ],
  'Le ciel est, par-dessus le toit': [
    ['Quel vers imite « Le ciel est, par-dessus le toit, / Si bleu, si calme ! » ?', 'La mer est, derrière la dune, / Si douce, si lente !', ['La mer est grande.', 'J\'aime la mer et la plage.'], 'Même <strong>construction</strong> : un élément, un lieu, puis deux adjectifs répétés avec « si ».'],
    ['Quelle question finale imite celle du poète ?', 'Dis, qu\'as-tu fait, toi que voilà, / De ton enfance ?', ['Quelle heure est-il ?', 'As-tu mangé ?'], 'Le poète se parle à lui-même et <strong>regrette</strong> : « Qu\'as-tu fait… / De ta jeunesse ? »'],
  ],
  'Le Renard et la Cigogne (le début)': [
    ['Quelle suite imite la vengeance de la Cigogne ?', 'La Cigogne l\'invita, et servit le repas dans un vase au long col étroit.', ['La Cigogne pardonna au Renard.', 'La cigogne est un oiseau migrateur.'], 'C\'est la suite de la fable : la Cigogne <strong>rend la pareille</strong> au Renard.'],
    ['Quelle morale peut-on écrire pour cette fable ?', 'Trompeurs, c\'est pour vous que j\'écris : attendez-vous à la pareille.', ['Les renards aiment la soupe.', 'Il faut manger lentement.'], 'C\'est la vraie morale de La Fontaine : qui trompe sera <strong>trompé à son tour</strong>.'],
  ],
  'medecin': [
    ['Quelle réplique de Martine garde le ton de la dispute ?', 'MARTINE. — Un faiseur de fagots, qui se vante d\'être savant ! Voyez le beau docteur !', ['MARTINE. — Tu as raison, mon chéri.', 'MARTINE. — Les fagots sont faits de bois.'], 'Martine <strong>se moque</strong> de son mari : la dispute continue, c\'est le ressort comique.'],
    ['Quelle didascalie convient pour la suite, quand Sganarelle se fâche ?', 'Sganarelle prend un bâton et menace Martine.', ['Sganarelle dit qu\'il est fâché.', 'Il était une fois Sganarelle.'], 'Une <strong>didascalie</strong> indique une action. (Dans la pièce, Sganarelle bat Martine, qui se vengera.)'],
  ],
  'proces': [
    ['Quelle réplique de Renart garde son caractère de rusé ?', 'RENART. — Majesté, ces jambons étaient tombés du ciel : je les ai seulement ramassés.', ['RENART. — Pardon, j\'avoue tout.', 'RENART. — Je suis un renard roux.'], 'Renart <strong>ment</strong> avec aplomb : c\'est ce qui fait rire.'],
    ['Quel aparté peut-on donner à Ysengrin ?', 'YSENGRIN, à part. — Un jour, je l\'attraperai, ce coquin…', ['YSENGRIN. — Bonjour à tous.', 'YSENGRIN, criant à tous. — Je suis furieux !'], 'Un <strong>aparté</strong> est dit pour le public seul : « à part ».'],
  ],
  'interro': [
    ['Quelle question de l\'inspectrice imite sa méthode ?', 'L\'INSPECTRICE. — Et ces brins de paille sur votre veste, ils viennent aussi de vos fleurs ?', ['L\'INSPECTRICE. — Vous avez l\'air gentil.', 'L\'INSPECTRICE. — Quel temps fait-il ?'], 'L\'inspectrice confronte le suspect à un <strong>indice</strong> précis.'],
    ['Quelle didascalie montre que le suspect est troublé ?', 'Il essuie la sueur de son front et regarde la porte.', ['Il est très content.', 'Il dit qu\'il a peur.'], 'Un <strong>geste</strong> montre le trouble sans le dire : c\'est le rôle de la didascalie.'],
  ],
  'volcans': [
    ['Quelle phrase pourrait être ajoutée au documentaire ?', 'Le plus grand volcan du système solaire, l\'Olympus Mons, se trouve sur la planète Mars.', ['Un jour, le volcan se réveilla en colère.', 'Les volcans, c\'est trop bien !'], 'Un <strong>fait vrai</strong> et précis, au présent, sans avis personnel.'],
    ['Tu écris un documentaire sur les tremblements de terre. Quelle phrase imite le modèle ?', 'Sous nos pieds, les grandes plaques de roche bougent lentement ; quand elles se cassent, le sol tremble.', ['Il était une fois un tremblement de terre.', 'J\'ai eu très peur.'], 'Comme le modèle, on part de <strong>sous nos pieds</strong> et on explique la cause.'],
  ],
  'chateau': [
    ['Quelle phrase pourrait être ajoutée au documentaire ?', 'Les fenêtres des tours étaient étroites : on les appelle des meurtrières.', ['Le chevalier Hugo tomba amoureux.', 'Les châteaux sont magnifiques.'], 'Un <strong>mot technique</strong> expliqué, comme « les remparts », « les douves ».'],
    ['Tu écris un documentaire sur une abbaye. Quel début imite le modèle ?', 'Au Moyen Âge, les moines vivent dans une abbaye, autour d\'un cloître.', ['Il était une fois un moine.', 'J\'ai visité une abbaye.'], 'Même début : <strong>une époque, des personnes, un lieu</strong>.'],
  ],
  'dinosaures': [
    ['Quelle phrase pourrait être ajoutée au documentaire ?', 'Le plus grand dinosaure connu mesurait plus de trente mètres de long.', ['Le dinosaure Rex était mon ami.', 'Les dinosaures sont terrifiants.'], 'Un <strong>fait précis</strong> et vérifié.'],
    ['Quelle phrase imite la façon dont le modèle montre que la science se corrige ?', 'On croyait que les tyrannosaures se tenaient droits ; on sait aujourd\'hui qu\'ils marchaient penchés.', ['Les tyrannosaures étaient méchants.', 'Un tyrannosaure mangea un savant.'], 'Le modèle oppose <strong>ce qu\'on croyait</strong> et <strong>ce qu\'on sait aujourd\'hui</strong>.'],
  ],
  /* ----- 6e – 5e ----- */
  'L\'Odyssée (le début)': [
    ['Tu écris le début d\'une épopée sur le même modèle. Lequel choisis-tu ?', 'Dis-moi, Muse, cette femme courageuse qui traversa les déserts pour sauver son peuple.', ['Je vais vous raconter ma journée.', 'Il était une fois une petite fille.'], 'On garde l\'<strong>invocation à la Muse</strong> et un héros grandi : c\'est le registre épique.'],
    ['Quel adjectif, comme « subtil » pour Ulysse, convient pour présenter Achille, le guerrier ?', 'invincible', ['gentil', 'fatigué'], 'L\'épopée donne au héros une <strong>qualité</strong> qui le grandit : Ulysse est rusé, Achille est invincible.'],
  ],
  'cyclope': [
    ['Quelle phrase garde le registre épique du récit ?', 'Le géant poussa un cri si terrible que la montagne entière en trembla.', ['Le géant eut un peu mal.', 'Le Cyclope mesure environ cinq mètres.'], 'L\'épique <strong>grandit</strong> les choses : un cri qui fait trembler une montagne.'],
    ['Tu inventes une autre ruse d\'Ulysse. Laquelle ressemble à celle du modèle ?', 'Ulysse dit à la magicienne qu\'il s\'appelait « Rien », et quand elle cria « Rien m\'a trompée ! », on rit d\'elle.', ['Ulysse frappa la magicienne avec son épée.', 'Ulysse s\'enfuit en courant.'], 'Même <strong>jeu de mots</strong> sur le nom, comme « Personne ».'],
  ],
  'renart': [
    ['Tu écris une autre ruse de Renart. Quelle phrase imite le modèle ?', 'Renart se roula dans la farine et se fit passer pour un agneau auprès du berger.', ['Renart acheta des poules au marché.', 'Le renard est un animal de la forêt.'], 'Renart <strong>trompe</strong> par un déguisement ou une comédie, comme quand il fait le mort.'],
    ['Quelle réplique de Renart, en s\'enfuyant, imite le modèle ?', '« Merci, berger ! Gardez la laine, je garde les agneaux ! »', ['« Pardon, berger. »', '« Au revoir. »'], 'Même <strong>construction moqueuse</strong> : « Gardez…, je garde… ».'],
  ],
  'Demain, dès l\'aube': [
    ['Quel vers imite « Je marcherai les yeux fixés sur mes pensées » ?', 'J\'avancerai le cœur rempli de souvenirs.', ['Je marcherai vite.', 'Il marchait dans la forêt.'], 'Même <strong>futur</strong>, même <strong>« je »</strong>, et un complément qui dit les sentiments : c\'est lyrique.'],
    ['Tu écris un poème lyrique. Quel vers choisis-tu ?', 'Je sens encore ta main dans la mienne, ô mon ami perdu.', ['Le train part à huit heures.', 'Le chevalier tua le dragon.'], 'Le registre <strong>lyrique</strong> exprime les sentiments de celui qui parle.'],
  ],
  'Mignonne, allons voir si la rose': [
    ['Quel vers imite le début de Ronsard ?', 'Mignonne, allons voir si le lys / Qui ce matin brillait si blanc…', ['Mignonne, viens manger.', 'Le lys est une fleur blanche.'], 'Même <strong>invitation</strong> et même image : une fleur qui sera fanée le soir.'],
    ['Quelle phrase dit la même leçon que le poème ?', 'Profite de ta jeunesse, car elle passe aussi vite qu\'une fleur.', ['Il faut arroser les roses.', 'Les roses piquent.'], 'Le poème invite à <strong>profiter de la jeunesse</strong> avant qu\'elle ne fane.'],
  ],
  'Chanson d\'automne': [
    ['Quels vers, très courts comme ceux de Verlaine, gardent la même musique ?', 'La pluie / Qui pleure / Sans bruit / Sur l\'heure', ['La pluie tombe fort sur la ville et sur les champs ce soir.', 'Il pleut.'], 'Des vers de <strong>deux ou trois syllabes</strong>, avec des rimes : la même musique lente.'],
    ['Quelle image imite « pareil à la feuille morte » ?', 'Pareil au nuage / Que le vent déchire', ['Comme un lion', 'Pareil à un champion'], 'Une image de <strong>fragilité</strong>, emportée par le vent : même mélancolie.'],
  ],
  'L\'Avare (acte IV, scène 7)': [
    ['Quelle suite garde le ton affolé d\'Harpagon ?', 'Arrête. Rends-moi mon argent, coquin… Ah ! c\'est moi. Mon esprit est troublé, et j\'ignore où je suis, qui je suis, et ce que je fais.', ['Bon, ce n\'est pas grave.', 'Je vais compter mon argent calmement.'], 'Harpagon est si <strong>affolé</strong> qu\'il s\'attrape lui-même le bras en croyant tenir le voleur : c\'est la vraie suite du monologue.'],
    ['Tu écris un monologue semblable pour un gourmand qui a perdu son gâteau. Quel début choisis-tu ?', 'Au voleur ! au voleur ! On m\'a pris mon gâteau ! Qui ? Où ? Où courir ?', ['J\'ai perdu mon gâteau, c\'est dommage.', 'Le gâteau était au chocolat.'], 'Mêmes <strong>exclamations</strong> et mêmes <strong>questions</strong> en rafale : le comique du modèle.'],
  ],
  'jourdain': [
    ['Quelle réplique imite la naïveté de Monsieur Jourdain ?', 'MONSIEUR JOURDAIN. — Quoi ? quand je marche, je fais de la promenade ? Que de choses je sais sans le savoir !', ['MONSIEUR JOURDAIN. — Je connaissais déjà la prose.', 'MONSIEUR JOURDAIN. — Au revoir, maître.'], 'Monsieur Jourdain s\'<strong>émerveille</strong> d\'une évidence : c\'est ce qui fait rire.'],
    ['Quelle définition imite la phrase du maître : « Tout ce qui n\'est point prose est vers… » ?', 'Tout ce qui n\'est point debout est assis ; et tout ce qui n\'est point assis est debout.', ['La prose est une manière d\'écrire.', 'Les vers riment.'], 'Même <strong>construction en miroir</strong>, solennelle pour une évidence : c\'est comique.'],
  ],
  'scapin': [
    ['Quelle réplique de Géronte garde le comique de répétition ?', 'GÉRONTE. — Mais que diable allait-il faire dans cette galère ?', ['GÉRONTE. — Voici l\'argent, tout de suite.', 'GÉRONTE. — Je vais réfléchir.'], 'La réplique revient encore : c\'est le <strong>comique de répétition</strong>.'],
    ['Tu écris une scène semblable avec un avare qui doit payer un médecin. Quelle réplique choisis-tu ?', '« Que diable allait-il faire sous cette pluie ? »', ['« Voici cent écus, docteur. »', '« Mon fils est malade. »'], 'On transpose la <strong>réplique-refrain</strong> : l\'avare cherche un coupable plutôt que de payer.'],
  ],
  'olympie': [
    ['Quelle phrase pourrait être ajoutée au documentaire ?', 'Les femmes mariées n\'avaient pas le droit d\'assister aux Jeux.', ['Le coureur Léon rêvait de gagner.', 'Les Jeux étaient très amusants.'], 'Un <strong>fait historique</strong>, sans personnage inventé ni avis.'],
    ['Tu écris un documentaire sur les Jeux d\'aujourd\'hui. Quel début imite le modèle ?', 'Les Jeux olympiques modernes ont été recréés en 1896, à Athènes, grâce à Pierre de Coubertin.', ['Il était une fois un champion.', 'J\'adore regarder les Jeux.'], 'Comme le modèle : <strong>une date, un lieu, une origine</strong>.'],
  ],
  'cathedrale': [
    ['Quelle phrase pourrait être ajoutée au documentaire ?', 'La grande rose de la façade est un vitrail rond, en forme de fleur.', ['Le maçon Pierre tomba de l\'échafaudage.', 'Les cathédrales sont trop belles.'], 'Un <strong>mot technique</strong> expliqué : c\'est la méthode du modèle.'],
    ['Quelle phrase imite la façon dont le modèle explique un « secret » de construction ?', 'Le secret des pyramides, c\'est la rampe : un grand plan incliné pour monter les blocs.', ['Les pyramides sont en Égypte.', 'Les pyramides sont mystérieuses.'], 'Le modèle annonce <strong>« Leur secret, c\'est… »</strong> puis explique.'],
  ],
  'carcassonne': [
    ['Quelle phrase pourrait être ajoutée au documentaire ?', 'Pour entrer dans la cité, on passe la porte Narbonnaise, défendue par deux grosses tours.', ['Le chevalier Bernard aimait Carcassonne.', 'Carcassonne, c\'est la plus belle ville.'], 'Un <strong>détail précis</strong> sur le monument.'],
    ['Quelle phrase imite la façon dont le modèle nuance l\'œuvre de Viollet-le-Duc ?', 'Il a sauvé la cité, mais il a parfois inventé des détails.', ['Il a tout fait parfaitement.', 'Il a tout raté.'], 'Le modèle donne une <strong>qualité</strong> et une <strong>limite</strong> : il nuance.'],
  ],
  /* ----- 4e – 3e ----- */
  'Le Horla (le début)': [
    ['Quelle suite garde la forme du journal intime ?', '12 mai. — J\'ai un peu de fièvre depuis quelques jours ; je me sens souffrant, ou plutôt je me sens triste.', ['Le lendemain, il eut de la fièvre.', 'La fièvre est une hausse de la température du corps.'], 'Une <strong>date</strong>, un tiret, et « <strong>je</strong> » : c\'est la forme du journal. (C\'est la vraie suite du Horla.)'],
    ['Quelle phrase installe le fantastique, sur le modèle de la nouvelle ?', 'Cette nuit, la carafe pleine près de mon lit était vide au réveil ; je n\'avais pourtant rien bu.', ['Cette nuit, un dragon est entré par la fenêtre.', 'Cette nuit, j\'ai bien dormi.'], 'Un fait <strong>inexplicable</strong> mais pas impossible : le lecteur hésite entre folie et surnaturel.'],
  ],
  'Germinal (le début)': [
    ['Quelle suite garde l\'écriture naturaliste de Zola ?', 'Le vent soufflait, glacé, venu des marais ; l\'homme serrait contre lui son veston de coton usé.', ['Soudain, une fée apparut.', 'Il faisait nuit. Fin.'], 'Des <strong>détails concrets</strong> et précis sur la pauvreté et le froid : c\'est le naturalisme.'],
    ['Quelle phrase imite la métaphore « une obscurité et une épaisseur d\'encre » ?', 'Un silence de plomb pesait sur la plaine.', ['Il faisait très silencieux.', 'On n\'entendait rien.'], 'On donne au silence le <strong>poids du plomb</strong>, comme à la nuit l\'épaisseur de l\'encre.'],
  ],
  'parure': [
    ['Quelle suite garde le regard réaliste et ironique de Maupassant ?', 'Elle souffrait sans cesse, se sentant née pour toutes les délicatesses et tous les luxes.', ['Elle était très heureuse dans son petit appartement.', 'Un jour, une fée la rendit riche.'], 'Maupassant montre le <strong>rêve de luxe</strong> et la frustration de l\'héroïne. (C\'est la vraie suite.)'],
    ['Quelle gradation imite « connue, comprise, aimée, épousée » ?', 'remarqué, invité, admiré, adoré', ['grand, petit, gros', 'rouge, vert, bleu'], 'Une <strong>gradation</strong> : chaque mot va plus loin que le précédent.'],
  ],
  'Le Dormeur du val': [
    ['Quel vers imite la personnification « où chante une rivière » ?', 'Où sourit une source au pied des grands rochers', ['Où coule une rivière froide', 'Où il y a de l\'eau'], 'La source « <strong>sourit</strong> » comme une personne : c\'est une personnification.'],
    ['Quelle chute imite celle du poème, qui révèle la vérité au dernier vers ?', 'Il a deux trous rouges au côté droit.', ['Il dort tranquillement au soleil.', 'Il se réveille et rentre chez lui.'], 'C\'est le dernier vers de Rimbaud : la <strong>chute</strong> révèle brutalement la mort.'],
  ],
  'L\'Albatros': [
    ['Quelle métaphore imite « ces rois de l\'azur » pour parler des aigles ?', 'ces princes des sommets', ['ces gros oiseaux', 'ces oiseaux qui volent'], 'Une <strong>métaphore</strong> royale qui grandit l\'oiseau dans son élément.'],
    ['Quel vers imite le contraste du poème entre la grandeur et le ridicule ?', 'Lui, si fier dans les airs, comme il est gauche à terre !', ['Il vole très haut.', 'Il marche sur le pont.'], 'Le poème oppose la <strong>majesté</strong> en vol et la <strong>maladresse</strong> sur le pont.'],
  ],
  'Le Pont Mirabeau (le début)': [
    ['Quel refrain imite celui d\'Apollinaire ?', 'Passe le vent tourne la page / Les ans s\'en vont je suis le même', ['Il fait beau aujourd\'hui', 'Le vent souffle sur Paris'], 'Même <strong>construction</strong> sans ponctuation, et la même opposition : le temps passe, moi je reste.'],
    ['Pourquoi le modèle n\'a-t-il pas de ponctuation, et que faut-il faire pour l\'imiter ?', 'écrire sans ponctuation, pour que les vers coulent comme l\'eau', ['mettre un point à chaque vers', 'écrire en prose'], 'Apollinaire a <strong>supprimé la ponctuation</strong> : on l\'imite en faisant de même.'],
  ],
  'cid': [
    ['Quel alexandrin imite le dilemme de Rodrigue ?', 'Il faut venger un père, et perdre une maîtresse.', ['Je vais aller me promener.', 'Mon père est très vieux.'], 'C\'est un vers des stances de Rodrigue : deux devoirs <strong>opposés</strong>, en douze syllabes.'],
    ['Quelle réplique imite la question brève de Don Diègue ?', 'Mon fils, es-tu bien prêt ?', ['Mon fils, voudrais-tu, s\'il te plaît, m\'écouter un instant ?', 'Bonjour.'], 'Une question <strong>courte et solennelle</strong>, qui met l\'honneur à l\'épreuve.'],
  ],
  'ruyblas': [
    ['Quelle exclamation imite l\'ironie de « Ô ministres intègres ! » ?', 'Ô juges impartiaux, qui vendez vos sentences !', ['Ô ministres malhonnêtes !', 'Bonjour, messieurs les juges.'], 'Un compliment <strong>démenti</strong> aussitôt : c\'est l\'antiphrase ironique.'],
    ['Quelle phrase imite la personnification « l\'Espagne agonisante pleure » ?', 'la France affamée appelle au secours', ['la France est un pays', 'les Français ont faim'], 'Le pays devient une <strong>personne</strong> qui souffre et appelle.'],
  ],
  'cyrano': [
    ['Quel vers ajouter à la tirade, sur le même modèle ?', 'Gracieux : « Aimez-vous à ce point les oiseaux / Que paternellement vous vous préoccupâtes / De tendre ce perchoir à leurs petites pattes ? »', ['« Votre nez est grand. »', '« Je n\'aime pas votre nez. »'], 'C\'est un vrai passage de la tirade : un <strong>ton</strong> annoncé, puis une moquerie pleine d\'esprit.'],
    ['Quelle gradation imite « C\'est un roc ! … c\'est un pic ! … c\'est un cap ! … C\'est une péninsule ! » ?', 'C\'est une colline ! … une montagne ! … C\'est l\'Himalaya !', ['C\'est un nez.', 'C\'est petit, moyen, grand.'], 'Une <strong>gradation hyperbolique</strong> : chaque mot est plus énorme que le précédent.'],
  ],
  'misere': [
    ['Quelle phrase imite la concession de Hugo : « Je ne suis pas de ceux qui croient… mais je suis de ceux qui… » ?', 'Je ne dis pas qu\'on rendra tout le monde savant ; mais je dis qu\'on peut apprendre à lire à chaque enfant.', ['Tout le monde doit savoir lire.', 'Les enfants ne lisent plus.'], 'On <strong>concède</strong> un point pour mieux affirmer sa thèse : c\'est la stratégie du discours.'],
    ['Quel argument par analogie imite « la misère peut disparaître comme la lèpre a disparu » ?', 'l\'ignorance peut reculer comme la variole a reculé', ['l\'ignorance est un problème', 'il faut construire des écoles'], 'On s\'appuie sur un <strong>exemple réussi</strong> pour montrer que c\'est possible.'],
  ],
  'photo': [
    ['Quelle phrase pourrait être ajoutée au documentaire ?', 'En 1888, l\'appareil Kodak a permis à chacun de prendre des photos : « Appuyez sur le bouton, nous faisons le reste. »', ['La photo, c\'est magique.', 'Daguerre était très gentil.'], 'Un <strong>fait daté</strong>, dans l\'ordre chronologique du texte.'],
    ['Tu écris un documentaire sur l\'invention du cinéma. Quel début imite le modèle ?', 'En 1895, à Paris, les frères Lumière ont présenté la première projection publique de cinéma.', ['Il était une fois deux frères.', 'J\'adore le cinéma.'], 'Comme le modèle : <strong>une date, un lieu, des inventeurs</strong>.'],
  ],
  'haussmann': [
    ['Quelle phrase pourrait être ajoutée, dans la partie des critiques ?', 'Des quartiers anciens, avec leurs maisons du Moyen Âge, ont disparu pour toujours.', ['Haussmann était un homme formidable.', 'Paris est la plus belle ville du monde.'], 'Le modèle <strong>nuance</strong> : on ajoute une critique fondée sur un fait.'],
    ['Quelle phrase imite la façon dont le texte annonce une critique ?', 'Ces travaux ont rendu la ville plus moderne. Mais ils ont aussi coûté une fortune.', ['Ces travaux étaient parfaits.', 'Ces travaux étaient nuls.'], 'Le connecteur <strong>« Mais »</strong> fait passer des avantages aux inconvénients.'],
  ],
};

/* ---------- les mots de liaison qu'on efface dans un modèle (récits et documentaires) ---------- */
const LX_LIENS = [
  ['Soudain', 'temps', 'marque un événement brusque, inattendu'], ['Puis', 'temps', 'marque la suite des actions'], ['Ensuite', 'temps', 'marque la suite des actions'],
  ['Enfin', 'temps', 'marque la dernière étape'], ['Le lendemain', 'temps', 'marque le jour suivant'], ['Depuis ce jour', 'temps', 'marque le point de départ d\'une nouvelle situation'],
  ['Alors', 'conséquence', 'introduit ce qui arrive à cause de ce qui précède'], ['Ainsi', 'conséquence', 'introduit une conséquence'], ['donc', 'conséquence', 'introduit une conséquence'],
  ['Mais', 'opposition', 'marque une opposition, un retournement'], ['Pourtant', 'opposition', 'marque une opposition inattendue'], ['mais', 'opposition', 'marque une opposition'],
  ['car', 'cause', 'introduit une explication, une cause'], ['Quand', 'temps', 'situe une action dans le temps'], ['Au milieu', 'lieu', 'situe dans l\'espace'],
];
const LX_AUTRES = { temps: ['Pourtant', 'Car', 'Au contraire'], conséquence: ['Pourtant', 'Car', 'Hier'], opposition: ['Ensuite', 'Donc', 'Ainsi'], cause: ['mais', 'puis', 'pourtant'], lieu: ['Pourtant', 'Donc', 'Car'] };

const lxPropre = (s) => String(s).replace(/<[^>]+>/g, '');
const lxFinMot = (l) => (lxPropre(l).replace(/[\s.,;:!?…»«—-]+$/g, '').match(/[\p{L}']+$/u) || [''])[0];
const lxSon = (m) => m.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/(e|es|ent|s|x|t|d)$/, '').slice(-2);

/* 1. remettre dans l'ordre un passage du modèle */
function lxOrdre(T) {
  let morceaux, quoi;
  if (T.bd && T.cases.length >= 3) return lxOrdreMorceaux(T, T.cases.map((c) => c.replace(/ \/ /g, ' ')), 'les légendes des cases');
  if (T.bd) T = { ...T, bd: false, texte: T.cases.map((c) => c.replace(/ \/ /g, ' ')).join('\n') };   /* peu de cases : on mélange les phrases des légendes */
  const lignes = T.texte.split('\n').filter((l) => l.trim());
  if (T.theatre) { morceaux = lignes.filter((l) => /^[A-ZÀÂÉÈÊÎÔÛÇ' .-]+?(,.*?)?\.\s—\s/.test(l)).map((l) => l.replace(/ \/ /g, ' ')); quoi = 'les répliques'; }
  else if (T.vers) { morceaux = lignes; quoi = 'les vers'; }
  else { morceaux = (lignes.join(' ').match(/[^.!?…]+[.!?…]+(\s*»)?/g) || []).map((s) => s.trim()).filter((s) => s.length > 15 && s.length < 220); quoi = 'les phrases'; }
  /* texte court (une seule réplique, une seule phrase) : on mélange ses phrases, ou ses vers, ou ses morceaux de phrase */
  const brut = lignes.filter((l) => !/^<em>/.test(l)).map((l) => lxPropre(l).replace(/^[A-ZÀÂÉÈÊÎÔÛÇ' .-]+?(,[^.]*)?\.\s—\s/, '')).join(' ');
  if (morceaux.length < 3 && T.theatre && / \/ /.test(T.texte)) { morceaux = brut.split(' / ').map((x) => x.trim()).filter((x) => x.length > 8); quoi = 'les vers'; }
  if (morceaux.length < 3) { morceaux = (brut.match(/[^.!?…]+[.!?…]+(\s*»)?/g) || []).map((x) => x.trim()).filter((x) => x.length > 8); quoi = 'les phrases'; }
  if (morceaux.length < 3) { morceaux = (brut.match(/[^,;:]+[,;:.!?…]+/g) || []).map((x) => x.trim()).filter((x) => x.length > 12); quoi = 'les morceaux de phrase'; }
  return lxOrdreMorceaux(T, morceaux, quoi);
}
function lxOrdreMorceaux(T, morceaux, quoi) {
  if (morceaux.length < 3) return null;
  const n = Math.min(4, morceaux.length), d = rnd(0, morceaux.length - n), M = morceaux.slice(d, d + n);
  const ordre = shuffle(M.map((x, i) => i)), lettreDe = {};
  ordre.forEach((iOrig, pos) => { lettreDe[iOrig] = LETTRES[pos]; });
  const bonne = M.map((x, i) => lettreDe[i]).join(' – ');
  const opts = new Set([bonne]); let essai = 0;
  while (opts.size < 3 && essai < 50) { opts.add(shuffle(M.map((x, i) => lettreDe[i])).join(' – ')); essai += 1; }
  const liste = ordre.map((iOrig, pos) => `<span class="tx-par"><strong>${LETTRES[pos]}.</strong> ${M[iOrig]}</span>`).join('');
  return { enonce: `<div class="tx-texte tx-court"><p class="tx-titre">${T.titre}</p><div class="tx-corps">${liste}</div></div><p class="tx-question">Voici un passage du modèle, avec ${quoi} dans le désordre. Dans quel ordre l'auteur les a-t-il écrits ?</p>`,
    voix: `Voici un passage du modèle, avec ${quoi} dans le désordre. Dans quel ordre l'auteur les a-t-il écrits ?`,
    choix: shuffle([...opts]).map((v) => ({ v, html: v })), bonne, rep: bonne, notion: 'Remettre un texte dans l\'ordre',
    explication: `L'ordre de l'auteur est <strong>${bonne}</strong> : ${M.map((m) => `« ${lxPropre(m).slice(0, 60)}${lxPropre(m).length > 60 ? '…' : ''} »`).join(', puis ')}. Pour retrouver l'ordre, on cherche ce qui commence (qui ? où ?), les mots de liaison et les reprises (il, elle, ce…).` };
}
/* 2a. le mot de liaison effacé (récits, documentaires) */
function lxLien(T) {
  const trouves = LX_LIENS.filter(([m]) => new RegExp(`(^|[\\s«(])${m}(?=[\\s,])`).test(T.texte));
  if (!trouves.length) return null;
  const [m, role, sens] = pick(trouves);
  const re = new RegExp(`(^|[\\s«(])${m}(?=[\\s,])`);
  const texte = T.texte.replace(re, (x, avant) => `${avant}<span class="tx-trou">…</span>`);
  const corps = texte.split('\n').map((p) => `<span class="tx-par">${p}</span>`).join('');
  const faux = shuffle(LX_AUTRES[role].filter((f) => f.toLowerCase() !== m.toLowerCase())).slice(0, 2);
  return { enonce: `<div class="tx-texte"><p class="tx-titre">${T.titre}</p><div class="tx-corps">${corps}</div></div><p class="tx-question">Un mot de liaison a été effacé. Lequel l'auteur avait-il écrit ?</p>`,
    voix: 'Un mot de liaison a été effacé. Lequel l\'auteur avait-il écrit ?',
    choix: shuffle([m, ...faux]).map((v) => ({ v, html: v })), bonne: m, rep: m, notion: 'Les mots de liaison',
    explication: `L'auteur avait écrit <strong>« ${m} »</strong> : ce mot ${sens}. Pour bien enchaîner ses phrases, on choisit le mot de liaison selon le sens.` };
}
/* 2b. le mot qui fait la rime (poèmes) */
function lxRime(T) {
  const lignes = T.texte.split('\n').filter((l) => l.trim()), fins = lignes.map(lxFinMot);
  const paires = [];
  for (let i = 1; i < lignes.length; i += 1) for (let j = Math.max(0, i - 3); j < i; j += 1) {
    if (fins[i].length > 2 && fins[j].length > 2 && fins[i].toLowerCase() !== fins[j].toLowerCase() && lxSon(fins[i]) === lxSon(fins[j])) paires.push([j, i]);
  }
  if (!paires.length) return null;
  const [j, i] = pick(paires), bon = fins[i];
  const reserve = Object.values(RECITATIONS).flatMap((R) => R.texte.split('\n').map(lxFinMot)).filter((w) => w.length > 3 && lxSon(w) !== lxSon(bon) && /^[a-zàâéèêîôûç]/.test(w));
  const faux = []; for (const w of shuffle(reserve)) { if (!faux.some((f) => lxSon(f) === lxSon(w))) faux.push(w); if (faux.length === 2) break; }
  const corps = lignes.map((l, k) => `<span class="tx-vers">${k === i ? l.replace(new RegExp(`${bon}([^\\p{L}]*)$`, 'u'), '<span class="tx-trou">…</span>$1') : l}</span>`).join('');
  return { enonce: `<div class="tx-texte tx-poeme"><p class="tx-titre">${T.titre}</p><div class="tx-corps">${corps}</div></div><p class="tx-question">Le dernier mot d'un vers a été effacé. Lequel fait la rime avec « ${fins[j]} » ?</p>`,
    voix: `Le dernier mot d'un vers a été effacé. Lequel fait la rime avec ${fins[j]} ?`,
    choix: shuffle([bon, ...faux]).map((v) => ({ v, html: v })), bonne: bon, rep: bon, notion: 'La rime',
    explication: `Le poète avait écrit <strong>« ${bon} »</strong>, qui rime avec « ${fins[j]} » : les deux mots finissent par le même son. Pour écrire un poème, on cherche des mots qui riment.` };
}
/* une partie d'écriture : le modèle, puis les exercices sur lui (v6 : la question dans la marge, le modèle numéroté) */
const lxVersMarge = (q, illu) => {
  if (!q) return q;
  const m = q.enonce.match(/<p class="tx-question">([\s\S]*?)<\/p>/);
  return m ? { ...q, enonce: q.enonce.replace(m[0], ''), marge: m[1], illu, explicMarge: true } : q;
};
function questionsEcriture(e) {
  const T = lxChoisit(e.niv, e.lecture, 'ecrit');
  LX_TEXTE = T;
  e.titreComplet = `${(e.titreBase || (e.titreBase = e.titreComplet || e.titre))} — modèle : « ${lxPropre(T.titre)} »`;
  lxChoisitLargeur(T, e.niv);
  const bloc = lxBloc(T, e.niv), illu = lxIllu(T), I = lxIndex(T, e.niv);
  const imiter = (T.imiter && T.imiter.length ? T.imiter : IMITER[lxId(T)] || []).map((x) => ({ ...lxQuestionMarge(T, e.niv, bloc, illu, I, x), notion: 'Écrire à la manière du modèle' }));
  const auto = [lxOrdre(T), T.bd ? null : T.vers && !T.theatre ? lxRime(T) : (!T.theatre ? lxLien(T) : null), lxOrdre(T)].filter(Boolean).map((q) => lxVersMarge(q, illu));
  /* l'ordre : d'abord imiter (avec le modèle sous les yeux), puis les exercices sur des passages, puis le second « imiter » */
  const L = [imiter[0], auto[0], auto[1], imiter[1], auto[2], imiter[2]].filter(Boolean);
  const vus = new Set(); const Q = L.filter((q) => { const k = q.enonce + q.bonne; if (vus.has(k)) return false; vus.add(k); return true; });
  Q.forEach((q, k) => { if (q.marge) q.illu = lxIllu(T, k); });
  if (Q[0]) {
    if (!Q[0].enonce.includes('tx-lecture')) Q[0].enonce = `${bloc}${Q[0].enonce}`;
    Q[0].voix = `Voici le modèle. ${lxPropre(T.titre)}. ${lxVoix(T)}. Première question : ${Q[0].marge || Q[0].voix}`;
  }
  return Q;
}
/* ============================================================
   MNEMOTEXTES v7 — LA PREMIÈRE QUESTION PORTE TOUJOURS SUR LE NARRATEUR (demande de Stéphane)
   Qui raconte ? un personnage (qui dit « je »), ou l'écrivain lui-même (qui raconte avec « il »).
   Au théâtre, personne ne raconte : les personnages parlent. Dans une lettre, c'est celui qui l'écrit.
   [question, bonne réponse, [deux réponses fausses], explication]
   ============================================================ */
const NQ = { recit: 'Qui raconte cette histoire ?', fable: 'Qui raconte cette fable ?', poeme: 'Qui parle dans ce poème ?', lettre: 'Qui écrit cette lettre ?',
  bd: 'Qui raconte l\'histoire, sous les images ?', doc: 'Qui nous donne ces informations ?' };
const nFable = (a, b) => [NQ.fable, 'le fabuliste, Jean de La Fontaine', [`${a}, qui dit « je »`, b],
  `Ce n'est pas un des animaux : c'est <strong>La Fontaine</strong> qui raconte, avec « il » et « elle ». Les animaux, eux, ne parlent que dans leurs répliques.`];
const nHugo = [NQ.lettre, 'Victor Hugo, qui écrit à sa fille Léopoldine', ['Léopoldine, qui écrit à son père', 'un personnage inventé par Hugo'],
  'C\'est une vraie lettre : en voyage, <strong>Victor Hugo</strong> écrit à sa fille. Celui qui dit « je », c\'est l\'écrivain lui-même.'];
const nRabier = (faux) => [NQ.bd, 'l\'auteur, Benjamin Rabier, dans les légendes', faux,
  'Les légendes parlent des personnages avec « il », et s\'adressent même au lecteur : c\'est <strong>l\'auteur</strong> qui raconte, de l\'extérieur.'];
const NARRATEUR = {
  /* 4e – 3e */
  'Le Horla (le début)': [NQ.recit, 'le personnage principal, qui dit « je » dans son journal', ['Guy de Maupassant, qui raconte sa propre vie', 'un narrateur extérieur, qui dit « il »'],
    'Le texte commence par une date, « 8 mai » : c\'est un <strong>journal</strong>, et le personnage dit « je ». Ce n\'est pas Maupassant : c\'est un personnage qu\'il a inventé.'],
  'Germinal (le début)': [NQ.recit, 'l\'écrivain, Émile Zola, qui raconte avec « il »', ['l\'homme qui marche, qui dit « je »', 'un mineur de la fosse'],
    'Le narrateur ne dit pas « je » : il raconte de l\'extérieur ce que fait « un homme ». C\'est l\'écrivain, <strong>Zola</strong>, qui raconte.'],
  parure: [NQ.recit, 'l\'écrivain, Guy de Maupassant, qui raconte avec « elle »', ['Mathilde, l\'héroïne, qui dit « je »', 'le mari de Mathilde'],
    'Le narrateur parle de l\'héroïne avec « elle » : ce n\'est pas un personnage. C\'est l\'écrivain, <strong>Maupassant</strong>, qui raconte.'],
  'Le Dormeur du val': [NQ.poeme, 'le poète, Arthur Rimbaud, qui décrit ce qu\'il voit', ['le soldat endormi', 'la rivière'],
    'Le soldat ne parle pas : c\'est le <strong>poète</strong> qui le regarde et le décrit, jusqu\'au dernier vers.'],
  "L'Albatros": [NQ.poeme, 'le poète, Charles Baudelaire, qui raconte une scène de bateau', ['l\'albatros lui-même', 'un marin de l\'équipage'],
    'Le poème parle des marins avec « les hommes d\'équipage », « ils » : c\'est le <strong>poète</strong> qui raconte, puis qui se compare à l\'albatros.'],
  'Le Pont Mirabeau (le début)': [NQ.poeme, 'le poète, qui dit « je » et se souvient d\'un amour', ['la Seine', 'le pont Mirabeau'],
    '« Faut-il qu\'il <strong>m\'</strong>en souvienne » : le <strong>poète</strong> parle à la première personne de son amour passé.'],
  persanes: [NQ.lettre, 'Rica, un voyageur persan inventé par Montesquieu', ['Montesquieu lui-même, en son nom', 'un habitant de Paris'],
    '« Rica à Ibben » : la lettre est écrite par un <strong>personnage</strong>. Montesquieu invente des Persans qui regardent les Français avec étonnement.'],
  jaccuse: [NQ.lettre, 'Émile Zola lui-même, qui dit « j\'accuse »', ['un personnage de roman inventé par Zola', 'le président de la République'],
    'C\'est une vraie lettre, publiée dans un journal : <strong>Zola</strong> parle en son nom et répète « J\'accuse ».'],
  jabot: [NQ.bd, 'l\'auteur, Rodolphe Töpffer, dans les légendes', ['Monsieur Jabot, qui dit « je »', 'la dame avec qui il danse'],
    'Les légendes disent « Mr Jabot glisse » : c\'est <strong>l\'auteur</strong> qui raconte, de l\'extérieur.'],
  misere: ['Qui parle dans ce texte ?', 'Victor Hugo lui-même, devant les députés', ['un personnage de roman', 'un pauvre de Paris'],
    '« Je ne suis pas, messieurs… » : c\'est un <strong>discours</strong>. Victor Hugo parle en son nom, à l\'Assemblée.'],
  baudelaire: ['Qui donne son avis dans ce texte ?', 'Charles Baudelaire lui-même, qui juge les peintres', ['un peintre de 1859', 'un personnage inventé'],
    'Baudelaire écrit ici en <strong>critique d\'art</strong> : c\'est lui qui donne son avis, en son nom.'],
  /* 6e – 5e */
  "L'Odyssée (le début)": [NQ.recit, 'le poète, Homère, qui demande à la Muse de l\'aider', ['Ulysse, qui dit « je »', 'la déesse Athéna'],
    '« Muse, qu\'il faut me dire » : le <strong>poète</strong> s\'adresse à la Muse pour qu\'elle l\'aide à raconter ; il parle d\'Ulysse avec « il ».'],
  cyclope: [NQ.recit, 'Ulysse lui-même, qui dit « je »', ['Homère, avec « il »', 'le Cyclope'],
    'Dans ce chant, Ulysse raconte lui-même ses aventures : le narrateur dit « je » et « mes gens ». C\'est un <strong>personnage</strong> qui raconte.'],
  renart: [NQ.recit, 'l\'écrivain, Paulin Paris, qui raconte avec « il »', ['Renart, qui dit « je »', 'Isengrin, le loup'],
    'Le narrateur parle de Renart avec « il » : ce n\'est pas un personnage. C\'est <strong>l\'écrivain</strong> qui raconte.'],
  "Demain, dès l'aube": [NQ.poeme, 'le poète, Victor Hugo, qui dit « je »', ['sa fille Léopoldine', 'un promeneur inconnu'],
    '« <strong>Je</strong> partirai » : c\'est le poète qui parle, et il s\'adresse à sa fille morte, « tu ».'],
  'Mignonne, allons voir si la rose': [NQ.poeme, 'le poète, qui parle à une jeune fille', ['la rose', 'la jeune fille'],
    '« Mignonne, allons voir » : le <strong>poète</strong>, Ronsard, s\'adresse à une jeune fille qu\'il aime.'],
  "Chanson d'automne": [NQ.poeme, 'le poète, Paul Verlaine, qui dit « mon cœur »', ['les violons', 'l\'automne'],
    '« Blessent <strong>mon</strong> cœur » : c\'est le <strong>poète</strong> qui parle de sa tristesse.'],
  sevigne: [NQ.lettre, 'Madame de Sévigné elle-même, qui écrit à un cousin', ['un personnage inventé', 'monsieur de Coulanges'],
    'C\'est une vraie lettre : <strong>Madame de Sévigné</strong> dit « je » et écrit à monsieur de Coulanges, qui la recevra.'],
  'hugo-marseille': nHugo,
  finfinet: nRabier(['Monsieur Finfinet, qui dit « je »', 'un des lapins']),
  olympie: [NQ.doc, 'l\'auteur, Pierre de Coubertin, qui explique', ['un athlète grec de l\'Antiquité', 'un personnage de légende'],
    'C\'est un <strong>article</strong> : Pierre de Coubertin, qui a fait renaître les Jeux olympiques, explique ce qu\'était Olympie.'],
  notredame: [NQ.doc, 'l\'écrivain, Victor Hugo, qui décrit la cathédrale', ['Quasimodo, le sonneur de cloches', 'un architecte du Moyen Âge'],
    'Dans son roman, <strong>Victor Hugo</strong> s\'arrête pour décrire lui-même la cathédrale et donner son avis.'],
  carcassonne: [NQ.doc, 'l\'architecte Viollet-le-Duc, qui l\'a étudiée', ['un chevalier du Moyen Âge', 'un habitant de la Cité'],
    '<strong>Viollet-le-Duc</strong> a restauré la Cité : il explique, en savant, comment elle était défendue.'],
  /* CE1 – CE2 */
  chatbotte: [NQ.recit, 'l\'écrivain, Charles Perrault, qui raconte avec « il »', ['le Chat botté, qui dit « je »', 'le plus jeune fils du meunier'],
    'Le narrateur dit « le meunier », « le Chat » : il n\'est pas dans l\'histoire. C\'est <strong>Perrault</strong> qui raconte ; les personnages, eux, parlent entre guillemets : « Mes frères… ».'],
  'Le Corbeau et le Renard': nFable('le Corbeau', 'le Renard'),
  'La Cigale et la Fourmi': nFable('la Cigale', 'la Fourmi'),
  'La Grenouille qui se veut faire aussi grosse que le Bœuf': nFable('la Grenouille', 'le Bœuf'),
  sophie: [NQ.lettre, 'la comtesse de Ségur, qui écrit à sa petite-fille', ['Sophie, l\'héroïne du livre', 'Élisabeth, la petite-fille'],
    'Au début du livre, <strong>la comtesse de Ségur</strong> écrit à sa petite-fille Élisabeth : « Chère enfant ». C\'est elle qui dit « je ».'],
  'hugo-amiens': nHugo, 'hugo-treport': nHugo,
  gourmands: nRabier(['Hurlu, le gamin puni', 'les deux gamins, qui disent « nous »']),
  herisson: [NQ.doc, 'l\'écrivain, Jean-Henri Fabre, qui raconte avec « il »', ['l\'oncle Paul, qui dit « je »', 'le hérisson'],
    'Le narrateur parle de « l\'oncle Paul » avec « il » : c\'est <strong>Fabre</strong>, le savant, qui raconte et nous instruit.'],
  taupe: [NQ.doc, 'l\'oncle Paul, un personnage inventé par Jean-Henri Fabre', ['la taupe elle-même', 'un des enfants'],
    'Fabre a inventé <strong>l\'oncle Paul</strong>, qui explique la nature à ses neveux : c\'est par sa voix que le savant nous instruit.'],
  chauves: [NQ.doc, 'l\'oncle Paul, un personnage inventé par Jean-Henri Fabre', ['une chauve-souris, qui dit « je »', 'un des enfants'],
    'Fabre a inventé <strong>l\'oncle Paul</strong>, qui répond aux questions de ses neveux : c\'est par sa voix que le savant nous instruit.'],
  /* CM1 – CM2 */
  'La Chèvre de monsieur Seguin (le début)': [NQ.recit, 'l\'écrivain, Alphonse Daudet, qui raconte avec « il »', ['Blanquette, la chèvre, qui dit « je »', 'monsieur Seguin'],
    'Le narrateur parle de « monsieur Seguin » et de sa chèvre avec « il » et « elle » : c\'est <strong>Daudet</strong> qui raconte.'],
  ilemyst: [NQ.recit, 'l\'écrivain, Jules Verne, qui raconte avec « ils »', ['Cyrus Smith, le chef des naufragés', 'le ballon'],
    'Les naufragés parlent entre guillemets, mais le récit dit « ils » : c\'est <strong>Jules Verne</strong> qui raconte.'],
  "Le Loup et l'Agneau": nFable('le Loup', 'l\'Agneau'),
  'Le ciel est, par-dessus le toit': [NQ.poeme, 'le poète, qui regarde le ciel de sa fenêtre', ['l\'arbre', 'la cloche'],
    'C\'est le <strong>poète</strong>, Verlaine, qui décrit ce qu\'il voit de sa fenêtre, puis se parle à lui-même : « Qu\'as-tu fait, ô toi que voilà ».'],
  'Le Renard et la Cigogne (le début)': nFable('le Renard', 'la Cigogne'),
  installation: [NQ.lettre, 'Alphonse Daudet, qui s\'installe dans son moulin', ['un lapin du moulin', 'le hibou'],
    '« Il <strong>m\'</strong>a regardé » : c\'est <strong>Daudet</strong> qui dit « je » et raconte son arrivée au moulin.'],
  'hugo-etaples': nHugo, 'hugo-juin': nHugo,
  piege: nRabier(['le renard', 'l\'âne']),
  cigalefabre: [NQ.doc, 'Jean-Henri Fabre, un savant qui a observé lui-même les cigales', ['la Cigale de la fable', 'Jean de La Fontaine'],
    'C\'est <strong>Fabre</strong> qui parle : il a passé des années à observer les cigales, et il corrige la fable.'],
  hirondelles: [NQ.doc, 'l\'auteur, Jean-Henri Fabre, qui nous explique', ['une hirondelle, qui dit « je »', 'un chasseur'],
    'C\'est le savant, <strong>Fabre</strong>, qui explique comment vivent les hirondelles.'],
};
/* au théâtre : personne ne raconte, les personnages parlent (on cite les deux premiers) */
function lxNarrateurTheatre(T) {
  const noms = [...new Set([...T.texte.matchAll(/^([A-ZÀÂÉÈÊÎÔÛÇ' .-]+?)(?:,\s*<em>.*?<\/em>)?\.\s—\s/gm)].map((m) => m[1].trim()))]
    .slice(0, 2).map((n) => n.toLowerCase().replace(/(^|[\s'-])\S/g, (c) => c.toUpperCase()));
  return ['Qui raconte cette scène ?', 'personne : les personnages parlent eux-mêmes', [`l'auteur, ${lxSansBalises(T.source).split(',')[0]}, qui dit « je »`, 'un narrateur caché derrière le décor'],
    `Au théâtre, il n'y a pas de narrateur : ce sont les <strong>personnages</strong> qui parlent${noms.length ? `, ici ${noms.join(' et ')}` : ''}. L'auteur écrit leurs répliques et les didascalies.`];
}
const LX_DEJA_NARRATEUR = /^(Qui raconte|Qui parle|Qui écrit|Le récit est raconté|Qui nous)/;
function lxAvecNarrateur(T, genre) {
  const Q = T.q || [];
  const deja = Q.findIndex((x) => LX_DEJA_NARRATEUR.test(x[0]));
  if (deja >= 0) return [Q[deja], ...Q.filter((x, i) => i !== deja)];   /* la question écrite avec le texte passe en premier */
  const N = NARRATEUR[T.id] || (T.theatre || genre === 'theatre' ? lxNarrateurTheatre(T) : null);
  if (!N) console.warn('MNEMOTEXTES : pas de question sur le narrateur pour', T.id);
  return N ? [N, ...Q] : Q;
}

/* v7 : l'expression à faire relever, quand les explications n'en citent pas (sinon, elles suffisent) */
const CITE = {
  'Le Pont Mirabeau (le début)': ['coule la Seine', 'Le poème commence au bord du fleuve.'],
  persanes: ['cent lorgnettes', 'Rica se sent observé de partout.'],
  misere: ['supprimer la souffrance', 'Victor Hugo commence par dire ce qui est impossible.'],
  "Chanson d'automne": ['vent mauvais', 'Le poète se compare à une feuille morte.'],
  cyclope: ['une auge de vin noir', 'Ulysse a une ruse : il fait boire le Cyclope.'],
  jourdain: ['quarante ans', 'Monsieur Jourdain fait une découverte.'],
  taupe: ['noire fourrure', 'L\'oncle Paul décrit la taupe.'],
  medecin: ['faiseur de fagots', 'Sganarelle dit quel est son métier.'],
};
/* ============================================================
   MNEMOTEXTES v7 — DES ILLUSTRATIONS EN PLUS (demande de Stéphane : « chaque page très illustrée »)
   Toutes sur Wikimedia Commons, dans le domaine public. La première image du texte reste celle du corpus (img) ;
   celles-ci changent à chaque question, puis illustrent le bilan et la fin de l'histoire.
   [fichier, légende]
   ============================================================ */
const IMAGES = {
  chatbotte: [['Walter Crane-Cat01.jpg', 'Le meunier, ses fils, l\'âne et le chat (Walter Crane, vers 1874)'], ['Walter Crane-Cat03.jpg', 'Le Chat offre un lapin au roi (Walter Crane)'],
    ['Walter Crane-Cat04.jpg', 'Le marquis de Carabas se baigne dans la rivière (Walter Crane)'], ['Walter Crane-Cat05.jpg', 'Le Chat devant l\'ogre (Walter Crane)'],
    ['Walter Crane-Cat06.jpg', 'Le mariage du marquis et de la princesse (Walter Crane)'], ['Maxfield Parrish - Puss-in-Boots (1913).jpg', 'Le Chat botté, par Maxfield Parrish (1913)'],
    ['Le chat botté (1900) (14593392890).jpg', 'Le Chat botté dans un livre d\'images de 1900']],
  claudine: [['Mary Cassatt - Childhood in a Garden - 1901.jpg', 'Une enfance au jardin (Mary Cassatt, 1901)'], ['Cassatt Mary Fillette au Grand Chapeau 1908.jpg', 'Fillette au grand chapeau (Mary Cassatt, 1908)']],
  'Le Corbeau et le Renard': [['Grandville - Fables de La Fontaine - 01-02 . Le corbeau et le renard.jpg', 'Le Corbeau et le Renard, par Grandville (1838)']],
  'La Cigale et la Fourmi': [['Avelot - Fables de La Fontaine - La cigale et la fourmi.jpg', 'La Cigale et la Fourmi, par Henri Avelot'], ['Fables de La Fontaine - Epinal - La Cigale et la Fourmi.jpg', 'La Cigale et la Fourmi, image d\'Épinal'],
    ['Grandville - Fables de La Fontaine - 01-01 . La cigale et la fourmi.jpg', 'La Cigale et la Fourmi, par Grandville (1838)']],
  'La Grenouille qui se veut faire aussi grosse que le Bœuf': [['Grandville - Fables de La Fontaine - 01-03 . La grenouille qui veut se faire aussi grosse que le bœuf.jpg', 'La Grenouille et le Bœuf, par Grandville (1838)']],
  "Le Loup et l'Agneau": [['Gustave Moreau-Le Loup et l Agneau-Cat. 300.jpg', 'Le Loup et l\'Agneau, par Gustave Moreau']],
  'Le Renard et la Cigogne (le début)': [['Jean-Baptiste Oudry - Renard et la cigogne (1747).jpg', 'Le Renard et la Cigogne, par Jean-Baptiste Oudry (1747)'], ['Grandville - Fables de La Fontaine - 01-18 . Le Renard et la Cigogne.jpg', 'Le Renard et la Cigogne, par Grandville (1838)']],
  diner: [['Lait pur de la Vingeanne stérilisé - affiche - Steinlen - btv1b9012737n.jpg', 'Une fillette et ses chats, affiche de Steinlen (1894)'], ['Rabier - Fables de La Fontaine - La Querelle des Chiens et des Chats et celle des Chats et des Souris.jpg', 'Chiens et chats, par Benjamin Rabier']],
  malade: [['Illustration pour Le Malade imaginaire - dessin - Maxime Dethomas - btv1b53267356x (1 of 2).jpg', 'Le Malade imaginaire, dessin de Maxime Dethomas'], ['Le fauteuil du Malade Imaginaire dans lequel Molière serait mort, Paris Musées 20231013094616.jpg', 'Le fauteuil où Molière jouait Argan']],
  sophie: [['Ségur - Les Malheurs de Sophie 0031.jpg', 'Sophie, dessinée par Horace Castelli (1858)'], ['Ségur - Les Malheurs de Sophie 0103.jpg', 'Une page des Malheurs de Sophie (Castelli)'], ['Ségur - Les Malheurs de Sophie 0241.jpg', 'Sophie et sa maman (Castelli)']],
  'hugo-amiens': [['Auguste de Chatillon - Léopoldine Hugo.jpg', 'Léopoldine Hugo enfant, peinte par Auguste de Châtillon'], ['Jules Victor Génisson - Interior da Catedral de Amiens - 1842.jpg', 'La cathédrale d\'Amiens, peinte par Génisson (1842)']],
  'hugo-treport': [['Auguste de Chatillon - Léopoldine Hugo.jpg', 'Léopoldine Hugo enfant, peinte par Auguste de Châtillon'], ['Théodore Caruelle d’Aligny - Vue du Tréport - Fondation Custodia.jpg', 'Le Tréport, peint par Caruelle d\'Aligny'], ['Alexei Bogoliubov - Treport.jpg', 'Le Tréport, peint par Bogolioubov']],
  'hugo-etaples': [['Auguste de Chatillon - Léopoldine Hugo.jpg', 'Léopoldine Hugo enfant, peinte par Auguste de Châtillon'], ['Boudin - Le port d\'Étaples.jpg', 'Le port d\'Étaples, peint par Eugène Boudin'], ['Charles-François Daubigny - Bateaux sur la côte à Étaples (1871).jpg', 'Bateaux à Étaples, par Daubigny (1871)']],
  'hugo-juin': [['Auguste de Chatillon - Léopoldine Hugo.jpg', 'Léopoldine Hugo enfant, peinte par Auguste de Châtillon']],
  'hugo-marseille': [['Auguste de Chatillon - Léopoldine Hugo.jpg', 'Léopoldine Hugo enfant, peinte par Auguste de Châtillon'], ['Marseille port c1825.jpg', 'Le port de Marseille, vers 1825'], ['L\'entrée du Vieux-Port vue des jardins du Pharo - Jean-Baptiste OLIVE.jpg', 'L\'entrée du Vieux-Port de Marseille (Jean-Baptiste Olive)']],
  herisson: [['Hase und Igel (2).jpg', 'Le lièvre et le hérisson, un vieux conte illustré'], ['Hase und Igel (1).jpg', 'Le hérisson du conte du lièvre et du hérisson']],
  taupe: [['Talpa vulgaris.jpg', 'La taupe, dans un livre d\'histoire naturelle']],
  chauves: [['Brehm\'s Life of animals - a complete natural history for popular home instruction and for the use of schools (1895) (20412637135).jpg', 'Des chauves-souris, dans La Vie des animaux de Brehm (1895)']],
  'La Chèvre de monsieur Seguin (le début)': [['Two mountain goats in a landscape - Rosa Bonheur.jpg', 'Deux chèvres dans la montagne, par Rosa Bonheur'], ['Chèvre de monsieur Seguin.jpg', 'Une chèvre blanche, comme Blanquette']],
  ilemyst: [["'The Mysterious Island' by Jules Férat 005.jpg", 'L\'Île mystérieuse, gravure de Jules Férat'], ["'The Mysterious Island' by Jules Férat 006.jpg", 'Les naufragés (Jules Férat)'], ["'The Mysterious Island' by Jules Férat 008.jpg", 'Sur l\'île (Jules Férat)']],
  'Le ciel est, par-dessus le toit': [['Eugène Carrière, Paul Verlaine (1890), oil on canvas, 149.8x 121.9 cm., Musée du Louvre, Paris.jpg', 'Paul Verlaine, peint par Eugène Carrière (1890)']],
  medecin: [['Molière le Médecin malgré lui.jpg', 'Le Médecin malgré lui, une gravure ancienne']],
  grammaire: [['La Grammaire de Labiche - acteurs.jpg', 'Les acteurs de La Grammaire, dessinés en 1867']],
  perrichon: [['Horror und Delight-Turner-The Mer de Glace, Looking up to the Aiguille de Tacul DSC2115 (cropped).jpg', 'La mer de Glace, peinte par Turner']],
  installation: [['Le moulin de Daudet (Fontvieille, 13).jpg', 'Le moulin de Daudet, à Fontvieille'], ['Moulin de Daudet.jpg', 'Le moulin, aujourd\'hui']],
  cigalefabre: [['Cicada orni illustration.png', 'La cigale de Provence'], ['Cykada.jpg', 'Une cigale sur un tronc']],
  hirondelles: [['GouldBirdsEuropeIIChimney Swallow.jpg', 'L\'hirondelle, peinte pour les Oiseaux d\'Europe de John Gould'], ['Histoire naturelle des oiseaux (1780) (14565354609).jpg', 'Des hirondelles, dans un livre de Buffon (1780)']],
  "L'Odyssée (le début)": [['Giovanni Domenico Tiepolo - The Procession of the Trojan Horse in Troy - WGA22382.jpg', 'Le cheval de Troie entre dans la ville (Tiepolo, vers 1760)']],
  cyclope: [['Turner - Ulysses deriding Polyphemus 1829.jpg', 'Ulysse s\'enfuit et se moque du Cyclope (Turner, 1829)']],
  renart: [['ProcesDeRenart-BNF.jpg', 'Le procès de Renart, dans un manuscrit du Moyen Âge'], ['RenartPuisDet.jpg', 'Renart, dans un manuscrit du Moyen Âge'], ['Reineke Fuchs - Kaulbach (150110108).jpg', 'Renart le goupil, par Wilhelm von Kaulbach']],
  "Demain, dès l'aube": [['Auguste de Chatillon - Léopoldine Hugo.jpg', 'Léopoldine Hugo enfant, peinte par Auguste de Châtillon'], ['Dessins de Victor Hugo 1863 (31010623).jpg', 'Un dessin de Victor Hugo']],
  'Mignonne, allons voir si la rose': [['Bouquet of Roses with an Anenome by Pierre-Joseph Redouté.jpg', 'Des roses, peintes par Pierre-Joseph Redouté'], ['Elisa Emilie Lemire - A bouquet of Bourbon Roses.jpg', 'Un bouquet de roses (Élisa Lemire)']],
  "Chanson d'automne": [['Pissarro - autumn-landscape-near-pontoise.jpg', 'Paysage d\'automne près de Pontoise (Camille Pissarro)'], ['Paysage à Louveciennes, automne.jpg', 'Louveciennes en automne (Camille Pissarro)']],
  "L'Avare (acte IV, scène 7)": [['Avare.jpg', 'L\'Avare, une gravure ancienne']],
  jourdain: [['Illustration pour Le Bourgeois gentilhomme - portrait du Maître à danser - dessin - Maxime Dethomas - btv1b53267357c (1 of 2).jpg', 'Le maître à danser de monsieur Jourdain (Maxime Dethomas)']],
  sevigne: [['Jean Petitot - Madame de Sévigné - Louvre.png', 'Madame de Sévigné, par Jean Petitot'], ['Marquise de Sévigné Gallica.jpg', 'Madame de Sévigné, une gravure ancienne']],
  olympie: [['Reconstruction drawing of the Temple of Zeus, Olympia, Greece, Victor Laloux, 1883.jpg', 'Le temple de Zeus à Olympie, tel qu\'on l\'imaginait en 1883 (Victor Laloux)'], ['Reconstruction drawing of the Temple of Zeus, Olympia, Greece (01).jpg', 'La façade du temple de Zeus (Victor Laloux)']],
  notredame: [['Maximilien Luce Notre-Dame de Paris 1900.jpg', 'Notre-Dame de Paris, par Maximilien Luce (1900)'], ['Notre Dame, Paris by David Roberts, RA.jpg', 'La façade de Notre-Dame, par David Roberts']],
  carcassonne: [['Beaux-Arts de Carcassonne - La Cité de Carcassonne - Emile Roumens.jpg', 'La Cité de Carcassonne, peinte par Émile Roumens'], ['André Blondel - Cité de Carcassonne.jpg', 'La Cité de Carcassonne, par André Blondel']],
  'Le Horla (le début)': [['Le Horla - J\'allume une bougie. Je suis seul.jpg', '« J\'allume une bougie. Je suis seul. » (édition de 1908)'], ['Guy de Maupassant le Horla-edition1908.jpg', 'Le Horla, une édition de 1908']],
  'Germinal (le début)': [['The mining village illustration from Germinal by Emile Zola（Drawing by Jules Férat）.jpg', 'Le coron, le village des mineurs (Jules Férat)'], ['Front cover illustration of Germinal by Emile Zola（Drawing by Jules Férat）.jpg', 'Germinal, couverture dessinée par Jules Férat']],
  parure: [['La Parure - Gil Blas.jpg', 'La Parure, dans le journal Gil Blas']],
  'Le Dormeur du val': [['Photo manuscrit Le dormeur du Val.JPG', 'Le Dormeur du val, écrit de la main de Rimbaud']],
  "L'Albatros": [['The birds of America (Pl. 454) (8594217119).jpg', 'Un albatros, peint par Audubon']],
  'Le Pont Mirabeau (le début)': [['Pont Mirabeau, Paris 16e.jpg', 'Le pont Mirabeau, à Paris']],
  cid: [['Massenet - Le Cid - Scene - The Victrola book of the opera.jpg', 'Une scène du Cid']],
  ruyblas: [['Ruy Blas Ruy Blas, Don Salluste et la Reine, 2017.0.1945.2.jpg', 'Ruy Blas, don Salluste et la reine'], ['8. Ruy Blas, acte III, scène III Ruy Blas s\'agenouillant devant la reine, 2013.7.1h.jpg', 'Ruy Blas à genoux devant la reine']],
  cyrano: [['Benoît-Constant Coquelin dressed as Cyrano de Bergerac.jpg', 'Coquelin, le premier Cyrano (1897)'], ['M. Coquelin aîné. Porte Saint-Martin. Cyrano de Bergerac - btv1b53215826b.jpg', 'Coquelin dans le rôle de Cyrano']],
  persanes: [['Print, Gazette du Bon Ton (Journal of Good Taste), Vol. 2, No. 10, La Dernière Lettre Persane (The Last Persian Letter), Plate 73, 1920 (CH 18614935).jpg', '« La dernière lettre persane », Gazette du Bon Ton (1920)']],
  jaccuse: [['L\'aurore. Deuxième année. Numéro 87. Jeudi 13 janvier 1898. J\'accuse. Paris Musées 20231001210027.jpg', 'Le journal L\'Aurore du 13 janvier 1898']],
  misere: [['Victor Hugo Né à Besançon en 1804 Membre de l\'Assemblée législative (1849) - estampe - btv1b53014108v.jpg', 'Victor Hugo, député en 1849']],
  baudelaire: [['Gustave Courbet - Portrait of Baudelaire - WGA05490.jpg', 'Charles Baudelaire, peint par Gustave Courbet']],
};

/* 15 déc. 2026 (Stéphane : « les enfants ont besoin d'images ») : à côté des gravures et des tableaux,
   des photos d'aujourd'hui des animaux et des lieux dont parlent les textes. Elles passent après les images anciennes. */
(function () {
  const PHOTOS = {
    herisson: [['Erinaceus europaeus (Linnaeus, 1758).jpg', 'Un hérisson, aujourd\'hui, dans un jardin']],
    taupe: [['Talpa europaea MHNT.jpg', 'Une taupe, au muséum de Toulouse : remarque ses grosses pattes, faites pour creuser']],
    chauves: [['Pipistrellus flight1.jpg', 'Une pipistrelle, la plus petite chauve-souris de France, en vol']],
    cigalefabre: [['Cicada orni (Marseille).jpg', 'Une cigale de Provence, photographiée à Marseille']],
    hirondelles: [['Hirundo rustica Ormoz.jpg', 'Une hirondelle rustique']],
    "L'Albatros": [['Diomedea exulans in flight - SE Tasmania.jpg', 'Un grand albatros en vol : ses ailes mesurent plus de trois mètres']],
    "Le Loup et l'Agneau": [['MC Timberwolf.jpg', 'Un loup gris'], ['Lamb - Animal Park Muggensturm 01.jpg', 'Un agneau']],
    'Le Corbeau et le Renard': [['Corvus corax (Common Raven), Yosemite NP, CA, US - Diliff.jpg', 'Un grand corbeau'], ['Vulpes vulpes Mallnitz 01.jpg', 'Un renard roux']],
    'La Cigale et la Fourmi': [['Cicada orni (Marseille).jpg', 'Une cigale'], ['A Formica rufa sideview.jpg', 'Une fourmi']],
    'La Grenouille qui se veut faire aussi grosse que le Bœuf': [['Marsh frog (Pelophylax ridibundus).jpg', 'Une grenouille rieuse, qui gonfle ses joues pour chanter'], ['Cow on pasture, Ehrenbach.jpg', 'Une vache au pré']],
    'Le Renard et la Cigogne (le début)': [['White stork (Ciconia ciconia) in flight with transmitter.jpg', 'Une cigogne blanche en vol, avec son long bec'], ['Vulpes vulpes Mallnitz 01.jpg', 'Un renard roux']],
    'La Chèvre de monsieur Seguin (le début)': [['021 Wild Baby Alpine Ibex Creux du Van Photo by Giles Laurent.jpg', 'Un jeune bouquetin, la chèvre sauvage des montagnes'], ['Mont Ventoux et Dentelles de Montmirail.jpg', 'Le mont Ventoux, en Provence, le pays de Daudet']],
    carcassonne: [['1 carcassonne aerial 2016.jpg', 'La cité de Carcassonne aujourd\'hui, vue d\'avion']],
    notredame: [['Paris, Notre Dame -- 2014 -- 1466 -- Derivat.jpg', 'Notre-Dame de Paris aujourd\'hui']],
    olympie: [['Ruins of Olympia, Greece, Stadium.jpg', 'L\'entrée du stade d\'Olympie, aujourd\'hui']],
    'Germinal (le début)': [['Chevalement 1 et 2 de la fosse Delloye à Lewarde en 2014.jpg', 'Une ancienne mine de charbon du Nord, à Lewarde, devenue un musée']],
    perrichon: [['Seilbahn Montenvers Mer de Glace 2018.jpg', 'Le téléphérique qui descend vers la mer de Glace : le glacier a tant fondu qu\'il faut descendre de plus en plus bas']],
    "Chanson d'automne": [['Dülmen, Börnste, Waldweg -- 2015 -- 4649.jpg', 'Un chemin dans les bois, en automne']],
    'Mignonne, allons voir si la rose': [['Rosa gallica (Gallic rose), gallic rose with rich crimson, many-petalled flowers (SaatPilot).jpg', 'Des roses de France, comme celles du temps de Ronsard']],
    "Demain, dès l'aube": [['Villequier.JPG', 'Villequier, au bord de la Seine, où repose Léopoldine']],
    'hugo-treport': [['Le Tréport.jpg', 'Le Tréport et ses falaises, aujourd\'hui']],
    'hugo-amiens': [['Cathédrale Notre-Dame - façade (Amiens) (3).jpg', 'La cathédrale d\'Amiens aujourd\'hui']],
    'hugo-etaples': [['Étaples - Port - 1.JPG', 'Le port d\'Étaples aujourd\'hui']],
    'hugo-marseille': [['Vieux-Port de Marseille, France.jpg', 'Le Vieux-Port de Marseille aujourd\'hui']],
    'Le Pont Mirabeau (le début)': [['Mirabeau Bridge in Paris (1).jpg', 'Le pont Mirabeau et la Seine']],
  };
  for (const [k, L] of Object.entries(PHOTOS)) IMAGES[k] = [...(IMAGES[k] || []), ...L];
})();
/* ============================================================
   MNEMOTEXTES v13 — DES TEXTES PLUS LONGS, DE NIVEAU EN NIVEAU (demande de Stéphane, 9 déc. 2026)
   Environ 20 lignes au CE, 30 au CM, 40 en 6e – 5e, 50 en 4e – 3e (« En 3e, on étudie des textes de 60 à 80 lignes »).
   La suite de chaque extrait est reprise sur Wikisource, mot pour mot (l'orthographe ancienne de certaines éditions
   est modernisée : « étoit » → « était »). Quelques répliques sont coupées quand elles ne conviennent pas à l'âge.
   Les poèmes et les lettres complets restent tels quels : on ne coupe pas un poème pour l'allonger.
   SUITES[id] = [façon de raccorder, texte]
     nl : à la ligne ;  espace : à la suite, dans le même paragraphe ;
     colle : on enlève le point final, la phrase continue (« … en Espagne par Limoux… ») ;
     virgule / pointvirgule : le point final devient une virgule ou un point-virgule ;
     slash : au théâtre en vers, la première ligne continue la réplique (« / » sépare les vers) ;
     avant : le texte est placé AVANT l'extrait (le début de la lettre de Zola).
   ============================================================ */
const SUITES = {
  'La Chèvre de monsieur Seguin (le début)': ['nl', `Le brave M. Seguin, qui ne comprenait rien au caractère de ses bêtes, était consterné. Il disait :
— C'est fini ; les chèvres s'ennuient chez moi, je n'en garderai pas une.
Cependant il ne se découragea pas, et, après avoir perdu six chèvres de la même manière, il en acheta une septième ; seulement, cette fois, il eut soin de la prendre toute jeune, pour qu'elle s'habituât mieux à demeurer chez lui.
Ah ! Gringoire, qu'elle était jolie la petite chèvre de M. Seguin ! qu'elle était jolie avec ses yeux doux, sa barbiche de sous-officier, ses sabots noirs et luisants, ses cornes zébrées et ses longs poils blancs qui lui faisaient une houppelande ! C'était presque aussi charmant que le cabri d'Esméralda, tu te rappelles, Gringoire ? — et puis, docile, caressante, se laissant traire sans bouger, sans mettre son pied dans l'écuelle. Un amour de petite chèvre…
M. Seguin avait derrière sa maison un clos entouré d'aubépines. C'est là qu'il mit sa nouvelle pensionnaire. Il l'attacha à un pieu, au plus bel endroit du pré, en ayant soin de lui laisser beaucoup de corde, et de temps en temps il venait voir si elle était bien. La chèvre se trouvait très heureuse et broutait l'herbe de si bon cœur que M. Seguin était ravi.
— Enfin, pensait le pauvre homme, en voilà une qui ne s'ennuiera pas chez moi !
M. Seguin se trompait, sa chèvre s'ennuya.`],
  installation: ['colle', `; — ces diables de penseurs ! ça ne se brosse jamais… N'importe ! tel qu'il est, avec ses yeux clignotants et sa mine renfrognée, ce locataire silencieux me plaît encore mieux qu'un autre, et je me suis empressé de lui renouveler son bail. Il garde comme dans le passé tout le haut du moulin avec une entrée par le toit ; moi je me réserve la pièce du bas, une petite pièce blanchie à la chaux, basse et voûtée comme un réfectoire de couvent.
C'est de là que je vous écris, ma porte grande ouverte, au bon soleil.
Un joli bois de pins tout étincelant de lumière dégringole devant moi jusqu'au bas de la côte. À l'horizon, les Alpilles découpent leurs crêtes fines… Pas de bruit… À peine, de loin en loin, un son de fifre, un courlis dans les lavandes, un grelot de mules sur la route… Tout ce beau paysage provençal ne vit que par la lumière.`],
  cigalefabre: ['nl', `À qui revient la responsabilité de ces étranges erreurs ?
La Fontaine, qui nous charme dans la plupart de ses fables par une exquise finesse d'observation, est ici bien mal inspiré. Il connaît à fond ses premiers sujets, le Renard, le Loup, le Chat, le Bouc, le Corbeau, le Rat, la Belette et tant d'autres, dont il nous raconte les faits et gestes avec une délicieuse précision de détails. Ce sont des personnages du pays, des voisins, des commensaux. Leur vie publique et privée se passe sous ses yeux : mais la Cigale est étrangère là où gambade Jeannot Lapin ; La Fontaine ne l'a jamais entendue, ne l'a jamais vue. Pour lui, la célèbre chanteuse est certainement une sauterelle.
Grandville, dont le crayon rivalise de fine malice avec le texte illustré, commet la même confusion. Dans son dessin, voici la Fourmi costumée en laborieuse ménagère.`],
  hirondelles: ['colle', `; elles les gobent dans leur large gosier et passent outre sans un instant d'arrêt. Mais de combien l'hirondelle l'emporte en grâces de formes, en prestesse de vol, sur son collaborateur nocturne, la triste chauve-souris ! Si la comparaison est possible pour les services rendus et la manière de chasser, sous tout autre rapport elle n'est plus permise.
« Le vol est l'état naturel de l'hirondelle, je dirais presque son état nécessaire. Elle mange en volant, elle boit en volant, se baigne en volant et quelquefois donne à manger à ses petits en volant. Elle coule dans l'air sans effort, avec aisance ; elle sent que l'air est son domaine ; elle en parcourt toutes les dimensions et dans tous les sens, comme pour en jouir dans tous les détails, et le plaisir de cette jouissance se marque par de petits cris de gaieté. »`],
  ilemyst: ['nl', `Personne n'a sans doute oublié le terrible coup de vent de nord-est qui se déchaîna au milieu de l'équinoxe de cette année, et pendant lequel le baromètre tomba à sept cent dix millimètres. Ce fut un ouragan, sans intermittence, qui dura du 18 au 26 mars. Les ravages qu'il produisit furent immenses en Amérique, en Europe, en Asie, sur une zone large de dix-huit cents milles, qui se dessinait obliquement à l'équateur, depuis le trente-cinquième parallèle nord jusqu'au quarantième parallèle sud ! Villes renversées, forêts déracinées, rivages dévastés par des montagnes d'eau qui se précipitaient comme des mascarets, navires jetés à la côte, que les relevés du Bureau-Veritas chiffrèrent par centaines, territoires entiers nivelés par des trombes qui broyaient tout sur leur passage, plusieurs milliers de personnes écrasées sur terre ou englouties en mer : tels furent les témoignages de sa fureur, qui furent laissés après lui par ce formidable ouragan. Il dépassait en désastres ceux qui ravagèrent si épouvantablement la Havane et la Guadeloupe, l'un le 25 octobre 1810, l'autre le 26 juillet 1825.
Or, au moment même où tant de catastrophes s'accomplissaient sur terre et sur mer, un drame, non moins saisissant, se jouait dans les airs bouleversés.`],
  lupin: ['nl', `Qu'on se rende bien compte de ceci : Arsène Lupin allant et venant dans le cadre relativement restreint d'un transatlantique, que dis-je ! dans ce petit coin des premières où l'on se retrouvait à tout instant, dans cette salle à manger, dans ce salon, dans ce fumoir ! Arsène Lupin, c'était peut-être ce monsieur… ou celui-là… mon voisin de table… mon compagnon de cabine…
— Et cela va durer encore cinq fois vingt-quatre heures ! s'écria le lendemain miss Nelly Underdown, mais c'est intolérable ! J'espère bien qu'on va l'arrêter.
Et s'adressant à moi :
— Voyons, vous, monsieur d'Andrézy, qui êtes déjà au mieux avec le commandant, vous ne savez rien ?
J'aurais bien voulu savoir quelque chose pour plaire à miss Nelly ! C'était une de ces magnifiques créatures qui, partout où elles sont, occupent aussitôt la place la plus en vue. Leur beauté autant que leur fortune éblouit. Elles ont une cour, des fervents, des enthousiastes.`],
  "Le Loup et l'Agneau (ancienne suite, inutile : la fable est entière)": ['nl', `« Tu la troubles, reprit cette bête cruelle,
Et je sais que de moi tu médis l'an passé.
— Comment l'aurais-je fait si je n'étais pas né ?
Reprit l'Agneau ; je tette encor ma mère.
— Si ce n'est toi, c'est donc ton frère.
— Je n'en ai point. — C'est donc quelqu'un des tiens :
Car vous ne m'épargnez guère,
Vous, vos bergers et vos chiens.
On me l'a dit : il faut que je me venge. »
Là-dessus, au fond des forêts
Le Loup l'emporte, et puis le mange,
Sans autre forme de procès.`],
  'Le Renard et la Cigogne (le début)': ['nl', `Pour se venger de cette tromperie,
À quelque temps de là, la Cigogne le prie.
« Volontiers, lui dit-il ; car avec mes amis
Je ne fais point cérémonie. »
À l'heure dite, il courut au logis
De la Cigogne son hôtesse ;
Loua très fort sa politesse ;
Trouva le dîner cuit à point :
Bon appétit surtout ; Renards n'en manquent point.
Il se réjouissait à l'odeur de la viande
Mise en menus morceaux, et qu'il croyait friande.
On servit, pour l'embarrasser,
En un vase à long col et d'étroite embouchure.
Le bec de la Cigogne y pouvait bien passer ;
Mais le museau du sire était d'autre mesure.
Il lui fallut à jeun retourner au logis,
Honteux comme un Renard qu'une Poule aurait pris,
Serrant la queue, et portant bas l'oreille.
Trompeurs, c'est pour vous que j'écris :
Attendez-vous à la pareille.`],
  medecin: ['nl', `MARTINE. — Peste du fou fieffé !
SGANARELLE. — Peste de la carogne !
MARTINE. — Que maudits soient l'heure et le jour où je m'avisai d'aller dire oui !
SGANARELLE. — Que maudit soit le bec cornu de notaire qui me fit signer ma ruine !
MARTINE. — C'est bien à toi, vraiment, à te plaindre de cette affaire ! Devrais-tu être un seul moment sans rendre grâces au ciel de m'avoir pour ta femme ? et méritais-tu d'épouser une femme comme moi ?
SGANARELLE. — Baste, laissons là ce chapitre. Il suffit que nous savons ce que nous savons, et que tu fus bien heureuse de me trouver.
MARTINE. — Qu'appelles-tu bien heureuse de te trouver ? Un homme qui me réduit à l'hôpital, un débauché, un traître, qui me mange tout ce que j'ai !…
SGANARELLE. — Tu as menti : j'en bois une partie.
MARTINE. — Qui me vend, pièce à pièce, tout ce qui est dans le logis !…
SGANARELLE. — C'est vivre de ménage.
MARTINE. — Qui m'a ôté jusqu'au lit que j'avais !…
SGANARELLE. — Tu t'en lèveras plus matin.`],
  grammaire: ['nl', `<em>Scène 2. Jean, Machut.</em>
MACHUT. — Ah bien, tu as de l'aplomb, toi !
JEAN. — Dame, si elle savait que son saladier est cassé… ça lui ferait de la peine, à cette demoiselle.
MACHUT. — Ah çà ! je viens pour la vache…
JEAN. — Oh ! c'est inutile.
MACHUT. — Pourquoi ?
JEAN. — Elle est morte… Il paraît qu'elle avait avalé un petit morceau de carafe… mal enterré.
MACHUT. — Ah ! voilà ! tu ne creuses pas assez.
JEAN. — C'est vrai… mais il fait si chaud depuis un mois !
MACHUT. — Ah çà ! c'est aujourd'hui le grand jour ! ton maître doit être dans tous ses états.
JEAN. — Pourquoi ?
MACHUT. — C'est dans deux heures qu'on va élire le président du comice agricole d'Arpajon.
JEAN. — Croyez-vous que M. Caboussat soit renommé ?
MACHUT. — Je n'en doute pas.`],
  perrichon: ['nl', `L'AUBERGISTE. — Le guide attend ces messieurs avec les bâtons ferrés.
PERRICHON. — Allons ! en route !
DANIEL. — En route !
<em>Scène 8. Armand, puis l'aubergiste et le commandant.</em>
ARMAND. — Quel singulier revirement chez Daniel ! Ces dames sont là… elles ne peuvent tarder à sortir, je veux les voir… leur parler… <em>(S'asseyant vers la cheminée et prenant un journal.)</em> Je vais les attendre.
L'AUBERGISTE. — Par ici, monsieur…
LE COMMANDANT. — Je ne reste qu'une minute… je repars à l'instant pour la mer de Glace… <em>(S'asseyant devant la table sur laquelle est resté le registre ouvert.)</em> Faites-moi servir un grog au kirsch, je vous prie.
L'AUBERGISTE. — Tout de suite, monsieur.
LE COMMANDANT. — Ah ! ah ! le livre des voyageurs ! Voyons !… <em>(Lisant.)</em> « Que l'homme est petit quand on le contemple du haut de la <em>mère</em> de Glace !… » <em>Signé</em> Perrichon… <em>Mère !</em> Voilà un monsieur qui mérite une leçon d'orthographe.`],
  'hugo-juin': ['nl', `À jeudi, ma Didine bien-aimée. Tu vas nous revenir, et cette idée remplit la maison de joie. À jeudi, mon ange.`],
  "L'Odyssée (le début)": ['espace', `Mais il ne les sauva point, contre son désir ; et ils périrent par leur impiété, les insensés ! ayant mangé les bœufs de Hèlios Hypérionade. Et ce dernier leur ravit l'heure du retour. Dis-moi une partie de ces choses, Déesse, fille de Zeus.
Tous ceux qui avaient évité la noire mort, échappés de la guerre et de la mer, étaient rentrés dans leurs demeures ; mais Odysseus restait seul, loin de son pays et de sa femme, et la vénérable Nymphe Kalypsô, la très noble Déesse, le retenait dans ses grottes creuses, le désirant pour mari. Et quand le temps vint, après le déroulement des années, où les Dieux voulurent qu'il revît sa demeure en Ithakè, même alors il devait subir des combats au milieu des siens. Et tous les Dieux le prenaient en pitié, excepté Poseidaôn, qui était toujours irrité contre le divin Odysseus, jusqu'à ce qu'il fût rentré dans son pays.
Et Poseidaôn était allé chez les Aithiopiens qui habitent au loin et sont partagés en deux peuples, dont l'un regarde du côté de Hypériôn, au couchant, et l'autre au levant. Et le Dieu y était allé pour une hécatombe de taureaux et d'agneaux. Et comme il se réjouissait, assis à ce repas, les autres Dieux étaient réunis dans la demeure royale de Zeus Olympien. Et le Père des hommes et des Dieux commença de leur parler, se rappelant dans son cœur l'irréprochable Aigisthos que l'illustre Orestès Agamemnonide avait tué. Se souvenant de cela, il dit ces paroles aux Immortels :
— Ah ! combien les hommes accusent les Dieux ! Ils disent que leurs maux viennent de nous, et, seuls, ils aggravent leur destinée par leur démence. Maintenant, voici qu'Aigisthos, contre le destin, a épousé la femme de l'Atréide et a tué ce dernier, sachant quelle serait sa mort terrible ; car nous l'avions prévenu par Herméias, le vigilant tueur d'Argos, de ne point tuer Agamemnôn et de ne point désirer sa femme, de peur que l'Atréide Orestès se vengeât, ayant grandi et désirant revoir son pays. Herméias parla ainsi, mais son conseil salutaire n'a point persuadé l'esprit d'Aigisthos, et, maintenant, celui-ci a tout expié d'un coup.`],
  cyclope: ['nl', `Il parla ainsi, et il tomba à la renverse, et il gisait, courbant son cou monstrueux, et le sommeil qui dompte tout le saisit. Aussitôt je mis l'épieu sous la cendre, pour l'échauffer ; et je rassurai mes compagnons, afin qu'épouvantés, ils ne m'abandonnassent pas. Puis, comme l'épieu d'olivier, bien que vert, allait s'enflammer dans le feu, car il brûlait violemment, alors je le retirai du feu. Et mes compagnons étaient autour de moi, et un Daimôn nous inspira un grand courage. Ayant saisi l'épieu d'olivier aigu par le bout, ils l'enfoncèrent dans l'œil du Kyklôps, et moi, appuyant dessus, je le tournais, comme un constructeur de nefs troue le bois avec une tarière, tandis que ses compagnons la fixent des deux côtés avec une courroie, et qu'elle tourne sans s'arrêter. Ainsi nous tournions l'épieu enflammé dans son œil.`],
  renart: ['espace', `Sans perdre de temps, il étend la patte sur le bord d'un panier, se dresse doucement, dérange la couverture, et tire à lui deux douzaines des plus beaux harengs. Ce fut pour aviser avant tout à la grosse faim qui le travaillait. D'ailleurs il ne se pressa pas, peut-être même eut-il le loisir de regretter l'absence de sel ; mais il n'avait pas intention de se contenter de si peu. Dans le panier voisin frétillaient les anguilles : il en attira vers lui cinq à six des plus belles ; la difficulté était de les emporter, car il n'avait plus faim. Que fait-il ? Il aperçoit dans la charrette une botte de ces ardillons d'osier qui servent à embrocher les poissons : il en prend deux ou trois, les passe dans la tête des anguilles, puis se roule de façon à former de ces ardillons une triple ceinture, dont il rapproche les extrémités en tresse. Il s'agissait maintenant de quitter la voiture ; ce fut un jeu pour lui : seulement il attendit que l'ornière vînt trancher sur le vert gazon, pour se couler sans bruit et sans risque de laisser après lui les anguilles.
Et cela fait, il aurait eu regret d'épargner un brocart aux voituriers. « Dieu vous maintienne en joie, beaux vendeurs de poisson ! leur cria-t-il. J'ai fait avec vous un partage de frère : j'ai mangé vos plus gros harengs et j'emporte vos meilleures anguilles ; mais je laisse le plus grand nombre. »`],
  "L'Avare (acte IV, scène 7)": ['espace', `N'est-il point là ? n'est-il point ici ? Qui est-ce ? Arrête. <em>(À lui-même, se prenant par le bras.)</em> Rends-moi mon argent, coquin… Ah ! c'est moi ! Mon esprit est troublé, et j'ignore où je suis, qui je suis, et ce que je fais. Hélas ! mon pauvre argent ! mon pauvre argent ! mon cher ami ! on m'a privé de toi ; et puisque tu m'es enlevé, j'ai perdu mon support, ma consolation, ma joie : tout est fini pour moi, et je n'ai plus que faire au monde. Sans toi, il m'est impossible de vivre. C'en est fait ; je n'en puis plus ; je me meurs ; je suis mort ; je suis enterré. N'y a-t-il personne qui veuille me ressusciter, en me rendant mon cher argent, ou en m'apprenant qui l'a pris ? Euh ! que dites-vous ? Ce n'est personne. Il faut, qui que ce soit qui ait fait le coup, qu'avec beaucoup de soin on ait épié l'heure ; et l'on a choisi justement le temps que je parlais à mon traître de fils. Sortons. Je veux aller quérir la justice, et faire donner la question à toute ma maison ; à servantes, à valets, à fils, à fille, et à moi aussi. Que de gens assemblés ! Je ne jette mes regards sur personne qui ne me donne des soupçons, et tout me semble mon voleur. Hé ! de quoi est-ce qu'on parle là ? de celui qui m'a dérobé ? Quel bruit fait-on là-haut ? Est-ce mon voleur qui y est ? De grâce, si l'on sait des nouvelles de mon voleur, je supplie que l'on m'en dise. N'est-il point caché là parmi vous ? Ils me regardent tous, et se mettent à rire. Vous verrez qu'ils ont part, sans doute, au vol que l'on m'a fait. Allons, vite, des commissaires, des archers, des prévôts, des juges, des gênes, des potences, et des bourreaux ! Je veux faire pendre tout le monde ; et si je ne retrouve mon argent, je me pendrai moi-même après.`],
  jourdain: ['espace', `Je voudrais donc lui mettre dans un billet : <em>Belle marquise, vos beaux yeux me font mourir d'amour</em> ; mais je voudrais que cela fût mis d'une manière galante, que cela fût tourné gentiment.
LE MAÎTRE DE PHILOSOPHIE. — Mettre que les feux de ses yeux réduisent votre cœur en cendres ; que vous souffrez nuit et jour pour elle les violences d'un…
MONSIEUR JOURDAIN. — Non, non, non, je ne veux point tout cela. Je ne veux que ce que je vous ai dit : <em>Belle marquise, vos beaux yeux me font mourir d'amour</em>.
LE MAÎTRE DE PHILOSOPHIE. — Il faut bien étendre un peu la chose.
MONSIEUR JOURDAIN. — Non, vous dis-je. Je ne veux que ces seules paroles-là dans le billet, mais tournées à la mode, bien arrangées comme il faut. Je vous prie de me dire un peu, pour voir, les diverses manières dont on les peut mettre.
LE MAÎTRE DE PHILOSOPHIE. — On les peut mettre premièrement comme vous avez dit : <em>Belle marquise, vos beaux yeux me font mourir d'amour</em>. Ou bien : <em>D'amour mourir me font, belle marquise, vos beaux yeux</em>. Ou bien : <em>Vos yeux beaux d'amour me font, belle marquise, mourir</em>. Ou bien : <em>Mourir vos beaux yeux, belle marquise, d'amour me font</em>. Ou bien : <em>Me font vos yeux beaux mourir, belle marquise, d'amour</em>.
MONSIEUR JOURDAIN. — Mais de toutes ces façons-là, laquelle est la meilleure ?
LE MAÎTRE DE PHILOSOPHIE. — Celle que vous avez dite : <em>Belle marquise, vos beaux yeux me font mourir d'amour</em>.
MONSIEUR JOURDAIN. — Cependant je n'ai point étudié, et j'ai fait cela tout du premier coup. Je vous remercie de tout mon cœur, et vous prie de venir demain de bonne heure.
LE MAÎTRE DE PHILOSOPHIE. — Je n'y manquerai pas.`],
  scapin: ['nl', `SCAPIN. — Une méchante destinée conduit quelquefois les personnes.
GÉRONTE. — Il faut, Scapin, il faut que tu fasses ici l'action d'un serviteur fidèle.
SCAPIN. — Quoi, Monsieur ?
GÉRONTE. — Que tu ailles dire à ce Turc qu'il me renvoie mon fils, et que tu te mettes à sa place jusqu'à ce que j'aie amassé la somme qu'il demande.
SCAPIN. — Hé ! Monsieur, songez-vous à ce que vous dites ? et vous figurez-vous que ce Turc ait si peu de sens que d'aller recevoir un misérable comme moi à la place de votre fils ?
GÉRONTE. — Que diable allait-il faire dans cette galère ?
SCAPIN. — Il ne devinait pas ce malheur. Songez, monsieur, qu'il ne m'a donné que deux heures.
GÉRONTE. — Tu dis qu'il demande…
SCAPIN. — Cinq cents écus.
GÉRONTE. — Cinq cents écus ! N'a-t-il point de conscience ?
SCAPIN. — Vraiment oui, de la conscience à un Turc !
GÉRONTE. — Sait-il bien ce que c'est que cinq cents écus ?
SCAPIN. — Oui, monsieur ; il sait que c'est mille cinq cents livres.
GÉRONTE. — Croit-il, le traître, que mille cinq cents livres se trouvent dans le pas d'un cheval ?
SCAPIN. — Ce sont des gens qui n'entendent point de raison.
GÉRONTE. — Mais que diable allait-il faire à cette galère ?
SCAPIN. — Il est vrai. Mais quoi ! on ne prévoyait pas les choses. De grâce, Monsieur, dépêchez !
GÉRONTE. — Tiens, voilà la clef de mon armoire.
SCAPIN. — Bon.
GÉRONTE. — Tu l'ouvriras.
SCAPIN. — Fort bien.
GÉRONTE. — Tu trouveras une grosse clef du côté gauche, qui est celle de mon grenier.
SCAPIN. — Oui.
GÉRONTE. — Tu iras prendre toutes les hardes qui sont dans cette grande manne, et tu les vendras aux fripiers, pour aller racheter mon fils.
SCAPIN. — Eh, Monsieur ! rêvez-vous ? Je n'aurais pas cent francs de tout ce que vous dites ; et, de plus, vous savez le peu de temps qu'on m'a donné.
GÉRONTE. — Mais que diable allait-il faire à cette galère ?
SCAPIN. — Oh ! que de paroles perdues ! Laissez là cette galère, et songez que le temps presse, et que vous courez risque de perdre votre fils. Hélas ! mon pauvre maître ! peut-être que je ne te verrai de ma vie, et qu'à l'heure que je parle, on t'emmène esclave en Alger. Mais le ciel me sera témoin que j'ai fait pour toi tout ce que j'ai pu ; et que, si tu manques à être racheté, il n'en faut accuser que le peu d'amitié d'un père.`],
  sevigne: ['espace', `Madame de Coulanges dit : Voilà qui est bien difficile à deviner ! c'est madame de la Vallière. Point du tout, madame. C'est donc mademoiselle de Retz ? Point du tout ; vous êtes bien provinciale. Ah ! vraiment, nous sommes bien bêtes, dites-vous : c'est mademoiselle Colbert. Encore moins. C'est assurément mademoiselle de Créqui. Vous n'y êtes pas. Il faut donc à la fin vous le dire : il épouse, dimanche, au Louvre, avec la permission du roi, mademoiselle, mademoiselle de… mademoiselle, devinez le nom ; il épouse Mademoiselle, ma foi ! par ma foi ! ma foi jurée ! Mademoiselle, la grande Mademoiselle, Mademoiselle, fille de feu Monsieur, Mademoiselle, petite-fille de Henri IV, mademoiselle d'Eu, mademoiselle de Dombes, mademoiselle de Montpensier, mademoiselle d'Orléans, Mademoiselle, cousine germaine du roi ; Mademoiselle, destinée au trône ; Mademoiselle, le seul parti de France qui fût digne de Monsieur. Voilà un beau sujet de discourir.
Si vous criez, si vous êtes hors de vous-mêmes, si vous dites que nous avons menti, que cela est faux, qu'on se moque de vous, que voilà une belle raillerie, que cela est bien fade à imaginer ; si enfin vous nous dites des injures, nous trouverons que vous avez raison ; nous en avons fait autant que vous. Adieu ; les lettres qui seront portées par cet ordinaire vous feront voir si nous disons vrai ou non.`],
  'hugo-marseille': ['nl', `Continue d'être bonne et douce et de faire ma joie. Sois attentive et tendre avec ton excellente mère. Elle vous aime tant et elle est si digne d'être aimée.
Toutes les nuits je regarde les étoiles comme nous faisions le soir sur le balcon de la place Royale, et je pense à toi, ma Didine. Je vois avec plaisir que tu aimes et que tu comprends la nature. La nature, c'est le visage du bon Dieu. Il nous regarde par là, et c'est là que nous pouvons lire sa pensée.
Au moment où cette lettre te parviendra, vous serez sur le point de partir pour Paris. Peut-être même serez-vous déjà partis. Moi aussi, dans quelques jours, je vais commencer mon mouvement de retour. Je laisserai derrière moi le beau temps et le beau soleil, mais devant moi je t'aurai, ma Didine bien-aimée, je vous aurai tous. Toute ma vie est dans vous. Je t'embrasse, chère enfant.
Écris-moi tout de suite à Chalon-sur-Saône, poste restante.`],
  olympie: ['colle', ` (fin juin ou début de juillet). Cette date avancée n'effrayait personne. Bientôt arrivaient les ambassades des cités grecques, les invités de marque et leurs suites, puis les artistes, les hommes de lettres, les commerçants, en quête de commandes fructueuses ou d'affaires avantageuses et encore la théorie des « m'as-tu vu ? ». Une foire énorme s'installait sur les rives de l'Alphée mais hors de l'enceinte ou Altis : Olympie proprement dite conservait ainsi pendant les fêtes sa sereine beauté et sa majesté tranquille.
Au début, les Jeux ne duraient qu'un jour ; mais le nombre des concurrents augmentait sans cesse ; il arriva qu'en l'an 472 on ne put finir que fort avant dans la nuit et, dès lors, la durée réglementaire fut de cinq jours. Le premier jour se passait en cérémonies et en sacrifices ; de riches offrandes étaient présentées à tous les autels ; on procédait également au tirage au sort pour l'ordre des concours et les athlètes prêtaient serment devant la statue de Zeus. Le deuxième et le troisième jour avaient lieu les courses à pied (fond et vitesse), la lutte, le ceste, le pugilat, le pancrace ; les éphèbes concouraient d'abord et les adultes ensuite. Pour éviter la chaleur, on commençait dès l'aube. Bien avant le lever du soleil, le stade d'Olympie, long de 211 mètres, large de 32 et pouvant contenir 40 000 spectateurs, était rempli de monde.
Sitôt que les premiers rayons de l'astre passant la cime des montagnes d'Arcadie éclairaient la plaine, des fanfares retentissaient et le cortège officiel, les juges vêtus de pourpre, les ambassadeurs, les invités prenaient place sur les gradins.`],
  notredame: ['pointvirgule', `tout ensemble une et complexe comme les Iliades et les Romanceros dont elle est sœur ; produit prodigieux de la cotisation de toutes les forces d'une époque, où sur chaque pierre on voit saillir en cent façons la fantaisie de l'ouvrier disciplinée par le génie de l'artiste ; sorte de création humaine, en un mot, puissante et féconde comme la création divine dont elle semble avoir dérobé le double caractère : variété, éternité.
Et ce que nous disons ici de la façade, il faut le dire de l'église entière ; et ce que nous disons de l'église cathédrale de Paris, il faut le dire de toutes les églises de la chrétienté au moyen âge. Tout se tient dans cet art venu de lui-même, logique et bien proportionné. Mesurer l'orteil du pied, c'est mesurer le géant.
Revenons à la façade de Notre-Dame, telle qu'elle nous apparaît encore à présent, quand nous allons pieusement admirer la grave et puissante cathédrale, qui terrifie, au dire de ses chroniqueurs.
Trois choses importantes manquent aujourd'hui à cette façade. D'abord le degré de onze marches qui l'exhaussait jadis au-dessus du sol ; ensuite la série inférieure de statues qui occupait les niches des trois portails, et la série supérieure des vingt-huit plus anciens rois de France, qui garnissait la galerie du premier étage, à partir de Childebert jusqu'à Philippe-Auguste, tenant en main « la pomme impériale ».
Le degré, c'est le temps qui l'a fait disparaître en élevant d'un progrès irrésistible et lent le niveau du sol de la Cité. Mais, tout en faisant dévorer une à une, par cette marée montante du pavé de Paris, les onze marches qui ajoutaient à la hauteur majestueuse de l'édifice, le temps a rendu à l'église plus peut-être qu'il ne lui a ôté, car c'est le temps qui a répandu sur la façade cette sombre couleur des siècles qui fait de la vieillesse des monuments l'âge de leur beauté.`],
  carcassonne: ['colle', `par Limoux, Alet, Quillan, Mont-Louis, Livia, Puicerda ou Campredon.
Les Romains. — Vers l'an 636 de Rome, le Sénat, sur l'avis de Lucius Crassus, ayant décidé qu'une Colonie Romaine serait établie à Narbonne, la lisière des Pyrénées fut bientôt munie de postes importants afin de conserver les passages en Espagne et de défendre le cours des rivières. Les peuples Volkes-Tectosages n'ayant pas opposé de résistance aux armées romaines, la République accorda aux habitants de Carcassonne, de Lodève, de Nîmes, de Pézenas et de Toulouse la faculté de se gouverner suivant leurs lois et sous leurs magistrats. L'an 70 avant J.-C., Carcassonne fut placée au nombre des Cités nobles ou élues. On ne sait quelle fut la destinée de Carcassonne depuis cette époque jusqu'au IVe siècle. Elle jouit, comme toutes les villes de la Gaule méridionale, d'une paix profonde ; mais après les désastres de l'Empire, elle ne fut plus considérée que comme une citadelle.
En 350 les Francs s'en emparèrent, mais peu après les Romains y rentrèrent.
Les Visigoths. — En 407, les Goths pénétrèrent dans la Narbonnaise première, ravagèrent cette province, passèrent en Espagne, et, en 436, Théodoric, roi des Visigoths, s'empara de Carcassonne. Par le traité de paix qu'il conclut avec l'Empire en 439, il demeura possesseur de cette ville, de tout son territoire et de la Novempopulanie, située à l'ouest de Toulouse.
En 508, Clovis mit le siège devant Carcassonne et fut obligé de lever son camp sans avoir pu s'emparer de la ville.`],
  'Le Horla (le début)': ['virgule', `qui l'attachent à ce qu'on pense et à ce qu'on mange, aux usages comme aux nourritures, aux locutions locales, aux intonations des paysans, aux odeurs du sol, des villages et de l'air lui-même.
J'aime ma maison où j'ai grandi. De mes fenêtres, je vois la Seine qui coule, le long de mon jardin, derrière la route, presque chez moi, la grande et large Seine, qui va de Rouen au Havre, couverte de bateaux qui passent.
À gauche, là-bas, Rouen, la vaste ville aux toits bleus, sous le peuple pointu des clochers gothiques. Ils sont innombrables, frêles ou larges, dominés par la flèche de fonte de la cathédrale, et pleins de cloches qui sonnent dans l'air bleu des belles matinées, jetant jusqu'à moi leur doux et lointain bourdonnement de fer, leur chant d'airain que la brise m'apporte, tantôt plus fort et tantôt plus affaibli, suivant qu'elle s'éveille ou s'assoupit.
Comme il faisait bon ce matin !
Vers onze heures, un long convoi de navires, traînés par un remorqueur, gros comme une mouche, et qui râlait de peine en vomissant une fumée épaisse, défila devant ma grille.
Après deux goélettes anglaises, dont le pavillon rouge ondoyait sur le ciel, venait un superbe trois-mâts brésilien, tout blanc, admirablement propre et luisant. Je le saluai, je ne sais pourquoi, tant ce navire me fit plaisir à voir.
12 mai. — J'ai un peu de fièvre depuis quelques jours ; je me sens souffrant, ou plutôt je me sens triste.
D'où viennent ces influences mystérieuses qui changent en découragement notre bonheur et notre confiance en détresse. On dirait que l'air, l'air invisible est plein d'inconnaissables Puissances, dont nous subissons les voisinages mystérieux. Je m'éveille plein de gaîté, avec des envies de chanter dans la gorge. — Pourquoi ? — Je descends le long de l'eau ; et soudain, après une courte promenade, je rentre désolé, comme si quelque malheur m'attendait chez moi. — Pourquoi ? — Est-ce un frisson de froid qui, frôlant ma peau, a ébranlé mes nerfs et assombri mon âme ? Est-ce la forme des nuages, ou la couleur du jour, la couleur des choses, si variable, qui, passant par mes yeux, a troublé ma pensée ? Sait-on ? Tout ce qui nous entoure, tout ce que nous voyons sans le regarder, tout ce que nous frôlons sans le connaître, tout ce que nous touchons sans le palper, tout ce que nous rencontrons sans le distinguer, a sur nous, sur nos organes et, par eux, sur nos idées, sur notre cœur lui-même, des effets rapides, surprenants et inexplicables ?
Comme il est profond, ce mystère de l'Invisible ! Nous ne le pouvons sonder avec nos sens misérables, avec nos yeux qui ne savent apercevoir ni le trop petit, ni le trop grand, ni le trop près, ni le trop loin, ni les habitants d'une étoile, ni les habitants d'une goutte d'eau… avec nos oreilles qui nous trompent, car elles nous transmettent les vibrations de l'air en notes sonores. Elles sont des fées qui font ce miracle de changer en bruit ce mouvement et par cette métamorphose donnent naissance à la musique, qui rend chantante l'agitation muette de la nature… avec notre odorat, plus faible que celui du chien… avec notre goût, qui peut à peine discerner l'âge d'un vin !`],
  'Germinal (le début)': ['espace', `Devant lui, il ne voyait même pas le sol noir, et il n'avait la sensation de l'immense horizon plat que par les souffles du vent de mars, des rafales larges comme sur une mer, glacées d'avoir balayé des lieues de marais et de terres nues. Aucune ombre d'arbre ne tachait le ciel, le pavé se déroulait avec la rectitude d'une jetée, au milieu de l'embrun aveuglant des ténèbres.
L'homme était parti de Marchiennes vers deux heures. Il marchait d'un pas allongé, grelottant sous le coton aminci de sa veste et de son pantalon de velours. Un petit paquet, noué dans un mouchoir à carreaux, le gênait beaucoup ; et il le serrait contre ses flancs, tantôt d'un coude, tantôt de l'autre, pour glisser au fond de ses poches les deux mains à la fois, des mains gourdes que les lanières du vent d'est faisaient saigner. Une seule idée occupait sa tête vide d'ouvrier sans travail et sans gîte, l'espoir que le froid serait moins vif après le lever du jour. Depuis une heure, il avançait ainsi, lorsque sur la gauche, à deux kilomètres de Montsou, il aperçut des feux rouges, trois brasiers brûlant au plein air, et comme suspendus. D'abord, il hésita, pris de crainte ; puis, il ne put résister au besoin douloureux de se chauffer un instant les mains.
Un chemin creux s'enfonçait. Tout disparut. L'homme avait à droite une palissade, quelque mur de grosses planches fermant une voie ferrée ; tandis qu'un talus d'herbe s'élevait à gauche, surmonté de pignons confus, d'une vision de village aux toitures basses et uniformes. Il fit environ deux cents pas. Brusquement, à un coude du chemin, les feux reparurent près de lui, sans qu'il comprît davantage comment ils brûlaient si haut dans le ciel mort, pareils à des lunes fumeuses. Mais, au ras du sol, un autre spectacle venait de l'arrêter. C'était une masse lourde, un tas écrasé de constructions, d'où se dressait la silhouette d'une cheminée d'usine ; de rares lueurs sortaient des fenêtres encrassées, cinq ou six lanternes tristes étaient pendues dehors, à des charpentes dont les bois noircis alignaient vaguement des profils de tréteaux gigantesques ; et, de cette apparition fantastique, noyée de nuit et de fumée, une seule voix montait, la respiration grosse et longue d'un échappement de vapeur, qu'on ne voyait point.
Alors, l'homme reconnut une fosse. Il fut repris de honte : à quoi bon ? il n'y aurait pas de travail. Au lieu de se diriger vers les bâtiments, il se risqua enfin à gravir le terri, sur lequel brûlaient les trois feux de houille, dans des corbeilles de fonte, pour éclairer et réchauffer la besogne. Les ouvriers de la coupe à terre avaient dû travailler tard, on sortait encore les déblais inutiles. Maintenant, il entendait les moulineurs pousser les trains sur les tréteaux, il distinguait des ombres vivantes culbutant les berlines, près de chaque feu.
— Bonjour, dit-il en s'approchant d'une des corbeilles.
Tournant le dos au brasier, le charretier était debout, un vieillard vêtu d'un tricot de laine violette, coiffé d'une casquette en poil de lapin ; pendant que son cheval, un gros cheval jaune, attendait, dans une immobilité de pierre, qu'on eût vidé les six berlines montées par lui. Le manœuvre employé au culbuteur, un gaillard roux et efflanqué, ne se pressait guère, pesait sur le levier d'une main endormie. Et, là-haut, le vent redoublait, une bise glaciale, dont les grandes haleines régulières passaient comme des coups de faux.`],
  parure: ['nl', `Elle fut simple ne pouvant être parée, mais malheureuse comme une déclassée ; car les femmes n'ont point de caste ni de race, leur beauté, leur grâce et leur charme leur servant de naissance et de famille. Leur finesse native, leur instinct d'élégance, leur souplesse d'esprit, sont leur seule hiérarchie, et font des filles du peuple les égales des plus grandes dames.
Elle souffrait sans cesse, se sentant née pour toutes les délicatesses et tous les luxes. Elle souffrait de la pauvreté de son logement, de la misère des murs, de l'usure des sièges, de la laideur des étoffes. Toutes ces choses, dont une autre femme de sa caste ne se serait même pas aperçue, la torturaient et l'indignaient. La vue de la petite Bretonne qui faisait son humble ménage éveillait en elle des regrets désolés et des rêves éperdus. Elle songeait aux antichambres muettes, capitonnées avec des tentures orientales, éclairées par de hautes torchères de bronze, et aux deux grands valets en culotte courte qui dorment dans les larges fauteuils, assoupis par la chaleur lourde du calorifère. Elle songeait aux grands salons vêtus de soie ancienne, aux meubles fins portant des bibelots inestimables, et aux petits salons coquets, parfumés, faits pour la causerie de cinq heures avec les amis les plus intimes, les hommes connus et recherchés dont toutes les femmes envient et désirent l'attention.
Quand elle s'asseyait, pour dîner, devant la table ronde couverte d'une nappe de trois jours, en face de son mari qui découvrait la soupière en déclarant d'un air enchanté : « Ah ! le bon pot-au-feu ! je ne sais rien de meilleur que cela… », elle songeait aux dîners fins, aux argenteries reluisantes, aux tapisseries peuplant les murailles de personnages anciens et d'oiseaux étranges au milieu d'une forêt de féerie ; elle songeait aux plats exquis servis en des vaisselles merveilleuses, aux galanteries chuchotées et écoutées avec un sourire de sphinx, tout en mangeant la chair rose d'une truite ou des ailes de gélinotte.
Elle n'avait pas de toilettes, pas de bijoux, rien. Et elle n'aimait que cela ; elle se sentait faite pour cela. Elle eût tant désiré plaire, être enviée, être séduisante et recherchée.
Elle avait une amie riche, une camarade de couvent qu'elle ne voulait plus aller voir, tant elle souffrait en revenant. Et elle pleurait pendant des jours entiers, de chagrin, de regret, de désespoir et de détresse.
Or, un soir, son mari rentra, l'air glorieux, et tenant à la main une large enveloppe.
— Tiens, dit-il, voici quelque chose pour toi.
Elle déchira vivement le papier et en tira une carte qui portait ces mots :
« Le ministre de l'Instruction publique et Mme Georges Ramponneau prient M. et Mme Loisel de leur faire l'honneur de venir passer la soirée à l'hôtel du ministère, le lundi 18 janvier. »`],
  'Le Pont Mirabeau (le début)': ['nl', `
L'amour s'en va comme cette eau courante
L'amour s'en va
Comme la vie est lente
Et comme l'Espérance est violente

Vienne la nuit sonne l'heure
Les jours s'en vont je demeure

Passent les jours et passent les semaines
Ni temps passé
Ni les amours reviennent
Sous le pont Mirabeau coule la Seine

Vienne la nuit sonne l'heure
Les jours s'en vont je demeure`],
  cid: ['slash', `L'insolent en eût perdu la vie ; / Mais mon âge a trompé ma généreuse envie : / Et ce fer que mon bras ne peut plus soutenir, / Je le remets au tien pour venger et punir. / Va contre un arrogant éprouver ton courage : / Ce n'est que dans le sang qu'on lave un tel outrage ; / Meurs ou tue. Au surplus, pour ne te point flatter, / Je te donne à combattre un homme à redouter : / Je l'ai vu, tout couvert de sang et de poussière, / Porter partout l'effroi dans une armée entière. / J'ai vu par sa valeur cent escadrons rompus ; / Et pour t'en dire encor quelque chose de plus, / Plus que brave soldat, plus que grand capitaine, / C'est…
DON RODRIGUE. — De grâce, achevez.
DON DIÈGUE. — Le père de Chimène.
DON RODRIGUE. — Le…
DON DIÈGUE. — Ne réplique point, je connais ton amour ; / Mais qui peut vivre infâme est indigne du jour. / Plus l'offenseur est cher, et plus grande est l'offense. / Enfin tu sais l'affront, et tu tiens la vengeance : / Je ne te dis plus rien. Venge-moi, venge-toi ; / Montre-toi digne fils d'un père tel que moi. / Accablé des malheurs où le destin me range, / Je vais les déplorer : va, cours, vole, et nous venge.
<em>Scène 6. Don Rodrigue, seul.</em>
DON RODRIGUE. — Percé jusques au fond du cœur / D'une atteinte imprévue aussi bien que mortelle, / Misérable vengeur d'une juste querelle, / Et malheureux objet d'une injuste rigueur, / Je demeure immobile, et mon âme abattue / Cède au coup qui me tue. / Si près de voir mon feu récompensé, / Ô Dieu, l'étrange peine ! / En cet affront mon père est l'offensé, / Et l'offenseur le père de Chimène ! / Que je sens de rudes combats ! / Contre mon propre honneur mon amour s'intéresse : / Il faut venger un père, et perdre une maîtresse : / L'un m'anime le cœur, l'autre retient mon bras. / Réduit au triste choix ou de trahir ma flamme, / Ou de vivre en infâme, / Des deux côtés mon mal est infini. / Ô Dieu, l'étrange peine ! / Faut-il laisser un affront impuni ? / Faut-il punir le père de Chimène ?`],
  ruyblas: ['slash', `Mais voyez. — Du ponant jusques à l'orient, / L'Europe, qui vous hait, vous regarde en riant. / Comme si votre roi n'était plus qu'un fantôme, / La Hollande et l'Anglais partagent ce royaume ; / Rome vous trompe ; il faut ne risquer qu'à demi / Une armée en Piémont, quoique pays ami ; / La Savoie et son duc sont pleins de précipices ; / La France, pour vous prendre, attend des jours propices ; / L'Autriche aussi vous guette. — Et l'infant bavarois / Se meurt, vous le savez. — Quant à vos vice-rois, / Médina, fou d'amour, emplit Naples d'esclandres, / Vaudémont vend Milan, Leganez perd les Flandres. / Quel remède à cela ? — L'État est indigent ; / L'État est épuisé de troupes et d'argent ; / Nous avons sur la mer, où Dieu met ses colères, / Perdu trois cents vaisseaux, sans compter les galères ! / Et vous osez !… — Messieurs, en vingt ans, songez-y, / Le peuple, — j'en ai fait le compte, et c'est ainsi ! — / Portant sa charge énorme et sous laquelle il ploie, / Pour vous, pour vos plaisirs, […] / Le peuple misérable, et qu'on pressure encor, / A sué quatre cent trente millions d'or ! / Et ce n'est pas assez ! et vous voulez, mes maîtres !… — / Ah ! j'ai honte pour vous ! — Au dedans, routiers, reîtres, / Vont battant le pays et brûlant la moisson. / L'escopette est braquée au coin de tout buisson. / Comme si c'était peu de la guerre des princes, / Guerre entre les couvents, guerre entre les provinces, / Tous voulant dévorer leur voisin éperdu, / Morsures d'affamés sur un vaisseau perdu !`],
  cyrano: ['slash', `Curieux : « De quoi sert cette oblongue capsule ? / D'écritoire, monsieur, ou de boîte à ciseaux ? » / Gracieux : « Aimez-vous à ce point les oiseaux / Que paternellement vous vous préoccupâtes / De tendre ce perchoir à leurs petites pattes ? » / Truculent : « Çà, monsieur, lorsque vous pétunez, / La vapeur du tabac vous sort-elle du nez / Sans qu'un voisin ne crie au feu de cheminée ? » / Prévenant : « Gardez-vous, votre tête entraînée / Par ce poids, de tomber en avant sur le sol ! » / Tendre : « Faites-lui faire un petit parasol / De peur que sa couleur au soleil ne se fane ! » / Pédant : « L'animal seul, monsieur, qu'Aristophane / Appelle Hippocampelephantocamélos / Dut avoir sous le front tant de chair sur tant d'os ! » / Cavalier : « Quoi, l'ami, ce croc est à la mode ? / Pour pendre son chapeau, c'est vraiment très commode ! » / Emphatique : « Aucun vent ne peut, nez magistral, / T'enrhumer tout entier, excepté le mistral ! » / Dramatique : « C'est la Mer Rouge quand il saigne ! » / Admiratif : « Pour un parfumeur, quelle enseigne ! » / Lyrique : « Est-ce une conque, êtes-vous un triton ? » / Naïf : « Ce monument, quand le visite-t-on ? » / Respectueux : « Souffrez, monsieur, qu'on vous salue, / C'est là ce qui s'appelle avoir pignon sur rue ! » / Campagnard : « Hé, ardé ! C'est-y un nez ? Nanain ! / C'est queuqu'navet géant ou ben queuqu'melon nain ! » / Militaire : « Pointez contre cavalerie ! » / Pratique : « Voulez-vous le mettre en loterie ? / Assurément, monsieur, ce sera le gros lot ! » / Enfin parodiant Pyrame en un sanglot : / « Le voilà donc ce nez qui des traits de son maître / A détruit l'harmonie ! Il en rougit, le traître ! » / — Voilà ce qu'à peu près, mon cher, vous m'auriez dit / Si vous aviez un peu de lettres et d'esprit : / Mais d'esprit, ô le plus lamentable des êtres, / Vous n'en eûtes jamais un atome, et de lettres / Vous n'avez que les trois qui forment le mot : sot ! / Eussiez-vous eu, d'ailleurs, l'invention qu'il faut / Pour pouvoir là, devant ces nobles galeries, / Me servir toutes ces folles plaisanteries, / Que vous n'en eussiez pas articulé le quart / De la moitié du commencement d'une, car / Je me les sers moi-même, avec assez de verve, / Mais je ne permets pas qu'un autre me les serve.`],
  persanes: ['nl', `Tant d'honneurs ne laissent pas d'être à charge : je ne me croyais pas un homme si curieux et si rare ; et, quoique j'aie très bonne opinion de moi, je ne me serais jamais imaginé que je dusse troubler le repos d'une grande ville où je n'étais point connu. Cela me fit résoudre à quitter l'habit persan et à en endosser un à l'européenne, pour voir s'il resterait encore dans ma physionomie quelque chose d'admirable. Cet essai me fit connaître ce que je valais réellement : libre de tous les ornements étrangers, je me vis apprécié au plus juste. J'eus sujet de me plaindre de mon tailleur, qui m'avait fait perdre en un instant l'attention et l'estime publique : car j'entrai tout à coup dans un néant affreux. Je demeurais quelquefois une heure dans une compagnie sans qu'on m'eût regardé, et qu'on m'eût mis en occasion d'ouvrir la bouche. Mais, si quelqu'un, par hasard, apprenait à la compagnie que j'étais Persan, j'entendais aussitôt autour de moi un bourdonnement : « Ah ! ah ! Monsieur est Persan ? c'est une chose bien extraordinaire ! Comment peut-on être Persan ? »`],
  jaccuse: ['avant', `Monsieur le Président,
Me permettez-vous, dans ma gratitude pour le bienveillant accueil que vous m'avez fait un jour, d'avoir le souci de votre juste gloire et de vous dire que votre étoile, si heureuse jusqu'ici, est menacée de la plus honteuse, de la plus ineffaçable des taches ?
Vous êtes sorti sain et sauf des basses calomnies, vous avez conquis les cœurs. Vous apparaissez rayonnant dans l'apothéose de cette fête patriotique que l'alliance russe a été pour la France, et vous vous préparez à présider au solennel triomphe de notre Exposition universelle, qui couronnera notre grand siècle de travail, de vérité et de liberté. Mais quelle tache de boue sur votre nom — j'allais dire sur votre règne — que cette abominable affaire Dreyfus ! Un conseil de guerre vient, par ordre, d'oser acquitter un Esterhazy, soufflet suprême à toute vérité, à toute justice. Et c'est fini, la France a sur la joue cette souillure, l'histoire écrira que c'est sous votre présidence qu'un tel crime social a pu être commis.
Puisqu'ils ont osé, j'oserai aussi, moi. La vérité, je la dirai, car j'ai promis de la dire, si la justice, régulièrement saisie, ne la faisait pas, pleine et entière. Mon devoir est de parler, je ne veux pas être complice. Mes nuits seraient hantées par le spectre de l'innocent qui expie là-bas, dans la plus affreuse des tortures, un crime qu'il n'a pas commis.
Et c'est à vous, monsieur le Président, que je la crierai, cette vérité, de toute la force de ma révolte d'honnête homme. Pour votre honneur, je suis convaincu que vous l'ignorez. Et à qui donc dénoncerai-je la tourbe malfaisante des vrais coupables, si ce n'est à vous, le premier magistrat du pays ?
[…]
Telle est donc la simple vérité, monsieur le Président, et elle est effroyable, elle restera pour votre présidence une souillure. Je me doute bien que vous n'avez aucun pouvoir en cette affaire, que vous êtes le prisonnier de la Constitution et de votre entourage. Vous n'en avez pas moins un devoir d'homme, auquel vous songerez, et que vous remplirez. Ce n'est pas, d'ailleurs, que je désespère le moins du monde du triomphe. Je le répète avec une certitude plus véhémente : la vérité est en marche, et rien ne l'arrêtera. C'est d'aujourd'hui seulement que l'affaire commence, puisque aujourd'hui seulement les positions sont nettes : d'une part, les coupables qui ne veulent pas que la lumière se fasse ; de l'autre, les justiciers qui donneront leur vie pour qu'elle soit faite. Quand on enferme la vérité sous terre, elle s'y amasse, elle y prend une force telle d'explosion, que, le jour où elle éclate, elle fait tout sauter avec elle. On verra bien si l'on ne vient pas de préparer, pour plus tard, le plus retentissant des désastres.
Mais cette lettre est longue, monsieur le Président, et il est temps de conclure.`],
  misere: ['nl', `Détruire la misère ! oui, cela est possible. Les législateurs et les gouvernants doivent y songer sans cesse ; car, en pareille matière, tant que le possible n'est pas fait, le devoir n'est pas rempli.
La misère, messieurs, j'aborde ici le vif de la question, voulez-vous savoir où elle en est, la misère ? Voulez-vous savoir jusqu'où elle peut aller, jusqu'où elle va, je ne dis pas en Irlande, je ne dis pas au moyen âge, je dis en France, je dis à Paris, et au temps où nous vivons ? Voulez-vous des faits ?
Mon Dieu, je n'hésite pas à les citer, ces faits. Ils sont tristes, mais nécessaires à révéler ; et tenez, s'il faut dire toute ma pensée, je voudrais qu'il sortît de cette assemblée, et au besoin j'en ferai la proposition formelle, une grande et solennelle enquête sur la situation vraie des classes laborieuses et souffrantes en France. Je voudrais que tous les faits éclatassent au grand jour. Comment veut-on guérir le mal si l'on ne sonde pas les plaies ?
Voici donc ces faits.
Il y a dans Paris, dans ces faubourgs de Paris que le vent de l'émeute soulevait naguère si aisément, il y a des rues, des maisons, des cloaques, où des familles, des familles entières, vivent pêle-mêle, hommes, femmes, jeunes filles, enfants, n'ayant pour lits, n'ayant pour couvertures, j'ai presque dit pour vêtements, que des monceaux infects de chiffons en fermentation, ramassés dans la fange du coin des bornes, espèce de fumier des villes, où des créatures humaines s'enfouissent toutes vivantes pour échapper au froid de l'hiver.
Voilà un fait. En voici d'autres. Ces jours derniers, un homme, mon Dieu, un malheureux homme de lettres, car la misère n'épargne pas plus les professions libérales que les professions manuelles, un malheureux homme est mort de faim, mort de faim à la lettre, et l'on a constaté, après sa mort, qu'il n'avait pas mangé depuis six jours. Voulez-vous quelque chose de plus douloureux encore ? Le mois passé, pendant la recrudescence du choléra, on a trouvé une mère et ses quatre enfants qui cherchaient leur nourriture dans les débris immondes et pestilentiels des charniers de Montfaucon !
Eh bien, messieurs, je dis que ce sont là des choses qui ne doivent pas être ; je dis que la société doit dépenser toute sa force, toute sa sollicitude, toute son intelligence, toute sa volonté, pour que de telles choses ne soient pas !`],
  baudelaire: ['espace', `Qu'elle enrichisse rapidement l'album du voyageur et rende à ses yeux la précision qui manquerait à sa mémoire, qu'elle orne la bibliothèque du naturaliste, exagère les animaux microscopiques, fortifie même de quelques renseignements les hypothèses de l'astronome ; qu'elle soit enfin le secrétaire et le garde-note de quiconque a besoin dans sa profession d'une absolue exactitude matérielle, jusque-là rien de mieux. Qu'elle sauve de l'oubli les ruines pendantes, les livres, les estampes et les manuscrits que le temps dévore, les choses précieuses dont la forme va disparaître et qui demandent une place dans les archives de notre mémoire, elle sera remerciée et applaudie. Mais s'il lui est permis d'empiéter sur le domaine de l'impalpable et de l'imaginaire, sur tout ce qui ne vaut que parce que l'homme y ajoute de son âme, alors malheur à nous !
Je sais bien que plusieurs me diront : « La maladie que vous venez d'expliquer est celle des imbéciles. Quel homme, digne du nom d'artiste, et quel amateur véritable a jamais confondu l'art avec l'industrie ? » Je le sais, et cependant je leur demanderai à mon tour s'ils croient à la contagion du bien et du mal, à l'action des foules sur les individus et à l'obéissance involontaire, forcée, de l'individu à la foule. Que l'artiste agisse sur le public, et que le public réagisse sur l'artiste, c'est une loi incontestable et irrésistible ; d'ailleurs les faits, terribles témoins, sont faciles à étudier ; on peut constater le désastre. De jour en jour l'art diminue le respect de lui-même, se prosterne devant la réalité extérieure, et le peintre devient de plus en plus enclin à peindre, non pas ce qu'il rêve, mais ce qu'il voit. Cependant c'est un bonheur de rêver, et c'était une gloire d'exprimer ce qu'on rêvait ; mais que dis-je ! connaît-il encore ce bonheur ?
L'observateur de bonne foi affirmera-t-il que l'invasion de la photographie et la grande folie industrielle sont tout à fait étrangères à ce résultat déplorable ? Est-il permis de supposer qu'un peuple dont les yeux s'accoutument à considérer les résultats d'une science matérielle comme les produits du beau n'a pas singulièrement, au bout d'un certain temps, diminué la faculté de juger et de sentir ce qu'il y a de plus éthéré et de plus immatériel ?`],
};
/* raccorder la suite à l'extrait */
function lxAllonge(T) {
  const S = SUITES[T.id];
  if (!S) return T;
  const [mode, suite] = S;
  let t = T.texte.replace(/\s+$/, '');
  if (mode === 'avant') t = `${suite}\n${t}`;
  else if (mode === 'nl') t = `${t}\n${suite}`;
  else if (mode === 'espace') t = `${t} ${suite}`;
  else if (mode === 'colle') t = `${t.replace(/\.$/, '')}${/^\s/.test(suite) ? '' : ' '}${suite}`;
  else if (mode === 'virgule') t = `${t.replace(/\.$/, ',')} ${suite}`;
  else if (mode === 'pointvirgule') t = `${t.replace(/\.$/, ' ;')} ${suite}`;
  else if (mode === 'slash') { const [a, ...r] = suite.split('\n'); t = [`${t} / ${a}`, ...r].join('\n'); }
  return { ...T, texte: t };
}
/* ============================================================
   MNEMOTEXTES v13 — LES QUESTIONS DANS L'ORDRE DU COLLÈGE (demande de Stéphane, 9 déc. 2026)
   1. La forme : à quoi reconnaît-on le genre (paragraphes, vers, répliques, lettre, documentaire) ?
   2. Le narrateur (ou, au théâtre, qui parle).
   3. Le sous-genre (fable, conte, comédie…), puis le sens : personnages, enjeu, puis sentiments, motivations, sens second.
   4. Les procédés d'écriture : un au CE (la comparaison d'abord), puis de plus en plus, jusqu'à trois en 4e – 3e.
      Ils serviront plus tard de modèles d'écriture : chaque explication dit le nom du procédé et à quoi il sert.
   ============================================================ */

/* 1. LA FORME DU TEXTE */
const FORMES = {
  recit: ['un récit', 'des paragraphes qui racontent une histoire, avec des personnages'],
  poesie: ['un poème', 'des vers, souvent des rimes, regroupés en strophes'],
  theatre: ['du théâtre', 'des noms de personnages, des répliques et des didascalies'],
  lettre: ['une lettre', 'quelqu\'un qui écrit à une personne précise et lui dit « tu » ou « vous »'],
  doc: ['un documentaire', 'des paragraphes qui donnent des informations vraies et des explications'],
};
const FORMES_EXPLIC = {
  recit: 'Le texte est écrit en <strong>paragraphes</strong>, et il <strong>raconte une histoire</strong> avec des personnages : c\'est un <strong>récit</strong>.',
  poesie: 'Le texte est écrit en <strong>vers</strong> : chaque ligne commence par une majuscule et ne va pas jusqu\'au bout de la page. Les vers riment souvent, et ils sont groupés en <strong>strophes</strong> : c\'est un <strong>poème</strong>.',
  theatre: 'On voit le <strong>nom des personnages</strong> avant chaque <strong>réplique</strong>, et des <strong>didascalies</strong> (en italique) qui disent comment jouer : c\'est un texte de <strong>théâtre</strong>, écrit pour être joué.',
  lettre: 'Quelqu\'un écrit à une <strong>personne précise</strong> : il lui parle directement, avec « tu » ou « vous ». Souvent, il y a un lieu, une date, une formule pour saluer et une signature : c\'est une <strong>lettre</strong>.',
  doc: 'Le texte est écrit en <strong>paragraphes</strong>, mais il ne raconte pas une histoire inventée : il donne des <strong>informations vraies</strong> et des <strong>explications</strong>. C\'est un <strong>documentaire</strong>.',
};
function lxQuestionForme(T, genre) {
  const [nom, signes] = FORMES[genre];
  const autres = shuffle(Object.keys(FORMES).filter((g) => g !== genre)).slice(0, 2);
  let ex = FORMES_EXPLIC[genre];
  if (genre === 'theatre' && T.vers) ex += ' Ici, les répliques sont en plus écrites en <strong>vers</strong> : c\'est du théâtre en vers.';
  if (genre === 'theatre' && /\s\/\s/.test(T.texte)) ex += ' Ici, les répliques sont en plus écrites en <strong>vers</strong> (le signe « / » sépare les vers) : c\'est du théâtre en vers.';
  if (genre === 'poesie' && /Fontaine/.test(T.source || '')) ex += ' Ce poème raconte aussi une petite histoire : c\'est une fable.';
  return ['Regarde d\'abord la forme du texte. À quoi vois-tu son genre ?', `${nom} : ${signes}`,
    autres.map((g) => `${FORMES[g][0]} : ${FORMES[g][1]}`), ex];
}

/* 4. LES PROCÉDÉS D'ÉCRITURE, texte par texte */
const PROCEDES = {
  /* ---------- CE : un procédé, la comparaison d'abord ---------- */
  chatbotte: [['Le plus jeune fils dit : « Mes frères, disait-il, pourront gagner leur vie… ». À quoi servent les guillemets « … » ?', 'à montrer qu\'un personnage parle', ['à montrer un titre', 'à montrer que c\'est la fin'], 'Les <strong>guillemets</strong> ouvrent et ferment les <strong>paroles d\'un personnage</strong>. Quand tu écris une histoire, utilise-les pour faire parler tes personnages.']],
  claudine: [['« un enfant allongé, comme un matou, sur une grosse branche » : à quoi l\'enfant est-il comparé ?', 'à un chat', ['à une branche', 'à un oiseau'], 'Un matou, c\'est un chat. L\'enfant est allongé sur la branche <strong>comme</strong> un chat : c\'est une <strong>comparaison</strong>. Le mot « comme » rapproche deux choses qui se ressemblent, pour qu\'on voie mieux la scène.']],
  'Le Corbeau et le Renard': [['« Que vous êtes joli ! que vous me semblez beau ! » Pourquoi le Renard emploie-t-il des points d\'exclamation ?', 'pour faire croire qu\'il admire le Corbeau', ['parce qu\'il pose une question', 'parce qu\'il est en colère'], 'Le <strong>point d\'exclamation</strong> montre un sentiment fort, ici l\'<strong>admiration</strong>. Mais c\'est une admiration fausse : le Renard flatte le Corbeau pour avoir le fromage.']],
  'La Cigale et la Fourmi': [['La Cigale et la Fourmi parlent comme des personnes. Comment appelle-t-on ce procédé ?', 'une personnification', ['une comparaison', 'une rime'], 'Donner à un animal ou à une chose des actions humaines (parler, prêter, danser), c\'est une <strong>personnification</strong>. Les fables l\'utilisent pour parler des défauts des hommes.']],
  'La Grenouille qui se veut faire aussi grosse que le Bœuf': [['« Elle, qui n\'était pas grosse en tout comme un œuf » : à quoi la Grenouille est-elle comparée ?', 'à un œuf', ['à un bœuf', 'à une pomme'], 'La Grenouille n\'est pas plus grosse qu\'<strong>un œuf</strong> : c\'est une <strong>comparaison</strong>, avec le mot « comme ». Elle montre combien la Grenouille est petite à côté du Bœuf.']],
  diner: [['Dans « KIKI-LA-DOUCETTE, hautain », à quoi sert le mot « hautain » ?', 'à dire comment le personnage parle', ['à dire le nom du personnage', 'à dire où se passe la scène'], '« Hautain », « gêné », « embarrassé » : ce sont des <strong>didascalies</strong>. Elles disent à l\'acteur <strong>comment</strong> jouer le personnage. On ne les lit pas à voix haute.']],
  malade: [['« Drelin, drelin, drelin » : que représentent ces mots ?', 'le bruit de la sonnette', ['le nom de la servante', 'une chanson'], 'Un mot qui imite un bruit s\'appelle une <strong>onomatopée</strong>. Argan la <strong>répète</strong> sans arrêt : cette répétition fait rire, et elle montre son impatience.']],
  sophie: [['« elle était colère, elle est devenue douce ; elle était gourmande, elle est devenue sobre » : qu\'est-ce qui se répète ?', 'la même construction : « elle était… elle est devenue… »', ['le même défaut', 'le même prénom'], 'La phrase reprend plusieurs fois la <strong>même construction</strong>. Cette <strong>répétition</strong> montre bien le changement : chaque défaut devient une qualité.']],
  'hugo-amiens': [['« bien sage, bien douce, bien tranquille, bien bonne » : quel mot Victor Hugo répète-t-il ?', 'bien', ['sage', 'douce'], 'Victor Hugo <strong>répète</strong> le mot « bien » devant chaque qualité. Cette <strong>répétition</strong> insiste : il veut que sa fille soit très gentille avec sa mère.']],
  'hugo-treport': [['« c\'est bien beau ; mais […] cela me paraîtrait bien laid » : quels mots Victor Hugo oppose-t-il ?', 'beau et laid', ['mer et papa', 'lettre et joues'], 'Victor Hugo <strong>oppose</strong> deux mots contraires, « beau » et « laid ». Il veut dire que la mer n\'est rien pour lui sans sa famille : <strong>l\'opposition</strong> rend son idée plus forte.']],
  herisson: [['« Le hérisson surpris se hâta de se rouler en boule » : à quoi ressemble alors le hérisson ?', 'à une boule couverte de piquants', ['à une larve blanche', 'à une laitue'], 'L\'auteur dit que le hérisson se roule « en boule » : c\'est une <strong>image</strong>. Elle aide le lecteur à voir l\'animal, roulé sur lui-même pour se protéger.']],
  taupe: [['La fourrure de la taupe est « plus douce que le plus fin velours ». À quoi est-elle comparée ?', 'au velours', ['à la terre', 'aux dents'], 'L\'oncle Paul <strong>compare</strong> la fourrure à du <strong>velours</strong>, un tissu très doux. Une <strong>comparaison</strong> aide à imaginer ce qu\'on ne peut pas toucher.']],
  chauves: [['« La tête d\'une chauve-souris n\'est guère plus grosse qu\'une forte noisette. » À quoi la tête est-elle comparée ?', 'à une noisette', ['à un ogre', 'à un chat'], 'La tête est <strong>comparée</strong> à une <strong>noisette</strong> : on voit tout de suite qu\'elle est toute petite. Les documentaires utilisent des <strong>comparaisons</strong> pour donner une idée de la taille.']],

  /* ---------- CM : deux procédés ---------- */
  'La Chèvre de monsieur Seguin (le début)': [
    ['« qu\'elle était jolie la petite chèvre de M. Seguin ! qu\'elle était jolie avec ses yeux doux » : pourquoi le narrateur répète-t-il « qu\'elle était jolie » ?', 'pour insister sur la beauté de la chèvre', ['parce qu\'il a oublié', 'pour se moquer de la chèvre'], 'La <strong>répétition</strong> et le <strong>point d\'exclamation</strong> montrent l\'admiration du narrateur : il insiste sur la beauté de la chèvre.'],
    ['« Ah ! Gringoire, qu\'elle était jolie » : à qui le narrateur parle-t-il ?', 'à Gringoire, un ami à qui il écrit', ['à la chèvre', 'à M. Seguin'], 'Le narrateur s\'adresse directement à <strong>Gringoire</strong>, son ami poète : c\'est une <strong>apostrophe</strong>. L\'histoire de la chèvre est une leçon qu\'il veut lui donner.'],
  ],
  ilemyst: [
    ['« des montagnes d\'eau » : que veut montrer cette image ?', 'que les vagues étaient immenses', ['qu\'il y avait des montagnes dans la mer', 'qu\'il faisait très froid'], 'Les vagues ne sont pas de vraies montagnes : c\'est une <strong>image</strong> (une métaphore) qui <strong>exagère</strong> pour montrer leur hauteur terrible.'],
    ['« Villes renversées, forêts déracinées, rivages dévastés… » : comment appelle-t-on cette liste ?', 'une énumération', ['une comparaison', 'un dialogue'], 'Une liste de mots ou de groupes de mots, c\'est une <strong>énumération</strong>. Ici, elle accumule les dégâts pour montrer la puissance de l\'ouragan.'],
  ],
  lupin: [
    ['« Arsène Lupin, c\'était peut-être ce monsieur… ou celui-là… mon voisin de table… » : que montrent les points de suspension ?', 'que le narrateur cherche et que tout le monde peut être Lupin', ['que le narrateur a fini de parler', 'que Lupin est arrêté'], 'Les <strong>points de suspension</strong> montrent une pensée qui hésite. Le narrateur regarde autour de lui : n\'importe qui pourrait être le voleur. Cela crée du <strong>suspense</strong>.'],
    ['« — Voyons, vous, monsieur d\'Andrézy… » : comment le narrateur fait-il parler miss Nelly ?', 'avec un tiret, au discours direct', ['sans rapporter ses paroles', 'dans une lettre'], 'Le <strong>tiret</strong> annonce que quelqu\'un parle : on entend ses paroles exactes, c\'est le <strong>discours direct</strong>. Il rend la scène vivante.'],
  ],
  "Le Loup et l'Agneau": [
    ['« Si ce n\'est toi, c\'est donc ton frère. » puis « C\'est donc quelqu\'un des tiens » : que montre la répétition de « c\'est donc » ?', 'que le Loup cherche n\'importe quel prétexte', ['que le Loup a raison', 'que l\'Agneau a un frère'], 'L\'Agneau répond juste à chaque accusation, alors le Loup en invente une autre : la <strong>répétition</strong> de « c\'est donc » montre sa <strong>mauvaise foi</strong>.'],
    ['« La raison du plus fort est toujours la meilleure » : comment appelle-t-on cette phrase ?', 'la morale', ['le titre', 'une didascalie'], 'La <strong>morale</strong> donne la leçon de la fable. Ici, elle est au début : La Fontaine annonce ce que l\'histoire va prouver.'],
  ],
  'Le ciel est, par-dessus le toit': [
    ['« par-dessus le toit », « qu\'on voit », « toi que voilà » reviennent deux fois. Quel effet ces répétitions produisent-elles ?', 'une musique douce, comme une chanson', ['un effet de colère', 'un effet comique'], 'Les mots qui reviennent font comme le <strong>refrain</strong> d\'une chanson : la <strong>répétition</strong> donne au poème une musique calme et triste.'],
    ['« ô toi que voilà / Pleurant sans cesse » : à qui le poète parle-t-il ?', 'à lui-même', ['à l\'oiseau', 'à la ville'], 'Le poète s\'adresse à <strong>lui-même</strong>, comme à un autre : c\'est une <strong>apostrophe</strong>. Il se reproche d\'avoir gâché sa jeunesse.'],
  ],
  'Le Renard et la Cigogne (le début)': [
    ['« Honteux comme un Renard qu\'une Poule aurait pris » : pourquoi cette comparaison est-elle drôle ?', 'd\'habitude, c\'est le renard qui prend la poule', ['parce que les poules sont honteuses', 'parce que le Renard aime les poules'], 'La <strong>comparaison</strong> renverse les rôles : le chasseur se fait prendre par sa proie. C\'est exactement ce qui arrive au Renard, trompé à son tour.'],
    ['« Trompeurs, c\'est pour vous que j\'écris » : à qui La Fontaine s\'adresse-t-il ?', 'aux trompeurs, à tous ceux qui jouent des tours', ['à la Cigogne', 'au Renard seulement'], 'La Fontaine parle directement à ses lecteurs, les « trompeurs » : c\'est une <strong>apostrophe</strong>, qui introduit la <strong>morale</strong>.'],
  ],
  medecin: [
    ['« Peste du fou fieffé ! — Peste de la carogne ! » Pourquoi est-ce drôle ?', 'Sganarelle répond avec les mêmes mots que sa femme', ['les deux personnages sont d\'accord', 'Sganarelle s\'excuse'], 'Sganarelle reprend la même <strong>construction</strong> que Martine pour lui renvoyer l\'insulte : les répliques se répondent comme une balle qu\'on se renvoie. C\'est le <strong>comique de mots</strong>.'],
    ['Martine dit : « un débauché, un traître, qui me mange tout ce que j\'ai ! » Sganarelle répond : « j\'en bois une partie. » Que fait-il ?', 'il joue sur les mots au lieu de s\'excuser', ['il avoue qu\'il a tort', 'il change de sujet'], '« Manger son bien », c\'est dépenser tout son argent. Sganarelle prend le mot au pied de la lettre : il ne mange pas tout, il en <strong>boit</strong> une partie. Ce <strong>jeu de mots</strong> fait rire.'],
  ],
  grammaire: [['« Il paraît qu\'elle avait avalé un petit morceau de carafe… mal enterré. » Qu\'est-ce qui fait rire ?', 'Jean avoue sans le vouloir qu\'il cache la vaisselle cassée', ['la vache est malade', 'Machut est triste'], 'Jean enterre la vaisselle qu\'il casse, et cela finit par tuer la vache ! Ce qui fait rire, c\'est la <strong>situation</strong> absurde : c\'est le <strong>comique de situation</strong>.']],
  perrichon: [['« du haut de la mère de Glace » : pourquoi le commandant se moque-t-il de Perrichon ?', 'il a écrit « mère » au lieu de « mer »', ['il a fait un dessin raté', 'il a oublié de signer'], '« Mer » et « mère » se prononcent pareil : ce sont des <strong>homonymes</strong>. La faute montre que Perrichon veut paraître savant, mais fait des fautes. C\'est le <strong>comique de mots</strong>.']],
  installation: [
    ['« une petite pièce blanchie à la chaux, basse et voûtée comme un réfectoire de couvent » : à quoi la pièce est-elle comparée ?', 'à la salle à manger d\'un couvent', ['à un moulin', 'à une forêt de pins'], 'Un réfectoire est la salle où les moines prennent leurs repas. La <strong>comparaison</strong> fait voir une pièce simple, blanche, calme.'],
    ['« un son de fifre, un courlis dans les lavandes, un grelot de mules sur la route » : que fait le narrateur dans cette énumération ?', 'il fait entendre les petits bruits de la campagne', ['il décrit son moulin', 'il se plaint du bruit'], 'L\'<strong>énumération</strong> fait entendre, un à un, les rares bruits : on sent le grand calme de la Provence.'],
  ],
  'hugo-etaples': [
    ['« La vague de la haute mer l\'effacera cette nuit, mais ce que rien n\'effacera, c\'est l\'amour » : quel mot Victor Hugo reprend-il ?', 'effacer', ['vague', 'nuit'], 'Le nom tracé sur le sable s\'efface ; l\'amour, lui, ne s\'efface pas. Victor Hugo <strong>reprend</strong> le verbe pour <strong>opposer</strong> les deux : son amour durera toujours.'],
    ['Victor Hugo appelle sa fille « mon pauvre petit ange ». Que veut dire cette image ?', 'qu\'elle est douce et précieuse pour lui', ['qu\'elle a des ailes', 'qu\'elle est très sage en classe'], 'Sa fille n\'est pas un vrai ange : c\'est une <strong>image</strong> (une métaphore) qui montre combien il la trouve douce et combien il l\'aime.'],
  ],
  'hugo-juin': [
    ['« nous te sentons heureuse, nous sommes heureux » : qu\'est-ce que Victor Hugo veut montrer ?', 'que le bonheur de sa fille fait le bonheur des parents', ['que les parents sont tristes', 'que sa fille doit rentrer'], 'Le même mot revient : « heureuse », « heureux ». Cette <strong>répétition</strong> relie le bonheur de la fille à celui des parents.'],
    ['« cette idée remplit la maison de joie » : que veut dire cette image ?', 'toute la famille est contente qu\'elle revienne', ['la maison est trop petite', 'on prépare une fête'], 'La joie ne peut pas vraiment « remplir » une maison : c\'est une <strong>image</strong>. Elle montre que la joie est partout, chez tout le monde.'],
  ],
  cigalefabre: [
    ['« Pour lui, la célèbre chanteuse est certainement une sauterelle. » Qui est « la célèbre chanteuse » ?', 'la Cigale', ['la Fourmi', 'une chanteuse d\'opéra'], 'Fabre remplace le mot « cigale » par une expression qui la décrit : « la célèbre chanteuse ». C\'est une <strong>périphrase</strong>. Elle évite une répétition et ajoute un peu d\'humour.'],
    ['« le Renard, le Loup, le Chat, le Bouc, le Corbeau, le Rat, la Belette » : pourquoi cette liste ?', 'pour montrer tous les animaux que La Fontaine connaît bien', ['pour montrer les animaux du jardin de Fabre', 'pour faire une rime'], 'L\'<strong>énumération</strong> montre que La Fontaine connaît très bien beaucoup d\'animaux… mais pas la cigale.'],
  ],
  hirondelles: [
    ['L\'hirondelle est la « chauve-souris du plein jour ». Pourquoi ?', 'les deux attrapent les insectes en volant, l\'une le jour, l\'autre le soir', ['elles se ressemblent beaucoup', 'elles dorment la tête en bas'], 'L\'auteur <strong>rapproche</strong> deux animaux qui font le même travail : chasser les insectes en vol. C\'est une <strong>image</strong> qui aide à comprendre.'],
    ['« Elle mange en volant, elle boit en volant, se baigne en volant » : quel est l\'effet de la répétition ?', 'elle montre que l\'hirondelle fait tout en volant', ['elle montre que l\'hirondelle est fatiguée', 'elle montre que l\'hirondelle vole mal'], 'La <strong>répétition</strong> de « en volant » insiste : le vol est toute la vie de l\'hirondelle.'],
  ],

  /* ---------- 6e – 5e : deux ou trois procédés ---------- */
  "L'Odyssée (le début)": [
    ['« Hermès, le guetteur rayonnant », « le Père des dieux et des hommes », « cet Ulysse divin » : comment appelle-t-on ces expressions qui accompagnent un nom ?', 'des épithètes', ['des onomatopées', 'des didascalies'], 'Homère accompagne souvent un nom d\'une expression qui le caractérise : ce sont des <strong>épithètes</strong> (on dit « épithètes homériques »). Elles reviennent comme des formules et aidaient les poètes à réciter.'],
    ['« Celui qui tant erra…, Celui qui visita les cités…, Celui qui, sur les mers… » : quel procédé reconnais-tu ?', 'une anaphore', ['une comparaison', 'une onomatopée'], 'La reprise de « Celui qui » au début de chaque groupe est une <strong>anaphore</strong>. Elle insiste sur le héros et ses épreuves avant même de dire son nom.'],
    ['« Ah ! misère ! Écoutez les mortels mettre en cause les dieux ! » : que montrent ces exclamations de Zeus ?', 'son agacement contre les hommes qui accusent les dieux', ['sa joie', 'sa peur des hommes'], 'Les <strong>exclamations</strong> donnent le ton : Zeus est agacé. Pour lui, les hommes sont responsables de leurs malheurs, « par leur propre sottise ».'],
  ],
  cyclope: [
    ['« Vous avez déjà vu percer à la tarière des poutres de navire… C\'est ainsi qu\'en son œil, nous tenions et tournions notre pointe de feu » : à quoi Ulysse compare-t-il son geste ?', 'au travail des charpentiers qui percent le bois d\'un navire', ['à un forgeron', 'à un berger'], 'C\'est une <strong>comparaison</strong> longue et précise, typique de l\'épopée. Elle fait voir le geste : le pieu tourne dans l\'œil comme un outil qui perce le bois.'],
    ['« le sommeil le prend, invincible dompteur » : que fait ici le sommeil ?', 'il agit comme une personne qui dompte le Cyclope', ['il fait peur à Ulysse', 'il ne fait rien'], 'Le sommeil « prend » le géant, comme un dompteur que personne ne peut vaincre : c\'est une <strong>personnification</strong>. Même le Cyclope est vaincu par plus fort que lui.'],
    ['« Trois fois, j\'apporte l\'outre, et trois fois, comme un fol, il avale d\'un trait ! » : que souligne cette répétition ?', 'la quantité de vin que boit le Cyclope, et le succès de la ruse', ['la fatigue d\'Ulysse', 'la générosité du Cyclope'], 'La <strong>répétition</strong> de « trois fois » insiste : le géant boit sans mesure, et la ruse d\'Ulysse fonctionne.'],
  ],
  renart: [
    ['« Que fait-il ? » : pourquoi le narrateur pose-t-il cette question ?', 'pour créer du suspense avant de raconter la ruse', ['parce qu\'il ne sait pas', 'pour parler aux marchands'], 'Le narrateur pose une question au lecteur et y répond aussitôt : cela crée un petit <strong>suspense</strong> et rend le récit vivant.'],
    ['« J\'ai fait avec vous un partage de frère : j\'ai mangé vos plus gros harengs et j\'emporte vos meilleures anguilles » : comment Renart parle-t-il ?', 'avec ironie : il dit « partage de frère » alors qu\'il a tout volé', ['avec tristesse', 'avec respect'], 'Renart dit le contraire de ce qu\'il pense : c\'est de l\'<strong>ironie</strong>. Il se moque des marchands qu\'il vient de voler.'],
  ],
  "Demain, dès l'aube": [
    ['« le jour pour moi sera comme la nuit » : que veut dire cette comparaison ?', 'le poète est si triste qu\'il ne voit plus la lumière', ['le poète marchera la nuit', 'il fera très sombre ce jour-là'], 'La <strong>comparaison</strong> rapproche deux <strong>contraires</strong>, le jour et la nuit : le chagrin éteint tout.'],
    ['« J\'irai par la forêt, j\'irai par la montagne. » Quel procédé reconnais-tu ?', 'une répétition en début de groupe (une anaphore)', ['une comparaison', 'une onomatopée'], 'Reprendre les mêmes mots au début de plusieurs groupes, c\'est une <strong>anaphore</strong>. Elle montre la détermination du poète : rien ne l\'arrêtera.'],
    ['« Je ne regarderai ni l\'or du soir qui tombe » : que désigne « l\'or du soir » ?', 'la lumière dorée du coucher du soleil', ['des pièces d\'or', 'des bijoux'], 'C\'est une <strong>métaphore</strong> : la lumière du soir est appelée « or » à cause de sa couleur. Le poète refuse cette beauté : il ne pense qu\'à sa fille.'],
  ],
  'Mignonne, allons voir si la rose': [
    ['La rose « avait déclose / Sa robe de pourpre au soleil » : quel procédé reconnais-tu ?', 'une personnification : la rose porte une robe', ['une comparaison avec le mot « comme »', 'une onomatopée'], 'La rose a une « robe », un « teint » : elle est décrite comme une jeune femme. C\'est une <strong>personnification</strong>.'],
    ['« Comme à cette fleur la vieillesse / Fera ternir votre beauté » : que compare le poète ?', 'la jeune fille et la rose', ['le matin et le soir', 'la nature et le soleil'], 'La <strong>comparaison</strong> annonce que la beauté de la jeune fille passera aussi vite que celle de la rose : il faut profiter de sa jeunesse.'],
  ],
  "Chanson d'automne": [
    ['« Les sanglots longs / Des violons / De l\'automne » : que désignent ces violons ?', 'le vent d\'automne qui gémit', ['un orchestre qui joue', 'des oiseaux'], 'Le vent qui siffle est appelé « violons » et ses plaintes « sanglots » : c\'est une <strong>métaphore</strong>. On entend aussi les sons « on » répétés (longs, violons, monotone) : c\'est une <strong>assonance</strong>, la musique de la tristesse.'],
  ],
  "L'Avare (acte IV, scène 7)": [
    ['« je me meurs ; je suis mort ; je suis enterré » : comment ces mots sont-ils rangés ?', 'du plus faible au plus fort (une gradation)', ['dans le désordre', 'du plus fort au plus faible'], 'Chaque mot va plus loin que le précédent : c\'est une <strong>gradation</strong>. Harpagon exagère, et cette exagération fait rire.'],
    ['« Rends-moi mon argent, coquin… Ah ! c\'est moi ! » Que se passe-t-il ?', 'Harpagon s\'attrape lui-même par le bras en croyant tenir le voleur', ['Harpagon attrape le voleur', 'Harpagon retrouve son argent'], 'Harpagon se prend par le bras : la didascalie le dit. Ce geste absurde montre sa folie. C\'est le <strong>comique de geste</strong>.'],
    ['« des commissaires, des archers, des prévôts, des juges, des gênes, des potences, et des bourreaux ! » Quel procédé reconnais-tu ?', 'une énumération', ['une comparaison', 'une question'], 'L\'<strong>énumération</strong>, de plus en plus violente, montre qu\'Harpagon perd toute mesure : il veut punir le monde entier.'],
  ],
  jourdain: [
    ['« Belle marquise, vos beaux yeux me font mourir d\'amour » revient dans tous les ordres. Pourquoi est-ce drôle ?', 'on répète la même phrase en mélangeant les mots, et elle devient absurde', ['parce que la marquise répond', 'parce que la phrase est triste'], 'Les mots sont <strong>répétés</strong> dans un ordre de plus en plus bizarre : c\'est le <strong>comique de répétition</strong> et le <strong>comique de mots</strong>.'],
    ['Monsieur Jourdain découvre qu\'il dit de la prose depuis quarante ans. Qu\'est-ce que cela montre de lui ?', 'il est naïf et veut paraître savant', ['il est très savant', 'il se moque du maître'], 'Monsieur Jourdain s\'émerveille d\'une chose banale : sa <strong>naïveté</strong> fait rire. C\'est le <strong>comique de caractère</strong>.'],
  ],
  scapin: [
    ['Géronte répète « Que diable allait-il faire dans cette galère ? ». Comment appelle-t-on ce procédé ?', 'le comique de répétition', ['le comique de geste', 'une comparaison'], 'La même réplique revient plusieurs fois : c\'est le <strong>comique de répétition</strong>. Il montre que Géronte n\'accepte pas de payer.'],
    ['« Croit-il, le traître, que mille cinq cents livres se trouvent dans le pas d\'un cheval ? » Que veut dire Géronte ?', 'que l\'argent ne se trouve pas par terre, au hasard', ['qu\'il a perdu son cheval', 'que le Turc est à cheval'], 'C\'est une <strong>expression imagée</strong> : on ne trouve pas de l\'argent par terre. Géronte, avare, trouve la somme énorme.'],
  ],
  sevigne: [
    ['La lettre commence par une longue suite d\'adjectifs : « la plus étonnante, la plus surprenante… ». Pourquoi ?', 'pour exciter la curiosité avant d\'annoncer la nouvelle', ['parce que la nouvelle est triste', 'pour faire une rime'], 'Cette <strong>accumulation</strong> de superlatifs fait attendre le lecteur : Mme de Sévigné crée du <strong>suspense</strong>.'],
    ['« Mademoiselle, ma foi ! par ma foi ! ma foi jurée ! » : que montre la répétition ?', 'que la nouvelle est si incroyable qu\'il faut jurer qu\'elle est vraie', ['que Mme de Sévigné est fâchée', 'que la lettre est finie'], 'La <strong>répétition</strong> de « ma foi » imite la voix de quelqu\'un qui jure : on entend l\'étonnement et la joie de raconter.'],
  ],
  'hugo-marseille': [
    ['« La nature, c\'est le visage du bon Dieu. » Quel procédé reconnais-tu ?', 'une métaphore', ['une énumération', 'une onomatopée'], 'Victor Hugo dit que la nature <strong>est</strong> le visage de Dieu, sans le mot « comme » : c\'est une <strong>métaphore</strong>. Regarder la nature, c\'est voir Dieu.'],
    ['« Je laisserai derrière moi le beau temps […] mais devant moi je t\'aurai » : quels mots s\'opposent ?', 'derrière et devant', ['beau temps et soleil', 'moi et toi'], 'L\'<strong>opposition</strong> derrière / devant montre ce qui compte : il quitte le soleil sans regret, puisqu\'il va retrouver sa fille.'],
  ],
  olympie: [
    ['« la théorie des « m\'as-tu vu ? » » : pourquoi l\'auteur emploie-t-il cette expression ?', 'pour se moquer de ceux qui viennent seulement pour se montrer', ['pour poser une vraie question', 'pour citer un athlète'], '« M\'as-tu vu ? » est une expression familière, entre guillemets : l\'auteur se moque gentiment des curieux. C\'est une touche d\'<strong>humour</strong> dans un documentaire.'],
    ['« Le stade d\'Olympie, long de 211 mètres, large de 32 et pouvant contenir 40 000 spectateurs » : à quoi servent ces nombres ?', 'à donner des informations précises', ['à raconter une histoire', 'à faire une comparaison'], 'Un documentaire donne des <strong>chiffres précis</strong> : ils prouvent que l\'information est vraie et aident à imaginer la taille du stade.'],
  ],
  notredame: [
    ['« cette marée montante du pavé de Paris » : que compare Victor Hugo ?', 'le sol de la ville qui monte peu à peu et la mer qui monte', ['les pavés et les bateaux', 'la cathédrale et un phare'], 'Le sol de Paris s\'élève lentement et recouvre les marches, comme la marée recouvre la plage : c\'est une <strong>métaphore</strong>.'],
    ['« Mesurer l\'orteil du pied, c\'est mesurer le géant. » Que veut dire cette phrase ?', 'une petite partie permet de comprendre tout l\'ensemble', ['les géants ont de grands pieds', 'il faut mesurer la cathédrale'], 'C\'est une <strong>image</strong> : comme un orteil donne la taille du géant, la façade fait comprendre toute la cathédrale, et tout l\'art du Moyen Âge.'],
  ],
  carcassonne: [
    ['À quoi servent « Les Romains. — » et « Les Visigoths. — » ?', 'à annoncer chaque partie, comme des titres', ['à faire parler des personnages', 'à donner des dates'], 'Ce sont des <strong>intertitres</strong> : ils découpent le documentaire en parties. Les parties suivent l\'ordre du temps : c\'est un plan <strong>chronologique</strong>.'],
    ['Pourquoi le texte donne-t-il des dates précises (436, 439, 508) ?', 'pour situer chaque événement dans le temps', ['pour faire un calcul', 'pour donner l\'âge de l\'auteur'], 'Un texte d\'histoire s\'appuie sur des <strong>dates</strong> : elles prouvent les faits et montrent l\'ordre des événements.'],
  ],

  /* ---------- 4e – 3e : trois procédés, plus systématiques ---------- */
  'Le Horla (le début)': [
    ['« 12 mai. — » : quelle forme le récit prend-il ?', 'celle d\'un journal intime', ['celle d\'une lettre', 'celle d\'une pièce de théâtre'], 'Les <strong>dates</strong> et le « je » montrent un <strong>journal intime</strong>. Le lecteur suit jour après jour ce que vit le narrateur, et il ne sait que ce que le narrateur sait.'],
    ['« tout ce que nous voyons sans le regarder, tout ce que nous frôlons sans le connaître… » : quel procédé reconnais-tu ?', 'une anaphore', ['une comparaison', 'une onomatopée'], 'La reprise de « tout ce que » au début de chaque groupe est une <strong>anaphore</strong>. Elle donne le sentiment d\'un monde invisible qui nous entoure de partout.'],
    ['« un remorqueur, gros comme une mouche » : que montre cette comparaison ?', 'que le bateau est très loin', ['que le bateau est minuscule', 'que le bateau est sale'], 'La <strong>comparaison</strong> traduit ce que voit le narrateur : de loin, le remorqueur paraît tout petit. Elle installe aussi l\'idée que nos sens nous trompent.'],
  ],
  'Germinal (le début)': [
    ['« la respiration grosse et longue d\'un échappement de vapeur » : comment la mine est-elle présentée ?', 'comme un monstre vivant qui respire', ['comme une maison accueillante', 'comme une ruine abandonnée'], 'La mine « respire » : c\'est une <strong>personnification</strong>. Zola fait de la mine un monstre, qui dévorera les hommes.'],
    ['« une bise glaciale, dont les grandes haleines régulières passaient comme des coups de faux » : qu\'évoque cette comparaison ?', 'la mort, car la faux est l\'outil de la Mort', ['la moisson joyeuse', 'un orage d\'été'], 'La faux coupe les blés, et c\'est l\'arme de la Mort. La <strong>comparaison</strong> rend le froid violent et menaçant.'],
    ['« le pavé se déroulait avec la rectitude d\'une jetée, au milieu de l\'embrun aveuglant des ténèbres » : quelle image Zola développe-t-il ?', 'la plaine comme une mer', ['la plaine comme une forêt', 'la plaine comme une ville'], 'Jetée, embrun, et plus haut « rafales larges comme sur une mer » : l\'image de la mer revient d\'un bout à l\'autre. C\'est une <strong>métaphore filée</strong>.'],
  ],
  parure: [
    ['« Elle songeait aux antichambres muettes… Elle songeait aux grands salons… » : quel procédé reconnais-tu ?', 'une anaphore', ['une comparaison', 'une question rhétorique'], 'La reprise de « Elle songeait » est une <strong>anaphore</strong>. Elle montre que Mathilde rêve sans fin d\'une vie de luxe.'],
    ['« Ah ! le bon pot-au-feu ! » face à « la chair rose d\'une truite ou des ailes de gélinotte » : quel est le procédé ?', 'une opposition entre la vie simple et le luxe rêvé', ['une comparaison avec « comme »', 'une répétition'], 'Maupassant <strong>oppose</strong> le plat simple qui ravit le mari et les mets fins dont rêve Mathilde. Cette <strong>antithèse</strong> montre qu\'ils ne vivent pas dans le même monde.'],
    ['« avec un sourire de sphinx » : qu\'évoque cette image ?', 'un sourire mystérieux', ['un sourire triste', 'un sourire méchant'], 'Le sphinx est une créature mystérieuse de l\'Antiquité : l\'<strong>image</strong> donne au sourire quelque chose d\'énigmatique, comme dans les rêves de Mathilde.'],
  ],
  'Le Dormeur du val': [
    ['« C\'est un trou de verdure où chante une rivière » : quel procédé reconnais-tu ?', 'une personnification', ['une comparaison', 'une gradation'], 'La rivière « chante » : c\'est une <strong>personnification</strong>. La nature est vivante, joyeuse, ce qui rend la fin plus cruelle.'],
    ['« Nature, berce-le chaudement : il a froid. » À qui le poète parle-t-il ?', 'à la Nature', ['au soldat', 'au lecteur'], 'Le poète s\'adresse à la Nature comme à une mère : c\'est une <strong>apostrophe</strong>. Le froid annonce déjà la mort.'],
    ['« Il a deux trous rouges au côté droit. » Pourquoi ce dernier vers est-il si fort ?', 'il révèle d\'un coup que le soldat est mort', ['il décrit les fleurs', 'il annonce que le soldat se réveille'], 'Tout le poème semble décrire un jeune homme endormi ; le dernier vers révèle la vérité. C\'est une <strong>chute</strong>, qui crée un choc.'],
  ],
  "L'Albatros": [
    ['Les ailes de l\'albatros traînent « comme des avirons » : que montre cette comparaison ?', 'que ses grandes ailes sont lourdes et inutiles sur le pont', ['qu\'il vole très vite', 'qu\'il aide les marins'], 'Les avirons sont les rames d\'un bateau : la <strong>comparaison</strong> montre l\'oiseau maladroit, ses ailes traînant par terre.'],
    ['« Le Poète est semblable au prince des nuées » : que fait Baudelaire dans cette strophe ?', 'il explique que l\'albatros représente le poète', ['il décrit un autre oiseau', 'il parle d\'un roi'], 'Toute l\'histoire de l\'albatros était une image du poète : c\'est une <strong>allégorie</strong>. La <strong>comparaison</strong> (« semblable à ») la révèle à la fin.'],
    ['« Ses ailes de géant l\'empêchent de marcher. » Qu\'y a-t-il de paradoxal ?', 'ce qui fait sa grandeur dans le ciel le rend ridicule sur terre', ['ses ailes sont trop petites', 'il ne sait pas voler'], 'Ce qui est une force devient une faiblesse : c\'est un <strong>paradoxe</strong>. Le poète, génial dans son art, est maladroit parmi les hommes.'],
  ],
  'Le Pont Mirabeau (le début)': [
    ['« Vienne la nuit sonne l\'heure / Les jours s\'en vont je demeure » revient plusieurs fois. Comment appelle-t-on ces vers ?', 'un refrain', ['une morale', 'une strophe de conclusion'], 'Les vers qui reviennent entre les strophes forment un <strong>refrain</strong>, comme dans une chanson. Ils marquent le temps qui passe, toujours pareil.'],
    ['« L\'amour s\'en va comme cette eau courante » : que compare le poète ?', 'l\'amour qui passe et la Seine qui coule', ['l\'amour et le pont', 'la nuit et le jour'], 'La <strong>comparaison</strong> relie l\'amour perdu au fleuve : l\'un et l\'autre passent sans revenir.'],
  ],
  cid: [
    ['« va, cours, vole, et nous venge » : comment les verbes sont-ils rangés ?', 'du plus lent au plus rapide (une gradation)', ['dans le désordre', 'du plus rapide au plus lent'], 'Aller, courir, voler : chaque verbe va plus vite que le précédent. Cette <strong>gradation</strong> montre l\'urgence de la vengeance.'],
    ['« Meurs ou tue. » : pourquoi cette phrase est-elle si courte ?', 'pour donner un ordre brutal, sans autre choix possible', ['parce que Don Diègue est fatigué', 'parce que la rime l\'oblige'], 'Deux verbes à l\'impératif, deux <strong>contraires</strong> (mourir / tuer) et rien d\'autre : cette phrase très brève est un ordre sans appel. Elle montre qu\'il n\'y a pas d\'autre issue que le combat.'],
    ['« Ce n\'est que dans le sang qu\'on lave un tel outrage » : quelle image reconnais-tu ?', 'une métaphore : l\'outrage est une tache que seul le sang peut laver', ['une comparaison avec « comme »', 'une onomatopée'], 'L\'offense est vue comme une <strong>tache</strong> qu\'il faut <strong>laver</strong>, et seul le sang le peut : c\'est une <strong>métaphore</strong>. Elle dit, en une image, que seul un duel peut réparer l\'honneur.'],
  ],
  ruyblas: [
    ['« Ô ministres intègres ! / Conseillers vertueux ! » Ruy Blas pense-t-il vraiment que les ministres sont honnêtes ?', 'non : il dit le contraire de ce qu\'il pense', ['oui, il les admire', 'il ne sait pas'], 'Ruy Blas dit « intègres » et « vertueux » pour des voleurs : c\'est une <strong>antiphrase</strong>, une forme d\'<strong>ironie</strong>. Elle rend sa colère plus cinglante.'],
    ['« Et vous osez !… » : que montrent l\'exclamation et les points de suspension ?', 'une indignation si forte que la phrase reste inachevée', ['une hésitation', 'une question'], 'L\'<strong>exclamation</strong> inachevée montre que Ruy Blas étouffe de colère : c\'est le ton de l\'<strong>indignation</strong>.'],
    ['« Morsures d\'affamés sur un vaisseau perdu ! » : qu\'évoque cette image ?', 'des gens qui se dévorent entre eux, comme des naufragés', ['un festin sur un bateau', 'une bataille navale'], 'C\'est une <strong>métaphore</strong> : l\'Espagne est un navire en perdition où chacun dévore son voisin.'],
  ],
  cyrano: [
    ['« C\'est un roc !… c\'est un pic !… c\'est un cap ! / Que dis-je, c\'est un cap ?… C\'est une péninsule ! » Comment ces mots sont-ils rangés ?', 'de plus en plus grand (une gradation)', ['de plus en plus petit', 'dans le désordre'], 'Le roc, le pic, le cap, la péninsule : chaque mot est plus grand que le précédent. Cette <strong>gradation</strong> et cette <strong>hyperbole</strong> font rire.'],
    ['« Curieux », « Gracieux », « Truculent », « Pédant »… : que fait Cyrano dans cette tirade ?', 'il dit la même chose sur son nez sur tous les tons possibles', ['il décrit des personnages', 'il insulte chacun des spectateurs'], 'Cyrano fait varier le <strong>ton</strong> (le registre) de chaque moquerie : c\'est une <strong>énumération</strong> virtuose, qui montre son esprit.'],
    ['« Vous n\'avez que les trois qui forment le mot : sot ! » Comment appelle-t-on ce mot final qui frappe ?', 'une chute (ou une pointe)', ['un refrain', 'une didascalie'], 'La tirade finit sur un mot bref et cinglant : c\'est une <strong>pointe</strong>, une <strong>chute</strong>. Cyrano retourne la moquerie contre le vicomte.'],
  ],
  persanes: [
    ['« je fus regardé comme si j\'avais été envoyé du ciel » : quel procédé reconnais-tu ?', 'une hyperbole (une exagération)', ['une litote', 'une onomatopée'], 'Rica exagère l\'effet qu\'il produit : c\'est une <strong>hyperbole</strong>. Elle montre la curiosité excessive des Parisiens.'],
    ['« j\'entrai tout à coup dans un néant affreux » : que veut dire Rica ?', 'que, sans son habit persan, plus personne ne fait attention à lui', ['qu\'il est tombé dans un trou', 'qu\'il est très malade'], 'Le « néant » est une <strong>image</strong> exagérée : Rica n\'existe plus aux yeux des autres. Les Parisiens ne s\'intéressent qu\'aux apparences.'],
    ['« Comment peut-on être Persan ? » Que critique Montesquieu avec cette question finale ?', 'les Parisiens qui jugent les étrangers sans les comprendre', ['les Persans', 'les tailleurs'], 'La question est drôle et absurde : c\'est une <strong>chute</strong> <strong>ironique</strong>. Montesquieu fait la <strong>satire</strong> des Parisiens, à travers le regard d\'un étranger.'],
  ],
  jaccuse: [
    ['« la vérité est en marche, et rien ne l\'arrêtera » : quel procédé reconnais-tu ?', 'une personnification', ['une antithèse', 'une onomatopée'], 'La vérité « marche » comme une personne : c\'est une <strong>personnification</strong>. Elle exprime la confiance de Zola.'],
    ['« Quand on enferme la vérité sous terre, elle s\'y amasse, elle y prend une force telle d\'explosion… » : quelle image Zola développe-t-il ?', 'la vérité comme une poudre qui finit par exploser', ['la vérité comme une plante', 'la vérité comme un trésor caché'], 'Enfermer, s\'amasser, explosion, éclater, tout sauter : l\'image se poursuit d\'un mot à l\'autre. C\'est une <strong>métaphore filée</strong>.'],
  ],
  misere: [
    ['« La misère est une maladie du corps social comme la lèpre était une maladie du corps humain » : que veut prouver Victor Hugo avec cette comparaison ?', 'que la misère peut disparaître, comme la lèpre a disparu', ['que la misère est contagieuse', 'que les pauvres sont malades'], 'La <strong>comparaison</strong> sert d\'<strong>argument</strong> : puisqu\'on a vaincu la lèpre, on peut vaincre la misère.'],
    ['« Voulez-vous savoir où elle en est, la misère ? […] Voulez-vous des faits ? » : à quoi servent ces questions ?', 'à capter l\'attention des députés avant de donner les faits', ['à demander l\'avis des députés', 'à montrer qu\'Hugo ne sait pas'], 'Hugo n\'attend pas de réponse : ce sont des <strong>questions rhétoriques</strong>. Elles préparent le choc des faits qui suivent.'],
    ['« un malheureux homme est mort de faim, mort de faim à la lettre » : pourquoi répéter « mort de faim » ?', 'pour insister : ce n\'est pas une façon de parler, c\'est vrai', ['parce qu\'il a oublié', 'pour faire une rime'], 'La <strong>répétition</strong>, renforcée par « à la lettre », insiste sur l\'horreur du fait : l\'homme est vraiment mort de faim.'],
  ],
  baudelaire: [
    ['« la société immonde se rua, comme un seul Narcisse, pour contempler sa triviale image » : que reproche Baudelaire ?', 'la société ne pense qu\'à admirer sa propre image', ['la société n\'aime pas les photographes', 'la société est trop pauvre'], 'Narcisse, dans la mythologie, tombe amoureux de son reflet. La <strong>comparaison</strong> dénonce la vanité du public, fasciné par sa propre image.'],
    ['Baudelaire dit que la photographie doit être « la servante des sciences et des arts ». Quel procédé reconnais-tu ?', 'une personnification (une métaphore)', ['une comparaison avec « comme »', 'une hyperbole'], 'La photographie devient une <strong>servante</strong> : c\'est une <strong>métaphore</strong> qui la personnifie. Elle doit aider l\'art, pas le remplacer.'],
    ['« alors malheur à nous ! » : quel est le ton de cette phrase ?', 'un ton polémique et inquiet', ['un ton joyeux', 'un ton neutre'], 'L\'<strong>exclamation</strong> traduit la colère et l\'inquiétude : le texte est <strong>polémique</strong>, il attaque une idée.'],
  ],
};
const PROCEDES_NB = { ce: 1, cm: 2, '65': 3, '43': 3 };

/* le questionnaire, dans l'ordre : forme, narrateur, sous-genre, sens, procédés */
function lxQuestionnaire(T, genre, niv) {
  const Q = lxAvecNarrateur(T, genre);
  if (!FORMES[genre]) return Q;   /* la BD, qui n'est plus proposée */
  const narr = Q.length && (Q.length > (T.q || []).length || LX_DEJA_NARRATEUR.test(Q[0][0])) ? [Q[0]] : [];
  const reste = Q.slice(narr.length);
  const doublon = (x) => /genre (des poèmes|du théâtre|des lettres|des documentaires|des récits)/.test(x[0])
    || /^(un |une |du |le )?(poème|récit|lettre|documentaire|théâtre|texte de théâtre)s?$/i.test(lxSansBalises(x[1]).trim());
  const sousGenre = reste.filter((x) => /genre/i.test(x[0]) && !doublon(x)).map((x) => (/^À quel genre/.test(x[0]) ? ['Plus précisément, quel genre de texte est-ce ?', ...x.slice(1)] : x));
  const FIG = /figure|procédé|comparai|personnifi|métaphore|onomatopée|anaphore|gradation|hyperbole|antithèse|répétition/i;
  const sens = reste.filter((x) => !/genre/i.test(x[0]) && !FIG.test(x[0]));
  const figDeja = reste.filter((x) => !/genre/i.test(x[0]) && FIG.test(x[0]));
  const cle = (s) => lxSansBalises(s).toLowerCase().replace(/[^a-zàâäéèêëîïôöùûüç]+/g, ' ').trim();
  const dejaVu = (x) => [...x[0].matchAll(/«\s?([^«»]+?)\s?»/g)].some((m) => {
    const mots = cle(m[1]).split(' ').filter((w) => w.length > 1);
    return reste.some((y) => { const c = ` ${cle(`${y[0]} ${y[1]}`)} `;
      return mots.some((w, i) => i + 2 < mots.length && c.includes(` ${mots.slice(i, i + 3).join(' ')} `)); });
  });
  const miens = (PROCEDES[T.id] || []).filter((x) => !dejaVu(x));
  if (!PROCEDES[T.id]) console.warn('MNEMOTEXTES : pas de question sur les procédés pour', T.id);
  const nb = Math.max(PROCEDES_NB[niv] || 1, figDeja.length);
  const P = [...figDeja, ...miens].slice(0, nb);
  const C = (niv === '65' || niv === '43') && typeof COMMENTAIRE !== 'undefined' ? (COMMENTAIRE[T.id] || []) : [];   /* v23 : vers le commentaire */
  return [lxQuestionForme(T, genre), ...narr, ...sousGenre, ...sens, ...P, ...C];
}
/* ============================================================
   MNEMOTEXTES v15 — LA MISE EN PAGE DE STÉPHANE (fiches Word, 12 déc. 2026)
   Le théâtre en vers se présente comme dans les éditions : le nom du personnage seul sur sa ligne, puis un vers par
   ligne, centré, avec son numéro. Le Cid vient tel quel de la fiche Word de Stéphane (scène 5) ; Ruy Blas et Cyrano
   sont mis dans la même présentation (le signe « / » de l'ancienne présentation devient un retour à la ligne).
   ============================================================ */
const MEP_TEXTES = {
  cid: "<em>Scène V</em>\n<em>Don Diègue, Don Rodrigue</em>\nDON DIÈGUE.\nRodrigue, as-tu du cœur ?\nDON RODRIGUE.\nTout autre que mon père\nL'éprouverait sur l'heure.\nDON DIÈGUE.\nAgréable colère !\nDigne ressentiment à ma douleur bien doux !\nJe reconnais mon sang à ce noble courroux ;\nMa jeunesse revit en cette ardeur si prompte.\nViens, mon fils, viens, mon sang, viens réparer ma honte ;\nViens me venger.\nDON RODRIGUE.\nDe quoi ?\nDON DIÈGUE.\nD'un affront si cruel,\nQu'à l'honneur de tous deux il porte un coup mortel :\nD'un soufflet. L'insolent en eût perdu la vie ;\nMais mon âge a trompé ma généreuse envie :\nEt ce fer que mon bras ne peut plus soutenir,\nJe le remets au tien pour venger et punir.\nVa contre un arrogant éprouver ton courage :\nCe n'est que dans le sang qu'on lave un tel outrage ;\nMeurs ou tue. Au surplus, pour ne te point flatter,\nJe te donne à combattre un homme à redouter :\nJe l'ai vu, tout couvert de sang et de poussière,\nPorter partout l'effroi dans une armée entière.\nJ'ai vu par sa valeur cent escadrons rompus ;\nEt pour t'en dire encor quelque chose de plus,\nPlus que brave soldat, plus que grand capitaine,\nC'est…\nDON RODRIGUE.\nDe grâce, achevez.\nDON DIÈGUE.\nLe père de Chimène.\nDON RODRIGUE.\nLe…\nDON DIÈGUE.\nNe réplique point, je connais ton amour ;\nMais qui peut vivre infâme est indigne du jour.\nPlus l'offenseur est cher, et plus grande est l'offense.\nEnfin tu sais l'affront, et tu tiens la vengeance :\nJe ne te dis plus rien. Venge-moi, venge-toi ;\nMontre-toi digne fils d'un père tel que moi.\nAccablé des malheurs où le destin me range,\nJe vais les déplorer : va, cours, vole, et nous venge.",
};
const MEP_VERS = ['ruyblas', 'cyrano'];
/* « NOM. — vers 1 / vers 2 » → « NOM. », puis un vers par ligne */
function lxEnVers(texte) {
  return texte.split('\n').flatMap((l) => {
    const m = l.match(/^([A-ZÀÂÉÈÊÎÔÛÇ' .-]+?)(,\s*<em>.*?<\/em>)?\.\s(—\s|(?=<em>))(.*)$/);   /* comme LX_REPLIQUE (t-lire6.js, chargé après) */
    if (!m) return [l];
    const out = [`${m[1].trim()}.`];
    if (m[2]) out.push(`<em>${m[2].replace(/^,\s*/, '').replace(/<\/?em>/g, '')}</em>`);
    return [...out, ...m[4].split(' / ').map((v) => v.trim())];
  }).join('\n');
}

/* v18 : L'Odyssée en 6e – 5e : la traduction de Leconte de Lisle (1867 : « Odysseus », « Kyklôps », « Herméias ») est
   remplacée par celle de Victor Bérard (1924), plus claire, libre de droits (Bérard est mort en 1931). Mêmes passages.
   [ … ] : une phrase coupée (le voyage de Posidon). */
const MEP_T = (x) => `<span class="terme">${x}</span>`;   /* comme T_ (t-corpus.js, chargé après) */
const MEP_HOMERE = {
  "L'Odyssée (le début)": {
    source: "Homère, <em>L'Odyssée</em>, traduction de Victor Bérard, 1924",
    texte: "C'est l'Homme aux mille tours, Muse, qu'il faut me dire, Celui qui tant erra quand, de Troade, il eut pillé la ville sainte, Celui qui visita les cités de tant d'hommes et connut leur esprit, Celui qui, sur les mers, passa par tant d'angoisses, en luttant pour survivre et ramener ses gens. Hélas : même à ce prix, tout son désir ne put sauver son équipage : ils ne durent la mort qu'à leur propre sottise, ces fous qui, du Soleil, avaient mangé les bœufs ; c'est lui, le Fils d'En Haut, qui raya de leur vie la journée du retour.\nViens, ô fille de Zeus, nous dire, à nous aussi, quelqu'un de ces exploits.\nIls étaient au logis, tous les autres héros, tous ceux qui, de la mort, avaient sauvé leurs têtes : ils avaient réchappé de la guerre et des flots. Il ne restait que lui à toujours désirer le retour et sa femme, car une nymphe auguste le retenait captif au creux de ses cavernes, Calypso, qui brûlait, cette toute divine, de l'avoir pour époux.\nMême quand vint l'année du cycle révolu, où les dieux lui filaient le retour au logis, même dans son Ithaque et dans les bras des siens, il n'allait pas trouver la fin de ses épreuves. Tous les dieux le plaignaient, sauf un seul, Posidon, dont la haine traquait cet Ulysse divin jusqu'à son arrivée à la terre natale.\n[…] Tous les autres dieux tenaient leur assemblée dans le manoir de Zeus, le seigneur de l'Olympe, qui, devant eux, venait de prendre la parole. Or le Père des dieux et des hommes pensait à l'éminent Égisthe, immolé par Oreste, ce fils d'Agamemnon dont tous chantaient la gloire.\nPlein de ce souvenir, Zeus dit aux Immortels :\n— Ah ! misère ! Écoutez les mortels mettre en cause les dieux ! C'est de nous, disent-ils, que leur viennent les maux, quand eux, en vérité, par leur propre sottise, aggravent les malheurs assignés par le sort. Tel encor cet Égisthe ! Pour aggraver le sort, il voulut épouser la femme de l'Atride et tuer le héros sitôt qu'il rentrerait. La mort était sur lui : il le savait ; nous-même, nous l'avions averti et, par l'envoi d'Hermès, le guetteur rayonnant, nous l'avions détourné de courtiser l'épouse et de tuer le roi, ou l'Atride en son fils trouverait un vengeur, quand Oreste grandi regretterait sa terre. Hermès, bon conseiller, parla suivant nos ordres. Mais rien ne put fléchir les sentiments d'Égisthe. Maintenant, d'un seul coup, il vient de tout payer !",
    q: [
      ['Qui raconte, dans ce début ?', 'le poète, qui demande l\'aide de la Muse', ['Ulysse lui-même', 'Zeus'], 'C\'est le poète, Homère, qui parle : « Muse, qu\'il faut me dire » ; il demande à la Muse de l\'aider à chanter Ulysse.'],
      ['Quels mots montrent que ce texte fait partie du genre des épopées ?', 'un long poème qui chante les exploits d\'un héros et l\'intervention des dieux', ['une date, un destinataire, une signature', 'un narrateur qui raconte des événements au passé'], 'Un long poème qui chante les exploits d\'un héros et l\'intervention des dieux : c\'est une <strong>épopée</strong>.'],
      ['Qui est « l\'Homme aux mille tours » ?', 'Ulysse', ['Achille', 'Hercule'], 'C\'est Ulysse, le héros de l\'Odyssée : son nom n\'apparaît qu\'un peu plus loin, « cet Ulysse divin ».'],
      ['Que veut dire « aux mille tours » ?', 'plein de ruses', ['qui a fait mille voyages', 'très fort'], 'Un « tour », c\'est une ruse (« jouer un tour ») : Ulysse est célèbre pour son intelligence, comme la ruse du cheval de Troie.'],
      ['À qui le poète demande-t-il de raconter l\'histoire ?', 'à la Muse, la « fille de Zeus »', ['à Ulysse', 'aux dieux de l\'Olympe'], '« Viens, ô fille de Zeus, nous dire… » : la Muse est la déesse qui inspire les poètes.'],
      ['Quelle ville Ulysse a-t-il pillée ?', 'Troie', ['Athènes', 'Ithaque'], '« De Troade, il eut pillé la ville sainte » : la Troade est la région de Troie.'],
      ['Pourquoi les compagnons d\'Ulysse sont-ils morts ?', 'ils ont mangé les bœufs du Soleil', ['une tempête les a noyés', 'le Cyclope les a tous mangés'], '« Ces fous qui, du Soleil, avaient mangé les bœufs » : ils sont punis par leur « propre sottise ».'],
      ['Qui retient Ulysse captif ?', 'la nymphe Calypso', ['la magicienne Circé', 'sa femme Pénélope'], '« Une nymphe auguste le retenait captif au creux de ses cavernes, Calypso ».'],
      ['Quel dieu poursuit Ulysse de sa haine ?', 'Posidon, le dieu de la mer', ['Zeus', 'Hermès'], '« Tous les dieux le plaignaient, sauf un seul, Posidon » (on écrit aussi Poséidon).'],
      ['Quel est le registre de ce début ?', 'épique', ['comique', 'lyrique'], 'Le texte grandit les exploits et les souffrances d\'un héros : c\'est le <strong>registre épique</strong>.'],
    ],
    bilan: `Ce texte est le début de l'${MEP_T('Odyssée')}, une ${MEP_T('épopée')} d'${MEP_T('Homère')}, traduite par Victor Bérard. Le poète ${MEP_T('invoque')} la Muse, déesse de l'inspiration, pour chanter Ulysse, « l'Homme aux mille tours », c'est-à-dire plein de ruses, qui a pillé Troie et erré longtemps sur la mer. Retenu par la nymphe Calypso et poursuivi par la haine de Posidon, il ne peut pas rentrer chez lui ; les dieux s'assemblent autour de Zeus. Le ${MEP_T('registre')} est ${MEP_T('épique')}.`,
  },
  cyclope: {
    source: "Homère, <em>L'Odyssée</em>, chant IX, traduction de Victor Bérard, 1924 (extrait)",
    texte: "Il rentre vers le soir, ramenant son troupeau à la fine toison. Mais, sous la grande voûte, il pousse ce jour-là toutes ses bêtes grasses ; dans le creux de la cour, il n'en laisse pas une : avait-il son idée ? Fut-ce l'ordre d'un dieu ?\nAvec son gros rocher, qu'il lève et met debout, il a bouché l'entrée. Il s'assied et se met à traire d'affilée tout son troupeau bêlant de brebis et de chèvres, puis lâche le petit sous le pis de chacune. Ce travail achevé, — et ce ne fut pas long, — il prend encor pour son souper deux de mes gens. Alors je viens à lui, tout près, et je lui parle ; je tenais à deux mains une auge de vin noir :\n— Cyclope, un coup de vin sur les viandes humaines que tu viens de manger : tu verras la boisson que nous avions à bord ! C'est la libation que je voulais t'offrir, pensant que ta pitié nous remettrait chez nous. Mais ta fureur n'a plus de bornes, malheureux ! Penses-tu que, chez toi, jamais homme revienne, lorsque l'on connaîtra cette étrange conduite ?\nJe disais ; mais, prenant mon auge, il la vida : quelle joie formidable à boire ce doux vin ! Il en voulut avoir une seconde fois :\n— Donne encor, sois gentil ! Et dis-moi maintenant, tout de suite ton nom ! Car je voudrais t'offrir, ô mon hôte, un présent qui va te réjouir. Sur cette terre aux blés, les Cyclopes ont bien le vin des grosses grappes, que les ondées de Zeus viennent gonfler pour eux. Mais ça, c'est un extrait de nectar, d'ambroisie !\nIl dit et, de nouveau, je lui remplis son auge de vin aux sombres feux. Trois fois, j'apporte l'outre, et trois fois, comme un fol, il avale d'un trait ! Je vois bientôt le vin l'envahir jusqu'au cœur. Alors, pour l'aborder, j'essaie des plus doux mots :\n— Tu veux savoir, Cyclope, mon nom le plus connu : je m'en vais te le dire ; mais tu me donneras le présent annoncé. C'est Personne, mon nom : oui ! Mon père et ma mère et tous mes compagnons m'ont surnommé Personne.\nJe disais ; mais ce cœur sans pitié me répond :\n— Eh bien je mangerai Personne le dernier, après tous ses amis. Le reste ira devant, et voilà le présent que je te fais, mon hôte !\nIl se renverse alors et tombe sur le dos… Bientôt nous le voyons ployer son col énorme, et le sommeil le prend, invincible dompteur. Mais sa gorge rendait du vin, des chairs humaines, et il rotait, l'ivrogne !\nJ'avais saisi le pieu : je l'avais mis chauffer sous le monceau des cendres ; je parlais à mes gens pour les encourager : si l'un d'eux, pris de peur, m'avait abandonné !…\nQuand le pieu d'olivier est au point de flamber, — tout vert qu'il fût encore, on en voyait déjà la terrible lueur, — je le tire du feu ; je l'apporte en courant. Mes gens, debout, m'entourent : un dieu les animait d'une nouvelle audace. Ils soulèvent le pieu dans le coin de son œil, ils en fichent la pointe. Moi, je pèse d'en haut et je le fais tourner… Vous avez déjà vu percer à la tarière des poutres de navire, et les hommes tirer et rendre la courroie, et l'un peser d'en haut, et la mèche virer, toujours en même place ! C'est ainsi qu'en son œil, nous tenions et tournions notre pointe de feu, et le sang bouillonnait autour du pieu brûlant. Il eut un cri de fauve. La roche retentit. Mais nous, épouvantés, nous étions déjà loin.",
    cite: ['une auge de vin noir', 'Ulysse a une ruse : il fait boire le Cyclope.'],
    q: [
      ['Qui raconte cet épisode ?', 'Ulysse lui-même, qui dit « je »', ['le Cyclope', 'un compagnon d\'Ulysse'], '« Alors je viens à lui, tout près, et je lui parle » : Ulysse raconte ses aventures à la <strong>première personne</strong>.'],
      ['Quels mots montrent que ce texte fait partie du genre des épopées ?', 'un héros, un monstre, des exploits racontés en grand', ['une date, un destinataire, une signature', 'des informations vraies, des chiffres, des explications'], 'Un héros, un monstre, des exploits racontés en grand : c\'est une <strong>épopée</strong>.'],
      ['Qu\'est-ce qu\'un Cyclope ?', 'un géant qui n\'a qu\'un œil', ['un dieu de la mer', 'un navire'], 'Les Cyclopes sont des géants avec un seul œil au milieu du front ; celui-ci s\'appelle Polyphème.'],
      ['Pourquoi Ulysse et ses compagnons ne peuvent-ils pas sortir ?', 'un gros rocher bouche l\'entrée de la caverne', ['ils sont attachés', 'la mer monte'], '« Avec son gros rocher, qu\'il lève et met debout, il a bouché l\'entrée. »'],
      ['Pourquoi Ulysse fait-il boire du vin au Cyclope ?', 'pour l\'enivrer et le rendre moins méfiant', ['pour lui faire plaisir', 'pour le soigner'], '« Je vois bientôt le vin l\'envahir jusqu\'au cœur » : Ulysse prépare sa <strong>ruse</strong>.'],
      ['Quel nom Ulysse donne-t-il au Cyclope ?', '« Personne »', ['« Ulysse »', '« Zeus »'], 'Plus tard, le Cyclope criera « Qui me tue ? Personne ! », et ses voisins ne viendront pas l\'aider.'],
      ['Quel est le « présent » promis par le Cyclope ?', 'manger Ulysse en dernier', ['un trésor', 'un bateau'], 'C\'est un cadeau terrible et ironique : « je mangerai Personne le dernier, après tous ses amis ».'],
      ['Avec quoi Ulysse crève-t-il l\'œil du Cyclope ?', 'un pieu d\'olivier durci dans le feu', ['une épée', 'une lance de bronze'], '« Quand le pieu d\'olivier est au point de flamber… je le tire du feu ».'],
      ['Quelle qualité d\'Ulysse ce passage met-il en valeur ?', 'la ruse', ['la force', 'la beauté'], 'Ulysse ne peut pas vaincre le géant par la force : il le vainc par la <strong>ruse</strong>.'],
    ],
    bilan: `Ce texte est un extrait de l'${MEP_T('Odyssée')}, l'${MEP_T('épopée')} d'${MEP_T('Homère')}, traduite par Victor Bérard. ${MEP_T('Ulysse')} raconte lui-même, à la ${MEP_T('première personne')}, comment il est enfermé avec ses compagnons dans la caverne du Cyclope, qui les dévore. Il l'enivre avec du vin et lui dit s'appeler « Personne » : c'est une ${MEP_T('ruse')}. Quand le géant s'endort, Ulysse et ses compagnons lui crèvent son œil unique avec un pieu d'olivier brûlant.`,
    suite: { resume: 'Polyphème hurle, et les autres Cyclopes accourent ; mais quand il crie que « Personne » le tue, ils repartent en croyant qu\'il délire. Le lendemain, Ulysse et ses compagnons s\'échappent, cachés sous le ventre des béliers.' },
    imiter: [
      ['Quelle phrase garde le style de la traduction de Victor Bérard ?', 'Il dit et, de nouveau, je lui remplis son auge de vin aux sombres feux.', ['Il dit ça et je lui redonne du vin.', 'Le Cyclope boit.'], 'Les formules qui reviennent (« Je disais », « Il dit ») et les épithètes (« le vin aux sombres feux ») sont typiques de l\'<strong>épopée</strong>.'],
      ['Tu inventes une autre ruse de héros, avec un jeu de mots sur un nom. Laquelle ?', 'Je dis à la sorcière : « Mon nom est Rien. » Et quand elle cria « Rien m\'a trompée ! », on rit d\'elle.', ['Je frappai la sorcière avec mon épée.', 'Je m\'enfuis en courant.'], 'Même <strong>jeu de mots</strong> sur le nom, comme « Personne ».'],
    ],
  },
};
/* v17 : Le Pont Mirabeau est donné en entier : « (le début) » ne convient plus */
const MEP_TITRES = { "Le Loup et l'Agneau (le début)": "Le Loup et l'Agneau", 'Le Renard et la Cigogne (le début)': 'Le Renard et la Cigogne', 'Le Pont Mirabeau (le début)': 'Le Pont Mirabeau' };
function lxMiseEnPage(T) {
  if (MEP_TITRES[T.id]) T = { ...T, titre: MEP_TITRES[T.id] };
  if (MEP_HOMERE[T.id]) return { ...T, ...MEP_HOMERE[T.id] };   /* v18 */
  if (MEP_TEXTES[T.id]) return { ...T, texte: MEP_TEXTES[T.id] };
  if (MEP_VERS.includes(T.id)) return { ...T, texte: lxEnVers(T.texte) };
  return T;
}
/* ------------------------------------------------------------
   MNEMOTEXTES v23 — LES BILANS PROGRESSIFS (demande de Stéphane, 13 déc. 2026)
   Le bilan qui suit chaque texte grandit avec l'élève, pour le mener peu à peu vers le commentaire composé du lycée :
   - CE1 – CE2 : 5 ou 6 lignes : le genre, les personnages, l'événement (les bilans d'avant, déjà à cette mesure) ;
   - CM1 – CM2 : 8 à 10 lignes : la même chose, avec quelques détails (narrateur, procédé, construction, registre) ;
   - 6e – 5e : deux thèmes du texte (un personnage, un lieu, un sentiment…) et la façon dont chacun est traité,
     avec des notions de style : champs lexicaux, mots mélioratifs et péjoratifs, figures ;
   - 4e – 3e : un petit commentaire composé d'une vingtaine de lignes : une question (la problématique),
     trois paragraphes (trois parties, sans sous-parties), une conclusion avec une ouverture.
   Les mots en jaune (BL) sont les mots-clés que l'élève doit réutiliser ; BP sépare les paragraphes.
   Règles de la voix : pas de « sans doute » ni de « peut-être », pas d'années reliées par un tiret, pas d'année en « cent » en fin de phrase.
   ------------------------------------------------------------ */
const BL = (x) => `<span class="terme">${x}</span>`;
const BP = '<br><br>';
const BILANS = {
  /* ================= CE1 – CE2 (un seul bilan complété : il était plus court que les autres) ================= */
  'La Grenouille qui se veut faire aussi grosse que le Bœuf': `Ce texte est une ${BL('fable')} en ${BL('vers')} de ${BL('Jean de La Fontaine')}. Il y a deux ${BL('personnages')} : une Grenouille, toute petite, et un Bœuf. La Grenouille est ${BL('envieuse')} : elle veut devenir aussi grosse que le Bœuf. Elle se gonfle, encore et encore, en demandant à sa sœur si elle y est arrivée ; elle se gonfle tant qu'elle éclate. La ${BL('morale')} : beaucoup de gens veulent imiter les plus grands qu'eux, et cela finit mal.`,

  /* ================= CM1 – CM2 : 8 à 10 lignes ================= */
  'La Chèvre de monsieur Seguin (le début)': `Ce texte est le début d'un ${BL('conte')} d'${BL('Alphonse Daudet')}, tiré des <em>Lettres de mon moulin</em>. Le ${BL('narrateur')} raconte l'histoire à un ami poète, Gringoire, à qui il s'adresse directement. Les ${BL('personnages')} sont monsieur Seguin et ses chèvres. Monsieur Seguin a perdu six chèvres de la même façon : elles cassaient leur corde, partaient dans la montagne, et le loup les mangeait. Il en achète une septième, toute jeune, et l'attache dans un pré, avec beaucoup de corde. Le portrait de la petite chèvre est plein de tendresse : « qu'elle était jolie », avec « sa barbiche de sous-officier », une ${BL('comparaison')} amusante. Mais la dernière phrase, très courte, annonce la suite : « sa chèvre s'ennuya ». On peut déjà faire une ${BL('hypothèse')} : elle va vouloir la liberté, comme les autres.`,
  ilemyst: `Ce texte est le début d'un ${BL('roman d\'aventure')} de ${BL('Jules Verne')}, <em>L'Île mystérieuse</em>. Il commence au milieu de l'action, par des ${BL('répliques')} sans noms : les passagers d'un ballon s'aperçoivent qu'ils tombent vers la mer, et jettent tout ce qui pèse. On reconnaît seulement « monsieur Cyrus ». Ensuite, le ${BL('narrateur')} prend du recul et explique la cause : un ouragan terrible, au mois de mars de l'année 1865, avec des chiffres et des lieux précis, comme dans un article de journal. Une longue ${BL('énumération')} décrit les ravages : villes renversées, forêts déracinées, navires jetés à la côte. Le ${BL('registre')} est ${BL('dramatique')} : on a peur pour les voyageurs, et le ${BL('suspense')} donne envie de lire la suite.`,
  lupin: `Ce texte est le début d'un ${BL('récit policier')} de ${BL('Maurice Leblanc')}. Le ${BL('narrateur')}, qui dit « je », est un passager d'un grand paquebot qui traverse l'océan. Une dépêche annonce qu'Arsène Lupin, le célèbre gentleman-cambrioleur, est à bord : elle donne des ${BL('indices')} (première classe, cheveux blonds, une blessure au bras droit), mais un coup de tonnerre coupe le message, et l'on ne connaît que l'initiale de son nom, R. Le narrateur fait le portrait de Lupin, « l'homme aux mille déguisements », par une longue ${BL('énumération')}. Désormais, chacun soupçonne son voisin. Une jeune passagère, miss Nelly, demande au narrateur s'il sait quelque chose. Le ${BL('suspense')} commence : qui est Lupin ? Un lecteur attentif devrait se méfier de tout le monde…`,
  "Le Loup et l'Agneau": `Ce texte est une ${BL('fable')} en ${BL('vers')} de ${BL('Jean de La Fontaine')}. Elle commence par sa ${BL('morale')} : « La raison du plus fort est toujours la meilleure ». Les deux ${BL('personnages')} sont un Loup affamé et un Agneau qui boit dans un ruisseau. Le Loup cherche une raison de le manger : il l'accuse trois fois, de salir son eau, d'avoir dit du mal de lui l'année passée, puis d'être de la famille de ceux qui le chassent. L'Agneau répond poliment, « Sire », « Votre Majesté », et chacune de ses réponses est juste et logique. Mais cela ne sert à rien : le Loup l'emporte et le mange, « sans autre forme de procès ». La fable montre une injustice : le plus fort impose sa loi. Le ${BL('registre')} est ${BL('pathétique')}.`,
  'Le ciel est, par-dessus le toit': `Ce texte est un ${BL('poème')} de ${BL('Paul Verlaine')}, écrit en prison, et construit en quatre ${BL('strophes')}. Dans les deux premières, le poète dit ce qu'il voit et entend par sa fenêtre, par-dessus le toit : le ciel bleu et calme, un arbre, une cloche qui tinte, un oiseau qui chante. Les ${BL('répétitions')} (« par-dessus le toit », « qu'on voit ») donnent une musique douce. Dans la troisième strophe, il comprend que la vie, dehors, est « simple et tranquille ». Dans la dernière, il se parle à lui-même et se reproche d'avoir gâché sa jeunesse. Le calme de la nature s'oppose à sa tristesse. Le poème exprime les sentiments du poète : le ${BL('registre')} est ${BL('lyrique')}.`,
  'Le Renard et la Cigogne (le début)': `Ce texte est une ${BL('fable')} en ${BL('vers')} de ${BL('Jean de La Fontaine')}. Les deux ${BL('personnages')} sont le Renard et la Cigogne. Le Renard, avare, invite la Cigogne à dîner et lui sert une soupe claire dans une assiette plate : avec son long bec, elle ne peut rien manger, et lui lape tout. Pour se venger, la Cigogne l'invite à son tour et sert la viande dans un vase au long col étroit : cette fois, c'est le Renard qui ne peut rien manger. Il rentre chez lui « honteux », la queue serrée, l'oreille basse. La fable est construite en deux repas qui se répondent : le trompeur est trompé à son tour. La ${BL('morale')} est à la fin : « Trompeurs, c'est pour vous que j'écris : attendez-vous à la pareille. » Le ${BL('registre')} est ${BL('comique')}.`,
  medecin: `Ce texte est le début d'une ${BL('comédie')} de ${BL('Molière')}, <em>Le Médecin malgré lui</em>. Les deux ${BL('personnages')}, Sganarelle et sa femme Martine, se disputent : chacun veut être le maître. Les ${BL('répliques')} sont courtes et se répondent, avec des insultes (« Peste du fou fieffé ! », « Peste de la carogne ! ») et des phrases construites de la même façon. Martine reproche à Sganarelle de boire et de vendre leurs meubles ; lui répond par des plaisanteries : « Tu t'en lèveras plus matin ». C'est un ${BL('comique de mots')}. Sganarelle, simple faiseur de fagots, se vante d'avoir servi un médecin : ce détail prépare la suite de la pièce, où il devra jouer le médecin.`,
  grammaire: `Ce texte est le début d'une ${BL('comédie')} d'${BL('Eugène Labiche')}, <em>La Grammaire</em>. Jean, le domestique, casse le saladier doré : « Paf ! », dit Machut, le vétérinaire, une ${BL('onomatopée')}. Jean enterre les morceaux au fond du jardin, puis ment à Blanche, qui cherche le saladier : « On ne casse pourtant rien… ». Le public connaît la vérité, pas Blanche : c'est un ${BL('comique de situation')}. Puis on apprend, très calmement, que la vache est morte d'avoir avalé un morceau de carafe « mal enterré » : la situation devient absurde. Les ${BL('didascalies')}, en italique, montrent les gestes de Jean qui cache les morceaux. La scène annonce aussi l'intrigue : le maître de Jean veut être élu président du comice agricole.`,
  perrichon: `Ce texte est un extrait d'une ${BL('comédie')} d'${BL('Eugène Labiche')}. Monsieur Perrichon, un riche carrossier en voyage dans les Alpes, veut laisser une belle pensée sur le livre de l'auberge. Il écrit, très fier : « Que l'homme est petit quand on le contemple du haut de la mère de Glace ! »… avec une faute : « mer » et « mère » sont des ${BL('homophones')}. Daniel le flatte à voix haute, mais se moque de lui en ${BL('aparté')}, une réplique que seul le public entend. Puis un commandant lit la phrase et se moque à son tour : Perrichon « mérite une leçon d'orthographe ». Perrichon est un ${BL('personnage')} vaniteux et ridicule. Le comique vient des mots et de la situation : le public rit avec ceux qui se moquent de lui.`,
  installation: `Ce texte est la première lettre des <em>Lettres de mon moulin</em>, d'${BL('Alphonse Daudet')}. Le ${BL('narrateur')}, qui dit « je », vient de s'installer dans un vieux moulin abandonné de Provence. D'abord, il raconte avec humour l'étonnement des anciens habitants : les lapins, qui avaient fait du moulin leur « quartier général » et s'enfuient, « frrt ! » (une ${BL('onomatopée')}), et un vieux hibou, « le locataire du premier », à qui il « renouvelle son bail ». Il parle des animaux comme de personnes : c'est une ${BL('personnification')}. Ensuite, il décrit le paysage qu'il voit de sa porte : un bois de pins, les Alpilles à l'horizon, quelques bruits légers, et surtout la lumière. Le ton passe de l'humour à l'émerveillement.`,
  'hugo-etaples': `Ce texte est une ${BL('lettre')} de ${BL('Victor Hugo')} à sa fille Léopoldine. Elle commence par un lieu, une date et une heure : Hugo voyage au bord de la mer, à Étaples. Il énumère les villes qu'il a traversées, puis dit qu'il pense à sa fille en se promenant. Il lui envoie une fleur cueillie dans la dune, une « pensée » : le mot a deux sens, la fleur et l'idée qu'on a de quelqu'un. Il a aussi écrit son nom sur le sable : la vague l'effacera, mais rien n'effacera son amour. C'est une ${BL('opposition')}. Les mots affectueux, « ma Didine bien-aimée », « mon pauvre petit ange », montrent sa tendresse. La lettre finit par une ${BL('signature')} : « Ton petit père ».`,
  'hugo-juin': `Ce texte est une ${BL('lettre')} de ${BL('Victor Hugo')} à sa fille Léopoldine. Elle commence par une date et une heure. Hugo répond « tout de suite » au petit billet de sa fille, pour que sa lettre arrive avant son départ. Il dit son bonheur de la savoir heureuse, dans une phrase qui se répond : « nous te sentons heureuse, nous sommes heureux ». Il explique pourquoi sa mère n'a pas écrit : elle tient la maison et fait travailler le petit frère. Il la remercie d'avoir recopié ses vers. La fin répète « À jeudi » : toute la famille attend son retour avec joie. Le ${BL('destinataire')} est sa fille, et les mots tendres, comme « mon ange », montrent l'amour d'un père.`,
  cigalefabre: `Ce texte est un ${BL('documentaire')} du savant ${BL('Jean-Henri Fabre')}, spécialiste des insectes. Il parle de la ${BL('fable')} de La Fontaine, <em>La Cigale et la Fourmi</em>, que tous les enfants apprennent par cœur. Puis il en corrige les erreurs : il n'y a plus de cigales en hiver ; la cigale a un suçoir, elle ne mange ni grain, ni mouche, ni vermisseau. Il pose une question : à qui la faute ? Il répond que La Fontaine, qui observait si bien le renard ou le loup, n'avait jamais vu de cigale, car elle vit dans le Midi : pour lui, c'était une sauterelle. Fabre admire le poète, mais il distingue la ${BL('fiction')} de la ${BL('réalité')}, que la science observe.`,
  hirondelles: `Ce texte est un ${BL('documentaire')} de ${BL('Jean-Henri Fabre')}. Il explique d'abord ce qu'il faut à un oiseau pour chasser les insectes en plein vol : un bec court mais très largement ouvert, et des ailes infatigables. « Les plaines de l'air » est une ${BL('métaphore')}. L'hirondelle en est le meilleur exemple : elle est « la chauve-souris du plein jour », comme la chauve-souris est l'hirondelle de la nuit. C'est une ${BL('comparaison')} : les deux rendent le même service, mais l'hirondelle est bien plus gracieuse. La fin cite un autre savant : l'hirondelle mange, boit et se baigne en volant. Ces ${BL('répétitions')} montrent que le vol est sa vie même. Le texte informe, et fait aussi admirer l'oiseau.`,

  /* ================= 6e – 5e : deux thèmes, et comment ils sont traités ================= */
  "L'Odyssée (le début)": `Ce texte est le début de l'<em>Odyssée</em>, l'${BL('épopée')} d'${BL('Homère')}, traduite par Victor Bérard. On peut y étudier deux ${BL('thèmes')}.${BP}Le premier thème est le ${BL('héros')}, Ulysse. Le poète ne dit pas tout de suite son nom : il le désigne par des ${BL('périphrases')} ${BL('mélioratives')}, « l'Homme aux mille tours », c'est-à-dire plein de ruses. L'${BL('anaphore')} « Celui qui… » accumule ses aventures, et le ${BL('champ lexical')} de l'épreuve (« erra », « angoisses », « épreuves ») montre tout ce qu'il a souffert pour rentrer chez lui.${BP}Le second thème est celui des ${BL('dieux')}, qui décident du sort des hommes. Le poète commence par invoquer la Muse, « fille de Zeus ». Puis on voit la nymphe Calypso, qui retient Ulysse, et Posidon, qui le poursuit de sa haine. Enfin, Zeus prend la parole : selon lui, les hommes aggravent leurs malheurs « par leur propre sottise ». L'épopée mêle donc le monde des hommes et celui des dieux. Le ${BL('registre')} est ${BL('épique')} : il grandit le héros et ses exploits.`,
  cyclope: `Ce texte est un extrait de l'<em>Odyssée</em>, l'${BL('épopée')} d'${BL('Homère')}. Ulysse y raconte lui-même, à la ${BL('première personne')}, sa rencontre avec le Cyclope. Deux ${BL('thèmes')} s'opposent : la force du monstre et l'intelligence du héros.${BP}Le Cyclope est un géant effrayant. Le ${BL('champ lexical')} de la sauvagerie le montre : il mange des « viandes humaines », sa « fureur » n'a pas de bornes, il a un « cœur sans pitié », et, blessé, il pousse « un cri de fauve ». Même son cadeau est cruel : il mangera Ulysse en dernier. Les mots ${BL('péjoratifs')} en font une bête plus qu'un homme.${BP}Face à lui, Ulysse utilise la ${BL('ruse')}. Il l'enivre : la ${BL('répétition')} « trois fois » montre que le géant boit sans mesure. Il lui dit s'appeler « Personne », un piège pour la suite. Quand le sommeil prend le Cyclope, « invincible dompteur » (une ${BL('personnification')}), Ulysse lui crève l'œil avec un pieu d'olivier brûlant ; une longue ${BL('comparaison')} avec les charpentiers qui percent le bois fait voir le geste. L'intelligence triomphe de la force : c'est la leçon de l'épisode.`,
  renart: `Ce texte est un épisode du <em>Roman de Renart</em>, un ${BL('récit')} du Moyen Âge raconté en français moderne par Paulin Paris. Deux ${BL('thèmes')} le traversent : la faim et la ruse.${BP}Le premier thème est la ${BL('faim')}. C'est l'hiver, et le ${BL('champ lexical')} du manque est partout : Renart est « à bout de provisions », dans un « triste jour de profonde disette », avec une « grosse faim ». À l'inverse, les paniers des marchands « crèvent » sous les harengs et les anguilles. Cette opposition explique tout ce que Renart va faire.${BP}Le second thème est la ${BL('ruse')} de Renart. Il fait le mort au milieu du chemin, et la description, « jambes écartées, dents rechignées, la langue pantelante », montre son talent de comédien. Les marchands, eux, sont naïfs et intéressés : ils pensent déjà au prix de sa fourrure. Une fois sur la charrette, Renart mange tranquillement, puis emporte des anguilles en ceinture. Le ${BL('narrateur')} est complice du goupil et se moque des marchands, avec un proverbe : « entre faire et dire il y a souvent un long trajet ». Le ${BL('registre')} est ${BL('comique')}.`,
  "Demain, dès l'aube": `Ce texte est un ${BL('poème')} de ${BL('Victor Hugo')}, tiré des <em>Contemplations</em>, en trois ${BL('quatrains')} d'${BL('alexandrins')}. Deux ${BL('thèmes')} s'y mêlent : un voyage et un deuil.${BP}Le premier thème est le ${BL('voyage')}. Le poète annonce une longue marche, au ${BL('futur')} : « je partirai », « j'irai », « je marcherai ». Le ${BL('champ lexical')} du chemin (la forêt, la montagne, Harfleur) et la ${BL('répétition')} « j'irai par… » donnent le rythme de ses pas. Le lecteur croit d'abord à un rendez-vous amoureux : « Vois-tu, je sais que tu m'attends. »${BP}Le second thème est le ${BL('deuil')}. Le poète ne regarde rien : il est « seul, inconnu, le dos courbé », « triste », et « le jour pour moi sera comme la nuit », une ${BL('comparaison')} qui montre qu'il ne voit plus la beauté du monde, ni « l'or du soir », ni les voiles des bateaux. Le dernier vers révèle tout : il va sur une ${BL('tombe')}, celle de sa fille Léopoldine, noyée. Le bouquet de houx toujours vert et de bruyère en fleur dit un amour qui ne meurt pas. Le ${BL('registre')} est ${BL('lyrique')}.`,
  'Mignonne, allons voir si la rose': `Ce texte est un ${BL('poème')} de ${BL('Pierre de Ronsard')}, poète de la Renaissance, en trois ${BL('strophes')} de six vers. Deux ${BL('thèmes')} se répondent : la rose et la jeunesse de la jeune fille.${BP}Le premier thème est la ${BL('rose')}. Le poète la décrit comme une femme : elle a une « robe de pourpre », un « teint » ; c'est une ${BL('personnification')}, et les mots sont ${BL('mélioratifs')}. Mais en un seul jour, du matin au soir, elle a perdu ses beautés. Le poète s'en plaint par une ${BL('exclamation')} : « Las ! las ! », et accuse la « marâtre Nature », un mot ${BL('péjoratif')}.${BP}Le second thème est la ${BL('jeunesse')}, qui passe vite. La rose est le ${BL('symbole')} de la jeune fille : comme la fleur, sa beauté se fanera. D'où le conseil final, à l'${BL('impératif')} : « Cueillez, cueillez votre jeunesse ». Le poème suit donc un ordre clair : une invitation, un constat, puis une leçon : il faut profiter du temps présent. Le ${BL('registre')} est ${BL('lyrique')}.`,
  "Chanson d'automne": `Ce texte est un ${BL('poème')} de ${BL('Paul Verlaine')}, tiré des <em>Poèmes saturniens</em>. Deux ${BL('thèmes')} s'y mêlent : l'automne et la tristesse du poète.${BP}Le premier thème est l'${BL('automne')}. Le poète ne le décrit pas, il l'entend : « les sanglots longs des violons de l'automne » ; le vent devient des violons qui pleurent, c'est une ${BL('métaphore')} et une ${BL('personnification')}. À la fin, le « vent mauvais » emporte le poète, comme une feuille morte.${BP}Le second thème est la ${BL('mélancolie')}. Le ${BL('champ lexical')} de la tristesse est partout : « sanglots », « blessent », « langueur », « blême », « je pleure ». Le poète se souvient « des jours anciens » et se sent sans force : la ${BL('comparaison')} « pareil à la feuille morte » montre qu'il se laisse emporter. La forme imite ce sentiment : des vers très courts, de quatre et trois syllabes, et des sons qui se répètent, comme le son « on » de « longs », « violons », « monotone ». Le poème est une musique lente. Le ${BL('registre')} est ${BL('lyrique')}.`,
  "L'Avare (acte IV, scène 7)": `Ce texte est un ${BL('monologue')} tiré de <em>L'Avare</em>, une ${BL('comédie')} de ${BL('Molière')}. Harpagon découvre qu'on lui a volé sa cassette. Deux ${BL('thèmes')} se mêlent : l'argent et la folie du personnage.${BP}Le premier thème est l'${BL('argent')}. Harpagon lui parle comme à une personne aimée : « mon pauvre argent », « mon cher ami », « mon support, ma consolation, ma joie ». Le ${BL('champ lexical')} de l'amour, utilisé pour de l'argent, fait rire : c'est une ${BL('personnification')}, et elle montre jusqu'où va son ${BL('avarice')}.${BP}Le second thème est la ${BL('folie')} d'Harpagon. Il enchaîne les questions sans réponse, se prend lui-même par le bras en croyant tenir le voleur, et la ${BL('gradation')} « je me meurs ; je suis mort ; je suis enterré » le montre perdre la tête. Il soupçonne tout le monde, même les spectateurs, et veut « faire pendre tout le monde ». La ${BL('didascalie')} dit ses gestes. Cet excès fait de lui un personnage ridicule : c'est un ${BL('comique de caractère')}.`,
  jourdain: `Ce texte est un extrait d'une ${BL('comédie')} de ${BL('Molière')}, <em>Le Bourgeois gentilhomme</em>. Monsieur Jourdain, un riche bourgeois, prend une leçon avec un maître de philosophie. Deux ${BL('thèmes')} s'y croisent : le savoir et la vanité.${BP}Le premier thème est le ${BL('savoir')}. Le maître enseigne une règle simple : tout ce qui n'est pas vers est prose. Jourdain s'émerveille : « il y a plus de quarante ans que je dis de la prose sans que j'en susse rien ». Son ${BL('exclamation')} « Par ma foi ! » montre sa naïveté ; le savoir devient comique quand on l'admire sans le comprendre.${BP}Le second thème est la ${BL('vanité')} de Jourdain, qui veut paraître un homme de qualité. Il veut écrire un billet galant à une marquise, « tourné gentiment ». Le maître répète la même phrase dans cinq ordres différents, de plus en plus absurdes : c'est un ${BL('comique de mots')}. Et Jourdain finit tout fier d'avoir trouvé seul la bonne version, « du premier coup ». Molière se moque des bourgeois qui veulent imiter les nobles : c'est un ${BL('comique de caractère')}.`,
  scapin: `Ce texte est un extrait d'une ${BL('comédie')} de ${BL('Molière')}, <em>Les Fourberies de Scapin</em>. Deux ${BL('thèmes')} s'affrontent : la ruse du valet et l'avarice du maître.${BP}Le premier thème est la ${BL('ruse')} de Scapin. Il invente une histoire : le fils de Géronte aurait été enlevé par un Turc, sur une galère, qui réclame cinq cents écus. Il répond à chaque objection avec aplomb, et se moque même de Géronte avec ${BL('ironie')} : « La justice en pleine mer ! », « de la conscience à un Turc ! ». Le public sait que tout est faux : il est complice du valet.${BP}Le second thème est l'${BL('avarice')} de Géronte. Il cherche toutes les solutions pour ne pas payer : la justice, ou Scapin envoyé à la place de son fils. Il répète sans cesse : « Que diable allait-il faire dans cette galère ? ». Cette phrase revient cinq fois : c'est un ${BL('comique de répétition')}, et elle montre qu'il pense à son argent plus qu'à son fils. Le maître riche est ridicule, le valet pauvre est le plus malin : c'est aussi un ${BL('comique de situation')}.`,
  sevigne: `Ce texte est une ${BL('lettre')} de ${BL('Madame de Sévigné')}, écrivaine du dix-septième siècle, à son cousin monsieur de Coulanges. Deux ${BL('thèmes')} s'y mêlent : une nouvelle de la cour et l'art de la raconter.${BP}Le premier thème est la ${BL('nouvelle')} elle-même. Monsieur de Lauzun, un simple gentilhomme, va épouser la cousine du roi, « la grande Mademoiselle ». À la cour, ce mariage est un scandale : il n'est pas du même rang qu'elle. C'est pourquoi la nouvelle « fait crier miséricorde à tout le monde ».${BP}Le second thème est l'${BL('art de raconter')}. Madame de Sévigné retarde la nouvelle pour créer du ${BL('suspense')}. Elle l'annonce par une très longue ${BL('énumération')} d'adjectifs au superlatif, avec des ${BL('hyperboles')} et des ${BL('antithèses')} : « la plus grande, la plus petite ». Puis elle joue aux devinettes : « je vous le donne en quatre, je vous le donne en dix, je vous le donne en cent », une ${BL('gradation')}. Elle imagine même les réponses de ses lecteurs. Le ton est vif, amusé et plein d'esprit : la lettre devient un petit spectacle.`,
  'hugo-marseille': `Ce texte est une ${BL('lettre')} de ${BL('Victor Hugo')} à sa fille Léopoldine, écrite à Marseille, pendant un voyage. Deux ${BL('thèmes')} s'opposent : le voyage et la famille.${BP}Le premier thème est le ${BL('voyage')}. Hugo voit de beaux paysages : la ${BL('répétition')} de l'adjectif ${BL('mélioratif')} « beau » (« le beau ciel, les belles montagnes, la belle mer ») le montre. Mais il ajoute aussitôt : « tout cela n'est rien ». Les merveilles du voyage ne le rendent pas heureux.${BP}Le second thème est la ${BL('famille')}. Ce qu'il préfère, ce sont des objets simples : sa cheminée, son vieux canapé bleu, et ses enfants sur ses genoux. Il lit les lettres de sa fille « avec les larmes aux yeux ». Une phrase résume la lettre : « on s'en va, parce qu'on a besoin de distraction, et l'on revient, parce qu'on a besoin de bonheur ». C'est une ${BL('maxime')}, construite sur une ${BL('opposition')}. Hugo partage aussi avec sa fille son amour de la nature, « le visage du bon Dieu », une ${BL('métaphore')}. Le ${BL('registre')} est ${BL('lyrique')}.`,
  olympie: `Ce texte est un ${BL('documentaire')} historique de ${BL('Pierre de Coubertin')}, le fondateur des Jeux olympiques modernes. Deux ${BL('thèmes')} l'organisent : le lieu et les Jeux.${BP}Le premier thème est le ${BL('lieu')}, Olympie. Coubertin le situe avec précision : au centre du Péloponnèse, au pied d'un mont, entre deux rivières. Il parle de ses ruines avec respect : « la cité sainte de l'athlétisme antique », dans sa « glorieuse déchéance ». Ces mots ${BL('mélioratifs')} montrent son admiration. Olympie n'était pas une ville, mais un sanctuaire.${BP}Le second thème est l'${BL('organisation des Jeux')}. Le texte donne des dates, des chiffres et des règles : les Jeux avaient lieu tous les quatre ans ; pour concourir, il fallait être libre et n'avoir commis aucun crime ; une trêve sainte était annoncée. La durée passe d'un jour à cinq jours, et chaque journée a ses épreuves : courses, lutte, pugilat. Le ${BL('vocabulaire')} est précis, mais l'auteur se permet un trait d'humour sur les « m'as-tu vu ». Le texte ${BL('informe')} et fait aussi aimer les Jeux.`,
  notredame: `Ce texte est une ${BL('description')} tirée d'un roman de ${BL('Victor Hugo')}, <em>Notre-Dame de Paris</em>. Deux ${BL('thèmes')} s'y croisent : la façade de la cathédrale et l'admiration pour l'art du Moyen Âge.${BP}Le premier thème est la ${BL('façade')}. Hugo la décrit de bas en haut, étage par étage : les trois portails, la galerie des rois, la rosace, la galerie d'arcades, puis les deux tours. Il emploie un ${BL('vocabulaire')} précis d'architecture : « ogive », « rosace », « arcades à trèfle », « colonnettes ». La première phrase est immense, comme la façade : sa construction imite le monument.${BP}Le second thème est l'${BL('admiration')}, et aussi le regret. Hugo accumule les mots ${BL('mélioratifs')} : la façade est une « vaste symphonie en pierre », une ${BL('métaphore')}, une « œuvre colossale d'un homme et d'un peuple », comparable à la création divine. Mais il rappelle aussi ce qui manque aujourd'hui : l'escalier de onze marches, les statues des portails, les vingt-huit rois. Hugo défend un monument du Moyen Âge qu'on laissait abîmer. Le texte décrit, et il cherche aussi à convaincre.`,
  carcassonne: `Ce texte est un ${BL('documentaire')} de l'architecte ${BL('Viollet-le-Duc')}, qui a restauré la Cité de Carcassonne. Deux ${BL('thèmes')} l'organisent : la géographie et l'histoire.${BP}Le premier thème est la ${BL('géographie')}. Viollet-le-Duc explique pourquoi la ville a été bâtie là : sur un plateau qui « commande » la vallée de l'Aude, entre la Montagne-Noire et les Pyrénées. Le ${BL('champ lexical')} de la stratégie est important : la ville contrôle « la seule vallée » qui va de la Méditerranée à l'Océan, et l'entrée des passages vers l'Espagne. C'est donc une position très recherchée.${BP}Le second thème est l'${BL('histoire')}. Le texte suit l'ordre ${BL('chronologique')}, avec des dates et des ${BL('connecteurs')} de temps : les Romains, puis les Francs, puis les Visigoths, et Clovis, qui échoue à prendre la ville. On comprend ainsi que sa situation explique son histoire : tous les peuples ont voulu la posséder. Le ton est ${BL('objectif')} : le texte ${BL('informe')} et ${BL('explique')}.`,

  /* ================= 4e – 3e : un petit commentaire composé ================= */
  'Le Horla (le début)': `Ce texte est le début du <em>Horla</em>, une ${BL('nouvelle fantastique')} de ${BL('Guy de Maupassant')}, écrite sous la forme d'un ${BL('journal intime')}. ${BL('Problématique')} : comment ce début heureux prépare-t-il l'inquiétude du fantastique ?${BP}D'abord, le texte installe le cadre d'un journal intime. Chaque passage commence par une date ; le ${BL('narrateur')} dit « je » et note ses impressions du jour, avec des ${BL('exclamations')} : « Quelle journée admirable ! ». Le lecteur partage directement ses pensées.${BP}Ensuite, le narrateur décrit un bonheur enraciné. La ${BL('métaphore')} des « racines » qui l'attachent à la terre de ses ancêtres montre qu'il est chez lui. Tous ses sens sont en éveil : il voit la Seine et les bateaux, il entend les cloches de Rouen, leur « chant d'airain ». Les mots ${BL('mélioratifs')} dominent : la nature est belle, la vie est douce.${BP}Enfin, ce calme se fissure. Après quelques jours, le narrateur se sent « souffrant, ou plutôt triste », sans savoir pourquoi. Les ${BL('questions')} se multiplient : « Pourquoi ? ». Il évoque « l'air invisible », plein de « Puissances » mystérieuses, et l'${BL('anaphore')} « tout ce que nous… » montre que nos sens nous trompent. Le ${BL('champ lexical')} du mystère et de l'invisible annonce l'arrivée d'un être que l'on ne voit pas.${BP}En conclusion, ce début heureux rend l'angoisse plus forte, par contraste. Le lecteur se demande déjà : folie ou surnaturel ? C'est l'hésitation qui définit le ${BL('fantastique')}, comme chez Edgar Poe, que Maupassant admirait.`,
  'Germinal (le début)': `Ce texte est le début de <em>Germinal</em>, un ${BL('roman naturaliste')} d'${BL('Émile Zola')}. ${BL('Problématique')} : comment cette ouverture fait-elle entrer le lecteur dans le monde de la mine ?${BP}D'abord, Zola décrit un décor hostile. La nuit est « sans étoiles », d'« une épaisseur d'encre », une ${BL('métaphore')}. La plaine est rase, la route toute droite, et le vent glacé souffle comme sur la mer : « des rafales larges comme sur une mer », « l'embrun aveuglant des ténèbres ». Le ${BL('champ lexical')} du froid et de l'obscurité rend ce paysage étouffant. Les noms de lieux précis, Marchiennes, Montsou, donnent l'impression du vrai.${BP}Ensuite, il présente un personnage misérable. On ne connaît pas son nom : c'est « un homme », seul. Ses vêtements sont trop minces, ses mains saignent de froid, et il n'a qu'une idée dans « sa tête vide d'ouvrier sans travail et sans gîte ». Les détails ${BL('péjoratifs')} montrent la misère du monde ouvrier.${BP}Enfin, la mine apparaît comme un monstre. Des feux rouges brûlent dans le « ciel mort », « pareils à des lunes fumeuses » ; puis surgit une « masse lourde », une « apparition fantastique » d'où monte une « respiration grosse et longue ». C'est une ${BL('personnification')} : la mine semble respirer comme une bête. L'homme reconnaît « une fosse ».${BP}En conclusion, cette ouverture mêle la précision ${BL('réaliste')} et des images inquiétantes. Le lecteur comprend que la mine sera le grand personnage du roman, une bête qui dévore les hommes.`,
  parure: `Ce texte est le début de <em>La Parure</em>, une ${BL('nouvelle réaliste')} de ${BL('Guy de Maupassant')}. ${BL('Problématique')} : comment Maupassant fait-il le portrait d'une femme malheureuse de ne pas être riche ?${BP}D'abord, il présente une héroïne sans nom, née « comme par une erreur du destin » dans une famille modeste. Elle est jolie, mais n'a « pas de dot, pas d'espérances ». La ${BL('gradation')} « connue, comprise, aimée, épousée » montre ce qu'elle ne pourra jamais obtenir, et elle épouse un petit commis.${BP}Ensuite, le texte oppose sa vie réelle et ses rêves. L'${BL('anaphore')} « Elle souffrait » insiste sur sa douleur. Sa vie est décrite par des mots ${BL('péjoratifs')} : « la misère des murs », « l'usure des sièges », « la laideur des étoffes ». Ses rêves, eux, sont pleins de mots ${BL('mélioratifs')} : salons de soie, argenteries reluisantes, plats exquis. Le contraste est comique et triste quand son mari s'écrie, ravi : « Ah ! le bon pot-au-feu ! ».${BP}Enfin, le ${BL('narrateur')} pose sur elle un regard ${BL('ironique')}. Il montre qu'elle souffre de choses dont une autre ne se serait « même pas aperçue ». Son mari, lui, est heureux de peu. L'invitation au ministère, à la fin, semble lui offrir enfin ce qu'elle désire.${BP}En conclusion, ce portrait prépare le drame : son désir de paraître va la perdre. Maupassant critique une société où l'apparence compte plus que tout, comme le fera aussi Flaubert avec Emma Bovary.`,
  'Le Dormeur du val': `Ce texte est un ${BL('sonnet')} d'${BL('Arthur Rimbaud')}, écrit à seize ans, pendant la guerre de 1870. ${BL('Problématique')} : comment ce poème transforme-t-il un tableau paisible en dénonciation de la guerre ?${BP}D'abord, Rimbaud peint une nature vivante et lumineuse. La rivière « chante » : c'est une ${BL('personnification')}. Le ${BL('champ lexical')} de la lumière (« soleil », « rayons », « lumière ») et les couleurs vives, le vert, l'argent, le bleu, font du val un lieu heureux, presque un lit pour le soldat.${BP}Ensuite, le poète décrit un soldat qui semble dormir. Le verbe « dort » revient trois fois, mis en valeur par des ${BL('rejets')} : « Dort ; il est étendu… ». Pourtant, des indices inquiètent : il est « pâle », il sourit « comme un enfant malade », la nature doit le bercer car « il a froid », et les parfums ne le font plus frissonner. Le lecteur commence à douter.${BP}Enfin, le dernier vers révèle la vérité : « Il a deux trous rouges au côté droit ». C'est une ${BL('chute')} : le soldat est mort. Le rouge du sang s'oppose au vert de la nature. La beauté du décor rend cette mort encore plus injuste, et Rimbaud ne la commente pas : la simple description suffit à dénoncer la guerre.${BP}En conclusion, le poème joue sur le contraste entre la vie et la mort. Il fait partie des grands poèmes contre la guerre, comme plus tard ceux des poètes de la Grande Guerre.`,
  "L'Albatros": `Ce texte est un ${BL('poème')} de ${BL('Charles Baudelaire')}, tiré des <em>Fleurs du mal</em>, en quatre ${BL('quatrains')} d'${BL('alexandrins')}. ${BL('Problématique')} : comment Baudelaire fait-il de la capture d'un oiseau le portrait symbolique du poète ?${BP}D'abord, le poème raconte une scène de voyage. L'albatros est majestueux : des ${BL('périphrases')} ${BL('mélioratives')} le présentent comme « vastes oiseaux des mers », « rois de l'azur ». Mais l'adverbe « Souvent » et l'expression « pour s'amuser » montrent la cruauté banale des marins. Le ciel immense s'oppose aux « planches » étroites du navire.${BP}Ensuite, l'oiseau connaît une chute humiliante. Sur le pont, ses ailes traînent « comme des avirons » : la ${BL('comparaison')} montre que sa force devient un handicap. L'${BL('antithèse')} « naguère si beau, qu'il est comique et laid ! » et les adjectifs ${BL('péjoratifs')} « gauche et veule » soulignent sa déchéance. Les marins le torturent et se moquent de lui : le ${BL('registre')} devient ${BL('pathétique')}.${BP}Enfin, la dernière strophe révèle le sens du poème : « Le Poète est semblable au prince des nuées ». L'albatros devient une ${BL('allégorie')} du poète. Comme l'oiseau, il est supérieur dans le monde de l'idéal et de l'imagination, mais sur terre, parmi les hommes, il est moqué, « exilé ». Le dernier vers résume ce paradoxe : « Ses ailes de géant l'empêchent de marcher ».${BP}En conclusion, Baudelaire transforme un souvenir de voyage en réflexion sur la condition de l'artiste, partagé entre l'Idéal et le Spleen. Cette image annonce le « poète maudit » dont parlera plus tard Verlaine.`,
  'Le Pont Mirabeau': `Ce texte est un ${BL('poème')} de ${BL('Guillaume Apollinaire')}, tiré d'<em>Alcools</em>. ${BL('Problématique')} : comment le poète fait-il de la Seine l'image d'un amour qui s'en va ?${BP}D'abord, le poème est construit sur l'image de l'eau qui coule. Dès le premier vers, la Seine passe sous le pont Mirabeau, et les verbes de mouvement se répètent : « coule », « passe », « s'en va », « passent ». L'eau devient le ${BL('symbole')} du temps qui fuit, et rien ne revient : « Ni temps passé / Ni les amours reviennent ».${BP}Ensuite, le poème exprime un amour perdu. Le poète se souvient d'un couple « les mains dans les mains », « face à face ». Mais la ${BL('comparaison')} « L'amour s'en va comme cette eau courante » montre que l'amour disparaît comme l'eau. Le ${BL('champ lexical')} du temps et l'opposition « la joie » / « la peine » traduisent sa mélancolie.${BP}Enfin, le poème ressemble à une chanson. Le ${BL('refrain')} revient quatre fois : « Vienne la nuit sonne l'heure / Les jours s'en vont je demeure ». Il oppose le temps qui passe et le poète qui reste, immobile comme le pont. L'absence de ${BL('ponctuation')} et les vers coupés laissent les mots couler comme l'eau.${BP}En conclusion, Apollinaire mêle un thème très ancien, la fuite du temps, à une forme moderne. On pense au « Ô temps ! suspends ton vol » de Lamartine dans <em>Le Lac</em>. Le ${BL('registre')} est ${BL('lyrique')}.`,
  cid: `Ce texte est un extrait d'une ${BL('tragi-comédie')} de ${BL('Pierre Corneille')}, <em>Le Cid</em>, écrite en ${BL('alexandrins')}. ${BL('Problématique')} : comment cette scène place-t-elle Rodrigue devant un choix impossible ?${BP}D'abord, Don Diègue exprime sa honte. Vieux et trop faible, il a reçu un soufflet, une gifle, et ne peut se venger lui-même : « ce fer que mon bras ne peut plus soutenir ». Il transmet donc son épée à son fils. L'${BL('anaphore')} « Viens, mon fils, viens, mon sang, viens » montre l'urgence et la force du lien entre le père et le fils.${BP}Ensuite, la scène est rapide et tendue. Les ${BL('répliques')} sont coupées au milieu des vers : « Viens me venger. — De quoi ? ». Les ${BL('impératifs')} se succèdent jusqu'à la formule brutale « Meurs ou tue ». Don Diègue retarde le nom de l'offenseur, en faisant d'abord l'éloge de sa valeur : le ${BL('suspense')} grandit jusqu'à la révélation, « Le père de Chimène ».${BP}Enfin, Rodrigue est placé devant un ${BL('dilemme')}. S'il venge son père, il tue le père de celle qu'il aime ; s'il ne le venge pas, il perd l'honneur. Sa réplique interrompue, « Le… », montre son choc. Don Diègue ne lui laisse pas le choix : « Va, cours, vole, et nous venge », une ${BL('gradation')}.${BP}En conclusion, Corneille met en scène le conflit entre l'${BL('honneur')} et l'${BL('amour')} : c'est le « dilemme cornélien ». Rodrigue l'exprimera dans les célèbres stances de la scène suivante.`,
  ruyblas: `Ce texte est le début d'une ${BL('tirade')} de <em>Ruy Blas</em>, un ${BL('drame romantique')} de ${BL('Victor Hugo')}. Ruy Blas, un valet devenu ministre, surprend les autres ministres en train de se partager les richesses de l'Espagne. ${BL('Problématique')} : comment Ruy Blas dénonce-t-il la corruption des puissants ?${BP}D'abord, il les attaque par l'${BL('ironie')}. « Bon appétit, messieurs ! » les compare à des gloutons, et « Ô ministres intègres ! Conseillers vertueux ! » dit le contraire de ce qu'il pense : c'est une ${BL('antiphrase')}. Il leur reproche de choisir « l'heure sombre » où le pays souffre pour remplir leurs poches.${BP}Ensuite, il dresse le tableau d'une Espagne en ruine. L'${BL('énumération')} des pays ennemis, la Hollande, l'Angleterre, la France, l'Autriche, montre un royaume menacé de tous côtés. Les chiffres, « trois cents vaisseaux », « quatre cent trente millions d'or », rendent la catastrophe concrète. L'Espagne est ${BL('personnifiée')} : elle est « agonisante » et « pleure ».${BP}Enfin, Ruy Blas prend la défense du peuple. Le peuple « misérable » a « sué » de l'or pour les plaisirs des ministres. Les ${BL('exclamations')}, les questions et les interpellations (« messieurs », « mes maîtres ») donnent au discours une grande force : le ${BL('registre')} est ${BL('polémique')}.${BP}En conclusion, à travers Ruy Blas, Hugo, lui-même engagé en politique, dénonce l'égoïsme des puissants. Il fait d'un valet le plus noble des personnages, comme Beaumarchais avec Figaro.`,
  cyrano: `Ce texte est le début de la ${BL('tirade')} du nez, dans <em>Cyrano de Bergerac</em>, une ${BL('comédie héroïque')} d'${BL('Edmond Rostand')}. ${BL('Problématique')} : comment Cyrano retourne-t-il une moquerie contre celui qui l'a lancée ?${BP}D'abord, Cyrano répond à une insulte. Un vicomte a voulu se moquer de lui : « Vous avez un nez… très grand ». Cyrano juge ce trait d'esprit bien pauvre : « c'est un peu court, jeune homme ! ». Il va montrer tout ce qu'on aurait pu dire « en variant le ton ».${BP}Ensuite, il fait la démonstration de son talent. Chaque exemple commence par un ton : « Agressif », « Amical », « Descriptif », « Curieux », « Gracieux »… C'est une longue ${BL('énumération')}, où chaque ton change de ${BL('registre')}. Les ${BL('hyperboles')} et les ${BL('métaphores')} sont drôles, comme la ${BL('gradation')} « C'est un roc !… c'est un pic !… c'est un cap ! … C'est une péninsule ! ». Cyrano se moque de son propre nez mieux que personne.${BP}Enfin, il remporte la victoire. Il humilie le vicomte, qui n'a « de lettres » que « les trois qui forment le mot : sot ! ». Il conclut fièrement : il se sert lui-même ces plaisanteries, mais n'accepte pas qu'un autre les lui serve. Les ${BL('alexandrins')} rimés montrent sa virtuosité.${BP}En conclusion, cette tirade fait de Cyrano un héros de l'esprit et de la fierté. Derrière le rire se cache une blessure : son nez l'empêchera d'oser dire son amour à Roxane.`,
  persanes: `Ce texte est une ${BL('lettre')} tirée des <em>Lettres persanes</em>, un ${BL('roman épistolaire')} de ${BL('Montesquieu')}, philosophe des ${BL('Lumières')}. ${BL('Problématique')} : comment Montesquieu se sert-il du regard d'un étranger pour critiquer les Parisiens ?${BP}D'abord, c'est une lettre fictive. Elle commence par un en-tête : Rica, un Persan en voyage à Paris, écrit à son ami Ibben. Il raconte ce qui lui arrive à la ${BL('première personne')}, et ce regard étranger rend étranges les habitudes françaises.${BP}Ensuite, il décrit la curiosité extravagante des Parisiens. Les ${BL('hyperboles')} le montrent : « jamais homme n'a tant été vu que moi ». L'${BL('anaphore')} « si je sortais… si j'étais… » et l'${BL('énumération')} « vieillards, hommes, femmes, enfants » montrent que tout le monde veut le voir. L'${BL('ironie')} perce dans « Chose admirable ! ».${BP}Enfin, l'expérience révèle la vérité. Quand Rica s'habille à l'européenne, plus personne ne le regarde : il tombe dans « un néant affreux ». Mais dès qu'on apprend qu'il est Persan, tout recommence, avec la question absurde : « Comment peut-on être Persan ? ». Les Parisiens jugent sur l'apparence et croient que leur façon de vivre est la seule normale.${BP}En conclusion, Montesquieu fait une ${BL('satire')} de la société française : il invite à se regarder avec les yeux des autres. Voltaire fera de même avec son Huron, dans <em>L'Ingénu</em>.`,
  jaccuse: `Ce texte est « J'accuse…! », une ${BL('lettre ouverte')} d'${BL('Émile Zola')} au président de la République, publiée dans le journal <em>L'Aurore</em>, pendant l'affaire Dreyfus. ${BL('Problématique')} : comment Zola transforme-t-il une lettre en arme pour la vérité ?${BP}D'abord, Zola s'adresse au président avec respect, mais pour l'alerter. Il oppose sa gloire à la « tache de boue » de l'affaire Dreyfus : un innocent a été condamné, et le vrai coupable, Esterhazy, acquitté. Les mots ${BL('péjoratifs')} (« abominable affaire », « crime social ») montrent son indignation.${BP}Ensuite, il affirme son devoir de parler. « La vérité est en marche, et rien ne l'arrêtera » : cette phrase, devenue célèbre, montre sa confiance. La ${BL('métaphore')} de la vérité enterrée qui finit par exploser annonce que le scandale éclatera. Il oppose deux camps : les coupables et les justiciers.${BP}Enfin, il accuse nommément. L'${BL('anaphore')} « J'accuse » martèle les noms des responsables. Zola sait qu'il risque un procès pour diffamation, et il le dit : « c'est volontairement que je m'expose ». La phrase très courte « J'attends. » montre son courage. Le ${BL('registre')} est ${BL('polémique')}.${BP}En conclusion, Zola met sa célébrité au service de la justice : c'est l'engagement d'un écrivain. Il continue ainsi le combat de Voltaire pour Calas, un autre innocent condamné.`,
  misere: `Ce texte est un extrait d'un ${BL('discours')} de ${BL('Victor Hugo')} à l'Assemblée nationale. ${BL('Problématique')} : comment Hugo cherche-t-il à convaincre les députés qu'il faut agir contre la misère ?${BP}D'abord, il affirme une ${BL('thèse')} claire : « on peut détruire la misère ». Il commence par une ${BL('concession')} : la souffrance existera toujours. Puis il refuse les mots trop faibles par une ${BL('gradation')} : « je ne dis pas diminuer, amoindrir, limiter, circonscrire, je dis détruire ». L'${BL('analogie')} avec la lèpre, qui a disparu, prouve que c'est possible.${BP}Ensuite, il donne des ${BL('exemples')} terribles. Des familles entières dorment dans des chiffons pourris, « espèce de fumier des villes » ; un homme de lettres est mort de faim ; une mère et ses enfants cherchent à manger dans des charniers. Les mots ${BL('péjoratifs')} (« infects », « fange », « immondes ») choquent volontairement les députés : ces faits se passent à Paris, aujourd'hui.${BP}Enfin, Hugo emploie toutes les ressources de l'éloquence. Il interpelle les députés, « messieurs », pose des ${BL('questions rhétoriques')}, et répète « je dis », comme une ${BL('anaphore')}. La dernière phrase accumule « toute sa force, toute sa sollicitude, toute son intelligence, toute sa volonté » pour appeler à agir.${BP}En conclusion, ce texte ${BL('argumentatif')} au ${BL('registre')} ${BL('polémique')} montre l'engagement d'Hugo contre l'injustice sociale, qu'il racontera plus tard dans <em>Les Misérables</em>.`,
  baudelaire: `Ce texte est un extrait de la critique de Baudelaire sur le Salon de mille huit cent cinquante-neuf, un texte ${BL('argumentatif')} de ${BL('Charles Baudelaire')}. ${BL('Problématique')} : pourquoi Baudelaire refuse-t-il que la photographie soit considérée comme un art ?${BP}D'abord, il se moque du public. Il ${BL('parodie')} une prière : le « Credo » des gens du monde, qui ne croient « qu'à la nature ». Le ${BL('champ lexical')} religieux, « Dieu vengeur », « Messie », est employé avec ${BL('ironie')} : Daguerre, l'inventeur de la photographie, devient le sauveur d'une foule naïve.${BP}Ensuite, il condamne ce public avec violence. Les mots ${BL('péjoratifs')} sont nombreux : « insensés », « société immonde », « triviale image ». L'allusion au mythe de Narcisse, amoureux de son reflet, montre une société qui ne pense qu'à admirer son image.${BP}Enfin, il assigne à la photographie un rôle précis : être « la très humble servante des sciences et des arts ». Une série de verbes au subjonctif, « qu'elle enrichisse… qu'elle orne… », énumère ses usages utiles. Mais elle ne doit pas toucher à « l'imaginaire ». Selon lui, le peintre doit peindre « ce qu'il rêve », et non « ce qu'il voit ».${BP}En conclusion, Baudelaire défend une idée de l'art fondée sur l'${BL('imagination')}. Le débat continue aujourd'hui : la photographie est devenue un art, et l'on discute maintenant des images créées par les machines.`,
};

/* ------------------------------------------------------------
   v23 : À PARTIR DE LA 6e, DES QUESTIONS QUI PRÉPARENT AU COMMENTAIRE (demande de Stéphane, 13 déc. 2026)
   Après les procédés, deux questions en 6e – 5e (les thèmes, un champ lexical ou des mots mélioratifs / péjoratifs),
   trois en 4e – 3e (la problématique, le plan en trois parties, l'effet d'un procédé sur le sens du texte).
   Elles reprennent ce que dit le bilan : l'élève y arrive préparé.
   ------------------------------------------------------------ */
const THEMES = (bons, faux1, faux2, explic) => ['Pour préparer un commentaire, on repère les thèmes du texte. Quels sont ses deux thèmes principaux ?', bons, [faux1, faux2], explic];
const PROBLEME = (bonne, faux1, faux2, explic) => ['Un commentaire répond à une question sur le texte : la problématique. Laquelle convient le mieux à ce texte ?', bonne, [faux1, faux2], explic];
const PLAN = (bon, faux1, faux2, explic) => ['Quel plan en trois parties permet de répondre à cette problématique ?', bon, [faux1, faux2], explic];
const COMMENTAIRE = {
  /* ----- 6e – 5e ----- */
  "L'Odyssée (le début)": [
    THEMES('le héros Ulysse et les dieux', 'la cuisine et les repas', 'la guerre de Troie racontée en détail', 'Le texte présente le <strong>héros</strong>, Ulysse, puis les <strong>dieux</strong> qui décident de son sort : deux thèmes, deux parties du bilan.'),
    ['« erra », « angoisses », « épreuves » : quel champ lexical ces mots forment-ils ?', 'le champ lexical de la souffrance et de l\'errance', ['le champ lexical de la fête', 'le champ lexical de la nature'], 'Ces mots appartiennent au même <strong>champ lexical</strong> : ils montrent tout ce qu\'Ulysse a enduré.'],
  ],
  cyclope: [
    THEMES('la force du monstre et la ruse du héros', 'l\'amitié entre Ulysse et le Cyclope', 'la vie des bergers', 'Deux thèmes s\'opposent : la <strong>force</strong> brutale du Cyclope et l\'<strong>intelligence</strong> d\'Ulysse.'),
    ['« viandes humaines », « fureur », « cœur sans pitié », « cri de fauve » : comment sont ces mots qui décrivent le Cyclope ?', 'péjoratifs : ils en font une bête cruelle', ['mélioratifs : ils le rendent sympathique', 'neutres : ils le décrivent sans juger'], 'Ce sont des mots <strong>péjoratifs</strong> : ils donnent une image négative du Cyclope, plus bête qu\'homme.'],
  ],
  renart: [
    THEMES('la faim et la ruse', 'l\'amour et la jalousie', 'la mer et les voyages', 'Le texte part de la <strong>faim</strong> de Renart, en hiver, et montre sa <strong>ruse</strong> pour la satisfaire.'),
    ['« à bout de provisions », « disette », « grosse faim » : quel champ lexical ces mots forment-ils ?', 'le champ lexical du manque, de la faim', ['le champ lexical de la richesse', 'le champ lexical de la fête'], 'C\'est le <strong>champ lexical</strong> de la faim : il explique pourquoi Renart ruse.'],
  ],
  "Demain, dès l'aube": [
    THEMES('le voyage et le deuil', 'les vacances et la joie', 'la guerre et le courage', 'Le poème raconte un <strong>voyage</strong> à pied, et l\'on découvre à la fin qu\'il s\'agit d\'un <strong>deuil</strong>.'),
    ['« je partirai », « j\'irai », « je marcherai », « j\'arriverai » : quel temps domine, et quel effet produit-il ?', 'le futur : le poète annonce un trajet qu\'il fera sûrement, comme un rituel', ['le passé simple : il raconte un souvenir', 'le présent : il décrit ce qu\'il voit'], 'Le <strong>futur</strong> rythme la marche : le poète est décidé, rien ne l\'arrêtera.'],
  ],
  'Mignonne, allons voir si la rose': [
    THEMES('la rose et la jeunesse qui passe', 'le jardinage et les fleurs', 'la guerre et la mort', 'La <strong>rose</strong> est le symbole de la <strong>jeunesse</strong>, qui passe aussi vite qu\'une journée.'),
    ['« marâtre Nature » : comment est ce mot « marâtre » ?', 'péjoratif : la nature est vue comme une mauvaise mère', ['mélioratif : la nature est vue comme une bonne mère', 'neutre : c\'est un mot savant'], 'Une marâtre est une belle-mère méchante : le mot est <strong>péjoratif</strong> ; le poète reproche à la nature de tout faner si vite.'],
  ],
  "Chanson d'automne": [
    THEMES('l\'automne et la mélancolie', 'l\'été et la joie', 'la musique et la danse', 'L\'<strong>automne</strong> du paysage est l\'image de la <strong>mélancolie</strong> du poète.'),
    ['« sanglots », « blessent », « langueur », « blême », « je pleure » : quel champ lexical ces mots forment-ils ?', 'le champ lexical de la tristesse', ['le champ lexical de la colère', 'le champ lexical de la saison'], 'C\'est le <strong>champ lexical</strong> de la tristesse : il exprime la mélancolie du poète.'],
  ],
  "L'Avare (acte IV, scène 7)": [
    THEMES('l\'argent et la folie d\'Harpagon', 'l\'amour et le mariage', 'la justice et les juges', 'Le monologue montre l\'<strong>argent</strong>, aimé comme une personne, et la <strong>folie</strong> d\'Harpagon qui l\'a perdu.'),
    ['« mon cher ami », « mon support, ma consolation, ma joie » : à qui Harpagon parle-t-il ainsi, et pourquoi est-ce comique ?', 'à son argent : il lui parle avec des mots d\'amour, comme à une personne', ['à son fils : il l\'aime tendrement', 'au public : il le remercie'], 'Le <strong>champ lexical</strong> de l\'amour, appliqué à l\'argent, montre son avarice : c\'est un <strong>comique de caractère</strong>.'],
  ],
  jourdain: [
    THEMES('le savoir et la vanité de monsieur Jourdain', 'la guerre et l\'honneur', 'la nature et les saisons', 'La leçon parle du <strong>savoir</strong>, et le comique vient de la <strong>vanité</strong> de Jourdain, qui veut paraître savant et galant.'),
    ['Le maître répète la même phrase dans cinq ordres différents : quel comique cela crée-t-il ?', 'un comique de mots : la phrase devient absurde', ['un comique de gestes : les personnages tombent', 'aucun : c\'est une vraie leçon de grammaire'], 'En changeant l\'ordre des mots, le maître rend la phrase absurde : c\'est un <strong>comique de mots</strong>.'],
  ],
  scapin: [
    THEMES('la ruse du valet et l\'avarice du maître', 'l\'amitié entre deux vieillards', 'la vie des marins turcs', 'Le valet <strong>rusé</strong> s\'oppose au maître <strong>avare</strong> : c\'est tout le comique de la scène.'),
    ['« Que diable allait-il faire dans cette galère ? » revient cinq fois. Que montre cette répétition ?', 'que Géronte pense à son argent plus qu\'à son fils', ['que Géronte est très inquiet pour son fils', 'que Géronte n\'entend pas bien'], 'Ce <strong>comique de répétition</strong> révèle le caractère de Géronte : il cherche à gagner du temps pour ne pas payer.'],
  ],
  sevigne: [
    THEMES('une nouvelle de la cour et l\'art de la raconter', 'la vie à la campagne et les animaux', 'la guerre et les batailles', 'La lettre annonce une <strong>nouvelle</strong>, le mariage de Lauzun, et montre surtout l\'<strong>art de raconter</strong> de Madame de Sévigné.'),
    ['« la plus étonnante, la plus surprenante, la plus merveilleuse… » : quel est l\'effet de cette longue énumération ?', 'elle crée du suspense et grossit la nouvelle, avec humour', ['elle donne une information précise', 'elle montre que l\'auteure s\'ennuie'], 'L\'<strong>énumération</strong> de superlatifs, avec des <strong>hyperboles</strong>, retarde la nouvelle : c\'est un jeu avec le lecteur.'],
  ],
  'hugo-marseille': [
    THEMES('le voyage et la famille', 'la politique et la guerre', 'la mer et les marins', 'Hugo oppose le <strong>voyage</strong>, plein de beaux paysages, au bonheur de la <strong>famille</strong>.'),
    ['« on s\'en va, parce qu\'on a besoin de distraction, et l\'on revient, parce qu\'on a besoin de bonheur » : comment cette phrase est-elle construite ?', 'sur une opposition : partir et revenir, distraction et bonheur', ['sur une comparaison avec « comme »', 'sur une énumération de lieux'], 'La phrase oppose deux mouvements : c\'est une <strong>maxime</strong> construite sur une <strong>opposition</strong>, qui résume la lettre.'],
  ],
  olympie: [
    THEMES('le lieu d\'Olympie et l\'organisation des Jeux', 'la vie d\'un athlète célèbre', 'la mythologie grecque', 'Le texte présente le <strong>lieu</strong>, puis l\'<strong>organisation des Jeux</strong>, avec des dates et des règles.'),
    ['« la cité sainte de l\'athlétisme antique », « glorieuse déchéance » : comment sont ces mots ?', 'mélioratifs : ils montrent l\'admiration de l\'auteur', ['péjoratifs : ils critiquent Olympie', 'neutres : ils ne donnent aucun avis'], 'Ces mots <strong>mélioratifs</strong> montrent que le documentaire n\'est pas seulement objectif : Coubertin admire Olympie.'],
  ],
  notredame: [
    THEMES('la façade de la cathédrale et l\'admiration pour le Moyen Âge', 'la vie de Quasimodo', 'la construction des ponts de Paris', 'Hugo <strong>décrit</strong> la façade et exprime son <strong>admiration</strong> pour l\'art du Moyen Âge.'),
    ['« ogive », « rosace », « arcades à trèfle », « colonnettes » : quel champ lexical ces mots forment-ils ?', 'le champ lexical de l\'architecture', ['le champ lexical de la musique', 'le champ lexical de la nature'], 'C\'est le <strong>champ lexical</strong> de l\'architecture : un vocabulaire précis pour décrire le monument.'],
  ],
  carcassonne: [
    THEMES('la géographie et l\'histoire de la ville', 'la vie quotidienne des habitants', 'la restauration des remparts', 'Le texte explique la <strong>situation</strong> de Carcassonne, puis son <strong>histoire</strong> : l\'une explique l\'autre.'),
    ['« commande la vallée », « la seule vallée », « l\'entrée des défilés » : que montrent ces expressions ?', 'que Carcassonne occupe une position stratégique', ['que Carcassonne est une ville touristique', 'que la vallée est dangereuse'], 'Ce <strong>champ lexical</strong> de la stratégie explique pourquoi tant de peuples ont voulu prendre la ville.'],
  ],

  /* ----- 4e – 3e ----- */
  'Le Horla (le début)': [
    PROBLEME('Comment ce début heureux prépare-t-il l\'inquiétude du fantastique ?', 'Où se trouve la maison du narrateur ?', 'Pourquoi le narrateur aime-t-il les bateaux ?', 'Une problématique porte sur le <strong>sens</strong> et l\'<strong>effet</strong> du texte, pas sur un détail de l\'histoire.'),
    PLAN('un journal intime ; un bonheur enraciné ; un calme qui se fissure', 'le matin ; l\'après-midi ; le soir', 'la Seine ; Rouen ; les bateaux', 'Un bon plan suit des <strong>idées</strong>, pas l\'ordre des événements ni une liste de lieux.'),
    ['« Pourquoi ? », « Sait-on ? » : quel est l\'effet de ces questions sans réponse ?', 'elles font naître le doute et l\'angoisse, propres au fantastique', ['elles montrent que le narrateur s\'ennuie', 'elles posent un problème de mathématiques'], 'Les <strong>questions</strong> sans réponse traduisent l\'inquiétude du narrateur : c\'est l\'hésitation du <strong>fantastique</strong>.'],
  ],
  'Germinal (le début)': [
    PROBLEME('Comment cette ouverture fait-elle entrer le lecteur dans le monde de la mine ?', 'Combien de kilomètres l\'homme a-t-il parcourus ?', 'Pourquoi l\'homme porte-t-il un mouchoir à carreaux ?', 'La problématique porte sur l\'<strong>effet</strong> de l\'ouverture sur le lecteur.'),
    PLAN('un décor hostile ; un homme misérable ; la mine comme un monstre', 'la route ; la plaine ; la mine', 'le froid ; le vent ; la nuit', 'Chaque partie défend une <strong>idée</strong> ; les deux autres plans ne font que découper le décor.'),
    ['La mine fait entendre « la respiration grosse et longue d\'un échappement de vapeur » : quel procédé, et quel effet ?', 'une personnification : la mine semble une bête vivante et menaçante', ['une comparaison : la mine ressemble à une maison', 'une hyperbole : la mine est très grande'], 'La <strong>personnification</strong> fait de la mine un monstre qui respire : elle annonce un personnage du roman.'],
  ],
  parure: [
    PROBLEME('Comment Maupassant fait-il le portrait d\'une femme malheureuse de ne pas être riche ?', 'Quel est le métier du mari ?', 'Que contient l\'enveloppe ?', 'La problématique porte sur le <strong>portrait</strong> et sur le regard du narrateur.'),
    PLAN('une héroïne sans fortune ; l\'opposition entre sa vie et ses rêves ; un narrateur ironique', 'sa naissance ; son mariage ; l\'invitation', 'le logement ; le dîner ; l\'amie riche', 'Le premier plan organise des <strong>idées</strong> ; les autres suivent seulement l\'ordre du texte.'),
    ['« la misère des murs, l\'usure des sièges, la laideur des étoffes » s\'opposent à « argenteries reluisantes », « plats exquis » : quel est l\'effet de ce contraste ?', 'il oppose sa vie réelle, décrite en mots péjoratifs, à ses rêves, décrits en mots mélioratifs', ['il montre qu\'elle est riche', 'il décrit le ministère'], 'Le contraste entre mots <strong>péjoratifs</strong> et <strong>mélioratifs</strong> montre la souffrance de l\'héroïne.'],
  ],
  'Le Dormeur du val': [
    PROBLEME('Comment ce poème transforme-t-il un tableau paisible en dénonciation de la guerre ?', 'Quelle est la couleur du cresson ?', 'Combien de vers compte le poème ?', 'La problématique porte sur le <strong>sens</strong> du poème et sur sa construction.'),
    PLAN('une nature vivante et lumineuse ; un soldat qui semble dormir ; une chute qui dénonce la guerre', 'les quatre strophes, une par une', 'la rivière ; le soleil ; les glaïeuls', 'Le bon plan suit le <strong>mouvement</strong> du poème vers sa chute, partie par partie.'),
    ['Le dernier vers, « Il a deux trous rouges au côté droit », est une chute. Quel est son effet ?', 'il révèle brutalement la mort du soldat et rend la guerre plus révoltante', ['il montre que le soldat se repose', 'il décrit une fleur rouge'], 'La <strong>chute</strong> renverse tout le poème : le contraste avec la nature dénonce la guerre.'],
  ],
  "L'Albatros": [
    PROBLEME('Comment Baudelaire fait-il de la capture d\'un oiseau le portrait symbolique du poète ?', 'Combien de marins capturent l\'albatros ?', 'Où le navire se dirige-t-il ?', 'La problématique porte sur le <strong>symbole</strong> : l\'oiseau représente le poète.'),
    PLAN('une scène de voyage ; la chute humiliante de l\'oiseau ; une allégorie du poète', 'les quatre strophes, une par une', 'les marins ; l\'oiseau ; la mer', 'Comme dans le commentaire d\'exemple : une <strong>idée</strong> par partie, jusqu\'au sens symbolique.'),
    ['« Lui, naguère si beau, qu\'il est comique et laid ! » : quel procédé, et quel effet ?', 'une antithèse : elle oppose la grandeur passée et le ridicule présent', ['une comparaison : l\'oiseau ressemble à un bateau', 'une anaphore : un mot se répète'], 'L\'<strong>antithèse</strong> souligne la <strong>déchéance</strong> de l\'oiseau, comme celle du poète parmi les hommes.'],
  ],
  'Le Pont Mirabeau': [
    PROBLEME('Comment le poète fait-il de la Seine l\'image d\'un amour qui s\'en va ?', 'Où se trouve le pont Mirabeau ?', 'Pourquoi le poème n\'a-t-il pas de titre ?', 'La problématique relie l\'<strong>image</strong> (l\'eau) et le <strong>thème</strong> (l\'amour perdu).'),
    PLAN('l\'eau qui coule, image du temps ; un amour perdu ; un poème construit comme une chanson', 'le jour ; la nuit ; les semaines', 'le pont ; la Seine ; les amoureux', 'Les parties vont de l\'<strong>image</strong> au <strong>sentiment</strong>, puis à la <strong>forme</strong> du poème.'),
    ['Le poème n\'a aucune ponctuation. Quel est l\'effet de ce choix ?', 'les vers s\'enchaînent et coulent, comme l\'eau et comme le temps', ['le poème est inachevé', 'le poète a fait une faute'], 'L\'absence de <strong>ponctuation</strong> imite l\'écoulement de l\'eau : la forme rejoint le sens.'],
  ],
  cid: [
    PROBLEME('Comment cette scène place-t-elle Rodrigue devant un choix impossible ?', 'Pourquoi Don Diègue est-il vieux ?', 'Qui a gagné la bataille ?', 'La problématique porte sur l\'<strong>enjeu</strong> de la scène : le dilemme.'),
    PLAN('la honte d\'un père ; une scène rapide et tendue ; le dilemme de Rodrigue', 'le début ; le milieu ; la fin de la scène', 'Don Diègue ; Rodrigue ; le Comte', 'Le bon plan montre comment la scène <strong>conduit</strong> au dilemme.'),
    ['« Meurs ou tue » : pourquoi cette formule est-elle si forte ?', 'trois mots seulement, deux impératifs : elle ne laisse aucun autre choix', ['elle est très longue et détaillée', 'elle montre que Don Diègue hésite'], 'La brièveté et les <strong>impératifs</strong> rendent l\'ordre absolu : l\'honneur exige le combat.'],
  ],
  ruyblas: [
    PROBLEME('Comment Ruy Blas dénonce-t-il la corruption des puissants ?', 'Combien de vaisseaux l\'Espagne a-t-elle perdus ?', 'Pourquoi Ruy Blas est-il devenu ministre ?', 'La problématique porte sur le <strong>but</strong> du discours : dénoncer.'),
    PLAN('une attaque ironique ; le tableau d\'une Espagne en ruine ; la défense du peuple', 'la Hollande ; la France ; l\'Autriche', 'les ministres ; le roi ; la reine', 'Le plan suit la <strong>progression</strong> de l\'argumentation de Ruy Blas.'),
    ['« Ô ministres intègres ! Conseillers vertueux ! » : quel procédé, et quel effet ?', 'une antiphrase : Ruy Blas dit le contraire de ce qu\'il pense, pour se moquer', ['un compliment sincère', 'une comparaison avec des animaux'], 'L\'<strong>antiphrase</strong> est une arme de l\'<strong>ironie</strong> : elle rend l\'accusation plus cinglante.'],
  ],
  cyrano: [
    PROBLEME('Comment Cyrano retourne-t-il une moquerie contre celui qui l\'a lancée ?', 'Quelle est la taille exacte du nez de Cyrano ?', 'Qui est le vicomte ?', 'La problématique porte sur la <strong>stratégie</strong> de Cyrano dans la tirade.'),
    PLAN('une réponse à une insulte ; la démonstration d\'un talent ; la victoire sur le vicomte', 'les tons un par un', 'le nez ; le chapeau ; le tabac', 'Le plan suit le <strong>mouvement</strong> de la tirade : de l\'attaque à la victoire.'),
    ['« C\'est un roc !… c\'est un pic !… c\'est un cap ! … C\'est une péninsule ! » : quel procédé, et quel effet ?', 'une gradation : le nez grandit à chaque mot, et Cyrano se moque de lui-même avec brio', ['une litote : il dit moins pour suggérer plus', 'une antithèse : il oppose deux idées'], 'La <strong>gradation</strong> est comique : Cyrano montre qu\'il a bien plus d\'esprit que le vicomte.'],
  ],
  persanes: [
    PROBLEME('Comment Montesquieu se sert-il du regard d\'un étranger pour critiquer les Parisiens ?', 'Quelle est la ville natale de Rica ?', 'Pourquoi Rica change-t-il de tailleur ?', 'La problématique porte sur le <strong>procédé</strong> du regard étranger et sur la <strong>critique</strong>.'),
    PLAN('une lettre fictive ; la curiosité extravagante des Parisiens ; une critique de l\'apparence', 'Paris ; les Tuileries ; les spectacles', 'l\'arrivée ; le changement d\'habit ; le départ', 'Le premier plan mène du <strong>cadre</strong> à la <strong>critique</strong>.'),
    ['« Comment peut-on être Persan ? » : pourquoi cette question est-elle absurde ?', 'parce que les Parisiens jugent étrange tout ce qui n\'est pas comme eux', ['parce que Rica n\'est pas Persan', 'parce que la Perse n\'existe pas'], 'La question montre l\'esprit étroit des Parisiens : c\'est la <strong>satire</strong> des <strong>Lumières</strong>.'],
  ],
  jaccuse: [
    PROBLEME('Comment Zola transforme-t-il une lettre en arme pour la vérité ?', 'Qui est le président de la République ?', 'Dans quel journal travaille Zola ?', 'La problématique porte sur le <strong>but</strong> de la lettre et sur sa force.'),
    PLAN('alerter le président ; affirmer le devoir de dire la vérité ; accuser nommément', 'le président ; Dreyfus ; Esterhazy', 'le début ; le milieu ; la signature', 'Le plan suit la <strong>progression</strong> de l\'argumentation jusqu\'aux accusations.'),
    ['L\'expression « J\'accuse » revient au début de plusieurs phrases. Quel procédé, et quel effet ?', 'une anaphore : elle martèle les accusations et montre le courage de Zola', ['une comparaison : elle compare les coupables', 'une litote : elle atténue les accusations'], 'L\'<strong>anaphore</strong> donne au texte la force d\'un réquisitoire : le registre est <strong>polémique</strong>.'],
  ],
  misere: [
    PROBLEME('Comment Hugo cherche-t-il à convaincre les députés qu\'il faut agir contre la misère ?', 'En quelle année Hugo a-t-il fait ce discours ?', 'Qu\'est-ce que la lèpre ?', 'La problématique porte sur la <strong>stratégie argumentative</strong> d\'Hugo.'),
    PLAN('une thèse claire ; des exemples terribles ; l\'éloquence d\'un appel à agir', 'Paris ; les faubourgs ; Montfaucon', 'la souffrance ; la lèpre ; le choléra', 'Le plan suit l\'<strong>argumentation</strong> : thèse, exemples, appel.'),
    ['« je ne dis pas diminuer, amoindrir, limiter, circonscrire, je dis détruire » : quel est l\'effet de cette phrase ?', 'elle écarte les mots trop faibles pour imposer le verbe « détruire »', ['elle montre qu\'Hugo hésite', 'elle donne une définition de la misère'], 'La <strong>gradation</strong> de verbes rejetés met en valeur la <strong>thèse</strong> : détruire la misère.'],
  ],
  baudelaire: [
    PROBLEME('Pourquoi Baudelaire refuse-t-il que la photographie soit considérée comme un art ?', 'Qui a inventé la photographie ?', 'Combien coûtait une photographie ?', 'La problématique porte sur la <strong>thèse</strong> de Baudelaire.'),
    PLAN('la moquerie du public ; une condamnation violente ; le rôle de servante de la photographie', 'Daguerre ; Narcisse ; l\'astronome', 'la peinture ; la sculpture ; l\'imprimerie', 'Le plan suit l\'<strong>argumentation</strong> : critique, condamnation, thèse.'),
    ['« Credo », « Dieu vengeur », « Messie » : pourquoi Baudelaire emploie-t-il ces mots religieux ?', 'pour se moquer, avec ironie, d\'un public qui fait de la photographie une religion', ['parce qu\'il parle d\'un tableau religieux', 'pour féliciter Daguerre'], 'Ce <strong>champ lexical</strong> religieux est <strong>ironique</strong> : il ridiculise la foi naïve du public.'],
  ],
};
/* ============================================================
   MNEMOTEXTES v6 — LE CORPUS : uniquement des textes d'auteurs, dans le domaine public (demande de Stéphane, 8 déc. 2026)
   Six sortes de textes : récits, poèmes, théâtre, lettres, bandes dessinées, documentaires.
   Les extraits ont été recopiés sur Wikisource (texte vérifié) ; quand l'orthographe ancienne gênerait la lecture
   (« avoit », « étoit »), elle est modernisée, et la source le dit.
   Pour chaque texte :
     q       : les questions de lecture [question, bonne réponse, [deux mauvaises], explication]
     bilan   : le petit bilan de compréhension, avec les notions de lecture en jaune (<span class="terme">…</span>),
               que l'élève reprend ensuite à l'oral (« Je vais vous présenter ce texte : … »)
     suite   : { resume, texte } — ce qu'on propose d'écouter à la fin (la suite, ou un résumé puis la fin)
     imiter  : deux questions d'écriture « à la manière du modèle »
     bd      : pour une bande dessinée, la planche (img) et ses légendes, case par case (cases)
   ============================================================ */
const T_ = (s) => `<span class="terme">${s}</span>`;
const CORPUS = {
  /* ====================================== CE1 – CE2 ====================================== */
  ce: {
    recit: [
      { id: 'chatbotte', cite: ['pauvre lot', 'Le plus jeune fils n\'est pas content de sa part d\'héritage.', 'Pourquoi le plus jeune'], titre: 'Le Chat botté (le début)', source: 'Charles Perrault, <em>Contes</em>, 1697', img: 'Walter Crane-Cat02.jpg', leg: 'Le Chat botté, illustré par Walter Crane (vers 1874)',
        texte: `Un meunier ne laissa pour tous biens, à trois enfants qu'il avait, que son moulin, son âne et son chat. Les partages furent bientôt faits. L'aîné eut le moulin, le second eut l'âne, et le plus jeune n'eut que le chat.
Ce dernier ne pouvait se consoler d'avoir un si pauvre lot : « Mes frères, disait-il, pourront gagner leur vie honnêtement en se mettant ensemble ; pour moi, lorsque j'aurai mangé mon chat, et que je me serai fait un manchon de sa peau, il faudra que je meure de faim. »
Le Chat, qui entendait ce discours, mais qui n'en fit pas semblant, lui dit d'un air posé et sérieux : « Ne vous affligez point, mon maître ; vous n'avez qu'à me donner un sac et me faire faire une paire de bottes pour aller dans les broussailles, et vous verrez que vous n'êtes pas si mal partagé que vous croyez. »`,
        q: [
          ['Que laisse le meunier à ses trois enfants ?', 'un moulin, un âne et un chat', ['une maison et de l\'argent', 'un château et des chevaux'], 'Le texte le dit au début : « son moulin, son âne et son chat ».'],
          ['Qui reçoit le chat ?', 'le plus jeune fils', ['l\'aîné', 'le second'], '« Le plus jeune n\'eut que le chat. »'],
          ['Pourquoi le plus jeune fils est-il triste ?', 'il pense qu\'il va mourir de faim avec un simple chat', ['il n\'aime pas les chats', 'ses frères sont méchants'], 'Il pense qu\'un chat ne lui permettra pas de gagner sa vie : « il faudra que je meure de faim ».'],
          ['Que demande le Chat à son maître ?', 'un sac et une paire de bottes', ['un chapeau et une épée', 'à manger'], 'Il demande « un sac » et « une paire de bottes » : d\'où son nom, le Chat botté.'],
          ['Qu\'a d\'étonnant ce chat ?', 'il parle comme une personne', ['il est très gros', 'il sait voler'], 'Un chat qui parle et qui a des idées : c\'est le <strong>merveilleux</strong> du conte.'],
          ['Quels mots montrent que ce texte fait partie du genre des contes ?', 'un animal qui parle, un meunier et ses trois fils, un héritage', ['des chiffres et des explications', 'des vers qui riment'], 'Des personnages de conte (le meunier, les trois fils) et un animal qui parle : c\'est un <strong>conte</strong>.'],
          ['Quelle impression laisse le Chat ?', 'il est malin et rassurant', ['il est triste', 'il fait peur'], 'Il parle « d\'un air posé et sérieux » : on devine qu\'il a un plan. On a envie de connaître la suite !'],
        ],
        bilan: `Ce texte est le début d'un ${T_('conte')} écrit par ${T_('Charles Perrault')}. Les ${T_('personnages')} sont un meunier, ses trois fils et un chat. Au début, le plus jeune fils n'hérite que du chat et croit qu'il va mourir de faim. Mais le Chat ${T_('parle')} : il demande un sac et des bottes, et promet d'aider son maître. Un animal qui parle, c'est le ${T_('merveilleux')} du conte.`,
        suite: { resume: 'Dans la suite, le Chat attrape des lapins et des perdrix et les offre au roi, de la part de son maître, qu\'il appelle « le marquis de Carabas ». Écoute comment le Chat se rend chez le roi.', texte: `Lorsque le Chat eut ce qu'il avait demandé, il se botta bravement, et, mettant son sac à son cou, il en prit les cordons avec ses deux pattes de devant, et s'en alla dans une garenne où il y avait grand nombre de lapins. Il mit du son et des lasserons dans son sac, et s'étendant comme s'il eût été mort, il attendit que quelque jeune lapin, peu instruit encore des ruses de ce monde, vînt se fourrer dans son sac pour manger ce qu'il y avait mis.` },
        imiter: [
          ['Quelle phrase continue le conte dans le style de Perrault ?', 'Le Chat se botta bravement, et s\'en alla dans une garenne où il y avait grand nombre de lapins.', ['Le Chat prit le bus pour aller au supermarché.', 'Le chat est un animal domestique.'], 'On garde le <strong>passé simple</strong> et le ton du conte. (C\'est d\'ailleurs la vraie suite.)'],
          ['Tu inventes un autre conte sur le même modèle. Quel début choisis-tu ?', 'Un fermier ne laissa à ses trois filles que sa vache, sa chèvre et son coq.', ['Hier, j\'ai vu une vache dans un pré.', 'La vache donne du lait.'], 'Même <strong>situation de départ</strong> : un héritage partagé entre trois enfants, dont un animal.'],
        ] },
      { id: 'claudine', titre: 'Où sont les enfants ?', source: 'Colette, <em>La Maison de Claudine</em>, 1922', img: 'Mary Cassatt - Children in a Garden (The Nurse) - Google Art Project.jpg', leg: 'Enfants dans un jardin, peint par Mary Cassatt en 1878',
        texte: `Il arrivait qu'un livre, ouvert sur le dallage de la terrasse ou sur l'herbe, une corde à sauter serpentant dans une allée, ou un minuscule jardin bordé de cailloux, planté de têtes de fleurs, révélassent autrefois la présence des enfants. Mais ces signes ne s'accompagnaient presque jamais du cri, du rire enfantins.
C'est alors que paraissait, sous l'arceau de fer ancien que la glycine versait à gauche, ma mère, ronde et petite. Elle scrutait la verdure massive, levait la tête et jetait par les airs son appel : « Les enfants ! Où sont les enfants ? »
Où ? nulle part. L'appel traversait le jardin, heurtait le grand mur de la remise à foin, et revenait, en écho très faible et comme épuisé : « Hou… enfants… »
Nulle part. Cependant au-dessus d'elle, parmi le feuillage du noyer, brillait le visage triangulaire et penché d'un enfant allongé, comme un matou, sur une grosse branche, et qui se taisait.`,
        q: [
          ['Qui raconte cette histoire ?', 'une des enfants, devenue grande', ['la mère', 'un chat'], 'Elle dit « <strong>ma</strong> mère » : la narratrice est une des enfants. C\'est Colette elle-même, qui se souvient de son enfance.'],
          ['Quels objets montrent que des enfants jouent dans le jardin ?', 'un livre, une corde à sauter, un petit jardin de cailloux', ['des voitures et un ballon', 'une poupée et un vélo'], 'Le texte cite « un livre », « une corde à sauter », « un minuscule jardin bordé de cailloux ».'],
          ['Que crie la mère ?', '« Les enfants ! Où sont les enfants ? »', ['« À table ! »', '« Au secours ! »'], 'Elle « jetait par les airs son appel : Les enfants ! Où sont les enfants ? ».'],
          ['Qu\'est-ce qu\'un écho ?', 'un son qui revient après avoir heurté un mur', ['un cri d\'oiseau', 'une réponse des enfants'], 'L\'appel « heurtait le grand mur » et « revenait » : c\'est un <strong>écho</strong>. Seul l\'écho répond : « Hou… enfants… »'],
          ['Où se cache l\'enfant ?', 'dans le noyer, sur une grosse branche', ['dans la maison', 'derrière la remise'], '« Parmi le feuillage du noyer », sur une grosse branche.'],
          ['« Allongé, comme un matou » : de quelle figure de style s\'agit-il ?', 'une comparaison', ['une rime', 'une question'], 'Le mot « <strong>comme</strong> » compare l\'enfant à un matou, un gros chat : c\'est une <strong>comparaison</strong>.'],
          ['À quel genre de textes appartient ce texte ?', 'un récit de souvenirs d\'enfance', ['un conte de fées', 'un documentaire'], 'Colette raconte des choses qu\'elle a vécues, enfant : ce sont des <strong>souvenirs</strong>, un récit vrai.'],
        ],
        bilan: `Ce texte est un ${T_('récit')} de ${T_('souvenirs')} écrit par ${T_('Colette')}. La ${T_('narratrice')} se souvient de son enfance, dans la grande maison de famille. La mère cherche ses enfants dans le jardin et crie : « Où sont les enfants ? ». Seul l'${T_('écho')} répond, car les enfants se cachent et se taisent, comme l'enfant allongé dans le noyer, « ${T_('comme')} un matou ».`,
        suite: { texte: `Une mère moins myope eût-elle deviné, dans les révérences précipitées qu'échangeaient les cimes jumelles des deux sapins, une impulsion étrangère à celle des brusques bourrasques d'octobre… Et dans la lucarne carrée, au-dessous de la poulie à fourrage, n'eût-elle pas aperçu, en clignant les yeux, ces deux taches pâles dans le foin : le visage d'un jeune garçon et son livre ? Mais elle avait renoncé à nous découvrir, et désespéré de nous atteindre.` },
        imiter: [
          ['Quelle phrase imite la comparaison « allongé, comme un matou » ?', 'Ma sœur dormait dans le foin, roulée en boule comme un chaton.', ['Ma sœur dormait dans le foin.', 'Le foin est de l\'herbe séchée.'], 'Une attitude d\'enfant comparée à celle d\'un animal, avec « <strong>comme</strong> ».'],
          ['Tu racontes un souvenir d\'enfance à la manière de Colette. Quel début choisis-tu ?', 'Le dimanche, ma grand-mère nous appelait du haut de l\'escalier, et nous ne répondions jamais.', ['Il était une fois une sorcière.', 'Le dimanche est le septième jour de la semaine.'], 'Un <strong>souvenir</strong> raconté à la première personne, avec un détail de la vie de famille.'],
        ] },
    ],
    poesie: [
      { from: ['ce', 'Le Corbeau et le Renard'], img: 'Fables-02-corbeau.jpg', leg: 'Le Corbeau et le Renard, illustré par Benjamin Rabier (1906)',
        bilan: `Ce texte est une ${T_('fable')} écrite en ${T_('vers')} par ${T_('Jean de La Fontaine')}. Il y a deux ${T_('personnages')} : le Corbeau, qui tient un fromage, et le Renard. Le Renard ${T_('flatte')} le Corbeau ; le Corbeau ouvre le bec pour chanter et laisse tomber le fromage. La ${T_('morale')} : tout flatteur vit aux dépens de celui qui l'écoute.` },
      { recite: 'cigale', img: 'Fables-01-cigale.jpg', leg: 'La Cigale et la Fourmi, illustrées par Benjamin Rabier (1906)',
        bilan: `Ce texte est une ${T_('fable')} en ${T_('vers')} de ${T_('Jean de La Fontaine')}. Les deux ${T_('personnages')} sont la Cigale et la Fourmi. La Cigale a chanté tout l'été ; l'hiver venu, elle n'a plus rien à manger et demande à la Fourmi de lui prêter du grain. La Fourmi refuse et se moque d'elle : « Eh bien ! dansez maintenant. » La ${T_('morale')} n'est pas écrite : c'est au lecteur de la trouver.`,
        suite: { resume: 'Sais-tu que le savant Jean-Henri Fabre s\'est moqué de cette fable ? Il dit que les cigales ne vivent plus en hiver, et qu\'elles ne mangent ni grain, ni mouche, ni vermisseau. Tu le liras en CM, dans les documentaires.' } },
      { recite: 'grenouille', img: 'Fables-04-grenouill&boeuf.jpg', leg: 'La Grenouille et le Bœuf, illustrés par Benjamin Rabier (1906)',
        bilan: `Ce texte est une ${T_('fable')} en ${T_('vers')} de ${T_('Jean de La Fontaine')}. Une Grenouille ${T_('envieuse')} veut devenir aussi grosse qu'un Bœuf ; elle se gonfle tant qu'elle éclate. La ${T_('morale')} : beaucoup de gens veulent imiter les plus grands qu'eux, et cela finit mal.` },
    ],
    theatre: [
      { id: 'diner', titre: 'Le dîner est en retard', source: 'Colette, <em>Dialogues de bêtes</em>, 1904', theatre: true, img: 'French bulldog head, Josselin 01.jpg', leg: 'Un bouledogue français, comme Toby-Chien',
        texte: SCENE(`
<em>Un salon à la campagne. La fin d'une journée d'été. Kiki-la-Doucette, le chat, et Toby-Chien, le chien, dorment d'un somme peu convaincu.</em>
KIKI-LA-DOUCETTE, <em>hautain</em>. — Tu ronfles.
TOBY-CHIEN, <em>qui ne dormait pas pour de vrai</em>. — Non, c'est toi.
KIKI-LA-DOUCETTE. — Pas du tout. Moi, je fais ronron.
TOBY-CHIEN. — C'est la même chose.
KIKI-LA-DOUCETTE, <em>dédaignant la discussion</em>. — Dieu merci ! non. <em>(Un silence.)</em> J'ai faim. On n'entend pas remuer les assiettes à côté. Est-ce qu'il n'est pas l'heure de dîner ?
TOBY-CHIEN, <em>il se lève et étire longuement ses pattes de devant</em>. — Je ne sais pas. J'ai faim.
KIKI-LA-DOUCETTE. — Où est-Elle ? Comment n'es-tu pas dans ses jupes ?
TOBY-CHIEN, <em>embarrassé</em>. — Elle est dans le jardin, je crois ; Elle ramasse des mirabelles.
KIKI-LA-DOUCETTE. — Elle t'a grondé, je parie… Qu'est-ce que tu as fait encore ?
TOBY-CHIEN, <em>gêné</em>. — Elle m'a dit de retourner au salon, parce que… parce que je mangeais aussi des mirabelles.`),
        q: [
          ['Qui sont Kiki-la-Doucette et Toby-Chien ?', 'un chat et un chien', ['deux enfants', 'deux chats'], 'Les noms le disent : Kiki est le chat (il fait ronron), Toby est le chien.'],
          ['De quoi se disputent-ils au début ?', 'pour savoir qui ronfle', ['pour une balle', 'pour une place sur le canapé'], '« Tu ronfles. — Non, c\'est toi. » Chacun accuse l\'autre.'],
          ['Pourquoi ont-ils faim et s\'inquiètent-ils ?', 'le dîner est en retard', ['ils sont malades', 'ils n\'aiment pas leur repas'], 'Le titre le dit : <strong>le dîner est en retard</strong>. On n\'entend pas les assiettes.'],
          ['Qui est « Elle », avec une majuscule ?', 'leur maîtresse', ['une chatte', 'la cuisinière'], 'Elle, c\'est la <strong>maîtresse</strong> des bêtes. La majuscule montre combien elle est importante pour eux.'],
          ['Pourquoi Toby a-t-il été grondé ?', 'il mangeait des mirabelles', ['il a cassé une assiette', 'il a mordu le chat'], '« Je mangeais aussi des mirabelles » : un chien gourmand de fruits !'],
          ['À quoi servent les mots en italique, comme « hautain » ou « gêné » ?', 'à dire comment le personnage parle ou ce qu\'il fait', ['à donner le titre', 'à dire ce que pense l\'auteur'], 'Ce sont les <strong>didascalies</strong> : elles disent le ton et les gestes.'],
          ['À quel genre de textes appartient ce texte ?', 'un dialogue de théâtre', ['un documentaire sur les animaux', 'un poème'], 'Le nom de celui qui parle, un tiret, sa réplique : on le lit comme une <strong>scène de théâtre</strong>.'],
        ],
        bilan: `Ce texte est un ${T_('dialogue')}, écrit comme une ${T_('scène de théâtre')}, par ${T_('Colette')}. Les deux ${T_('personnages')} sont des animaux : Kiki-la-Doucette, le chat, et Toby-Chien, le chien. Ils se disputent pour savoir qui ronfle, puis s'inquiètent : le dîner est en retard. Les ${T_('didascalies')}, en italique, disent leurs gestes et leur ton. La scène est ${T_('comique')}.`,
        suite: { texte: `KIKI-LA-DOUCETTE. — C'est bien fait ! Tu as des goûts ignobles, — des goûts d'homme.
TOBY-CHIEN, froissé. — Dis donc, je ne mange pas du poisson gâté, moi !` },
        imiter: [
          ['Quelle réplique de Kiki garde son caractère hautain ?', 'KIKI-LA-DOUCETTE. — Un chat ne ronfle jamais. Un chat médite.', ['KIKI-LA-DOUCETTE. — Pardon, Toby, tu as raison.', 'KIKI-LA-DOUCETTE. — Le chat est un félin.'], 'Kiki est <strong>fier</strong> et méprisant : il se croit au-dessus du chien.'],
          ['Quelle didascalie convient quand la maîtresse arrive enfin ?', 'Elle entre, un panier de mirabelles à la main. Les deux bêtes se précipitent.', ['Elle dit : « Voilà le dîner ! »', 'Il était une fois une maîtresse.'], 'Une <strong>didascalie</strong> décrit ce qu\'on voit : les entrées, les gestes.'],
        ] },
      { id: 'malade', titre: 'Le Malade imaginaire (acte I, scènes 1 et 2)', source: 'Molière, <em>Le Malade imaginaire</em>, 1673 (extrait, avec des coupures […])', theatre: true, img: 'Honoré Daumier - The Hypochondriac (Le Malade imaginaire) - BF75 - Barnes Foundation.jpg', leg: 'Le Malade imaginaire, peint par Honoré Daumier (Barnes Foundation)',
        texte: SCENE(`
<em>Argan, qui se croit toujours malade, est seul dans sa chambre. Il appelle sa servante, Toinette.</em>
ARGAN. — Il n'y a personne. J'ai beau dire : on me laisse toujours seul. <em>(Après avoir sonné une sonnette qui est sur la table.)</em> Ils n'entendent point, et ma sonnette ne fait pas assez de bruit. Drelin, drelin, drelin. Point d'affaire. Drelin, drelin, drelin. Ils sont sourds… Toinette. Drelin, drelin, drelin. Tout comme si je ne sonnais point. […] Drelin, drelin, drelin. Ah ! mon Dieu ! Ils me laisseront ici mourir. Drelin, drelin, drelin.
TOINETTE, <em>en entrant</em>. — On y va.
ARGAN. — Ah ! […]
TOINETTE, <em>faisant semblant de s'être cogné la tête</em>. — Diantre soit fait de votre impatience ! Vous pressez si fort les personnes, que je me suis donné un grand coup de la tête contre la carne d'un volet.
ARGAN, <em>en colère</em>. — Ah ! traîtresse !…
TOINETTE, <em>interrompant Argan</em>. — Ah !
ARGAN. — Il y a…
TOINETTE. — Ah !
ARGAN. — Il y a une heure…
TOINETTE. — Ah !
ARGAN. — Tu m'as laissé…
TOINETTE. — Ah !`),
        q: [
          ['Qui appelle, et qui doit venir ?', 'Argan appelle sa servante Toinette', ['Toinette appelle son maître', 'Argan appelle le médecin'], 'Argan sonne et appelle « Toinette », sa <strong>servante</strong>.'],
          ['Que veut dire « Drelin, drelin, drelin » ?', 'c\'est le bruit de la sonnette', ['c\'est un chant', 'c\'est le nom de la servante'], 'C\'est une <strong>onomatopée</strong> : un mot qui imite un bruit, ici celui de la sonnette.'],
          ['Pourquoi Toinette fait-elle semblant de s\'être cogné la tête ?', 'pour qu\'Argan ne puisse pas la gronder', ['parce qu\'elle a vraiment mal', 'pour aller chez le médecin'], 'Elle prend les devants : c\'est lui qui l\'a pressée ! La didascalie dit qu\'elle « fait <strong>semblant</strong> ».'],
          ['Pourquoi Toinette répète-t-elle « Ah ! » ?', 'pour couper la parole à Argan et l\'empêcher de la gronder', ['parce qu\'elle a peur', 'parce qu\'elle chante'], 'À chaque fois qu\'Argan commence, elle l\'<strong>interrompt</strong> : il ne peut jamais finir sa phrase.'],
          ['Argan est-il vraiment en train de mourir ?', 'non, il exagère', ['oui, il est très malade', 'on ne sait pas'], 'Il croit qu\'on le laissera « mourir » parce qu\'on ne vient pas assez vite : il <strong>exagère</strong>. C\'est un malade… imaginaire !'],
          ['Que signifient les crochets […] dans le texte ?', 'qu\'un passage a été coupé', ['qu\'on ne sait pas lire ce mot', 'que le personnage se tait'], 'Les <strong>crochets</strong> […] montrent qu\'on a enlevé un morceau du texte original.'],
          ['À quel genre de textes appartient ce texte ?', 'une comédie, pièce de théâtre qui fait rire', ['une tragédie', 'un conte'], 'Molière a écrit des <strong>comédies</strong>. Ici, on rit des répétitions et de la ruse de la servante.'],
        ],
        bilan: `Ce texte est un extrait d'une ${T_('comédie')} de ${T_('Molière')}, Le Malade imaginaire. Les deux ${T_('personnages')} sont Argan, qui se croit toujours malade, et sa ${T_('servante')} Toinette. Argan sonne pour appeler Toinette : « Drelin, drelin », une ${T_('onomatopée')}. Quand il veut la gronder, elle fait semblant de s'être cogné la tête et l'${T_('interrompt')} sans cesse : c'est le ${T_('comique de répétition')}.`,
        suite: { texte: `ARGAN. — Tais-toi donc, coquine, que je te querelle.
TOINETTE. — Çamon, ma foi, j'en suis d'avis, après ce que je me suis fait.
ARGAN. — Tu m'as fait égosiller, carogne.
TOINETTE. — Et vous m'avez fait, vous, casser la tête : l'un vaut bien l'autre. Quitte à quitte, si vous voulez.
ARGAN. — Quoi ! coquine…
TOINETTE. — Si vous querellez, je pleurerai.` },
        imiter: [
          ['Quelle réplique de Toinette continue le jeu de la scène ?', 'TOINETTE. — Ah ! ma pauvre tête !', ['TOINETTE. — Pardon, monsieur, je vous écoute.', 'TOINETTE. — La sonnette est sur la table.'], 'Toinette continue de se plaindre pour <strong>couper la parole</strong> à son maître.'],
          ['Tu écris une scène sur le même modèle : un enfant appelle sa mère qui ne vient pas. Quelle réplique choisis-tu ?', 'LOUIS. — Maman ! Maman ! Toc, toc, toc. Personne. Maman ! Toc, toc, toc.', ['LOUIS. — Maman est partie au marché.', 'Il était une fois Louis.'], 'On garde l\'<strong>onomatopée</strong> répétée (toc, toc, toc), comme « drelin, drelin ».'],
        ] },
    ],
    lettre: [
      { id: 'sophie', titre: 'À ma petite-fille Élisabeth', source: 'Comtesse de Ségur, <em>Les Malheurs de Sophie</em>, 1858 (la lettre au début du livre)', img: 'Léopoldine au Livre d\'Heures, 768.jpg', leg: 'Une petite fille qui lit, peinte par Auguste de Châtillon en 1835',
        texte: `À ma petite-fille Élisabeth Fresneau
Chère enfant, tu me dis souvent : Oh ! grand'mère, que je vous aime ! vous êtes si bonne ! Grand'mère n'a pas toujours été bonne, et il y a bien des enfants qui ont été méchants comme elle et qui se sont corrigés comme elle.
Voici des histoires vraies d'une petite fille que grand'mère a beaucoup connue dans son enfance ; elle était colère, elle est devenue douce ; elle était gourmande, elle est devenue sobre ; elle était menteuse, elle est devenue sincère ; elle était voleuse, elle est devenue honnête ; enfin, elle était méchante, elle est devenue bonne. Grand'mère a tâché de faire de même. Faites comme elle, mes chers petits enfants ; cela vous sera facile, à vous qui n'avez pas tous les défauts de Sophie.
Comtesse de Ségur, née Rostopchine.`,
        q: [
          ['Qui écrit cette lettre ?', 'une grand-mère, la comtesse de Ségur', ['une petite fille', 'Sophie'], 'La lettre est signée : « <strong>Comtesse de Ségur</strong> ». Elle parle d\'elle-même en disant « grand\'mère ».'],
          ['À qui est-elle adressée ?', 'à sa petite-fille Élisabeth', ['à Sophie', 'à sa fille'], 'Le début le dit : « À ma petite-fille Élisabeth Fresneau ». C\'est le <strong>destinataire</strong>.'],
          ['Quels défauts avait la petite fille de l\'histoire ?', 'elle était colère, gourmande, menteuse', ['elle était timide et paresseuse', 'elle était triste'], '« Elle était colère… gourmande… menteuse… voleuse… méchante. »'],
          ['Qu\'est devenue la petite fille en grandissant ?', 'douce, sobre, sincère, honnête et bonne', ['encore plus méchante', 'très riche'], 'Chaque défaut est corrigé : elle est devenue <strong>bonne</strong>.'],
          ['Qui est en réalité cette petite fille de l\'histoire ?', 'Sophie, c\'est la grand-mère elle-même quand elle était petite', ['Élisabeth', 'une amie de la grand-mère'], '« Grand\'mère n\'a pas toujours été bonne » : la comtesse de Ségur se cache derrière Sophie.'],
          ['Que conseille la grand-mère à ses petits-enfants ?', 'de se corriger de leurs défauts', ['de ne jamais lire', 'de partir en voyage'], '« Faites comme elle » : corrigez-vous, comme Sophie.'],
          ['À quel genre de textes appartient ce texte ?', 'une lettre', ['un poème', 'une pièce de théâtre'], 'Un <strong>destinataire</strong> (« À ma petite-fille »), une formule (« Chère enfant »), une <strong>signature</strong> : c\'est une lettre.'],
        ],
        bilan: `Ce texte est une ${T_('lettre')} écrite par la ${T_('comtesse de Ségur')} à sa petite-fille Élisabeth : c'est le ${T_('destinataire')}. Elle présente son livre, Les Malheurs de Sophie : l'histoire vraie d'une petite fille pleine de défauts, qui s'est corrigée. On devine que Sophie, c'est la grand-mère quand elle était petite. La lettre finit par une ${T_('signature')}.`,
        imiter: [
          ['Tu écris une lettre à ton grand-père. Quel début choisis-tu ?', 'Cher grand-père, tu me demandes souvent ce que je fais à l\'école.', ['Il était une fois un grand-père.', 'Le grand-père est le père du père.'], 'Une lettre commence par une <strong>formule d\'appel</strong> au destinataire : « Cher grand-père ».'],
          ['Quelle phrase imite l\'énumération « elle était colère, elle est devenue douce » ?', 'Il était bavard, il est devenu attentif ; il était paresseux, il est devenu courageux.', ['Il était bavard et paresseux.', 'Il est très gentil.'], 'Même <strong>construction répétée</strong> : un défaut, puis la qualité qui le remplace.'],
        ] },
      { id: 'hugo-amiens', titre: 'À Léopoldine', source: 'Victor Hugo, lettre à sa fille Léopoldine, Amiens, 3 août 1835 (<em>Correspondance</em>)', img: 'Léopoldine au Livre d\'Heures, 768.jpg', leg: 'Léopoldine Hugo, peinte par Auguste de Châtillon en 1835',
        texte: `Je t'écris sur de bien vilain papier, ma Didine, mais je voudrais y mettre tant de jolies choses que ce vilain papier devînt charmant pour toi.
J'espère que tu as été bien sage, bien douce, bien tranquille, bien bonne avec ta mère qui est si bonne.
En attendant que je te revoie, il faut que tu me remplaces près d'elle, et que tu lui tiennes lieu aussi de tous les autres chers petits enfants qui sont tristes à Paris, pendant que tu es heureuse à Angers.
Quand tu les reverras, tu embrasseras pour moi Charlot sur ses deux bonnes joues, Toto sur le front et Dédé sur sa jolie petite bouche. Je t'aime bien, ma Didine.
Ton petit papa,
V.`,
        q: [
          ['Qui écrit cette lettre, et à qui ?', 'Victor Hugo, à sa fille Léopoldine', ['Léopoldine, à son père', 'Victor Hugo, à sa femme'], 'Il signe « Ton petit papa » ; il écrit à « ma Didine », le petit nom de sa fille <strong>Léopoldine</strong>.'],
          ['Que pense Victor Hugo de son papier ?', 'qu\'il est vilain', ['qu\'il est très beau', 'qu\'il est trop petit'], '« Je t\'écris sur de bien vilain papier » ; mais il veut le rendre « charmant » avec de jolies choses.'],
          ['Que demande-t-il à sa fille ?', 'd\'être sage et de remplacer son père auprès de sa mère', ['de lui écrire un poème', 'de rentrer à Paris'], '« Il faut que tu me remplaces près d\'elle. »'],
          ['Qui sont Charlot, Toto et Dédé ?', 'les frères et la sœur de Léopoldine', ['des chiens', 'des amis de Victor Hugo'], 'Ce sont les autres enfants de Victor Hugo, appelés par leurs petits noms.'],
          ['Que montrent les petits noms, comme « Didine » ?', 'la tendresse du père', ['la colère du père', 'que le père a oublié les vrais noms'], 'On donne des petits noms à ceux qu\'on <strong>aime</strong>.'],
          ['Où se trouve Léopoldine pendant ce temps ?', 'à Angers', ['à Paris', 'à Amiens'], '« Pendant que tu es heureuse à <strong>Angers</strong>. » Le père, lui, écrit d\'Amiens.'],
          ['À quel genre de textes appartient ce texte ?', 'une lettre', ['un conte', 'un documentaire'], 'Un père écrit à sa fille, avec un lieu, une date et une <strong>signature</strong> : c\'est une lettre.'],
        ],
        bilan: `Ce texte est une ${T_('lettre')} de ${T_('Victor Hugo')} à sa fille Léopoldine, qu'il appelle « ma Didine ». Le père est en voyage, à Amiens ; sa fille est à Angers. Il lui demande d'être sage, de le remplacer auprès de sa mère et d'embrasser ses frères et sa sœur. Les ${T_('petits noms')} montrent la ${T_('tendresse')} du père. La lettre finit par une ${T_('signature')} : « Ton petit papa ».`,
        imiter: [
          ['Quelle formule de fin imite celle de Victor Hugo ?', 'Je t\'embrasse fort, mon Lulu. Ta grande sœur, Inès.', ['Fin.', 'Veuillez agréer, monsieur, mes salutations distinguées.'], 'Une lettre à un proche finit par une <strong>formule affectueuse</strong> et une <strong>signature</strong>.'],
          ['Quelle phrase imite « tu embrasseras pour moi Charlot sur ses deux bonnes joues » ?', 'Tu caresseras pour moi le chat sur sa petite tête.', ['Le chat a une petite tête.', 'Embrasse tout le monde.'], 'Même <strong>construction</strong> : « tu… pour moi… sur… », avec un détail tendre.'],
        ] },
      { id: 'hugo-treport', titre: 'Du Tréport, à Léopoldine', source: 'Victor Hugo, lettre à sa fille Léopoldine, Le Tréport, 6 août 1835 (<em>Correspondance</em>)', img: 'Léopoldine au Livre d\'Heures, 768.jpg', leg: 'Léopoldine Hugo, peinte par Auguste de Châtillon en 1835',
        texte: `Du Tréport, 6 août 1835.
Merci de ta bonne petite lettre, ma Poupée ; je serai bien heureux le jour où je t'en remercierai sur tes deux joues.
Je suis au bord de la mer, c'est bien beau ; mais si tu étais dessus avec ta mère et les autres petits, cela me paraîtrait bien laid.
Je suis charmé de l'histoire des vaches qui ont donné à boire à ton grand-papa. Je te dirais bien de les embrasser de ma part, mais tu ne les as plus là sous la main.
Adieu, à bientôt, ma Didinette ; écris-moi, et dis à ta maman qu'elle te donne un baiser et la somme de dix sous.
Ton petit papa,
V.`,
        q: [
          ['D\'où Victor Hugo écrit-il ?', 'du Tréport, au bord de la mer', ['de Paris', 'd\'Angers'], 'Le lieu est écrit en haut : « Du <strong>Tréport</strong> ». Il dit : « Je suis au bord de la mer ».'],
          ['À quoi Victor Hugo répond-il ?', 'à une lettre de sa fille', ['à un journal', 'à une invitation'], '« Merci de ta bonne petite lettre » : il <strong>répond</strong> à sa fille.'],
          ['Pourquoi la mer lui paraîtrait-elle laide ?', 'c\'est une plaisanterie : il veut dire qu\'elle serait encore plus belle avec sa famille', ['parce qu\'il pleut', 'parce qu\'il n\'aime pas la mer'], 'C\'est une façon tendre et drôle de dire que sa famille lui manque.'],
          ['Quelle histoire a raconté Léopoldine ?', 'des vaches qui ont donné à boire au grand-père', ['un voyage en bateau', 'une chute de cheval'], '« L\'histoire des vaches qui ont donné à boire à ton grand-papa. »'],
          ['Qu\'est-ce que Léopoldine doit recevoir de sa maman ?', 'un baiser et dix sous', ['un livre', 'une poupée'], '« Dis à ta maman qu\'elle te donne un baiser et la somme de dix sous. »'],
          ['« Ma Poupée », « ma Didinette » : comment appelle-t-on ces mots ?', 'des petits noms affectueux', ['des injures', 'des noms de lieux'], 'Ce sont des <strong>mots affectueux</strong>, pour dire la tendresse.'],
          ['À quel genre de textes appartient ce texte ?', 'une lettre', ['un poème', 'un récit d\'aventure'], 'Une date, un lieu, un destinataire, une signature : c\'est une <strong>lettre</strong>.'],
        ],
        bilan: `Ce texte est une ${T_('lettre')} de ${T_('Victor Hugo')} à sa fille Léopoldine. Il écrit du Tréport, au bord de la mer, et ${T_('répond')} à une lettre de sa fille. Il plaisante avec tendresse : la mer lui paraîtrait laide si sa famille n'était pas là. Les ${T_('mots affectueux')} (« ma Poupée », « ma Didinette ») et la ${T_('signature')} « Ton petit papa » montrent son amour.`,
        imiter: [
          ['Quelle phrase commence une lettre de réponse, comme celle de Victor Hugo ?', 'Merci de ta jolie carte, mon petit frère ; elle m\'a fait bien plaisir.', ['Bonjour.', 'Je vais te raconter une histoire.'], 'On <strong>remercie</strong> d\'abord pour la lettre reçue.'],
          ['Tu racontes tes vacances dans une lettre. Quelle phrase choisis-tu ?', 'Je suis à la montagne, c\'est bien beau ; mais sans toi, cela me paraît moins beau.', ['La montagne est un relief élevé.', 'Il était une fois une montagne.'], 'On dit <strong>où l\'on est</strong>, et on montre que le destinataire nous manque.'],
        ] },
    ],
    bd: [
      { id: 'gourmands', titre: 'Ingéniosité de deux jeunes gourmands', source: 'Benjamin Rabier, image d\'Épinal (Imagerie Pellerin, n° 220), 1897', bd: true,
        img: "Série aux armes d'Epinal. N° 220, Histoires & scènes humoristiques, contes moraux, merveilleux. Ingéniosité de deux jeunes gourmands - estampe - Benjamin Rabier - btv1b6938947p.jpg",
        leg: 'Une planche de Benjamin Rabier, en huit cases, imprimée à Épinal',
        cases: [
          `Voyez ces deux gamins : l'un d'eux, par pénitence, / Vient d'être mis sous clef, et son nom est Hurlu ; / L'autre qui, muni d'une arbalète, s'avance, / Le croiriez-vous ? Eh ! bien, on l'appelle Berlu.`,
          `Juste au-dessous d'Hurlu, sur un bord de fenêtre, / Trop bas pour l'un, trop haut pour l'autre, un beau gâteau / S'étale sous les yeux des gourmands et fait naître / Mille projets divers dans leur petit cerveau.`,
          `Auprès de la brioche, Hurlu soudain avise / Un soufflet tout gonflé reposant sur l'appui : / « J'ai trouvé ! » clame-t-il, et bien vite il le vise / Avec le pot de fleurs placé tout près de lui.`,
          `Bien touché ! Brusquement comprimé par le vase, / Le soufflet a produit un courant d'air si grand / Que, soulevant soudain le gâteau sur sa base, / Il le lance tout droit vers Berlu qui l'attend.`,
          `De l'objet convoité Berlu propriétaire / Le contemple d'abord d'un air épanoui ; / Mais il en faut pourtant faire part au confrère, / Et là vous allez voir qu'il est malin aussi.`,
          `Il le partage en deux, arme son arbalète, / Puis, en guise de flèche, en dispose un morceau / Sur la corde tendue, et voilà qu'il s'apprête / À décocher ce trait d'un genre tout nouveau.`,
          `Bien visé ! Bien visé ! C'est un tireur habile, / N'est-ce pas, mes enfants, que notre ami Berlu ! / Vous voyez en effet son friand projectile / Arriver là-haut juste entre les mains d'Hurlu.`,
          `Et les voilà contents, Hurlu, Berlu, deux diables / Dont, vous en conviendrez, l'ingéniosité, / Tout en leur procurant un festin délectable, / Méritait de passer à la postérité.`,
        ],
        q: [
          ['Combien cette planche compte-t-elle de cases ?', 'huit', ['quatre', 'douze'], 'Deux rangées de quatre images : <strong>huit cases</strong>. Chaque image d\'une bande dessinée s\'appelle une <strong>case</strong> (ou une vignette).'],
          ['Comment s\'appellent les deux gamins ?', 'Hurlu et Berlu', ['Pierre et Paul', 'Toto et Titi'], 'Case 1 : Hurlu est enfermé, Berlu a une arbalète.'],
          ['Pourquoi Hurlu est-il enfermé dans sa chambre ?', 'il est puni', ['il est malade', 'il dort'], '« Par pénitence » : il est <strong>puni</strong>, « mis sous clef ».'],
          ['Où se trouve le gâteau au début ?', 'sur le bord d\'une fenêtre, entre les deux garçons', ['dans la cuisine', 'dans les mains de Berlu'], 'Case 2 : « trop bas pour l\'un, trop haut pour l\'autre ».'],
          ['Comment le gâteau arrive-t-il jusqu\'à Berlu ?', 'Hurlu fait tomber un pot de fleurs sur un soufflet, qui souffle le gâteau', ['un oiseau l\'apporte', 'Berlu grimpe au mur'], 'Cases 3 et 4 : le pot écrase le soufflet, le courant d\'air <strong>lance</strong> le gâteau.'],
          ['Comment Berlu partage-t-il le gâteau ?', 'il en tire un morceau à Hurlu avec son arbalète', ['il le mange tout seul', 'il le jette par terre'], 'Cases 6 et 7 : le morceau de gâteau sert de <strong>flèche</strong> !'],
          ['Comment s\'appelle le texte écrit sous chaque case ?', 'une légende', ['une bulle', 'un titre'], 'Ici, le texte est <strong>sous</strong> l\'image : c\'est une <strong>légende</strong>. Les bulles, au-dessus des personnages, viendront plus tard.'],
          ['Quelle impression laisse cette histoire ?', 'elle est drôle et ingénieuse', ['elle est triste', 'elle fait peur'], 'Les ruses des deux gourmands font <strong>rire</strong> : c\'est une histoire <strong>comique</strong>.'],
        ],
        bilan: `Ce texte est une ${T_('histoire en images')}, l'ancêtre de la ${T_('bande dessinée')}, dessinée par ${T_('Benjamin Rabier')} en 1897. Elle compte huit ${T_('cases')}, avec une ${T_('légende')} en vers sous chaque image. Deux gamins gourmands, Hurlu, puni dans sa chambre, et Berlu, avec son arbalète, inventent des ruses pour attraper et partager un gâteau. L'histoire est ${T_('comique')}.`,
        imiter: [
          ['Tu ajoutes une neuvième case. Quelle légende garde le style des autres ?', 'Mais voici que la mère, entendant ce tapage, / Accourt : « Qui m\'a volé mon gâteau du dimanche ? »', ['Fin de l\'histoire.', 'Le gâteau était au chocolat.'], 'Les légendes sont en <strong>vers</strong>, avec des rimes, et la suite de l\'histoire.'],
          ['Quelle bulle pourrait dire Hurlu, à la case 3, si c\'était une bande dessinée moderne ?', '« J\'ai trouvé ! »', ['« Il le contemple d\'un air épanoui. »', '« Hurlu est puni. »'], 'Une <strong>bulle</strong> contient les paroles du personnage. La légende, elle, raconte.'],
        ] },
    ],
    doc: [
      { id: 'herisson', titre: 'Le hérisson', source: 'Jean-Henri Fabre, <em>Les Auxiliaires</em>, 1873 (chapitre VII)', img: 'Erinaceus europaeus (Linnaeus, 1758).jpg', leg: 'Un hérisson d\'Europe',
        texte: `Dans son jardin, enclos de murs, l'oncle Paul laissait errer une paire de hérissons apportés depuis quelques années des collines voisines. Un soir, les enfants les aperçurent trottinant dans un carré de laitues.
« Pourquoi l'oncle, demanda Émile, a-t-il mis ces animaux dans le jardin, et nous a-t-il recommandé de les laisser tranquilles si nous venions à les rencontrer ? — Sans doute pour faire la guerre aux insectes nuisibles, répondit Jules. Tiens, regarde : en voilà un qui fouille le sol de son petit museau noir. Chut ! taisons-nous et voyons ce qu'il cherche. »
Les enfants s'accroupirent derrière une ramée de pois pour ne pas être vus. Le hérisson, tantôt grattant avec les pattes, tantôt fouillant du bout du museau, finit par déterrer une grosse larve blanche. Les enfants accoururent pour examiner le gibier capturé. Le hérisson surpris se hâta de se rouler en boule partout garnie de piquants. Dans le ver déterré, Jules reconnut sans peine une larve de hanneton.`,
        q: [
          ['Où vivent les hérissons de l\'oncle Paul ?', 'dans son jardin, entouré de murs', ['dans une cage', 'dans la forêt'], '« Dans son jardin, enclos de murs », l\'oncle les laisse errer.'],
          ['Pourquoi l\'oncle a-t-il mis des hérissons dans son jardin ?', 'pour qu\'ils mangent les insectes nuisibles', ['pour faire joli', 'pour les vendre'], 'Jules le devine : « pour faire la guerre aux insectes nuisibles ». Le hérisson est un <strong>auxiliaire</strong> du jardinier.'],
          ['Pourquoi les enfants se cachent-ils ?', 'pour observer le hérisson sans le déranger', ['pour jouer à cache-cache', 'parce qu\'ils ont peur'], 'Ils s\'accroupissent « pour ne pas être vus » : on <strong>observe</strong> les animaux en silence.'],
          ['Avec quoi le hérisson cherche-t-il sa nourriture ?', 'avec ses pattes et son museau', ['avec ses piquants', 'avec sa queue'], '« Tantôt grattant avec les pattes, tantôt fouillant du bout du museau. »'],
          ['Que trouve le hérisson dans la terre ?', 'une larve de hanneton', ['une carotte', 'un caillou'], 'Une grosse larve blanche : Jules reconnaît « une larve de hanneton », qui mange les racines des plantes.'],
          ['Que fait le hérisson quand les enfants arrivent ?', 'il se roule en boule', ['il s\'enfuit en courant', 'il mord'], 'Surpris, « il se hâta de se rouler en boule » : ses <strong>piquants</strong> le protègent.'],
          ['À quel genre de textes appartient ce texte ?', 'un documentaire, raconté comme une petite histoire', ['un conte merveilleux', 'une fable'], 'Fabre, un savant, <strong>explique</strong> la vraie vie du hérisson à travers une scène avec des enfants : c\'est un <strong>documentaire</strong>.'],
        ],
        bilan: `Ce texte est un ${T_('documentaire')} écrit par le savant ${T_('Jean-Henri Fabre')} pour les enfants. Il ${T_('explique')} la vie du hérisson à travers une petite scène : l'oncle Paul et des enfants ${T_('observent')} un hérisson dans le jardin. Il déterre une larve de hanneton, qui abîme les plantes, puis se roule en boule. Le hérisson est un ${T_('auxiliaire')} : il aide le jardinier.`,
        imiter: [
          ['Quelle phrase pourrait être ajoutée au documentaire ?', 'Le hérisson chasse surtout la nuit, quand les limaces sortent.', ['Le hérisson Pic rêvait de voler.', 'Le hérisson est trop mignon.'], 'Un <strong>fait vrai</strong>, sans inventer ni donner son avis.'],
          ['Tu écris un documentaire sur la coccinelle, à la manière de Fabre. Quel début choisis-tu ?', 'Un matin, les enfants virent une coccinelle grimper sur un rosier couvert de pucerons.', ['Il était une fois une coccinelle magique.', 'La coccinelle est mon insecte préféré.'], 'Comme Fabre, on part d\'une <strong>observation</strong> dans le jardin.'],
        ] },
      { id: 'taupe', titre: 'La taupe', source: 'Jean-Henri Fabre, <em>Les Auxiliaires</em>, 1873 (chapitre IX)', img: 'Talpa europaea MHNT.jpg', leg: 'Une taupe d\'Europe (Muséum de Toulouse)',
        texte: `L'oncle Paul venait de prendre au piège une taupe qui, depuis quelques jours, bouleversait plantations et semis dans un coin du jardin. Il faisait remarquer aux enfants la noire fourrure de la bête, plus douce que le plus fin velours ; il leur montrait son museau apte à fouiller, ses pattes de devant, larges pelles qui remuent la terre avec une étonnante rapidité, ses yeux réduits à des points à peu près sans usage, son râtelier surtout, armé de dents si terribles d'aspect.
Paul. — C'est grand dommage que la taupe nous porte préjudice par ses fouilles, car il n'y a pas au monde de destructeur de vermine plus acharné.
Louis. — J'ai toujours ouï dire et j'ai cru jusqu'ici que la taupe se nourrissait d'herbages, de racines principalement, et qu'elle creusait sous terre afin de s'en procurer.
Paul. — Rappelez-vous la phrase qui résume nos premières conversations : Montre-moi tes dents, et je dirai ce que tu manges.`,
        q: [
          ['Pourquoi l\'oncle Paul a-t-il pris la taupe ?', 'elle abîmait les plantations du jardin', ['pour en faire un animal de compagnie', 'pour la manger'], 'Elle « bouleversait plantations et semis » en creusant.'],
          ['À quoi Fabre compare-t-il les pattes de devant de la taupe ?', 'à de larges pelles', ['à des ailes', 'à des griffes de chat'], '« Ses pattes de devant, larges <strong>pelles</strong> qui remuent la terre. »'],
          ['Comment sont les yeux de la taupe ?', 'tout petits, presque inutiles', ['très grands', 'rouges'], '« Ses yeux réduits à des points à peu près sans usage » : sous terre, elle n\'en a pas besoin.'],
          ['Que croyait Louis ?', 'que la taupe mangeait des racines', ['que la taupe mangeait des oiseaux', 'que la taupe ne mangeait rien'], 'Louis croyait qu\'elle mangeait « des herbages, des racines » : c\'est une <strong>idée fausse</strong>.'],
          ['Que mange vraiment la taupe ?', 'des vers et des insectes : c\'est une chasseuse de « vermine »', ['des racines', 'des carottes'], 'L\'oncle dit qu\'il n\'y a pas « de destructeur de vermine plus acharné ».'],
          ['« Montre-moi tes dents, et je dirai ce que tu manges » : que veut dire cette phrase ?', 'les dents d\'un animal montrent ce qu\'il mange', ['il faut se brosser les dents', 'les taupes mordent'], 'Des dents pointues pour la viande, des dents plates pour les plantes : les <strong>dents</strong> sont un indice.'],
          ['À quel genre de textes appartient ce texte ?', 'un documentaire', ['un conte', 'une fable'], 'Le texte <strong>explique</strong> et corrige une idée fausse, avec un savant et des enfants : c\'est un documentaire.'],
        ],
        bilan: `Ce texte est un ${T_('documentaire')} de ${T_('Jean-Henri Fabre')}. L'oncle Paul montre aux enfants une taupe : ses pattes en forme de pelles, ses yeux minuscules, ses dents pointues. Louis croyait que la taupe mangeait des racines : c'est une ${T_('idée fausse')}. Ses ${T_('dents')} montrent qu'elle mange des vers et des insectes. Le texte ${T_('explique')} et ${T_('corrige')} une erreur.`,
        imiter: [
          ['Quelle phrase imite la comparaison « ses pattes de devant, larges pelles » ?', 'Ses oreilles, larges éventails, chassent les mouches.', ['Ses oreilles sont grandes.', 'L\'éléphant a des oreilles.'], 'On compare une partie du corps à un <strong>outil</strong>, comme Fabre.'],
          ['Quelle phrase corrige une idée fausse, comme le fait le texte ?', 'On croit que les chauves-souris sont aveugles ; en réalité, elles voient, mais elles se guident surtout à l\'oreille.', ['Les chauves-souris font peur.', 'Il était une fois une chauve-souris.'], 'Le modèle oppose <strong>ce qu\'on croit</strong> et <strong>ce qui est vrai</strong>.'],
        ] },
      { id: 'chauves', titre: 'Les chauves-souris', source: 'Jean-Henri Fabre, <em>Les Auxiliaires</em>, 1873 (chapitre IV)', img: 'Haeckel Chiroptera.jpg', leg: 'Des chauves-souris, dessinées par Ernst Haeckel en 1904',
        texte: `Paul. — Les chauves-souris, de quoi se nourrissent-elles, s'il vous plaît ? qui de vous trois pourra me le dire ?
À cette question de l'oncle, Émile parut se recueillir, fermant les yeux et se grattant le front ; mais aucune idée ne vint. Jules et Louis ne surent non plus que répondre.
Paul. — Personne ne le sait, tant mieux ; vous aurez alors la satisfaction de le trouver vous-mêmes d'après la forme des dents.
Jules. — Ces deux crocs aigus annoncent, ce me semble, un animal carnassier.
Louis. — J'en suis sûr maintenant : la chauve-souris se nourrit de proie.
Émile. — C'est un chasseur avide de carnage. Le chat n'a pas des dents plus féroces d'aspect.
Paul. — Tout cela est fort juste. Oui, la chauve-souris est un chasseur, un mangeur de proie vivante, un petit ogre à qui toujours il faut de la chair fraîche. La tête d'une chauve-souris n'est guère plus grosse qu'une forte noisette.`,
        q: [
          ['Quelle question l\'oncle Paul pose-t-il aux enfants ?', 'de quoi se nourrissent les chauves-souris', ['où dorment les chauves-souris', 'combien d\'ailes elles ont'], 'Sa première phrase : « de quoi se nourrissent-elles ? »'],
          ['Comment les enfants vont-ils trouver la réponse ?', 'en observant la forme des dents', ['en lisant un livre', 'en demandant à leur maman'], '« Vous aurez la satisfaction de le trouver vous-mêmes d\'après la forme des <strong>dents</strong>. »'],
          ['Qu\'est-ce qu\'un animal carnassier ?', 'un animal qui mange de la viande, des proies', ['un animal qui mange des plantes', 'un animal qui dort le jour'], 'Les « crocs aigus » sont ceux d\'un <strong>carnassier</strong>, un mangeur de proies.'],
          ['À quel animal Émile compare-t-il la chauve-souris ?', 'au chat', ['au chien', 'à l\'oiseau'], '« Le chat n\'a pas des dents plus féroces d\'aspect. »'],
          ['Pourquoi l\'oncle appelle-t-il la chauve-souris « un petit ogre » ?', 'pour dire qu\'elle mange beaucoup de proies vivantes, malgré sa petite taille', ['parce qu\'elle mange les enfants', 'parce qu\'elle est géante'], 'C\'est une <strong>image</strong> drôle : un ogre, mais tout petit, avec une tête grosse comme une noisette.'],
          ['Comment ce texte est-il présenté ?', 'comme un dialogue entre l\'oncle et les enfants', ['comme un poème', 'comme une liste de chiffres'], 'Les noms (Paul, Jules, Louis, Émile) puis leurs paroles : c\'est un <strong>dialogue</strong>.'],
          ['À quel genre de textes appartient ce texte ?', 'un documentaire, sous forme de dialogue', ['une pièce de théâtre comique', 'un conte'], 'Le dialogue sert à <strong>expliquer</strong> comment vivent les chauves-souris : c\'est un documentaire.'],
        ],
        bilan: `Ce texte est un ${T_('documentaire')} de ${T_('Jean-Henri Fabre')}, écrit sous forme de ${T_('dialogue')}. L'oncle Paul pose une question aux enfants : de quoi se nourrissent les chauves-souris ? En observant leurs ${T_('dents')}, les enfants trouvent la réponse : ce sont des ${T_('carnassiers')}, des chasseurs d'insectes. L'oncle les appelle « un petit ogre » : c'est une ${T_('image')}.`,
        imiter: [
          ['Quelle question l\'oncle pourrait-il poser ensuite, à la manière du texte ?', 'Paul. — Et à quel moment de la journée chassent-elles, qui de vous me le dira ?', ['Paul. — Allez jouer, maintenant.', 'Paul. — Les chauves-souris sont noires.'], 'L\'oncle fait <strong>chercher</strong> les enfants par des questions : c\'est sa méthode.'],
          ['Quelle image imite « un petit ogre à qui toujours il faut de la chair fraîche » pour parler de la mésange ?', 'un petit gendarme du jardin, qui arrête les chenilles', ['un petit oiseau', 'un oiseau bleu et jaune'], 'Une <strong>image</strong> drôle qui fait comprendre le rôle de l\'animal.'],
        ] },
    ],
  },
  /* ====================================== CM1 – CM2 ====================================== */
  cm: {
    recit: [
      { from: ['cm', 'La Chèvre de monsieur Seguin (le début)'], img: 'Etude de chevre - Rosa Bonheur.jpg', leg: 'Une chèvre, étude de Rosa Bonheur',
        bilan: `Ce texte est le début d'un ${T_('conte')} d'${T_('Alphonse Daudet')}, tiré des Lettres de mon moulin. Monsieur Seguin perd toutes ses chèvres : elles cassent leur corde et partent dans la montagne, où le loup les mange. Le ${T_('narrateur')} explique qu'elles voulaient « le grand air et la liberté ». Ce début fait craindre le pire pour la prochaine chèvre : on peut faire une ${T_('hypothèse')} sur la suite.`,
        suite: { resume: 'Monsieur Seguin achète une nouvelle chèvre, Blanquette, toute jeune et douce. Mais elle aussi rêve de la montagne. Un jour, elle s\'échappe, découvre la liberté… et, le soir, rencontre le loup. Elle se bat toute la nuit, avec courage, puis, au matin, le loup la mange.' } },
      { id: 'ilemyst', titre: 'L\'Île mystérieuse (le début)', source: 'Jules Verne, <em>L\'Île mystérieuse</em>, 1874-1875', img: "'The Mysterious Island' by Jules Férat 004.jpg", leg: 'Une illustration de Jules Férat pour L\'Île mystérieuse',
        texte: `« Remontons-nous ?
— Non ! Au contraire ! Nous descendons !
— Pis que cela, monsieur Cyrus ! Nous tombons !
— Pour Dieu ! Jetez du lest !
— Voilà le dernier sac vidé !
— Le ballon se relève-t-il ?
— Non !
— J'entends comme un clapotement de vagues !
— La mer est sous la nacelle !
— Elle ne doit pas être à cinq cents pieds de nous ! »
Alors une voix puissante déchira l'air, et ces mots retentirent :
« Dehors tout ce qui pèse !… tout ! et à la grâce de Dieu ! »
Telles sont les paroles qui éclataient en l'air, au-dessus de ce vaste désert d'eau du Pacifique, vers quatre heures du soir, dans la journée du 23 mars 1865.`,
        q: [
          ['Où se trouvent les personnages ?', 'dans la nacelle d\'un ballon, au-dessus de la mer', ['sur un bateau', 'sur une île'], 'Ils parlent du « ballon » et de « la nacelle », et « la mer est sous la nacelle ».'],
          ['Quel est leur problème ?', 'le ballon tombe vers la mer', ['ils sont perdus dans le désert', 'ils n\'ont plus d\'eau'], '« Nous descendons ! … Nous tombons ! »'],
          ['Pourquoi jettent-ils du lest ?', 'pour alléger le ballon et le faire remonter', ['pour nourrir les poissons', 'pour faire du bruit'], 'Le <strong>lest</strong>, ce sont des sacs de sable : en les jetant, le ballon devient plus léger.'],
          ['Pourquoi le texte commence-t-il par des répliques sans dire qui parle ?', 'pour nous plonger tout de suite dans l\'action et le danger', ['parce que l\'auteur a oublié', 'parce que c\'est un poème'], 'On entend des cris avant de savoir qui crie : c\'est un début <strong>in medias res</strong>, « au milieu de l\'action ».'],
          ['Au-dessus de quel océan se passe la scène ?', 'le Pacifique', ['l\'Atlantique', 'la Méditerranée'], '« Au-dessus de ce vaste désert d\'eau du <strong>Pacifique</strong>. »'],
          ['« Ce vaste désert d\'eau » : de quelle figure s\'agit-il ?', 'une métaphore : la mer est vue comme un désert', ['une comparaison avec « comme »', 'une rime'], 'Sans mot de comparaison, la mer immense et vide devient un <strong>désert</strong> : c\'est une métaphore.'],
          ['Quel est le registre de ce début ?', 'dramatique : on tremble pour les personnages', ['comique', 'lyrique'], 'Le danger, les exclamations, l\'urgence : le début est <strong>dramatique</strong>.'],
          ['À quel genre de textes appartient ce texte ?', 'un roman d\'aventure', ['une fable', 'un documentaire'], 'Un ballon dans la tempête, des héros en danger : c\'est un <strong>roman d\'aventure</strong> de Jules Verne.'],
        ],
        bilan: `Ce texte est le début d'un ${T_('roman d\'aventure')} de ${T_('Jules Verne')}, L'Île mystérieuse. Il commence ${T_('au milieu de l\'action')}, par des répliques : cinq passagers d'un ballon tombent vers l'océan Pacifique, pendant une tempête, en 1865. Ils jettent tout ce qui pèse pour remonter. Le ${T_('registre')} est ${T_('dramatique')} : on a peur pour eux.`,
        suite: { resume: 'Le ballon finit par s\'écraser sur une côte inconnue : une île du Pacifique. Les naufragés de l\'air, guidés par l\'ingénieur Cyrus Smith, vont devoir tout reconstruire, et découvrir que l\'île cache un mystère.' },
        imiter: [
          ['Quelle réplique continue la scène dans le même style ?', '— Coupez les cordes de la nacelle ! Accrochons-nous au filet !', ['— Quelle belle journée !', '— Le ballon est fait de soie.'], 'Des répliques <strong>courtes</strong>, des exclamations : on garde l\'urgence du danger.'],
          ['Tu commences un récit d\'aventure au milieu de l\'action, comme Jules Verne. Quel début choisis-tu ?', '« Plus vite ! Ils nous rattrapent ! — Je ne vois plus le sentier ! »', ['Il faisait beau, et Paul se leva tranquillement.', 'Ce livre parle de la jungle.'], 'On commence par des <strong>paroles</strong> pleines de danger, avant d\'expliquer.'],
        ] },
      { id: 'lupin', titre: 'L\'Arrestation d\'Arsène Lupin (le début)', source: 'Maurice Leblanc, <em>Arsène Lupin, gentleman-cambrioleur</em>, 1907', img: 'Arsene Lupin 1907 French edition.jpg', leg: 'La couverture de la première édition d\'Arsène Lupin, gentleman-cambrioleur (1907)',
        texte: `Or, le second jour, à cinq cents milles des côtes françaises, par une après-midi orageuse, le télégraphe sans fil nous transmettait une dépêche dont voici la teneur :
« Arsène Lupin à votre bord, première classe, cheveux blonds, blessure avant-bras droit, voyage seul, sous le nom de R… »
À ce moment précis, un coup de tonnerre violent éclata dans le ciel sombre. Les ondes électriques furent interrompues. Le reste de la dépêche ne nous parvint pas. Du nom sous lequel se cachait Arsène Lupin, on ne sut que l'initiale.
Arsène Lupin parmi nous ! l'insaisissable cambrioleur dont on racontait les prouesses dans tous les journaux depuis des mois ! Arsène Lupin, le fantaisiste gentleman qui n'opère que dans les châteaux et les salons. Arsène Lupin, l'homme aux mille déguisements : tour à tour chauffeur, ténor, bookmaker, fils de famille, adolescent, vieillard, commis-voyageur marseillais, médecin russe, torero espagnol !`,
        q: [
          ['Où se passe l\'histoire ?', 'sur un grand bateau, en pleine mer', ['dans un train', 'dans un château'], '« À cinq cents milles des côtes françaises » : on est sur un <strong>paquebot</strong> qui traverse l\'océan.'],
          ['Quelle nouvelle apporte le télégraphe sans fil ?', 'Arsène Lupin est à bord', ['une tempête arrive', 'le bateau va couler'], '« Arsène Lupin à votre bord. »'],
          ['Quels indices donne la dépêche sur Lupin ?', 'première classe, cheveux blonds, blessure au bras droit, voyage seul, nom commençant par R', ['il porte un chapeau noir', 'il est très grand'], 'Ce sont des <strong>indices</strong> pour le reconnaître parmi les passagers.'],
          ['Pourquoi ne connaît-on pas son nom entier ?', 'un coup de tonnerre a interrompu la dépêche', ['Lupin a volé la dépêche', 'le capitaine l\'a déchirée'], 'Le tonnerre coupe les ondes : on ne sait que l\'<strong>initiale</strong>, R.'],
          ['Qu\'est-ce qu\'un « gentleman-cambrioleur » ?', 'un voleur élégant et poli', ['un policier anglais', 'un capitaine de bateau'], 'Lupin vole, mais avec élégance, dans « les châteaux et les salons ».'],
          ['Pourquoi Lupin est-il « l\'homme aux mille déguisements » ?', 'il prend toutes sortes d\'apparences pour ne pas être reconnu', ['il a mille costumes de fête', 'il travaille au théâtre'], 'Chauffeur, ténor, vieillard, médecin russe… L\'<strong>énumération</strong> montre qu\'il peut être n\'importe qui.'],
          ['Qui raconte l\'histoire ?', 'un passager du bateau, qui dit « nous »', ['Arsène Lupin, qui dit « je »', 'le capitaine'], '« Nous transmettait », « parmi nous » : le narrateur est l\'un des passagers.'],
          ['À quel genre de textes appartient ce texte ?', 'un récit policier', ['un conte merveilleux', 'une fable'], 'Un célèbre voleur caché parmi les passagers, des indices : c\'est un <strong>récit policier</strong>.'],
        ],
        bilan: `Ce texte est le début d'un ${T_('récit policier')} de ${T_('Maurice Leblanc')}. Sur un paquebot, en pleine mer, une dépêche annonce qu'Arsène Lupin, le célèbre ${T_('gentleman-cambrioleur')}, est à bord. Elle donne des ${T_('indices')}, mais un coup de tonnerre coupe le message : on ne connaît que l'initiale de son nom, R. Le ${T_('narrateur')} est un passager. Le ${T_('suspense')} commence : qui est Lupin ?`,
        suite: { resume: 'Les passagers soupçonnent tous ceux dont le nom commence par R. Le narrateur se lie avec une jeune femme, Miss Nelly. À l\'arrivée à New York, le policier Ganimard attend Lupin sur le quai… et c\'est le narrateur lui-même qu\'il arrête : le narrateur, c\'était Arsène Lupin !' },
        imiter: [
          ['Tu ajoutes un indice dans la dépêche. Lequel garde le style télégraphique ?', 'Porte chevalière or, main gauche.', ['Il porte une jolie bague en or à la main gauche, je crois.', 'Lupin est très gentil.'], 'Une <strong>dépêche</strong> est très courte : pas de phrases complètes, seulement l\'essentiel.'],
          ['Quelle énumération imite « tour à tour chauffeur, ténor, bookmaker… » ?', 'tour à tour boulanger, marin, professeur, clown, évêque !', ['il était boulanger', 'boulanger'], 'Une <strong>énumération</strong> de métiers très différents montre qu\'il peut être n\'importe qui.'],
        ] },
    ],
    poesie: [
      { recite: 'loup-agneau', img: 'Fables-22-loup&agneau.jpg', leg: 'Le Loup et l\'Agneau, illustrés par Benjamin Rabier (1906)', qFrom: ['cm', 'Le Loup et l\''],
        bilan: `Ce texte est une ${T_('fable')} en ${T_('vers')} de ${T_('Jean de La Fontaine')}. Elle commence par sa ${T_('morale')} : « La raison du plus fort est toujours la meilleure ». Un Loup affamé accuse injustement un Agneau qui boit dans un ruisseau, pour avoir une raison de le manger. L'Agneau se défend avec logique, mais le plus fort impose sa loi. Le registre est ${T_('pathétique')}.` },
      { recite: 'ciel-toit', img: 'Vue de toits (Effet de neige) - Gustave Caillebotte.jpg', leg: 'Vue de toits, effet de neige, peinte par Gustave Caillebotte en 1878',
        bilan: `Ce texte est un ${T_('poème')} de ${T_('Paul Verlaine')}, écrit en prison. Par-dessus le toit, le poète voit le ciel calme et un arbre, il entend une cloche et un oiseau. La vie, dehors, est simple et tranquille. À la fin, il se reproche d'avoir gâché sa jeunesse. Le poème exprime ses sentiments : le ${T_('registre')} est ${T_('lyrique')}. Il est construit en ${T_('strophes')}.` },
      { from: ['65', 'Le Renard et la Cigogne (le début)'], img: 'Jean-Baptiste Oudry - Renard et la cigogne (1747).jpg', leg: 'Le Renard et la Cigogne, peints par Jean-Baptiste Oudry en 1747',
        bilan: `Ce texte est le début d'une ${T_('fable')} en ${T_('vers')} de ${T_('Jean de La Fontaine')}. Le Renard, avare, invite la Cigogne à dîner et lui sert une soupe claire dans une assiette plate : avec son long bec, elle ne peut rien manger. Le Renard s'est moqué d'elle ; on devine que la Cigogne va se venger. Le registre est ${T_('comique')}.`,
        suite: { resume: 'La Cigogne invite à son tour le Renard, et sert le repas dans un vase au long col étroit : le Renard, avec son museau, ne peut rien attraper. La morale : « Trompeurs, c\'est pour vous que j\'écris : attendez-vous à la pareille. »' } },
    ],
    theatre: [
      { useLecture: ['cm', 'theatre', 'medecin'],
        bilan: `Ce texte est le début d'une ${T_('comédie')} de ${T_('Molière')}, Le Médecin malgré lui. Les deux ${T_('personnages')}, Sganarelle et sa femme Martine, se ${T_('disputent')} : chacun veut être le maître. Sganarelle, simple faiseur de fagots, se vante d'être savant parce qu'il a servi un médecin. Chaque prise de parole est une ${T_('réplique')}.`,
        suite: { resume: 'Pour se venger de son mari, qui l\'a battue, Martine fait croire à deux serviteurs que Sganarelle est un grand médecin… qui n\'avoue son talent que si on le bat à coups de bâton ! Sganarelle devient ainsi médecin malgré lui.' } },
      { id: 'grammaire', titre: 'La Grammaire (scène 1)', source: 'Eugène Labiche et Alphonse Jolly, <em>La Grammaire</em>, 1867', theatre: true, img: 'Hortense Haudebourt-Lescot - A Commedia dell\'arte street play, 1820.jpg', leg: 'Une comédie jouée dans la rue, peinte par Hortense Haudebourt-Lescot en 1820',
        texte: SCENE(`
<em>Un salon de campagne. Au lever du rideau, Jean, le domestique, range de la vaisselle devant un buffet.</em>
JEAN. — L'ennui de la vaisselle, quand on l'a rangée, c'est qu'il faut la déranger.
<em>Un saladier lui échappe des mains et se casse.</em>
MACHUT, <em>entrant</em>. — Paf !
JEAN. — Sacrebleu ! le saladier doré !
MACHUT. — Tu travailles bien, toi !
JEAN. — Ah ! ce n'est que le vétérinaire !… Vous m'avez fait peur.
MACHUT. — Qu'est-ce que va dire M. Caboussat, ton maître, en voyant cette fabrique de castagnettes ?
JEAN, <em>ramassant les morceaux</em>. — Il ne la verra pas… j'enterre les morceaux au fond du jardin… j'ai là une petite fosse… près de l'abricotier… c'est propre et gazonné.
BLANCHE, <em>entrant</em>. — Jean ! <em>(Apercevant Machut.)</em> Ah ! bonjour, monsieur Machut. <em>(À Jean.)</em> Tu n'as pas vu le saladier doré ?
JEAN, <em>cachant les morceaux dans son tablier</em>. — Non, mademoiselle.
BLANCHE. — Je le cherche pour y mettre des fraises. C'est étonnant, la quantité de vaisselle qui disparaît…
JEAN. — On ne casse pourtant rien…`),
        q: [
          ['Que casse Jean au début de la scène ?', 'le saladier doré', ['une assiette', 'une carafe'], 'Le saladier lui échappe : « Sacrebleu ! le saladier doré ! »'],
          ['Qui est Machut ?', 'le vétérinaire', ['le maître de Jean', 'le frère de Blanche'], 'Jean le dit : « Ah ! ce n\'est que le <strong>vétérinaire</strong> ! »'],
          ['« Paf ! » : comment appelle-t-on ce mot ?', 'une onomatopée', ['une didascalie', 'une rime'], '« Paf ! » imite le bruit du saladier qui se casse : c\'est une <strong>onomatopée</strong>.'],
          ['Que fait Jean des morceaux de vaisselle cassée ?', 'il les enterre au fond du jardin', ['il les recolle', 'il les montre à son maître'], '« J\'enterre les morceaux au fond du jardin… près de l\'abricotier. »'],
          ['Pourquoi la réplique « On ne casse pourtant rien… » fait-elle rire ?', 'Jean ment, alors que le public vient de le voir casser le saladier', ['Jean est sincère', 'Blanche le croit cassé'], 'Le public sait la vérité, Blanche non : c\'est un <strong>comique de situation</strong>.'],
          ['« Cette fabrique de castagnettes » : de quoi Machut se moque-t-il ?', 'du bruit de la vaisselle que Jean casse', ['de la musique', 'de la cuisine'], 'Les morceaux qui s\'entrechoquent font penser à des <strong>castagnettes</strong> : c\'est une image moqueuse.'],
          ['À quel genre de textes appartient ce texte ?', 'une comédie', ['une tragédie', 'un documentaire'], 'Un domestique maladroit qui ment pour cacher ses bêtises : c\'est une <strong>comédie</strong>.'],
        ],
        bilan: `Ce texte est le début d'une ${T_('comédie')} d'${T_('Eugène Labiche')}, La Grammaire. Jean, le domestique, casse le saladier doré et enterre les morceaux au fond du jardin. Quand Blanche cherche le saladier, il ${T_('ment')} : « On ne casse pourtant rien… ». Le public sait la vérité : c'est un ${T_('comique de situation')}. « Paf ! » est une ${T_('onomatopée')}.`,
        suite: { resume: 'Dans la suite, on apprend que le maître de Jean, monsieur Caboussat, veut devenir président du comice agricole… mais il cache un terrible secret : il ne connaît pas l\'orthographe ! Sa fille Blanche écrit tous ses discours à sa place.' },
        imiter: [
          ['Quelle réplique de Jean garde son caractère de menteur maladroit ?', 'JEAN. — Le saladier ? Il est peut-être parti en vacances…', ['JEAN. — Pardon, mademoiselle, je l\'ai cassé.', 'JEAN. — Le saladier est en porcelaine.'], 'Jean <strong>ment</strong> avec des excuses absurdes : c\'est drôle.'],
          ['Quelle didascalie convient si Blanche découvre les morceaux ?', 'Blanche aperçoit un morceau doré qui dépasse du tablier de Jean.', ['Blanche dit : « Je vois un morceau. »', 'Blanche est une jeune fille.'], 'La <strong>didascalie</strong> décrit ce qu\'on voit sur scène.'],
        ] },
      { id: 'perrichon', titre: 'Le Voyage de monsieur Perrichon (acte II, scène 7)', source: 'Eugène Labiche et Édouard Martin, <em>Le Voyage de monsieur Perrichon</em>, 1860', theatre: true, img: 'Molière le Médecin malgré lui.jpg', leg: 'Une gravure de théâtre ancienne',
        texte: SCENE(`
<em>Dans une auberge, au pied de la mer de Glace, un glacier des Alpes. Monsieur Perrichon, un riche carrossier en voyage, veut écrire une belle pensée sur le livre des voyageurs.</em>
<em>Il s'assied à droite et écrit.</em>
DANIEL, <em>à part</em>. — Il paraît qu'il a trouvé sa pensée… la jolie pensée.
PERRICHON, <em>achevant d'écrire</em>. — Là !… voilà ce que c'est ! <em>(Lisant avec emphase.)</em> « Que l'homme est petit quand on le contemple du haut de la mère de Glace ! »
DANIEL. — Sapristi ! c'est fort !
ARMAND, <em>à part</em>. — Courtisan !
PERRICHON, <em>modestement</em>. — Ce n'est pas l'idée de tout le monde.
DANIEL, <em>à part</em>. — Ni l'orthographe ; il a écrit mère, r, e !
PERRICHON, <em>à l'aubergiste, lui montrant le livre ouvert sur la table</em>. — Prenez garde ! c'est frais !`),
        q: [
          ['Où se passe la scène ?', 'dans une auberge des Alpes, près de la mer de Glace', ['au bord de la mer', 'à Paris'], 'La didascalie le dit : « au pied de la <strong>mer de Glace</strong>, un glacier des Alpes ».'],
          ['Que veut faire Perrichon ?', 'écrire une belle pensée sur le livre des voyageurs', ['acheter un glacier', 'partir en bateau'], 'Il veut laisser « une jolie pensée » sur le livre de l\'auberge.'],
          ['Quelle faute d\'orthographe fait Perrichon ?', 'il écrit « mère » au lieu de « mer »', ['il écrit « glasse »', 'il oublie une majuscule'], '« Mère » (la maman) et « mer » (l\'eau) sont des <strong>homophones</strong> : ils se prononcent pareil.'],
          ['Que veut dire « à part » dans les didascalies ?', 'le personnage parle pour lui, les autres ne l\'entendent pas', ['le personnage sort de scène', 'le personnage crie'], 'C\'est un <strong>aparté</strong> : seul le public entend.'],
          ['Que pense vraiment Daniel de la pensée de Perrichon ?', 'il s\'en moque, en aparté', ['il l\'admire sincèrement', 'il ne l\'a pas lue'], 'Tout haut : « c\'est fort ! » ; tout bas, il se moque de l\'orthographe. C\'est un <strong>double langage</strong>.'],
          ['« Lisant avec emphase » : que veut dire « emphase » ?', 'avec un ton solennel, exagéré', ['à voix basse', 'en pleurant'], 'Perrichon est très <strong>fier</strong> de lui : il lit avec emphase, et cela le rend ridicule.'],
          ['À quel genre de textes appartient ce texte ?', 'une comédie', ['un roman d\'aventure', 'un poème'], 'Un bourgeois vaniteux et ridicule, des moqueries : c\'est une <strong>comédie</strong>.'],
        ],
        bilan: `Ce texte est un extrait d'une ${T_('comédie')} d'${T_('Eugène Labiche')}. Monsieur Perrichon, un riche bourgeois en voyage dans les Alpes, écrit une pensée solennelle sur le livre de l'auberge… avec une faute : « mère de Glace ». « Mer » et « mère » sont des ${T_('homophones')}. Daniel le flatte tout haut et se moque de lui en ${T_('aparté')}. Perrichon est ${T_('vaniteux')} et ridicule.`,
        imiter: [
          ['Quelle pensée solennelle et ridicule Perrichon pourrait-il écrire ensuite ?', '« Que la montagne est haute quand on la regarde d\'en bas ! »', ['« J\'ai bien mangé. »', '« La montagne fait trois mille mètres. »'], 'Une <strong>évidence</strong> dite avec emphase : c\'est le comique de Perrichon.'],
          ['Quel aparté peut ajouter Armand ?', 'ARMAND, à part. — Pauvre Perrichon… il ne sait même pas écrire « mer » !', ['ARMAND. — Bravo, monsieur Perrichon !', 'ARMAND, criant. — Il a fait une faute !'], 'L\'<strong>aparté</strong> est dit pour le public seul.'],
        ] },
    ],
    lettre: [
      { id: 'installation', titre: 'Installation', source: 'Alphonse Daudet, <em>Lettres de mon moulin</em>, 1869 (la première lettre)', img: "'Le Moulin d'Alphonse Daudet à Fontvieille', June 1888 by Vincent van Gogh.jpg", leg: 'Le moulin d\'Alphonse Daudet à Fontvieille, dessiné par Vincent van Gogh en 1888',
        texte: `Ce sont les lapins qui ont été étonnés !… Depuis si longtemps qu'ils voyaient la porte du moulin fermée, les murs et la plate-forme envahis par les herbes, ils avaient fini par croire que la race des meuniers était éteinte, et, trouvant la place bonne, ils en avaient fait quelque chose comme un quartier général. La nuit de mon arrivée, il y en avait bien, sans mentir, une vingtaine assis en rond sur la plate-forme, en train de se chauffer les pattes à un rayon de lune… Le temps d'entrouvrir une lucarne, frrt ! voilà le bivouac en déroute, et tous ces petits derrières blancs qui détalent, la queue en l'air, dans le fourré. J'espère bien qu'ils reviendront.
Quelqu'un de très étonné aussi, en me voyant, c'est le locataire du premier, un vieux hibou sinistre, à tête de penseur, qui habite le moulin depuis plus de vingt ans. Il m'a regardé un moment avec son œil rond ; puis, tout effaré de ne pas me reconnaître, il s'est mis à faire : « Hou ! hou ! » et à secouer péniblement ses ailes grises de poussière.`,
        q: [
          ['Où vient de s\'installer le narrateur ?', 'dans un vieux moulin abandonné', ['dans un château', 'dans une ferme'], 'Les lapins voyaient « la porte du <strong>moulin</strong> fermée » depuis longtemps.'],
          ['Pourquoi les lapins sont-ils étonnés ?', 'ils croyaient qu\'il n\'y avait plus de meunier', ['ils n\'ont jamais vu d\'homme', 'il fait nuit'], 'Ils croyaient « que la race des meuniers était éteinte ».'],
          ['Que font les lapins la nuit de son arrivée ?', 'ils sont assis en rond, au clair de lune', ['ils dorment', 'ils mangent les murs'], '« Une vingtaine assis en rond… en train de se chauffer les pattes à un rayon de lune. » L\'image est <strong>drôle</strong>.'],
          ['« Frrt ! » : comment appelle-t-on ce mot ?', 'une onomatopée', ['une rime', 'un nom de lapin'], '« Frrt ! » imite le bruit des lapins qui s\'enfuient : c\'est une <strong>onomatopée</strong>.'],
          ['Qui est « le locataire du premier » ?', 'un vieux hibou', ['un meunier', 'un voisin'], 'C\'est « un vieux hibou sinistre, à tête de penseur », qui habite le moulin depuis vingt ans. Daudet parle de lui comme d\'une personne.'],
          ['Que montre la phrase « J\'espère bien qu\'ils reviendront » ?', 'le narrateur aime les animaux et veut partager le moulin avec eux', ['il veut les chasser', 'il a peur des lapins'], 'Il est <strong>amusé</strong> et <strong>tendre</strong> avec les bêtes.'],
          ['À quel genre de textes appartient ce texte ?', 'une lettre, dans un livre de lettres', ['une pièce de théâtre', 'une fable'], 'Ce texte ouvre les <strong>Lettres de mon moulin</strong> : Daudet écrit à ses amis parisiens pour raconter sa vie en Provence.'],
        ],
        bilan: `Ce texte est la première ${T_('lettre')} des Lettres de mon moulin, écrites par ${T_('Alphonse Daudet')}. Le ${T_('narrateur')}, qui dit « je », vient de s'installer dans un vieux moulin de Provence. Il raconte avec humour l'étonnement des habitants : les lapins, qui s'enfuient (« frrt ! », une ${T_('onomatopée')}), et un vieux hibou, « le locataire du premier ». Il parle des animaux comme de personnes : c'est une ${T_('personnification')}.`,
        suite: { texte: `N'importe ! tel qu'il est, avec ses yeux clignotants et sa mine renfrognée, ce locataire silencieux me plaît encore mieux qu'un autre, et je me suis empressé de lui renouveler son bail.` },
        imiter: [
          ['Tu écris à un ami pour raconter ton arrivée dans une maison de vacances. Quel début imite Daudet ?', 'Ce sont les hirondelles qui ont été surprises ! Elles croyaient la maison à elles.', ['La maison de vacances a quatre chambres.', 'Cher ami, je vais bien.'], 'Comme Daudet, on commence par l\'<strong>étonnement des animaux</strong>, avec humour.'],
          ['Quelle phrase imite la façon dont Daudet parle du hibou comme d\'une personne ?', 'Le voisin du grenier, un vieux chat grincheux, m\'a regardé de haut.', ['Il y a un chat dans le grenier.', 'Le chat est un animal.'], 'On présente l\'animal comme un <strong>voisin</strong> : c\'est une personnification.'],
        ] },
      { id: 'hugo-etaples', titre: 'J\'ai tracé ton nom sur le sable', source: 'Victor Hugo, lettre à sa fille Léopoldine, Étaples, 3 septembre 1837 (<em>Correspondance</em>)', img: 'Léopoldine au Livre d\'Heures, 768.jpg', leg: 'Léopoldine Hugo, peinte par Auguste de Châtillon en 1835',
        texte: `Étaples, près Boulogne-sur-Mer, 3 septembre, 9 heures du soir.
J'ai passé Dunkerque, j'ai passé Calais, j'ai passé Boulogne-sur-Mer, ma Didine bien-aimée, et j'ai déjà relu bien des fois tes deux gentilles petites lettres. Je viens de me promener au bord de la mer en pensant à toi, mon pauvre petit ange. J'ai cueilli pour toi cette fleur dans la dune. C'est une pensée sauvage qu'a arrosée plus d'une fois l'écume de l'océan. Garde-la pour l'amour de ton petit père qui t'aime tant.
Et puis, mon ange, j'ai tracé ton nom sur le sable : Didi. La vague de la haute mer l'effacera cette nuit, mais ce que rien n'effacera, c'est l'amour que ton père a pour toi.
Ton petit père,
V.`,
        q: [
          ['D\'où Victor Hugo écrit-il cette lettre ?', 'd\'Étaples, au bord de la mer', ['de Paris', 'de Calais'], 'Le lieu et la date sont en haut de la lettre : « <strong>Étaples</strong>, près Boulogne-sur-Mer ».'],
          ['Quelles villes a-t-il traversées ?', 'Dunkerque, Calais et Boulogne-sur-Mer', ['Paris et Lyon', 'Rouen et Le Havre'], '« J\'ai passé Dunkerque, j\'ai passé Calais, j\'ai passé Boulogne-sur-Mer » : la répétition de « j\'ai passé » montre le long voyage.'],
          ['Que glisse-t-il dans la lettre ?', 'une fleur cueillie dans la dune', ['un coquillage', 'une photographie'], '« J\'ai cueilli pour toi cette fleur dans la dune. »'],
          ['Une « pensée » : quels sont les deux sens de ce mot ici ?', 'une fleur, et une pensée pour sa fille', ['un livre et une idée', 'une vague et un nuage'], 'La <strong>pensée</strong> est une fleur ; c\'est aussi le fait de penser à quelqu\'un. Hugo joue sur les deux sens.'],
          ['Qu\'a-t-il écrit sur le sable ?', 'le nom de sa fille, « Didi »', ['son propre nom', 'un poème'], '« J\'ai tracé ton nom sur le sable : Didi. »'],
          ['Que veut dire la dernière phrase avant la signature ?', 'la mer effacera le nom, mais jamais l\'amour du père', ['le père oubliera sa fille', 'il faut éviter la mer la nuit'], 'Le nom s\'efface, l\'amour reste : c\'est une <strong>opposition</strong> pleine de tendresse.'],
          ['À quel genre de textes appartient ce texte ?', 'une lettre', ['un récit d\'aventure', 'une fable'], 'Un lieu, une date, un destinataire (« ma Didine »), une signature : c\'est une <strong>lettre</strong>.'],
        ],
        bilan: `Ce texte est une ${T_('lettre')} de ${T_('Victor Hugo')} à sa fille Léopoldine. Il voyage au bord de la mer, à Étaples. Il lui envoie une fleur, une « pensée » : le mot a deux ${T_('sens')}. Il a écrit son nom sur le sable ; la mer l'effacera, mais pas son amour : c'est une ${T_('opposition')}. La lettre commence par un ${T_('lieu')} et une ${T_('date')}, et finit par une ${T_('signature')}.`,
        suite: { texte: `Tout le jour je regardais les églises et les peintures, et puis, le soir, je regardais le ciel, et je songeais encore à toi, ma Didine, en voyant cette belle constellation, ce beau chariot de Dieu, que je t'ai appris à distinguer parmi les étoiles. Vois, mon enfant, comme Dieu est grand, et comme nous sommes petits : où nous mettons des taches d'encre, il pose des soleils.` },
        imiter: [
          ['Quelle phrase imite « J\'ai passé Dunkerque, j\'ai passé Calais, j\'ai passé Boulogne » ?', 'J\'ai vu Lyon, j\'ai vu Marseille, j\'ai vu Nice.', ['Je suis allé dans plusieurs villes.', 'Lyon est une grande ville.'], 'Une <strong>répétition</strong> du même verbe pour dire le long voyage.'],
          ['Quelle phrase imite l\'opposition « La vague l\'effacera, mais ce que rien n\'effacera, c\'est l\'amour » ?', 'Le vent emportera cette feuille, mais rien n\'emportera mon amitié pour toi.', ['Le vent emporte les feuilles.', 'Je t\'aime beaucoup.'], 'Une chose fragile <strong>opposée</strong> à un sentiment qui dure.'],
        ] },
      { id: 'hugo-juin', titre: 'Je te réponds tout de suite', source: 'Victor Hugo, lettre à sa fille Léopoldine, 25 juin 1839 (<em>Correspondance</em>)', img: 'Léopoldine au Livre d\'Heures, 768.jpg', leg: 'Léopoldine Hugo, peinte par Auguste de Châtillon en 1835',
        texte: `Mardi, 25 juin, 8 h. du soir.
Je te réponds tout de suite, chère enfant, afin que cette lettre t'arrive avant ton départ. Ton petit billet m'a fait bien plaisir. Tu t'amuses, tu es contente, cela suffit à tes parents, ma fille ; nous te sentons heureuse, nous sommes heureux.
Il ne faut pas t'étonner si ta bonne mère ne t'a pas écrit. Elle est bien occupée, tu le sais. Elle a toute la maison à tenir, et elle passe tous les jours quatre heures à faire travailler ce pauvre ange de Dédé.
Moi je te remercie d'avoir copié ces vers. J'ai pris quelques heures aux promenades, aux jeux, aux causeries sous les arbres ; mais puisque cela ne t'a pas ennuyée, je suis content. Cela t'a fait penser à ton père qui n'a besoin de rien pour penser à toi.`,
        q: [
          ['Pourquoi Victor Hugo répond-il « tout de suite » ?', 'pour que la lettre arrive avant le départ de sa fille', ['parce qu\'il est en colère', 'parce qu\'il part en voyage'], '« Afin que cette lettre t\'arrive avant ton départ. »'],
          ['Qu\'est-ce qui suffit au bonheur des parents ?', 'savoir leur fille heureuse', ['recevoir de l\'argent', 'qu\'elle rentre vite'], '« Tu t\'amuses, tu es contente, cela suffit à tes parents. »'],
          ['Pourquoi la mère n\'a-t-elle pas écrit ?', 'elle est très occupée par la maison et par Dédé', ['elle est fâchée', 'elle est en voyage'], 'Elle a « toute la maison à tenir » et fait travailler Dédé quatre heures par jour.'],
          ['Qui est Dédé ?', 'la petite sœur de Léopoldine', ['le chien de la famille', 'la cuisinière'], 'Dédé, c\'est Adèle, la plus jeune des enfants : la mère la « fait travailler ».'],
          ['Qu\'a fait Léopoldine pour son père ?', 'elle a copié des vers', ['elle a dessiné', 'elle a cuisiné'], '« Je te remercie d\'avoir copié ces vers » : les poèmes de son père.'],
          ['Que veut dire « ton père qui n\'a besoin de rien pour penser à toi » ?', 'il pense à elle tout le temps, sans qu\'on le lui rappelle', ['il l\'a oubliée', 'il veut un cadeau'], 'C\'est une façon tendre de dire qu\'elle est <strong>toujours</strong> dans ses pensées.'],
          ['À quel genre de textes appartient ce texte ?', 'une lettre', ['un poème', 'un documentaire'], 'Une date, une heure, une réponse à un « petit billet » : c\'est une <strong>lettre</strong>.'],
        ],
        bilan: `Ce texte est une ${T_('lettre')} de ${T_('Victor Hugo')} à sa fille Léopoldine. Il ${T_('répond')} tout de suite à son « petit billet », pour que la lettre arrive avant son départ. Il est heureux de la savoir heureuse, explique pourquoi sa mère n'a pas écrit, et la remercie d'avoir copié ses vers. La dernière phrase montre sa ${T_('tendresse')}. La lettre commence par une ${T_('date')} et une ${T_('heure')}.`,
        imiter: [
          ['Tu réponds à une lettre. Quel début imite celui de Victor Hugo ?', 'Je te réponds tout de suite, chère cousine, pour que ma lettre arrive avant ton anniversaire.', ['Bonjour cousine.', 'Les lettres arrivent par la poste.'], 'On dit qu\'on <strong>répond</strong>, et pourquoi on se dépêche.'],
          ['Quelle phrase de fin imite « ton père qui n\'a besoin de rien pour penser à toi » ?', 'ta sœur, qui n\'a pas besoin d\'une photo pour se souvenir de ton sourire', ['ta sœur', 'à bientôt'], 'Une <strong>phrase tendre</strong>, qui dit qu\'on pense à l\'autre sans cesse.'],
        ] },
    ],
    bd: [
      { id: 'piege', titre: 'Un drôle de piège', source: 'Benjamin Rabier, image d\'Épinal (Imagerie Pellerin, n° 369)', bd: true,
        img: "Série aux armes d'Epinal. N° 369, Histoires & scènes humoristiques, contes moraux, merveilleux. Un drôle de piège - estampe - Benjamin Rabier - btv1b55001822s.jpg",
        leg: 'Une planche de Benjamin Rabier, en six cases, imprimée à Épinal',
        cases: [
          `Un pigeon mort, un bloc de bois, une corde, une bougie et un âne… c'est tout ; avec cela vous êtes sûr de votre affaire. Après avoir attaché le pigeon mort et la bougie allumée aux deux extrémités de la corde, puis l'âne à un piquet, vous adoptez le dispositif figuré ci-dessus, en ayant soin de bien calculer vos distances.`,
          `L'âne, sentant une douce chaleur vers le creux de l'estomac, sommeille paisiblement en faisant sa digestion. Maître Renard, n'entendant aucun bruit, se glisse sournoisement entre l'âne et le bloc. Après quelques instants d'attente, le prudent animal se dresse et jette sur le pigeon des regards de convoitise.`,
          `Succombant à la tentation, il se décide enfin à sauter sur le bloc, et à saisir sa proie, qu'il tire violemment à lui… c'est là le moment psychologique : grâce à sa disposition, la corde entraîne la bougie, qui, glissant entre les pattes du bourricot, vient passer juste sous l'extrémité de sa queue, et met ainsi le feu à la touffe de poils qui en fait l'ornement.`,
          `Cette sensation aussi douloureuse qu'inattendue trouble désagréablement Maître Aliboron dans sa somnolence ; son mécontentement se traduit par une formidable ruade, qui, si les distances ont été convenablement calculées, atteint le renard en plein corps et l'envoie, broyé, à plusieurs pieds dans les airs.`,
          `Et si, en outre, vous avez eu l'ingénieuse idée de placer votre piège à portée convenable du baquet d'eau qui sert aux ébats de vos canards, il y a des chances pour que le résultat soit plus complet encore, le renard pouvant fort bien, avec la guigne qui le poursuit, y piquer une tête en retombant.`,
          `Il vous suffit alors de le cueillir, à la grande joie de toute la basse-cour. Comme je vous le disais, c'est donc un piège très simple : le tout est de savoir s'en servir…`,
        ],
        q: [
          ['Que veut-on attraper avec ce piège ?', 'un renard qui mange les volailles', ['un lapin', 'un loup'], 'Le titre de la planche le dit : se débarrasser d\'un renard « qui a la mauvaise habitude de dévorer vos volailles ».'],
          ['Que met-on sur le bloc de bois pour attirer le renard ?', 'un pigeon mort', ['un morceau de fromage', 'une poule vivante'], 'Case 1 : le pigeon mort est attaché à un bout de la corde.'],
          ['Qu\'y a-t-il à l\'autre bout de la corde ?', 'une bougie allumée, sous la queue de l\'âne', ['une cloche', 'une pierre'], 'Cases 1 et 3 : quand le renard tire le pigeon, la bougie glisse sous la queue de l\'âne.'],
          ['Que fait l\'âne quand la bougie lui brûle la queue ?', 'une formidable ruade', ['il s\'enfuit', 'il se met à braire'], 'Case 4 : l\'âne lance une <strong>ruade</strong>, un grand coup de pattes arrière, qui envoie le renard en l\'air.'],
          ['Où tombe le renard ?', 'dans le baquet d\'eau des canards', ['sur le toit', 'dans la forêt'], 'Case 5 : il pique une tête dans le <strong>baquet</strong> des canards.'],
          ['« Maître Aliboron » : qui désigne-t-on ainsi ?', 'l\'âne', ['le renard', 'le fermier'], 'C\'est un vieux surnom de l\'<strong>âne</strong>, que La Fontaine emploie déjà. Le renard, lui, est « Maître Renard ».'],
          ['Le texte s\'adresse au lecteur (« vous »). Pourquoi ?', 'pour faire comme un mode d\'emploi, de façon comique', ['parce que c\'est une lettre', 'parce que le lecteur est un renard'], 'La planche imite un <strong>mode d\'emploi</strong> sérieux pour un piège farfelu : c\'est ce qui fait rire.'],
          ['Combien de cases compte la planche ?', 'six', ['quatre', 'dix'], 'Trois rangées de deux images : six <strong>cases</strong>, chacune avec sa <strong>légende</strong> dessous.'],
        ],
        bilan: `Ce texte est une ${T_('histoire en images')}, l'ancêtre de la ${T_('bande dessinée')}, de ${T_('Benjamin Rabier')}. En six ${T_('cases')}, avec une ${T_('légende')} sous chaque image, elle explique comme un ${T_('mode d\'emploi')} un piège farfelu : le renard tire un pigeon mort, une bougie brûle la queue de l'âne, l'âne lance une ruade et le renard tombe dans le baquet des canards. L'histoire est ${T_('comique')}.`,
        imiter: [
          ['Quelle légende imite le ton de mode d\'emploi de la planche ?', 'Prenez ensuite un seau d\'eau, placez-le avec soin au-dessus de la porte, et attendez le visiteur.', ['Le renard est roux.', 'Il était une fois un renard.'], 'Des <strong>verbes à l\'impératif</strong> (« prenez », « placez ») et le « vous » : le ton du mode d\'emploi.'],
          ['Quelle bulle pourrait dire le renard à la case 4, dans une BD moderne ?', '« Aïïïe ! »', ['« L\'âne lance une ruade. »', '« Maître Aliboron sommeille. »'], 'Une <strong>bulle</strong> contient les paroles ou les cris du personnage ; la légende raconte.'],
        ] },
    ],
    doc: [
      { id: 'cigalefabre', titre: 'La Cigale et la Fourmi, vues par un savant', source: 'Jean-Henri Fabre, <em>Souvenirs entomologiques</em>, cinquième série, 1897', img: 'Lyristes plebejus3.jpg', leg: 'Une cigale de Provence',
        texte: `Qui ne connaît, au moins de nom, la Cigale ? Sa réputation de chanteuse passionnée, imprévoyante de l'avenir, a servi de thème à nos premiers exercices de mémoire. En de petits vers, aisément appris, on nous la montre fort dépourvue quand la bise est venue et courant crier famine chez la Fourmi, sa voisine.
La plupart ignorent le chant de la Cigale, cantonnée dans la région de l'olivier : nous savons tous, grands et petits, sa déconvenue auprès de la Fourmi.
L'enfant est le conservateur par excellence. Avec lui se conserveront les grossiers non-sens qui font le tissu de la fable : la Cigale souffrira toujours de la faim quand viendront les froids, bien qu'il n'y ait plus de Cigales en hiver ; elle demandera toujours l'aumône de quelques grains de blé, nourriture incompatible avec son délicat suçoir ; en suppliante, elle fera la quête de mouches et de vermisseaux, elle qui ne mange jamais.`,
        q: [
          ['De quelle fable parle Fabre ?', 'La Cigale et la Fourmi, de La Fontaine', ['Le Corbeau et le Renard', 'Le Loup et l\'Agneau'], 'Il cite la Cigale « fort dépourvue quand la bise est venue », chez la Fourmi.'],
          ['Où vit la cigale, d\'après Fabre ?', 'dans le Midi, la région de l\'olivier', ['partout en France', 'dans les montagnes'], 'Elle est « cantonnée dans la région de l\'olivier » : le sud de la France.'],
          ['Quelle première erreur de la fable Fabre relève-t-il ?', 'il n\'y a plus de cigales en hiver', ['les cigales ne chantent pas', 'les fourmis n\'existent pas'], 'La Cigale ne peut pas avoir faim l\'hiver : « il n\'y a plus de Cigales en hiver ».'],
          ['Pourquoi la cigale ne peut-elle pas manger de grains de blé ?', 'elle n\'a pas de mâchoires, mais un suçoir', ['elle n\'aime pas le blé', 'le blé est trop cher'], 'Son « délicat <strong>suçoir</strong> » lui sert à aspirer la sève des arbres.'],
          ['Que veut dire « l\'enfant est le conservateur par excellence » ?', 'ce qu\'un enfant apprend par cœur, il le garde toute sa vie', ['les enfants aiment les vieilles choses', 'les enfants gardent leurs jouets'], 'Les fables apprises enfant restent en mémoire, même quand elles disent des choses fausses.'],
          ['Que cherche à montrer ce texte ?', 'que la fable se trompe sur la vraie vie de la cigale', ['que La Fontaine est un mauvais poète', 'que les fourmis sont méchantes'], 'Fabre <strong>corrige</strong> les erreurs scientifiques de la fable.'],
          ['À quel genre de textes appartient ce texte ?', 'un documentaire scientifique', ['une fable', 'un conte'], 'Un savant, l\'entomologiste Fabre, <strong>explique</strong> la vraie vie d\'un insecte : c\'est un documentaire.'],
        ],
        bilan: `Ce texte est un ${T_('documentaire')} du savant ${T_('Jean-Henri Fabre')}, spécialiste des insectes. Il parle de la fable de La Fontaine, La Cigale et la Fourmi, que tous les enfants apprennent par cœur, et en ${T_('corrige')} les erreurs : il n'y a plus de cigales en hiver, et la cigale, qui a un ${T_('suçoir')}, ne mange ni grain, ni mouche, ni vermisseau. Il distingue la ${T_('fiction')} de la ${T_('réalité')}.`,
        suite: { texte: `À qui revient la responsabilité de ces étranges erreurs ? La Fontaine, qui nous charme dans la plupart de ses fables par une exquise finesse d'observation, est ici bien mal inspiré. Il connaît à fond ses premiers sujets, le Renard, le Loup, le Chat, le Bouc, le Corbeau, le Rat, la Belette et tant d'autres. Mais la Cigale est étrangère là où gambade Jeannot Lapin ; La Fontaine ne l'a jamais entendue, ne l'a jamais vue.` },
        imiter: [
          ['Quelle phrase corrige une autre fable, à la manière de Fabre ?', 'Le corbeau ne mange guère de fromage, et il chante fort mal : le renard le savait bien !', ['Le corbeau est noir et le renard est roux.', 'Il était une fois un corbeau.'], 'On oppose la <strong>fable</strong> et la <strong>réalité</strong> observée par le savant.'],
          ['Quelle phrase pourrait être ajoutée au documentaire ?', 'Seul le mâle chante, en faisant vibrer de petites membranes sur son ventre.', ['La cigale chante pour être heureuse.', 'Les cigales sont jolies.'], 'Un <strong>fait vrai</strong> et précis sur l\'insecte.'],
        ] },
      { id: 'hirondelles', titre: 'Les hirondelles', source: 'Jean-Henri Fabre, <em>Les Auxiliaires</em>, 1873 (chapitre XXIX)', img: 'Barn Swallow (Hirundo rustica) (10).jpg', leg: 'Des hirondelles rustiques',
        texte: `Voici des tribus qui se livrent à la grande chasse aérienne, qui poursuivent au vol, dans les plaines de l'air, moucherons, phalènes, teignes, cousins, scarabées. Il leur faut un bec court, mais très largement ouvert, qui happe sûrement les moucherons au passage, un bec où la proie s'engouffre toute seule sans que l'oiseau ralentisse un instant son essor. Mais il faut avant tout des ailes infatigables, rapides, que ne lasse pas la fuite désespérée d'un gibier lancé à toute vitesse. Bec démesurément fendu, ailes excessives, tel doit être en résumé l'oiseau des grandes chasses aériennes.
En tête est l'hirondelle, chauve-souris du plein jour, comme la chauve-souris est l'hirondelle des premières ombres de la nuit. L'une et l'autre chassent les insectes volants ; elles les poursuivent en des allées et des venues sans fin, croisées et recroisées de mille façons.`,
        q: [
          ['Que chassent les hirondelles ?', 'des insectes volants', ['des souris', 'des poissons'], 'Moucherons, phalènes, teignes, cousins : des <strong>insectes</strong>, attrapés en vol.'],
          ['Comment est le bec de l\'hirondelle ?', 'court, mais très largement ouvert', ['long et pointu', 'crochu'], 'Un bec « court, mais très largement ouvert », où « la proie s\'engouffre toute seule ».'],
          ['Pourquoi lui faut-il des ailes infatigables ?', 'pour poursuivre longtemps des insectes rapides', ['pour porter de lourdes proies', 'pour nager'], 'Il faut suivre « la fuite désespérée d\'un gibier lancé à toute vitesse ».'],
          ['Que veut dire « l\'hirondelle, chauve-souris du plein jour » ?', 'elle chasse les insectes le jour, comme la chauve-souris la nuit', ['elle dort la tête en bas', 'elle a des ailes de peau'], 'Fabre <strong>compare</strong> les deux chasseuses d\'insectes : l\'une de jour, l\'autre de nuit.'],
          ['« Les plaines de l\'air » : de quelle figure s\'agit-il ?', 'une métaphore', ['une comparaison avec « comme »', 'une onomatopée'], 'Le ciel devient une <strong>plaine</strong> où l\'on chasse : c\'est une métaphore.'],
          ['Comment le texte est-il organisé ?', 'il décrit d\'abord ce qu\'il faut à un chasseur volant, puis présente l\'hirondelle', ['il raconte une histoire', 'il donne une liste de chiffres'], 'D\'abord les <strong>caractéristiques</strong> (bec, ailes), puis l\'<strong>exemple</strong> : l\'hirondelle.'],
          ['À quel genre de textes appartient ce texte ?', 'un documentaire', ['un poème', 'une lettre'], 'Il <strong>explique</strong> comment l\'hirondelle est faite pour chasser : c\'est un documentaire.'],
        ],
        bilan: `Ce texte est un ${T_('documentaire')} de ${T_('Jean-Henri Fabre')}. Il ${T_('explique')} ce qu'il faut à un oiseau pour chasser les insectes en vol : un bec court mais très large, et des ailes infatigables. L'hirondelle en est le meilleur exemple : c'est « la chauve-souris du plein jour », une ${T_('comparaison')}. « Les plaines de l'air » est une ${T_('métaphore')}.`,
        imiter: [
          ['Quelle phrase imite « l\'hirondelle, chauve-souris du plein jour » ?', 'le hibou, aigle de la nuit', ['le hibou, oiseau de nuit', 'le hibou est gris'], 'Même construction : un animal comparé à un autre, <strong>d\'un autre moment</strong>.'],
          ['Quelle phrase pourrait être ajoutée au documentaire ?', 'À l\'automne, les hirondelles partent pour l\'Afrique, où les insectes ne manquent pas.', ['Les hirondelles sont mes oiseaux préférés.', 'Une hirondelle magique parlait aux enfants.'], 'Un <strong>fait vrai</strong> : la migration.'],
        ] },
    ],
  },
  /* ====================================== 6e – 5e ====================================== */
  65: {
    recit: [
      { from: ['65', 'L\'Odyssée (le début)'], img: 'John William Waterhouse - Ulysses and the Sirens - Google Art Project.jpg', leg: 'Ulysse et les Sirènes, peint par John William Waterhouse en 1891',
        bilan: `Ce texte est le début de l'${T_('Odyssée')}, une ${T_('épopée')} d'${T_('Homère')}, traduite par Leconte de Lisle. Le poète ${T_('invoque')} la Muse, déesse de l'inspiration, pour chanter Ulysse, « cet homme subtil », c'est-à-dire rusé, qui a pris Troie et erré longtemps sur la mer avant de rentrer chez lui. Le ${T_('registre')} est ${T_('épique')}.`,
        suite: { resume: 'Après la guerre de Troie, Ulysse met dix ans à rentrer à Ithaque. Il affronte le Cyclope, la magicienne Circé, les Sirènes, la tempête. Pendant ce temps, sa femme Pénélope repousse les prétendants. À la fin, Ulysse rentre déguisé en mendiant, se fait reconnaître et chasse les prétendants.' } },
      { id: 'cyclope', titre: 'Ulysse et le Cyclope', source: 'Homère, <em>L\'Odyssée</em>, chant IX, traduction de Leconte de Lisle, 1867 (extrait)', img: 'Jakob Jordaens 009.jpg', leg: 'Ulysse dans la caverne de Polyphème, peint par Jacob Jordaens vers 1635',
        texte: `Le soir, le Kyklôps revint, ramenant ses troupeaux du pâturage ; et, aussitôt, il les poussa tous dans la vaste caverne. Puis, il plaça l'énorme pierre devant l'entrée. Ayant achevé tout ce travail à la hâte, il saisit de nouveau deux de mes compagnons et prépara son repas. Alors, tenant dans mes mains une coupe de vin noir, je m'approchai du Kyklôps et je lui dis :
— Kyklôps, prends et bois ce vin après avoir mangé des chairs humaines, afin de savoir quel breuvage renfermait notre nef.
Je parlai ainsi, et il prit et but plein de joie ; puis, ayant bu le doux breuvage, il m'en demanda de nouveau :
— Donne-m'en encore, cher, et dis-moi promptement ton nom, afin que je te fasse un présent hospitalier dont tu te réjouisses.
Il parla ainsi, et de nouveau je lui donnai ce vin ardent. Et je lui en offris trois fois, et trois fois il le but dans sa démence. Mais dès que le vin eut troublé son esprit, alors je lui parlai ainsi en paroles flatteuses :
— Kyklôps, tu me demandes mon nom illustre. Je te le dirai, et tu me feras le présent hospitalier que tu m'as promis. Mon nom est Personne. Mon père et ma mère et tous mes compagnons me nomment Personne.
Je parlai ainsi, et, dans son âme farouche, il me répondit :
— Je mangerai Personne après tous ses compagnons, tous les autres avant lui. Ceci sera le présent hospitalier que je te ferai.`,
        q: [
          ['Qui raconte cet épisode ?', 'Ulysse lui-même, qui dit « je »', ['le Cyclope', 'un compagnon d\'Ulysse'], '« Je m\'approchai du Kyklôps » : dans ce chant, Ulysse raconte ses aventures à la <strong>première personne</strong>.'],
          ['Qu\'est-ce que le Kyklôps ?', 'un Cyclope, un géant qui n\'a qu\'un œil', ['un dieu de la mer', 'un navire'], 'Leconte de Lisle garde l\'orthographe grecque : <strong>Kyklôps</strong>, le Cyclope Polyphème.'],
          ['Pourquoi Ulysse et ses compagnons ne peuvent-ils pas sortir ?', 'une énorme pierre ferme l\'entrée de la caverne', ['ils sont attachés', 'la mer monte'], '« Il plaça l\'énorme pierre devant l\'entrée. »'],
          ['Pourquoi Ulysse fait-il boire du vin au Cyclope ?', 'pour l\'enivrer et le rendre moins méfiant', ['pour lui faire plaisir', 'pour le soigner'], '« Dès que le vin eut troublé son esprit » : Ulysse prépare sa <strong>ruse</strong>.'],
          ['Pourquoi Ulysse dit-il s\'appeler « Personne » ?', 'pour que les autres Cyclopes ne comprennent pas qui l\'attaque', ['pour être modeste', 'parce qu\'il a oublié son nom'], 'Plus tard, le Cyclope criera « Personne me tue ! », et ses voisins ne viendront pas l\'aider.'],
          ['Quel est le « présent hospitalier » promis par le Cyclope ?', 'manger Ulysse en dernier', ['un trésor', 'un bateau'], 'C\'est un cadeau terrible et ironique : « Je mangerai Personne après tous ses compagnons ».'],
          ['Quelle qualité d\'Ulysse ce passage met-il en valeur ?', 'la ruse', ['la force', 'la beauté'], 'Ulysse ne peut pas vaincre le géant par la force : il le vainc par la <strong>ruse</strong>.'],
          ['À quel genre de textes appartient ce texte ?', 'l\'épopée', ['le roman policier', 'la fable'], 'Un héros, un monstre, des exploits racontés en grand : c\'est une <strong>épopée</strong>.'],
        ],
        bilan: `Ce texte est un extrait de l'${T_('Odyssée')}, l'${T_('épopée')} d'${T_('Homère')}. ${T_('Ulysse')} raconte lui-même, à la ${T_('première personne')}, comment il a été enfermé avec ses compagnons dans la caverne du Cyclope, qui les dévore. Il l'enivre avec du vin et lui dit s'appeler « Personne » : c'est une ${T_('ruse')}. Le Cyclope promet, comme cadeau, de le manger en dernier. Le registre est ${T_('épique')}.`,
        suite: { resume: 'Quand le Cyclope s\'endort, Ulysse et ses compagnons lui crèvent son œil unique avec un pieu durci au feu. Polyphème hurle « Personne me tue ! », et les autres Cyclopes, croyant qu\'il délire, repartent. Le lendemain, les Grecs s\'échappent cachés sous le ventre des moutons.' },
        imiter: [
          ['Quelle phrase garde le style de la traduction de Leconte de Lisle ?', 'Il parla ainsi, et le sommeil qui dompte tout le saisit.', ['Il dit ça et s\'endormit direct.', 'Le Cyclope dort.'], 'Les formules qui reviennent (« Il parla ainsi », « Je parlai ainsi ») sont typiques de l\'<strong>épopée</strong>.'],
          ['Tu inventes une autre ruse de héros, avec un jeu de mots sur un nom. Laquelle ?', 'Je dis à la sorcière : « Mon nom est Rien. » Et quand elle cria « Rien m\'a trompée ! », on rit d\'elle.', ['Je frappai la sorcière avec mon épée.', 'Je m\'enfuis en courant.'], 'Même <strong>jeu de mots</strong> sur le nom, comme « Personne ».'],
        ] },
      { id: 'renart', titre: 'Renart et les marchands de poisson', source: 'Paulin Paris, <em>Les Aventures de maître Renart et d\'Ysengrin son compère</em>, 1861, d\'après le <em>Roman de Renart</em> (orthographe modernisée)', img: 'ProcesDeRenart-BNF.jpg', leg: 'Renart, dans un manuscrit du Roman de Renart (Moyen Âge)',
        texte: `Renart n'avait pas toujours le temps à souhait. Quand le doux temps d'été faisait place au rigoureux hiver, il était souvent à bout de provisions. Un de ces tristes jours de profonde disette, il sortit de Maupertuis, déterminé à n'y rentrer que les poches gonflées.
Enfin il entend un mouvement de roues. C'étaient des marchands qui revenaient des bords de la mer, ramenant des harengs frais ; leurs paniers crevaient sous le poids des anguilles et des lamproies.
Son plan est bientôt fait : il rampe sans être aperçu jusqu'au milieu du chemin, il s'étend et se vautre, jambes écartées, dents rechignées, la langue pantelante, sans mouvement et sans haleine. La voiture avance ; un des marchands regarde, voit un corps immobile : « C'est un goupil, dit l'autre ; descendons, emparons-nous-en. » Ils le poussent du pied, le pincent et le tirent ; et comme ils le voient immobile, ils ne doutent pas qu'il ne soit mort. « Que peut valoir sa pelisse ? — Quatre livres, dit l'un. — Dites cinq, reprend l'autre. Jetons-le sur la charrette. »
Ainsi dit, ainsi fait. Pendant qu'ils se promettent de découdre, en arrivant, la robe de Renart, celui-ci ne s'en inquiète guère ; il sait qu'entre faire et dire il y a souvent un long trajet.`,
        q: [
          ['Pourquoi Renart sort-il de chez lui ?', 'c\'est l\'hiver et il n\'a plus de provisions', ['il veut se promener', 'il cherche un ami'], '« Il était souvent à bout de provisions » ; c\'est un jour de « profonde disette ».'],
          ['Comment s\'appelle le terrier de Renart ?', 'Maupertuis', ['Malebranche', 'Ysengrin'], '« Il sortit de <strong>Maupertuis</strong> », son château-terrier.'],
          ['Que transportent les marchands ?', 'des harengs, des anguilles et des lamproies', ['du blé', 'des poules'], 'Ils reviennent de la mer avec du <strong>poisson</strong>.'],
          ['Quelle ruse utilise Renart ?', 'il fait le mort au milieu du chemin', ['il se déguise en marchand', 'il achète le poisson'], 'Il s\'étend « sans mouvement et sans haleine » : il <strong>fait le mort</strong>.'],
          ['Qu\'est-ce qu\'un goupil ?', 'un renard, dans l\'ancien français', ['un loup', 'un chien'], 'Au Moyen Âge, le renard s\'appelait le <strong>goupil</strong>. Le nom « Renart » est devenu si célèbre qu\'il a remplacé le mot !'],
          ['Pourquoi les marchands le prennent-ils ?', 'pour vendre sa fourrure', ['pour le soigner', 'pour l\'enterrer'], '« Que peut valoir sa pelisse ? » La <strong>pelisse</strong>, c\'est sa fourrure.'],
          ['« Entre faire et dire il y a souvent un long trajet » : que pense Renart ?', 'les marchands parlent, mais il ne les laissera pas faire', ['il va être tué', 'il a peur'], 'C\'est un <strong>proverbe</strong> : ce qu\'on annonce ne se réalise pas toujours.'],
          ['À quel genre de textes appartient ce texte ?', 'un récit du Moyen Âge, avec des animaux qui agissent comme des hommes', ['un documentaire sur les renards', 'une lettre'], 'Le <strong>Roman de Renart</strong> raconte, au Moyen Âge, les ruses d\'un renard rusé.'],
        ],
        bilan: `Ce texte est un épisode du ${T_('Roman de Renart')}, un ${T_('récit du Moyen Âge')}, raconté en français moderne par Paulin Paris. En plein hiver, Renart a faim. Il fait le mort au milieu du chemin ; des marchands de poisson le jettent sur leur charrette pour vendre sa fourrure. Mais Renart est ${T_('rusé')}, et il pense déjà à la suite. Le ${T_('registre')} est ${T_('comique')}.`,
        suite: { texte: `Sans perdre de temps, il étend la patte sur le bord d'un panier, et tire à lui deux douzaines des plus beaux harengs. Dans le panier voisin frétillaient les anguilles : il en passe plusieurs dans des ardillons d'osier, s'en fait une triple ceinture, et se coule sans bruit hors de la voiture. « Dieu vous maintienne en joie, beaux vendeurs de poisson ! leur cria-t-il. J'ai fait avec vous un partage de frère : j'ai mangé vos plus gros harengs et j'emporte vos meilleures anguilles ; mais je laisse le plus grand nombre. »` },
        imiter: [
          ['Tu écris une autre ruse de Renart. Quelle phrase imite le modèle ?', 'Son plan est bientôt fait : il se roule dans la farine et se fait passer pour un agneau.', ['Renart acheta des poules au marché.', 'Le renard vit dans la forêt.'], 'Même formule que le modèle (« Son plan est bientôt fait ») et une <strong>ruse</strong> de déguisement.'],
          ['Quelle réplique moqueuse imite celle de Renart aux marchands ?', '« Merci, berger ! Gardez la laine, j\'emporte les agneaux ! »', ['« Pardon, berger. »', '« Au revoir. »'], 'Renart <strong>se moque</strong> de ses victimes en partant.'],
        ] },
    ],
    poesie: [
      { from: ['65', 'Demain, dès l\'aube'], img: 'Villequier.JPG', leg: 'Villequier, au bord de la Seine, où repose Léopoldine Hugo',
        bilan: `Ce texte est un ${T_('poème')} de ${T_('Victor Hugo')}, tiré des Contemplations. Le poète annonce un long voyage à pied, à l'aube, sans rien regarder autour de lui. On croit à un rendez-vous amoureux ; mais le dernier vers révèle qu'il va sur une ${T_('tombe')} : celle de sa fille Léopoldine, noyée. Le ${T_('registre')} est ${T_('lyrique')}. Les vers sont des ${T_('alexandrins')}.` },
      { recite: 'mignonne', img: 'Redoute - Rosa gallica pontiana.jpg', leg: 'Une rose, peinte par Pierre-Joseph Redouté',
        bilan: `Ce texte est un ${T_('poème')} de ${T_('Pierre de Ronsard')}, poète de la Renaissance. Il invite une jeune fille à aller voir une rose : le matin, elle était belle ; le soir, elle a fané. La rose est un ${T_('symbole')} de la jeunesse, qui passe vite. Le poète conseille de profiter de sa jeunesse : « Cueillez votre jeunesse ». Le ${T_('registre')} est ${T_('lyrique')}.` },
      { recite: 'chanson-automne', img: 'Levitan Autumn leaves 1879 gtg.jpg', leg: 'Feuilles d\'automne, peintes par Isaac Levitan en 1879',
        bilan: `Ce texte est un ${T_('poème')} de ${T_('Paul Verlaine')}. Le son des violons de l'automne semble pleurer ; le poète, triste, se souvient du passé et se sent emporté comme une feuille morte : c'est une ${T_('comparaison')}. Les vers très courts donnent une ${T_('musique')} lente. Le ${T_('registre')} est ${T_('lyrique')} : le poète exprime sa ${T_('mélancolie')}.` },
    ],
    theatre: [
      { from: ['65', 'L\'Avare (acte IV, scène 7)'], theatre: true, img: 'Harpagon, dans la piece de l\'Avare (de Moliere) (BM 1871,1209.2550).jpg', leg: 'Harpagon, dans L\'Avare de Molière, gravure (British Museum)',
        bilan: `Ce texte est un ${T_('monologue')} tiré de L'Avare, une ${T_('comédie')} de ${T_('Molière')}. Harpagon, le vieil avare, découvre qu'on lui a volé sa cassette d'argent. Affolé, il crie au voleur, croit qu'on l'a assassiné et pose des questions sans réponse. La ${T_('didascalie')} dit ses gestes. Il ${T_('exagère')} tant qu'il en devient comique.`,
        suite: { texte: `HARPAGON. — N'est-il point là ? n'est-il point ici ? Qui est-ce ? Arrête. Rends-moi mon argent, coquin… Ah ! c'est moi. Mon esprit est troublé, et j'ignore où je suis, qui je suis, et ce que je fais.` } },
      { useLecture: ['65', 'theatre', 'jourdain'],
        bilan: `Ce texte est un extrait d'une ${T_('comédie')} de ${T_('Molière')}, Le Bourgeois gentilhomme. Monsieur Jourdain, un riche bourgeois qui veut devenir un homme de qualité, prend des leçons avec un maître de philosophie. Il découvre que tout ce qu'il dit est de la ${T_('prose')}, et qu'il en fait depuis quarante ans sans le savoir. Sa ${T_('naïveté')} fait rire : c'est un ${T_('comique de caractère')}.` },
      { useLecture: ['65', 'theatre', 'scapin'],
        bilan: `Ce texte est un extrait d'une ${T_('comédie')} de ${T_('Molière')}, Les Fourberies de Scapin. Le valet ${T_('rusé')} Scapin fait croire au vieux Géronte que son fils a été enlevé par un Turc, pour lui soutirer cinq cents écus. Géronte, ${T_('avare')}, répète sans cesse : « Que diable allait-il faire dans cette galère ? ». C'est un ${T_('comique de répétition')}.` },
    ],
    lettre: [
      { id: 'sevigne', titre: 'La chose la plus étonnante', source: 'Madame de Sévigné, lettre à monsieur de Coulanges, 15 décembre 1670 (extrait)', img: 'Léopoldine au Livre d\'Heures, 768.jpg', leg: 'Une jeune femme qui lit, peinte par Auguste de Châtillon en 1835',
        texte: `Je m'en vais vous mander la chose la plus étonnante, la plus surprenante, la plus merveilleuse, la plus miraculeuse, la plus triomphante, la plus étourdissante, la plus inouïe, la plus singulière, la plus extraordinaire, la plus incroyable, la plus imprévue, la plus grande, la plus petite, la plus rare, la plus commune, la plus éclatante, la plus secrète jusqu'à aujourd'hui, la plus brillante, la plus digne d'envie ; une chose que nous ne saurions croire à Paris, comment la pourrait-on croire à Lyon ? une chose qui fait crier miséricorde à tout le monde ; une chose enfin qui se fera dimanche, où ceux qui la verront croiront avoir la berlue. Je ne puis me résoudre à la dire, devinez-la, je vous le donne en trois ; jetez-vous votre langue aux chiens ? Hé bien ! il faut donc vous la dire : M. de Lauzun épouse dimanche au Louvre, devinez qui ? Je vous le donne en quatre, je vous le donne en dix, je vous le donne en cent.`,
        q: [
          ['Que veut dire « Je m\'en vais vous mander » ?', 'je vais vous annoncer par lettre', ['je vais vous commander', 'je vais vous demander'], 'Au dix-septième siècle, « <strong>mander</strong> », c\'est faire savoir, par lettre.'],
          ['Que remarque-t-on dans la première phrase ?', 'une très longue énumération d\'adjectifs', ['une question', 'des rimes'], 'La plus étonnante, la plus surprenante, la plus merveilleuse… C\'est une <strong>énumération</strong>, et une <strong>hyperbole</strong>.'],
          ['« La plus grande, la plus petite » : que remarque-t-on ?', 'des mots de sens contraires, pour s\'amuser', ['une erreur de l\'autrice', 'une rime'], 'Elle associe des <strong>contraires</strong> : c\'est un jeu, pour piquer la curiosité.'],
          ['Pourquoi Madame de Sévigné retarde-t-elle la nouvelle ?', 'pour créer du suspense et amuser son correspondant', ['parce qu\'elle l\'a oubliée', 'parce que c\'est un secret d\'État'], '« Devinez-la, je vous le donne en trois » : elle fait <strong>attendre</strong>, comme dans un jeu.'],
          ['Que veut dire « jetez-vous votre langue aux chiens ? »', 'renoncez-vous à deviner ?', ['avez-vous faim ?', 'êtes-vous fâché ?'], 'C\'est l\'ancienne forme de l\'expression « donner sa langue au chat ».'],
          ['Quelle est la nouvelle, enfin ?', 'Monsieur de Lauzun se marie dimanche au Louvre', ['le roi est mort', 'la guerre est déclarée'], '« M. de Lauzun épouse dimanche au Louvre »… et elle fait encore deviner avec qui !'],
          ['À quel genre de textes appartient ce texte ?', 'une lettre', ['une pièce de théâtre', 'un roman'], 'Madame de Sévigné est célèbre pour ses <strong>lettres</strong>, vivantes et pleines d\'esprit.'],
        ],
        bilan: `Ce texte est une ${T_('lettre')} de ${T_('Madame de Sévigné')}, écrivaine du dix-septième siècle. Elle annonce une nouvelle extraordinaire de la cour : le mariage de monsieur de Lauzun. Mais elle retarde la nouvelle pour créer du ${T_('suspense')}, avec une longue ${T_('énumération')} d'adjectifs, des ${T_('hyperboles')} et un jeu de devinettes. Le ton est vif et ${T_('plein d\'esprit')}.`,
        suite: { texte: `Il épouse, dimanche, au Louvre, avec la permission du roi, Mademoiselle, la grande Mademoiselle, Mademoiselle, petite-fille de Henri IV, cousine germaine du roi ; Mademoiselle, destinée au trône. Voilà un beau sujet de discourir. Si vous criez, si vous êtes hors de vous-mêmes, si vous dites que nous avons menti, que cela est faux, qu'on se moque de vous, nous trouverons que vous avez raison ; nous en avons fait autant que vous.` },
        imiter: [
          ['Quelle phrase imite le début de la lettre pour annoncer une nouvelle à un ami ?', 'Je vais t\'annoncer la nouvelle la plus folle, la plus drôle, la plus inattendue de l\'année !', ['Je vais te dire une nouvelle.', 'Il fait beau aujourd\'hui.'], 'Une <strong>énumération</strong> de superlatifs pour piquer la curiosité.'],
          ['Quelle phrase imite le jeu de devinette ?', 'Devine qui a gagné le concours ? Je te le donne en dix, je te le donne en cent !', ['Paul a gagné le concours.', 'Le concours était difficile.'], 'On fait <strong>attendre</strong> le lecteur, comme Madame de Sévigné.'],
        ] },
      { id: 'hugo-marseille', titre: 'On s\'en va, et l\'on revient', source: 'Victor Hugo, lettre à sa fille Léopoldine, Marseille, 3 octobre 1839 (<em>Correspondance</em>)', img: 'Léopoldine au Livre d\'Heures, 768.jpg', leg: 'Léopoldine Hugo, peinte par Auguste de Châtillon en 1835',
        texte: `Marseille, 3 octobre.
J'ai lu tes deux bonnes lettres, ma Didine, et elles m'ont donné bien de la joie. Tout ce que je vois, le beau ciel, les belles montagnes, la belle mer, tout cela n'est rien, vois-tu. Ma cheminée, mon vieux canapé bleu et vous tous sur mes genoux, cela vaut mieux que les Alpes et la Méditerranée. Je le sens bien profondément en ce moment où je suis seul lisant tes chères petites lettres avec les larmes aux yeux.
Dans une quinzaine de jours, je vous reverrai, je vous embrasserai, nous en aurons pour longtemps à être ensemble et je serai bien heureux.
Vois-tu, chère fille, on s'en va, parce qu'on a besoin de distraction, et l'on revient, parce qu'on a besoin de bonheur.`,
        q: [
          ['D\'où Victor Hugo écrit-il ?', 'de Marseille', ['de Paris', 'des Alpes'], 'Le lieu est en tête de la lettre : <strong>Marseille</strong>.'],
          ['Qu\'est-ce qui vaut mieux, pour lui, que les Alpes et la Méditerranée ?', 'sa maison et ses enfants sur ses genoux', ['un bon repas', 'ses livres'], '« Ma cheminée, mon vieux canapé bleu et vous tous sur mes genoux. »'],
          ['« Le beau ciel, les belles montagnes, la belle mer, tout cela n\'est rien » : que veut-il dire ?', 'les paysages ne remplacent pas sa famille', ['il n\'aime pas voyager', 'il fait mauvais'], 'Il <strong>oppose</strong> les beautés du voyage et le bonheur simple de la famille.'],
          ['Dans quel état est-il en lisant les lettres de sa fille ?', 'ému, les larmes aux yeux', ['en colère', 'indifférent'], '« Avec les larmes aux yeux » : il est <strong>ému</strong>.'],
          ['Quand reverra-t-il sa famille ?', 'dans une quinzaine de jours', ['demain', 'dans un an'], '« Dans une quinzaine de jours, je vous reverrai. »'],
          ['Que veut dire la dernière phrase ?', 'on voyage pour se distraire, mais le vrai bonheur est chez soi', ['il ne faut jamais voyager', 'il faut toujours partir'], '« On s\'en va… parce qu\'on a besoin de distraction, et l\'on revient, parce qu\'on a besoin de bonheur. » C\'est une <strong>maxime</strong>, une phrase qui résume une vérité.'],
          ['À quel genre de textes appartient ce texte ?', 'une lettre', ['un poème', 'un récit d\'aventure'], 'Un lieu, une date, un destinataire (« ma Didine ») : c\'est une <strong>lettre</strong>.'],
        ],
        bilan: `Ce texte est une ${T_('lettre')} de ${T_('Victor Hugo')} à sa fille Léopoldine, écrite pendant un voyage, à Marseille. Il ${T_('oppose')} les beaux paysages, le ciel, la mer, les montagnes, au bonheur simple d'être chez lui avec ses enfants. Ému, il annonce son retour. La lettre finit par une ${T_('maxime')} : « on s'en va, parce qu'on a besoin de distraction, et l'on revient, parce qu'on a besoin de bonheur ». Le ${T_('registre')} est ${T_('lyrique')}.`,
        imiter: [
          ['Quelle maxime imite celle de Victor Hugo ?', 'On lit pour s\'évader, et l\'on ferme le livre pour vivre.', ['J\'aime lire.', 'Les livres sont utiles.'], 'Deux mouvements <strong>opposés</strong> et leur raison, en une phrase équilibrée.'],
          ['Quelle phrase imite « tout cela n\'est rien, vois-tu » ?', 'Les jouets, les écrans, les vacances, tout cela n\'est rien à côté d\'un fou rire avec toi.', ['J\'ai beaucoup de jouets.', 'Les vacances sont finies.'], 'Une <strong>énumération</strong>, puis une opposition qui met en valeur ce qui compte vraiment.'],
        ] },
    ],
    bd: [
      { id: 'finfinet', titre: 'La capture du lapin de garenne, ou les ressources de Monsieur Finfinet', source: 'Benjamin Rabier, image d\'Épinal (Imagerie Pellerin, n° 209), 1897', bd: true,
        img: "Série aux armes d'Epinal. N° 209, Histoires & scènes humoristiques, contes moraux, merveilleux. La capture du lapin de garenne ou Les ressources de Monsieur Finfinet - estampe - Benjamin Rabier - btv1b6938951k.jpg",
        leg: 'Une planche muette de Benjamin Rabier, en six cases, avec un texte sous l\'ensemble',
        cases: [
          `Monsieur Finfinet est homme de ressources. A-t-il du monde à dîner, vite il installe son piège à lapins, dont le mécanisme dénote chez son inventeur une certaine dose d'ingéniosité ! Les éléments de ce mécanisme sont des plus ordinaires : un panier, une carotte disposée dedans, une corde et un chien dressé ; quant à l'agencement, sur un terrain qui doit évidemment y être approprié, le mieux est encore de vous le figurer.`,
          `Voyons alors le truc en action : le lapin sans défiance flaire la carotte et entre dans le panier. C'est le moment précis où le chien, sollicité à la fois par son instinct et une injonction pressante de son maître, intervient en se lançant sur l'intrus. Or le poids du chien fait monter le panier, et la longueur de la corde est calculée pour que, quand le chien touche terre, le panier soit à portée de la main de Monsieur Finfinet qui se hâte d'appréhender son contenu par les oreilles…. et voilà !… il n'y a plus qu'à préparer la gibelotte.`,
        ],
        q: [
          ['Pourquoi Monsieur Finfinet installe-t-il son piège ?', 'il a du monde à dîner', ['il veut un animal de compagnie', 'il veut protéger son jardin'], '« A-t-il du monde à dîner, vite il installe son piège. »'],
          ['Quels sont les éléments du piège ?', 'un panier, une carotte, une corde et un chien dressé', ['une cage et du fromage', 'un filet et un fusil'], 'Le texte les énumère : des éléments « des plus ordinaires ».'],
          ['Où se trouve le chien au début ?', 'en haut du rocher, attaché à la corde', ['dans le panier', 'à côté du lapin'], 'Sur les premières cases, le chien est couché en haut, au bout de la corde qui passe sur une branche.'],
          ['Que se passe-t-il quand le chien saute sur le lapin ?', 'son poids fait monter le panier où le lapin est entré', ['le panier tombe dans la rivière', 'le lapin s\'enfuit'], 'C\'est le principe de la <strong>poulie</strong> : le chien descend, le panier monte.'],
          ['Où attend Monsieur Finfinet ?', 'caché en haut du rocher, pour attraper le panier', ['dans sa cuisine', 'derrière un arbre en bas'], 'Dernière case : il apparaît en haut et prend le lapin « par les oreilles ».'],
          ['Qu\'est-ce qu\'une « gibelotte » ?', 'un plat de lapin cuit dans une sauce au vin', ['un piège', 'un panier'], 'La <strong>gibelotte</strong> est un ragoût de lapin : le dîner est prêt !'],
          ['Qu\'a de particulier cette planche ?', 'les cases sont muettes : le texte est en dessous, d\'un seul bloc', ['chaque case a une bulle', 'il n\'y a aucun texte'], 'Les six cases n\'ont ni bulle ni légende : on comprend l\'histoire par les <strong>images</strong>, le texte explique en dessous.'],
          ['Quel est le registre de cette histoire ?', 'comique', ['tragique', 'lyrique'], 'Un piège ingénieux et farfelu : c\'est <strong>comique</strong>.'],
        ],
        bilan: `Ce texte est une ${T_('histoire en images')}, ancêtre de la ${T_('bande dessinée')}, de ${T_('Benjamin Rabier')}. Les six ${T_('cases')} sont ${T_('muettes')} : l'histoire se lit dans les images, et un texte l'explique en dessous. Monsieur Finfinet, qui a du monde à dîner, attrape un lapin avec un piège ingénieux : quand le chien saute sur le lapin, son poids fait monter le panier. Le ${T_('registre')} est ${T_('comique')}.`,
        imiter: [
          ['Tu ajoutes une septième case. Quelle légende garde le ton du texte ?', 'Hélas ! ce jour-là, le chien, trop gourmand, mangea la carotte avant le lapin…', ['Le lapin est un rongeur.', 'Fin.'], 'On garde l\'<strong>humour</strong> et le ton du narrateur qui commente.'],
          ['Quelle bulle pourrait dire Monsieur Finfinet à la dernière case ?', '« Et voilà notre dîner ! »', ['« Le chien saute sur le lapin. »', '« Monsieur Finfinet est homme de ressources. »'], 'Une <strong>bulle</strong> contient les paroles du personnage, au présent.'],
        ] },
    ],
    doc: [
      { id: 'olympie', titre: 'Olympie', source: 'Pierre de Coubertin, <em>Olympie</em>, article de la <em>Revue pour les Français</em>, 1906 (extrait)', img: 'Discobolus in National Roman Museum Palazzo Massimo alle Terme.JPG', leg: 'Le Discobole, copie romaine d\'une statue grecque de Myron, Rome',
        texte: `Dans la partie centrale du Péloponnèse, au pied du mont Kronion, au confluent de l'Alphée et du Cladeos, gisent dans leur glorieuse déchéance les ruines d'Olympie, la cité sainte de l'athlétisme antique.
L'existence d'Olympie embrasse une période de 1170 ans, soit de 776 avant J.-C. à 394 après J.-C. En somme, ce n'était pas une ville ; dans l'intervalle des Jeux olympiques qui avaient lieu tous les quatre ans, on n'y venait qu'en pèlerinage ou pour visiter. C'est à la ville d'Élis qu'appartenait la haute administration des Jeux. C'est là que se faisaient les engagements : il fallait pour concourir être libre, n'avoir commis ni crime, ni impiété.
Puis, tandis que les « messagers de Zeus » parcouraient le monde grec proclamant la trêve sainte, juges, athlètes, chars, chevaux réunis à Élis se rendaient en cortège à Olympie par la voie sacrée.
Il devait faire chaud car les Jeux se célébraient à la pleine lune qui suit le solstice d'été.`,
        q: [
          ['Où se trouve Olympie ?', 'en Grèce, dans le Péloponnèse', ['en Italie', 'en Égypte'], '« Dans la partie centrale du <strong>Péloponnèse</strong> », au sud de la Grèce.'],
          ['Combien de temps a duré l\'histoire d\'Olympie ?', 'mille cent soixante-dix ans', ['cent ans', 'dix siècles exactement'], 'De 776 avant J.-C. à 394 après J.-C. : 1170 ans.'],
          ['Tous les combien avaient lieu les Jeux ?', 'tous les quatre ans', ['tous les ans', 'tous les dix ans'], 'Comme aujourd\'hui : <strong>tous les quatre ans</strong>.'],
          ['Que fallait-il pour pouvoir concourir ?', 'être libre, et n\'avoir commis ni crime ni impiété', ['être riche', 'être né à Olympie'], 'Les esclaves et les criminels n\'avaient pas le droit de concourir.'],
          ['Que proclamaient les « messagers de Zeus » ?', 'la trêve sainte', ['la victoire d\'un athlète', 'la guerre'], 'La <strong>trêve</strong> : on arrêtait les guerres pour que chacun puisse venir aux Jeux.'],
          ['Qui a écrit ce texte ?', 'Pierre de Coubertin, qui a recréé les Jeux olympiques modernes', ['un athlète grec', 'Homère'], 'Coubertin a fondé les Jeux olympiques modernes en 1894 : il connaît bien leur histoire.'],
          ['À quel genre de textes appartient ce texte ?', 'un documentaire historique', ['une épopée', 'un mythe'], 'Des lieux, des dates, des faits : le texte <strong>informe</strong> sur l\'histoire des Jeux.'],
        ],
        bilan: `Ce texte est un ${T_('documentaire')} ${T_('historique')} écrit par ${T_('Pierre de Coubertin')}, le fondateur des Jeux olympiques modernes. Il présente Olympie, en Grèce, « la cité sainte de l'athlétisme antique » : des ${T_('dates')}, des ${T_('lieux')}, des règles (il fallait être libre pour concourir), la ${T_('trêve')} sainte. Le texte ${T_('informe')} avec précision.`,
        imiter: [
          ['Quelle phrase pourrait être ajoutée au documentaire ?', 'Le vainqueur recevait une simple couronne d\'olivier sauvage.', ['Les Jeux, c\'était génial.', 'Un athlète nommé Léon rêvait de gagner.'], 'Un <strong>fait historique</strong> précis.'],
          ['Tu présentes un autre lieu, comme Coubertin présente Olympie. Quel début choisis-tu ?', 'Au bord du Nil, au sud du Caire, se dressent les pyramides de Gizeh, tombeaux des pharaons.', ['J\'ai visité l\'Égypte.', 'Il était une fois un pharaon.'], 'Comme le modèle : <strong>situer</strong> le lieu, puis dire ce qu\'il était.'],
        ] },
      { id: 'notredame', titre: 'La façade de Notre-Dame', source: 'Victor Hugo, <em>Notre-Dame de Paris</em>, 1831, livre III, chapitre 1 (extrait)', img: 'Facade de la Cathédrale de Reims - Parvis.jpg', leg: 'La façade d\'une cathédrale gothique (Notre-Dame de Reims)',
        texte: `Il est, à coup sûr, peu de plus belles pages architecturales que cette façade où, successivement et à la fois, les trois portails creusés en ogive, le cordon brodé et dentelé des vingt-huit niches royales, l'immense rosace centrale flanquée de ses deux fenêtres latérales, la haute et frêle galerie d'arcades à trèfle qui porte une lourde plate-forme sur ses fines colonnettes, enfin les deux noires et massives tours avec leurs auvents d'ardoise, parties harmonieuses d'un tout magnifique, superposées en cinq étages gigantesques, se développent à l'œil, en foule et sans trouble, avec leurs innombrables détails de statuaire, de sculpture et de ciselure ; vaste symphonie en pierre, pour ainsi dire ; œuvre colossale d'un homme et d'un peuple.`,
        q: [
          ['Que décrit Victor Hugo ?', 'la façade de la cathédrale Notre-Dame de Paris', ['un château fort', 'une maison'], 'Le titre du roman et le texte : « cette <strong>façade</strong> », avec ses tours et ses portails.'],
          ['Combien de portails y a-t-il ?', 'trois', ['un', 'cinq'], '« Les <strong>trois portails</strong> creusés en ogive. »'],
          ['Qu\'est-ce qu\'une rosace ?', 'un grand vitrail rond, en forme de fleur', ['une tour', 'une porte'], 'L\'<strong>immense rosace</strong> est au centre de la façade.'],
          ['Combien d\'étages compte la façade, selon Hugo ?', 'cinq', ['deux', 'dix'], '« Superposées en cinq étages gigantesques. »'],
          ['Dans quel ordre la description est-elle faite ?', 'de bas en haut : portails, galerie des rois, rosace, galerie, tours', ['de haut en bas', 'de gauche à droite'], 'L\'œil monte des portails jusqu\'aux tours : la description suit un <strong>ordre</strong>.'],
          ['« Vaste symphonie en pierre » : de quelle figure s\'agit-il ?', 'une métaphore : la façade est comparée à une musique', ['une comparaison avec « comme »', 'une onomatopée'], 'Les parties s\'accordent comme les instruments d\'un orchestre : c\'est une <strong>métaphore</strong>.'],
          ['Que veut dire « œuvre colossale d\'un homme et d\'un peuple » ?', 'la cathédrale a été bâtie par un architecte et par tout un peuple d\'ouvriers', ['un seul homme l\'a construite', 'le peuple l\'a détruite'], 'Hugo rend hommage à tous ceux qui l\'ont <strong>bâtie</strong>.'],
          ['À quel genre de textes appartient ce texte ?', 'une description, dans un roman', ['un poème', 'une lettre'], 'Dans son <strong>roman</strong>, Hugo s\'arrête pour <strong>décrire</strong> la cathédrale, avec admiration.'],
        ],
        bilan: `Ce texte est une ${T_('description')} tirée d'un ${T_('roman')} de ${T_('Victor Hugo')}, Notre-Dame de Paris. Hugo décrit la façade de la cathédrale ${T_('de bas en haut')} : les trois portails, la galerie des rois, la rosace, la galerie d'arcades, les deux tours. La longue phrase imite la façade elle-même. « Vaste symphonie en pierre » est une ${T_('métaphore')}. Hugo exprime son ${T_('admiration')} pour ce monument du ${T_('Moyen Âge')}.`,
        imiter: [
          ['Quelle métaphore imite « vaste symphonie en pierre » pour parler d\'une forêt ?', 'immense cathédrale de feuillage', ['grande forêt verte', 'beaucoup d\'arbres'], 'On compare la forêt à un <strong>monument</strong>, sans mot de comparaison.'],
          ['Tu décris un château de bas en haut, comme Hugo. Quelle phrase choisis-tu ?', 'D\'abord le pont-levis et les douves, puis les remparts crénelés, enfin le donjon qui domine tout.', ['Le château est grand.', 'J\'aime les châteaux.'], 'On suit un <strong>ordre</strong>, avec des mots d\'organisation : d\'abord, puis, enfin.'],
        ] },
      { id: 'carcassonne', titre: 'La situation de Carcassonne', source: 'Eugène Viollet-le-Duc, <em>La Cité de Carcassonne</em>, 1853 (édition de 1890)', img: 'Ramparts of the historic fortified city of Carcassone 05.jpg', leg: 'Les remparts de la cité de Carcassonne',
        texte: `Le plateau sur lequel est assise la Cité de Carcassonne commande la vallée de l'Aude, qui coule au pied de ce plateau, et par conséquent la route naturelle de Narbonne à Toulouse. Il s'élève entre la Montagne-Noire, derniers contreforts des Cévennes, et les versants des Pyrénées, précisément au sommet de l'angle que forme la rivière de l'Aude en quittant ces versants abrupts, pour se détourner vers l'Est. Carcassonne se trouve ainsi à cheval sur la seule vallée qui conduise de la Méditerranée à l'Océan et à l'entrée des défilés qui pénètrent en Espagne.`,
        q: [
          ['Sur quoi la Cité de Carcassonne est-elle bâtie ?', 'sur un plateau', ['au fond d\'une vallée', 'sur une île'], '« Le <strong>plateau</strong> sur lequel est assise la Cité. »'],
          ['Quelle rivière coule au pied de Carcassonne ?', 'l\'Aude', ['la Seine', 'le Rhône'], '« La vallée de l\'<strong>Aude</strong>, qui coule au pied de ce plateau. »'],
          ['Que veut dire « commande la vallée » ?', 'domine et contrôle la vallée', ['donne des ordres à la vallée', 'achète la vallée'], 'D\'en haut, on <strong>surveille</strong> le passage : c\'est un lieu stratégique.'],
          ['Entre quelles montagnes se trouve Carcassonne ?', 'la Montagne-Noire et les Pyrénées', ['les Alpes et le Jura', 'les Vosges et les Alpes'], 'Entre la Montagne-Noire, au nord, et les Pyrénées, au sud.'],
          ['Pourquoi la position de Carcassonne est-elle importante ?', 'elle contrôle la seule vallée entre la Méditerranée et l\'Océan, et la route de l\'Espagne', ['il y fait beau', 'il y a de l\'or'], 'C\'est un <strong>passage obligé</strong> : qui tient Carcassonne contrôle la route.'],
          ['Qui a écrit ce texte ?', 'Viollet-le-Duc, l\'architecte qui a restauré la Cité', ['un chevalier du Moyen Âge', 'un touriste'], 'Ce texte vient du rapport de 1853 qui a sauvé la Cité de la démolition.'],
          ['À quel genre de textes appartient ce texte ?', 'un documentaire, de géographie et d\'histoire', ['un récit de chevalerie', 'un poème'], 'Il <strong>explique</strong>, avec des noms de lieux précis, pourquoi Carcassonne a été bâtie là.'],
        ],
        bilan: `Ce texte est un ${T_('documentaire')} de l'architecte ${T_('Viollet-le-Duc')}, qui a restauré la Cité de Carcassonne. Il ${T_('explique')} pourquoi la ville a été bâtie là : sur un ${T_('plateau')} qui domine la vallée de l'Aude, entre la Montagne-Noire et les Pyrénées, elle contrôle la seule route entre la Méditerranée et l'Océan, et l'entrée de l'Espagne. C'est une position ${T_('stratégique')}.`,
        imiter: [
          ['Quelle phrase pourrait être ajoutée au documentaire ?', 'C\'est pourquoi, dès l\'Antiquité, les Romains y ont établi un poste fortifié.', ['Carcassonne, c\'est trop beau.', 'Un chevalier y vivait.'], 'Une <strong>conséquence</strong> logique, introduite par « c\'est pourquoi ».'],
          ['Tu expliques la situation d\'une autre ville, comme Viollet-le-Duc. Quel début choisis-tu ?', 'La ville de Lyon est assise au confluent du Rhône et de la Saône, sur la grande route du nord au sud.', ['Lyon est une jolie ville.', 'J\'habite à Lyon.'], 'On <strong>situe</strong> la ville par rapport aux rivières et aux routes.'],
        ] },
    ],
  },
  /* ====================================== 4e – 3e ====================================== */
  43: {
    recit: [
      { from: ['43', 'Le Horla (le début)'], img: 'Horla-Apparition.png', leg: 'Une illustration du Horla de Maupassant (édition de 1908)',
        bilan: `Ce texte est le début d'une ${T_('nouvelle fantastique')} de ${T_('Guy de Maupassant')}, Le Horla, écrite sous la forme d'un ${T_('journal intime')}. Le ${T_('narrateur')} décrit une journée heureuse, dans sa maison, au bord de la Seine, où il a ses racines. Ce calme du début fera mieux ressortir l'angoisse qui va suivre : le ${T_('fantastique')} fait hésiter entre folie et surnaturel.`,
        suite: { resume: 'Quelques jours plus tard, le narrateur se sent malade et angoissé. La nuit, il sent un être invisible peser sur lui ; l\'eau de sa carafe disparaît. Il appelle cet être « le Horla ». Il finit par mettre le feu à sa maison pour le détruire… et se demande s\'il ne devra pas se tuer lui-même. Le lecteur ne saura jamais s\'il est fou ou non.' } },
      { from: ['43', 'Germinal (le début)'], img: 'Mineur par Constantin Meunier (Charleroi) - 03.jpg', leg: 'Un mineur, sculpté par Constantin Meunier (Charleroi)',
        bilan: `Ce texte est le début d'un ${T_('roman naturaliste')} d'${T_('Émile Zola')}, Germinal. Un homme seul marche dans la nuit noire, sur une route droite, à travers une plaine nue. Le ${T_('décor')} est précis (Marchiennes, Montsou, dix kilomètres de pavé) pour faire vrai. La ${T_('métaphore')} « une épaisseur d'encre » rend la nuit oppressante. Le registre est ${T_('réaliste')} et sombre.`,
        suite: { resume: 'L\'homme s\'appelle Étienne Lantier. Il cherche du travail et entre à la mine du Voreux. Il découvre la misère des mineurs et mènera une grande grève, qui finira tragiquement.' } },
      { from: ['43', 'parure'], img: 'La Parure - Gil Blas.jpg', leg: 'La Parure, dans le journal Gil Blas',
        bilan: `Ce texte est le début d'une ${T_('nouvelle réaliste')} de ${T_('Guy de Maupassant')}, La Parure. Il présente l'héroïne, une jolie jeune femme née dans une famille d'employés, sans dot, qui a épousé un petit commis. Elle se croit faite pour le luxe. La ${T_('gradation')} « connue, comprise, aimée, épousée » montre ses rêves. Le regard du ${T_('narrateur')} est ${T_('ironique')}.`,
        suite: { resume: 'Invitée à un bal, Mathilde emprunte une rivière de diamants à son amie Madame Forestier… et la perd. Pour la remplacer, le couple s\'endette et travaille durement pendant dix ans. Un jour, Mathilde, usée, revoit son amie et lui raconte tout. Voici la fin.', texte: `« Oh ! ma pauvre Mathilde ! Mais la mienne était fausse. Elle valait au plus cinq cents francs !… »` } },
    ],
    poesie: [
      { from: ['43', 'Le Dormeur du val'], img: 'Gustave Courbet - The Source of the Loue - WGA05511.jpg', leg: 'La Source de la Loue, peinte par Gustave Courbet vers 1864',
        bilan: `Ce texte est un ${T_('sonnet')} d'${T_('Arthur Rimbaud')}, écrit en 1870, pendant la guerre. Il décrit un jeune soldat qui semble dormir dans un val plein de lumière, où « chante une rivière » : une ${T_('personnification')}. Des indices inquiètent (« pâle », « malade »). Le dernier vers, une ${T_('chute')}, révèle qu'il est mort. Rimbaud ${T_('dénonce')} la guerre. Le registre est ${T_('pathétique')}.` },
      { from: ['43', 'L\'Albatros'], img: 'Wandering Albatross- east of the Tasman Peninsula.jpg', leg: 'Un albatros hurleur en vol, au large de la Tasmanie',
        bilan: `Ce texte est un ${T_('poème')} de ${T_('Charles Baudelaire')}, tiré des Fleurs du mal. Des marins capturent un albatros pour s'amuser : majestueux dans le ciel, « roi de l'azur » (une ${T_('métaphore')}), il est maladroit et ridicule sur le pont. Le poète se compare à lui : ses ailes de géant l'empêchent de marcher parmi les hommes. C'est une ${T_('allégorie')} du poète. Le registre est ${T_('lyrique')}.` },
      { recite: 'mirabeau', img: 'Paris 16e - Pont Mirabeau - La Ville de Paris (Jean-Antoine Injalbert) 01.jpg', leg: 'Une statue du pont Mirabeau, à Paris, par Jean-Antoine Injalbert',
        bilan: `Ce texte est un ${T_('poème')} de ${T_('Guillaume Apollinaire')}, tiré d'Alcools. La Seine qui coule sous le pont Mirabeau devient l'image du ${T_('temps qui passe')} et de l'amour perdu. Le poème n'a ${T_('aucune ponctuation')} : les vers coulent comme l'eau. Le ${T_('refrain')} « Vienne la nuit sonne l'heure / Les jours s'en vont je demeure » oppose le temps qui fuit et le poète qui reste. Le registre est ${T_('lyrique')}.` },
    ],
    theatre: [
      { useLecture: ['43', 'theatre', 'cid'],
        bilan: `Ce texte est un extrait d'une ${T_('tragi-comédie')} de ${T_('Pierre Corneille')}, Le Cid, écrite en ${T_('alexandrins')}. Don Diègue, vieux et giflé par le Comte, demande à son fils Rodrigue de le venger. Mais le Comte est le père de Chimène, que Rodrigue aime : c'est le ${T_('dilemme cornélien')}, entre l'${T_('honneur')} et l'amour.`,
        suite: { resume: 'Rodrigue choisit l\'honneur : il tue le Comte en duel. Chimène, qui l\'aime toujours, réclame pourtant sa mort au roi. Rodrigue part combattre les Maures et revient en héros : le roi lui donne le nom de « Cid ». À la fin, le roi laisse espérer le mariage de Rodrigue et de Chimène.' } },
      { useLecture: ['43', 'theatre', 'ruyblas'],
        bilan: `Ce texte est le début d'une ${T_('tirade')} tirée de Ruy Blas, un ${T_('drame romantique')} de ${T_('Victor Hugo')}. Ruy Blas, devenu ministre, surprend les autres ministres en train de se partager les richesses de l'Espagne. « Bon appétit, messieurs ! » est ${T_('ironique')}, comme « Ô ministres intègres ! » (une ${T_('antiphrase')}). Il ${T_('dénonce')} leur corruption : le registre est ${T_('polémique')}.` },
      { useLecture: ['43', 'theatre', 'cyrano'],
        bilan: `Ce texte est le début de la célèbre ${T_('tirade')} du nez, dans Cyrano de Bergerac, une ${T_('comédie héroïque')} d'${T_('Edmond Rostand')}. Un vicomte s'est moqué du grand nez de Cyrano ; Cyrano lui répond qu'il aurait pu dire bien mieux, « en variant le ton », et se moque de lui-même avec ${T_('esprit')}. « C'est un roc ! … c'est un pic ! … c'est un cap ! » est une ${T_('gradation')}. Le registre est ${T_('comique')}.` },
    ],
    lettre: [
      { id: 'persanes', titre: 'Comment peut-on être Persan ?', source: 'Montesquieu, <em>Lettres persanes</em>, 1721, lettre 30 (orthographe modernisée)', img: 'Léopoldine au Livre d\'Heures, 768.jpg', leg: 'Une jeune femme qui lit, peinte par Auguste de Châtillon en 1835',
        texte: `Rica à Ibben, à Smyrne.
Les habitants de Paris sont d'une curiosité qui va jusqu'à l'extravagance. Lorsque j'arrivai, je fus regardé comme si j'avais été envoyé du ciel : vieillards, hommes, femmes, enfants, tous voulaient me voir. Si je sortais, tout le monde se mettait aux fenêtres ; si j'étais aux Tuileries, je voyais aussitôt un cercle se former autour de moi ; si j'étais aux spectacles, je trouvais d'abord cent lorgnettes dressées contre ma figure : enfin jamais homme n'a tant été vu que moi. Je souriais quelquefois d'entendre des gens qui n'étaient presque jamais sortis de leur chambre, qui disaient entre eux : Il faut avouer qu'il a l'air bien persan. Chose admirable ! Je trouvais de mes portraits partout ; je me voyais multiplié dans toutes les boutiques, sur toutes les cheminées, tant on craignait de ne m'avoir pas assez vu.`,
        q: [
          ['Qui écrit cette lettre, et à qui ?', 'Rica, un Persan, à son ami Ibben', ['Montesquieu à un ami parisien', 'un Parisien à un Persan'], 'En tête : « <strong>Rica à Ibben</strong> ». Montesquieu invente des lettres écrites par des voyageurs persans.'],
          ['Que reproche Rica aux Parisiens ?', 'une curiosité excessive', ['leur méchanceté', 'leur pauvreté'], '« Une curiosité qui va jusqu\'à l\'<strong>extravagance</strong>. »'],
          ['Que montre l\'énumération « vieillards, hommes, femmes, enfants » ?', 'que tout le monde, sans exception, veut le voir', ['que Paris est peuplé', 'qu\'il aime les enfants'], 'L\'<strong>énumération</strong> grossit l\'effet : tout Paris est curieux.'],
          ['Pourquoi la remarque « Il faut avouer qu\'il a l\'air bien persan » est-elle comique ?', 'ceux qui la font n\'ont jamais vu de Persan', ['Rica n\'est pas persan', 'elle est méchante'], 'Des gens « presque jamais sortis de leur chambre » jugent de l\'air persan : c\'est <strong>absurde</strong>.'],
          ['« Je me voyais multiplié dans toutes les boutiques » : que dénonce Montesquieu ?', 'l\'engouement des Parisiens pour la mode et l\'exotisme', ['la peinture', 'les marchands'], 'Le Persan devient une <strong>mode</strong> : on vend ses portraits partout.'],
          ['Pourquoi Montesquieu fait-il parler un Persan ?', 'pour regarder la société française avec un œil étranger et la critiquer', ['parce qu\'il était persan', 'pour apprendre le persan'], 'C\'est le <strong>regard étranger</strong> : ce qui nous semble normal devient étrange, et critiquable.'],
          ['Quel est le registre de cette lettre ?', 'satirique : elle se moque pour critiquer', ['tragique', 'lyrique'], 'Montesquieu se moque des Parisiens pour dénoncer leurs travers : c\'est la <strong>satire</strong>.'],
          ['À quel genre de textes appartient ce texte ?', 'une lettre, dans un roman épistolaire', ['un journal intime', 'une pièce de théâtre'], 'Les Lettres persanes sont un <strong>roman épistolaire</strong> : un roman fait de lettres.'],
        ],
        bilan: `Ce texte est une ${T_('lettre')} tirée des Lettres persanes, un ${T_('roman épistolaire')} de ${T_('Montesquieu')}, philosophe des ${T_('Lumières')}. Rica, un Persan en visite à Paris, raconte à son ami la ${T_('curiosité')} extravagante des Parisiens, qui veulent tous le voir. Grâce à ce ${T_('regard étranger')}, Montesquieu se moque de la société française : le registre est ${T_('satirique')}.`,
        suite: { texte: `Tant d'honneurs ne laissent pas d'être à charge : je ne me croyais pas un homme si curieux et si rare. Cela me fit résoudre à quitter l'habit persan et à en endosser un à l'européenne, pour voir s'il resterait encore dans ma physionomie quelque chose d'admirable. Libre de tous les ornements étrangers, je me vis apprécié au plus juste. Mais si quelqu'un, par hasard, apprenait à la compagnie que j'étais Persan, j'entendais aussitôt autour de moi un bourdonnement : « Ah ! ah ! Monsieur est Persan ? C'est une chose bien extraordinaire ! Comment peut-on être Persan ? »` },
        imiter: [
          ['Tu écris une lettre d\'un extraterrestre en visite sur Terre, à la manière de Montesquieu. Quel début choisis-tu ?', 'Les Terriens sont d\'une étrange manie : ils regardent sans cesse un petit rectangle lumineux qu\'ils tiennent dans la main.', ['Les Terriens sont gentils.', 'La Terre est une planète.'], 'Le <strong>regard étranger</strong> rend étrange une habitude ordinaire, pour la critiquer.'],
          ['Quelle phrase imite l\'énumération « vieillards, hommes, femmes, enfants, tous voulaient me voir » ?', 'parents, élèves, professeurs, voisins, tous voulaient me parler', ['beaucoup de gens voulaient me parler', 'les gens me parlaient'], 'Une <strong>énumération</strong> qui insiste sur « tous ».'],
        ] },
      { id: 'jaccuse', titre: 'J\'accuse…! (la fin)', source: 'Émile Zola, lettre au président de la République Félix Faure, <em>L\'Aurore</em>, 13 janvier 1898', img: 'Victor Hugo by Étienne Carjat 1876 - full.jpg', leg: 'Un écrivain engagé du XIXe siècle (Victor Hugo, photographié par Étienne Carjat)',
        texte: `J'accuse le lieutenant-colonel du Paty de Clam d'avoir été l'ouvrier diabolique de l'erreur judiciaire, en inconscient, je veux le croire, et d'avoir ensuite défendu son œuvre néfaste, depuis trois ans, par les machinations les plus saugrenues et les plus coupables.
J'accuse le général Mercier de s'être rendu complice, tout au moins par faiblesse d'esprit, d'une des plus grandes iniquités du siècle.
En portant ces accusations, je n'ignore pas que je me mets sous le coup des articles 30 et 31 de la loi sur la presse du 29 juillet 1881, qui punit les délits de diffamation. Et c'est volontairement que je m'expose.
Je n'ai qu'une passion, celle de la lumière, au nom de l'humanité qui a tant souffert et qui a droit au bonheur. Ma protestation enflammée n'est que le cri de mon âme. Qu'on ose donc me traduire en cour d'assises et que l'enquête ait lieu au grand jour !
J'attends.
Veuillez agréer, monsieur le Président, l'assurance de mon profond respect.
ÉMILE ZOLA`,
        q: [
          ['À qui Zola adresse-t-il cette lettre ?', 'au président de la République', ['à Dreyfus', 'à un ami'], 'La formule finale le dit : « Veuillez agréer, <strong>monsieur le Président</strong> ».'],
          ['Où cette lettre a-t-elle été publiée ?', 'dans un journal, L\'Aurore', ['dans un livre', 'elle n\'a jamais été publiée'], 'C\'est une <strong>lettre ouverte</strong> : publiée dans un journal, elle s\'adresse aussi à tous les lecteurs.'],
          ['Quelle figure de style donne sa force au texte ?', 'l\'anaphore « J\'accuse… »', ['la comparaison', 'la rime'], 'La répétition de « J\'accuse » en tête de phrase est une <strong>anaphore</strong> : elle martèle les accusations.'],
          ['De quoi Zola accuse-t-il les militaires ?', 'd\'avoir fait condamner un innocent et de le cacher', ['d\'avoir perdu une guerre', 'd\'avoir volé de l\'argent'], 'C\'est l\'affaire Dreyfus : un capitaine innocent condamné. Zola parle d\'« erreur judiciaire ».'],
          ['Que risque Zola en écrivant cette lettre ?', 'un procès pour diffamation', ['rien du tout', 'de perdre son métier de journaliste'], 'Il cite lui-même la loi sur la presse : il s\'expose « volontairement » à un <strong>procès</strong>.'],
          ['« Je n\'ai qu\'une passion, celle de la lumière » : que veut dire Zola ?', 'il veut que la vérité soit connue de tous', ['il aime le soleil', 'il veut de l\'électricité'], 'La <strong>lumière</strong> est une métaphore de la vérité et de la justice.'],
          ['Quel est le registre de ce texte ?', 'polémique : il attaque avec force pour défendre la justice', ['comique', 'lyrique'], 'Zola attaque nommément des coupables : c\'est le registre <strong>polémique</strong>, celui du combat.'],
          ['À quel genre de textes appartient ce texte ?', 'une lettre ouverte, un texte argumentatif', ['un roman', 'un poème'], 'Une lettre publiée dans un journal pour convaincre l\'opinion : c\'est une <strong>lettre ouverte</strong>.'],
        ],
        bilan: `Ce texte est la fin de « J'accuse…! », une ${T_('lettre ouverte')} d'${T_('Émile Zola')} au président de la République, publiée dans le journal L'Aurore en 1898, pendant l'${T_('affaire Dreyfus')}. Zola accuse nommément des militaires d'avoir fait condamner un innocent. L'${T_('anaphore')} « J'accuse » martèle ses accusations. Il sait qu'il risque un procès, et l'accepte au nom de la ${T_('vérité')}. Le registre est ${T_('polémique')}.`,
        suite: { resume: 'Zola est condamné pour diffamation et doit s\'exiler un an en Angleterre. Mais sa lettre relance l\'affaire : Dreyfus est finalement innocenté et réintégré dans l\'armée en 1906.' },
        imiter: [
          ['Quelle phrase imite l\'anaphore de Zola pour défendre une cause ?', 'Je demande que les rivières soient protégées. Je demande que les forêts soient sauvées. Je demande qu\'on écoute les savants.', ['Il faut protéger la nature.', 'J\'aime la nature.'], 'La <strong>répétition</strong> en début de phrase donne de la force à l\'argumentation.'],
          ['Quelle phrase imite la fin solennelle de Zola ?', 'Qu\'on ose donc me répondre, et que le débat ait lieu au grand jour ! J\'attends.', ['Merci de m\'avoir lu.', 'Voilà, c\'est tout.'], 'Un <strong>défi</strong> lancé à l\'adversaire, puis une phrase très courte.'],
        ] },
    ],
    bd: [
      { id: 'jabot', titre: 'Histoire de Monsieur Jabot (planche 11)', source: 'Rodolphe Töpffer, <em>Histoire de Monsieur Jabot</em>, Genève, 1833', bd: true,
        img: 'Jabot p 11.jpg', leg: 'Une planche de Rodolphe Töpffer, l\'inventeur de l\'histoire en images (1833)',
        cases: [
          `Malheureusement Mr Jabot glisse au plus beau moment.`,
          `Ce qui cause du dérangement dans le reste de la galope.`,
        ],
        q: [
          ['Qui est Rodolphe Töpffer ?', 'un écrivain et dessinateur suisse, considéré comme l\'inventeur de la bande dessinée', ['un peintre de la Renaissance', 'un photographe'], 'Dès 1833, Töpffer invente l\'<strong>histoire en images</strong> : des cases qui se suivent, avec un texte sous chacune.'],
          ['Que fait Monsieur Jabot dans la première case ?', 'il glisse en dansant', ['il chante', 'il se marie'], 'La légende le dit : « Mr Jabot <strong>glisse</strong> au plus beau moment ».'],
          ['Qu\'est-ce que la « galope » ?', 'une danse rapide, au bal', ['une course de chevaux', 'un plat'], 'Le galop, ou « galope », est une <strong>danse</strong> très vive du dix-neuvième siècle.'],
          ['Que montre la deuxième case ?', 'tous les danseurs tombent les uns sur les autres', ['Monsieur Jabot se relève seul', 'le bal s\'arrête calmement'], 'La chute de Jabot provoque une <strong>réaction en chaîne</strong> : c\'est le « dérangement ».'],
          ['Pourquoi « du dérangement » est-il drôle ?', 'c\'est un mot faible pour décrire une énorme chute collective', ['c\'est un mot vulgaire', 'c\'est une faute'], 'C\'est une <strong>litote</strong> : on dit moins pour faire entendre plus. Le contraste entre le texte et l\'image fait rire.'],
          ['Comment le texte et l\'image travaillent-ils ensemble ?', 'le texte est bref, l\'image montre ce qu\'il ne dit pas', ['le texte répète exactement l\'image', 'il n\'y a pas de texte'], 'Dans la bande dessinée, le <strong>texte</strong> et l\'<strong>image</strong> se complètent.'],
          ['Que se moque Töpffer, à travers Monsieur Jabot ?', 'd\'un homme vaniteux qui veut briller dans le beau monde', ['des enfants', 'des chevaux'], 'Monsieur Jabot veut se faire remarquer dans les salons : c\'est une <strong>satire</strong> du bourgeois prétentieux.'],
          ['À quel genre de textes appartient ce texte ?', 'une histoire en images, l\'ancêtre de la bande dessinée', ['un poème', 'une lettre'], 'Des <strong>cases</strong> qui se suivent, avec une <strong>légende</strong> : c\'est l\'histoire en images, inventée par Töpffer.'],
        ],
        bilan: `Ce texte est une planche de l'${T_('Histoire de Monsieur Jabot')}, de ${T_('Rodolphe Töpffer')}, considéré comme l'${T_('inventeur de la bande dessinée')}. En deux ${T_('cases')}, avec une ${T_('légende')} manuscrite sous chacune, Monsieur Jabot glisse au bal et entraîne tous les danseurs dans sa chute. La légende dit peu (« du dérangement », une ${T_('litote')}) ; l'image montre tout. Töpffer fait la ${T_('satire')} d'un bourgeois vaniteux.`,
        imiter: [
          ['Quelle légende imite le style de Töpffer pour une case suivante ?', 'Mr Jabot, pour réparer sa gloire, propose une contredanse.', ['Mr Jabot est tombé et il a eu mal au dos, il pleure beaucoup.', 'Fin.'], 'Une légende <strong>brève</strong>, au ton sérieux, qui laisse l\'image faire rire.'],
          ['Quelle légende utilise une litote, comme « du dérangement » ?', 'Le piano en garde un léger souvenir.', ['Le piano est complètement cassé en mille morceaux.', 'Le piano est noir.'], 'Une <strong>litote</strong> : dire peu pour faire comprendre beaucoup.'],
          ['Tu racontes en deux cases une autre mésaventure de Monsieur Jabot. Quelle légende, pour la première case, garde le ton de Töpffer ?', 'Mr Jabot, voulant saluer la dame, recule d\'un pas de trop.', ['Oh là là, Jabot va tomber, c\'est trop drôle !', 'Jabot est un personnage de bande dessinée.'], 'Töpffer écrit des légendes <strong>courtes et sérieuses</strong>, au présent, qui annoncent la catastrophe sans en rire : c\'est l\'image qui fait rire.'],
        ] },
    ],
    doc: [
      { useLecture: ['43', 'doc', 'misere'],
        bilan: `Ce texte est un extrait d'un ${T_('discours')} de ${T_('Victor Hugo')} à l'Assemblée nationale, en 1849. Sa ${T_('thèse')} : on peut détruire la misère. Il fait d'abord une ${T_('concession')} (la souffrance existera toujours), puis rejette les mots trop faibles pour affirmer « détruire ». L'${T_('analogie')} avec la lèpre, qui a disparu, sert d'${T_('argument')}. C'est un texte ${T_('argumentatif')}, au registre ${T_('polémique')}.` },
      { id: 'baudelaire', titre: 'Le public moderne et la photographie', source: 'Charles Baudelaire, <em>Salon de 1859</em> (extrait)', img: 'Boulevard du Temple by Daguerre.jpg', leg: 'Le boulevard du Temple, à Paris, photographié par Louis Daguerre en 1838',
        texte: `En matière de peinture et de statuaire, le Credo actuel des gens du monde est celui-ci : « Je crois à la nature et je ne crois qu'à la nature. Je crois que l'art est et ne peut être que la reproduction exacte de la nature. Ainsi l'industrie qui nous donnerait un résultat identique à la nature serait l'art absolu. » Un Dieu vengeur a exaucé les vœux de cette multitude. Daguerre fut son Messie. Et alors elle se dit : « Puisque la photographie nous donne toutes les garanties désirables d'exactitude (ils croient cela, les insensés !), l'art, c'est la photographie. » À partir de ce moment, la société immonde se rua, comme un seul Narcisse, pour contempler sa triviale image sur le métal.
Il faut donc que la photographie rentre dans son véritable devoir, qui est d'être la servante des sciences et des arts, mais la très humble servante, comme l'imprimerie et la sténographie, qui n'ont ni créé ni suppléé la littérature.`,
        q: [
          ['Quelle idée Baudelaire attaque-t-il ?', 'que l\'art doit être la copie exacte de la nature', ['que la peinture est inutile', 'que la nature est laide'], 'Il résume le « Credo » du public : l\'art serait « la reproduction exacte de la nature ».'],
          ['Pourquoi, selon ce public, la photographie serait-elle l\'art absolu ?', 'parce qu\'elle reproduit la nature exactement', ['parce qu\'elle coûte cher', 'parce qu\'elle est en couleur'], 'Si l\'art est une copie exacte, la machine qui copie le mieux devient l\'art.'],
          ['« Daguerre fut son Messie » : quel est le ton de cette phrase ?', 'ironique : Baudelaire se moque de cette adoration', ['admiratif', 'neutre'], 'Il emploie des mots religieux (Credo, Dieu, Messie) pour se <strong>moquer</strong> de ce culte.'],
          ['« Comme un seul Narcisse » : que reproche Baudelaire au public ?', 'de s\'admirer lui-même, par vanité', ['d\'aimer les fleurs', 'd\'être triste'], 'Narcisse, dans le mythe, tombe amoureux de son reflet : le public se rue pour voir son propre portrait.'],
          ['Quel rôle Baudelaire accorde-t-il à la photographie ?', 'être la servante des sciences et des arts', ['remplacer la peinture', 'disparaître'], 'Elle doit rester « la très humble <strong>servante</strong> », comme l\'imprimerie.'],
          ['Quel est le registre de ce texte ?', 'polémique et satirique', ['lyrique', 'merveilleux'], 'Il attaque avec violence (« les insensés », « la société immonde ») : c\'est <strong>polémique</strong>.'],
          ['À quel genre de textes appartient ce texte ?', 'un texte argumentatif, une critique d\'art', ['un poème', 'un récit'], 'Baudelaire défend une <strong>thèse</strong> sur l\'art : c\'est un texte argumentatif.'],
        ],
        bilan: `Ce texte est un ${T_('texte argumentatif')} de ${T_('Charles Baudelaire')}, tiré de sa critique du Salon de 1859. Sa ${T_('thèse')} : l'art n'est pas la copie exacte de la nature, et la photographie ne doit être que « la servante des sciences et des arts ». Il se moque du public avec ${T_('ironie')} (« Daguerre fut son Messie ») et une ${T_('allusion')} au mythe de Narcisse. Le registre est ${T_('polémique')}.`,
        imiter: [
          ['Quelle phrase imite l\'ironie de « Daguerre fut son Messie » pour parler des écrans ?', 'Le smartphone fut son prophète, et le like sa prière.', ['Les gens aiment leur smartphone.', 'Le smartphone a été inventé en 2007.'], 'On emploie des <strong>mots religieux</strong> pour se moquer d\'un engouement.'],
          ['Quelle phrase imite la thèse « la photographie doit être la servante des sciences et des arts » ?', 'L\'ordinateur doit rester l\'outil de l\'écrivain, et non écrire à sa place.', ['L\'ordinateur est utile.', 'J\'aime les ordinateurs.'], 'Une <strong>thèse</strong> nette, qui fixe la place d\'une invention.'],
        ] },
    ],
  },
};

/* ------------------------------------------------------------
   LES TEXTES REPRIS : une entrée du corpus peut renvoyer à un texte déjà saisi
     from       : [niveau, titre ou id] — dans les anciennes lectures (LECTURES_V5), sinon dans TEXTES
     recite     : un poème des récitations (RECITATIONS), avec les questions des anciennes lectures
     useLecture : [niveau, genre, id] — une ancienne lecture entière
   Les questions et les exercices d'écriture (IMITER) viennent du texte d'origine ; l'image, la légende, le bilan
   et la suite viennent de l'entrée du corpus.
   ------------------------------------------------------------ */
const lxTousV5 = () => Object.values(LECTURES_V5).flatMap((N) => Object.values(N).flat());
function lxResout(E, niv) {
  const tous = lxTousV5();
  const cle = (T) => T.id || T.titre;
  let O = null;
  if (E.useLecture) { const [n, g, id] = E.useLecture; O = LECTURES_V5[n][g].find((T) => cle(T) === id); }
  else if (E.recite) { const R = RECITATIONS[E.recite]; O = tous.find((T) => T.texte === R.texte) || lxRecit(E.recite, { q: [] }); }
  else if (E.from) {
    const [n, x] = E.from;
    O = (LECTURES_V5[n] && Object.values(LECTURES_V5[n]).flat().find((T) => cle(T) === x)) || tous.find((T) => cle(T) === x);
    if (!O) { const T = (TEXTES[n] || []).find((t) => t.titre === x); if (T) O = { ...T }; }
  }
  if (!E.useLecture && !E.recite && !E.from) return { ...E, q: lxGenreQuestions(E.q || []) };
  if (!O) { console.warn('MNEMOTEXTES : texte introuvable', E); return null; }
  const { from, recite, useLecture, qFrom, ...plus } = E;
  const id = cle(O);
  return { ...O, ...plus, id, q: lxGenreQuestions(O.q || []), imiter: E.imiter || IMITER[id] || IMITER[O.titre] || [] };
}

/* ------------------------------------------------------------
   LES QUESTIONS DE GENRE (demande de Stéphane) : « Quels mots montrent que ce texte fait partie du genre des contes ? »
   Quand l'explication donne les indices (« Des animaux qui parlent, une leçon : c'est une fable »), la question devient
   celle-là, et la bonne réponse, ce sont ces indices. Sinon : « À quel genre de textes appartient ce texte ? »
   ------------------------------------------------------------ */
const GENRE_PLURIEL = { conte: 'des contes', fable: 'des fables', 'poème': 'des poèmes', 'récit': 'des récits', documentaire: 'des documentaires',
  'théâtre': 'du théâtre', lettre: 'des lettres', nouvelle: 'des nouvelles', roman: 'des romans', 'comédie': 'des comédies', 'tragédie': 'des tragédies', 'légende': 'des légendes', 'épopée': 'des épopées' };
const GENRE_INDICES = {
  conte: '« Il était une fois », une fée, un animal qui parle', fable: 'des animaux qui parlent, une morale',
  'poème': 'des vers, des rimes, des strophes', 'théâtre': 'des noms de personnages, des répliques, des didascalies',
  documentaire: 'des informations vraies, des chiffres, des explications', lettre: 'une date, un destinataire, une signature',
  'récit': 'un narrateur qui raconte des événements au passé', 'épopée': 'un héros, des exploits, des dieux',
};
const lxSansBalises = (s) => String(s).replace(/<[^>]+>/g, '');
function lxGenreQuestions(Q) {
  return Q.map((x) => {
    const [q, r, f, ex] = x;
    if (!/genre/i.test(q) || /^Quels mots montrent/.test(q)) return x;
    const m = String(ex).match(/^(.{8,150}?)\s:\s(?:c'est|ce sont)\s(?:un |une |des |du |le |la )?(?:texte de |vrai |petit |petite )?(?:<strong>)?([a-zéèêàçô]+)/i);
    const g = m && m[2].toLowerCase(), indices = m && lxSansBalises(m[1]).trim();
    if (g && GENRE_PLURIEL[g] && indices.split(/,| et /).length >= 2 && !/^(Le|La|Les|Il|Elle|On|Ce|Cette)\s/.test(indices) && !/\b(raconte|explique)\b/.test(indices)) {
      const faux = shuffle(Object.keys(GENRE_INDICES).filter((k) => k !== g && !(g === 'fable' && k === 'poème') && !(g === 'poème' && k === 'fable'))).slice(0, 2).map((k) => GENRE_INDICES[k]);
      const bon = /^(Des|Un|Une|Deux|Trois)\s/.test(indices) ? indices.charAt(0).toLowerCase() + indices.slice(1) : indices;
      return [`Quels mots montrent que ce texte fait partie du genre ${GENRE_PLURIEL[g]} ?`, bon, faux, ex];
    }
    return ['À quel genre de textes appartient ce texte ?', r, f, ex];
  });
}

/* LECTURES : les textes de chaque pavé, prêts à l'emploi */
const LECTURES = Object.fromEntries(Object.entries(CORPUS).map(([niv, G]) => [niv,
  Object.fromEntries(Object.entries(G).map(([g, L]) => [g, L.map((E) => lxResout(E, niv)).filter(Boolean).map(lxAllonge).map(lxMiseEnPage).map((T) => (BILANS[T.id] ? { ...T, bilan: BILANS[T.id] } : T))
    .map((T) => ({ ...T, q: lxQuestionnaire(T, g, niv) }))]))]));   /* v7 : la première question porte sur le narrateur */
/* ============================================================
   MNEMOTEXTES v6 — LIRE UN TEXTE COMME AU COLLÈGE (demande de Stéphane, 8 déc. 2026)
   - Le texte occupe tout le tableau noir, ses lignes sont numérotées (pour apprendre à citer : « … » (ligne 4)).
     Les lignes sont coupées à une largeur fixe, comme dans un livre ; un vers n'est jamais coupé en deux.
     La taille des lettres s'ajuste pour que tout le texte tienne sur le tableau.
   - La question est dans la marge, avec les réponses en dessous ; l'illustration aussi ; l'explication aussi.
     Ainsi, le texte reste sous les yeux, toujours à la même place.
   - Une question demande de retrouver le numéro d'une ligne : c'est le réflexe des citations.
   - Pour une bande dessinée, la planche est sur le tableau, et l'on parle de « case 3 » au lieu de « ligne 3 ».
   ============================================================ */
const lxId = (T) => T.id || T.titre;
function lxChoisit(niv, genre, quoi = 'lu') {
  const L = LECTURES[niv][genre], cle = `mnemotextes-${quoi}-${niv}-${genre}`;
  let lus = []; try { lus = JSON.parse(localStorage.getItem(cle) || '[]'); } catch (e) {}
  lus = lus.filter((id) => L.some((T) => lxId(T) === id));
  const jamais = L.filter((T) => !lus.includes(lxId(T)));
  const T = jamais.length ? pick(jamais) : L.find((T) => lxId(T) === lus[0]);   /* sinon le plus anciennement lu */
  lus = lus.filter((id) => id !== lxId(T)).concat(lxId(T));
  try { localStorage.setItem(cle, JSON.stringify(lus)); } catch (e) {}
  return T;
}

/* ---------- la largeur d'une ligne (en signes), selon la classe ---------- */
const LX_LARGEUR = { ce: 50, cm: 58, 65: 64, 43: 64 };
/* une réplique : « NOM. — texte », « NOM, <em>didascalie</em>. — texte » ou « NOM. <em>(didascalie)</em> texte » */
/* v15 : le théâtre en vers à la manière des éditions : « DON DIÈGUE. » seul sur sa ligne, puis un vers par ligne */
const LX_NOM = /^([A-ZÀÂÉÈÊÎÔÛÇŒ' .-]+)\.$/;
const lxTheatreVers = (T) => !!T.theatre && T.texte.split('\n').some((l) => LX_NOM.test(l.trim()));
const lxEmSeul = (l) => /^<em>[^<]*<\/em>$/.test(l.trim());
/* v15 : en 6e – 5e et en 4e – 3e, les textes longs ne sont plus comprimés : des lettres d'une taille confortable, et un
   ascenseur pour descendre dans le texte */
const lxDefile = (niv) => (niv === '65' || niv === '43') && window.innerWidth >= 700;
const LX_TAILLE_DEFILE = 22;
/* v16 : sur un téléphone, des lettres plus grandes (19 px), et des lignes coupées à la largeur réelle de l'écran :
   avant, les lignes étaient préparées pour un ordinateur, et le téléphone les coupait une seconde fois (« pavé » tout seul) */
const LX_TAILLE_TEL = 19;
const lxTel = () => window.innerWidth < 700;
const LX_REPLIQUE = /^([A-ZÀÂÉÈÊÎÔÛÇ' .-]+?)(,\s*<em>.*?<\/em>)?\.\s(—\s|(?=<em>))(.*)$/;

/* couper un morceau de texte (avec ses balises <em>, <strong>) en lignes d'au plus W signes visibles */
function lxCoupe(html, W, retrait = 0) {
  const t = html.replace(/<[^>]+>/g, (b) => b.replace(/ /g, '\u0001')).replace(/ (?=[:;!?»])/g, '\u00a0').replace(/« /g, '«\u00a0');
  const mots = t.split(/ +/).filter(Boolean);
  const lignes = []; let cur = [], long = retrait, ouvertes = [];
  const ferme = () => ouvertes.slice().reverse().map((b) => `</${b}>`).join('');
  const rouvre = () => ouvertes.map((b) => `<${b}>`).join('');
  let debut = '';
  mots.forEach((m) => {
    const vis = lxSansBalises(m).length;
    if (cur.length && long + 1 + vis > W) { lignes.push(debut + cur.join(' ') + ferme()); debut = rouvre(); cur = []; long = 0; }
    cur.push(m); long += (cur.length > 1 ? 1 : 0) + vis;
    for (const [, f, b] of m.matchAll(/<(\/?)(em|strong|i|b)\b[^>]*>/g)) { if (f) ouvertes.splice(ouvertes.lastIndexOf(b), 1); else ouvertes.push(b); }
  });
  if (cur.length) lignes.push(debut + cur.join(' ') + ferme());
  return lignes.map((l) => l.replace(/\u0001/g, ' '));
}

/* les lignes du texte : [{ html, type, n, plain }] — type : par (prose), vers, perso, didasc, blanc */
function lxLignes(T, niv) {
  const W = T._W || LX_LARGEUR[niv] || 60, out = [];
  if (T._lignes && T._lignesW === W) return T._lignes;
  const ajoute = (html, type, fin = true) => out.push({ html, type, fin });   /* fin : dernière ligne d'un paragraphe (non justifiée) */
  let avantScene = !!T.theatre;   /* v11 : au théâtre, ce qui précède la première réplique est une petite introduction, à part */
  if (lxTheatreVers(T)) {   /* v15 */
    T.texte.split('\n').forEach((l) => {
      if (!l.trim()) { if (!avantScene) ajoute('', 'blanc'); return; }
      if (LX_NOM.test(l.trim())) { avantScene = false; ajoute(`<span class="tx-perso">${l.trim().slice(0, -1)}</span>`, 'nom'); return; }
      if (lxEmSeul(l)) { ajoute(l, 'didv'); return; }
      if (avantScene) { ajoute(l, 'intro'); return; }
      ajoute(l, 'vers');
    });
  } else
  T.texte.split('\n').forEach((l) => {
    if (!l.trim()) { if (!avantScene) ajoute('', 'blanc'); return; }
    if (T.theatre) {
      const m = l.match(LX_REPLIQUE);
      if (m) {
        avantScene = false;
        const sep = m[3] ? ' — ' : ' ', tete = `<span class="tx-perso">${m[1]}</span>${m[2] || ''}.${sep}`;
        if (/ \/ /.test(m[4])) {
          const V = m[4].split(' / ');
          ajoute(tete + V[0], 'perso'); V.slice(1).forEach((v) => ajoute(v, 'vers'));
        } else {
          const L = lxCoupe(`${tete.trimEnd()}${m[3] ? '\u00a0' : ' '}${m[4]}`, W);
          L.forEach((x, i) => ajoute(x, i ? 'par' : 'perso', i === L.length - 1));
        }
        return;
      }
      if (avantScene) { ajoute(l, 'intro'); return; }
      const D = lxCoupe(l, W); D.forEach((x, i) => ajoute(x, 'didasc', i === D.length - 1));
      return;
    }
    if (T.vers) { ajoute(l, 'vers'); return; }
    const P = lxCoupe(l, W, 3); P.forEach((x, i) => ajoute(x, i ? 'par' : 'alinea', i === P.length - 1));
  });
  let n = 0;
  out.forEach((L) => { if (!['blanc', 'intro', 'nom', 'didv'].includes(L.type)) { n += 1; L.n = n; } L.plain = lxSansBalises(L.html); });
  T._lignes = out; T._lignesW = W;
  return out;
}

/* v7 : la largeur des lignes est choisie pour que le texte remplisse TOUT le tableau noir (les lettres les plus grandes
   possible, en largeur comme en hauteur). Elle est fixée au début de la partie : les numéros de ligne ne bougent plus. */
function lxChoisitLargeur(T, niv) {
  T._W = null; T._lignes = null; T._cols = 1;
  if (T.bd) return;
  const card = document.getElementById('nat-sentence-card');
  const larg = lxTel() ? window.innerWidth - 30   /* v16 : téléphone (le tableau prend presque toute la largeur) */
    : window.innerWidth <= 900 ? window.innerWidth - 32 - 60   /* v19 : tablette en hauteur : la marge passe sous le tableau, qui prend toute la largeur */
    : (card && card.offsetWidth > 300 ? card.offsetWidth : Math.min(window.innerWidth - 40, 1510) - 390) - 60;
  const intro = T.theatre ? lxSansBalises(T.texte.split('\n').filter((l) => l.trim() && !LX_REPLIQUE.test(l)).slice(0, 1).join(' ')) : '';
  const haut = Math.max(320, window.innerHeight - (window.innerWidth <= 900 ? 150 : 345) - (intro ? Math.ceil((intro.length * 9) / larg) * 26 + 30 : 0));
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = '100px Georgia, "Times New Roman", serif';
  let best = null;
  const C = [];   /* v13 : toutes les mises en page possibles */
  /* v13 : au théâtre en vers, la première ligne d'une réplique (le nom et le premier vers) n'est jamais coupée */
  const Wmin = T.theatre && /\s\/\s/.test(T.texte) ? Math.max(30, ...T.texte.split('\n').filter((l) => LX_REPLIQUE.test(l)).map((l) => lxSansBalises(l.split(' / ')[0]).length + 1)) : 30;
  for (let W = Wmin + (Wmin % 2); W <= 140; W += 2) {
    T._W = W; T._lignes = null;
    const L = lxLignes(T, niv).filter((l) => l.type !== 'intro');   /* l'introduction d'une scène est à part */
    const em = Math.max(...L.map((l) => ctx.measureText(l.plain).width / 100 + (l.type === 'alinea' || (T.theatre && l.type === 'vers') ? 1.6 : 0)));
    const nb = L.filter((l) => l.n).length, bl = L.length - nb;
    const fw = larg / (em + 2.6), f = Math.min(fw, haut / (nb * 1.42 + bl * 0.6), 56);
    C.push({ W, cols: 1, f, fw, h: nb * 1.42 + bl * 0.6 });
    if (!best || f > best.f + 0.05 || (f >= 55.9 && best.f >= 55.9)) best = { W, f, cols: 1 };   /* au plus gros : les lignes les plus longues */
    if (T.vers && !T.theatre) {   /* un poème : un vers n'est jamais coupé ; s'il y a beaucoup de vers courts, deux colonnes */
      const f2 = Math.min((larg - 3 * 30) / 2 / (em + 2.6), haut / (Math.ceil(nb / 2) * 1.42 + bl * 0.3), 56);
      if (nb >= 10 && f2 > f * 1.2) T._cols = 2;
      break;
    }
    if (nb >= 26) {   /* v13 : un texte long se lit mieux sur deux colonnes, en plus gros */
      const fw2 = (larg - 3 * 30) / 2 / (em + 2.6), h2 = Math.ceil(nb / 2) * 1.42 + bl * 0.6, f2 = Math.min(fw2, haut / h2, 56);
      C.push({ W, cols: 2, f: f2, fw: fw2, h: h2 });
      if (f2 > best.f * 1.15) best = { W, f: f2, cols: 2 };
    }
  }
  if (lxTel()) {   /* v16 : téléphone : une colonne, la ligne la plus longue qui tient à 19 px */
    T._cols = 1;
    const ok = C.filter((c) => c.cols === 1 && c.fw >= LX_TAILLE_TEL * 0.98);
    best = ok.length ? ok.reduce((x, y) => (y.W > x.W ? y : x)) : C.filter((c) => c.cols === 1).reduce((x, y) => (y.fw > x.fw ? y : x));
    T._W = best.W; T._lignes = null; return;
  }
  if (lxDefile(niv)) {   /* v15 : une seule colonne, des lettres de 22 px, des lignes qui remplissent la largeur ; on fait défiler */
    T._cols = 1;
    const ok = C.filter((c) => c.cols === 1 && c.fw >= LX_TAILLE_DEFILE * 1.1);   /* un peu de marge : l'ascenseur prend de la place */
    best = ok.length ? ok.reduce((x, y) => (y.W > x.W ? y : x)) : C.filter((c) => c.cols === 1).reduce((x, y) => (y.fw > x.fw ? y : x));
    T._W = best.W; T._lignes = null; return;
  }
  if (best.f < 15.5 && C.length > 1) {   /* trop long pour l'écran : des lettres de 15 px au moins, et le moins de hauteur possible */
    const ok = C.filter((c) => c.fw >= 16);
    if (ok.length) best = ok.reduce((x, y) => (y.h < x.h - 0.01 ? y : x));
  }
  T._W = best.W; T._lignes = null;
  if (best.cols === 2) T._cols = 2;
}

/* ---------- l'illustration, dans la marge ---------- */
const lxImg = (f, w) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${w}`;
/* v7 : plusieurs images par texte ; elles changent d'une question à l'autre */
const lxImages = (T) => [...(T.img && !T.bd ? [[T.img, T.leg || '']] : []), ...(IMAGES[T.id] || [])];
function lxFigure([f, leg], w = 520, cls = 'tx-illu tx-illu-marge') {
  return `<figure class="${cls}"><img src="${lxImg(f, w)}" alt="" loading="lazy" onerror="this.closest('figure').remove()" /><figcaption>${leg} <a class="tx-credit" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, '_'))}" target="_blank" rel="noopener" title="Auteur et licence, sur Wikimedia Commons">Wikimedia Commons</a></figcaption></figure>`;   /* 15 déc. : le lien vers l'auteur et la licence */
}
function lxIllu(T, k = 0) {
  const I = lxImages(T);
  return I.length ? lxFigure(I[k % I.length]) : '';
}

/* ---------- le texte sur le tableau ---------- */
function lxBloc(T, niv) {
  const pied = `<p class="tx-source">${T.source}</p><button type="button" class="tx-ecoute" onclick="lxEcoute()">🔊 Écouter le texte</button>`;
  if (T.bd) {
    const cases = T.cases.map((c, i) => `<li><span class="tx-n tx-ncase">case ${i + 1}</span><span class="tx-c">${c.replace(/ \/ /g, '<br>')}</span></li>`).join('');
    return `<div class="tx-texte tx-lecture tx-bd"><p class="tx-titre">${T.titre}</p>
      <a class="tx-planche" href="${lxImg(T.img, 2400)}" target="_blank" rel="noopener" title="Agrandir la planche"><img src="${lxImg(T.img, 1400)}" alt="${lxSansBalises(T.leg || T.titre)}" /><span class="tx-loupe">🔍 Agrandir</span></a>
      <ol class="tx-cases">${cases}</ol>${pied}</div>`;
  }
  const L0 = lxLignes(T, niv || currentGame?.niv || 'cm');
  const intro = L0.filter((x) => x.type === 'intro').map((x) => x.html).join(' ');
  const L = L0.filter((x) => x.type !== 'intro');
  const lignes = L.map((x) => (x.type === 'blanc' ? '<div class="tx-l txl-blanc"></div>'
    : `<div class="tx-l txl-${x.type}${x.fin ? '' : ' txl-just'}"><span class="tx-n${x.n % 5 ? '' : ' tx-n5'}">${x.n || ''}</span><span class="tx-c">${x.html}</span></div>`)).join('');
  const genre = lxTheatreVers(T) ? ' tx-theatre tx-tv' : T.theatre ? ' tx-theatre' : T.vers ? ' tx-poeme' : '';
  return `<div class="tx-texte tx-lecture tx-numerote${genre}"><p class="tx-titre">${T.titre}</p>${intro ? `<div class="tx-intro-scene"><span class="tx-intro-tit">Avant la scène</span> ${intro}</div>` : ''}<div class="tx-lignes${T._cols === 2 ? ' tx-2col' : ''}">${lignes}</div>${pied}</div>`;
}

/* ---------- ce que dit la voix ---------- */
function lxVoix(T) {
  if (T.bd) return T.cases.map((c, i) => `Case ${i + 1}. ${lxSansBalises(c).replace(/ \/ /g, ' ')}`).join(' ');
  const fin = (s) => (/[.!?:;…»,]$/.test(s.trim()) ? s : `${s},`);
  if (lxTheatreVers(T)) {   /* v15 : seulement les vers : ni les noms, ni les didascalies, ni l'introduction */
    let dedans = false;
    return T.texte.split('\n').filter((l) => { if (LX_NOM.test(l.trim())) { dedans = true; return false; } return dedans && l.trim() && !lxEmSeul(l); })
      .map((l) => lxSansBalises(l.replace(/<em>[\s\S]*?<\/em>/g, ' ')).trim()).filter(Boolean)
      .reduce((A, l, i, L) => [...A, L[i + 1] && LX_REJET.test(L[i + 1]) ? l.replace(/\s*,$/, '') : l], []).join(' ');
  }
  if (T.theatre) {   /* v11 : la voix ne lit que les répliques : ni les noms des personnages, ni les didascalies, ni l'introduction */
    return T.texte.split('\n').map((l) => l.match(LX_REPLIQUE)).filter(Boolean)
      .map((m) => fin(lxSansBalises(m[4].replace(/<em>[\s\S]*?<\/em>/g, ' ')).replace(/ \/ /g, ' ').replace(/\s+/g, ' ').trim()))
      .filter((s) => s.replace(/[,\s]/g, '')).join(' ');
  }
  if (T.vers) return lxVoixVers(T.texte.split('\n'));
  return T.texte.split('\n').filter((l) => l.trim()).map((l) => fin(l.replace(/<[^>]+>/g, '').replace(/ \/ /g, ' '))).join(' ');
}
/* v17 : les vers. La voix ne s'arrête pas en fin de vers quand il n'y a pas de ponctuation (enjambement : « des haillons
   / D'argent »). Et quand le vers suivant commence par un rejet, un mot ou deux suivis d'une ponctuation (« fière, / Luit : »,
   « bleu, / Dort ; », « poitrine / Tranquille. »), elle enchaîne aussi, et ne s'arrête qu'après le rejet. */
const LX_REJET = /^\s*[\p{L}'’-]+(?:\s+[\p{L}'’-]+)?\s*[;:.!?,…]/u;
function lxVoixVers(lignes) {
  /* v17 : « ¶ » marque la fin d'une strophe : la voix y fait une vraie pause */
  const L = lignes.map((l) => lxSansBalises(l.replace(/<em>[\s\S]*?<\/em>/g, ' ')).replace(/\s+/g, ' ').trim())
    .reduce((A, l) => (l ? [...A, l] : A.length && A[A.length - 1] !== '¶' ? [...A, '¶'] : A), []);
  return L.map((l, i) => (L[i + 1] && LX_REJET.test(L[i + 1]) ? l.replace(/\s*,$/, '') : l)).join(' ').replace(/\s*¶\s*$/, '');
}
/* v17 : à la fin du texte, la voix dit l'auteur, le titre du livre et la date (sans les précisions entre parenthèses) */
function lxVoixSource(T) {
  let s = lxSansBalises(T.source || '').replace(/\s*\([^)]*\)/g, '').replace(/(\d{4})-(\d{4})/g, '$1 et $2').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  if (/^Comtesse/.test(s)) s = `la ${s}`;
  return ` Texte ${/^[AEIOUYÉÈÊHaeiouyéèh]/.test(s) ? "d'" : 'de '}${s}.`;
}
/* une longue lecture : phrase par phrase, à la suite (certains navigateurs coupent les très longues phrases) */
function lxDis(texte, voix = 'femme', apres = false, fin = null) {
  if (!volumeLevel || !('speechSynthesis' in window)) { if (fin) fin(); return; }
  if (!apres) { speechSynthesis.cancel(); window.LX_JETON = (window.LX_JETON || 0) + 1; }   /* apres = true : après ce que dit déjà la voix (le sorcier) */
  /* v17 : un poème (strophes séparées par « ¶ ») : lu plus doucement, avec un silence entre les strophes */
  if (String(texte).includes('¶')) {
    const S = String(texte).split('¶').map((x) => x.trim()).filter(Boolean), j = window.LX_JETON;
    const suite = (k) => {
      if (window.LX_JETON !== j) return;   /* une autre parole a pris la place : on s'arrête */
      if (k >= S.length) { if (fin) fin(); return; }
      speak(S[k], voix, 'poeme', true, null, () => setTimeout(() => suite(k + 1), k + 1 < S.length ? 1100 : 0));
    };
    suite(0); return;
  }
  const morceaux = (lxSansBalises(texte).match(/[^.!?…]+[.!?…]+[»"]?\s*|[^.!?…]+$/g) || [texte]).filter((m) => m.trim());
  morceaux.forEach((m, i) => speak(m.trim(), voix, 'phrase', true, null, i === morceaux.length - 1 ? fin : null));   /* fin : quand tout est lu */
}
let LX_TEXTE = null;
function lxEcoute() { if (LX_TEXTE) lxDis(`${lxSansBalises(LX_TEXTE.titre)}. ${lxVoix(LX_TEXTE)}${lxVoixSource(LX_TEXTE)}`); }

/* ---------- les citations : retrouver une ligne ---------- */
const lxNorm = (s) => lxSansBalises(s).replace(/[  ]/g, ' ').replace(/\s\/\s/g, ' ').replace(/[’]/g, '\'').toLowerCase()
  .replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();
function lxIndex(T, niv) {
  const unites = T.bd ? T.cases.map((c, i) => ({ n: i + 1, plain: c })) : lxLignes(T, niv).filter((x) => x.n);
  let joint = '', debuts = [];
  unites.forEach((u) => { debuts.push([joint.length, u.n]); joint += `${lxNorm(u.plain)} `; });
  return { joint, debuts, unites };
}
function lxOu(I, citation) {
  const c = lxNorm(citation);
  if (c.split(' ').length < 2 && c.length < 5) return null;
  const J = ` ${I.joint}`, k0 = J.indexOf(` ${c} `);
  if (k0 < 0 || J.indexOf(` ${c} `, k0 + 1) >= 0) return null;   /* introuvable, ou présent deux fois (mots entiers) */
  const k = k0;
  const ligne = (pos) => { let n = null; for (const [d, m] of I.debuts) { if (d <= pos) n = m; else break; } return n; };
  return [ligne(k), ligne(k + c.length - 1)];
}
/* ajoute « (ligne 4) » après chaque citation de l'explication qu'on retrouve dans le texte */
function lxAjouteLignes(ex, I, bd) {
  return String(ex || '').replace(/«\s?((?:(?!»).){6,}?)\s?»(?!\s*\((?:ligne|case))/g, (tout, cit) => {
    const o = lxOu(I, cit);
    if (!o) return tout;
    const mot = bd ? 'case' : 'ligne';
    return `${tout} (${o[0] === o[1] ? `${mot} ${o[0]}` : `${mot}s ${o[0]} et ${o[1]}`})`;
  });
}
/* v7 : la question de citation forme un tout avec les autres : on fait relever une expression courte que la question
   suivante commente (« pauvre lot », dans Le Chat botté). On la prend dans les citations des explications, ou dans T.cite. */
function lxCitation(T, niv, Q) {
  const I = lxIndex(T, niv), bd = !!T.bd, max = I.unites.length;
  if (max < 3) return null;
  const cands = [];
  const cite = T.cite || CITE[T.id];
  if (cite) {
    const [c, intro = '', devant] = [].concat(cite), k = devant ? Q.findIndex((x) => x[0].startsWith(devant)) : -1;
    cands.push({ c, intro, avant: k >= 0 ? k : Math.min(2, Q.length) });
  }
  Q.forEach(([q, r, f, ex], i) => {
    if (i === 0) return;
    for (const m of `${q} ${ex}`.matchAll(/«\s?((?:(?!»).){3,60}?)\s?»/g)) {
      const c = lxSansBalises(m[1]).replace(/[ ]/g, ' ').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').trim();
      const n = c.split(/\s+/).length;
      if (n <= 5) cands.push({ c, avant: i, poids: n >= 2 && n <= 4 ? 0 : 1 });
    }
  });
  cands.sort((a, b) => (a.intro !== undefined ? -1 : 0) - (b.intro !== undefined ? -1 : 0) || (a.poids || 0) - (b.poids || 0));
  for (const K of cands) {
    const o = lxOu(I, K.c);
    if (!o) continue;   /* une expression à cheval sur deux lignes : on demande où elle commence */
    const n = o[0], mot = bd ? 'case' : 'ligne', un = !/\s/.test(K.c);
    const faux = shuffle([-3, -2, -1, 1, 2, 3].map((k) => n + k).filter((k) => k >= 1 && k <= max)).slice(0, 2);
    const bon = `${mot} ${n}`;
    const q = `${K.intro ? `${K.intro} ` : ''}Relève ${un ? 'le mot' : 'les mots'} « ${K.c} » dans le texte : ${bd ? 'dans quelle case' : 'à quelle ligne'} ${un ? 'est-il' : 'sont-ils'} ?`;
    return { avant: K.avant, q: { marge: q, voix: q.replace(/[«»]/g, ''), notion: 'Citer le texte', court: q,
      choix: shuffle([bon, ...faux.map((k) => `${mot} ${k}`)]).map((v) => ({ v, html: v })), bonne: bon, rep: bon,
      explication: `« ${K.c} » (<strong>${mot} ${n}</strong>). Pour citer un texte, on recopie les mots exacts entre guillemets, puis on donne le numéro de la ${mot}.` } };
  }
  return null;
}

/* ---------- une question « dans la marge » : le texte sur le tableau, le reste à côté ---------- */
function lxQuestionMarge(T, niv, bloc, illu, I, [q, r, f, ex]) {
  return { enonce: bloc, marge: q, illu, ajuste: true, explicMarge: true, voix: q,
    choix: shuffle([r, ...f]).map((v) => ({ v, html: v })), bonne: r, rep: r,
    explication: lxAjouteLignes(ex, I, T.bd), court: q };
}

/* les questions de la partie : toutes sur le même texte */
function questionsLecture(e) {
  const T = lxChoisit(e.niv, e.lecture);
  LX_TEXTE = T;
  e.titreComplet = `${(e.titreBase || (e.titreBase = e.titreComplet || e.titre))} — « ${lxSansBalises(T.titre)} »`;
  lxChoisitLargeur(T, e.niv);
  const bloc = lxBloc(T, e.niv), I = lxIndex(T, e.niv);
  const Q = T.q.map((x) => ({ ...lxQuestionMarge(T, e.niv, bloc, '', I, x), notion: GENRES_LECTURE[e.lecture].titre }));
  const cite = lxCitation(T, e.niv, T.q);
  if (cite) Q.splice(cite.avant, 0, { ...cite.q, enonce: bloc, ajuste: true, explicMarge: true });
  Q.forEach((q, k) => { q.illu = lxIllu(T, k); });   /* une image différente à chaque question */
  if (Q[0]) Q[0].voix = `${lxSansBalises(T.titre)}. ${lxVoix(T)}.${lxVoixSource(T)} Première question : ${Q[0].marge}`;
  return Q;
}

/* ---------- la taille des lettres : tout le texte tient sur le tableau ---------- */
function lxAjuste() {
  const el = document.querySelector('#nat-sentence .tx-lignes');
  const card = $('nat-sentence-card');
  if (!el) { card?.classList.remove('tx-plein'); return; }
  card.classList.add('tx-plein');
  /* la hauteur libre jusqu'en bas de l'écran (sur un téléphone, on ne s'occupe que de la largeur) */
  const petit = window.innerWidth < 700;
  /* v20 : sur tablette (≤ 900 px), la question est au-dessus : le texte se lit en faisant défiler la page, il peut prendre tout l'écran */
  const haut = petit ? 1e6 : window.innerWidth <= 900 ? Math.max(320, window.innerHeight - 150)
    : Math.max(320, window.innerHeight - (el.getBoundingClientRect().top + window.scrollY) - 152);
  /* v15 : 6e – 5e et 4e – 3e : taille fixe (au plus 22 px, moins si une ligne ne tient pas en largeur) et un ascenseur */
  el.classList.remove('tx-defile'); el.style.maxHeight = '';
  if (lxDefile(currentGame?.niv) || petit) {
    el.classList.add('tx-mesure');
    if (!petit) { el.classList.add('tx-defile'); el.style.maxHeight = `${Math.round(haut)}px`; }   /* on mesure avec l'ascenseur en place */
    let f = petit ? LX_TAILLE_TEL : LX_TAILLE_DEFILE; el.style.fontSize = `${f}px`;
    /* v16 : sur téléphone, un vers trop long pour l'écran passe à la ligne (en retrait) plutôt que d'écrire tout en petit */
    const versTel = petit && !!el.closest('.tx-poeme, .tx-tv'), fmin = versTel ? 17 : 14;
    while (f > fmin && el.scrollWidth > el.clientWidth + 1) { f -= 0.5; el.style.fontSize = `${f}px`; }
    el.classList.remove('tx-mesure');
    /* une ligne justifiée qui passerait quand même à la ligne : un demi-pixel de moins, jusqu'à ce qu'aucune ne se replie */
    const replie = () => [...el.querySelectorAll('.tx-c')].some((c) => c.getBoundingClientRect().height > f * 1.42 * 1.5);
    for (let k = 0; k < 6 && !versTel && replie(); k += 1) { f -= 0.5; el.style.fontSize = `${f}px`; }
    if (el.scrollHeight <= haut + 4) { el.classList.remove('tx-defile'); el.style.maxHeight = ''; }
    return;
  }
  let a = petit ? 10 : 15, b = 56;   /* v13 : jamais plus petit que 15 px ; un long texte descend plus bas, et la page défile */
  el.classList.add('tx-mesure');   /* pendant la mesure, aucune ligne ne doit passer à la ligne */
  for (let k = 0; k < 9; k += 1) {
    const m = (a + b) / 2;
    el.style.fontSize = `${m}px`;
    const large = el.classList.contains('tx-2col') ? [...el.children].every((l) => l.scrollWidth <= l.clientWidth + 1) : el.scrollWidth <= el.parentElement.clientWidth - 2;
    if (large && el.scrollHeight <= haut) a = m; else b = m;
  }
  el.style.fontSize = `${Math.floor(a * 10) / 10 - 0.5}px`;
  el.classList.remove('tx-mesure');
}
window.addEventListener('resize', () => { clearTimeout(lxAjuste.t); lxAjuste.t = setTimeout(lxAjuste, 150); });
/* ============================================================
   MNEMOTEXTES v24 — LE LECTEUR DES TEXTES (demande de Stéphane, 13 déc. 2026)
   Comme dans les diaporamas : on peut arrêter la lecture, revenir en arrière, aller plus loin, reprendre.
   La voix lit le texte phrase par phrase ; la phrase lue est éclairée sur le tableau, et le texte défile
   tout seul à la vitesse de la voix (dans l'ascenseur du tableau, ou dans la page sur téléphone).
   Les phrases sont prises dans les lignes affichées : la voix ne s'arrête qu'à la ponctuation (les vers enjambés
   s'enchaînent), fait un silence entre les strophes, et ne lit ni les noms des personnages ni les didascalies.
   ============================================================ */
const LXR = { U: [], i: 0, on: false, engage: false, j: 0, jet: 0, id: null, racine: null, style: 'phrase' };

/* les phrases du texte affiché, avec les lignes où chacune se trouve */
function lxrUnites(R, T) {
  const L = [...R.querySelectorAll('.tx-lignes .tx-l')];
  let S = '';
  const own = [];
  const ajoute = (txt, li) => { for (const ch of txt) { S += ch; own.push(li); } };
  L.forEach((el, li) => {
    if (el.classList.contains('txl-blanc')) { ajoute(' ¶ ', -1); return; }
    if (el.classList.contains('txl-nom') || el.classList.contains('txl-didv')) { ajoute(' ', -1); return; }
    const c = el.querySelector('.tx-c');
    if (!c) return;
    const k = c.cloneNode(true);
    k.querySelectorAll('em, .tx-perso').forEach((x) => x.remove());   /* ni didascalies, ni noms */
    const t = k.textContent.replace(/\s+/g, ' ').trim().replace(/^[.,:;—–-]\s*/, '');
    if (t) ajoute(`${t} `, li);
  });
  const U = [];
  const titre = R.querySelector('.tx-titre');
  if (titre && T) U.push({ t: `${lxSansBalises(T.titre)}.`, L: [titre] });
  const re = /[^.!?…¶]+(?:[.!?…]+[»”"]?|¶|$)/g;
  let m;
  while ((m = re.exec(S))) {
    const brut = m[0], txt = brut.replace('¶', '').replace(/\s+/g, ' ').trim(), pause = brut.includes('¶');
    if (!txt.replace(/[\s,;:.!?…»«—–-]/g, '')) { if (pause && U.length) U[U.length - 1].pause = true; continue; }
    const lignes = new Set();
    for (let k = m.index; k < m.index + brut.length; k++) if (own[k] >= 0) lignes.add(own[k]);
    U.push({ t: txt, L: [...lignes].map((i) => L[i]), pause });
  }
  const src = R.querySelector('.tx-source'), dit = T ? lxVoixSource(T).trim() : '';
  if (src && dit) U.push({ t: dit, L: [src] });
  return U;
}
function lxrRacine() {
  return [...document.querySelectorAll('.tx-lecture:not(.tx-bd)')].find((r) => r.offsetParent !== null) || null;
}
/* le tableau a été redessiné (nouvelle question) : on retrouve les mêmes phrases sur le nouveau tableau */
function lxrRaccroche() {
  if (LXR.racine && LXR.racine.isConnected) return true;
  const R = lxrRacine();
  if (!R || !LX_TEXTE || LX_TEXTE.id !== LXR.id) return false;
  LXR.racine = R; LXR.U = lxrUnites(R, LX_TEXTE);
  if (LXR.i >= LXR.U.length) LXR.i = LXR.U.length - 1;
  return true;
}
function lxrEteint() { document.querySelectorAll('.tx-lit').forEach((e) => e.classList.remove('tx-lit')); }
/* garder la phrase lue sous les yeux : dans l'ascenseur du tableau, ou dans la page */
function lxrVoir(el) {
  if (!el) return;
  const box = el.closest('.tx-defile'), r = el.getBoundingClientRect();
  if (box) {
    const b = box.getBoundingClientRect();
    if (r.top < b.top + 10 || r.bottom > b.bottom - 10) box.scrollTo({ top: box.scrollTop + (r.top - b.top) - b.height / 3, behavior: 'smooth' });
    return;
  }
  const h = window.innerHeight;
  if (r.top < 70 || r.bottom > h - 90) window.scrollTo({ top: window.scrollY + r.top - h / 3, behavior: 'smooth' });
}
function lxrSurligne(u) {
  lxrEteint();
  if (!u) return;
  u.L.forEach((e) => e.classList.add('tx-lit'));
  lxrVoir(u.L[0]);
}
/* les boutons, sous le texte */
function lxrBarre() {
  return '<div class="tx-lecteur"><button type="button" class="tx-ecoute tx-lr" data-a="prec" onclick="lxr(\'prec\')" title="Revenir à la phrase précédente">⏮</button>'
    + '<button type="button" class="tx-ecoute tx-lr tx-lr-lire" data-a="lire" onclick="lxr(\'lire\')">🔊 Écouter le texte</button>'
    + '<button type="button" class="tx-ecoute tx-lr" data-a="suiv" onclick="lxr(\'suiv\')" title="Passer à la phrase suivante">⏭</button>'
    + '<button type="button" class="tx-ecoute tx-lr" data-a="stop" onclick="lxr(\'stop\')" title="Arrêter et revenir au début">⏹</button></div>';
}
function lxrMaj() {
  const commence = LXR.id && LX_TEXTE && LXR.id === LX_TEXTE.id && LXR.engage;
  document.querySelectorAll('.tx-lecteur').forEach((b) => {
    b.classList.toggle('tx-lr-actif', !!commence);
    const lire = b.querySelector('.tx-lr-lire');
    if (lire) lire.textContent = LXR.on ? '⏸ Pause' : commence ? '▶ Reprendre' : '🔊 Écouter le texte';
  });
}
function lxrDit() {
  if (!LXR.on) return;
  if (!lxrRaccroche()) { LXR.on = false; lxrMaj(); return; }
  const u = LXR.U[LXR.i];
  if (!u) { LXR.on = false; LXR.engage = false; LXR.i = 0; lxrEteint(); lxrMaj(); return; }   /* fin du texte */
  lxrSurligne(u);
  const j = LXR.j;
  const apres = () => {
    if (LXR.j !== j) return;   /* on a appuyé sur un bouton entre-temps */
    if (window.LX_JETON !== LXR.jet) { LXR.on = false; lxrMaj(); return; }   /* une autre parole (une question) a pris la place */
    LXR.i += 1;
    setTimeout(() => { if (LXR.j === j && LXR.on) lxrDit(); }, u.pause ? 1100 : 0);
  };
  if (!volumeLevel || !('speechSynthesis' in window)) {   /* son coupé : le texte défile quand même, au rythme d'une lecture */
    setTimeout(apres, Math.max(1200, u.t.split(/\s+/).length * 380));
    return;
  }
  speak(u.t, 'femme', LXR.style, true, null, apres);
}
function lxrDepart() {
  LXR.j += 1;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  window.LX_JETON = (window.LX_JETON || 0) + 1; LXR.jet = window.LX_JETON;
  LXR.on = true; LXR.engage = true; lxrMaj(); lxrDit();
}
function lxr(a) {
  const R = lxrRacine();
  if (!R || !LX_TEXTE) return;
  if (LXR.id !== LX_TEXTE.id || !LXR.racine || !LXR.racine.isConnected) {
    const memeTexte = LXR.id === LX_TEXTE.id;
    LXR.racine = R; LXR.U = lxrUnites(R, LX_TEXTE); LXR.id = LX_TEXTE.id;
    if (!memeTexte) { LXR.i = 0; LXR.on = false; LXR.engage = false; }
    LXR.style = LX_TEXTE.vers || lxTheatreVers(LX_TEXTE) ? 'poeme' : 'phrase';
  }
  if (a === 'lire') {
    if (LXR.on) { LXR.on = false; LXR.j += 1; if ('speechSynthesis' in window) speechSynthesis.cancel(); lxrMaj(); return; }
    lxrDepart(); return;
  }
  if (a === 'stop') { LXR.on = false; LXR.engage = false; LXR.j += 1; LXR.i = 0; if ('speechSynthesis' in window) speechSynthesis.cancel(); lxrEteint(); lxrMaj(); return; }
  if (a === 'prec') LXR.i = Math.max(0, LXR.i - 1);
  if (a === 'suiv') LXR.i = Math.min(LXR.U.length - 1, LXR.i + 1);
  if (LXR.on) lxrDepart(); else { LXR.engage = true; lxrSurligne(LXR.U[LXR.i]); lxrMaj(); }
}
/* le bouton « Écouter le texte » devient la barre du lecteur */
const lxBlocSansLecteur = lxBloc;
lxBloc = function (T, niv) {
  const h = lxBlocSansLecteur(T, niv);
  if (T.bd) return h;
  setTimeout(() => {   /* le tableau vient d'être redessiné : on remet la phrase en cours en lumière */
    if (LXR.id && LX_TEXTE && LXR.id === LX_TEXTE.id && LXR.engage && lxrRaccroche()) lxrSurligne(LXR.U[LXR.i]);
    lxrMaj();
  }, 0);
  return h.replace('<button type="button" class="tx-ecoute" onclick="lxEcoute()">🔊 Écouter le texte</button>', lxrBarre());
};
/* un autre texte : le lecteur repart de zéro */
function lxrOublie() { LXR.on = false; LXR.engage = false; LXR.j += 1; LXR.i = 0; LXR.id = null; LXR.racine = null; }
lxEcoute = function () { lxr('lire'); };
/* ============================================================
   MNEMOTEXTES — LES QUIZ DE COURS : 10 questions tirées d'une banque fixe
   (les mots du cours à savoir : genres, registres, narrateur, théâtre, figures de style).
   Chaque question : { q, r (bonne réponse), f (mauvaises réponses), e (explication), v (phrase lue) }
   Rappel : le GENRE dit de quoi parle le texte et sous quelle forme (conte, fable, roman policier…) ;
   le REGISTRE dit l'impression qu'il laisse au lecteur (comique, dramatique, tragique…).
   ============================================================ */
const QUIZ = {
  'ce-lire': [
    { q: 'Le <strong>titre</strong> d\'un texte sert à…', r: 'dire de quoi il va parler', f: ['dire qui l\'a écrit', 'compter les lignes'], e: 'Le titre annonce le sujet. Le nom de l\'<strong>auteur</strong>, lui, dit qui a écrit le texte.' },
    { q: 'L\'<strong>auteur</strong> d\'un texte, c\'est…', r: 'la personne qui l\'a écrit', f: ['le personnage principal', 'la personne qui le lit'], e: 'Jean de La Fontaine est l\'auteur de la fable <em>Le Corbeau et le Renard</em>.' },
    { q: 'Un <strong>conte</strong> commence souvent par…', r: '« Il était une fois »', f: ['« Cher ami »', '« Ingrédients »'], e: 'Le conte raconte une histoire inventée, souvent merveilleuse, qui commence par <em>Il était une fois</em>.' },
    { q: 'Une <strong>fable</strong> est une courte histoire qui se termine par…', r: 'une leçon, la morale', f: ['une recette', 'une devinette'], e: 'La fable donne une leçon de vie : c\'est la <strong>morale</strong>. Ses personnages sont souvent des animaux.' },
    { q: 'Un <strong>poème</strong> est écrit…', r: 'en vers, souvent avec des rimes', f: ['en longues phrases sans retour à la ligne', 'avec des numéros'], e: 'Chaque ligne d\'un poème est un <strong>vers</strong>. Les vers qui finissent par le même son <strong>riment</strong>.' },
    { q: 'Un groupe de vers séparé des autres par un blanc s\'appelle…', r: 'une strophe', f: ['un paragraphe', 'un chapitre'], e: 'Dans un poème, les vers sont regroupés en <strong>strophes</strong>.' },
    { q: 'Les <strong>personnages</strong> d\'une histoire, ce sont…', r: 'ceux qui agissent dans l\'histoire', f: ['les mots difficiles', 'les lecteurs'], e: 'Le corbeau et le renard sont les personnages de la fable.' },
    { q: 'Le <strong>personnage principal</strong>, c\'est celui…', r: 'dont on parle le plus', f: ['qui arrive en dernier', 'qui a le nom le plus long'], e: 'L\'histoire tourne autour de lui : on le suit du début à la fin.' },
    { q: 'Pour ne pas répéter « le loup », le texte peut écrire…', r: '« il » ou « l\'animal »', f: ['« elle »', '« nous »'], e: 'Ce sont des <strong>reprises</strong> : un pronom (<em>il</em>) ou un autre groupe nominal (<em>l\'animal</em>, <em>la bête</em>).' },
    { q: 'Un texte <strong>drôle</strong> nous donne envie…', r: 'de rire', f: ['de pleurer', 'd\'avoir peur'], e: 'Un texte drôle appartient au registre <strong>comique</strong>.' },
    { q: 'Une histoire se raconte souvent dans l\'ordre…', r: 'début, problème, fin', f: ['fin, début, problème', 'problème, fin, début'], e: 'Au début, tout va bien ; puis un <strong>problème</strong> arrive ; à la <strong>fin</strong>, il est résolu.' },
    { q: 'Les <strong>guillemets</strong> « … » montrent…', r: 'qu\'un personnage parle', f: ['qu\'on pose une question', 'que l\'histoire est finie'], e: 'Les paroles des personnages sont placées entre guillemets ; le <strong>tiret</strong> montre qu\'un autre personnage prend la parole.' },
  ],
  'cm-lire': [
    { q: 'Le <strong>genre</strong> d\'un texte dit…', r: 'quelle sorte de texte c\'est : conte, fable, roman policier…', f: ['l\'impression qu\'il nous laisse', 'le nombre de pages'], e: 'Le genre dépend du contenu et de la forme. L\'impression laissée, c\'est le <strong>registre</strong>.' },
    { q: 'Le <strong>registre</strong> d\'un texte dit…', r: 'l\'impression qu\'il laisse au lecteur', f: ['la sorte de texte', 'l\'époque où il a été écrit'], e: 'Rire : registre <strong>comique</strong>. Pitié : <strong>pathétique</strong>. Suspense : <strong>dramatique</strong>.' },
    { q: 'Dans un <strong>roman policier</strong>, on cherche…', r: 'le coupable d\'un crime ou d\'un vol', f: ['un trésor magique', 'la morale'], e: 'Un enquêteur rassemble des <strong>indices</strong> pour trouver le coupable.' },
    { q: 'Le registre <strong>merveilleux</strong>, c\'est quand…', r: 'la magie paraît naturelle dans l\'histoire', f: ['l\'histoire fait rire', 'l\'histoire est vraie'], e: 'Fées, animaux qui parlent, objets magiques : personne ne s\'en étonne dans le conte.' },
    { q: 'Le registre <strong>pathétique</strong> fait naître…', r: 'la pitié, l\'émotion', f: ['le rire', 'la peur des fantômes'], e: 'La petite chèvre de M. Seguin, seule face au loup, nous émeut : c\'est pathétique.' },
    { q: 'Le registre <strong>dramatique</strong> crée…', r: 'du suspense : on se demande ce qui va arriver', f: ['une leçon', 'une description'], e: 'Une tempête, une poursuite : l\'action est tendue, on tremble pour les personnages.' },
    { q: 'Quand le narrateur dit « je » et participe à l\'histoire, le récit est…', r: 'à la première personne', f: ['à la troisième personne', 'au présent'], e: 'Le narrateur est alors un <strong>personnage</strong> de l\'histoire.' },
    { q: 'Quand le narrateur raconte avec « il » ou « elle », le récit est…', r: 'à la troisième personne', f: ['à la première personne', 'en vers'], e: 'Le narrateur raconte de l\'extérieur l\'histoire de ses personnages.' },
    { q: 'Le <strong>narrateur</strong>, c\'est…', r: 'celui qui raconte l\'histoire', f: ['celui qui l\'a écrite', 'celui qui l\'illustre'], e: 'Attention : l\'<strong>auteur</strong> écrit le livre, le <strong>narrateur</strong> raconte dans le livre.' },
    { q: 'La <strong>morale</strong> de la fable est…', r: 'la leçon à retenir', f: ['le titre', 'le premier vers'], e: '« Apprenez que tout flatteur vit aux dépens de celui qui l\'écoute » : c\'est la morale du <em>Corbeau et le Renard</em>.' },
    { q: 'Le <strong>schéma narratif</strong> d\'un récit commence par…', r: 'la situation initiale', f: ['le dénouement', 'la situation finale'], e: 'Situation initiale, élément perturbateur, péripéties, dénouement, situation finale.' },
    { q: 'L\'<strong>élément perturbateur</strong>, c\'est…', r: 'l\'événement qui lance l\'histoire', f: ['la fin heureuse', 'le nom du héros'], e: 'Le loup apparaît, la tempête éclate : tout bascule, l\'aventure commence.' },
  ],
  '65-lire': [
    { q: 'Le <strong>genre</strong> et le <strong>registre</strong>, c\'est…', r: 'deux choses différentes : la sorte de texte, et l\'impression qu\'il laisse', f: ['la même chose', 'deux noms de l\'auteur'], e: 'Une pièce de théâtre (genre) peut être comique ou tragique (registre).' },
    { q: 'Le registre <strong>épique</strong> raconte…', r: 'les exploits d\'un héros, en les grandissant', f: ['les sentiments d\'un poète', 'une petite histoire drôle'], e: 'L\'<em>Odyssée</em> d\'Homère raconte les aventures extraordinaires d\'Ulysse.' },
    { q: 'Le registre <strong>lyrique</strong> exprime…', r: 'les sentiments personnels', f: ['des exploits guerriers', 'une enquête'], e: '« Demain, dès l\'aube… » : Victor Hugo exprime son chagrin. On y trouve souvent « je ».' },
    { q: 'Une <strong>épopée</strong>, c\'est…', r: 'un long récit des exploits d\'un héros', f: ['une courte fable', 'une recette ancienne'], e: 'L\'<em>Iliade</em> et l\'<em>Odyssée</em> sont des épopées.' },
    { q: 'Au théâtre, une <strong>réplique</strong>, c\'est…', r: 'ce que dit un personnage avant qu\'un autre parle', f: ['le décor', 'le titre de la pièce'], e: 'Les répliques s\'enchaînent : c\'est le <strong>dialogue</strong> théâtral.' },
    { q: 'Les <strong>didascalies</strong> sont…', r: 'les indications pour jouer, souvent en italique', f: ['les paroles des personnages', 'les applaudissements'], e: 'Elles disent qui parle, ses gestes, son ton : « <em>Il crie</em> ».' },
    { q: 'Un long discours d\'un personnage seul sur scène est…', r: 'un monologue', f: ['un dialogue', 'une didascalie'], e: 'Le monologue d\'Harpagon dans <em>L\'Avare</em> (acte IV, scène 7) est célèbre.' },
    { q: 'Une pièce de théâtre est découpée en…', r: 'actes et scènes', f: ['chapitres et paragraphes', 'strophes et vers'], e: 'Une nouvelle scène commence quand un personnage entre ou sort.' },
    { q: 'Une <strong>comédie</strong> se termine en général…', r: 'bien, et fait rire', f: ['par la mort du héros', 'sans dialogue'], e: 'Molière a écrit des comédies : <em>L\'Avare</em>, <em>Le Bourgeois gentilhomme</em>.' },
    { q: 'Un <strong>alexandrin</strong> est un vers de…', r: 'douze syllabes', f: ['huit syllabes', 'dix syllabes'], e: '« De-main, dès l\'aube, à l\'heu-re où blan-chit la cam-pagne » : douze syllabes.' },
    { q: 'Une <strong>comparaison</strong> rapproche deux choses avec…', r: 'un mot comme « comme », « tel », « pareil à »', f: ['aucun mot de comparaison', 'un point d\'exclamation'], e: '« Il est rusé <strong>comme</strong> un renard » : comparaison.' },
    { q: 'Une <strong>métaphore</strong> rapproche deux choses…', r: 'sans mot de comparaison', f: ['avec « comme »', 'en répétant un mot'], e: '« Ce garçon est un renard » : on dit qu\'il <em>est</em> un renard, sans « comme ».' },
  ],
  '43-lire': [
    { q: 'Le registre <strong>tragique</strong> montre…', r: 'un personnage écrasé par un destin auquel il ne peut échapper', f: ['une situation qui fait rire', 'une description de paysage'], e: 'Dans la tragédie, le héros lutte en vain : la fatalité l\'emporte.' },
    { q: 'Le registre <strong>satirique</strong>…', r: 'se moque des défauts de la société pour les dénoncer', f: ['exprime le chagrin', 'raconte des exploits'], e: 'La satire fait rire, mais pour critiquer : Voltaire, La Bruyère.' },
    { q: 'Le registre <strong>polémique</strong>…', r: 'attaque une idée ou une personne avec vigueur', f: ['décrit calmement', 'émerveille le lecteur'], e: 'Un pamphlet, un discours violent contre l\'injustice sont polémiques.' },
    { q: 'Le registre <strong>fantastique</strong> fait hésiter le lecteur entre…', r: 'une explication naturelle et une explication surnaturelle', f: ['le rire et les larmes', 'deux coupables'], e: 'Dans <em>Le Horla</em> de Maupassant, le narrateur est-il fou, ou un être invisible le hante-t-il ?' },
    { q: 'Le <strong>naturalisme</strong> (Zola) cherche à montrer…', r: 'la réalité, même dure, comme une étude scientifique', f: ['un monde de fées', 'des héros parfaits'], e: '<em>Germinal</em> décrit la vie des mineurs avec une grande précision.' },
    { q: 'Une <strong>personnification</strong>…', r: 'prête des traits humains à une chose ou un animal', f: ['exagère beaucoup', 'oppose deux mots contraires'], e: '« La rivière chante » : la rivière agit comme une personne.' },
    { q: 'Une <strong>hyperbole</strong>…', r: 'exagère pour frapper l\'esprit', f: ['atténue la réalité', 'répète le début des vers'], e: '« Je meurs de faim », « mille fois merci ».' },
    { q: 'Un <strong>oxymore</strong> réunit…', r: 'deux mots de sens contraires', f: ['deux mots qui riment', 'deux phrases identiques'], e: '« Cette obscure clarté » (Corneille) : obscur et clair sont contraires.' },
    { q: 'Une <strong>anaphore</strong>, c\'est…', r: 'la répétition d\'un mot en début de vers ou de phrase', f: ['une question sans réponse', 'un mot de comparaison'], e: '« Rome, l\'unique objet… / Rome, à qui… / Rome… » (Corneille).' },
    { q: 'Un <strong>sonnet</strong> est un poème de…', r: 'quatorze vers : deux quatrains et deux tercets', f: ['douze vers', 'quatre strophes de quatre vers'], e: '<em>Le Dormeur du val</em> de Rimbaud est un sonnet.' },
    { q: 'Dans un texte <strong>argumentatif</strong>, la <strong>thèse</strong> est…', r: 'l\'idée que l\'auteur défend', f: ['un exemple', 'le titre'], e: 'Les <strong>arguments</strong> soutiennent la thèse ; les <strong>exemples</strong> illustrent les arguments.' },
    { q: 'Un <strong>argument</strong> se distingue d\'un <strong>exemple</strong> parce qu\'il…', r: 'donne une raison, alors que l\'exemple illustre', f: ['est toujours plus court', 'se trouve à la fin'], e: '« Lire enrichit le vocabulaire » (argument) ; « en lisant Jules Verne, j\'ai appris le mot <em>scaphandre</em> » (exemple).' },
  ],
};
const NOTION_QUIZ = { 'ce-lire': 'Cours CE : lire', 'cm-lire': 'Cours CM : lire', '65-lire': 'Cours 6e – 5e : lire', '43-lire': 'Cours 4e – 3e : lire' };
function questionsQuiz(cle, n) {
  return shuffle(QUIZ[cle]).slice(0, n).map((x) => {
    const base = { enonce: `<span class="mm-cours">Question de cours</span>${x.q.replace(/…/, '<span class="mm-trou">…</span>')}`, voix: x.v || x.q.replace(/<[^>]+>/g, '').replace(/…/g, ''), explication: x.e, oral: x.o, notion: NOTION_QUIZ[cle], court: x.q.replace(/<[^>]+>/g, '') };
    return { ...base, choix: shuffle([x.r, ...x.f]).map((v) => ({ v, html: txEm(v) })), bonne: x.r, rep: txPlat(x.r) };
  });
}
/* ============================================================
   MNEMOTEXTES : LE TABLEAU, SANS LES LETTRES ROUGES DE MNEMORTHO
   Ici, on lit des textes d'auteurs : on ne colore pas leurs lettres. On garde seulement les guillemets insécables,
   pour que « et » ne se retrouvent jamais seuls en début ou en fin de ligne.
   ============================================================ */
function guillemetsInsecables(html) { return String(html).replace(/«(?:\s|&nbsp;)*/g, '« ').replace(/(?:\s|&nbsp;)*»/g, ' »'); }
function presenteTableau(html) { return guillemetsInsecables(html); }
function ecritSurTableau() {}
const LEGENDE_TABLEAU = '';
let rapideMinuteur = null;   /* le test de rapidité de MNEMORTHO n'existe pas ici */
function imageDuMot() { return ''; }   /* pas d'image de mot dans MNEMOTEXTES */
function rougitCitations() {}

/* ------------------------------------------------------------
   L'ACCUEIL : les quatre onglets de niveau, les trois parties, la liste des exercices
   ------------------------------------------------------------ */
let classeAccueil = (() => { try { return localStorage.getItem('mnemotextes-classe') || 'ce'; } catch (e) { return 'ce'; } })();
if (!CLASSES.some((c) => c.id === classeAccueil)) classeAccueil = 'ce';
function dessinePortail() {
  const C = CLASSES.find((c) => c.id === classeAccueil);
  $('home-classes').innerHTML = CLASSES.map((c) => `<button type="button" class="classe-onglet${c.id === classeAccueil ? ' on' : ''}" data-classe="${c.id}" role="tab" aria-selected="${c.id === classeAccueil}">${c.nom}</button>`).join('');
  $('home-classes-note').textContent = `Exercices pour le ${C.cycle}. Les autres onglets restent ouverts : tu peux aller voir plus facile ou plus difficile.`;
  PARTIES.forEach((partie) => {
    let n = 0, nb = 0;
    const L0 = PARCOURS[partie].map((e, k) => ({ e, k })).filter(({ e }) => e.classes.includes(classeAccueil));
    const L = [...L0.filter(({ e }) => !e.bilan && !e.avenir && !e.quizCours), ...L0.filter(({ e }) => e.bilan), ...L0.filter(({ e }) => e.quizCours), ...L0.filter(({ e }) => e.avenir)];
    const nEx = L.filter(({ e }) => !e.bilan && !e.avenir && !e.quizCours && !e.savant).length, premierBilan = L.findIndex(({ e }) => e.bilan), premierQuiz = L.findIndex(({ e }) => e.quizCours), premierAvenir = L.findIndex(({ e }) => e.avenir);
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
      const nom = e.bilan ? (nBilans > 1 ? `Bilan ${++nb}` : 'Bilan') : e.quizCours ? (nQuiz > 1 ? `Quiz ${++nq}` : 'Quiz') : e.avenir || e.savant ? '' : `Exercice ${++n}`;
      const avant = (idx === premierBilan ? titreBilan : '') + (idx === premierQuiz ? titreQuiz : '') + (idx === premierAvenir ? titreAvenir : '');
      /* le diaporama d'un savant, glissé après l'exercice qui lui correspond (voir x-parcours-savants.js) */
      if (e.savant) return avant + diapoCaseAccueil(e, partie, k);
      return avant + (e.avenir
        ? `<button type="button" class="home-mode-button avenir" disabled><span class="label">${e.titre}</span><span class="desc">bientôt</span></button>`
        : `<button type="button" class="home-mode-button${e.bilan ? ' bilan' : ''}${e.quizCours ? ' bilan quiz' : ''}" data-partie-ex="${partie}" data-k="${k}" data-nom="${nom}"><span class="label"><strong>${nom}</strong><br>${e.titre}</span></button>`);
    }).join('') || '<p class="sous">Pas encore d\'exercice à ce niveau.</p>';
  });
  document.querySelectorAll('[data-classe]').forEach((b) => b.addEventListener('click', () => {
    classeAccueil = b.dataset.classe;
    try { localStorage.setItem('mnemotextes-classe', classeAccueil); } catch (e) {}
    dessinePortail();
  }));
  document.querySelectorAll('[data-partie-ex]').forEach((b) => b.addEventListener('click', () => {
    const p = b.dataset.partieEx, e = PARCOURS[p][Number(b.dataset.k)], C = CLASSES.find((c) => c.id === classeAccueil);
    if (e.savant) { diapoOuvreQuestions(e, p); return; }
    openGame({ ...e, partie: p, titreComplet: `${C.nom} · ${PARTIES_NOM[p]} · ${b.dataset.nom.toLowerCase()} : ${e.titre}` });
  }));
  document.querySelectorAll('[data-savant-voir]').forEach((b) => b.addEventListener('click', () => {
    const p = b.dataset.savantVoir, e = PARCOURS[p][Number(b.dataset.k)];
    diapoLance(diapoSavant(e.savant), { depuis: "parcours" });
  }));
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

/* Mosaïque de l'accueil, floutée et pâlie, nette au survol, comme dans Mnemart.
   MNEMOTEXTES : au centre, sur deux cases, « Le scribe au travail » ; autour, les portraits des écrivains.
   Les images viennent directement de Wikimedia Commons (pas de copie dans le dossier assets). */
const mosaUrl = (f, l) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${l}`;
const BG_MOSAIC_CENTRE = 'The Scribe at Work.jpg';
const BG_MOSAIC_FILES = [
  'Hyacinthe Rigaud - Portrait de Jean de La Fontaine (1621-1695), poète - P2441 - Musée Carnavalet.jpg',
  'Portrait de Charles Perrault par Charles Le Brun.jpg',
  'Pierre Mignard - Portrait de Jean-Baptiste Poquelin dit Molière (1622-1673) - Google Art Project (cropped).jpg',
  'Cliché Bertall - Victor Hugo - Google Art Project.jpg',
  'Nadar Alphonse Daudet.jpg',
  'Guy de Maupassant fotograferad av Félix Nadar 1888.jpg',
  'Manet, Edouard - Portrait of Emile Zola.jpg',
  'Carjat Arthur Rimbaud 1872.jpg',
  'Étienne Carjat, Portrait of Charles Baudelaire, circa 1862.jpg',
  'Félix Nadar 1820-1910 portraits Jules Verne (restoration).jpg',
];
function initMosaic() {
  const c = $('bg-mosaic');
  const tuile = (f, cl) => `<div class="bg-tile${cl ? ` ${cl}` : ''}"><img src="${mosaUrl(f, cl ? 900 : 400)}" alt="" loading="lazy" draggable="false" onerror="this.style.visibility='hidden';" /></div>`;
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
  if (e.ecriture) return questionsEcriture(e);   /* MNEMOTEXTES v5 : un modèle par partie */
  if (e.lecture) return questionsLecture(e);   /* MNEMOTEXTES v4 : un texte par partie */
  if (e.rapide) return questionsRapides(e);   /* v23 : le test de rapidité */
  const n = e.n || 10, ordre = e.mix ? shuffle(e.mix) : [e.gen], vus = new Set(), L = [];
  for (let k = 0; k < n; k += 1) {
    const p = n > 1 ? k / (n - 1) : 0, g = ordre[k % ordre.length];
    let q, cle, essai = 0;
    do { q = GEN[g](p); cle = `${q.enonce}|${q.rep}|${q.figure || ''}`; essai += 1; } while (vus.has(cle) && essai < 30);
    vus.add(cle); L.push(q);
  }
  return L;
}
function openGame(e) {
  currentGame = e;
  $('nat-ready-explanation').innerHTML = (e.consigne || '') + (e.rapide ? rapideChoixHtml() : '') + (e.corrige ? '' : LEGENDE_TABLEAU);
  $('nat-game-title').textContent = e.titreComplet || e.titre;
  showPanel('natures');
  $('nat-ready-screen').classList.remove('hidden');
  $('nat-quiz-grid').classList.add('hidden');
  $('nat-quiz-grid').classList.remove('co-mode');
  $('nat-listen-button').textContent = e.corrige ? '🔊 Écouter le texte' : '🔊 Écouter la question';
  $('nat-progress-label').textContent = e.corrige ? 'Le texte à corriger' : e.ecriture ? 'Un modèle, puis des exercices' : e.lecture ? 'Un texte, puis des questions' : `Question 1 / ${e.n || 10}`;
  $('nat-score-label').textContent = scoreLabel(0);
  $('nat-progress-bar').style.width = '0';
}
const scoreLabel = (n) => `${fmtPts(n)} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''}`;
function startGame() {
  if (!currentGame) return;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (currentGame.recite) { ouvreRecitation(currentGame); return; }   /* MNEMOTEXTES : un texte à réciter ouvre le panneau du micro */
  if (currentGame.corrige) { startCorrige(currentGame); return; }
  $('nat-quiz-grid').classList.remove('co-mode');
  game.questions = fabriqueQuestions(currentGame);
  game.index = 0; game.score = 0; game.fini = false; game.erreurs = []; game.parNotion = {};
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
  nouvellesFleches();
  const q = game.questions[game.index];
  game.essais = 0; game.repondu = false;
  clearTimeout(rapideMinuteur);
  $('nat-listen-button').classList.remove('hidden');
  $('mm-zone').classList.remove('rapide-cache');
  if (!q.rapide) $('rapide-marge')?.remove();
  $('nat-sentence').innerHTML = `<span class="mm-enonce">${presenteTableau(nbspFr(q.enonce.replace(/^(?:Écris le mot que tu entends :|Quelle est la bonne écriture \?)<br>/, '')))}</span>${q.figure ? `<span class="mm-figure">${q.figure}</span>` : ''}`;
  clearTimeout(minuteurSorcier);
  $('nat-character-stage').innerHTML = '';
  $('nat-character-stage').classList.remove('part');
  $('nat-correction').classList.add('hidden');
  $('nat-verdict-square').className = 'verdict-square';
  $('nat-instruction').textContent = q.saisie ? (q.saisie.type === 'mot' ? 'Écris le mot :' : 'Écris ta réponse :') : 'Choisis la bonne réponse :';
  /* v6 : la question de lecture est dans la marge, au-dessus des réponses ; le tableau ne montre que le texte */
  $('nat-instruction').classList.toggle('tx-marge-q', !!q.marge);
  if (q.marge) $('nat-instruction').innerHTML = presenteTableau(nbspFr(q.marge));
  $('nat-quiz-grid').classList.toggle('tx-jeu', !!(q.ajuste || q.marge));   /* v20 : sur tablette et téléphone, la question passe au-dessus du texte */
  if (q.ajuste || q.marge) requestAnimationFrame(lxAjuste); else $('nat-sentence-card').classList.remove('tx-plein');
  /* 3 déc. 2026 : la voix lit aussi la question elle-même, dès qu'elle s'affiche (la dictée de mots a déjà sa propre voix,
     et le test de rapidité reste silencieux) ; si le son est coupé, elle se tait. */
  if (!(q.saisie && q.saisie.type === 'mot') && !q.rapide && volumeLevel) setTimeout(() => { if (game.questions[game.index] === q && !game.repondu) { if (typeof lxDis === 'function' && String(q.voix || '').includes('¶')) lxDis(q.voix, 'femme'); else speak(voixMaths(q.voix || q.enonce), 'femme', 'phrase'); } }, 450);
  const z = $('mm-zone');
  if (q.saisie && q.saisie.type === 'mot') {
    /* la dictée de mots : la voix dit le mot dans sa phrase ; on l'écrit, avec les lettres accentuées sous la case */
    z.innerHTML = `${champMot('mm-input', 'écris le mot ici')}<p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p>
      ${q.rapide ? '' : '<button type="button" class="secondary-button mm-reecoute" id="mm-reecoute">🔊 Réécouter le mot</button>'}
      <button type="button" class="primary-button mm-valider" id="mm-valider">Valider ✓</button>`;
    const inp = $('mm-input');
    inp.value = '';
    brancheAccents(inp);
    const dis = () => { const prev = volumeLevel; if (!volumeLevel) volumeLevel = 3; speak(q.dire, 'femme', 'phrase'); volumeLevel = prev; };
    $('mm-reecoute')?.addEventListener('click', dis);
    $('mm-input-form').addEventListener('submit', (ev) => { ev.preventDefault(); valideSaisie(); });
    $('mm-valider').addEventListener('click', valideSaisie);
    if (!q.rapide) { setTimeout(dis, 350); if (window.matchMedia('(hover:hover)').matches) setTimeout(() => inp.focus(), 50); }
  } else if (q.saisie) {
    z.innerHTML = `<form class="mm-saisie" id="mm-form" autocomplete="off"><input id="mm-input" name="mm-reponse-calcul" type="text" inputmode="${q.saisie.h || q.saisie.neg ? 'text' : 'decimal'}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" aria-label="Ta réponse" placeholder="${q.saisie.h ? '15 h 45' : '?'}" />${q.saisie.unite ? `<span class="mm-unite">${q.saisie.unite}</span>` : ''}</form>
      <p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p>
      <div class="mm-clavier${q.saisie.h || q.saisie.neg ? ' avec-h' : ''}">${touchesClavier(q.saisie.h, q.saisie.neg).map((t) => `<button type="button" class="mm-touche" data-t="${t}">${t}</button>`).join('')}</div>
      <button type="button" class="primary-button mm-valider" id="mm-valider">Valider ✓</button>`;
    const inp = $('mm-input');
    z.querySelectorAll('.mm-touche').forEach((b) => b.addEventListener('click', () => {
      if (game.repondu) return;
      const t = b.dataset.t;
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
    z.innerHTML = `${q.illu || ''}<p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p><div class="nature-buttons mm-choix${q.choix.length > 3 && q.choix.every((c) => c.html.length < 40) ? ' deux' : ''}">${q.choix.map((c) => `<button type="button" class="nature-button" data-v="${String(c.v).replace(/"/g, '&quot;')}">${c.html}</button>`).join('')}</div>`;
    z.querySelectorAll('.nature-button').forEach((b) => b.addEventListener('click', () => valideChoix(b.dataset.v, b)));
  }
  updateProgress();
  if (q.rapide) rapideMontre(q);   /* v23 : le mot s'affiche quelques secondes, puis disparaît */
}
function montreIndice(t) { const el = $('mm-indice'); if (!el) return; el.innerHTML = t; el.classList.remove('hidden'); }
function valideSaisie() {
  if (game.repondu || game.fini) return;
  const q = game.questions[game.index], inp = $('mm-input'), brut = inp.value.trim();
  if (!brut) { montreIndice('Écris d\'abord ta réponse.'); return; }
  if (q.saisie.type === 'mot') {
    const juste = q.saisie.bonnes.some((b) => normMot(b) === normMot(brut));
    if (juste) { repondu(true); return; }
    erreur(brut);
    inp.classList.remove('secoue'); void inp.offsetWidth; inp.classList.add('secoue');
    if (game.essais >= 2) { inp.value = q.saisie.bonnes[0]; inp.classList.add('montree'); repondu(false); }
    else { montreIndice(q.rapide ? `Ce n'est pas « <strong>${esc(brut)}</strong> ». Revois le mot dans ta tête, et réessaie !` : `Ce n'est pas « <strong>${esc(brut)}</strong> ». Écoute encore le mot, et réessaie !`); inp.select(); }
    return;
  }
  const val = q.saisie.type === 'minutes' ? lisMinutes(brut) : lisNombre(brut);
  if (Number.isNaN(val)) { montreIndice(q.saisie.type === 'minutes' ? 'Écris une heure, par exemple <strong>15 h 45</strong>.' : 'Écris seulement un nombre, par exemple <strong>56</strong> ou <strong>4,50</strong>.'); return; }
  /* v6 : q.saisie.tol = l'écart permis (pour les calculs avec π arrondis) */
  const juste = Math.abs(val - q.saisie.bonne) <= (q.saisie.tol || 1e-9);
  const montre = (v) => (q.saisie.type === 'minutes' ? fmtHeure(v) : fmtN(v));
  if (juste) { inp.value = montre(val); repondu(true); return; }
  erreur(montre(val));
  inp.classList.remove('secoue'); void inp.offsetWidth; inp.classList.add('secoue');
  if (game.essais >= 2) { inp.value = montre(q.saisie.bonne); inp.classList.add('montree'); repondu(false); }
  else { montreIndice(`Ce n'est pas <strong>${montre(val)}</strong>${q.saisie.unite ? ` ${q.saisie.unite}` : ''}. Réfléchis encore, et réessaie !`); inp.select(); }
}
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
  if (game.essais < 2) { showCharacter('bad'); retireSorcier(3000); }
}
/* Le sorcier se place sur le tableau, par-dessus la figure (thermomètre, schéma…). Après une erreur, le joueur
   doit la revoir pour réessayer : le sorcier s'en va donc tout seul au bout de quelques secondes, ou dès que
   le joueur touche une réponse ou une touche du clavier. */
let minuteurSorcier = null;
function retireSorcier(delai = 0) {
  /* v13 : le sorcier ne se met plus sur le tableau mais dans la marge de droite, sous la réponse : il ne cache plus
     ni l'explication ni le dessin. Il n'a donc plus besoin de partir tout seul ; il part seulement quand le joueur
     touche une réponse, une touche, ou passe à la question suivante. */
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
  if (q.figureCorrection) { const f = document.querySelector('#nat-sentence .mm-figure'); if (f) f.innerHTML = q.figureCorrection; }
  ecritSurTableau(q);   /* v7 : le mot s'écrit sur le tableau, lettres difficiles en rouge */
  /* v7 : l'explication s'écrit sur le tableau, en grand, et non plus dans le petit encart */
  const img = imageDuMot(q);   /* v8 : une image pour retenir le mot, s'il y en a une */
  if (q.explicMarge) $('mm-zone').insertAdjacentHTML('beforeend', `<div class="tx-explic">${presenteTableau(nbspFr(sansFleches(q.explication)))}</div>`);
  else $('nat-sentence').insertAdjacentHTML('beforeend', `<span class="mm-explic-tableau">${img ? `<span class="mm-image-mot">${img}</span>` : ''}${presenteTableau(nbspFr(sansFleches(q.explication)))}</span>`);
  rougitCitations();
  $('nat-correction-details').innerHTML = '';
  $('nat-correction').classList.remove('hidden');
  $('nat-verdict-square').className = `verdict-square ${juste ? (game.essais === 0 ? 'correct' : 'half') : 'wrong'}`;
  $('nat-score-label').textContent = scoreLabel(game.score);
  $('nat-next-button').textContent = game.index + 1 < game.questions.length ? 'Suivant →' : 'Voir mon score →';
  showCharacter(juste ? 'good' : 'bad');
  /* s'il y a une figure (souvent complétée par la correction), le sorcier la libère au bout de 4 secondes */
  retireSorcier(q.figure || q.figureCorrection ? 4000 : 3500);   /* v7 : le sorcier libère le tableau, où l'explication est écrite */
  setTimeout(() => $('nat-next-button').focus({ preventScroll: true }), 60);
}
function nextQuestion() {
  if (currentGame?.corrige) { if (CO?.fini && !game.fini) showResults(); return; }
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
/* v15 : la voix lit la version orale de l'explication quand il y en a une (des phrases complètes, sans formules) */
/* 7 déc. 2026 (Stéphane) : « quand les phrases sont bien rédigées à l'écrit, la voix doit les redire telles quelles ».
   La voix lit donc l'explication écrite ; elle ne garde sa version orale que si l'écrit est une formule (+, =, →). */
const ecritEnFormule = (e) => /[+=→]/.test(String(e || '').replace(/<[^>]+>/g, '').replace(/⟦[^⟧]*⟧/g, ''));
const explicationBrute = () => String((() => { const q = game.questions[game.index] || {}; return q.oral && (!q.explication || ecritEnFormule(q.explication)) ? q.oral : (q.explication || q.oral || ''); })()).replace(/<table[\s\S]*?<\/table>/g, ' ').replace(/•/g, '');
const explicationDite = () => voixMaths(sansFleches(explicationBrute()));
function showCharacter(camp) {
  const corr = !$('nat-correction').classList.contains('hidden');
  if (!optSorciers(playerProfile)) {
    $('nat-character-stage').innerHTML = '';
    if (corr) parleExplication(explicationBrute());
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
  if (corr) parleExplication(explicationBrute(), true);
}

/* La fin de la partie */
function showResults() {
  game.fini = true;
  const n = game.questions.length, s = game.score, content = s >= Math.ceil(n * 0.6);
  const id = content ? pick(['plume', 'loupe']) : pick(['pate', 'etourdie']);
  const pe = playerProfile?.enfant?.photo;
  $('results-character').innerHTML = characterSvg(id) + (pe ? `<img class="results-photo" src="${pe}" alt="" />` : '');
  $('results-title').textContent = currentGame.corrige ? `${fmtPts(s)} point${s > 1 ? 's' : ''} sur ${n}` : `${fmtPts(s)} bonne${s > 1 ? 's' : ''} réponse${s > 1 ? 's' : ''} sur ${n}`;
  const E = playerProfile?.enfant?.prenom;
  const adultes = (playerProfile?.adultes || []).filter((a) => a.lien);
  const a = adultes.length ? pick(adultes) : null;
  const famille = a ? ` ${fillMessage('{Adulte} sera très {fier} de toi !', null, a)}` : '';
  const parole = s === n ? (E ? `Un sans-faute, ${E} ! Tu as tout compris !${famille}` : 'Un sans-faute ! Tu es un grand sorcier des textes !')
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
  lxBilanFin(sorciers);   /* v6 : le bilan du texte, la présentation orale, la suite */
  if (sorciers) speak(texte.replace(/^[^:]+: /, '').replace(/[«»]/g, ''), CHARACTERS[id].voix, content ? 'good' : 'bad');
}


/* ------------------------------------------------------------
   SCORES : enregistrés dans le compte (users/{identifiant}/mnemotextes), et envoyés par e-mail à la famille
   (par la messagerie de l'appareil : le site n'a pas de serveur, il ne peut pas expédier un e-mail tout seul).
   ------------------------------------------------------------ */
const SITE_URL = 'https://mnemeducation.fr/textes/';
let lastResult = null;
async function saveScore(r) {
  if (!currentUser || !db) return;
  const id = `score-${Date.now()}`;
  try {
    await db.collection('users').doc(currentUser.uid).collection('mnemotextes').doc(id)
      .set({ type: 'score', ...r, creeLe: firebase.firestore.FieldValue.serverTimestamp() });
  } catch (e) { console.warn('Enregistrement du score', e); }
}
async function loadScores() {
  if (!currentUser || !db) return [];
  try {
    const snap = await db.collection('users').doc(currentUser.uid).collection('mnemotextes').where('type', '==', 'score').get();
    return snap.docs.map((d) => ({ ...d.data(), _id: d.id })).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  } catch (e) { console.warn('Lecture des scores', e); return []; }
}
const ligneErreur = (e) => `- ${e.question} : c'était ${e.bonne}, et j'avais répondu ${e.choisie}.`;
function scoreMessage(r) {
  const E = playerProfile?.enfant?.prenom || '';
  const l = [`J'ai fait l'exercice « ${r.jeu} » sur MNEMOTEXTES.`, `Mon score : ${r.score} bonne${r.score > 1 ? 's' : ''} réponse${r.score > 1 ? 's' : ''} du premier coup sur ${r.total}.`];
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
  wireSendBox('esend', () => `${E ? E + ' : ' : ''}mon score sur MNEMOTEXTES (${fmtPts(lastResult.score)}/${lastResult.total})`, async () => scoreMessage(lastResult));
}

/* ------------------------------------------------------------
   LES FICHES (bouton 📖) : trois aide-mémoire, un par domaine, dans des fichiers à part (fiche-matiere.html,
   fiche-vivant.html, fiche-technique.html) que Stéphane peut modifier librement.
   Pendant un exercice, la fiche de sa partie s'ouvre d'abord.
   ------------------------------------------------------------ */
function showFiche(nom) {
  $('fiche-frame').src = `${nom}?v=${Date.now()}`;
  document.querySelectorAll('.fiche-tab').forEach((b) => b.classList.toggle('on', b.dataset.fiche === nom));
}
function openFiche() {
  const enJeu = currentGame && $('welcome-panel').classList.contains('hidden');
  const p = enJeu ? currentGame.partie : partieAccueil;
  showFiche(`fiche-${p || 'lire'}.html`);
  $('fiche-modal').classList.remove('hidden');
}
document.querySelectorAll('.fiche-tab').forEach((b) => b.addEventListener('click', () => showFiche(b.dataset.fiche)));

/* ------------------------------------------------------------
   COMPTES (Firebase, le même service que Mnemart)
   Pourquoi le même : la connexion par e-mail fonctionne déjà pour Mnemart, il n'y a rien de nouveau
   à configurer. Les données de MNEMOTEXTES sont rangées à part, dans
   users/{identifiant}/mnemotextes/profil : elles ne se mélangent pas aux scores de Mnemart.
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
      <span><b>Les sorciers encouragent le joueur</b> (option plutôt réservée aux enfants).<br>Après chaque réponse, un sorcier apparaît ; les prénoms servent à personnaliser ses encouragements (« Joseph, tu es un champion de l'orthographe ! », « Ton papa Marc sera fier de toi ! »).</span></label>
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

const localKey = (uid) => `mnemotextes-profil-${uid}`;
async function loadProfile(uid) {
  let p = null;
  try { const snap = await db.collection('users').doc(uid).collection('mnemotextes').doc('profil').get(); if (snap.exists) p = snap.data(); } catch (e) { console.warn('Lecture de la fiche', e); }
  if (!p) { try { p = JSON.parse(localStorage.getItem(localKey(uid)) || 'null'); } catch (e) {} }
  /* v3 : pas encore de fiche ici ? On reprend celle des autres applications de Mneméducation (même compte, même enfant),
     d'abord sur l'appareil, puis en ligne. */
  if (!p) {
    for (const app of ['mnemortho', 'mnemogram', 'mnemomaths', 'mnemosciences']) {
      try { p = JSON.parse(localStorage.getItem(`${app}-profil-${uid}`) || 'null'); } catch (e) {}
      if (p) break;
    }
  }
  if (!p) {
    for (const app of ['mnemortho', 'mnemogram', 'mnemomaths', 'mnemosciences']) {
      try { const snap = await db.collection('users').doc(uid).collection(app).doc('profil').get(); if (snap.exists) { p = snap.data(); break; } } catch (e) {}
    }
  }
  if (p) { delete p.misAJour; try { localStorage.setItem(localKey(uid), JSON.stringify(p)); } catch (e) {} }
  return p;
}
async function saveProfile(uid, p) {
  try { localStorage.setItem(localKey(uid), JSON.stringify(p)); } catch (e) {}
  await db.collection('users').doc(uid).collection('mnemotextes').doc('profil')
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
    wireSendButtons('psend-list', 'pscore', () => `${E ? E + ' : ' : ''}mes scores sur MNEMOTEXTES`, async () => scoresMessage(await loadScores()));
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
    try { await db.collection('users').doc(currentUser.uid).collection('mnemotextes').doc(b.dataset.id).delete(); }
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
  const intro = taux >= 80 ? `Bravo ! Tu as trouvé ${taux} % des réponses du premier coup : tu connais très bien tes leçons de lecture et d'écriture.`
    : taux >= 60 ? `Tu as trouvé ${taux} % des réponses du premier coup : c'est un beau travail. Continue, les notions deviennent de plus en plus faciles.`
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
        <div class="rp-eyebrow">MNEMOTEXTES</div>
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
        <span class="rp-foot rp-sign">Les textes à travers la mémoire<br><strong>MNEMOTEXTES</strong></span>
      </div>
    </div>`;
}
function bilanMessage(scores) {
  const A = analyseScores(scores);
  const E = playerProfile?.enfant?.prenom || '';
  const taux = A.questions ? Math.round((A.bonnes / A.questions) * 100) : 0;
  const l = [`Mon bilan sur MNEMOTEXTES : ${A.list.length} partie${A.list.length > 1 ? 's' : ''}, ${taux} % des réponses trouvées du premier coup.`, ''];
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
  const l = ['Mes derniers scores sur MNEMOTEXTES :', ''];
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
const bilanSubject = () => `${playerProfile?.enfant?.prenom ? playerProfile.enfant.prenom + ' : ' : ''}mon bilan sur MNEMOTEXTES`;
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
   v13 : « MES DONNÉES » — chacun efface lui-même ses scores, ses données MNEMOTEXTES, ou son compte entier,
   sans avoir à écrire au contact.
   Le compte est commun avec MNEMOMATHS, MNEMOGRAM et MNEMART (même service Firebase) : le supprimer efface aussi leurs données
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
    if (!currentUser || !confirm('Effacer tous les scores MNEMOTEXTES de ce compte ? Le bilan de progression repartira de zéro.')) return;
    try { const n = await deleteCollection('mnemotextes', (d) => d.type === 'score'); setDataMsg('ok', `${n} score${n > 1 ? 's' : ''} effacé${n > 1 ? 's' : ''}.`); renderScoreHistory(); }
    catch (e) { setDataMsg('err', 'Les scores n\'ont pas pu être effacés. Réessayez.'); }
  });
  $('data-del-mnemotextes').addEventListener('click', async () => {
    if (!currentUser || !confirm('Effacer toutes vos données MNEMOTEXTES : la fiche du joueur, les photos, les proches et tous les scores ?\n\nLe compte lui-même est gardé (vous pourrez toujours vous connecter, ici, sur MNEMOGRAM et sur MNEMART).')) return;
    try {
      await deleteCollection('mnemotextes');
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
    if (!confirm('Dernière vérification : supprimer définitivement ce compte, pour MNEMOTEXTES, MNEMOMATHS, MNEMOGRAM ET MNEMART ? Cette action ne peut pas être annulée.')) return;
    try {
      const cred = firebase.auth.EmailAuthProvider.credential(currentUser.email, pw);
      await currentUser.reauthenticateWithCredential(cred);
      for (const c of ['mnemotextes', 'mnemortho', 'mnemosciences', 'mnemomaths', 'mnemogram', 'scores', 'atelier']) { try { await deleteCollection(c); } catch (e) { console.warn('Effacement', c, e); } }
      try { localStorage.removeItem(localKey(currentUser.uid)); } catch (e) {}
      await currentUser.delete();
      $('profile-modal').classList.add('hidden');
      alert('Votre compte a été supprimé. Merci d\'avoir joué avec MNEMOTEXTES !');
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
        /* v3 : la fiche du joueur ne s'ouvre plus toute seule au démarrage ; on la remplit dans « Mon compte » 👤. */
      }
    }
    updateAccountBar();
  });
}
let pendingProfile = null;
/* ============================================================
   v13 : LES FLÈCHES D'ACCORD, AU RYTHME DE LA VOIX
   Pourquoi : un accord se comprend quand on VOIT d'où vient la marque. Quand la voix dit « on accorde donc
   l'adjectif avec le sujet élèves », une flèche rouge part de « élèves » et vient se poser sur la réponse.
   Comment : dans le texte d'une explication, ⟦élèves⟧ marque l'endroit où la flèche doit apparaître (de
   « élèves » vers la réponse écrite au tableau) ; ⟦tu>as⟧ trace une flèche entre deux mots de la phrase.
   La marque ne s'affiche pas. La voix lit l'explication en morceaux, et chaque flèche apparaît au moment
   précis où la voix commence le morceau qui suit sa marque. Sans le son, les flèches apparaissent l'une
   après l'autre.
   ============================================================ */
const MARQUE_FLECHE = /⟦([^⟧]+)⟧/g;
const sansFleches = (t) => String(t || '').replace(MARQUE_FLECHE, '');
const NS_SVG = 'http://www.w3.org/2000/svg';
let tourFleches = 0;   /* change à chaque nouvelle question : les flèches en retard d'une question précédente ne s'affichent pas */
function nouvellesFleches() { tourFleches += 1; const b = $('nat-sentence'); if (b) b.flechesFaites = null; }
function zonesPhrase() { return [...document.querySelectorAll('#nat-sentence .mm-enonce, #nat-sentence .co-texte')]; }
function motSurTableau(mot, cible) {
  if (!mot) return cible || document.querySelector('#nat-sentence .mm-ecrit');
  const re = new RegExp(`(?<![\\p{L}])${reEsc(mot.trim())}(?![\\p{L}])`, 'iu');
  const trouves = [];
  zonesPhrase().forEach((zone) => {
    const w = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest('.mm-explic-tableau, .mm-ecrit, .mm-aide, .co-lab, .co-ex') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    let n;
    while ((n = w.nextNode())) {
      const m = re.exec(n.textContent);
      if (m) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); trouves.push(r); }
    }
  });
  if (!trouves.length) return null;
  if (!cible || trouves.length === 1) return trouves[0];
  /* plusieurs fois le même mot (un texte à corriger) : on prend celui qui est le plus près de la réponse, avant elle de préférence */
  const c = cible.getBoundingClientRect();
  const dist = (r) => { const b = r.getBoundingClientRect(); const avant = (b.top < c.top - 4 || (Math.abs(b.top - c.top) < 6 && b.left < c.left)) ? 0 : 400; return Math.hypot(b.left - c.left, (b.top - c.top) * 3) + avant; };
  return trouves.sort((x, y) => dist(x) - dist(y))[0];
}
function effaceFleches() { document.querySelectorAll('#nat-sentence svg.mm-fleches').forEach((s) => s.remove()); }
function dessineFleche(spec, cible) { 
  const box = $('nat-sentence');
  if (!box || !spec) return;
  /* une flèche n'est tracée qu'une fois (la voix et la minuterie de secours peuvent la demander toutes les deux) */
  box.flechesFaites = box.flechesFaites || new Set();
  if (box.flechesFaites.has(spec)) return;
  box.flechesFaites.add(spec);
  /* v38 : la cible peut être donnée par une fonction : on la cherche au moment de tracer, car le texte a pu être
     redessiné entre-temps (sinon la flèche partait vers le coin de l'écran) */
  if (typeof cible === 'function') cible = cible();
  if (cible && cible.nodeType && !cible.isConnected) cible = null;
  /* ⟦=sont⟧ : la voix signale un mot (le verbe être…) : on le souligne seulement, sans flèche */
  const signal = spec.startsWith('=');
  if (signal) spec = spec.slice(1);
  const [de, vers] = spec.split('>');
  const b = vers ? motSurTableau(vers, cible) : (cible || document.querySelector('#nat-sentence .mm-ecrit'));
  const a = motSurTableau(de, b && b.getBoundingClientRect ? (b.nodeType ? b : null) : null);
  if (!a || !b) return;
  let svg = box.querySelector('svg.mm-fleches');
  if (!svg) {
    svg = document.createElementNS(NS_SVG, 'svg'); svg.setAttribute('class', 'mm-fleches');
    svg.innerHTML = '<defs><marker id="mm-pointe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#ff3b3b"/></marker></defs>';
    box.appendChild(svg);
  }
  const B = box.getBoundingClientRect();
  svg.setAttribute('width', box.scrollWidth); svg.setAttribute('height', box.scrollHeight);
  const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
  const ox = box.scrollLeft - B.left, oy = box.scrollTop - B.top;
  const x1 = ra.left + ra.width / 2 + ox, y1 = ra.top + oy + 2, x2 = rb.left + rb.width / 2 + ox, y2 = rb.top + oy + 2;
  const haut = Math.min(y1, y2) - 26 - Math.min(40, Math.abs(x2 - x1) * 0.08);
  const trait = (d, fin) => { const p = document.createElementNS(NS_SVG, 'path'); p.setAttribute('d', d); p.setAttribute('class', 'mm-fleche'); if (fin) p.setAttribute('marker-end', 'url(#mm-pointe)'); svg.appendChild(p); return p; };
  /* le mot d'où vient l'accord est souligné, puis la flèche part de lui */
  trait(`M${ra.left + ox} ${ra.bottom + oy + 3} H${ra.right + ox}`);
  if (signal) return;
  trait(`M${x1} ${y1} Q${(x1 + x2) / 2} ${haut} ${x2} ${y2 - 4}`, true);
}
/* la voix lit l'explication ; les flèches arrivent au bon moment */
function parleExplication(texte, enchaine = false, cible = null) {
  const morceaux = String(texte || '').split(MARQUE_FLECHE);   /* texte, marque, texte, marque, texte… */
  const fleches = morceaux.filter((x, i) => i % 2);
  if (!volumeLevel || !('speechSynthesis' in window)) { const t0 = tourFleches; fleches.forEach((f, i) => setTimeout(() => { if (t0 === tourFleches) dessineFleche(f, cible); }, 700 + i * 1200)); return; }
  let enAttente = [], avant = 0;
  const tour = tourFleches;
  /* secours : si la voix ne signale pas le début d'un morceau (certains navigateurs), la flèche vient quand même,
     à peu près au moment où la voix devrait en être là (environ 14 lettres par seconde) */
  morceaux.forEach((m, i) => { if (i % 2) { const f = m; setTimeout(() => { if (tour === tourFleches) dessineFleche(f, cible); }, 1500 + (avant / 14) * 1000); } else avant += m.length; });
  morceaux.forEach((m, i) => {
    if (i % 2) { enAttente.push(m); return; }
    const dit = voixMaths(m).trim();   /* les marques ⟦…⟧ ne passent pas par voixMaths (qui lirait « = » comme « égale ») */
    if (!dit) return;
    const aDessiner = enAttente; enAttente = [];
    speak(dit, 'femme', 'phrase', enchaine, aDessiner.length ? () => { if (tour === tourFleches) aDessiner.forEach((f) => dessineFleche(f, cible)); } : null);
    enchaine = true;
  });
}

/* ------------------------------------------------------------
   DÉMARRAGE
   ------------------------------------------------------------ */
$('global-version-badge').textContent = APP_VERSION;
initMosaic();
dessinePortail();
$('nat-start-button').addEventListener('click', startGame);
$('nat-next-button').addEventListener('click', nextQuestion);
/* Entrée : passer à la question suivante quand la correction est affichée */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && game.repondu && !$('nat-correction').classList.contains('hidden') && !$('natures-panel').classList.contains('hidden') && document.activeElement?.id !== 'mm-input') { e.preventDefault(); nextQuestion(); }
});
/* le bouton de la voix lit la question (avec ses nombres et ses signes dits en mots) */
$('nat-listen-button').addEventListener('click', () => {
  const q = game.questions[game.index]; if (!q) return;
  const prev = volumeLevel; if (!volumeLevel) volumeLevel = 3;
  speak(voixMaths(q.voix || q.enonce), 'femme', 'phrase');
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
  if (typeof boRetour === 'function' && boRetour()) return;   /* MNEMOTEXTES : dans les pages du bilan, revenir à la page précédente */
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
let ambiance = ''; try { ambiance = localStorage.getItem('mnemotextes-ambiance') || ''; } catch (e) {}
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
  try { localStorage.setItem('mnemotextes-ambiance', ambiance); } catch (e) {}
}));
/* v19 : DROITIER OU GAUCHER (comme dans MNEMART) — la marge (consigne, réponses, sorciers) passe à droite ou à gauche
   du tableau. Pourquoi : un gaucher qui touche l'écran ou tient la souris de la main gauche ne doit pas cacher le
   tableau avec son bras. Le choix est gardé sur l'appareil, sous le même nom pour MNEMOGRAM, MNEMOMATHS,
   MNEMOSCIENCES et MNEMOTEXTES (même site) : il suffit de le régler une fois. */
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
   MON COMPTE, SUR LE MODÈLE DE MNEMART (v22 de MNEMOTEXTES)
   Pourquoi : Stéphane veut, dans toutes les applications MNEMO, le même chemin que dans Mnemart :
   une page d'accueil du compte (photo, adresse, quatre boutons), puis une page par sujet, avec
   « Effacer la sélection » et « Retour à la page d'accueil de mon compte ».
   Ce qui n'a pas de sens ici a été retiré (chronomètre, drapeaux, micro, configurations enregistrées) ;
   à la place des configurations, la fiche du joueur (prénoms des proches pour les sorciers, e-mails).
   Les réglages communs à toutes les applications MNEMO (même site) sont rangés sous le même nom :
   « handedness » (droitier / gaucher, comme Mnemart) et « mnemo-voix » (la voix choisie).
   ------------------------------------------------------------ */
const MC_APP = 'mnemotextes';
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
/* ------------------------------------------------------------
   MNEMOTEXTES — LES DIAPORAMAS DES ÉCRIVAINS (le bouton 🎬, comme les savants des autres applications)
   Chaque écrivain raconte sa vie à la première personne, au passé composé, en images (Wikimedia Commons).
   « apres » = l'exercice après lequel le diaporama prend place ; « questions » = les questions sur le diaporama ;
   « cours » = les numéros des questions qui rejoignent aussi le quiz de cours.
   Pour commencer, un écrivain par niveau : La Fontaine (CE), Perrault (CM), Molière (6e – 5e), Hugo (4e – 3e).
   v13 : d'autres écrivains du corpus, au fur et à mesure : Colette et Fabre (CE), Daudet et Verne (CM), Homère et
   Madame de Sévigné (6e – 5e), Maupassant et Zola (4e – 3e).
   ------------------------------------------------------------ */
const cm = (f, l = 1280) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${l}`;
const SAVANTS = [
  {
    niveau: 'CE1 – CE2', nom: 'Jean de La Fontaine', dates: '1621 – 1695', domaine: 'Fables', voix: 'homme',
    retenir: 'Poète du XVIIe siècle ; a écrit environ deux cent quarante fables en vers, où les animaux nous donnent des leçons.',
    id: 'lafontaine', partie: 'lire', apres: 'ce-poemes', titre: 'Jean de La Fontaine, le poète des fables',
    portrait: { src: cm('Hyacinthe Rigaud - Portrait de Jean de La Fontaine (1621-1695), poète - P2441 - Musée Carnavalet.jpg'), leg: 'Jean de La Fontaine, portrait attribué à Hyacinthe Rigaud, musée Carnavalet, Paris' },
    texte: `Je m'appelle Jean de La Fontaine. Je suis né en 1621 à Château-Thierry, une petite ville au bord de la Marne. [image: ${cm('Château-Thierry - Musée Jean de la Fontaine.jpg')} | Ma maison natale à Château-Thierry, devenue aujourd'hui un musée | 8] Mon père s'occupait des forêts et des rivières pour le roi. Enfant, j'aimais rêver dans la campagne et regarder les animaux. [image: ${cm('Vaux le vicomte 1.jpg')} | Le château de Vaux-le-Vicomte, chez Nicolas Fouquet | 8] Plus tard, je suis parti à Paris. Un homme très riche, Nicolas Fouquet, m'a protégé : il me versait une pension pour que je puisse écrire des poèmes. [image: ${cm('Tardieu-oudry -La Fontaine-Le corbeau et le renard.jpg')} | *Le Corbeau et le Renard*, gravure d'après Jean-Baptiste Oudry | 8] En 1668, j'ai publié mon premier recueil de fables. J'ai repris de vieilles histoires du Grec Ésope, et je les ai racontées en vers, avec des rimes. [image: ${cm('Jean-Baptiste Oudry - Le loup et l\'agneau.jpg')} | *Le Loup et l'Agneau*, peint par Jean-Baptiste Oudry | 8] Dans mes fables, les animaux parlent comme des hommes. Le renard est rusé, le loup est cruel, l'agneau est faible. Chacun ressemble à une sorte de personne que l'on rencontre dans la vie. [image: ${cm('Gustave Doré, La Cigale et la Fourmi.jpg')} | *La Cigale et la Fourmi*, illustrée par Gustave Doré | 8] Chaque fable se termine par une leçon, la morale. J'ai voulu instruire en amusant. En tout, j'ai composé environ deux cent quarante fables. Je suis entré à l'Académie française, et je suis mort à Paris en 1695. Aujourd'hui encore, les enfants récitent mes fables par cœur. [retour | 5]`,
    questions: [
      { q: 'Qu\'a écrit Jean de La Fontaine ?', r: 'des fables', f: ['des romans policiers', 'des dictionnaires'], e: 'Il a écrit environ deux cent quarante <strong>fables</strong> en vers.' },
      { q: 'Dans les fables de La Fontaine, qui parle comme des hommes ?', r: 'les animaux', f: ['les arbres seulement', 'les rois seulement'], e: 'Le renard, le loup, la cigale, la fourmi… Chacun ressemble à un genre de personne.' },
      { q: 'Comment s\'appelle la leçon à la fin d\'une fable ?', r: 'la morale', f: ['le refrain', 'le titre'], e: 'La fable instruit en amusant : la <strong>morale</strong> donne la leçon.' },
      { q: 'À quel auteur grec La Fontaine a-t-il emprunté de vieilles histoires ?', r: 'Ésope', f: ['Homère', 'Molière'], e: 'Ésope racontait déjà des fables d\'animaux, en prose, il y a plus de deux mille cinq cents ans.' },
      { q: 'Où est né Jean de La Fontaine ?', r: 'à Château-Thierry', f: ['à Marseille', 'à Rome'], e: 'Sa maison natale, au bord de la Marne, est devenue un musée.' },
    ],
    cours: [2],
  },
  {
    niveau: 'CM1 – CM2', nom: 'Charles Perrault', dates: '1628 – 1703', domaine: 'Contes', voix: 'homme',
    retenir: 'A publié en 1697 les *Histoires ou contes du temps passé* : *Le Petit Chaperon rouge*, *Cendrillon*, *Le Chat botté*…',
    id: 'perrault', partie: 'lire', apres: 'cm-recits', titre: 'Charles Perrault, l\'écrivain des contes',
    portrait: { src: cm('Portrait de Charles Perrault par Charles Le Brun.jpg'), leg: 'Charles Perrault, portrait attribué à Charles Le Brun' },
    texte: `Je m'appelle Charles Perrault. Je suis né à Paris en 1628, dans une famille de sept enfants. J'ai fait de longues études, et je suis devenu avocat. [image: ${cm('Claude Lefebvre - Portrait of Jean-Baptiste Colbert - WGA12628.jpg')} | Jean-Baptiste Colbert, ministre de Louis XIV, peint par Claude Lefebvre | 8] Ensuite, j'ai travaillé pour Colbert, le ministre du roi Louis XIV. Je l'ai aidé à choisir les artistes qui ont décoré les palais du roi, et j'ai suivi la construction de Versailles. Je suis aussi entré à l'Académie française. [image: ${cm('Perrault (1697) - Frontispice - Clouzier.png')} | Une vieille femme raconte des contes, image du livre de mil six cent quatre-vingt-dix-sept | 8] À la fin de ma vie, j'ai eu une idée nouvelle : écrire les contes que les nourrices racontaient aux enfants au coin du feu. En 1697, j'ai publié un petit livre, les *Histoires ou contes du temps passé*. [image: ${cm('GustaveDore She was astonished to see how her grandmother looked.1.jpg')} | *Le Petit Chaperon rouge*, illustré par Gustave Doré | 8] Dans ce livre, on trouve *Le Petit Chaperon rouge*. Dans ma version, le loup mange la petite fille, et une morale avertit les enfants de se méfier des inconnus trop aimables. [image: ${cm('Gustave Dore le chat botte.jpg')} | *Le Chat botté*, illustré par Gustave Doré | 8] On y trouve aussi *Le Chat botté*, un chat malin qui rend son maître riche. [image: ${cm('Gustave dore cendrillon4.jpg')} | *Cendrillon*, illustrée par Gustave Doré | 8] Et puis *Cendrillon*, *La Belle au bois dormant*, *Barbe bleue*, *Le Petit Poucet*. Ce sont des contes merveilleux : les fées et la magie y paraissent naturelles. Je suis mort à Paris en 1703. Mes contes ont fait le tour du monde. [retour | 5]`,
    questions: [
      { q: 'Quel genre de textes Charles Perrault a-t-il rendu célèbre ?', r: 'des contes', f: ['des fables', 'des pièces de théâtre'], e: 'En 1697, il a publié les *Histoires ou contes du temps passé*.' },
      { q: 'Lequel de ces contes est de Charles Perrault ?', r: '*Le Petit Chaperon rouge*', f: ['*Le Corbeau et le Renard*', '*L\'Avare*'], e: 'Il a aussi écrit *Cendrillon*, *Le Chat botté*, *Le Petit Poucet*.' },
      { q: 'Pour quel roi Charles Perrault a-t-il travaillé, auprès du ministre Colbert ?', r: 'Louis XIV', f: ['François Ier', 'Napoléon'], e: 'Il a suivi les grands travaux du roi, et la construction de Versailles.' },
      { q: 'D\'où viennent les histoires des contes de Perrault ?', r: 'des contes racontés aux enfants au coin du feu', f: ['des journaux', 'des livres de science'], e: 'Perrault a mis par écrit des histoires que l\'on se racontait de vive voix.' },
      { q: 'Dans les contes de Perrault, la magie et les fées appartiennent au registre…', r: 'merveilleux', f: ['comique', 'policier'], e: 'Le merveilleux : personne ne s\'étonne de la magie dans l\'histoire.' },
    ],
    cours: [4],
  },
  {
    niveau: '6e – 5e', nom: 'Molière', dates: '1622 – 1673', domaine: 'Théâtre, comédie', voix: 'homme',
    retenir: 'Jean-Baptiste Poquelin, dit Molière : comédien, chef de troupe et auteur de comédies (*L\'Avare*, *Le Bourgeois gentilhomme*, *Le Malade imaginaire*).',
    id: 'moliere', partie: 'lire', apres: '65-theatre', titre: 'Molière, le maître de la comédie',
    portrait: { src: cm('Pierre Mignard - Portrait de Jean-Baptiste Poquelin dit Molière (1622-1673) - Google Art Project (cropped).jpg'), leg: 'Molière, portrait par Pierre Mignard, musée Condé, Chantilly' },
    texte: `Mon vrai nom est Jean-Baptiste Poquelin. Je suis né à Paris en 1622. Mon père était tapissier du roi, et il voulait que je prenne sa suite. Mais moi, j'aimais le théâtre. [image: ${cm('Plaque Illustre-Théâtre, 12 rue Mazarine, Paris 6.jpg')} | La plaque de l'Illustre Théâtre, rue Mazarine, à Paris | 8] À vingt et un ans, avec la comédienne Madeleine Béjart et quelques amis, j'ai fondé une troupe : l'Illustre Théâtre. C'est à ce moment que j'ai choisi le nom de Molière. La troupe n'a pas eu de succès, et j'ai même été emprisonné pour dettes. [image: ${cm('Louis XIV et Molière déjeunant à Versailles.jpg')} | Louis XIV et Molière déjeunant à Versailles, tableau de Jean-Léon Gérôme | 8] Alors nous sommes partis sur les routes, et pendant treize ans nous avons joué dans les villes de province. Revenu à Paris, j'ai plu au jeune roi Louis XIV, qui m'a protégé et m'a confié des fêtes à Versailles. J'étais à la fois comédien, chef de troupe et auteur. [image: ${cm('Oeuvres de Molière -Le malade imaginaire - Bret - Isidore Stanislas Helman.jpg')} | Une scène du *Malade imaginaire*, gravure du XVIIIe siècle | 8] J'ai écrit plus de trente comédies. Dans *L'Avare*, je me moque d'un vieil homme qui aime son argent plus que tout ; dans *Le Bourgeois gentilhomme*, d'un riche marchand qui veut jouer au noble. J'ai voulu corriger les défauts des hommes en les faisant rire. Le 17 février 1673, j'ai joué le rôle principal du *Malade imaginaire*. Pendant la représentation, j'ai été pris d'un malaise, et je suis mort quelques heures plus tard. Aujourd'hui, on appelle le français « la langue de Molière ». [retour | 5]`,
    questions: [
      { q: 'Quel était le vrai nom de Molière ?', r: 'Jean-Baptiste Poquelin', f: ['Jean de La Fontaine', 'Pierre Corneille'], e: 'Il a pris le nom de Molière quand il a fondé sa troupe.' },
      { q: 'Quel genre de pièces Molière a-t-il surtout écrit ?', r: 'des comédies', f: ['des tragédies', 'des épopées'], e: '*L\'Avare*, *Le Bourgeois gentilhomme*, *Le Malade imaginaire* sont des comédies.' },
      { q: 'Quel roi a protégé Molière ?', r: 'Louis XIV', f: ['Henri IV', 'Louis XVI'], e: 'Le jeune Louis XIV lui a confié des fêtes à Versailles.' },
      { q: 'Dans *L\'Avare*, de quoi Molière se moque-t-il ?', r: 'd\'un homme qui aime son argent plus que tout', f: ['d\'un médecin', 'd\'un roi cruel'], e: 'Harpagon, l\'avare, cache sa cassette d\'or dans son jardin.' },
      { q: 'Que voulait faire Molière avec ses comédies ?', r: 'corriger les défauts des hommes en les faisant rire', f: ['faire peur', 'raconter des exploits'], e: 'Rire des défauts, c\'est apprendre à les reconnaître.' },
    ],
    cours: [1],
  },
  {
    niveau: '4e – 3e', nom: 'Victor Hugo', dates: '1802 – 1885', domaine: 'Poésie, roman, théâtre', voix: 'homme',
    retenir: 'Grand écrivain du XIXe siècle : poèmes (*Les Contemplations*), romans (*Notre-Dame de Paris*, *Les Misérables*), théâtre ; exilé pendant près de vingt ans.',
    id: 'hugo', partie: 'lire', apres: '43-poemes', titre: 'Victor Hugo, poète, romancier et homme engagé',
    portrait: { src: cm('Cliché Bertall - Victor Hugo - Google Art Project.jpg'), leg: 'Victor Hugo, photographie de Bertall' },
    texte: `Je m'appelle Victor Hugo. Je suis né à Besançon en 1802. Mon père était général dans les armées de Napoléon. [image: ${cm('Achille Devéria, Victor Hugo, 1829, NGA 208390.jpg')} | Victor Hugo à vingt-sept ans, par Achille Devéria | 8] Très jeune, j'ai voulu devenir écrivain. À vingt ans, j'ai publié mes premiers poèmes, et je suis devenu le chef des écrivains romantiques, qui voulaient libérer la littérature des vieilles règles. [image: ${cm('Notre-Dame de Paris, Livre II, chapitre IV Esmeralda, Phœbus et Quasimodo, 2017.0.4026.jpg')} | Esmeralda et Quasimodo, une illustration de *Notre-Dame de Paris* | 8] En 1831, j'ai publié *Notre-Dame de Paris*, l'histoire de Quasimodo, le sonneur de cloches au grand cœur, et de la belle Esmeralda. Ce roman a aidé à sauver la cathédrale, qu'on laissait tomber en ruine. [image: ${cm('Léopoldine Hugo à 13 ans 1837.jpg')} | Léopoldine, la fille aînée de Victor Hugo, à treize ans | 8] En 1843, ma fille Léopoldine s'est noyée dans la Seine, à Villequier. Ce malheur m'a brisé. Des années plus tard, j'ai écrit pour elle *Demain, dès l'aube*, un poème lyrique de mon recueil *Les Contemplations*. [image: ${cm('Victor Hugo à Hauteville House - Guernesey.jpg')} | Hauteville House, ma maison d'exil à Guernesey | 8] Je me suis aussi engagé en politique. Je me suis opposé à Napoléon III, qui avait pris le pouvoir par la force, et j'ai dû quitter la France. J'ai vécu en exil pendant près de vingt ans, sur l'île de Guernesey. [image: ${cm('Les Misérables Jean Valjean et Cosette, 2337.jpg')} | Jean Valjean et Cosette, personnages des *Misérables* | 8] C'est là que j'ai achevé *Les Misérables*, le roman de Jean Valjean, un ancien forçat, et de la petite Cosette. J'y ai dénoncé la misère et l'injustice. [image: ${cm('Funérailles de Victor Hugo, Arc de Triomphe, PH9612.jpg')} | Le cercueil de Victor Hugo sous l'Arc de triomphe, en juin dix-huit cent quatre-vingt-cinq | 8] Je suis mort à Paris en 1885. Plus d'un million de personnes ont suivi mon cercueil jusqu'au Panthéon. [retour | 5]`,
    questions: [
      { q: 'Lequel de ces romans Victor Hugo a-t-il écrit ?', r: '*Les Misérables*', f: ['*Germinal*', '*Le Horla*'], e: 'Il a aussi écrit *Notre-Dame de Paris*. *Germinal* est de Zola, *Le Horla* de Maupassant.' },
      { q: 'Pour qui Victor Hugo a-t-il écrit *Demain, dès l\'aube* ?', r: 'pour sa fille Léopoldine, morte noyée', f: ['pour le roi', 'pour un ami marin'], e: 'C\'est un poème <strong>lyrique</strong> : il exprime le chagrin d\'un père.' },
      { q: 'Pourquoi Victor Hugo a-t-il vécu en exil ?', r: 'parce qu\'il s\'opposait à Napoléon III', f: ['parce qu\'il était ruiné', 'pour soigner sa santé'], e: 'Il a vécu près de vingt ans à Guernesey, une île anglo-normande.' },
      { q: 'À quel mouvement littéraire Victor Hugo appartient-il ?', r: 'le romantisme', f: ['le naturalisme', 'le classicisme'], e: 'Les romantiques voulaient libérer la littérature des vieilles règles et exprimer les sentiments.' },
      { q: 'Dans le roman de Victor Hugo, qui est Quasimodo ?', r: 'le sonneur de cloches de Notre-Dame de Paris', f: ['un forçat évadé', 'un roi de France'], e: 'Le forçat, c\'est Jean Valjean, dans *Les Misérables*.' },
    ],
    cours: [3],
  },
  /* ---------- v13 (9 déc. 2026) : d'autres écrivains du corpus, au fur et à mesure ---------- */
  {
    niveau: 'CE1 – CE2', nom: 'Colette', dates: '1873 – 1954', domaine: 'Récits, souvenirs, animaux', voix: 'femme',
    retenir: 'Sidonie-Gabrielle Colette : romancière ; a raconté son enfance (*La Maison de Claudine*) et fait parler les bêtes (*Dialogues de bêtes*).',
    id: 'colette', partie: 'lire', apres: 'ce-recits', titre: 'Colette, l\'enfance et les bêtes',
    portrait: { src: cm("(Barcelona) Portrait de la romancière Colette - Jacques-Emile Blanche - Barcelone Museu Nacional d'Art de Catalunya.jpg"), leg: 'Colette, portrait par Jacques-Émile Blanche, musée national d\'Art de Catalogne, Barcelone' },
    texte: `Je m'appelle Sidonie-Gabrielle Colette, mais tout le monde m'appelle simplement Colette. Je suis née en 1873 à Saint-Sauveur-en-Puisaye, un village de Bourgogne. [image: ${cm('Maison natale de Colette en avril 2013.jpg')} | Ma maison natale, à Saint-Sauveur-en-Puisaye | 8] Dans cette maison, il y avait un grand jardin, des chats, des chiens, et ma mère, que j'appelais Sido. Elle m'a appris à regarder les fleurs, les bêtes et le ciel. Bien plus tard, j'ai raconté cette enfance heureuse dans *La Maison de Claudine*. [image: ${cm('Théophile Alexandre Steinlen - Chat sur un fauteuil - Piscine Roubaix.jpg')} | Un chat sur un fauteuil, peint par Théophile Alexandre Steinlen | 8] J'ai toujours vécu entourée d'animaux. En 1904, j'ai écrit les *Dialogues de bêtes* : un chat, Kiki-la-Doucette, et un chien, Toby-Chien, y parlent comme des personnes. Moi, je les écoutais vraiment ! [image: ${cm("(Barcelona) Portrait de la romancière Colette - Jacques-Emile Blanche - Barcelone Museu Nacional d'Art de Catalunya.jpg")} | Colette, peinte par Jacques-Émile Blanche | 8] J'ai écrit de nombreux romans, et j'ai même été actrice de music-hall. J'ai été la première femme à présider l'Académie Goncourt, qui donne chaque année un grand prix littéraire. Je suis morte à Paris en 1954, et la France m'a fait des funérailles nationales. [retour | 5]`,
    questions: [
      { q: 'Quel livre de Colette raconte son enfance ?', r: '*La Maison de Claudine*', f: ['*Le Chat botté*', 'Les *Fables*'], e: 'Dans *La Maison de Claudine*, Colette raconte la maison, le jardin et sa mère, Sido.' },
      { q: 'Dans les *Dialogues de bêtes* de Colette, qui parle ?', r: 'un chat et un chien', f: ['un corbeau et un renard', 'une cigale et une fourmi'], e: 'Kiki-la-Doucette, le chat, et Toby-Chien, le chien, parlent comme des personnes.' },
      { q: 'Comment Colette appelait-elle sa mère ?', r: 'Sido', f: ['Claudine', 'Kiki'], e: 'Sido lui a appris à regarder la nature et les bêtes.' },
      { q: 'Dans quelle région Colette est-elle née ?', r: 'en Bourgogne', f: ['en Provence', 'en Bretagne'], e: 'Elle est née à Saint-Sauveur-en-Puisaye, un village de Bourgogne.' },
      { q: 'Quelle « première » Colette a-t-elle réalisée ?', r: 'la première femme à présider l\'Académie Goncourt', f: ['la première femme pilote', 'la première femme médecin'], e: 'L\'Académie Goncourt décerne chaque année un grand prix littéraire.' },
    ],
    cours: [1],
  },
  {
    niveau: 'CE1 – CE2', nom: 'Jean-Henri Fabre', dates: '1823 – 1915', domaine: 'Sciences naturelles, documentaires', voix: 'homme',
    retenir: 'Naturaliste et instituteur ; a observé toute sa vie les insectes (*Souvenirs entomologiques*) et écrit des livres de sciences pour les enfants.',
    id: 'fabre', partie: 'lire', apres: 'ce-docs', titre: 'Jean-Henri Fabre, l\'observateur des insectes',
    portrait: { src: cm('Jean Henri Fabre Nadar.jpg'), leg: 'Jean-Henri Fabre, photographié par Nadar' },
    texte: `Je m'appelle Jean-Henri Fabre. Je suis né en 1823 à Saint-Léons, un village de l'Aveyron. Mes parents étaient de pauvres paysans. Tout petit, je passais des heures à regarder les insectes dans les prés. [image: ${cm('Jean Henri Fabre Nadar.jpg')} | Jean-Henri Fabre, photographié par Nadar | 8] J'ai beaucoup travaillé à l'école, et je suis devenu instituteur, puis professeur. J'ai appris presque tout seul les mathématiques et les sciences naturelles. [image: ${cm('Harmas de Jean-Henri Fabre à Sérignan.jpg')} | L'Harmas, ma maison et mon jardin à Sérignan, en Provence | 8] J'ai aussi écrit des livres de sciences pour les enfants. Dans *Les Auxiliaires*, l'oncle Paul explique à ses neveux quels animaux aident le jardinier : le hérisson, la taupe, la chauve-souris, l'hirondelle. [image: ${cm("J. H Fabre dans l'Harmas de Sérignan-du-Comtat.jpg")} | Jean-Henri Fabre dans son jardin de l'Harmas | 8] En 1879, je me suis installé à Sérignan, dans une maison avec un grand jardin plein d'insectes, que j'ai appelé l'Harmas. Pendant trente ans, j'y ai observé les abeilles, les scarabées, les cigales. J'ai raconté tout ce que j'ai vu dans mes *Souvenirs entomologiques*. Je suis mort à Sérignan en 1915. On m'a surnommé « l'Homère des insectes ». [retour | 5]`,
    questions: [
      { q: 'Quels animaux Jean-Henri Fabre a-t-il observés toute sa vie ?', r: 'les insectes', f: ['les poissons', 'les lions'], e: 'Abeilles, scarabées, cigales : il a raconté ses observations dans les *Souvenirs entomologiques*.' },
      { q: 'Quel était le métier de Jean-Henri Fabre ?', r: 'instituteur, puis professeur', f: ['médecin', 'marin'], e: 'Fils de paysans pauvres, il a appris presque seul les sciences.' },
      { q: 'Comment s\'appelle la maison de Fabre, avec son jardin plein d\'insectes ?', r: 'l\'Harmas', f: ['le Moulin', 'le Louvre'], e: 'Il s\'y est installé en 1879, à Sérignan, en Provence.' },
      { q: 'Dans *Les Auxiliaires* de Fabre, qui explique les animaux aux enfants ?', r: 'l\'oncle Paul', f: ['le Chat botté', 'monsieur Seguin'], e: 'L\'oncle Paul montre aux enfants les animaux utiles au jardinier.' },
      { q: 'Quel surnom a-t-on donné à Fabre ?', r: 'l\'Homère des insectes', f: ['le roi des fables', 'le père des contes'], e: 'Il a raconté la vie des insectes comme un grand poète raconte des aventures.' },
    ],
    cours: [0],
  },
  {
    niveau: 'CM1 – CM2', nom: 'Alphonse Daudet', dates: '1840 – 1897', domaine: 'Contes, récits', voix: 'homme',
    retenir: 'Écrivain provençal du XIXe siècle : *Lettres de mon moulin* (*La Chèvre de monsieur Seguin*), *Le Petit Chose*, *Tartarin de Tarascon*.',
    id: 'daudet', partie: 'lire', apres: 'cm-lettres', titre: 'Alphonse Daudet, le conteur de la Provence',
    portrait: { src: cm('Nadar Alphonse Daudet.jpg'), leg: 'Alphonse Daudet, photographié par Nadar' },
    texte: `Je m'appelle Alphonse Daudet. Je suis né à Nîmes, dans le sud de la France, en 1840. Ma famille a été ruinée quand j'étais enfant, et j'ai dû travailler très jeune comme surveillant dans un collège. [image: ${cm('Nadar Alphonse Daudet.jpg')} | Alphonse Daudet, photographié par Nadar | 8] À dix-sept ans, je suis parti à Paris rejoindre mon frère, pour devenir écrivain. J'ai raconté ces années difficiles dans *Le Petit Chose*. [image: ${cm('Le moulin de Daudet (Fontvieille, 13).jpg')} | Le moulin de Fontvieille, qu'on appelle aujourd'hui le moulin de Daudet | 8] J'aimais retourner en Provence. À Fontvieille, près d'Arles, je séjournais chez des amis, et je me promenais sur la colline des moulins. C'est là que j'ai imaginé les *Lettres de mon moulin* : un écrivain s'installe dans un vieux moulin et écrit à ses amis de Paris. [image: ${cm('La Chèvre de monsieur Seguin de Daudet.jpg')} | *La Chèvre de monsieur Seguin*, dans une édition illustrée des *Lettres de mon moulin* | 8] Dans ce livre, il y a *La Chèvre de monsieur Seguin*, la petite chèvre qui veut la liberté et qui se bat toute la nuit contre le loup. J'ai aussi inventé Tartarin de Tarascon, un Provençal vantard qui part chasser le lion. Je suis mort à Paris en 1897. [retour | 5]`,
    questions: [
      { q: 'Dans quel livre se trouve *La Chèvre de monsieur Seguin* ?', r: 'les *Lettres de mon moulin*', f: ['les *Fables*', 'les *Contes du temps passé*'], e: 'Un écrivain installé dans un moulin écrit à ses amis de Paris.' },
      { q: 'De quelle région Alphonse Daudet raconte-t-il la vie ?', r: 'la Provence', f: ['la Bretagne', 'l\'Alsace'], e: 'Né à Nîmes, il aimait Fontvieille, près d\'Arles, et ses moulins.' },
      { q: 'Quel personnage vantard Daudet a-t-il inventé ?', r: 'Tartarin de Tarascon', f: ['Arsène Lupin', 'Monsieur Jourdain'], e: 'Tartarin part chasser le lion… et se ridiculise.' },
      { q: 'Dans quel livre Daudet raconte-t-il sa jeunesse difficile ?', r: '*Le Petit Chose*', f: ['*Le Horla*', '*L\'Île mystérieuse*'], e: 'Il y raconte ses débuts comme surveillant dans un collège.' },
      { q: 'Chez Daudet, contre qui la chèvre de monsieur Seguin se bat-elle ?', r: 'contre le loup', f: ['contre un renard', 'contre un ours'], e: 'Elle se bat toute la nuit, pour sa liberté.' },
    ],
    cours: [0],
  },
  {
    niveau: 'CM1 – CM2', nom: 'Jules Verne', dates: '1828 – 1905', domaine: 'Romans d\'aventures', voix: 'homme',
    retenir: 'Auteur des *Voyages extraordinaires* : *Vingt mille lieues sous les mers*, *Le Tour du monde en quatre-vingts jours*, *L\'Île mystérieuse*.',
    id: 'verne', partie: 'lire', apres: 'cm-recits', titre: 'Jules Verne, l\'inventeur des voyages extraordinaires',
    portrait: { src: cm('Félix Nadar 1820-1910 portraits Jules Verne (restoration).jpg'), leg: 'Jules Verne, photographié par Nadar' },
    texte: `Je m'appelle Jules Verne. Je suis né à Nantes en 1828, dans un grand port. Enfant, je regardais partir les bateaux, et je rêvais de voyages autour du monde. [image: ${cm('Félix Nadar 1820-1910 portraits Jules Verne (restoration).jpg')} | Jules Verne, photographié par Nadar | 8] Mon père voulait que je devienne avocat comme lui. Je suis allé étudier le droit à Paris, mais j'ai surtout écrit des pièces de théâtre. Puis j'ai rencontré l'éditeur Pierre-Jules Hetzel. Ensemble, nous avons créé une grande collection : les *Voyages extraordinaires*. [image: ${cm('Nautilus Neuville.JPG')} | Le Nautilus, illustration d'Alphonse de Neuville pour *Vingt mille lieues sous les mers* | 8] Mes héros partent en ballon, sous la mer, au centre de la Terre ou vers la Lune. Dans *Vingt mille lieues sous les mers*, le capitaine Nemo commande un sous-marin, le Nautilus. Dans *Le Tour du monde en quatre-vingts jours*, Phileas Fogg fait le tour de la Terre pour gagner un pari. [image: ${cm("L' Ile Mysterieuse Jules Ferat.jpg")} | Une illustration de Jules Férat pour *L'Île mystérieuse* | 8] Dans *L'Île mystérieuse*, des naufragés arrivent en ballon sur une île déserte, et ils survivent grâce à la science. Je me renseignais beaucoup sur les sciences et les techniques de mon temps. [image: ${cm('Amiens Maison Jules Verne 1.jpg')} | Ma maison à Amiens, avec sa tour | 8] J'ai vécu longtemps à Amiens, où j'ai été conseiller municipal. J'ai écrit plus de soixante romans. Je suis mort à Amiens en 1905. [retour | 5]`,
    questions: [
      { q: 'Comment s\'appelle le sous-marin du capitaine Nemo ?', r: 'le Nautilus', f: ['le Titanic', 'la Calypso'], e: 'On le découvre dans *Vingt mille lieues sous les mers*.' },
      { q: 'Comment s\'appelle la collection des romans de Jules Verne ?', r: 'les *Voyages extraordinaires*', f: ['les *Contes du temps passé*', 'les *Lettres de mon moulin*'], e: 'Il l\'a créée avec son éditeur, Pierre-Jules Hetzel.' },
      { q: 'Dans *L\'Île mystérieuse*, comment les naufragés survivent-ils ?', r: 'grâce à la science', f: ['grâce à la magie', 'grâce à des pirates'], e: 'Jules Verne se renseignait beaucoup sur les sciences de son temps.' },
      { q: 'Dans quelle ville Jules Verne est-il né ?', r: 'à Nantes', f: ['à Marseille', 'à Lyon'], e: 'Un grand port : enfant, il regardait partir les bateaux.' },
      { q: 'Chez Jules Verne, pourquoi Phileas Fogg fait-il le tour du monde ?', r: 'pour gagner un pari', f: ['pour fuir la police', 'pour trouver un trésor'], e: 'Il doit faire le tour de la Terre en quatre-vingts jours.' },
    ],
    cours: [1],
  },
  {
    niveau: '6e – 5e', nom: 'Homère', dates: 'VIIIe siècle av. J.-C.', domaine: 'Épopée', voix: 'homme',
    retenir: 'Poète grec, à qui l\'on attribue l\'*Iliade* (la guerre de Troie) et l\'*Odyssée* (le retour d\'Ulysse) : les deux plus anciennes épopées grecques.',
    id: 'homere', partie: 'lire', apres: '65-recits', titre: 'Homère, le chanteur de l\'Odyssée',
    portrait: { src: cm('Homer herma Louvre Ma5053.jpg'), leg: 'Homère, buste d\'époque romaine, musée du Louvre' },
    texte: `Les Grecs m'appellent Homère. Je suis le plus ancien poète de la Grèce, et de ma vie, je ne vous dirai presque rien : sept villes se disputent l'honneur de m'avoir vu naître. [image: ${cm('Homer herma Louvre Ma5053.jpg')} | Un buste d'Homère sculpté à l'époque romaine, au musée du Louvre | 8] À mon époque, les poèmes ne se lisaient pas : ils se chantaient. Les poètes, qu'on appelait des aèdes, allaient de palais en palais, et récitaient de très longs récits en vers, en s'accompagnant d'une lyre. Ils les savaient par cœur. [image: ${cm('Turner - Ulysses deriding Polyphemus 1829.jpg')} | Ulysse se moque du Cyclope Polyphème, tableau de William Turner | 8] On m'attribue deux épopées. L'*Iliade* raconte la guerre de Troie et la colère du héros Achille. L'*Odyssée* raconte le long retour d'Ulysse, le roi d'Ithaque, après la guerre : il lui faut dix ans pour rentrer chez lui. [image: ${cm('Odysseus Sirens BM E440.jpg')} | Ulysse attaché au mât pour écouter les Sirènes, vase grec du British Museum | 8] Ulysse est rusé : il aveugle le Cyclope, il se fait attacher au mât de son navire pour écouter le chant des Sirènes sans mourir. Le dieu Poséidon le poursuit de sa colère, mais la déesse Athéna le protège. [image: ${cm('Francesco Primaticcio - Ulysses and Penelope - WGA18409.jpg')} | Ulysse et Pénélope enfin réunis, peints par le Primatice | 8] À la fin, Ulysse retrouve sa femme Pénélope, qui l'a attendu pendant vingt ans. Depuis près de trois mille ans, on lit et on traduit mes poèmes dans le monde entier. [retour | 5]`,
    questions: [
      { q: 'Que raconte l\'*Odyssée* ?', r: 'le long retour d\'Ulysse chez lui, après la guerre de Troie', f: ['la guerre de Troie et la colère d\'Achille', 'la fondation de Rome'], e: 'La guerre de Troie et la colère d\'Achille, c\'est l\'*Iliade*.' },
      { q: 'Au temps d\'Homère, comment s\'appelaient les poètes qui chantaient les épopées ?', r: 'des aèdes', f: ['des troubadours', 'des comédiens'], e: 'Ils récitaient par cœur, en s\'accompagnant d\'une lyre.' },
      { q: 'Dans l\'*Odyssée* d\'Homère, quelle est la principale qualité d\'Ulysse ?', r: 'la ruse', f: ['la force', 'la naïveté'], e: 'Il aveugle le Cyclope et échappe aux Sirènes grâce à sa ruse.' },
      { q: 'Dans l\'*Odyssée*, quel dieu poursuit Ulysse de sa colère ?', r: 'Poséidon', f: ['Zeus', 'Apollon'], e: 'Poséidon, dieu de la mer, est le père du Cyclope Polyphème. Athéna, elle, protège Ulysse.' },
      { q: 'Dans l\'*Odyssée*, qui attend Ulysse pendant vingt ans ?', r: 'sa femme Pénélope', f: ['la nymphe Calypso', 'la magicienne Circé'], e: 'Pénélope est restée fidèle à Ulysse, à Ithaque.' },
    ],
    cours: [0],
  },
  {
    niveau: '6e – 5e', nom: 'Madame de Sévigné', dates: '1626 – 1696', domaine: 'Lettres', voix: 'femme',
    retenir: 'Marquise du XVIIe siècle, célèbre pour ses lettres, surtout à sa fille, Madame de Grignan : elles racontent la vie à la cour de Louis XIV.',
    id: 'sevigne', partie: 'lire', apres: '65-lettres', titre: 'Madame de Sévigné, la reine des lettres',
    portrait: { src: cm('N°15 Robert Nanteuil Portrait de la Marquise de Sévigné Pastel (Musée Carnavalet, Paris). CP1477.jpg'), leg: 'Madame de Sévigné, d\'après un pastel de Robert Nanteuil, musée Carnavalet' },
    texte: `Je m'appelle Marie de Rabutin-Chantal. Je suis née à Paris en 1626. J'ai perdu mes parents très jeune, et c'est un oncle qui m'a élevée. Il m'a fait donner une très bonne éducation. [image: ${cm('N°15 Robert Nanteuil Portrait de la Marquise de Sévigné Pastel (Musée Carnavalet, Paris). CP1477.jpg')} | Mon portrait, d'après un pastel de Robert Nanteuil | 8] À dix-huit ans, j'ai épousé le marquis de Sévigné : je suis devenue la marquise de Sévigné. Mais mon mari a été tué en duel quelques années plus tard, et je suis restée seule avec mes deux enfants. [image: ${cm('Château des Rochers-Sévigné.jpg')} | Le château des Rochers, ma maison en Bretagne | 8] Ma fille s'est mariée avec le comte de Grignan, et elle est partie vivre en Provence. Elle me manquait tant que je lui ai écrit presque chaque jour, pendant plus de vingt ans. [image: ${cm('Hôtel de Carnavalet - jardin.jpg')} | L'hôtel Carnavalet, à Paris, où j'ai habité ; c'est aujourd'hui un musée | 8] Dans mes lettres, je racontais tout : les fêtes de la cour de Louis XIV, les mariages, les nouvelles de Paris, comme un journal. Je les écrivais comme on parle, avec vivacité. Je suis morte en Provence, chez ma fille, en 1696. Mes lettres ont été publiées après ma mort, et on les lit encore comme des chefs-d'œuvre. [retour | 5]`,
    questions: [
      { q: 'À qui Madame de Sévigné a-t-elle écrit le plus de lettres ?', r: 'à sa fille', f: ['au roi Louis XIV', 'à son mari'], e: 'Sa fille, Madame de Grignan, vivait en Provence. Elle lui écrivait presque chaque jour.' },
      { q: 'Sous quel roi Madame de Sévigné a-t-elle vécu ?', r: 'Louis XIV', f: ['Henri IV', 'Napoléon'], e: 'Elle raconte les fêtes et les nouvelles de la cour de Louis XIV.' },
      { q: 'De quoi parlent les lettres de Madame de Sévigné ?', r: 'des nouvelles de Paris et de la cour', f: ['de voyages en mer', 'de sciences'], e: 'Ses lettres sont comme un journal de son époque.' },
      { q: 'Quand les lettres de Madame de Sévigné ont-elles été publiées ?', r: 'après sa mort', f: ['chaque semaine, dans un journal', 'avant son mariage'], e: 'Elles n\'étaient pas écrites pour être publiées, mais pour sa fille.' },
      { q: 'Comment Madame de Sévigné écrivait-elle ?', r: 'comme on parle, avec vivacité', f: ['en vers, avec des rimes', 'en latin'], e: 'C\'est ce naturel qui fait le charme de ses lettres.' },
    ],
    cours: [0],
  },
  {
    niveau: '4e – 3e', nom: 'Guy de Maupassant', dates: '1850 – 1893', domaine: 'Nouvelles, romans', voix: 'homme',
    retenir: 'Élève de Flaubert ; auteur de plus de trois cents nouvelles, réalistes (*La Parure*, *Boule de suif*) ou fantastiques (*Le Horla*), et de romans (*Bel-Ami*).',
    id: 'maupassant', partie: 'lire', apres: '43-recits', titre: 'Guy de Maupassant, le maître de la nouvelle',
    portrait: { src: cm('Guy de Maupassant - photo atelier Nadar.jpg'), leg: 'Guy de Maupassant, photographié par l\'atelier Nadar' },
    texte: `Je m'appelle Guy de Maupassant. Je suis né en Normandie en 1850, au château de Miromesnil, près de Dieppe. [image: ${cm('Château de Miromesnil 1.jpg')} | Le château de Miromesnil, où je suis né | 8] J'ai grandi à Étretat, au bord de la mer, avec ma mère. J'aimais la campagne normande, les paysans, les pêcheurs : on les retrouve dans beaucoup de mes histoires. [image: ${cm('Gustave Flaubert portrait photo.jpg')} | Gustave Flaubert, mon maître, photographié par Nadar | 8] Après la guerre de 1870, je suis devenu employé de bureau dans des ministères, à Paris. Le dimanche, j'allais voir le grand écrivain Gustave Flaubert, un ami de ma mère. Il corrigeait mes textes et m'apprenait à regarder le monde avec précision. [image: ${cm('Guy de Maupassant - photo atelier Nadar.jpg')} | Guy de Maupassant, photographié par l'atelier Nadar | 8] En 1880, ma nouvelle *Boule de suif* a eu un grand succès. Alors j'ai quitté les bureaux pour écrire. En dix ans, j'ai écrit plus de trois cents nouvelles et six romans, comme *Bel-Ami*. Dans *La Parure*, une femme pauvre emprunte un bijou pour aller au bal. Dans *Le Horla*, un homme sent près de lui un être invisible : c'est une nouvelle fantastique. [image: ${cm('G de Maupassant à La Guillette en 1888.jpg')} | Guy de Maupassant avec des amis, devant sa maison d'Étretat, en 1888 | 8] À la fin de ma vie, j'ai été très malade, et je suis mort à Paris en 1893, à quarante-deux ans. [retour | 5]`,
    questions: [
      { q: 'Quel genre de récits courts Maupassant a-t-il surtout écrit ?', r: 'des nouvelles', f: ['des fables', 'des épopées'], e: 'Il a écrit plus de trois cents <strong>nouvelles</strong>.' },
      { q: 'Quel grand écrivain a été le maître de Maupassant ?', r: 'Gustave Flaubert', f: ['Victor Hugo', 'Molière'], e: 'Flaubert corrigeait ses textes et lui apprenait la précision.' },
      { q: '*Le Horla* est une nouvelle…', r: 'fantastique', f: ['comique', 'policière'], e: 'Le narrateur sent près de lui un être invisible : on hésite entre la folie et le surnaturel.' },
      { q: 'Dans quelle région Maupassant a-t-il grandi ?', r: 'en Normandie', f: ['en Provence', 'en Bourgogne'], e: 'À Étretat, au bord de la mer : la Normandie est le décor de beaucoup de ses histoires.' },
      { q: 'Quel était le métier de Maupassant avant d\'être écrivain ?', r: 'employé de bureau dans des ministères', f: ['marin', 'médecin'], e: 'Comme monsieur Loisel, le mari de *La Parure* !' },
    ],
    cours: [2],
  },
  {
    niveau: '4e – 3e', nom: 'Émile Zola', dates: '1840 – 1902', domaine: 'Romans, combat pour la justice', voix: 'homme',
    retenir: 'Chef de l\'école naturaliste : les vingt romans des *Rougon-Macquart* (*Germinal*, *L\'Assommoir*) ; a défendu Dreyfus dans *J\'accuse…!* (1898).',
    id: 'zola', partie: 'lire', apres: '43-lettres', titre: 'Émile Zola, le romancier engagé',
    portrait: { src: cm('Manet, Edouard - Portrait of Emile Zola.jpg'), leg: 'Émile Zola, portrait par Édouard Manet, musée d\'Orsay' },
    texte: `Je m'appelle Émile Zola. Je suis né à Paris en 1840, mais j'ai grandi à Aix-en-Provence. Au collège, j'avais un ami inséparable, le futur peintre Paul Cézanne. [image: ${cm("Paul Cézanne - portrait d'Emile Zola.jpg")} | Mon portrait, peint par mon ami Paul Cézanne | 8] Mon père est mort quand j'avais sept ans, et nous sommes devenus pauvres. À Paris, j'ai travaillé chez un éditeur, Hachette, et j'ai écrit des articles dans les journaux. [image: ${cm('Manet, Edouard - Portrait of Emile Zola.jpg')} | Mon portrait par Édouard Manet, que j'avais défendu dans les journaux | 8] Puis j'ai eu un grand projet : raconter, en vingt romans, l'histoire d'une famille, les *Rougon-Macquart*. Je voulais montrer la société telle qu'elle est, avec ses ouvriers, ses paysans, ses commerçants : c'est le naturalisme. [image: ${cm('La Révolte des ouvriers (Germinal) - estampe - Henri Rivière ; Émile Zola - btv1b10840294c.jpg')} | La révolte des mineurs de *Germinal*, estampe d'Henri Rivière | 8] Pour écrire *Germinal*, je suis allé dans le Nord, et je suis descendu au fond d'une mine. J'y raconte la misère des mineurs et leur grève. [image: ${cm('Château de Médan, par Paul Cézanne, Yorck.jpg')} | Médan, le village où j'avais ma maison, peint par Paul Cézanne | 8] En 1898, j'ai publié dans le journal *L'Aurore* une lettre au président de la République : *J'accuse…!* J'y défendais le capitaine Dreyfus, condamné alors qu'il était innocent. J'ai été condamné à mon tour, et j'ai dû partir en Angleterre. Dreyfus a finalement été reconnu innocent. Je suis mort à Paris en 1902, et je repose aujourd'hui au Panthéon. [retour | 5]`,
    questions: [
      { q: 'Qui Zola a-t-il défendu dans *J\'accuse…!* ?', r: 'le capitaine Dreyfus, condamné alors qu\'il était innocent', f: ['un mineur en grève', 'le président de la République'], e: 'La lettre est adressée au président de la République Félix Faure, dans le journal *L\'Aurore*.' },
      { q: 'Comment s\'appelle la famille dont Zola raconte l\'histoire en vingt romans ?', r: 'les Rougon-Macquart', f: ['les Misérables', 'les Thénardier'], e: '*Germinal* et *L\'Assommoir* en font partie.' },
      { q: 'Quel mouvement littéraire Zola a-t-il dirigé ?', r: 'le naturalisme', f: ['le romantisme', 'le surréalisme'], e: 'Montrer la société telle qu\'elle est, en s\'appuyant sur des enquêtes.' },
      { q: 'Que raconte *Germinal*, le roman de Zola ?', r: 'la misère et la grève des mineurs', f: ['un voyage sous la mer', 'la vie à la cour du roi'], e: 'Zola est descendu au fond d\'une mine pour préparer son roman.' },
      { q: 'Quel peintre était l\'ami d\'enfance de Zola ?', r: 'Paul Cézanne', f: ['Claude Monet', 'Pablo Picasso'], e: 'Ils se sont connus au collège, à Aix-en-Provence.' },
    ],
    cours: [0],
  },
  /* v17 (12 déc. 2026) : Arthur Rimbaud, à la demande de Stéphane */
  {
    niveau: '4e – 3e', nom: 'Arthur Rimbaud', dates: '1854 – 1891', domaine: 'Poésie', voix: 'homme',
    retenir: 'Poète né à Charleville ; a écrit toute son œuvre avant vingt ans (*Le Dormeur du val*, *Le Bateau ivre*, *Une saison en enfer*, *Illuminations*), puis est parti vivre en Afrique.',
    id: 'rimbaud', partie: 'lire', apres: '43-poemes', titre: 'Arthur Rimbaud, le poète aux semelles de vent',
    portrait: { src: cm('Rimbaud-Carjat-02.jpg'), leg: 'Arthur Rimbaud, photographié par Étienne Carjat' },
    texte: `Je m'appelle Arthur Rimbaud. Je suis né en 1854 à Charleville, dans les Ardennes, près de la frontière belge. Mon père, un officier, a quitté la famille quand j'avais six ans, et ma mère nous a élevés avec une grande sévérité. [image: ${cm('Arthur Rimbaud 1866 fond C Gide.jpg')} | Moi à douze ans, le jour de ma première communion | 8] Au collège, j'étais un élève brillant : je remportais presque tous les prix, et j'écrivais déjà des vers en latin. En 1870, un jeune professeur, Georges Izambard, m'a prêté des livres et m'a fait lire les poètes de mon temps. [image: ${cm('Charleville Musée Rimbaud.jpg')} | Le Vieux Moulin de Charleville, au bord de la Meuse : c'est aujourd'hui le musée Rimbaud | 8] Cette année-là, la guerre a éclaté entre la France et la Prusse. Je me suis enfui plusieurs fois de chez moi, à pied, sur les routes. Sur un cahier, j'ai recopié mes premiers grands poèmes, comme *Le Dormeur du val* : un jeune soldat semble dormir dans l'herbe, au soleil… [image: ${cm('Rimbaud-Carjat-02.jpg')} | Mon portrait par le photographe Étienne Carjat, à Paris, en octobre de l'année 1871 | 8] En 1871, j'ai envoyé mes poèmes au poète Paul Verlaine. Il m'a répondu : « Venez, chère grande âme, on vous appelle, on vous attend. » Je suis parti pour Paris avec mon poème *Le Bateau ivre*. [image: ${cm('Henri Fantin-Latour - The Corner of the Table, 1872.jpg')} | *Un coin de table*, peint par Henri Fantin-Latour : Verlaine et moi sommes assis à gauche | 8] Avec Verlaine, j'ai voyagé en Belgique et à Londres. Puis nous nous sommes violemment disputés, et nous nous sommes séparés. [image: ${cm('Rimbaud & Verlaine by Félix Régamey.jpg')} | Verlaine et moi dans une rue de Londres, dessinés par Félix Régamey | 8] En 1873, j'ai publié *Une saison en enfer* : c'est le seul livre que j'ai fait imprimer moi-même. J'ai aussi écrit les *Illuminations*, des poèmes en prose. Et puis, vers vingt ans, j'ai cessé d'écrire. [image: ${cm("Rimbaud's Saison en Enfer 1873.jpg")} | La couverture d'*Une saison en enfer*, imprimé à Bruxelles | 8] J'ai parcouru l'Europe, puis je suis parti en Afrique. À Harar, en Éthiopie, je suis devenu commerçant : je vendais du café, des peaux et des tissus. Pendant ce temps, à Paris, Verlaine faisait connaître mes poèmes. [image: ${cm('Autoportrait de Rimbaud à Harar en 1883.jpg')} | Je me suis photographié moi-même à Harar, pour l'envoyer à ma famille | 8] Malade, je suis rentré en France, et je suis mort à Marseille en 1891, à trente-sept ans. Mes poèmes, écrits avant mes vingt ans, ont changé la poésie. Verlaine m'avait surnommé « l'homme aux semelles de vent ». [retour | 5]`,
    questions: [
      { q: 'Dans quelle ville Arthur Rimbaud est-il né ?', r: 'à Charleville, dans les Ardennes', f: ['à Paris', 'à Marseille'], e: 'Il est né à Charleville en 1854 ; le musée Rimbaud s\'y trouve aujourd\'hui.' },
      { q: 'Quel poète a invité Rimbaud à venir à Paris ?', r: 'Paul Verlaine', f: ['Victor Hugo', 'Charles Baudelaire'], e: 'Verlaine lui a répondu : « Venez, chère grande âme, on vous appelle, on vous attend. »' },
      { q: 'Quel est le seul livre que Rimbaud a fait imprimer lui-même ?', r: '*Une saison en enfer*', f: ['*Les Fleurs du mal*', '*Alcools*'], e: 'Il l\'a fait imprimer à Bruxelles en 1873.' },
      { q: 'À quel âge Rimbaud a-t-il cessé d\'écrire des poèmes ?', r: 'vers vingt ans', f: ['vers quarante ans', 'vers soixante ans'], e: 'Toute son œuvre a été écrite avant ses vingt ans.' },
      { q: 'Où Rimbaud a-t-il vécu comme commerçant ?', r: 'à Harar, en Éthiopie', f: ['à Londres', 'à Bruxelles'], e: 'Il y vendait du café, des peaux et des tissus.' },
    ],
    cours: [0],
  },
];
const DIAPO_INTRO = 'Les écrivains racontent leur vie, en images.';
/* ============================================================
   16 déc. 2026 (Stéphane) : LES DIAPORAMAS D'ŒUVRES D'ART, dans le parcours comme les savants.
   Une narratrice présente l'œuvre et la relie à l'exercice d'avant et à celui d'après ;
   puis quatre questions. Les œuvres viennent des fichiers de Mnemart (colonnes « Lien programme »).
   ============================================================ */
SAVANTS.push(...[
 {
  "niveau": "CE1 – CE2",
  "nom": "Les Jeux d'enfants",
  "dates": "Pieter Bruegel l'Ancien, 1560",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-jeux-enfants",
  "partie": "lire",
  "apres": "ce-recits",
  "titre": "Une œuvre : Les Jeux d'enfants de Bruegel",
  "retenir": "Un tableau de Pieter Bruegel l'Ancien (1560) : une place de village où des centaines d'enfants jouent à plus de quatre-vingts jeux.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Les_jeux_d%27enfants_Pieter_Brueghel_l%27Ancien.jpg?width=1280",
   "leg": "Les Jeux d'enfants, Pieter Bruegel l'Ancien, 1560, Kunsthistorisches Museum, Vienne"
  },
  "texte": "Tu viens de lire des récits. Un tableau aussi peut raconter des histoires, et même des centaines à la fois ! Voici *Les Jeux d'enfants*, peint en 1560 par Pieter Bruegel l'Ancien. Il est à Vienne, en Autriche. Sur une grande place de village, plus de deux cents enfants jouent. Les savants ont compté plus de quatre-vingts jeux différents ! Ici, des enfants font rouler des cerceaux. Là, ils jouent aux osselets, à colin-maillard, les yeux bandés, ou à saute-mouton. Un garçon fait des bulles avec une vessie de cochon gonflée, un autre marche sur des échasses. Certains jeux existent toujours : la toupie, les billes, la balançoire, le jeu du chat qui court après les autres. Pour raconter ce tableau, tu peux choisir un enfant et inventer son histoire : à quoi joue-t-il ? avec qui ? que va-t-il se passer ensuite ? Dans l'exercice suivant, tu vas lire des poèmes.",
  "questions": [
   {
    "q": "Combien de jeux différents a-t-on comptés dans le tableau ?",
    "r": "plus de quatre-vingts",
    "f": [
     "trois",
     "dix"
    ],
    "e": "On a compté <strong>plus de quatre-vingts</strong> jeux."
   },
   {
    "q": "Qui a peint Les Jeux d'enfants ?",
    "r": "Pieter Bruegel l'Ancien",
    "f": [
     "Claude Monet",
     "Henri Rousseau"
    ],
    "e": "C'est <strong>Pieter Bruegel l'Ancien</strong>, en 1560."
   },
   {
    "q": "Quel jeu se joue les yeux bandés ?",
    "r": "colin-maillard",
    "f": [
     "les billes",
     "la toupie"
    ],
    "e": "On joue à <strong>colin-maillard</strong> les yeux bandés."
   },
   {
    "q": "Quel jeu du tableau existe encore aujourd'hui ?",
    "r": "la toupie",
    "f": [
     "la vessie de cochon",
     "aucun"
    ],
    "e": "La <strong>toupie</strong>, comme les billes et la balançoire, existe toujours."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Pieter BRUEGEL L'ANCIEN",
  "artiste": "Pieter Bruegel l'Ancien"
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Les Proverbes flamands",
  "dates": "Pieter Bruegel l'Ancien, 1551",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-proverbes",
  "partie": "lire",
  "apres": "cm-poemes",
  "titre": "Une œuvre : Les Proverbes flamands de Bruegel",
  "retenir": "Un tableau de Pieter Bruegel l'Ancien (1559) : un village où les gens mettent en scène, à la lettre, plus d'une centaine de proverbes et d'expressions.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pieter_Bruegel_the_Elder_Netherlandish_Proverbs_1559_Gem%C3%A4ldegalerie_Berlin_9358.jpg?width=1280",
   "leg": "Les Proverbes flamands, Pieter Bruegel l'Ancien, 1551, Gemäldegalerie, Berlin"
  },
  "texte": "Tu viens de lire des poèmes, où les mots ont souvent un sens imagé. Les proverbes et les expressions aussi ont un sens imagé. Quand on dit « il pleut des cordes », personne ne croit qu'il tombe vraiment des cordes du ciel ! Le peintre Pieter Bruegel l'Ancien a eu une idée très drôle : peindre les expressions de son époque au pied de la lettre. Voici *Les Proverbes flamands*, peint en 1559. Le tableau est à Berlin. Dans ce village, plus d'une centaine de proverbes sont mis en scène. Un homme se cogne la tête contre un mur : il essaie l'impossible. Un autre jette des roses aux cochons : il donne de belles choses à ceux qui ne savent pas les apprécier. Un autre encore est assis entre deux chaises, dans la cendre : il n'a pas su choisir, et il a tout raté. Cette expression existe toujours en français : être assis entre deux chaises. Comme dans une fable, chaque petite scène contient une leçon sur la bêtise ou la sagesse des hommes. Dans l'exercice suivant, tu vas lire une scène de théâtre.",
  "questions": [
   {
    "q": "Que peint Bruegel dans Les Proverbes flamands ?",
    "r": "des proverbes pris au pied de la lettre",
    "f": [
     "une bataille",
     "un portrait du roi"
    ],
    "e": "Il peint <strong>des proverbes pris au pied de la lettre</strong>."
   },
   {
    "q": "Que veut dire « être assis entre deux chaises » ?",
    "r": "ne pas savoir choisir",
    "f": [
     "être très fatigué",
     "aimer les meubles"
    ],
    "e": "C'est <strong>ne pas savoir choisir</strong>, et tout rater."
   },
   {
    "q": "Que veut dire « il pleut des cordes » ?",
    "r": "il pleut très fort",
    "f": [
     "il tombe des cordes",
     "il fait beau"
    ],
    "e": "C'est une expression imagée : <strong>il pleut très fort</strong>."
   },
   {
    "q": "Combien de proverbes environ le tableau contient-il ?",
    "r": "plus d'une centaine",
    "f": [
     "un seul",
     "cinq"
    ],
    "e": "Il en contient <strong>plus d'une centaine</strong>."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Pieter BRUEGEL L'ANCIEN",
  "artiste": "Pieter Bruegel l'Ancien"
 },
 {
  "niveau": "6e – 5e",
  "nom": "Ulysse se moquant de Polyphème",
  "dates": "William Turner, 1829",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-ulysse-polypheme",
  "partie": "lire",
  "apres": "65-recits",
  "titre": "Une œuvre : Ulysse et Polyphème, de Turner",
  "retenir": "Un tableau de William Turner (1829) : Ulysse s'enfuit sur son navire et se moque du cyclope Polyphème, qu'il a aveuglé.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Turner_-_Ulysses_deriding_Polyphemus_1829.jpg?width=1280",
   "leg": "Ulysse se moquant de Polyphème, William Turner, 1829, National Gallery, Londres"
  },
  "texte": "Tu viens de lire des récits d'aventures. L'un des plus anciens est l'*Odyssée*, du poète grec Homère. Ulysse et ses compagnons sont prisonniers dans la grotte d'un géant à un seul œil, le cyclope Polyphème, qui veut les dévorer. Ulysse, le rusé, lui dit qu'il s'appelle Personne. Il l'enivre, puis lui crève son œil unique avec un pieu brûlant. Quand les autres cyclopes demandent qui l'a blessé, Polyphème hurle : « Personne ! ». Alors personne ne vient l'aider. Voici la fin de l'histoire, peinte en 1829 par l'Anglais William Turner. Le tableau est à la National Gallery, à Londres. Le navire d'Ulysse, aux voiles rouges et or, s'éloigne dans la lumière du soleil levant. Ulysse, debout, se moque du géant. En haut, à peine visible dans les nuages et la fumée, la silhouette énorme de Polyphème se tord de douleur. Turner ne raconte pas toute l'histoire : il en choisit le moment le plus fort, et c'est la lumière qui raconte la victoire d'Ulysse. Dans l'exercice suivant, tu vas lire des poèmes.",
  "questions": [
   {
    "q": "Quel nom Ulysse donne-t-il au cyclope ?",
    "r": "Personne",
    "f": [
     "Ulysse",
     "Homère"
    ],
    "e": "Ulysse dit s'appeler <strong>Personne</strong>."
   },
   {
    "q": "Combien d'yeux a le cyclope Polyphème ?",
    "r": "un seul",
    "f": [
     "deux",
     "trois"
    ],
    "e": "Un cyclope n'a <strong>qu'un seul œil</strong>."
   },
   {
    "q": "Quel poète a raconté les aventures d'Ulysse ?",
    "r": "Homère",
    "f": [
     "La Fontaine",
     "Ovide"
    ],
    "e": "C'est <strong>Homère</strong>, dans l'Odyssée."
   },
   {
    "q": "Qui a peint Ulysse se moquant de Polyphème ?",
    "r": "William Turner",
    "f": [
     "Eugène Delacroix",
     "Le Caravage"
    ],
    "e": "C'est <strong>William Turner</strong>, en 1829."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Joseph Mallord William TURNER",
  "artiste": "William Turner"
 },
 {
  "niveau": "6e – 5e",
  "nom": "Thésée sur le Minotaure",
  "dates": "Antonio Canova, 1781 – 1783",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-thesee-minotaure",
  "partie": "lire",
  "apres": "65-recits",
  "titre": "Une œuvre : Thésée et le Minotaure, de Canova",
  "retenir": "Une sculpture de marbre d'Antonio Canova (entre 1781 et 1783) : le héros Thésée, assis, vainqueur du Minotaure.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Antonio_Canova-Theseus_and_the_Minotaur-Victoria_and_Albert_Museum.jpg?width=1280",
   "leg": "Thésée sur le Minotaure, Antonio Canova, 1781 – 1783, Victoria and Albert Museum, Londres"
  },
  "texte": "Voici un autre héros grec : Thésée. En Crète, dans un labyrinthe, vivait le Minotaure, un monstre à corps d'homme et à tête de taureau. Chaque année, Athènes devait lui envoyer sept jeunes gens et sept jeunes filles, qu'il dévorait. Thésée décide de le tuer. La princesse Ariane lui donne une pelote de fil. En la déroulant, il pourra retrouver la sortie du labyrinthe. Thésée tue le monstre, suit le fil, et ressort vainqueur. Le sculpteur italien Antonio Canova a sculpté ce moment, dans le marbre blanc, entre 1781 et 1783. L'œuvre est à Londres, au Victoria and Albert Museum. Canova n'a pas montré le combat : Thésée est assis, calme, sur le corps du Minotaure vaincu. Il se repose. C'est le calme qui suit le danger. Les héros des mythes affrontent des monstres et des épreuves : c'est ce qui rend leurs récits si passionnants. Dans l'exercice suivant, tu vas lire des poèmes.",
  "questions": [
   {
    "q": "Qu'est-ce que le Minotaure ?",
    "r": "un monstre à tête de taureau",
    "f": [
     "un cheval ailé",
     "un géant à un œil"
    ],
    "e": "Le Minotaure a un corps d'homme et une <strong>tête de taureau</strong>."
   },
   {
    "q": "Que donne Ariane à Thésée ?",
    "r": "une pelote de fil",
    "f": [
     "une épée",
     "une carte"
    ],
    "e": "Ariane lui donne une <strong>pelote de fil</strong> pour retrouver la sortie."
   },
   {
    "q": "Où vivait le Minotaure ?",
    "r": "dans un labyrinthe",
    "f": [
     "dans la mer",
     "sur l'Olympe"
    ],
    "e": "Il vivait <strong>dans un labyrinthe</strong>, en Crète."
   },
   {
    "q": "Comment Canova a-t-il montré Thésée ?",
    "r": "assis, calme, après sa victoire",
    "f": [
     "en plein combat",
     "endormi dans son lit"
    ],
    "e": "Thésée est <strong>assis, calme</strong>, sur le monstre vaincu."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Antonio CANOVA",
  "artiste": "Antonio Canova"
 },
 {
  "niveau": "6e – 5e",
  "nom": "Apollon et Daphné",
  "dates": "le Bernin, 1622 – 1625",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-apollon-daphne",
  "partie": "lire",
  "apres": "65-poemes",
  "titre": "Une œuvre : Apollon et Daphné, du Bernin",
  "retenir": "Une sculpture de marbre du Bernin (entre 1622 et 1625) : la nymphe Daphné se transforme en laurier au moment où Apollon la rattrape.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Apollo_and_Daphne_by_Bernini_-_Galleria_Borghese_-_Rome%2C_Italy_-_DSC04587.jpg?width=1280",
   "leg": "Apollon et Daphné, le Bernin, 1622 – 1625, Galerie Borghèse, Rome"
  },
  "texte": "Tu viens de lire des poèmes. Il y a deux mille ans, le poète latin Ovide a écrit un très long poème : les *Métamorphoses*. Il y raconte des transformations magiques. Le dieu Apollon tombe amoureux de la nymphe Daphné. Mais elle ne l'aime pas et s'enfuit. Il la poursuit en courant. Au moment où il va l'attraper, Daphné supplie son père, un dieu du fleuve, de la sauver. Aussitôt, elle se transforme en arbre : un laurier. Le sculpteur Le Bernin a sculpté cet instant précis, entre 1622 et 1625, dans un seul bloc de marbre. L'œuvre est à Rome, à la galerie Borghèse. Regarde : Apollon touche Daphné. Mais déjà, ses doigts deviennent des feuilles, ses pieds deviennent des racines, et une écorce monte autour de ses jambes. Le marbre semble aussi léger que des feuilles ! Depuis, le laurier est l'arbre d'Apollon. On couronnait de laurier les poètes et les vainqueurs. Dans l'exercice suivant, tu vas lire une scène de théâtre.",
  "questions": [
   {
    "q": "En quel arbre Daphné se transforme-t-elle ?",
    "r": "un laurier",
    "f": [
     "un chêne",
     "un sapin"
    ],
    "e": "Daphné devient un <strong>laurier</strong>."
   },
   {
    "q": "Quel poète latin a raconté les Métamorphoses ?",
    "r": "Ovide",
    "f": [
     "Homère",
     "La Fontaine"
    ],
    "e": "C'est <strong>Ovide</strong>."
   },
   {
    "q": "Quel sculpteur a fait Apollon et Daphné ?",
    "r": "Le Bernin",
    "f": [
     "Michel-Ange",
     "Rodin"
    ],
    "e": "C'est <strong>Le Bernin</strong>, à Rome."
   },
   {
    "q": "Que deviennent les doigts de Daphné dans la sculpture ?",
    "r": "des feuilles",
    "f": [
     "des plumes",
     "des pierres"
    ],
    "e": "Ses doigts deviennent <strong>des feuilles</strong> de laurier."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "Gian Lorenzo BERNINI",
  "artiste": "le Bernin"
 },
 {
  "niveau": "4e – 3e",
  "nom": "Ophélie",
  "dates": "John Everett Millais, 1851 – 1852",
  "domaine": "Œuvre d'art",
  "voix": "femme",
  "id": "oe-ophelie",
  "partie": "lire",
  "apres": "43-theatre",
  "titre": "Une œuvre : Ophélie de Millais",
  "retenir": "Un tableau de John Everett Millais (entre 1851 et 1852) : Ophélie, l'héroïne d'Hamlet de Shakespeare, flotte sur une rivière couverte de fleurs.",
  "oeuvre": true,
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/John_Everett_Millais_-_Ophelia_-_Google_Art_Project.jpg?width=1280",
   "leg": "Ophélie, John Everett Millais, 1851 – 1852, Tate Britain, Londres"
  },
  "texte": "Tu viens de lire une scène de théâtre. L'une des pièces les plus célèbres du monde est *Hamlet*, de l'Anglais William Shakespeare. Ophélie aime le prince Hamlet. Mais Hamlet la rejette, et il tue par erreur le père de la jeune fille. Ophélie perd la raison. Un jour, elle va cueillir des fleurs au bord d'une rivière. Une branche se casse, elle tombe dans l'eau. Elle chante en flottant, puis sa robe, alourdie, l'entraîne au fond. Au théâtre, on ne voit pas cette scène : c'est la reine qui la raconte. Le peintre anglais John Everett Millais a voulu la montrer, entre 1851 et 1852. Le tableau est à Londres, à la Tate Britain. Ophélie flotte, les mains ouvertes, la bouche entrouverte comme si elle chantait encore. Autour d'elle, des fleurs, peintes avec une précision de botaniste : coquelicots, pâquerettes, violettes, roses. Millais a passé des mois au bord d'une vraie rivière pour peindre chaque feuille. Puis il a fait poser son modèle dans une baignoire, à l'atelier. Dans l'exercice suivant, tu vas lire une lettre.",
  "questions": [
   {
    "q": "De quelle pièce de théâtre vient le personnage d'Ophélie ?",
    "r": "Hamlet, de Shakespeare",
    "f": [
     "Le Cid, de Corneille",
     "Le Malade imaginaire, de Molière"
    ],
    "e": "Ophélie est l'héroïne de <strong>Hamlet</strong>, de Shakespeare."
   },
   {
    "q": "Dans la pièce, qui raconte la mort d'Ophélie ?",
    "r": "la reine",
    "f": [
     "Hamlet",
     "personne"
    ],
    "e": "On ne la voit pas sur scène : c'est <strong>la reine</strong> qui la raconte."
   },
   {
    "q": "Qui a peint Ophélie ?",
    "r": "John Everett Millais",
    "f": [
     "William Turner",
     "Claude Monet"
    ],
    "e": "C'est <strong>John Everett Millais</strong>."
   },
   {
    "q": "Qu'est-ce qui entoure Ophélie sur le tableau ?",
    "r": "des fleurs",
    "f": [
     "des poissons",
     "des bateaux"
    ],
    "e": "Elle est entourée de <strong>fleurs</strong> peintes avec précision."
   }
  ],
  "cours": [
   0,
   1
  ],
  "mnemart": "John Everett MILLAIS",
  "artiste": "John Everett Millais"
 }
]);
/* ============================================================
   16 déc. 2026 (Stéphane) : LES DIAPORAMAS DE MÉTIERS (cases vertes), dans le parcours comme les savants.
   ============================================================ */
SAVANTS.push(...[
 {
  "niveau": "CE1 – CE2",
  "nom": "Assistant maternel",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-assistant-maternel",
  "partie": "lire",
  "apres": "ce-recits",
  "titre": "Un métier : assistant maternel",
  "retenir": "L'assistant maternel, ou la nounou, garde les jeunes enfants pendant que leurs parents travaillent ; il joue, lit des histoires, aide à grandir.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Jean_Sim%C3%A9on_Chardin_-_La_Gouvernante_%28The_Governess%29_-_WGA04762.jpg?width=1280",
   "leg": "La Gouvernante, tableau de Chardin (1739)"
  },
  "texte": "Tu viens de lire des récits. Quand on est tout petit, ce sont les parents, ou la nounou, qui lisent les histoires. L'assistant maternel, qu'on appelle souvent la nounou, garde chez lui de jeunes enfants pendant que leurs parents travaillent. Il leur prépare les repas, les fait dormir, joue avec eux, les emmène au parc. Il leur lit aussi des histoires, en changeant de voix pour chaque personnage : c'est comme cela que les enfants découvrent les livres. Autrefois, dans les familles riches, une gouvernante s'occupait des enfants. Sur ce tableau de Chardin, elle brosse le chapeau d'un petit garçon qui part à l'école, avant de le laisser partir. Pour devenir assistant maternel, il faut suivre une formation et recevoir un agrément : on doit savoir assurer la sécurité des petits.",
  "questions": [
   {
    "q": "Comment appelle-t-on souvent l'assistant maternel ?",
    "r": "la nounou",
    "f": [
     "le maître",
     "le facteur"
    ],
    "e": "On l'appelle souvent <strong>la nounou</strong>."
   },
   {
    "q": "Que fait l'assistant maternel ?",
    "r": "il garde les jeunes enfants",
    "f": [
     "il conduit les trains",
     "il soigne les animaux"
    ],
    "e": "Il <strong>garde les jeunes enfants</strong> pendant que les parents travaillent."
   },
   {
    "q": "Comment rendre une histoire lue à voix haute plus vivante ?",
    "r": "en changeant de voix pour chaque personnage",
    "f": [
     "en lisant très vite",
     "en lisant sans regarder"
    ],
    "e": "On peut <strong>changer de voix pour chaque personnage</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "6e – 5e",
  "nom": "Journaliste",
  "dates": "Un métier",
  "domaine": "Métier",
  "voix": "femme",
  "sorte": "metier",
  "id": "me-journaliste",
  "partie": "lire",
  "apres": "65-docs",
  "titre": "Un métier : journaliste",
  "retenir": "Le journaliste recherche l'information, la vérifie à plusieurs sources et l'écrit clairement : qui, quoi, où, quand, comment, pourquoi.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Petit_Journal_Suppl%C3%A9ment_Illustr%C3%A9_Dimanche_24_Juillet_1904.jpg?width=1280",
   "leg": "La une du Petit Journal, supplément illustré, en 1904"
  },
  "texte": "Tu viens de lire un documentaire : un texte qui informe. Le journaliste, lui, informe chaque jour sur ce qui se passe dans le monde. Il cherche l'information : il se rend sur place, interroge des témoins, consulte des documents. Puis il la vérifie auprès de plusieurs sources, pour ne pas répandre une fausse nouvelle. Un bon article répond dès le début à six questions : qui, quoi, où, quand, comment, et pourquoi. Il porte un titre court et frappant, qui donne envie de lire. Il y a cent vingt ans, les journaux comme le *Petit Journal* vendaient des millions d'exemplaires. Leur une, en couleurs, montrait l'événement de la semaine. Aujourd'hui, les journalistes écrivent aussi pour Internet, la radio et la télévision. Dans une démocratie, la liberté de la presse est essentielle : elle permet aux citoyens d'être informés et de se faire leur propre opinion.",
  "questions": [
   {
    "q": "Pourquoi le journaliste vérifie-t-il ses informations à plusieurs sources ?",
    "r": "pour ne pas répandre une fausse nouvelle",
    "f": [
     "pour écrire plus long",
     "pour s'amuser"
    ],
    "e": "Pour <strong>ne pas répandre de fausse nouvelle</strong>."
   },
   {
    "q": "À combien de questions répond le début d'un bon article ?",
    "r": "six : qui, quoi, où, quand, comment, pourquoi",
    "f": [
     "une seule",
     "aucune"
    ],
    "e": "À <strong>six questions</strong> : qui, quoi, où, quand, comment, pourquoi."
   },
   {
    "q": "Pourquoi la liberté de la presse est-elle essentielle en démocratie ?",
    "r": "elle permet aux citoyens d'être informés",
    "f": [
     "elle fait vendre du papier",
     "elle remplace l'école"
    ],
    "e": "Elle <strong>permet aux citoyens d'être informés</strong> et de se faire une opinion."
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
  "niveau": "6e – 5e",
  "nom": "La danse",
  "dates": "Un loisir",
  "domaine": "Loisir",
  "voix": "femme",
  "sorte": "loisir",
  "id": "lo-danse",
  "partie": "dire",
  "apres": "65-scene-jourdain",
  "titre": "Un loisir : la danse",
  "retenir": "À l'époque de Molière, la danse était un art de cour ; aujourd'hui, elle est un loisir pour tous : classique, contemporaine, hip-hop, danses de bal.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pierre_Auguste_Renoir_-_Country_Dance_-_Google_Art_Project.jpg?width=1280",
   "leg": "Danse à la campagne, tableau de Pierre-Auguste Renoir (1883), musée d'Orsay"
  },
  "texte": "Tu viens de jouer une scène du *Bourgeois gentilhomme*. Monsieur Jourdain y prend des leçons de danse avec un maître à danser, pour imiter les nobles ! À l'époque de Molière, sous Louis XIV, la danse était un art très important à la cour. Le roi lui-même dansait dans les ballets. C'est lui qui a fondé, en 1661, l'Académie royale de danse. Molière et le musicien Lully ont inventé ensemble la comédie-ballet : une pièce de théâtre mêlée de musique et de danse. *Le Bourgeois gentilhomme* en est une. Plus tard, les danses de bal deviennent populaires. Sur ce tableau de Renoir, peint en 1883, un couple danse joyeusement, en plein air, dans une guinguette. Aujourd'hui, on pratique la danse classique, contemporaine, le hip-hop, les danses traditionnelles. Danser, c'est exprimer avec son corps ce que la musique fait ressentir.",
  "questions": [
   {
    "q": "Quel roi dansait lui-même dans les ballets de la cour ?",
    "r": "Louis XIV",
    "f": [
     "Napoléon",
     "Charlemagne"
    ],
    "e": "C'est <strong>Louis XIV</strong>."
   },
   {
    "q": "Comment s'appelle une pièce mêlée de musique et de danse, inventée par Molière et Lully ?",
    "r": "la comédie-ballet",
    "f": [
     "la tragédie",
     "l'opéra-rock"
    ],
    "e": "C'est <strong>la comédie-ballet</strong>."
   },
   {
    "q": "Qui a peint la Danse à la campagne ?",
    "r": "Renoir",
    "f": [
     "Molière",
     "Degas"
    ],
    "e": "C'est <strong>Renoir</strong>, en 1883."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Le théâtre",
  "dates": "Un loisir",
  "domaine": "Loisir",
  "voix": "femme",
  "sorte": "loisir",
  "id": "lo-theatre",
  "partie": "lire",
  "apres": "cm-theatre",
  "titre": "Un loisir : le théâtre",
  "retenir": "Faire du théâtre, c'est apprendre un texte par cœur, le dire avec expression, et jouer avec les autres ; la Comédie-Française est la « maison de Molière ».",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Com%C3%A9die_Fran%C3%A7aise_colonnes.jpg?width=1280",
   "leg": "La Comédie-Française, à Paris"
  },
  "texte": "Tu viens de lire une scène de théâtre. Le théâtre est fait pour être joué, et c'est un loisir passionnant ! Dans un club de théâtre, on apprend son texte par cœur, puis on travaille la voix, les gestes, les déplacements sur scène. On apprend à écouter les autres comédiens et à leur répondre au bon moment. Le théâtre aide aussi à vaincre la timidité : parler fort, regarder le public, oser se tromper. Voici la Comédie-Française, à Paris. Fondée en 1680 par Louis XIV, c'est la plus ancienne troupe de théâtre du monde encore en activité. On l'appelle la maison de Molière, car on y joue toujours ses pièces. Les mots de la scène sont précis : les répliques, la tirade, l'aparté quand un personnage parle au public sans que les autres l'entendent.",
  "questions": [
   {
    "q": "Comment surnomme-t-on la Comédie-Française ?",
    "r": "la maison de Molière",
    "f": [
     "la maison de Victor Hugo",
     "le palais du roi"
    ],
    "e": "On l'appelle <strong>la maison de Molière</strong>."
   },
   {
    "q": "Comment s'appelle une phrase dite au public, que les autres personnages n'entendent pas ?",
    "r": "un aparté",
    "f": [
     "une tirade",
     "un dialogue"
    ],
    "e": "C'est <strong>un aparté</strong>."
   },
   {
    "q": "Que doit faire le comédien avec son texte ?",
    "r": "l'apprendre par cœur",
    "f": [
     "le lire sur un papier",
     "l'inventer au hasard"
    ],
    "e": "Il doit <strong>l'apprendre par cœur</strong>."
   }
  ],
  "cours": [
   0
  ]
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "La bande dessinée",
  "dates": "Un loisir",
  "domaine": "Loisir",
  "voix": "femme",
  "sorte": "loisir",
  "id": "lo-bande-dessinee",
  "partie": "lire",
  "apres": "ce-recits",
  "titre": "Un loisir : la bande dessinée",
  "retenir": "La bande dessinée raconte une histoire avec des images en cases et des bulles ; l'un de ses inventeurs est le Suisse Rodolphe Töpffer.",
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Vieuxbois.gif?width=1280",
   "leg": "Une page des Amours de Monsieur Vieux Bois, de Rodolphe Töpffer (1837)"
  },
  "texte": "Tu viens de lire un récit. On peut aussi raconter une histoire avec des images : c'est la bande dessinée. Une page de bande dessinée s'appelle une planche. Elle est découpée en cases, qu'on lit de gauche à droite et de haut en bas. Les paroles des personnages sont écrites dans des bulles, et les pensées dans des bulles en forme de nuage. Entre deux cases, il se passe quelque chose que le lecteur imagine : c'est l'ellipse, comme dans un récit. L'un des inventeurs de la bande dessinée est un professeur suisse, Rodolphe Töpffer, vers 1830. Voici une page de ses *Amours de Monsieur Vieux Bois* : sous chaque dessin, un petit texte raconte la suite. La France et la Belgique sont deux grands pays de la bande dessinée. Chaque année, le festival d'Angoulême récompense les meilleurs albums.",
  "questions": [
   {
    "q": "Comment s'appelle une page de bande dessinée ?",
    "r": "une planche",
    "f": [
     "une case",
     "une bulle"
    ],
    "e": "C'est <strong>une planche</strong>."
   },
   {
    "q": "Où sont écrites les paroles des personnages ?",
    "r": "dans des bulles",
    "f": [
     "dans le titre",
     "au dos du livre"
    ],
    "e": "Dans <strong>des bulles</strong>."
   },
   {
    "q": "Quelle ville accueille un grand festival de bande dessinée ?",
    "r": "Angoulême",
    "f": [
     "Calais",
     "Lourdes"
    ],
    "e": "<strong>Angoulême</strong>."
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
/* v21 : les titres d'œuvres sont écrits entre astérisques dans les données (*Les Misérables*) : on les affiche en italique */
function txEm(s) { return String(s == null ? '' : s).replace(/\*([^*\s](?:[^*]*[^*\s])?)\*/g, '<em>$1</em>'); }
function txItal(s) { return txEm(esc(String(s == null ? '' : s))); }
function txPlat(s) { return String(s == null ? '' : s).replace(/\*([^*\s](?:[^*]*[^*\s])?)\*/g, '$1'); }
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
      <span class="nm">${esc(s.nom)} <span class="dt">${esc(s.dates)}</span><small>${esc(s.domaine)} — ${txItal(s.retenir)}</small></span>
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
  if (leg.dataset.leg !== (img.leg || '')) {
    leg.dataset.leg = img.leg || '';
    [leg, cr].forEach((e) => { e.style.opacity = '0'; });
    diapoMinuteur(() => {
      leg.innerHTML = txItal(img.leg || '');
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
  $('diapo-images').innerHTML = ''; $('diapo-legende').textContent = ''; $('diapo-legende').dataset.leg = ''; $('diapo-credit').classList.add('hidden');
  $('diapo-portrait').src = (sav.portrait && sav.portrait.src) || '';
  $('diapo-portrait-leg').innerHTML = txItal((sav.portrait && sav.portrait.leg) || '');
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
    QUIZ[cle] = s.questions.map((x) => ({ ...x, q: txEm(x.q), e: txEm(x.e) }));   /* v21 : titres en italique */
    NOTION_QUIZ[cle] = `Diaporama : ${s.nom}`;
    let j = k + 1; while (L[j] && (L[j].savant || L[j].avantSavant)) j += 1;   /* 8 déc. 2026 : un prolongement marqué « avantSavant » reste avant le film */   /* deux savants après le même exercice : dans l'ordre de la liste */
    L.splice(j, 0, {
      jeu: `${L[k].classes[0]}-sav-${s.id}`, savant: s.id, quiz: cle, n: s.questions.length, classes: L[k].classes.slice(),
      titre: s.titre || s.nom,
      consigne: `<strong>Questions sur le diaporama</strong> : ${s.questions.length} questions sur ${esc(s.nom)}. Si tu as un doute, revois d'abord le diaporama (bouton 🎬). Si tu te trompes, tu as droit à un deuxième essai. Chaque bonne réponse du premier coup vaut 1 point.`,
    });
    /* les questions « à retenir » rejoignent le quiz de cours de la partie */
    const cours = QUIZ[`${L[k].classes[0]}-${s.partie}`];
    if (cours && s.cours) s.cours.forEach((i) => { if (QUIZ[cle][i]) cours.push(diapoAvecNom(s, QUIZ[cle][i])); });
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
  return { ...x, q: `${nom} : ${q}`, v: x.v ? `${nom} : ${x.v}` : x.v };
}
/* MNEMOTEXTES : les questions d'un écrivain, titres en italique et nom de l'écrivain si besoin */
function diapoQuestions(x) { return x.questions.map((q) => diapoAvecNom(x, { ...q, q: txEm(q.q), e: txEm(q.e) })); }
/* 3 déc. 2026 (idée de Stéphane) : le QUIZ DE CULTURE. Après le quiz de cours de chaque page (un niveau, un domaine),
   un quiz qui reprend les questions de tous les films de la page : les savants et leurs réalisations. Il vient en
   « Quiz 2 », après le quiz de cours, et seulement s'il y a au moins deux films sur la page. */
(function () {
  if (typeof CLASSES === 'undefined') return;
  /* MNEMOTEXTES v13 (Stéphane) : deux quiz de culture, sur les diaporamas des écrivains :
     - le quiz du niveau : les écrivains de ce niveau ;
     - le quiz cumulatif : les écrivains de ce niveau et de tous les niveaux d'avant (en 4e – 3e, on peut être
       interrogé sur les auteurs vus au CE et au CM). */
  Object.keys(PARCOURS).forEach((partie) => {
    const avant = [];   /* les écrivains des niveaux précédents */
    CLASSES.forEach((C) => {
      const L = PARCOURS[partie];
      const sav = L.filter((e) => e.savant && e.classes.includes(C.id)).map((e) => diapoSavant(e.savant)).filter((s) => s && s.questions && s.questions.length);
      const prol = L.filter((e) => e.prolongement && e.quizCulture && QUIZ[e.quizCulture] && e.classes.includes(C.id));
      const liste = (noms) => (noms.length > 1 ? `${noms.slice(0, -1).join(', ')} et ${noms[noms.length - 1]}` : noms.join(''));
      const nomsDe = (S) => S.map((x) => x.nom.replace(/ \(.*\)$/, ''));
      let k = -1; L.forEach((x, i) => { if (x.quizCours && !x.culture && x.classes.includes(C.id)) k = i; });
      const ajoute = [];
      if (sav.length + prol.length >= 2) {
        const cle = `cult-${C.id}-${partie}`;
        QUIZ[cle] = [...sav.flatMap((x) => diapoQuestions(x)), ...prol.flatMap((e) => QUIZ[e.quizCulture])];
        NOTION_QUIZ[cle] = 'Culture : les écrivains';
        const n = Math.min(12, QUIZ[cle].length);
        ajoute.push({
          jeu: `${C.id}-cult-${partie}`, quiz: cle, n, classes: [C.id], quizCours: true, culture: true,
          titre: 'Quiz de culture : les écrivains de ce niveau',
          consigne: `<strong>Quiz de culture</strong> : ${n} questions tirées au hasard parmi celles des diaporamas de ce niveau (${esc(liste(nomsDe(sav)))}). Si tu as un doute, revois d'abord les diaporamas (bouton 🎬). Si tu te trompes, tu as droit à un deuxième essai. Chaque bonne réponse du premier coup vaut 1 point.`,
        });
      }
      if (avant.length && sav.length) {
        const tous = [...avant, ...sav];
        const cle = `cumul-${C.id}-${partie}`;
        QUIZ[cle] = tous.flatMap((x) => diapoQuestions(x));
        NOTION_QUIZ[cle] = 'Culture : tous les écrivains';
        const n = Math.min(15, QUIZ[cle].length);
        ajoute.push({
          jeu: `${C.id}-cumul-${partie}`, quiz: cle, n, classes: [C.id], quizCours: true, culture: true,
          titre: `Quiz de culture cumulatif : tous les écrivains depuis le ${CLASSES[0].nom}`,
          consigne: `<strong>Quiz de culture cumulatif</strong> : ${n} questions tirées au hasard parmi celles de tous les diaporamas, depuis le ${esc(CLASSES[0].nom)} jusqu'à ce niveau (${esc(liste(nomsDe(tous)))}). Ce que tu as appris les années d'avant compte aussi ! Si tu te trompes, tu as droit à un deuxième essai. Chaque bonne réponse du premier coup vaut 1 point.`,
        });
      }
      if (ajoute.length) { if (k >= 0) L.splice(k + 1, 0, ...ajoute); else L.push(...ajoute); }
      avant.push(...sav);
    });
  });
})();
/* l'étiquette au-dessus de la question : « Question sur le diaporama » plutôt que « Question de cours » */
const diapoQuestionsQuiz0 = questionsQuiz;
questionsQuiz = function (cle, n) {
  const L = diapoQuestionsQuiz0(cle, n);
  if (String(cle).startsWith('sav-')) L.forEach((q) => { q.enonce = q.enonce.replace('>Question de cours<', '>Question sur le diaporama<'); });
  if (/^(cult|cumul)-/.test(String(cle))) L.forEach((q) => { q.enonce = q.enonce.replace('>Question de cours<', '>Question de culture<'); });
  return L;
};
/* la case de l'accueil : 🎬 Diaporama (le film), 🏗 la réalisation (le 2e film), puis ❓ Questions :
   les questions portent sur les deux films, donc elles viennent en dernier (3 déc. 2026) */
function diapoCaseAccueil(e, partie, k) {
  const s = diapoSavant(e.savant) || {};
  const img = s.portrait && s.portrait.src ? `<img src="${esc(s.portrait.src)}" alt="" loading="lazy" />` : '<span class="sav-clap">🎬</span>';
  return `<div class="home-savant">${img}
    <div class="sav-corps"><span class="sav-titre">🎬 Diaporama : <strong>${esc(s.nom || '')}</strong></span><span class="sav-sous">${txItal(e.titre)}</span>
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
    : `<p>Découvre la vie d'un écrivain de ce niveau : <strong>${esc(s.nom)}</strong>. Regarde son diaporama, puis réponds à quelques questions !</p><button type="button" class="sav-voir">🎬 Voir le diaporama</button>`;
  box.querySelector('button').addEventListener('click', () => diapoLance(s, { depuis: 'parcours' }));
  const btns = document.querySelector('#results-panel .results-buttons');
  btns.parentNode.insertBefore(box, btns);
};
dessinePortail();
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
    <p class="modal-hint ins-note">Le compte est commun à MNEMOTEXTES, MNEMOGRAM, MNEMOMATHS, MNEMOSCIENCES et MNEMART : la même adresse e-mail et le même mot de passe servent partout.</p>`;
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
   MNEMOTEXTES — RÉCITER AU MICRO (sur le modèle des tables de MNEMOMATHS)
   Trois moments :
     👂 J'écoute           la voix lit le texte, chaque ligne s'allume ;
     🗣 Je répète           la voix dit une ligne, l'enfant la répète au micro ;
     🎤 Je récite tout seul le texte est caché ; l'enfant le dit. À la première erreur, la voix l'arrête, redit la bonne
                            ligne, et il la répète avant de continuer. Il peut dire une ou plusieurs lignes d'un souffle.
   La reconnaissance vocale est celle du navigateur (Chrome, Edge, Safari, Samsung Internet ; pas Firefox) : l'application n'enregistre pas la voix. Elle est indulgente :
   il suffit que l'essentiel des mots de la ligne soit reconnu (les mots anciens, « nenni », « pécore », sont mal
   compris par la machine) ; quand elle n'a rien entendu, elle réécoute sans compter de faute.
   À la fin de « Je récite tout seul », le score (lignes justes du premier coup) entre dans le bilan.
   ============================================================ */
const RE = { e: null, T: null, lignes: [], mode: null, jeton: 0, rec: null, etats: [], aide: false };
const RE_RECO = window.SpeechRecognition || window.webkitSpeechRecognition || null;
const reMots = (s) => String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[’']/g, ' ').replace(/[^a-z0-9\s-]/g, ' ').replace(/-/g, ' ').split(/\s+/).filter(Boolean);
/* la part des mots attendus retrouvés dans le même ordre (plus longue sous-suite commune) */
function reScore(attendu, entendu) {
  const a = reMots(attendu), b = reMots(entendu);
  if (!a.length) return 1;
  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i += 1) for (let j = 1; j <= b.length; j += 1) L[i][j] = a[i - 1] === b[j - 1] ? L[i - 1][j - 1] + 1 : Math.max(L[i - 1][j], L[i][j - 1]);
  return L[a.length][b.length] / a.length;
}
const reAttends = (ms) => new Promise((ok) => setTimeout(ok, ms));
function reDis(texte) {
  return new Promise((ok) => {
    if (!('speechSynthesis' in window)) { ok(); return; }
    speechSynthesis.cancel();
    const v = pickFrenchVoice(RE.T && RE.T.voix === 'femme' ? 'femme' : 'homme');
    const u = new SpeechSynthesisUtterance(fixPronunciation(String(texte).replace(/[«»—]/g, ' '), v));
    u.lang = 'fr-FR'; if (v) u.voice = v;
    u.volume = Math.max(2, volumeLevel || 3) / 5; u.rate = 0.9; u.pitch = 1;
    let fini = false; const fin = () => { if (!fini) { fini = true; ok(); } };
    u.onend = fin; u.onerror = fin; setTimeout(fin, 1200 + texte.length * 110);
    speechSynthesis.speak(u);
  });
}
function reMessage(t, genre) { const m = $('re-message'); if (m) { m.innerHTML = t || ''; m.className = `to-message${genre ? ` ${genre}` : ''}`; } }
function reEntendu(t) { const m = $('re-entendu'); if (m) m.textContent = t ? `J'ai entendu : « ${t} »` : ''; }
function reMicro(on) { const m = $('re-micro'); if (m) { m.classList.toggle('on', !!on); m.textContent = on ? '🎤 Je t\'écoute…' : ''; } }
function reArrete() {
  RE.jeton += 1; RE.mode = null;
  try { RE.rec && RE.rec.abort(); } catch (e) {}
  RE.rec = null;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  reMicro(false);
  document.querySelectorAll('#re-panneau .to-mode').forEach((b) => b.classList.remove('on'));
}
/* le texte : une ligne par vers ; les lignes vides séparent les strophes */
function reDessine(cache) {
  const ol = $('re-lignes'); if (!ol) return;
  let k = -1;
  ol.innerHTML = RE.T.texte.split('\n').map((l) => {
    if (!l.trim()) return '<li class="re-blanc"></li>';
    k += 1;
    const debut = l.split(/\s+/).slice(0, 2).join(' ');
    return `<li data-i="${k}" class="re-ligne${RE.etats[k] ? ` ${RE.etats[k]}` : ''}"><span class="re-plein">${l}</span><span class="re-masque">${RE.aide ? `${debut} …` : '…'}</span></li>`;
  }).join('');
  ol.classList.toggle('cache', !!cache);
}
function reLigne(i, etat) {
  const li = document.querySelector(`#re-lignes li[data-i="${i}"]`); if (!li) return;
  if (etat === 'courante') { document.querySelectorAll('#re-lignes li.courante').forEach((x) => x.classList.remove('courante')); li.classList.add('courante'); li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  else { li.classList.remove('courante'); li.classList.remove('juste', 'faux', 'aide'); li.classList.add(etat); RE.etats[i] = etat; }
}
/* écouter une fois au micro : { texte, alternatives } ou { erreur } */
function reEcouteUneFois(jeton) {
  return new Promise((ok) => {
    if (!RE_RECO) { ok({ erreur: 'absent' }); return; }
    const r = new RE_RECO();
    r.lang = 'fr-FR'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    RE.rec = r;
    let alts = [], fini = false, dernier = '';
    const fin = (x) => { if (fini) return; fini = true; reMicro(false); ok(x); };
    r.onresult = (ev) => {
      dernier = [...ev.results].map((res) => res[0].transcript).join(' ');
      reEntendu(dernier);
      const res = ev.results[ev.results.length - 1];
      if (res.isFinal) alts = [...res].map((a) => a.transcript);
    };
    r.onerror = (ev) => fin({ erreur: ev.error || 'erreur' });
    r.onend = () => fin(alts.length ? { texte: alts[0], alternatives: alts } : dernier ? { texte: dernier, alternatives: [dernier] } : { erreur: 'no-speech' });
    try { r.start(); reMicro(true); } catch (e) { fin({ erreur: 'start' }); }
    setTimeout(() => { if (!fini && jeton === RE.jeton) { try { r.stop(); } catch (e) {} } }, 14000);
  });
}
const RE_ERREURS = {
  'not-allowed': 'Le micro n\'est pas autorisé. Autorise-le dans le navigateur (le petit cadenas à côté de l\'adresse), puis recommence.',
  'service-not-allowed': 'Le micro n\'est pas autorisé dans ce navigateur. Essaie avec Chrome, Edge ou Safari.',
  absent: 'Ce navigateur ne sait pas écouter. Pour réciter au micro, ouvre le site avec <strong>Chrome</strong> ou <strong>Edge</strong> (ou <strong>Safari</strong> sur Mac, iPhone et iPad, avec la dictée activée). Firefox ne sait pas écouter. Tu peux quand même écouter le texte (👂).',
  'audio-capture': 'Je ne trouve pas de micro sur cet appareil.',
  network: 'La reconnaissance vocale ne répond plus (elle passe par internet). Vérifie la connexion, puis recommence.',
};
/* écoute, en réessayant quand le navigateur n'a rien entendu ; renvoie null si on arrête */
async function reEcoute(j) {
  for (let essai = 0; essai < 6; essai += 1) {
    if (j !== RE.jeton) return null;
    const r = await reEcouteUneFois(j);
    if (j !== RE.jeton) return null;
    if (!r.erreur) return r;
    if (['no-speech', 'aborted'].includes(r.erreur)) { if (essai === 2) reMessage('Je n\'entends rien. Parle bien fort, près de l\'appareil.'); continue; }
    if (r.erreur === 'network' && essai < 2) { await reAttends(600); continue; }
    reMessage(RE_ERREURS[r.erreur] || 'Le micro s\'est arrêté. Appuie de nouveau sur le bouton pour recommencer.', 'erreur');
    reArrete(); return null;
  }
  reMessage('Je n\'entends toujours rien. Appuie de nouveau sur le bouton quand tu es prêt.', 'erreur'); reArrete(); return null;
}
const reMeilleur = (attendu, r) => Math.max(...(r.alternatives || [r.texte]).map((t) => reScore(attendu, t)));

/* 👂 J'écoute */
async function reEcouteTexte() {
  reArrete(); RE.mode = 'ecoute'; const j = RE.jeton;
  document.querySelector('#re-panneau .to-mode[data-mode="ecoute"]').classList.add('on');
  RE.etats = []; reDessine(false); reMessage('Écoute bien, et suis le texte des yeux.'); reEntendu('');
  await reDis(`${RE.T.titre}, de ${RE.T.auteur}.`);
  for (let i = 0; i < RE.lignes.length; i += 1) {
    if (j !== RE.jeton) return;
    reLigne(i, 'courante'); await reDis(RE.lignes[i]); await reAttends(250);
  }
  if (j === RE.jeton) { document.querySelectorAll('#re-lignes li.courante').forEach((x) => x.classList.remove('courante')); reMessage('Maintenant, à toi : 🗣 <strong>je répète</strong> chaque ligne après la voix.', 'ok'); RE.mode = null; document.querySelectorAll('#re-panneau .to-mode').forEach((b) => b.classList.remove('on')); }
}
/* 🗣 Je répète */
async function reRepete() {
  reArrete(); RE.mode = 'repete'; const j = RE.jeton;
  document.querySelector('#re-panneau .to-mode[data-mode="repete"]').classList.add('on');
  RE.etats = []; reDessine(false); reEntendu('');
  if (!RE_RECO) { reMessage(RE_ERREURS.absent, 'erreur'); reArrete(); return; }
  reMessage('Écoute la ligne, puis répète-la.');
  for (let i = 0; i < RE.lignes.length; i += 1) {
    reLigne(i, 'courante');
    let reussi = false;
    for (let essai = 0; essai < 2 && !reussi; essai += 1) {
      if (j !== RE.jeton) return;
      await reDis(RE.lignes[i]);
      const r = await reEcoute(j); if (!r) return;
      if (reMeilleur(RE.lignes[i], r) >= 0.6) { reussi = true; reLigne(i, essai ? 'aide' : 'juste'); reMessage(pick(['Bien !', 'Très bien !', 'Parfait !', 'Bravo !']), 'ok'); }
      else if (essai === 0) reMessage('Presque ! Écoute encore une fois.');
    }
    if (!reussi) { reLigne(i, 'faux'); reMessage('On continue ; tu la retravailleras.'); }
  }
  if (j === RE.jeton) { reMessage('Tu as répété tout le texte ! Quand tu te sens prêt : 🎤 <strong>je récite tout seul</strong>.', 'ok'); RE.mode = null; document.querySelectorAll('#re-panneau .to-mode').forEach((b) => b.classList.remove('on')); }
}
/* 🎤 Je récite tout seul */
async function reRecite() {
  reArrete(); RE.mode = 'recite'; const j = RE.jeton;
  document.querySelector('#re-panneau .to-mode[data-mode="recite"]').classList.add('on');
  RE.etats = []; reDessine(true); reEntendu('');
  if (!RE_RECO) { reMessage(RE_ERREURS.absent, 'erreur'); reArrete(); return; }
  reMessage('À toi ! Récite le texte. Tu peux dire une ligne, ou plusieurs d\'un seul souffle.');
  await reDis('À toi ! Récite le texte.');
  let i = 0, justes = 0;
  while (i < RE.lignes.length) {
    if (j !== RE.jeton) return;
    reLigne(i, 'courante');
    const r = await reEcoute(j); if (!r) return;
    /* une ou plusieurs lignes d'un souffle : on garde le plus grand nombre de lignes bien dites */
    let k = 0;
    for (let n = Math.min(4, RE.lignes.length - i); n >= 1; n -= 1) {
      if (reMeilleur(RE.lignes.slice(i, i + n).join(' '), r) >= 0.7) { k = n; break; }
    }
    if (k) { for (let x = 0; x < k; x += 1) { reLigne(i + x, 'juste'); justes += 1; } i += k; reMessage('Continue !', 'ok'); continue; }
    /* une erreur : la voix arrête, redit la bonne ligne, et l'enfant la répète */
    reLigne(i, 'courante');
    reMessage(`Attention ! La bonne ligne, c'est : <strong>${RE.lignes[i]}</strong>. Répète-la.`, 'erreur');
    document.querySelector(`#re-lignes li[data-i="${i}"]`)?.classList.add('montre');
    await reDis(`Attention. Écoute : ${RE.lignes[i]}. Répète.`);
    const r2 = await reEcoute(j); if (!r2) return;
    reLigne(i, reMeilleur(RE.lignes[i], r2) >= 0.6 ? 'aide' : 'faux');
    i += 1;
    reMessage('Bien. Continue la suite.');
  }
  if (j !== RE.jeton) return;
  RE.mode = null; document.querySelectorAll('#re-panneau .to-mode').forEach((b) => b.classList.remove('on'));
  const n = RE.lignes.length, pct = Math.round((justes / n) * 100);
  const bravo = justes === n ? 'Tu sais ce texte par cœur, sans une seule erreur ! Bravo !' : pct >= 80 ? 'Très bien : tu le sais presque par cœur. Encore une fois, et ce sera parfait.' : 'C\'est un bon début. Réécoute le texte, répète-le, puis réessaie.';
  reMessage(`<strong>${justes} lignes sur ${n}</strong> justes du premier coup. ${bravo}`, 'ok');
  await reDis(`${justes} lignes sur ${n}. ${bravo}`);
  /* le score entre dans le bilan, comme un exercice */
  lastResult = { jeu: RE.e.titreComplet || RE.e.titre, exercice: RE.e.jeu, score: justes, total: n, erreurs: [], parNotion: { 'Réciter par cœur': { c: justes, p: n - justes } }, date: new Date().toISOString() };
  try { saveScore(lastResult); } catch (e) {}
}
function ouvreRecitation(e) {
  RE.e = e; RE.T = RECITATIONS[e.recite]; if (!RE.T) return;
  RE.lignes = RE.T.texte.split('\n').filter((l) => l.trim());
  if (!$('re-panneau')) {
    const d = document.createElement('div');
    d.id = 're-panneau'; d.className = 'to-panneau hidden'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = `<div class="to-carte re-carte">
      <button type="button" class="to-ferme" aria-label="Fermer">✕</button>
      <h2 id="re-titre"></h2><p id="re-auteur" class="re-auteur"></p>
      <div class="to-modes">
        <button type="button" class="to-mode" data-mode="ecoute">👂 J'écoute</button>
        <button type="button" class="to-mode" data-mode="repete">🗣 Je répète</button>
        <button type="button" class="to-mode" data-mode="recite">🎤 Je récite tout seul</button>
      </div>
      <label class="re-aide"><input type="checkbox" id="re-aide" /> Dans « Je récite », montrer le début de chaque ligne</label>
      <div class="to-tableau re-tableau"><ol id="re-lignes" class="re-lignes"></ol></div>
      <p id="re-micro" class="to-micro"></p>
      <p id="re-message" class="to-message"></p>
      <p id="re-entendu" class="to-entendu"></p>
    </div>`;
    document.body.appendChild(d);
    d.querySelector('.to-ferme').addEventListener('click', fermeRecitation);
    d.querySelector('#re-aide').addEventListener('change', (ev) => { RE.aide = ev.target.checked; const c = $('re-lignes').classList.contains('cache'); reDessine(c); });
    d.addEventListener('click', (ev) => {
      const m = ev.target.closest('[data-mode]'); if (!m) return;
      const md = m.dataset.mode;
      if (RE.mode === md) { reArrete(); reMessage(''); return; }   /* un deuxième appui arrête */
      ({ ecoute: reEcouteTexte, repete: reRepete, recite: reRecite })[md]();
    });
  }
  reArrete(); RE.etats = [];
  $('re-titre').textContent = RE.T.titre;
  $('re-auteur').textContent = `${RE.T.auteur}, ${RE.T.source}`;
  reDessine(false);
  reMessage('Commence par 👂 <strong>j\'écoute</strong>, puis 🗣 <strong>je répète</strong>, et enfin 🎤 <strong>je récite tout seul</strong>.'); reEntendu('');
  $('re-panneau').classList.remove('hidden');
  document.body.classList.add('to-ouvert');
}
function fermeRecitation() { reArrete(); $('re-panneau')?.classList.add('hidden'); document.body.classList.remove('to-ouvert'); }
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && $('re-panneau') && !$('re-panneau').classList.contains('hidden')) fermeRecitation(); });
/* le bouton « Démarrer » d'un texte à réciter ouvre ce panneau : voir startGame (h-moteur). */
/* ============================================================
   MNEMOTEXTES v24 — JOUER UNE SCÈNE DE THÉÂTRE (demande de Stéphane, 15 déc. 2026)
   Dans « Dire et réciter », les scènes de théâtre à plusieurs personnages : le joueur choisit son rôle
   (« Tu veux jouer Géronte ou Scapin ? »). La voix joue les autres personnages ; lui dit ses répliques au micro.
   Deux façons de jouer : avec le texte sous les yeux, puis « de mémoire » (ses répliques sont cachées) ; s'il se trompe
   ou s'il oublie, la voix lui souffle la réplique, comme un souffleur, et il la redit.
   Les répliques longues sont découpées en morceaux d'une ou deux phrases, qu'on dit l'un après l'autre.
   Les scènes viennent des textes de « Lire et comprendre » (mêmes extraits).
   ============================================================ */
const SC = { T: null, R: [], role: null, cache: false, sexe: {}, ton: {} };
/* les personnages féminins (les autres ont une voix d'homme) */
const SC_FEMMES = /^(MARTINE|TOINETTE|BLANCHE|KIKI-LA-DOUCETTE|MADAME|CHIMÈNE|LA REINE|DORINE|NICOLE|ROXANE|ELLE)/;
const scNom = (p) => p.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/\bDe\b/g, 'de').replace(/\bLa\b(?=-)/g, 'la');
/* les répliques d'une scène : [{ p: personnage, html: pour l'écran, t: ce qui se dit (sans didascalies) }] */
function scRepliques(T) {
  const R = [], intro = [];
  const sans = (h) => lxSansBalises(String(h).replace(/<em>[\s\S]*?<\/em>/g, ' ')).replace(/\s+/g, ' ').trim();
  if (lxTheatreVers(T)) {
    let cur = null;
    T.texte.split('\n').forEach((l) => {
      const s = l.trim();
      if (!s) return;
      const m = s.match(LX_NOM);
      if (m) { cur = { p: m[1].trim(), vers: [] }; R.push(cur); return; }
      if (!cur) { intro.push(s); return; }
      if (lxEmSeul(s)) { cur.vers.push(s); return; }
      cur.vers.push(s);
    });
    R.forEach((r) => { r.html = r.vers.join('<br>'); r.t = r.vers.filter((v) => !lxEmSeul(v)).map(sans).join(' '); });
  } else {
    T.texte.split('\n').forEach((l) => {
      const s = l.trim();
      if (!s) return;
      const m = s.match(LX_REPLIQUE);
      if (!m) { if (!R.length) intro.push(s); else R[R.length - 1].html += ` ${s}`; return; }
      R.push({ p: m[1].trim(), html: `${m[2] ? m[2].replace(/^,\s*/, '') + ' ' : ''}${m[4]}` });
    });
    R.forEach((r) => { r.t = sans(r.html); });
  }
  /* un même personnage peut être nommé de deux façons (« MAÎTRE DE PHILOSOPHIE », « LE MAÎTRE DE PHILOSOPHIE ») */
  const cle = (p) => p.replace(/^(LE|LA|LES)\s+|^L['’]\s*/, '');
  const premier = {};
  R.forEach((r) => { const k = cle(r.p); if (!premier[k]) premier[k] = r.p; r.p = premier[k]; });
  return { R: R.filter((r) => r.t.replace(/[\s.,;:!?…«»—-]/g, '')), intro: intro.map((x) => lxSansBalises(x)).join(' ') };
}
const scRoles = (R) => [...new Set(R.map((r) => r.p))];
/* une réplique longue : des morceaux d'une ou deux phrases (vingt mots au plus, si possible) */
function scMorceaux(t) {
  const P = (t.match(/[^.!?…]+[.!?…]+[»"]?\s*|[^.!?…]+$/g) || [t]).map((x) => x.trim()).filter(Boolean);
  const out = [];
  P.forEach((p) => {
    const d = out[out.length - 1];
    if (d && (d.split(/\s+/).length + p.split(/\s+/).length <= 14)) out[out.length - 1] = `${d} ${p}`; else out.push(p);
  });
  return out;
}
/* la voix d'un personnage : homme ou femme, et une hauteur un peu différente pour chacun (deux hommes ne se confondent pas) */
function scDit(texte, p) {
  return new Promise((ok) => {
    if (!('speechSynthesis' in window) || !volumeLevel) { setTimeout(ok, Math.max(900, String(texte).split(/\s+/).length * 330)); return; }
    speechSynthesis.cancel();
    const v = pickFrenchVoice(p ? (SC_FEMMES.test(p) ? 'femme' : 'homme') : 'femme');
    const u = new SpeechSynthesisUtterance(fixPronunciation(lisibleParLaVoix(String(texte)), v));
    u.lang = 'fr-FR'; if (v) u.voice = v;
    u.volume = Math.max(2, volumeLevel || 3) / 5; u.rate = 0.95; u.pitch = p ? (SC.ton[p] || 1) : 1;
    let fini = false; const fin = () => { if (!fini) { fini = true; ok(); } };
    u.onend = fin; u.onerror = fin; setTimeout(fin, 1500 + texte.length * 110);
    speechSynthesis.speak(u);
  });
}
function scMessage(t, genre) { const m = $('sc-message'); if (m) { m.innerHTML = t || ''; m.className = `to-message${genre ? ` ${genre}` : ''}`; } }
function scDessine() {
  const ol = $('sc-lignes'); if (!ol) return;
  ol.innerHTML = SC.R.map((r, i) => {
    const moi = SC.role && r.p === SC.role;
    return `<li data-i="${i}" class="sc-rep${moi ? ' moi' : ''}${moi && SC.cache ? ' cache' : ''}"><span class="sc-p">${scNom(r.p)}${moi ? ' <small>(toi)</small>' : ''}</span>`
      + `<span class="sc-t re-plein">${r.html}</span><span class="re-masque">…</span></li>`;
  }).join('');
}
function scCourante(i, etat) {
  const li = document.querySelector(`#sc-lignes li[data-i="${i}"]`); if (!li) return;
  if (etat === 'courante') {
    document.querySelectorAll('#sc-lignes li.courante').forEach((x) => x.classList.remove('courante'));
    li.classList.add('courante'); li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  } else { li.classList.remove('juste', 'faux', 'aide'); li.classList.add(etat); if (etat !== 'faux') li.classList.remove('cache'); }
}
function scArrete() { reArrete(); document.querySelectorAll('#sc-panneau .sc-role, #sc-panneau .to-mode').forEach((b) => b.classList.remove('on')); }
/* 👂 écouter toute la scène */
async function scEcoute() {
  scArrete(); RE.mode = 'sc-ecoute'; const j = RE.jeton;
  document.querySelector('#sc-panneau .to-mode[data-mode="ecoute"]').classList.add('on');
  const memo = SC.role; SC.role = null; scDessine(); SC.role = memo;
  scMessage('Écoute la scène, et suis le texte des yeux.');
  for (let i = 0; i < SC.R.length; i += 1) {
    if (j !== RE.jeton) return;
    scCourante(i, 'courante'); await scDit(SC.R[i].t, SC.R[i].p); await reAttends(250);
  }
  if (j === RE.jeton) { scArrete(); scMessage('Maintenant, choisis ton rôle.', 'ok'); }
}
/* 🎭 jouer un rôle */
async function scJoue(role) {
  scArrete(); RE.mode = 'sc-joue'; const j = RE.jeton;
  SC.role = role; RE.etats = [];
  document.querySelector(`#sc-panneau .sc-role[data-role="${CSS.escape(role)}"]`)?.classList.add('on');
  scDessine();
  if (!RE_RECO) { scMessage(RE_ERREURS.absent, 'erreur'); scArrete(); return; }
  scMessage(`Tu joues <strong>${scNom(role)}</strong>. La voix fait les autres personnages ; dis tes répliques quand ton nom s'allume.`);
  await scDit(`Tu joues ${scNom(role)}. À toi de jouer !`);
  let justes = 0, total = 0;
  for (let i = 0; i < SC.R.length; i += 1) {
    if (j !== RE.jeton) return;
    const r = SC.R[i];
    scCourante(i, 'courante');
    if (r.p !== role) { await scDit(r.t, r.p); await reAttends(200); continue; }
    /* ta réplique : morceau par morceau ; on peut en dire plusieurs d'un souffle */
    const M = scMorceaux(r.t);
    let k = 0, sansFaute = true;
    while (k < M.length) {
      if (j !== RE.jeton) return;
      scMessage(SC.cache ? 'À toi ! (de mémoire)' : 'À toi ! Dis ta réplique.');
      const e = await reEcoute(j); if (!e) return;
      let n = 0;
      for (let x = Math.min(4, M.length - k); x >= 1; x -= 1) if (reMeilleur(M.slice(k, k + x).join(' '), e) >= 0.6) { n = x; break; }
      if (n) { k += n; total += n; if (sansFaute) justes += n; continue; }
      /* une erreur ou un oubli : la voix souffle le morceau, et on le redit */
      sansFaute = false;
      document.querySelector(`#sc-lignes li[data-i="${i}"]`)?.classList.remove('cache');
      scMessage(`On te souffle : <strong>${M[k]}</strong> Redis-le.`, 'erreur');
      await scDit(`Je te souffle : ${M[k]}`);
      const e2 = await reEcoute(j); if (!e2) return;
      total += 1; k += 1;
      if (reMeilleur(M[k - 1], e2) < 0.6) scMessage('On continue.');
    }
    scCourante(i, sansFaute ? 'juste' : 'aide');
    scMessage(pick(['Bien joué !', 'Très bien !', 'Parfait !', 'Bravo !']), 'ok');
  }
  if (j !== RE.jeton) return;
  scArrete();
  const pct = total ? Math.round((justes / total) * 100) : 0;
  const bravo = justes === total ? 'Tu as joué ton rôle sans une seule erreur ! Bravo, quel comédien !' : pct >= 80 ? 'Très bien joué ! Encore une fois, et ce sera parfait.' : 'C\'est un bon début. Rejoue la scène pour mieux connaître ton rôle.';
  scMessage(`<strong>${justes} morceaux de répliques sur ${total}</strong> dits du premier coup. ${bravo}${SC.cache ? '' : ' Pour aller plus loin, coche « de mémoire ».'}`, 'ok');
  await scDit(`${justes} sur ${total}. ${bravo}`);
  if (SC.cache) {   /* « de mémoire » : le score entre dans le bilan, comme une récitation */
    lastResult = { jeu: RE.e.titreComplet || RE.e.titre, exercice: RE.e.jeu, score: justes, total, erreurs: [], parNotion: { 'Jouer une scène de théâtre': { c: justes, p: total - justes } }, date: new Date().toISOString() };
    try { saveScore(lastResult); } catch (e) {}
  }
}
function scTrouve(id) {
  for (const n of Object.keys(LECTURES)) for (const g of Object.keys(LECTURES[n])) { const T = LECTURES[n][g].find((x) => x.id === id); if (T) return T; }
  return null;
}
function ouvreScene(e) {
  RE.e = e;
  const T = scTrouve(String(e.recite).replace(/^scene:/, '')); if (!T) return;
  SC.T = T; const { R, intro } = scRepliques(T); SC.R = R; SC.role = null;
  scRoles(R).forEach((p, i) => { SC.ton[p] = [1, 0.82, 1.18, 0.92, 1.08][i % 5]; });
  if (!$('sc-panneau')) {
    const d = document.createElement('div');
    d.id = 'sc-panneau'; d.className = 'to-panneau hidden'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = `<div class="to-carte re-carte sc-carte">
      <button type="button" class="to-ferme" aria-label="Fermer">✕</button>
      <h2 id="sc-titre"></h2><p id="sc-auteur" class="re-auteur"></p>
      <p id="sc-intro" class="sc-intro"></p>
      <div class="to-modes"><button type="button" class="to-mode" data-mode="ecoute">👂 J'écoute la scène</button></div>
      <p class="sc-question">🎭 Quel rôle veux-tu jouer ?</p>
      <div id="sc-roles" class="to-modes sc-roles"></div>
      <label class="re-aide"><input type="checkbox" id="sc-cache" /> De mémoire : cacher mes répliques</label>
      <div class="to-tableau re-tableau"><ol id="sc-lignes" class="re-lignes sc-lignes"></ol></div>
      <p id="sc-micro" class="to-micro"></p>
      <p id="sc-message" class="to-message"></p>
      <p id="sc-entendu" class="to-entendu"></p>
    </div>`;
    document.body.appendChild(d);
    d.querySelector('.to-ferme').addEventListener('click', fermeScene);
    d.querySelector('#sc-cache').addEventListener('change', (ev) => { SC.cache = ev.target.checked; if (RE.mode !== 'sc-joue') scDessine(); });
    d.addEventListener('click', (ev) => {
      const r = ev.target.closest('[data-role]');
      if (r) { if (RE.mode === 'sc-joue' && SC.role === r.dataset.role) { scArrete(); scMessage(''); return; } scJoue(r.dataset.role); return; }
      const m = ev.target.closest('[data-mode="ecoute"]');
      if (m) { if (RE.mode === 'sc-ecoute') { scArrete(); scMessage(''); return; } scEcoute(); }
    });
  }
  scArrete();
  $('sc-titre').textContent = lxSansBalises(T.titre);
  $('sc-auteur').innerHTML = T.source;
  $('sc-intro').textContent = intro;
  $('sc-roles').innerHTML = scRoles(R).map((p) => `<button type="button" class="to-mode sc-role" data-role="${esc(p)}">Je joue ${scNom(p)}</button>`).join('');
  scDessine();
  const noms = scRoles(R).map(scNom);
  scMessage(`Écoute d'abord la scène, puis choisis ton rôle : ${noms.slice(0, -1).join(', ')} ou ${noms[noms.length - 1]} ? La voix jouera les autres personnages.`);
  $('sc-panneau').classList.remove('hidden');
  document.body.classList.add('to-ouvert');
}
function fermeScene() { scArrete(); $('sc-panneau')?.classList.add('hidden'); document.body.classList.remove('to-ouvert'); }
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && $('sc-panneau') && !$('sc-panneau').classList.contains('hidden')) fermeScene(); });
/* le micro et « J'ai entendu » s'affichent aussi dans le panneau de la scène */
reMicro = function (on) { ['re-micro', 'sc-micro'].forEach((id) => { const m = $(id); if (m) { m.classList.toggle('on', !!on); m.textContent = on ? '🎤 Je t\'écoute…' : ''; } }); };
reEntendu = function (t) { ['re-entendu', 'sc-entendu'].forEach((id) => { const m = $(id); if (m) m.textContent = t ? `J'ai entendu : « ${t} »` : ''; }); };
/* un exercice « scène » passe par ici, au lieu du panneau de récitation */
const ouvreRecitationSansScene = ouvreRecitation;
ouvreRecitation = function (e) { if (String(e.recite).startsWith('scene:')) { ouvreScene(e); return; } ouvreRecitationSansScene(e); };
/* ============================================================
   MNEMOTEXTES v9-v10 — APRÈS LES QUESTIONS : LA PAGE DU BILAN (demande de Stéphane, 9 déc. 2026)
   Une seule page : le bilan du texte, avec les notions de lecture en jaune, que la voix lit et qu'on peut réécouter.
   On insiste : ce bilan, il faut savoir le reformuler soi-même, avec ses mots. Pas d'enregistrement (trop compliqué),
   pas de « fin de l'histoire ». Puis le score habituel. La flèche ← revient du score au bilan.
   ============================================================ */
const BO = { page: 0, jeton: 0 };
const boImages = (T, de, n) => { const I = lxImages(T); return I.length ? Array.from({ length: Math.min(n, I.length) }, (x, k) => I[(de + k) % I.length]) : []; };
const boGalerie = (L) => (L.length ? `<div class="tx-galerie">${L.map((x) => lxFigure(x, 640, 'tx-illu tx-illu-page')).join('')}</div>` : '');
const boVoix = () => !!volumeLevel && 'speechSynthesis' in window;

function lxBilanFin() {
  $('tx-bilan')?.remove();
  $('results-panel').classList.remove('tx-mode');
  BO.page = 0;
  const T = LX_TEXTE;
  if (!currentGame || !currentGame.lecture || currentGame.ecriture || !T || !T.bilan) return;
  $('results-panel').insertAdjacentHTML('beforeend', '<section id="tx-bilan" class="tx-bilan"></section>');
  boPageBilan();
}

/* ---------- la page du bilan ----------
   v10 : la voix explique d'abord ce qu'on va faire (apprendre à rédiger le bilan d'un texte, à l'écrit ou à l'oral),
   puis lit le bilan ; quand elle dit « tu dois pouvoir le reformuler toi-même », le bilan se brouille.
   Un bouton le fait réapparaître ou disparaître, autant de fois qu'on veut, pour s'entraîner à le redire. */
const BO_INTRO = 'À partir de la lecture que tu viens de faire, tu vas apprendre à rédiger le bilan d\'un texte, à l\'écrit ou à l\'oral. Écoute bien ce bilan : les mots en jaune sont les mots-clés de la lecture, ceux que tu dois réutiliser.';
const BO_CONSIGNE = 'Ce bilan, tu dois pouvoir le reformuler toi-même, avec tes propres mots. Il disparaît : essaie de le redire à voix haute, ou de l\'écrire. Tu peux le faire réapparaître pour vérifier, puis le cacher de nouveau.';
function boCache(oui) {
  const b = document.querySelector('#tx-bilan .tx-bilan-texte'), bt = $('tx-bilan-cache');
  if (!b || !bt) return;
  b.classList.toggle('tx-cache', oui);
  bt.textContent = oui ? '👀 Faire réapparaître le bilan' : '🙈 Faire disparaître le bilan';
}
function boPageBilan() {
  const T = LX_TEXTE, el = $('tx-bilan');
  BO.page = 1; BO.jeton += 1;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  $('results-panel').classList.add('tx-mode');   /* on ne montre que le bilan */
  el.innerHTML = `${boGalerie(boImages(T, 0, 2))}
    <h2 class="tx-bilan-h">📋 Le bilan du texte</h2>
    <p class="tx-bilan-intro">À partir de la lecture que tu viens de faire, tu vas apprendre à <strong>rédiger le bilan d'un texte</strong>, à l'écrit ou à l'oral.
      Les <span class="tx-jaune">mots en jaune</span> sont les mots-clés de la lecture, ceux que tu dois réutiliser.</p>
    <p class="tx-bilan-texte">${T.bilan}</p>
    <div class="tx-bilan-boutons tx-centre">
      <button type="button" class="secondary-button" id="tx-bilan-ecoute">${boVoix() ? '🔊 Réécouter le bilan' : '📖 Relis le bilan'}</button>
      <button type="button" class="secondary-button" id="tx-bilan-cache">🙈 Faire disparaître le bilan</button></div>
    <p class="tx-bilan-consigne">💬 <strong>Ce bilan, tu dois pouvoir le reformuler toi-même</strong>, avec tes propres mots, en réutilisant les mots-clés en jaune.
      Fais-le disparaître, redis-le à voix haute (ou écris-le) en commençant par « Je vais vous présenter ce texte : … », puis fais-le réapparaître pour vérifier. Recommence jusqu'à le savoir.</p>
    <div class="tx-bilan-boutons tx-centre"><button type="button" class="primary-button tx-gros" id="tx-score">Voir mon score ➜</button></div>`;
  $('tx-bilan-ecoute').addEventListener('click', () => { BO.jeton += 1; boCache(false); lxDis(T.bilan); });
  $('tx-bilan-cache').addEventListener('click', () => { BO.jeton += 1; boCache(!document.querySelector('#tx-bilan .tx-bilan-texte').classList.contains('tx-cache')); });
  $('tx-score').addEventListener('click', boScore);
  window.scrollTo(0, 0);
  if (!boVoix()) return;
  const j = BO.jeton, encore = () => BO.page === 1 && j === BO.jeton;
  /* la consigne, puis le bilan, puis « tu dois pouvoir le reformuler » : à ce moment-là, le bilan disparaît */
  setTimeout(() => {
    if (!encore()) return;
    lxDis(BO_INTRO, 'femme', false, () => {
      if (!encore()) return;
      lxDis(T.bilan, 'femme', true, () => {
        if (!encore()) return;
        speak(BO_CONSIGNE, 'femme', 'phrase', true, () => { if (encore()) boCache(true); });
      });
    });
  }, 600);
}
/* ---------- le score habituel ---------- */
function boScore() {
  BO.page = 2; BO.jeton += 1;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  $('results-panel').classList.remove('tx-mode');
  $('tx-bilan').innerHTML = '';
  window.scrollTo(0, 0);
}
/* la flèche ← du bandeau : du score, revenir au bilan (renvoie true si elle l'a fait) */
function boRetour() {
  if (!$('tx-bilan') || BO.page !== 2 || $('results-panel').classList.contains('hidden')) return false;
  boPageBilan();
  return true;
}
