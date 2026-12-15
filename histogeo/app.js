/* ============================================================
   MNEMOHISTOGEO — programme de l'application
   L'histoire et la géographie à travers la mémoire, du CE1 à la 3e.
   Même ossature que MNEMOMATHS et MNEMOGRAM (bandeau, ambiances, comptes, scores, bilan).
   Les questions sont tirées de banques (une par exercice), et certaines sont fabriquées
   à chaque partie (cartes muettes, frise) : on ne rejoue jamais deux fois la même série.
   ============================================================ */
'use strict';

/* Numéro de version affiché à l'écran (bandeau du haut) : à augmenter à chaque modification.
   v1 (15 déc. 2026) : la première version, sur l'ossature de MNEMOSCIENCES. Deux parties, Histoire et Géographie,
   pour les quatre niveaux ; des documents de Wikimedia Commons, des cartes muettes dessinées à partir de Natural Earth,
   une frise chronologique, un bilan et un quiz de cours par page. Programmes : cycles 2 et 3 du BO n° 22 du
   28 mai 2026 (CE1 à 6e), cycle 4 en vigueur (5e à 3e).
   v2 : la voix ne lit plus « Ce temple » comme « centième temple » (les chiffres romains ne sont lus comme des
   siècles que devant « siècle », « millénaire », « République »…).
   v3 : la Maison carrée de Nîmes a une nouvelle image (l'ancienne ne s'affichait pas) ; les 95 images vérifiées une à une.
   v4 : une troisième partie, l'Enseignement moral et civique (EMC), du CE1 à la 3e (programme du BO du 13 juin 2024) :
   deux exercices, un bilan et un quiz de cours par page.
   v5 : la fiche du joueur ne s'ouvre plus toute seule ; s'il n'y en a pas encore ici, on reprend celle des autres
   applications de Mneméducation (même compte).
*/
const APP_VERSION = 'v10';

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
   MNEMOHISTOGEO : deux gentils, Maître Sablier (le temps) et Dame Boussole (l'espace) ; deux grincheux, Maître Anachronisme et Dame Fausse-Route.
   Trois sortes de messages par personnage :
   - « messages » : pour tout le monde (joueur sans compte) ;
   - « perso » : avec le prénom de l'enfant ({E}) ;
   - « famille » : avec un adulte de la fiche ({adulte} = « ton papa Marc », {Adulte} = « Ton papa Marc »,
     {fier} = fier / fière selon l'adulte).
   {rep} = la bonne réponse, dite en mots (« la fusion », « un mammifère »).
   ------------------------------------------------------------ */
const CHARACTERS = {
  fiole: {
    nom: 'Maître Sablier', camp: 'good', voix: 'homme',
    messages: [
      'Bravo ! C\'est bien {rep} !',
      'Magnifique ! Mon sablier s\'arrête de joie !',
      'Exactement ! {Rep}, tu l\'as trouvé !',
      'Quelle mémoire ! Je suis fier de toi.',
      'Parfait ! Tu as une mémoire d\'historien !',
    ],
    perso: [
      '{E}, c\'est parfait, tu as réussi !',
      '{E}, tu es un vrai historien !',
      'Bravo {E} ! C\'est bien {rep} !',
      'Bien vu, {E} ! Rien ne t\'échappe !',
    ],
    famille: [
      'Bravo {E} ! {Adulte} sera {fier} de toi !',
      '{Adulte} sera très {fier} de toi, {E} !',
    ],
  },
  loupe: {
    nom: 'Dame Boussole', camp: 'good', voix: 'femme',
    messages: [
      'Bravo ! C\'est bien {rep} !',
      'Formidable ! Tu deviens un vrai petit géographe !',
      'Oui ! {Rep} ! Tu as tout compris.',
      'Superbe ! Continue comme ça !',
      'Excellent ! Tu as le nord dans la tête !',
    ],
    perso: [
      '{E}, c\'est parfait, tu as réussi !',
      'Formidable, {E} ! C\'est bien {rep} !',
      '{E}, tu ne perds jamais le nord !',
      'Superbe, {E} ! Continue comme ça !',
    ],
    famille: [
      '{Adulte} sera très {fier} de toi, {E} !',
      'Bravo {E} ! Il faudra raconter ça à {adulte} !',
    ],
  },
  circuit: {
    nom: 'Maître Anachronisme', camp: 'bad', voix: 'homme',
    messages: [
      'Hum… Tu te trompes d\'époque ! Réfléchis encore et recommence.',
      'Dommage ! Ce n\'est pas la bonne réponse, mais je suis sûr que tu peux trouver.',
      'Pas tout à fait… Allez, encore un petit effort !',
      'Tss tss… Regarde bien le document, tu vas y arriver.',
    ],
    perso: [
      'Hum… Tu te trompes d\'époque, {E}. Réfléchis encore et recommence.',
      'Dommage, {E} ! Ce n\'est pas la bonne réponse, mais je suis sûr que tu peux trouver.',
      'Allez {E}, encore un petit effort !',
    ],
    famille: [
      'Pas tout à fait, {E}… {Adulte} sait que tu peux trouver !',
    ],
  },
  piste: {
    nom: 'Dame Fausse-Route', camp: 'bad', voix: 'femme',
    messages: [
      'Oh là là… Ce n\'est pas la bonne réponse. Recommence !',
      'Perdu ! Mais ne te décourage pas, essaie encore.',
      'Hmm… Relis bien la question, et réessaie.',
      'Dommage ! Courage, la bonne route n\'est pas loin.',
    ],
    perso: [
      'Oh là là, {E}… Ce n\'est pas la bonne réponse. Recommence !',
      'Perdu, {E} ! Mais ne te décourage pas, essaie encore.',
      'Courage {E}, la bonne route n\'est pas loin !',
    ],
    famille: [
      'Dommage, {E}… Mais {adulte} compte sur toi : essaie encore !',
    ],
  },
};

/* Dessins en SVG : un sorcier et une sorcière gentils, un sorcier et une sorcière grincheux.
   Sur leurs robes, des symboles scientifiques à la place des étoiles. */
function characterSvg(id) {
  const peauClaire = '#f6cfa8', peauPale = '#efe2cf';
  const signe = (x, y, t, s, c) => `<text x="${x}" y="${y}" font-family="Georgia,serif" font-weight="700" font-size="${s}" fill="${c}" text-anchor="middle">${t}</text>`;
  const atome = (x, y, r, c) => `<g fill="none" stroke="${c}" stroke-width="2.2"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}" transform="rotate(60 ${x} ${y})"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}" transform="rotate(-60 ${x} ${y})"/></g><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="${c}"/>`;
  const eclair = (x, y, s, c) => `<path d="M${x} ${y} l${-6 * s} ${12 * s} h${6 * s} l${-4 * s} ${12 * s} l${12 * s} ${-16 * s} h${-6 * s} l${4 * s} ${-8 * s} Z" fill="${c}"/>`;
  if (id === 'fiole') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Maître Sablier">
      <path d="M60 165 Q40 240 34 318 H186 Q180 240 160 165 Z" fill="#284b8f"/>
      <path d="M100 168 L110 318 H120 L114 168Z" fill="#1f3b72"/>
      ${signe(66, 258, 'H₂O', 20, '#f2c94c')}${atome(150, 230, 13, '#f2c94c')}${signe(144, 300, '°C', 20, '#f2c94c')}${signe(78, 306, 'O₂', 18, '#f2c94c')}
      <path d="M150 190 Q178 205 186 180" stroke="#284b8f" stroke-width="20" fill="none" stroke-linecap="round"/>
      <path d="M194 118 v30 L176 186 Q172 196 182 196 H214 Q224 196 220 186 L202 148 V118 Z" fill="#dff3f7" fill-opacity=".55" stroke="#e9f6f8" stroke-width="3" stroke-linejoin="round"/>
      <path d="M180 172 Q198 166 216 172 L220 186 Q224 194 214 194 H182 Q172 194 176 186 Z" fill="#5fd35f"/>
      <rect x="191" y="113" width="14" height="7" rx="2" fill="#b07a46"/>
      <circle cx="194" cy="182" r="3" fill="#e9f6f8"/><circle cx="204" cy="176" r="2.2" fill="#e9f6f8"/><circle cx="200" cy="104" r="3" fill="#bfeec0" opacity=".8"/><circle cx="206" cy="94" r="2.2" fill="#bfeec0" opacity=".7"/>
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
      ${atome(112, 66, 14, '#f2c94c')}
    </svg>`;
  }
  if (id === 'loupe') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Dame Boussole">
      <path d="M58 175 Q40 250 30 318 H190 Q180 250 162 175 Z" fill="#8a3f8f"/>
      <path d="M86 175 L110 230 L134 175Z" fill="#f2e6c9"/>
      <path d="M30 318 Q110 300 190 318" stroke="#f2c94c" stroke-width="5" fill="none"/>
      <path d="M56 274 q8 -22 22 -24 q-2 18 -22 24z M66 262 l-6 16" fill="#7ee07e" stroke="#f2c94c" stroke-width="1.5"/>
      ${signe(152, 280, '☼', 26, '#f2c94c')}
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
  if (id === 'circuit') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Maître Anachronisme">
      <path d="M62 165 Q44 240 36 318 H184 Q176 240 158 165 Z" fill="#23272d"/>
      <path d="M92 165 L110 200 L128 165Z" fill="#7a2e2e"/>
      <path d="M70 200 Q110 230 150 200 Q140 220 110 226 Q80 220 70 200Z" fill="#1a1d22"/>
      <path d="M150 210 Q120 222 100 214" stroke="#23272d" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M70 210 Q100 222 120 214" stroke="#2b3037" stroke-width="18" fill="none" stroke-linecap="round"/>
      <rect x="140" y="242" width="56" height="30" rx="4" fill="#c9a227" stroke="#7a5530" stroke-width="3"/><rect x="196" y="250" width="6" height="14" fill="#7a5530"/>
      ${signe(156, 264, '+', 18, '#23272d')}${signe(182, 264, '−', 18, '#23272d')}
      <path d="M150 242 Q140 226 126 232 M188 242 Q200 222 184 214" stroke="#9aa0a6" stroke-width="3" fill="none"/>
      ${eclair(132, 222, 1.1, '#ffe066')}${eclair(192, 200, 0.9, '#ffe066')}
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
      ${eclair(114, 56, 1, '#9aa0a6')}
    </svg>`;
  }
  /* piste */
  return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Dame Fausse-Route">
      <path d="M60 172 Q42 248 32 318 H188 Q178 248 160 172 Z" fill="#3f4a23"/>
      <path d="M88 172 L110 196 L132 172Z" fill="#2a3117"/>
      <path d="M32 318 Q110 304 188 318" stroke="#7a8a3f" stroke-width="5" fill="none"/>
      ${signe(70, 262, '?', 26, '#c9b46a')}${signe(148, 296, '≈', 22, '#c9b46a')}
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
try { const v = localStorage.getItem('mnemohistogeo-volume'); if (v !== null) volumeLevel = Number(v); } catch (e) {}
function refreshVolumeBars() {
  document.querySelectorAll('.volume-bar').forEach((b) => b.classList.toggle('on', Number(b.dataset.level) <= volumeLevel));
}
document.querySelectorAll('.volume-bar').forEach((b) => b.addEventListener('click', () => {
  const lvl = Number(b.dataset.level);
  volumeLevel = (lvl === volumeLevel) ? lvl - 1 : lvl;   /* un clic sur la dernière barre allumée baisse d'un cran (jusqu'à muet) */
  try { localStorage.setItem('mnemohistogeo-volume', String(volumeLevel)); } catch (e) {}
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
/* ATELIER DE PRONONCIATION COMMUN AUX TROIS APPLICATIONS (MNEMOGRAM, MNEMOMATHS, MNEMOHISTOGEO)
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
  /* MNEMOHISTOGEO : devant « plus, moins, fois, divisé, égale, et demi », on dit « disse », « sisse » (six plus quatre) */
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
  out = out.replace(/(?<![\p{L}])est-(il|elle|on|ils|elles)(?![\p{L}])/giu, 'è t$1');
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
   LA VOIX ET L'HISTOIRE
   La voix lit mal les chiffres romains, les abréviations et les dates en tiret : on les écrit en toutes lettres
   avant de la faire parler. « XVe siècle » → « quinzième siècle » ; « Louis XIV » → « Louis quatorze » ;
   « François Ier » → « François premier » ; « 52 av. J.-C. » → « 52 avant Jésus-Christ » ;
   « 1914-1918 » → « de 1914 à 1918 » (règle de Stéphane : pas de dates en tiret à l'oral).
   ------------------------------------------------------------ */
const ROMAINS = { I: 1, V: 5, X: 10, L: 50, C: 100, M: 1000 };
function romainVersNombre(r) {
  let n = 0;
  for (let i = 0; i < r.length; i += 1) { const v = ROMAINS[r[i]], w = ROMAINS[r[i + 1]] || 0; n += v < w ? -v : v; }
  return n;
}
const ORD_SPECIAUX = { 1: 'premier', 2: 'deuxième', 3: 'troisième', 4: 'quatrième', 5: 'cinquième', 9: 'neuvième' };
function ordinal(n) {
  if (ORD_SPECIAUX[n] && n !== 2) return ORD_SPECIAUX[n] === 'premier' ? 'premier' : ORD_SPECIAUX[n];
  if (n === 2) return 'deuxième';
  let m = enLettres(n);
  if (n % 10 === 1 && n > 1 && n !== 11 && n !== 71 && n !== 91) return `${m.replace(/ et un$/, ' et un').replace(/un$/, '')}unième`;
  m = m.replace(/cinq$/, 'cinqu').replace(/neuf$/, 'neuv').replace(/e$/, '').replace(/s$/, '');
  return `${m}ième`;
}
function voixHisto(t) {
  let s = String(t || '').replace(/<\/?(?:strong|em|b|i|u|span|mark|sup|sub|small)\b[^>]*>/gi, '').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/[  ]/g, ' ');
  s = s.replace(/\bav\. ?J\.-C\./g, 'avant Jésus-Christ').replace(/\bapr\. ?J\.-C\./g, 'après Jésus-Christ').replace(/\bJ\.-C\./g, 'Jésus-Christ');
  /* « 1914-1918 », « 1519–1522 » → « de 1914 à 1918 » (sauf si « de » ou « entre » précède déjà) */
  s = s.replace(/(\b(?:[Dd]e|[Ee]ntre)\s+)?(\d{3,4})\s?[-–]\s?(\d{2,4})\b/g, (m, avant, a, b) => (avant ? `${avant}${a} ${/entre/i.test(avant) ? 'et' : 'à'} ${b}` : `de ${a} à ${b}`));
  /* les siècles et les millénaires : « XVe », « IIIe millénaire », « Ier siècle » */
  /* v2 (Stéphane) : seulement devant « siècle », « millénaire », « République »… ; sinon « Ce temple » devenait
     « centième temple » et « Le Moyen Âge » « cinquantième Moyen Âge ». « XVe et XVIe siècles » : les deux. */
  const ordRomain = (m, r, suf) => { const n = romainVersNombre(r); return n === 1 ? (suf === 're' ? 'première' : 'premier') : ordinal(n); };
  s = s.replace(/\b((?:[IVXLC]+(?:er|re|e)\s*(?:et|ou|au|à|,|-|–)\s*)*[IVXLC]+(?:er|re|e))(?=\s+(?:siècles?|millénaires?|République|Empire|Reich|croisade|dynastie|arrondissement|congrès|concile)\b)/g,
    (groupe) => groupe.replace(/\b([IVXLC]+)(er|re|e)\b/g, ordRomain).replace(/\s*[-–]\s*/g, ' au '));
  s = s.replace(/\ban ([IVX]+)\b/g, (m, r) => `an ${enLettres(romainVersNombre(r))}`);
  s = s.replace(/\b([A-ZÉ][\p{L}-]+) Ier\b/gu, '$1 premier').replace(/\b([A-ZÉ][\p{L}-]+) Ire\b/gu, '$1 première');
  /* les rois, les reines, les papes : « Louis XIV », « Ramsès II » ; « François Ier » est déjà « premier » */
  s = s.replace(/\b([A-ZÉ][\p{L}-]+) ([IVX]{1,5})\b(?![\p{L}])/gu, (m, nom, r) => `${nom} ${enLettres(romainVersNombre(r))}`);
  s = s.replace(/\b(\d+) 000 000\b/g, '$1 millions').replace(/(\d) (?=\d{3}\b)/g, '$1');
  s = s.replace(/…/g, ' ').replace(/\?/g, ' ?').replace(/\s+/g, ' ').trim();
  return s;
}
/* le moteur, venu de MNEMOMATHS, appelle voixMaths : ici, c'est la voix de l'histoire */
const voixMaths = voixHisto;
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
   LE PORTAIL DES NIVEAUX (comme dans MNEMOGRAM et MNEMOSCIENCES)
   Quatre onglets, trois parties : Histoire, Géographie et Enseignement moral et civique (EMC, depuis la v4). Les exercices sont rangés dans PARCOURS par les fichiers
   de chaque niveau (hg-ce.js, hg-cm.js, hg-65.js, hg-43.js), dans l'ordre de la progression.
   Programmes suivis : cycles 2 et 3, BO n° 22 du 28 mai 2026 (CE1 à 6e) ; cycle 4 en vigueur (5e, 4e, 3e).
   ------------------------------------------------------------ */
const CLASSES = [
  { id: 'ce', nom: 'CE1 – CE2', cycle: 'cycle 2 · questionner le temps et l\'espace' },
  { id: 'cm', nom: 'CM1 – CM2', cycle: 'cycle 3 · histoire et géographie' },
  { id: '65', nom: '6e – 5e', cycle: 'fin du cycle 3, début du cycle 4' },
  { id: '43', nom: '4e – 3e', cycle: 'cycle 4 · vers le brevet' },
];
const PARTIES = ['histoire', 'geo', 'emc'];
const PARTIES_NOM = { histoire: 'Histoire', geo: 'Géographie', emc: 'Enseignement moral et civique' };
const regle = '<strong>Si tu te trompes, tu as droit à un deuxième essai.</strong> Chaque bonne réponse du premier coup vaut 1 point.';
const PARCOURS = { histoire: [], geo: [], emc: [] };
/* un exercice d'entraînement */
function exo(partie, cls, jeu, gen, titre, consigne, plus = {}) {
  PARCOURS[partie].push({ jeu: `${cls}-${jeu}`, gen, titre, classes: [cls], consigne: `${consigne} ${regle}`, ...plus });
}
/* le bilan (toutes les notions de la page, mélangées) et le quiz de cours, à la fin de chaque page */
function finDePage(partie, cls, nomPage) {
  const gens = PARCOURS[partie].filter((e) => e.classes.includes(cls) && e.gen).map((e) => e.gen);
  PARCOURS[partie].push({ jeu: `${cls}-bilan-${partie}`, mix: gens, n: 14, titre: `Tout ${nomPage}`, classes: [cls], bilan: true,
    consigne: `<strong>Bilan</strong> : tout ce que tu as appris ${nomPage.replace(/^sur /, 'sur ')}, mélangé. Quatorze questions, de plus en plus difficiles. ${regle}` });
  PARCOURS[partie].push({ jeu: `${cls}-quiz-${partie}`, quiz: `${cls}-${partie}`, n: 12, titre: `Quiz de cours : ${{ histoire: 'dates, personnages et mots de l\'histoire', geo: 'repères et mots de la géographie', emc: 'les valeurs, les symboles et les institutions' }[partie]}`, classes: [cls], quizCours: true,
    consigne: `<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi ce qu'il faut savoir par cœur (les dates, les personnages, les lieux, les mots du programme). Ce sont toujours les mêmes questions qui reviennent : rejoue jusqu'à toutes les connaître ! ${regle}` });
}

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
   MNEMOHISTOGEO — LES CARTES MUETTES (fabriquées par build-cartes.js, ne pas modifier à la main)
   Données : Natural Earth (domaine public) ; régions de France : france-geojson (licence ouverte Etalab).
   CARTES : le fond de chaque carte ; ELEMENTS : ce qu'on peut montrer (fleuve, montagne, ville, région, pays…).
   ============================================================ */
const CARTES = {"monde":{"w":1000,"h":500,"fond":"M981,309L978,311L976,312L978,310ZM974,314L974,316L971,316L973,313ZM592,253L603,261L603,263L607,267L605,272L605,274L607,275L606,278L606,281L607,283L608,287L607,290L604,291L601,292L598,293L595,292L593,292L593,287L591,284L589,284L585,282L583,281L582,276L580,274L580,272L580,266L582,265L583,263L584,261L583,259L584,256L583,254L587,254ZM478,151L477,157L469,157L469,166L466,166L466,173L456,173L461,172L463,169L464,164L467,161L469,156L471,153L473,153L475,153L477,153ZM222,82L219,80L216,77L217,75L218,73L217,72L218,70L217,68L221,65L223,63L221,62L222,59L222,56L222,53L219,54L215,56L215,53L212,52L228,39L239,32L242,32L245,33L248,33L251,32L253,32L257,32L261,31L263,31L265,31L271,31L269,33L272,32L275,32L277,33L280,33L283,34L286,34L282,35L285,36L290,36L292,35L296,35L300,34L302,34L305,35L308,36L311,36L314,36L317,34L319,35L317,37L320,35L324,33L322,31L324,29L328,28L330,28L331,31L329,32L332,32L330,34L334,33L333,35L337,35L340,34L342,32L344,32L347,32L348,34L346,35L345,37L340,38L337,39L334,39L331,41L326,43L323,44L321,45L317,46L313,48L308,51L306,53L304,56L307,56L306,58L309,60L312,61L314,63L316,64L321,65L323,65L322,68L321,70L320,73L322,76L325,75L327,72L328,68L332,65L335,64L338,62L338,58L337,56L341,53L342,51L344,47L348,48L352,47L355,49L359,50L358,52L356,56L359,57L363,56L366,53L368,52L368,54L369,58L370,61L369,62L371,64L375,66L376,69L378,70L377,73L375,75L373,76L369,77L365,79L361,79L357,79L354,79L351,79L348,81L345,82L340,86L336,89L338,88L344,84L350,82L353,82L354,83L352,85L351,88L351,91L353,92L357,92L361,88L360,90L358,93L352,95L349,96L346,99L345,96L350,93L346,93L344,94L344,88L342,88L339,89L337,92L335,93L329,94L325,94L321,97L319,98L317,98L315,98L313,100L309,102L307,103L303,104L303,102L305,100L306,99L307,96L308,93L306,92L306,90L303,88L300,86L296,85L293,85L291,85L287,84L286,83L280,82L272,82L264,82L258,82L251,82L244,82L237,82L235,82L228,82ZM332,47L334,46L337,46L333,48ZM357,27L361,25L363,26L361,26L357,27ZM339,48L341,47L339,49ZM336,23L332,24L335,22ZM339,20L335,20L339,19ZM344,24L342,24L338,23L337,21L334,21L337,20L342,21L344,22L347,22L349,22L352,22L356,22L359,22L355,24L353,24L348,24ZM310,19L312,19L308,20L306,19ZM312,18L309,19L311,18ZM377,76L375,78L372,80L374,79L376,82L379,82L378,84L379,87L378,89L375,89L377,86L373,89L371,86L369,87L364,86L366,85L368,82L372,78L374,76L376,75ZM337,41L340,43L342,44L340,45L337,44L334,45L330,46L327,45L330,44L332,42L334,40L336,41ZM358,27L360,27L364,27L365,29L369,29L374,30L375,33L371,34L375,35L377,36L379,37L382,38L380,39L375,41L374,41L372,39L369,39L369,41L371,42L372,45L370,47L368,46L364,44L366,46L367,48L362,47L359,46L357,45L356,43L354,42L347,43L349,41L352,41L357,40L358,39L362,37L360,34L356,33L355,32L353,32L349,32L343,31L340,31L337,31L339,29L336,29L337,27L340,26L343,25L348,25L345,26L349,26L354,25L355,27ZM333,24L336,24L339,25L335,26L333,27L330,28L328,26L330,25ZM287,21L291,20L296,20L298,20L301,19L297,21L292,22L289,22ZM212,68L214,68L211,71L211,73L210,71L210,69ZM322,18L325,18L329,18L327,19L325,19L321,19L323,18ZM219,84L215,83L214,81L212,80L214,77L216,78L218,80L220,82ZM286,24L288,24L292,24L294,25L291,26L285,27L282,28L275,30L272,28L277,26L280,25ZM312,22L316,22L313,23L307,23L302,24L299,24L304,23L296,23L294,23L298,21L300,21L305,21L307,22L309,22L311,21ZM309,26L310,28L311,30L314,31L309,32L305,33L303,33L300,33L296,34L291,34L287,34L286,33L283,31L288,31L290,31L293,31L290,30L286,30L283,30L288,29L286,29L283,29L286,27L288,27L294,26L299,26L303,26L304,28L306,26ZM320,27L322,25L327,25L324,26L326,27L324,28L321,29L319,28L316,27ZM310,25L313,25L311,27ZM330,21L328,23L325,23L321,22L324,21L327,21L330,21ZM339,16L343,16L346,16L350,16L353,16L355,17L352,18L348,19L345,19L342,19L340,17L338,17ZM348,15L351,15L356,15L359,14L361,14L364,14L366,14L370,14L375,14L380,14L384,14L387,14L392,14L395,14L398,14L393,15L389,15L387,16L384,16L380,17L377,17L370,18L372,18L370,19L367,19L363,20L366,20L360,21L356,21L351,21L348,21L345,21L349,20L354,20L350,19L355,18L359,17L363,16L359,16L353,16L351,16L348,15ZM357,36L353,37L355,35L358,35ZM321,32L318,33L314,33L317,32L319,31L321,32ZM355,80L359,80L360,82L357,81ZM353,88L355,90L357,90L354,91L352,90ZM222,82L228,82L235,82L237,82L244,82L251,82L258,82L264,82L272,82L280,82L285,82L287,84L289,84L293,85L296,85L299,84L302,87L305,89L306,90L308,93L307,96L306,99L305,100L303,102L302,104L307,103L309,102L313,101L315,98L317,98L319,98L321,97L324,95L329,94L333,94L336,93L339,89L341,87L344,87L343,92L344,95L341,96L338,97L335,98L333,100L332,102L333,104L330,105L328,106L326,106L323,107L327,106L324,108L321,108L321,111L318,113L316,116L314,119L315,116L315,112L314,116L313,119L312,124L310,127L307,128L305,129L302,131L298,134L296,136L294,138L293,140L293,143L293,145L294,148L293,153L293,156L291,159L289,159L288,157L288,154L287,151L288,148L287,143L283,144L282,142L277,142L275,141L273,142L272,144L270,146L266,144L264,144L261,144L258,144L255,147L252,148L250,150L249,154L248,157L246,156L244,155L244,151L243,149L243,147L242,145L239,143L236,146L234,145L234,142L232,139L231,137L227,137L224,138L219,138L214,136L211,134L208,134L205,134L205,130L203,129L200,128L200,125L200,122L200,118L200,113L201,111L203,106L204,103L205,101L208,98L210,95L212,93L214,89L216,86L217,84L219,85L218,88L221,85ZM89,177L90,179L88,181L87,178L88,176ZM179,58L177,60L174,61L175,59L178,58ZM239,32L228,39L212,52L215,53L215,56L219,54L222,53L222,56L222,59L221,62L223,63L221,65L219,66L217,64L219,62L219,60L220,58L215,57L212,54L208,53L205,53L202,52L198,51L196,53L192,54L189,55L186,55L188,54L192,51L195,50L191,51L187,53L182,55L178,58L174,59L171,59L169,61L164,62L162,63L158,64L154,65L151,66L148,67L144,67L148,66L151,65L155,63L158,63L160,62L165,60L169,59L172,57L174,56L171,56L169,57L165,56L167,54L163,53L165,50L167,48L171,47L173,46L176,46L179,45L183,44L186,42L182,42L180,42L177,43L175,42L175,40L179,39L185,38L189,39L188,37L187,35L189,34L193,33L197,33L199,32L202,31L204,31L209,30L215,29L217,29L221,30L225,30L228,31L231,31L235,31L237,32ZM161,44L163,44L165,45L163,46L160,45ZM697,82L697,84L696,87L691,87L692,93L687,95L691,100L691,102L687,101L684,101L680,100L675,99L674,102L670,101L669,103L665,105L665,108L663,106L660,106L658,104L656,100L653,98L649,98L646,99L643,96L641,95L636,93L630,94L634,106L630,103L629,102L626,103L624,101L621,100L620,97L618,95L620,96L620,94L624,93L623,91L622,89L620,89L618,88L615,89L613,90L612,88L610,86L606,84L606,82L606,78L609,80L609,78L612,75L616,75L621,77L624,78L626,77L630,77L633,78L637,77L632,74L634,73L633,69L641,67L647,66L652,65L654,68L656,67L659,68L662,70L666,67L670,70L678,77L683,77L686,77L689,79L693,80L695,80ZM634,106L630,94L636,92L641,95L643,96L646,99L649,98L653,98L656,100L657,103L660,106L663,106L665,108L665,105L668,103L670,106L675,107L673,109L670,109L669,107L667,107L666,109L664,111L666,113L667,116L666,119L664,118L663,116L659,115L656,113L654,112L650,110L648,106L645,106L643,103L639,101L637,103L636,104ZM884,260L888,262L893,264L895,266L896,268L897,270L901,272L899,275L899,277L901,279L902,283L906,285L907,288L905,289L902,288L900,287L898,285L897,283L896,280L892,278L890,279L888,280L888,283L886,284L882,283L883,271ZM915,263L916,266L914,264L912,261L910,260L912,260L914,262ZM911,271L908,273L904,272L903,270L906,270L908,268L910,270L912,267L912,265L914,266L914,268L913,270ZM920,270L922,273L923,275L921,274L920,272L920,269ZM884,260L883,271L882,283L880,280L877,280L873,281L874,278L876,277L876,273L875,270L870,267L867,266L864,263L862,265L861,262L859,260L862,259L860,258L859,256L856,255L855,253L859,253L865,253L866,260L868,262L871,258L874,256L876,256L879,258L881,259ZM838,283L836,287L834,288L835,284ZM864,275L864,273L865,270L866,273ZM821,235L819,238L821,242L824,247L821,247L820,250L820,253L817,255L817,259L816,265L812,265L811,263L808,261L805,263L802,261L800,261L800,256L797,252L797,248L797,245L798,243L799,245L801,247L804,247L806,245L810,246L812,245L813,240L815,234L818,234ZM852,260L855,261L856,264L854,263L851,262L848,262L849,260ZM845,264L843,262L845,261ZM848,242L848,244L850,246L850,249L848,251L849,253L848,251L847,246L847,243ZM835,247L838,247L840,244L839,248L837,249L834,248L830,249L827,249L827,252L829,255L831,254L836,252L833,256L831,257L833,262L835,267L835,270L832,269L834,266L831,268L831,265L829,263L829,260L827,261L827,265L827,270L824,270L825,266L825,263L823,260L824,258L825,255L826,249L829,245L831,246ZM825,288L822,285L824,284L826,286ZM829,281L833,280L832,282L828,283L825,282L827,280ZM820,281L823,282L819,283L816,283L817,281L819,280ZM794,274L800,275L805,275L806,278L810,278L813,281L810,282L807,281L805,281L802,280L800,280L797,278L793,278L789,277L786,275L788,272L791,272L793,273ZM784,254L785,257L785,259L787,259L789,261L788,266L787,271L784,272L782,268L779,265L778,263L776,260L775,258L773,252L770,249L769,246L768,243L766,241L764,238L762,236L759,232L761,230L765,231L767,234L770,237L771,238L774,242L777,242L779,245L781,248L783,250L782,253L783,254ZM349,428L353,431L356,433L360,433L357,435L355,434L352,434ZM353,358L353,361L353,364L354,368L354,370L358,375L358,377L360,379L359,384L356,386L351,387L349,387L350,388L350,391L350,393L347,394L345,393L345,397L347,398L349,398L348,399L346,401L347,404L345,406L344,410L347,412L349,412L350,415L348,417L348,420L346,423L348,425L350,427L347,426L341,426L339,424L339,422L336,422L334,418L335,415L335,411L334,407L333,406L332,403L330,401L328,397L327,393L327,390L327,387L326,382L325,379L326,377L325,375L326,371L325,368L322,362L322,358L321,355L321,352L322,349L324,347L323,344L322,338L324,337L325,333L326,329L329,330L331,332L332,330L335,330L341,336L343,337L347,339L350,341L349,348L352,348L355,349L357,348L358,346L358,343L361,344L362,347L360,349L358,350L356,353ZM349,428L352,434L355,434L353,436L350,435L347,434L344,433L341,431L336,428L338,429L342,431L346,432L346,429ZM315,314L316,316L317,319L319,320L318,324L320,328L322,333L325,333L324,337L322,338L323,344L324,347L322,349L321,352L321,355L322,358L322,362L324,368L326,371L325,375L326,377L325,379L326,382L328,386L327,390L327,393L329,397L330,401L332,403L334,405L334,407L335,411L334,414L335,417L336,422L339,422L339,424L341,426L347,426L349,427L346,428L346,431L342,430L338,428L335,427L333,425L331,422L328,417L328,414L330,412L326,411L327,408L325,403L328,404L327,398L325,397L326,401L323,396L322,390L323,388L321,385L319,381L320,376L320,370L320,366L318,360L318,358L317,353L318,349L317,343L316,335L316,327L314,322L313,317ZM580,266L580,270L580,274L582,276L583,281L579,281L577,284L577,289L576,293L579,295L580,298L578,298L577,296L574,294L572,294L569,293L567,291L565,290L562,290L560,286L559,283L559,280L559,277L556,277L553,276L552,278L549,279L546,278L545,274L544,272L536,271L533,272L534,269L535,268L538,267L540,268L541,266L543,264L543,260L545,256L546,254L548,253L548,250L548,247L549,244L549,241L550,239L550,237L550,235L551,233L555,233L557,234L559,235L561,235L562,233L566,231L568,232L572,231L574,231L576,234L579,234L581,235L584,237L584,241L583,244L582,246L581,251L581,255L580,258L579,260ZM613,256L612,253L611,240L614,236L616,234L619,232L622,232L629,221L631,218L632,215L632,210L634,208L637,206L638,209L637,212L637,216L636,220L634,225L632,230L630,235L627,240L624,242L620,246L617,249L614,253L614,255ZM607,267L603,263L603,261L593,254L592,250L594,246L595,243L594,239L592,234L594,232L596,230L597,232L600,234L604,237L606,237L608,236L611,234L614,236L611,240L612,253L613,256L611,258L610,259L609,262L608,266ZM567,220L564,218L563,216L564,213L562,211L562,208L561,205L559,203L560,200L560,196L562,193L564,193L563,179L566,177L566,170L576,170L586,170L597,170L598,174L598,178L599,182L602,185L601,187L599,187L598,191L597,196L597,201L597,204L595,206L594,209L592,211L592,215L592,218L592,215L591,212L590,211L589,208L589,206L586,206L587,209L586,211L585,214L581,212L580,214L578,216L576,216L573,215L570,213L568,212L566,217L565,218ZM563,179L564,193L562,193L560,196L560,198L560,201L559,204L561,207L562,209L559,211L557,215L554,217L552,217L550,220L545,223L541,223L541,219L539,217L538,215L540,214L542,213L540,210L540,208L540,205L539,203L537,201L537,199L537,193L541,189L541,185L541,178L541,175L540,173L539,167L541,165L552,172ZM310,178L310,182L309,184L306,184L304,184L303,182L305,183L308,182L307,179ZM309,184L309,182L310,180L311,178L313,178L315,179L317,180L319,182L316,183L314,183L311,184L310,186ZM613,90L611,92L609,95L612,98L612,100L616,104L615,106L611,104L609,103L606,101L600,100L597,99L594,99L591,96L588,95L585,94L588,91L590,88L588,88L589,86L591,86L590,83L590,81L587,80L584,78L579,78L578,76L576,75L574,73L572,73L570,74L568,71L571,71L569,69L566,66L564,64L560,63L558,60L557,56L558,54L560,53L557,52L561,49L562,47L559,45L558,42L555,37L557,36L553,35L555,33L558,32L563,33L568,33L576,35L578,36L577,39L574,39L565,38L567,40L568,43L571,43L572,41L578,43L577,40L581,38L585,39L583,37L582,34L587,35L587,37L591,37L595,35L600,34L603,35L608,34L610,34L613,35L611,32L618,32L621,33L629,35L627,33L624,32L622,30L624,28L625,26L630,27L631,29L634,31L635,33L638,34L637,39L639,39L641,38L642,36L640,35L638,33L637,30L633,29L635,28L637,29L639,29L637,28L640,27L644,27L648,28L645,27L643,25L646,25L650,25L654,25L652,24L655,23L657,22L662,22L666,21L671,21L674,21L679,19L682,20L684,20L687,21L692,21L697,21L699,22L694,24L699,25L703,26L705,25L711,25L721,26L719,25L723,25L726,25L730,26L732,27L737,29L741,30L740,28L744,29L746,28L750,29L754,29L751,27L770,28L773,29L780,30L787,30L791,30L794,31L796,32L799,32L804,32L808,32L811,32L818,34L815,32L821,32L825,32L832,33L836,33L851,42L847,42L851,43L855,45L857,46L859,48L855,47L852,49L850,51L850,53L844,52L842,53L840,53L836,53L837,55L838,57L843,59L847,63L847,65L849,66L847,67L850,71L847,71L850,74L849,77L846,75L841,71L833,65L830,61L828,58L831,58L831,55L831,52L832,50L829,47L827,47L828,49L827,52L821,49L817,50L817,54L821,55L817,56L814,56L812,54L808,54L800,55L794,55L793,60L791,66L795,67L798,68L801,69L803,68L809,71L812,73L812,76L815,79L818,84L819,88L819,90L819,94L818,97L816,101L812,100L811,102L808,97L806,94L810,94L810,91L808,88L807,84L804,85L799,86L796,83L792,81L787,80L784,77L782,76L780,75L776,72L773,71L769,70L767,70L764,70L765,72L766,75L767,78L766,81L762,80L760,80L758,79L754,81L752,81L747,82L745,82L743,80L739,79L737,78L734,79L729,78L727,76L724,75L721,75L718,74L718,77L720,78L719,80L715,80L713,80L711,78L708,78L706,77L703,79L700,81L698,82L695,80L693,80L691,79L687,77L683,77L679,76L670,70L666,68L662,70L660,70L656,67L654,68L652,65L648,65L642,67L633,68L635,71L632,74L637,76L634,77L630,77L626,77L624,78L621,77L616,75L612,75L609,78L609,80L606,78L606,81L606,84L608,86L612,88ZM656,16L660,16L664,16L669,17L666,18L661,18L657,17L655,17L653,16ZM674,18L679,18L670,19L672,17ZM741,21L746,22L753,22L747,23L745,24L740,23ZM759,23L764,23L760,23L756,23ZM749,26L752,25L756,25L750,26ZM575,16L578,16L581,16L583,16L586,16L583,16L580,17ZM549,68L545,68L543,67L546,65L548,66ZM595,25L598,24L601,22L606,21L612,21L614,21L617,20L613,22L608,23L603,24L602,26L600,27L605,30L598,30L594,29L594,27L597,25ZM811,69L814,72L817,75L821,77L828,82L823,82L826,86L830,89L832,91L829,89L829,91L827,89L825,86L822,83L820,81L817,77L813,74L809,70L808,68ZM167,37L165,38L167,37L172,37L172,39L169,40L165,41L162,43L159,43L157,42L154,41L156,39L153,40L149,42L164,33L166,35ZM173,30L170,30L173,29L176,29ZM577,91L580,91L583,93L585,93L582,94L579,96L578,94L576,93L578,92ZM296,154L299,153L296,155ZM299,153L301,154L300,157L300,155ZM297,159L298,162L298,164L297,162ZM365,426L367,424L369,425L372,425L369,427L366,427ZM526,17L529,17L531,17L536,18L532,18L530,19L527,21L524,20L519,18L522,17ZM558,32L555,33L551,31L548,32L546,34L544,33L542,34L540,33L537,33L534,34L532,35L529,39L526,42L525,44L524,46L524,49L525,53L524,54L521,54L517,57L515,58L512,56L511,54L510,48L512,47L517,45L521,43L524,40L528,36L531,34L536,32L539,31L542,31L545,30L548,30L551,29L558,31L555,31ZM546,17L544,17L539,17L534,17L531,17L534,16L537,16L543,16ZM542,19L539,20L535,19L539,18ZM423,14L429,14L434,14L437,14L442,14L456,14L466,14L462,15L456,15L447,15L454,15L459,15L462,15L466,15L474,15L479,15L473,16L466,17L470,17L468,17L466,19L468,20L465,20L463,21L466,22L464,23L466,24L462,24L464,25L460,26L458,26L460,27L456,27L460,29L457,31L454,29L451,31L456,31L459,31L453,33L448,34L442,35L440,35L438,36L435,38L430,39L426,40L423,40L421,42L418,45L415,47L413,50L411,53L408,53L406,51L402,51L400,47L398,44L398,41L397,39L398,38L400,35L404,34L406,32L403,32L400,33L399,32L400,30L406,30L403,29L400,29L402,27L400,25L397,23L394,22L390,21L385,21L381,22L377,20L382,20L385,20L378,19L375,19L382,18L389,17L386,17L394,16L396,16L400,15L405,15L410,15L417,15L421,15L423,15L426,15L422,15ZM657,416L660,418L658,420L655,420L656,417ZM838,283L841,281L844,280L841,283L838,284ZM542,352L543,351L545,353L547,354L551,352L552,339L554,343L553,345L556,346L557,345L559,342L562,342L565,343L567,341L569,339L571,335L573,333L577,330L580,331L582,331L583,335L583,338L582,342L580,343L579,345L581,348L583,346L584,349L583,352L581,355L579,357L576,361L573,365L571,367L569,368L566,369L564,371L562,371L559,370L556,370L554,372L552,372L550,373L548,372L546,371L546,368L545,366L546,363L545,360L543,357ZM574,354L572,353L570,355L569,357L570,360L572,358L574,356ZM574,354L574,356L572,358L570,360L569,357L570,355L572,353ZM205,134L208,134L212,133L214,136L219,138L224,138L226,138L231,137L232,139L234,142L234,145L236,146L239,143L241,143L243,147L243,149L244,151L244,153L246,156L248,157L246,160L245,162L244,167L243,171L244,175L245,178L245,180L248,183L252,183L254,183L256,182L260,180L261,178L261,175L264,173L267,172L269,172L271,173L269,177L268,179L268,181L267,184L264,185L260,185L258,185L258,187L258,189L258,191L255,191L253,194L253,197L250,193L247,191L243,193L240,192L238,191L236,190L231,188L229,186L228,185L225,184L222,180L221,178L222,176L223,174L222,171L222,168L221,164L219,161L218,159L217,158L217,155L215,152L216,150L213,148L213,145L213,143L213,140L212,137L210,137L209,140L208,142L210,146L210,148L210,150L211,152L212,154L212,157L212,160L213,162L214,166L212,167L212,165L211,163L209,162L209,158L208,155L207,154L205,152L204,150L207,149L206,145L205,142L205,140L205,137ZM353,358L358,360L362,362L364,364L366,367L367,370L366,372L364,374L362,373L358,372L354,370L354,368L353,364L353,361ZM367,370L365,368L364,364L362,362L359,360L355,358L356,353L358,350L360,349L362,347L361,344L360,342L359,339L357,336L355,335L354,332L352,330L348,330L347,325L346,323L347,320L347,316L346,314L344,311L345,309L339,309L338,305L338,302L338,300L334,299L331,297L327,296L324,292L324,290L323,286L320,286L316,289L314,290L312,290L310,290L309,285L307,287L305,287L304,285L302,283L301,281L299,278L300,275L301,272L302,269L305,267L307,266L310,266L311,256L311,252L309,248L311,248L310,246L310,244L315,244L317,246L319,247L322,247L324,245L326,243L328,242L325,241L325,239L325,236L328,236L331,235L334,233L335,231L337,232L338,234L337,237L337,240L338,243L339,245L342,244L344,243L346,243L348,241L350,241L353,242L356,242L358,238L360,235L361,237L363,243L364,246L362,249L368,251L368,255L370,252L373,253L378,256L379,258L379,260L382,259L387,261L391,261L395,264L399,268L401,269L403,269L405,275L406,277L405,283L404,285L400,290L399,294L397,298L395,300L396,307L396,313L396,315L395,321L393,326L392,329L390,331L390,333L387,333L383,334L382,336L379,337L376,340L374,343L374,346L375,348L375,351L373,355L371,361L370,363L368,365L368,368ZM312,290L314,290L316,289L319,288L323,286L323,288L324,292L327,296L330,296L333,298L336,299L338,302L339,305L339,309L345,309L344,311L346,314L347,316L347,319L347,322L343,320L341,320L336,321L336,324L335,331L332,330L331,332L329,330L326,329L324,332L320,328L318,324L319,320L317,319L316,316L315,314L316,310L314,307L314,305L315,300L315,297ZM310,266L308,266L305,267L302,269L301,272L302,274L300,277L301,281L302,283L304,285L305,287L307,287L309,285L310,290L312,290L315,296L315,300L315,303L315,306L316,310L315,314L313,317L310,315L304,310L299,306L296,303L295,300L292,295L289,288L286,281L285,279L284,276L281,274L279,272L279,267L279,265L282,262L281,265L284,266L285,268L286,267L287,264L288,261L291,260L294,256L295,253L295,251L297,252L300,255L301,258L303,259L306,259L309,260L308,264ZM318,245L316,243L310,244L310,246L311,248L309,248L309,251L311,254L310,266L309,264L309,260L307,258L305,258L301,258L300,255L297,252L296,250L292,248L289,249L285,245L286,242L288,240L289,238L290,236L290,233L289,230L290,225L289,224L290,222L290,219L294,216L295,214L296,211L298,209L300,209L302,209L304,207L307,205L308,207L305,209L303,212L303,214L302,217L303,218L304,221L304,223L308,224L312,228L315,227L317,228L317,230L316,233L316,236L317,238L316,240L317,242ZM291,218L291,221L289,224L288,221L287,218L285,217L283,219L283,222L281,224L280,221L279,220L276,220L276,217L276,215L278,216L280,218L282,217L285,215L288,216L290,217ZM277,215L276,217L275,219L273,218L273,216L271,215L268,214L269,211L271,210L274,211L276,213ZM274,210L272,209L269,209L267,207L265,204L265,202L267,202L268,200L270,199L272,198L273,196L275,196L277,195L277,198L276,200L275,203L275,205L275,208L274,209ZM277,195L275,196L273,196L272,198L270,199L268,200L267,202L265,201L264,199L262,198L261,196L263,194L264,193L266,192L269,193L271,192L274,192L276,194ZM260,197L262,199L264,200L264,202L261,202L259,201L259,198ZM253,197L253,195L255,191L258,191L258,189L256,187L258,185L260,185L263,185L262,188L262,192L264,193L261,195L260,197L258,199L255,199ZM263,185L265,183L265,186L265,188L264,191L262,192L262,188ZM335,231L334,233L331,235L329,235L326,235L324,235L325,239L325,241L327,241L326,243L324,245L322,246L319,247L318,245L317,242L316,240L317,238L316,236L316,233L316,231L317,228L315,227L312,228L310,225L305,224L304,222L304,219L303,217L303,214L303,212L305,209L306,208L307,210L305,214L306,217L308,214L307,210L311,208L312,206L312,208L316,210L318,211L321,211L323,213L325,213L326,211L330,211L333,211L331,212L334,214L335,216L336,219L338,219L336,222L336,224L334,225L333,228ZM346,243L344,243L342,244L339,245L338,243L337,240L337,237L338,234L337,232L335,231L333,228L334,225L336,224L336,222L338,219L340,221L341,223L342,225L344,227L344,231L343,233L343,238L345,240ZM352,242L349,241L348,243L345,240L344,238L342,235L343,232L345,228L348,229L351,228L353,229L352,232L352,235L353,237L352,240ZM360,235L358,238L357,241L355,242L352,242L353,238L352,235L352,232L353,229L356,230L359,233ZM514,81L518,82L517,84L517,86L514,89L516,91L517,93L516,97L518,98L515,100L511,99L507,100L504,102L502,101L496,100L497,97L497,91L495,88L493,87L490,85L490,83L493,83L496,83L496,80L498,81L503,79L504,77L506,76L508,78L510,80L513,81ZM521,102L523,103L522,105L520,103ZM295,251L295,253L294,256L291,260L288,261L287,264L286,267L285,268L284,266L281,266L282,264L283,260L280,258L280,254L281,251L282,249L283,246L285,245L288,247L292,249L294,250ZM324,183L325,185L321,185L322,183ZM294,183L297,184L295,186L292,184ZM285,166L287,166L289,166L291,168L295,169L297,172L298,173L301,174L304,176L302,178L298,178L294,178L296,176L294,175L293,172L289,171L285,170L283,168L281,170L278,171L279,168L282,167L284,167ZM582,331L580,331L577,330L576,328L574,328L573,326L569,320L569,318L567,315L570,315L574,313L576,310L577,308L579,307L581,307L583,308L585,309L588,311L587,315L587,318L586,321L586,324L585,327ZM577,330L573,333L571,335L570,337L568,339L567,342L563,342L561,341L558,344L556,346L553,345L554,343L552,340L552,329L555,329L556,316L562,315L564,315L567,314L568,317L569,320L572,324L574,328L576,328ZM552,339L551,352L549,354L546,353L544,352L542,352L540,350L539,347L539,344L538,342L538,336L538,332L536,329L535,326L534,321L533,319L531,316L531,313L534,312L537,313L549,313L550,315L557,315L562,314L564,313L567,314L564,315L563,316L558,316L555,329L552,329ZM455,200L454,198L455,193L457,190L460,190L462,191L466,194L467,197L467,199L468,201L469,203L467,204L464,204L458,204L455,205L455,202L457,202L459,201L462,202L460,199ZM469,205L469,202L467,199L467,197L469,194L471,195L474,194L485,194L486,191L484,175L483,160L487,160L496,168L505,175L507,178L508,181L511,180L511,189L510,191L510,193L507,194L504,194L501,196L499,195L495,197L492,200L491,201L488,202L488,204L486,207L485,210L485,212L484,213L482,212L479,213L477,212L477,209L476,207L475,205L473,206L471,206ZM455,174L466,173L466,168L469,166L469,157L477,157L478,152L487,160L483,160L484,175L485,191L485,194L474,194L471,195L470,194L468,196L466,194L464,192L461,190L458,190L456,191L457,188L457,184L457,181L457,177ZM507,227L505,227L504,225L505,217L504,214L502,212L503,209L505,207L507,205L510,207L510,211L510,213L509,215L507,219L507,221ZM539,167L540,173L541,175L541,178L541,185L541,189L537,193L536,198L537,201L539,203L536,201L533,202L531,201L529,202L526,203L521,201L518,202L515,199L512,200L511,203L510,207L508,205L506,206L506,204L503,203L501,199L501,196L504,194L507,194L510,193L510,191L511,189L511,180L515,179L523,172L531,165L536,167L537,169ZM507,227L507,221L507,219L508,217L510,213L510,211L510,209L510,204L511,201L515,199L517,201L520,202L524,203L527,202L530,201L533,202L535,200L538,204L539,206L537,211L536,213L535,216L535,218L533,220L532,223L530,226L528,224L526,226L524,230L523,233L520,234L518,234L516,234L515,232L514,229L512,227L510,227ZM539,203L540,205L540,208L540,210L542,213L540,214L538,215L539,217L541,219L542,222L540,227L539,230L539,233L541,235L542,238L543,241L543,244L541,243L539,242L536,242L532,241L526,242L527,239L526,236L524,234L524,230L525,226L527,224L530,226L532,224L533,221L535,218L535,216L536,213L537,211L539,208L538,204ZM502,210L503,213L504,216L504,225L505,227L503,228L502,225L502,220L501,215L501,213L500,211ZM500,210L501,213L501,215L501,218L501,223L502,227L499,230L495,233L492,232L491,227L492,223L493,220L492,215L492,212L492,210L497,210L499,209ZM478,213L481,213L483,212L485,212L487,214L489,214L492,215L493,220L492,223L491,227L492,230L491,232L489,231L484,232L482,233L480,234L479,231L478,228L477,226L477,223L478,220L478,216L478,213ZM463,204L466,205L469,205L471,206L473,207L474,205L476,207L477,209L477,212L478,214L479,219L478,222L476,223L475,221L474,219L472,219L471,217L471,215L468,213L466,215L464,217L463,215L461,213L460,211L460,208L463,207L463,205ZM455,205L457,204L463,204L463,207L461,208L459,210L458,208L456,207ZM477,222L477,225L477,227L479,229L479,234L476,232L473,230L471,228L469,225L470,223L471,221L472,219L475,221L475,223ZM464,217L466,216L467,214L470,213L471,216L472,218L471,221L470,223L469,225L466,223L465,221ZM485,212L485,210L486,207L488,204L488,202L491,201L492,200L494,198L497,195L499,196L501,197L503,201L506,204L506,206L504,208L502,210L500,210L498,210L492,210L492,212L492,215L491,214L488,215L487,213ZM574,231L572,231L570,231L567,232L563,233L561,235L559,235L557,234L555,233L553,232L550,235L550,237L547,236L545,238L544,242L543,239L541,236L539,233L539,230L539,227L541,223L544,223L549,221L551,218L554,217L557,215L559,211L562,209L564,213L563,216L564,218L567,220L568,221L570,224L572,228L574,230ZM550,237L550,239L549,241L549,244L548,247L549,249L548,252L546,254L545,256L543,260L544,263L541,266L540,268L538,267L536,268L534,266L532,268L530,265L532,263L531,260L534,259L538,259L539,255L539,252L538,250L539,246L536,245L535,243L539,242L541,243L543,244L545,238L547,236ZM531,242L534,242L535,243L536,245L538,245L538,250L539,252L539,255L539,257L536,259L534,257L532,259L532,263L530,265L527,261L526,258L524,254L525,252L525,249L526,246L531,246ZM526,242L531,242L531,246L527,246ZM583,281L585,282L589,284L590,285L590,288L589,292L590,295L588,300L581,304L581,307L579,307L577,308L576,310L574,313L572,315L567,315L566,313L562,314L560,312L558,309L559,297L565,297L565,295L565,291L567,291L569,293L572,294L573,292L576,295L578,298L580,298L580,294L577,294L577,289L578,285L578,281L582,280ZM589,284L591,284L593,287L593,292L592,295L593,300L595,301L596,303L596,308L593,311L592,309L592,306L592,303L589,301L589,297L589,292L590,289L590,285ZM593,292L595,292L598,293L601,292L604,291L607,290L609,288L609,293L609,296L609,302L608,306L607,309L605,311L603,312L600,314L596,318L593,321L592,324L593,327L593,329L593,333L593,336L591,338L589,340L586,341L585,344L585,346L583,345L582,342L583,338L583,335L582,331L585,327L586,324L587,322L587,318L587,315L588,311L585,309L583,308L581,308L581,304L589,301L591,303L592,305L592,309L593,311L594,309L596,303L595,301L593,300L592,295ZM583,346L581,348L579,346L580,344L582,343ZM535,268L534,269L533,271L532,268L534,266ZM533,272L536,271L544,272L545,274L546,276L547,280L550,279L553,276L556,275L559,277L559,279L559,283L559,285L560,291L563,290L564,293L564,296L559,297L558,309L560,312L562,314L557,315L550,315L549,313L538,313L536,312L533,312L531,311L531,308L532,304L534,299L536,296L537,291L537,289L535,286L535,284L536,281L535,278L535,275L533,273ZM583,259L584,261L583,263L582,265L580,266L580,262L581,259ZM590,134L588,136L590,139L589,144L587,139L588,136L588,133L590,132ZM590,132L589,130L590,127L591,129ZM633,296L634,299L635,304L635,307L633,310L632,312L631,315L630,319L628,324L626,331L624,336L622,340L620,341L618,342L614,340L614,335L614,332L614,330L614,327L616,326L617,323L618,321L617,317L617,313L618,311L619,309L622,308L624,307L625,305L628,303L629,301L631,298L632,296ZM590,138L589,134L590,137ZM455,200L458,200L461,200L463,201L460,201L458,202L455,202ZM524,142L523,136L521,134L519,131L519,129L520,127L521,124L520,121L523,118L525,120L527,119L526,121L527,124L527,126L525,128L527,130L529,132L529,135L527,137L525,138L525,141ZM478,152L478,147L482,144L485,144L487,143L491,140L491,137L493,136L497,135L497,133L496,129L496,127L495,125L497,124L500,123L501,122L504,121L508,120L512,120L515,119L518,119L521,120L521,124L520,127L519,129L519,131L521,133L523,136L524,142L525,145L525,149L525,152L525,155L526,159L527,162L530,163L531,165L523,172L515,179L511,180L508,181L508,179L505,177L496,168L487,160ZM589,135L593,135L597,131L599,135L594,138L597,141L595,143L593,144L589,145L590,139L590,137ZM634,162L637,163L639,163L642,161L644,158L645,156L647,160L645,162L645,165L645,168L636,167L635,163ZM632,161L632,158L633,156L634,159L634,161ZM622,143L623,145L624,148L621,146L619,146L620,142ZM599,135L597,131L602,128L602,124L602,121L604,119L608,119L610,119L612,123L614,124L614,127L613,129L616,133L619,134L621,137L621,139L622,141L624,143L620,142L619,146L614,145L606,139L602,136ZM645,168L645,165L646,163L645,160L648,162L650,164L652,164L655,167L657,168L656,171L655,173L654,176L653,178L653,181L650,183L650,185L647,186L646,188L643,189L641,187L638,181L645,177L646,170ZM946,307L947,303L947,307ZM776,205L775,201L776,198L780,197L782,198L785,199L785,197L788,198L789,201L789,205L785,208L787,210L784,210L782,212L779,211L778,209ZM782,198L780,197L776,198L775,201L776,205L774,204L771,204L771,201L769,201L769,205L768,210L768,214L768,216L772,220L772,223L774,225L777,227L775,229L772,226L770,223L768,221L767,219L767,221L766,219L766,217L766,214L767,210L768,207L767,203L766,200L764,197L763,195L764,191L763,189L760,186L759,183L760,178L763,177L766,177L766,179L768,183L769,186L771,184L774,185L776,184L779,187L780,190L782,193L783,196ZM788,198L785,197L785,199L782,198L782,193L780,190L779,187L776,184L774,183L772,185L769,186L768,183L768,179L766,177L765,175L766,172L768,173L767,169L770,172L772,175L775,175L777,178L775,180L779,182L782,186L784,190L787,192L788,195ZM764,176L762,178L760,182L760,186L763,189L764,191L764,194L764,197L766,200L767,202L768,207L767,210L766,214L766,211L766,208L765,206L765,202L763,200L762,196L761,191L759,188L758,190L755,193L752,192L752,187L751,184L748,180L746,178L744,175L743,172L743,170L744,168L743,163L746,164L746,161L746,156L746,154L748,152L750,153L750,151L751,148L753,150L755,154L756,157L754,160L755,164L757,163L759,166L761,170L763,171L766,171L765,175ZM782,212L784,210L787,210L785,208L789,205L789,201L788,198L788,195L787,192L784,190L782,186L779,182L775,180L777,178L775,175L772,175L770,172L768,169L771,168L774,167L775,166L777,167L780,168L780,170L781,171L784,172L782,175L780,178L780,181L783,185L786,189L789,191L791,194L794,201L794,207L792,210L790,212L788,215L785,219L784,216L784,214ZM810,102L810,105L811,107L810,109L808,111L810,113L812,114L810,115L809,117L807,117L804,116L804,113L803,111L800,110L801,108L802,106L803,104L804,105L806,105L805,103L808,102ZM809,117L810,115L812,115L817,118L818,120L820,124L819,126L815,128L814,126L813,124L810,120ZM698,82L700,81L703,79L706,77L708,78L711,78L713,80L715,80L719,80L720,78L718,77L718,74L721,75L724,75L727,76L729,78L733,79L737,78L739,79L743,80L745,82L747,82L750,82L754,81L756,79L760,80L762,80L763,82L763,85L766,86L768,86L772,86L775,88L771,89L769,92L766,93L765,95L762,94L761,96L763,98L761,101L759,102L756,102L753,103L751,105L746,104L742,102L739,101L736,102L731,101L728,101L726,99L724,97L718,94L715,94L712,93L709,89L706,86L703,85L700,84ZM750,149L750,153L748,152L746,154L746,156L746,159L746,164L743,163L744,167L745,169L741,165L740,167L738,165L739,163L740,160L736,159L734,159L733,157L729,155L729,157L731,159L729,162L731,163L731,165L733,167L734,170L732,171L729,172L730,175L729,177L725,179L723,183L721,186L719,188L718,191L716,192L714,195L715,200L716,203L715,206L716,212L713,215L712,217L711,220L707,217L706,212L704,209L703,207L701,203L700,199L700,197L696,192L694,185L693,180L692,176L691,173L688,175L682,170L682,167L678,164L679,162L685,162L684,159L682,157L681,155L679,153L681,150L684,150L686,146L687,143L689,139L688,137L690,135L687,133L686,131L684,128L689,128L691,127L693,124L697,128L697,131L699,133L699,138L702,140L706,142L705,147L708,148L711,150L715,152L718,152L720,154L722,154L726,155L728,155L727,151L728,149L729,152L732,154L735,154L738,153L737,151L739,147L742,145L744,146L747,147ZM743,170L744,173L744,175L743,173L741,170L740,168L737,168L737,171L735,170L733,167L731,165L731,163L729,162L731,159L729,157L729,155L731,156L734,159L736,159L739,159L740,163L738,165L740,167L740,165ZM736,150L738,153L735,154L733,153L729,153L730,149L733,149ZM726,150L728,154L726,155L722,154L720,154L718,152L715,152L711,150L708,148L705,147L705,144L707,141L710,142L713,144L716,147L718,147L720,149L723,150ZM693,124L691,127L689,128L685,127L686,131L687,133L690,135L688,137L689,139L687,143L686,146L684,150L681,150L679,153L681,155L682,157L684,159L685,162L679,162L678,164L676,164L675,161L672,158L668,159L663,159L660,160L660,156L663,154L662,152L661,149L658,147L657,145L655,143L660,145L662,144L666,144L669,143L668,140L669,138L671,137L674,137L674,134L675,132L675,129L677,129L677,127L677,124L677,121L679,120L682,120L684,119L687,120L688,123ZM663,118L666,119L669,118L672,117L672,115L674,116L675,119L678,119L681,118L684,118L682,120L679,120L677,121L677,124L677,127L677,129L675,129L676,131L674,134L675,136L671,137L669,138L668,140L669,143L666,144L664,145L660,145L655,143L657,140L656,138L654,137L653,135L652,133L651,130L652,128L652,124L654,125L656,123L659,122L659,119L661,117ZM666,119L667,116L666,113L664,113L666,111L667,107L669,107L670,109L668,109L671,111L674,112L678,112L680,115L682,115L684,118L681,118L678,119L675,119L675,116L672,115L672,117L670,119L667,119ZM669,103L670,101L674,102L675,99L679,101L684,101L687,101L691,102L688,105L684,106L684,108L681,108L678,110L674,112L671,111L668,111L671,110L673,109L675,107L672,105L668,105L670,103ZM625,104L629,102L630,103L633,106L637,106L637,103L639,101L643,103L644,105L647,106L650,110L654,112L656,113L659,115L663,116L663,118L661,117L659,119L659,122L656,123L654,125L652,124L651,121L645,118L643,118L640,116L637,116L634,118L632,119L631,116L631,113L629,112L629,110L627,107L629,108L631,107L629,105L628,103L627,106ZM624,143L622,141L621,139L621,137L619,134L616,133L613,129L614,127L614,124L612,123L610,119L608,116L607,112L609,112L610,113L613,114L615,111L617,114L619,115L620,118L623,118L625,120L629,120L632,120L634,118L636,116L638,116L643,118L645,118L649,121L652,124L652,128L651,130L652,133L653,135L654,137L656,138L657,140L655,143L657,145L658,147L661,149L662,152L663,154L660,156L660,160L655,159L652,158L649,157L647,153L644,153L641,155L638,154L635,151L632,150L630,147L628,142L624,142ZM590,134L590,130L591,127L589,125L590,123L590,120L594,120L597,120L600,119L604,119L603,121L602,124L602,128L597,131L593,135ZM613,114L611,112L609,111L605,109L604,106L608,106L609,107L611,109L611,111ZM523,56L525,53L526,50L524,46L525,44L527,43L529,39L531,37L533,35L537,34L541,34L544,35L545,38L543,40L541,41L539,45L536,46L535,50L536,51L538,53L537,56L535,56L535,60L534,63L531,63L530,65L528,65L527,62L525,59ZM560,63L562,63L566,64L568,68L571,69L569,71L570,74L568,74L565,76L563,75L558,74L556,74L553,75L551,73L551,70L553,69L555,68L557,65ZM570,74L572,73L574,73L576,75L578,76L579,78L582,79L585,80L590,81L590,83L591,86L589,86L588,88L585,89L583,89L581,90L578,91L573,90L571,90L569,93L567,93L567,90L569,90L568,88L567,87L565,85L563,84L561,85L558,86L554,85L552,86L550,84L551,82L552,79L552,75L554,74L558,74L561,75L564,76L567,76L568,74ZM551,69L552,71L552,74L554,78L551,81L549,81L546,81L544,81L541,80L539,79L536,78L533,76L532,75L532,72L531,69L535,67L538,66L540,67L543,67L545,68L549,68ZM539,85L538,87L537,89L535,89L532,90L529,89L526,88L523,89L524,87L526,87L529,86L530,84L533,84L535,82L536,83L539,84ZM550,84L552,86L550,88L549,90L545,91L543,92L541,91L539,90L537,89L537,86L540,86L543,86L545,85L547,84L550,84ZM561,85L563,84L564,85L567,86L568,88L569,90L567,90L566,92L565,90L563,87L561,85ZM566,93L568,93L567,98L564,97L561,97L557,98L554,98L553,96L550,95L549,93L547,91L550,88L551,86L553,85L556,85L559,85L561,85L563,87L565,89L565,91ZM557,64L556,66L553,69L551,69L549,68L548,66L546,65L545,63L547,62L551,62L553,62ZM557,59L559,61L558,64L554,63L551,62L547,62L545,63L545,59L547,59L549,60L551,58L554,58L556,59ZM558,54L557,56L558,58L556,59L554,58L551,58L549,56L551,54L553,54L556,54L558,54ZM531,69L531,71L532,74L533,76L531,77L529,78L528,81L531,83L529,84L530,87L526,87L524,87L522,87L519,86L517,86L517,84L518,82L515,82L514,80L514,77L513,74L515,73L516,71L517,69L519,67L521,66L524,67L526,68L530,68ZM553,97L555,98L560,98L564,97L566,98L566,102L567,103L565,103L562,104L560,106L558,105L557,106L555,103L553,102L554,100L553,97ZM565,125L561,126L558,125L562,125L564,125ZM555,106L558,105L560,106L562,106L561,107L557,108L559,109L556,110L555,108L555,111L557,112L557,115L559,117L556,116L556,118L557,121L553,120L552,117L551,115L549,112L550,109L550,107L553,106ZM610,119L608,119L605,118L601,119L597,120L595,120L591,121L590,123L589,121L585,120L584,122L580,122L578,121L575,120L573,122L571,120L568,120L566,117L564,115L565,113L563,111L566,108L569,108L570,106L575,106L577,104L580,103L584,103L588,106L592,107L595,106L597,107L599,105L602,105L604,106L605,109L607,110L608,115L610,119ZM562,104L565,103L567,103L569,106L566,107L564,109L563,107L564,105ZM550,107L550,109L547,109L546,105L546,103L548,102L549,104L549,106ZM538,90L541,91L543,92L545,94L542,94L540,94L537,94L538,96L540,98L542,100L544,101L541,101L538,99L536,97L535,94L533,95L532,93L534,92L536,92ZM522,87L524,89L523,90L521,91L518,92L516,91L514,90L516,87L519,86ZM514,77L513,79L511,80L508,78L506,77L507,76L511,75ZM515,70L515,73L513,74L514,77L511,75L509,76L510,71L513,70ZM478,104L480,103L482,104L485,105L483,109L483,111L483,113L482,115L482,118L481,120L478,120L479,117L477,115L477,112L478,109L479,106ZM482,119L482,117L483,113L482,111L483,109L484,106L484,104L481,104L478,104L479,102L481,98L484,99L487,99L490,99L496,99L501,102L504,102L507,102L505,106L502,107L500,109L499,112L500,114L499,115L498,117L495,120L492,120L489,120L487,123L485,121ZM487,69L485,73L481,75L478,74L480,72L479,69L482,67L484,65L484,68ZM937,326L938,329L937,331L935,329L934,327L933,324L936,324ZM937,285L935,283L935,280L936,283ZM935,286L932,286L932,284L934,285ZM927,390L924,392L921,394L918,396L922,392L921,389L924,386L927,384L928,382L929,380L929,375L930,373L932,375L931,378L930,381L932,379L931,382L933,384L936,382L934,386L932,388L928,388ZM900,401L903,400L906,398L909,396L913,393L916,392L914,394L917,393L916,396L914,397L910,400L908,401L905,402L902,403L900,405L895,408L892,410L890,411L888,411L885,409L889,406L895,403L897,402ZM855,393L853,397L849,400L846,402L845,399L846,397L847,394L849,393L852,393ZM818,365L814,367L812,367L811,369L809,370L807,370L803,370L801,371L797,372L795,373L791,374L788,372L788,370L790,368L792,365L792,363L792,359L794,356L793,353L793,351L794,348L793,345L794,342L795,345L796,340L795,338L796,336L798,333L798,331L800,329L800,331L801,329L804,328L806,326L808,325L812,324L814,323L817,322L820,321L822,320L823,318L825,316L826,313L828,310L829,313L829,310L831,309L833,307L834,305L837,303L838,301L841,300L843,302L844,304L847,305L849,300L850,298L852,296L853,295L857,294L856,291L859,292L862,294L864,295L866,294L869,295L868,297L865,299L864,302L863,304L865,307L866,308L869,311L871,312L873,314L875,313L876,311L878,308L879,305L880,302L880,300L881,297L881,295L882,293L883,291L885,289L885,293L885,295L886,299L886,303L888,302L889,305L888,309L889,312L889,315L888,316L888,319L890,321L892,322L892,325L893,327L893,331L895,331L894,335L895,337L897,341L896,344L896,346L894,348L894,351L893,354L891,356L889,359L888,360L886,363L884,366L881,368L878,370L876,372L874,375L872,376L870,379L868,381L865,383L863,383L859,385L858,386L855,387L853,385L854,384L849,386L846,385L843,384L843,382L844,379L844,376L842,376L844,374L844,372L842,374L839,375L842,373L843,371L845,370L846,367L843,370L840,371L838,374L838,371L837,368L838,366L835,364L832,362L827,363L824,364L820,365ZM722,222L722,226L718,228L717,225L716,220L717,214L719,216L720,219ZM791,184L788,183L788,180L791,177L794,179L793,182ZM691,102L691,100L687,95L691,93L691,87L696,88L695,84L697,82L700,84L703,85L706,86L709,89L710,92L715,94L718,94L722,96L726,99L728,101L731,101L736,102L739,101L742,102L746,104L749,104L753,103L756,102L759,102L761,101L763,98L761,96L762,94L765,95L766,93L769,92L770,90L774,89L776,89L772,86L769,85L766,86L763,85L763,82L762,80L766,81L768,79L766,75L765,72L764,70L767,70L769,70L773,71L776,72L780,75L782,76L784,77L787,80L792,81L796,83L799,86L803,86L807,84L808,87L810,91L810,94L807,93L808,97L810,101L808,100L805,103L806,105L804,105L803,104L802,106L801,108L800,110L797,111L794,113L793,111L794,108L792,107L789,110L789,112L786,112L788,116L791,116L794,119L795,117L798,118L801,120L798,121L796,124L796,126L800,128L802,131L805,134L808,137L809,139L809,142L811,143L812,146L812,149L810,153L810,157L809,161L806,165L804,168L801,168L798,168L797,170L794,172L792,172L792,176L789,174L785,171L781,171L780,170L780,168L777,167L775,166L774,167L771,168L769,168L767,169L768,173L766,172L764,172L761,170L761,167L757,163L755,164L754,160L756,157L755,154L754,151L751,148L747,148L745,145L742,145L739,147L738,150L734,149L731,148L729,152L728,149L723,150L720,149L718,147L716,147L714,145L710,142L707,141L702,140L699,138L697,134L697,131L697,128L693,124L688,123L687,120L684,119L683,116L681,114L678,112L680,109L684,108L684,106L687,106L691,103ZM817,162L817,168L817,170L815,167L814,165L814,161L815,159ZM524,89L528,88L532,90L532,92L529,93L529,95L532,99L533,101L536,104L539,104L540,106L542,107L544,109L541,108L540,110L542,112L540,113L539,116L539,114L538,111L536,109L534,107L531,106L529,104L527,102L525,101L524,98L521,96L518,98L516,97L516,94L516,92L518,92L521,91L523,90ZM536,116L537,118L537,121L535,119L530,117L534,116ZM521,107L524,108L523,112L521,113L520,109ZM521,66L518,66L517,62L520,60L522,59L522,61L523,63L521,64ZM526,63L526,66L524,65ZM487,69L484,68L484,65L488,67ZM493,70L492,67L490,66L489,64L487,61L488,58L490,56L494,56L491,59L494,59L496,59L495,61L493,63L496,63L498,67L500,70L504,72L502,74L501,77L498,77L494,78L492,79L490,79L487,79L490,76L492,76L489,75L491,73L490,70ZM472,38L474,41L471,43L465,44L461,44L455,44L457,43L453,42L457,41L453,40L455,39L458,38L460,40L463,39L466,39L469,38ZM611,104L613,106L616,104L618,106L619,108L621,109L620,112L619,114L617,114L616,111L613,114L613,111L610,110L609,108L608,106L610,106ZM594,99L597,99L600,100L604,101L608,102L611,104L612,106L608,105L604,106L602,105L599,105L598,101L595,100ZM825,204L823,201L826,201L827,205ZM831,213L832,210L833,212L835,209L835,212L834,216L831,214ZM842,219L843,222L843,224L843,227L841,223L840,225L841,228L837,227L836,225L835,221L833,223L831,225L831,221L834,218L835,220L837,219L840,217L839,214L841,216ZM821,216L817,219L818,217L820,215L821,212L822,208L823,211L822,213ZM825,184L826,188L826,191L825,195L826,198L829,198L833,200L834,203L832,202L830,201L828,200L825,200L824,198L822,195L820,190L820,186L820,183L824,184ZM829,208L832,208L831,211ZM838,206L839,210L837,209L838,212L837,210L835,208L834,204L837,204ZM772,226L774,227L776,229L780,230L781,232L781,235L781,238L782,240L784,244L782,246L779,243L776,240L774,236L773,233L772,231L772,228ZM821,235L818,234L815,234L814,238L812,245L810,246L807,245L804,247L801,247L799,245L798,243L800,244L803,243L803,240L807,239L809,236L810,233L812,235L814,234L814,232L816,227L817,225L819,226L821,229L824,230L822,232ZM814,230L814,234L812,235L810,233ZM532,90L535,89L537,89L536,92L534,92L532,93ZM553,33L557,36L555,37L558,40L560,43L563,46L561,49L557,52L554,52L550,53L547,53L543,51L543,49L542,47L544,44L548,42L546,39L544,35L541,34L539,33L542,34L544,33L546,34L548,32L551,31L554,32ZM551,82L550,84L547,84L545,85L543,85L541,86L539,85L539,83L541,82L543,81L545,82L547,81ZM533,76L536,78L539,79L541,80L541,82L539,83L536,83L535,82L533,84L529,82L528,80L530,77L532,76ZM598,197L598,191L598,188L601,187L602,185L604,189L605,192L607,194L610,197L612,199L614,201L616,204L614,204L612,201L610,198L607,197L605,196L602,195L601,198ZM844,112L844,116L846,119L847,122L848,123L848,125L846,127L842,127L840,131L838,130L836,127L832,128L830,130L827,130L831,132L832,138L829,138L829,135L826,134L824,132L826,131L826,128L828,127L829,125L833,124L836,124L835,118L838,120L839,117L839,112L836,108L836,106L838,105L842,110ZM840,97L844,100L841,100L841,103L836,101L837,105L834,105L832,102L831,99L834,99L831,95L830,93L835,96L838,97ZM831,131L832,129L834,128L836,129L837,132L834,132L832,133ZM346,323L347,325L348,330L351,331L354,331L355,335L356,337L359,339L359,341L358,343L358,346L357,348L355,349L352,348L349,348L351,342L347,339L343,337L341,336L335,331L336,326L336,321L341,320L343,320L346,322ZM638,181L641,187L642,189L640,190L640,193L637,195L633,196L631,199L627,200L623,201L621,203L619,204L616,202L616,199L615,196L614,193L614,190L615,188L617,187L620,187L624,187L625,188L628,184L630,182ZM589,145L592,145L594,143L596,142L594,138L598,136L602,136L606,139L614,145L619,146L621,146L624,148L626,151L628,153L630,154L630,157L631,159L632,161L634,162L636,167L644,169L646,170L645,177L638,181L630,182L628,184L626,188L625,187L621,187L617,187L615,188L614,190L613,188L611,185L609,182L608,179L606,177L603,173L603,170L602,168L601,164L598,162L597,160L596,158L594,154L592,152L590,149L589,147ZM417,481L420,481L423,481L425,482L427,483L425,484L422,484L419,484L416,484L412,484L409,484L413,483L415,482L417,481ZM389,483L393,484L396,484L400,483L396,484L392,484L390,484ZM365,471L369,471L367,468L369,466L371,468L374,470L376,471L374,473L370,473L366,473L364,472ZM315,472L318,472L321,472L323,472L327,473L323,473L321,473L319,473L316,473ZM282,475L284,475L287,475L284,475ZM273,475L276,475L280,475L276,475ZM222,482L226,481L228,482L230,482L226,482L224,482ZM210,488L210,488L206,487L210,487L215,487L222,486L224,487L227,487L232,487L236,487L243,487L247,487L254,487L258,487L262,487L267,487L260,487L255,487L248,486L244,485L239,484L243,484L246,484L249,485L252,484L254,484L251,483L248,483L244,482L241,482L237,482L232,481L230,481L227,480L230,480L233,480L235,480L238,480L240,480L244,480L247,479L245,478L248,478L250,477L254,477L256,477L259,476L263,476L266,476L269,476L271,476L273,476L276,476L279,476L281,476L284,476L286,476L289,476L292,475L295,476L297,475L301,476L304,476L306,477L309,477L312,477L314,477L319,477L321,477L324,477L321,476L318,476L316,474L314,473L318,474L320,473L322,474L325,474L329,475L331,475L333,474L335,474L337,474L339,474L342,474L344,474L346,474L348,475L351,475L353,475L355,475L359,475L361,475L363,475L367,475L370,474L372,474L374,474L377,474L379,473L377,471L375,469L373,468L373,466L372,464L372,462L374,460L375,459L379,458L381,457L383,456L385,455L385,457L383,457L380,458L378,459L380,461L378,462L376,464L377,465L380,467L384,468L385,469L388,471L389,472L391,473L391,476L388,476L385,478L383,478L379,479L375,479L372,479L370,479L367,479L370,480L373,480L370,481L367,481L370,483L374,483L377,484L381,484L383,484L387,484L391,485L395,485L398,485L401,485L404,486L409,486L411,485L415,485L417,485L422,485L426,485L429,485L432,485L436,485L440,484L443,484L446,484L450,484L452,484L450,483L447,482L443,483L440,483L442,481L445,481L449,480L452,479L455,479L458,479L461,479L463,478L465,478L469,477L472,476L472,474L476,473L479,472L481,471L483,471L487,472L489,470L492,471L494,471L497,471L499,471L502,471L506,470L508,470L512,469L514,468L518,469L520,470L522,470L525,469L527,469L529,469L531,468L534,468L538,469L540,469L543,470L546,469L548,469L550,469L554,469L557,468L561,467L564,466L566,467L569,467L572,468L574,468L576,467L579,466L583,465L586,464L590,464L592,463L595,463L598,462L601,461L603,460L607,460L610,461L612,463L614,464L616,465L619,464L622,464L625,464L628,465L630,467L627,468L625,469L624,471L626,473L628,472L631,471L634,470L637,468L640,468L642,468L644,468L647,466L649,465L651,465L655,464L658,463L661,463L663,463L667,463L669,461L671,463L674,463L678,463L681,463L684,463L686,463L688,463L692,463L695,461L699,460L701,461L703,463L706,463L709,462L711,462L713,462L715,461L717,461L720,461L723,462L726,463L728,463L730,463L732,463L734,462L738,462L742,462L745,462L748,462L751,462L753,461L755,461L757,461L761,460L761,462L765,463L767,463L772,462L776,462L778,463L780,466L784,466L787,467L789,466L792,467L795,468L797,470L800,470L804,470L808,470L810,471L807,473L805,474L801,475L798,475L796,476L793,476L791,477L789,477L787,478L784,479L781,480L784,481L780,482L777,482L774,482L771,483L768,484L771,485L774,486L778,486L782,487L788,487L791,487L794,487L790,488L500,488L210,488ZM581,125L583,125L586,124L584,125L582,126ZM581,125L583,126L581,127ZM495,125L496,127L496,129L497,133L497,135L493,136L491,137L491,140L488,141L485,144L482,144L478,147L478,151L476,153L474,153L471,153L470,156L467,161L464,164L463,169L461,172L455,172L456,170L457,168L458,164L460,162L461,159L463,156L464,154L466,151L470,149L472,147L476,143L475,139L476,136L478,132L481,130L483,129L485,125L485,123L489,125L491,125L494,125ZM597,170L586,170L576,170L566,170L565,157L564,145L563,143L563,140L564,137L567,137L569,138L572,139L575,139L578,137L581,139L584,139L586,139L589,143L589,146L588,148L587,151L585,148L583,143L584,147L586,151L588,156L589,158L590,160L593,164L593,166L596,170ZM566,170L566,177L563,177L552,172L541,165L539,167L537,169L536,167L531,165L530,163L528,161L526,160L524,156L525,152L525,149L525,146L524,142L525,139L527,137L529,135L529,132L532,133L535,134L538,135L540,138L542,139L546,140L549,142L551,139L550,137L552,134L558,134L559,135L563,136L563,139L563,143L564,145L565,157ZM629,221L622,232L619,232L616,234L614,236L611,234L608,236L606,237L604,237L600,234L597,232L597,230L594,226L592,224L591,222L590,219L592,218L592,215L592,211L594,209L595,206L597,204L597,201L598,197L601,198L602,195L603,197L605,197L610,198L612,201L613,203L613,206L613,208L615,209L616,213L617,215L627,221ZM614,204L616,204L617,206L615,210L613,210L612,207ZM632,208L632,214L631,218L629,221L627,221L618,216L616,213L615,211L616,208L618,210L620,212L623,211L626,210L628,209L630,208ZM592,253L587,254L584,254L581,255L581,252L581,248L583,244L585,242L584,237L587,237L589,236L592,234L594,237L595,243L594,246L593,248ZM583,254L584,256L584,258L581,259L581,261L579,258L580,256ZM544,101L542,100L540,98L538,96L537,94L540,94L542,94L544,95L546,97L545,99ZM553,102L555,106L553,106L550,107L549,105L551,103ZM544,92L547,91L549,93L550,95L553,95L553,97L554,100L553,102L551,103L550,101L548,101L546,100L546,97L545,95L544,93ZM548,102L546,103L544,102L544,100L546,100L548,101ZM549,104L548,102L549,100L551,101L551,103ZM334,211L336,210L335,213L333,213ZM584,237L581,235L579,234L577,234L574,231L572,228L571,226L568,223L567,220L565,218L566,217L567,214L570,212L572,215L575,215L578,216L580,214L581,212L583,214L586,211L587,209L587,207L588,205L589,208L590,211L591,212L591,215L592,218L590,219L589,221L592,224L594,226L596,230L594,232L592,234L591,236L587,237Z","extra":"M210,12L500,12L790,12L841,36L862,49L883,62L902,78L920,94L936,112L950,130L962,149L972,169L980,189L985,209L989,229L990,250L989,271L985,291L980,311L972,331L962,351L950,370L936,388L920,406L902,422L883,438L862,451L841,464L790,488L500,488L210,488L159,464L138,451L117,438L98,422L80,406L64,388L50,370L38,351L28,331L20,311L15,291L11,271L10,250L11,229L15,209L20,189L28,169L38,149L50,130L64,112L80,94L98,78L117,62L138,49L159,36L210,12Z"},"france":{"w":600,"h":600,"fond":"M299,149L301,147L302,148L303,150L305,150L306,149L308,149L310,149L313,149L314,148L315,149L316,147L317,147L319,147L320,148L320,150L320,152L322,154L323,155L323,157L325,156L325,158L327,157L327,159L328,161L330,161L331,161L331,163L329,164L330,165L328,165L328,166L329,167L330,168L330,169L331,170L330,172L332,173L334,174L332,175L331,177L331,178L330,179L329,179L329,181L328,182L328,183L328,185L329,185L329,187L328,186L327,188L325,188L323,188L321,188L319,188L317,188L315,188L315,189L314,191L315,193L314,197L313,197L311,198L309,199L307,201L306,200L306,199L304,199L303,201L301,201L301,200L299,201L298,200L297,200L295,201L294,200L295,199L296,198L296,196L294,194L293,194L293,192L292,190L290,191L289,190L288,191L286,191L285,189L284,191L280,192L279,192L277,192L276,191L276,189L277,188L276,186L275,185L275,183L274,184L273,184L272,183L271,182L270,182L269,180L269,179L270,177L269,177L267,176L267,174L265,174L265,173L263,171L264,170L262,169L264,167L263,165L262,164L263,163L262,161L261,160L261,158L260,157L260,154L259,152L258,150L258,149L259,150L261,149L264,148L265,147L266,146L266,144L266,141L267,140L268,141L269,143L271,143L272,144L273,144L275,143L276,144L278,143L281,142L281,143L283,143L284,144L286,143L287,145L288,144L289,143L290,144L292,145L295,146L296,147L298,148ZM309,234L310,237L311,239L311,240L309,244L309,245L310,246L311,247L313,249L313,251L314,253L315,256L315,258L315,259L316,260L316,262L316,263L317,265L316,268L316,269L316,271L316,272L315,274L312,273L310,274L307,277L306,277L305,278L304,277L302,278L300,280L300,281L299,281L298,281L299,283L298,284L299,285L299,287L296,289L295,289L293,289L290,289L287,291L287,292L287,294L285,294L284,294L282,294L281,294L279,295L278,294L276,294L273,294L272,293L269,294L268,292L266,292L267,294L266,296L264,294L263,296L261,295L260,295L259,295L259,294L256,296L255,297L254,298L253,296L252,295L250,295L250,296L248,296L246,297L246,295L245,296L246,293L244,292L244,291L243,289L242,287L239,287L239,285L238,286L236,285L235,284L235,282L235,281L235,279L236,278L235,276L234,275L232,274L232,273L232,271L230,269L228,267L228,265L228,263L225,262L225,261L223,261L223,262L224,264L223,264L220,264L218,264L215,264L214,265L213,262L213,261L213,260L213,259L212,258L211,257L210,258L208,257L209,256L209,255L208,255L207,254L205,254L204,252L205,250L205,249L205,247L205,245L207,243L208,242L209,240L209,239L210,238L209,236L211,234L211,232L210,231L211,230L212,228L213,227L213,228L215,229L217,230L218,229L217,227L218,226L219,227L220,226L221,226L223,225L225,225L226,224L225,222L226,222L226,221L227,220L230,218L231,216L232,216L231,213L232,212L233,212L234,210L235,210L234,209L234,207L235,206L233,205L233,203L235,203L235,201L235,200L237,200L236,198L233,196L235,195L233,193L233,191L232,189L233,188L234,188L237,187L238,187L239,185L240,183L239,181L239,179L240,178L238,178L237,176L236,175L236,174L235,173L235,170L236,169L237,168L240,168L242,167L244,166L245,166L246,164L247,164L248,165L250,165L251,166L252,165L255,164L254,163L256,160L258,160L259,158L258,157L260,156L261,157L262,159L263,161L263,163L262,164L263,165L264,167L262,169L264,170L263,171L265,173L265,174L267,174L267,176L269,177L270,177L269,179L269,180L270,182L271,182L272,183L273,184L274,184L275,183L275,184L276,186L277,188L276,189L277,190L276,192L279,192L280,192L283,191L285,189L286,191L288,191L289,190L290,191L292,190L293,192L293,194L294,194L296,196L296,197L296,199L294,200L295,201L296,201L298,200L299,201L301,200L301,201L303,201L305,200L306,199L306,200L307,201L309,199L311,199L313,200L315,201L315,203L317,205L317,207L318,210L317,212L314,214L314,215L315,217L315,219L313,220L312,220L311,221L308,221L308,223L310,225L311,226L312,227L311,230L312,231L312,232L310,232L308,232ZM337,276L335,276L336,278L334,278L335,280L333,280L332,281L331,282L331,280L330,278L328,278L327,280L325,280L325,278L324,278L322,280L320,279L319,278L317,277L315,276L315,274L316,272L316,271L316,269L316,268L317,265L316,263L316,262L316,260L315,259L315,258L315,256L314,253L313,251L313,249L311,247L310,246L309,245L309,244L311,240L311,239L310,237L310,235L308,233L310,232L312,232L312,231L311,230L311,228L311,226L310,225L308,224L308,221L311,221L312,221L313,220L315,220L314,217L315,216L314,214L316,212L318,210L318,208L317,205L316,204L315,201L313,200L311,199L313,197L314,197L315,193L314,191L315,190L315,188L317,188L319,188L321,188L322,188L324,187L327,188L327,186L329,187L329,188L330,187L332,188L333,189L334,190L335,191L335,193L336,193L336,195L336,196L335,198L336,197L338,200L339,200L341,199L341,200L341,201L342,201L343,202L343,203L344,205L344,206L346,207L344,208L345,209L346,209L347,208L347,209L347,211L348,212L350,212L351,212L352,212L353,211L354,211L354,212L356,210L358,211L358,209L358,210L359,211L361,212L362,210L363,210L365,209L367,210L368,209L371,209L370,207L372,206L373,206L375,207L376,206L378,207L379,207L379,208L380,209L381,209L382,210L381,212L382,213L382,212L384,213L385,214L386,216L387,217L384,219L385,220L386,222L386,223L387,224L388,223L389,225L390,226L392,226L394,224L394,226L395,226L396,228L396,229L397,230L398,228L400,228L401,229L401,228L402,226L402,225L404,225L405,224L407,224L408,223L409,224L411,224L413,224L412,222L413,221L413,219L412,217L413,216L414,216L414,215L417,215L418,211L420,211L420,209L421,208L422,208L421,209L422,208L424,207L425,206L428,204L429,205L430,208L431,209L432,209L434,208L435,208L437,207L439,208L440,210L441,211L444,210L444,209L446,208L447,210L449,211L451,212L453,213L453,214L454,215L455,215L458,217L460,218L461,218L462,219L462,221L463,222L462,223L461,225L462,227L464,226L465,229L466,229L466,231L464,232L462,231L461,232L462,234L460,235L459,235L459,237L458,238L458,239L459,240L462,239L464,239L464,240L464,241L463,242L462,243L460,243L460,246L458,248L457,250L455,252L454,253L453,254L452,255L451,256L452,257L450,258L449,260L448,260L447,261L445,261L442,264L443,266L443,268L442,269L442,271L443,271L442,273L441,274L439,276L437,277L435,279L433,281L431,283L432,285L431,287L430,289L429,290L430,291L429,292L428,294L426,295L425,298L424,300L422,301L421,301L418,301L417,301L416,300L416,299L415,299L414,297L412,298L412,300L411,300L410,301L407,301L407,299L406,299L405,297L403,297L403,295L402,294L400,294L401,293L399,291L397,291L397,288L395,288L394,288L393,289L391,290L390,289L389,289L387,288L386,290L386,291L385,292L385,295L384,297L384,299L383,300L383,302L382,304L382,305L381,307L379,307L379,305L379,304L377,303L378,301L377,300L376,300L375,301L374,302L373,301L372,302L371,302L370,301L369,301L367,301L366,303L366,305L365,306L363,308L362,308L361,307L360,307L359,306L359,307L357,307L355,306L353,307L353,308L351,308L350,306L348,306L348,303L348,302L348,301L349,301L351,300L351,297L351,295L351,294L351,292L350,290L348,290L347,291L346,290L345,289L344,289L343,288L341,287L341,284L340,283L340,281L339,280L338,279ZM167,130L168,128L170,128L172,128L173,128L176,130L177,130L181,131L184,131L185,132L187,131L188,132L191,132L192,132L194,133L196,134L198,136L200,135L203,135L207,133L209,131L211,130L213,129L215,128L217,128L219,128L217,127L215,127L211,126L210,125L210,124L210,122L211,119L212,118L213,116L213,114L214,113L216,112L217,111L219,111L220,110L223,109L226,107L228,105L230,105L233,104L236,104L237,104L239,103L241,103L242,102L244,102L247,101L250,99L252,98L255,95L257,94L258,95L259,95L259,96L261,97L262,98L263,99L264,101L267,103L268,104L269,109L270,110L271,111L269,112L268,113L268,114L267,115L269,115L269,116L268,116L268,118L268,119L268,120L268,121L268,123L268,125L269,126L270,125L270,126L269,128L268,129L268,131L269,133L270,135L270,137L271,138L270,139L268,138L267,140L266,141L266,144L266,146L265,147L264,149L262,149L259,150L258,149L258,150L258,151L259,154L260,156L258,156L259,158L258,160L256,160L255,162L255,164L253,166L251,166L250,165L248,165L247,164L246,164L246,166L244,166L242,167L240,167L238,168L236,169L235,170L235,172L236,174L236,175L237,176L239,177L240,178L239,179L240,181L240,183L239,184L238,187L237,187L234,188L233,188L232,189L233,191L233,193L235,195L233,196L232,197L231,196L230,194L229,193L227,193L225,193L224,193L222,191L222,190L220,190L219,189L218,188L219,187L218,184L218,181L216,180L213,180L212,181L210,182L209,182L208,184L207,184L207,185L205,185L205,184L203,185L203,182L203,181L201,181L200,181L199,178L200,177L199,176L198,175L196,176L195,177L193,177L193,178L192,178L189,177L188,178L187,178L186,178L185,179L183,179L181,181L181,178L179,179L178,179L179,180L177,181L177,179L174,177L172,177L172,176L170,176L170,177L168,178L167,176L164,176L163,175L161,174L159,175L159,176L157,177L156,178L155,179L153,178L152,177L151,177L151,176L150,174L150,172L149,172L149,170L148,169L149,169L150,170L152,170L153,169L155,168L152,166L150,163L149,163L149,162L149,159L149,158L148,157L149,156L149,154L150,152L150,148L149,147L148,144L149,142L149,141L149,138L150,136L148,137L147,135L147,134L146,130L144,128L142,128L142,126L142,123L141,122L141,120L140,119L140,118L141,118L142,117L142,114L141,112L140,111L138,111L139,110L139,108L141,109L142,109L143,110L145,111L147,111L148,112L149,112L153,113L155,112L155,111L157,110L159,110L161,111L163,111L163,114L164,116L162,117L161,117L161,119L162,123L164,126L165,127L165,129ZM351,131L351,133L349,132L348,132L347,131L346,132L344,131L344,132L343,134L341,134L340,135L339,135L337,136L337,137L337,139L338,140L337,142L339,142L339,143L341,143L340,145L339,145L337,145L336,145L336,147L337,149L335,150L335,151L337,151L338,152L337,153L336,155L335,155L334,157L333,158L332,159L331,161L330,162L328,161L327,160L327,157L326,158L325,156L323,157L323,155L322,154L320,152L320,150L319,149L319,147L317,147L316,147L315,149L314,148L313,149L310,149L308,149L306,148L305,150L303,150L302,148L301,147L299,149L298,148L295,147L295,146L293,145L290,144L289,143L288,144L287,145L286,143L284,144L283,143L281,143L281,142L278,143L277,143L275,143L274,144L272,144L271,143L269,143L268,141L267,140L268,138L270,139L271,138L270,137L270,135L269,133L268,131L268,129L269,128L270,127L271,125L269,126L268,125L269,123L269,122L268,120L268,119L268,118L268,116L269,116L269,115L268,116L268,114L268,113L269,112L271,111L270,110L269,109L268,104L267,103L264,101L263,99L262,98L261,97L259,96L259,95L258,94L257,94L259,92L260,89L261,87L263,86L264,88L265,88L267,89L267,86L265,86L264,85L263,84L262,83L263,79L265,78L266,79L266,78L264,77L263,76L264,74L264,70L264,69L266,69L264,67L264,63L264,60L265,58L265,56L265,55L264,51L265,50L267,50L268,49L268,48L270,47L272,46L273,45L275,45L276,44L281,44L283,43L284,42L286,43L287,42L288,41L291,40L293,41L294,41L298,39L299,40L299,43L300,44L301,47L299,48L300,51L301,54L304,54L305,56L306,57L307,59L308,59L309,60L310,60L311,58L313,57L314,56L316,56L317,56L318,55L319,56L321,58L321,59L322,59L323,61L322,62L323,64L323,67L323,68L324,70L326,71L329,71L330,69L332,70L331,71L333,71L335,71L336,73L337,77L337,78L337,80L339,82L339,80L343,79L345,80L348,79L350,79L353,82L353,83L356,83L356,84L355,85L354,87L354,89L353,91L356,91L356,92L357,94L356,95L355,96L354,97L354,99L356,100L357,100L357,103L358,103L358,106L357,107L357,109L356,110L357,111L357,112L356,114L354,115L354,117L353,119L351,118L350,119L352,122L351,123L352,124L351,125L351,127L351,128L351,129ZM357,100L360,100L361,101L362,101L365,101L366,101L367,101L368,100L369,99L373,98L373,95L373,94L373,93L375,92L376,90L378,89L380,89L380,90L379,91L379,92L378,95L378,97L378,98L377,99L379,101L380,103L379,105L380,107L380,108L379,109L382,109L383,109L384,109L385,110L387,111L389,112L389,113L390,114L392,114L393,115L394,114L396,116L396,117L396,118L397,118L399,118L400,120L400,122L401,122L401,124L402,125L404,124L406,123L407,122L408,121L410,122L411,122L412,121L414,122L414,123L416,124L418,124L419,124L420,127L421,126L422,126L425,125L426,123L429,123L431,125L433,126L435,125L437,125L440,128L441,129L441,132L442,132L443,134L444,136L445,137L446,138L447,139L446,140L447,141L449,141L451,142L452,140L451,139L452,138L453,138L454,138L455,139L457,139L458,139L458,140L459,142L459,143L461,142L463,143L463,142L466,142L467,143L469,141L470,141L470,140L473,139L473,140L474,139L474,141L475,142L476,143L477,144L479,144L480,145L481,146L482,145L483,146L485,146L486,144L488,146L489,145L491,145L492,145L492,146L495,147L496,148L498,148L501,148L500,150L498,153L498,154L497,158L496,159L495,159L495,160L493,161L493,163L490,166L489,168L488,169L487,170L488,174L487,175L486,176L486,178L486,181L486,182L486,184L486,185L485,186L484,191L483,192L482,193L481,194L481,196L481,197L481,199L481,202L482,203L483,205L482,207L482,209L481,210L481,211L480,215L480,216L481,217L480,220L480,222L482,223L483,225L483,226L480,228L481,229L480,231L479,232L477,231L478,232L477,234L476,235L474,234L472,235L471,235L470,235L468,234L468,232L467,232L466,231L466,229L465,229L464,226L462,227L461,225L462,223L463,222L462,221L462,219L461,218L460,218L458,217L456,216L455,214L453,214L453,213L451,212L449,211L447,210L446,208L444,209L444,210L441,211L440,210L439,208L437,207L435,208L434,208L432,209L431,209L430,208L429,206L428,204L425,206L424,207L423,208L422,209L422,208L421,207L421,209L419,210L419,212L417,215L415,214L415,216L413,216L412,217L412,219L413,220L412,222L413,224L411,224L409,224L409,223L407,224L405,224L404,225L402,225L402,226L401,228L401,229L400,228L398,228L397,230L396,229L396,228L395,226L394,226L394,224L392,226L390,226L389,225L388,223L387,224L386,224L386,222L385,220L384,219L387,218L386,216L385,214L384,213L383,211L382,213L381,212L382,210L381,209L380,209L379,209L379,207L378,207L377,207L375,207L373,206L372,206L370,207L371,209L369,209L367,210L365,209L363,210L362,210L361,212L360,212L358,210L359,209L358,211L356,210L354,212L354,211L353,211L352,212L351,212L350,212L348,212L347,211L347,209L347,208L346,209L345,209L344,208L346,207L344,206L344,205L343,203L343,202L342,201L341,201L341,200L341,199L339,200L338,200L337,198L335,198L336,196L336,195L336,194L335,193L335,191L334,190L333,189L332,188L330,187L329,188L329,187L329,185L328,185L328,183L328,182L329,181L328,179L330,179L331,178L331,177L332,176L334,174L332,173L330,172L331,170L330,169L331,168L329,167L328,166L328,165L330,165L329,164L331,163L331,161L332,159L333,158L334,158L335,156L336,155L337,153L338,152L337,151L335,151L335,150L337,149L336,147L336,145L337,145L338,145L340,145L341,143L339,143L339,142L337,142L338,140L337,139L337,137L337,136L339,135L340,135L341,134L343,134L344,132L344,131L346,132L347,131L348,132L349,132L350,133L351,131L351,129L351,128L351,127L351,125L352,124L351,123L352,122L350,119L351,118L353,119L354,117L354,116L356,115L357,113L358,112L356,110L357,109L357,107L358,106L358,103L357,103ZM112,231L113,230L114,231L115,231L117,231L117,230L119,228L120,229L122,228L122,230L123,229L123,228L125,227L126,225L126,224L126,223L127,221L128,220L131,219L131,220L132,219L135,219L136,219L138,219L140,219L141,219L142,219L143,217L144,216L145,215L147,215L148,214L150,214L149,213L151,213L152,213L153,215L155,215L158,216L158,214L159,213L160,211L160,210L161,207L162,206L163,206L164,205L165,205L166,205L166,202L167,200L166,199L166,196L165,194L164,190L165,188L167,186L166,184L166,182L165,180L166,180L166,177L167,176L168,178L170,177L170,176L172,176L172,177L174,177L176,179L177,180L179,180L178,180L179,179L181,178L181,181L183,179L185,179L186,178L187,178L188,178L189,177L192,178L193,178L193,177L195,178L196,176L197,175L199,176L200,177L199,178L200,181L201,181L203,181L203,182L203,185L205,184L205,185L207,185L207,184L208,184L209,182L210,182L211,181L213,180L216,180L218,181L219,183L219,187L218,188L219,189L220,190L222,190L222,191L224,192L225,193L227,193L228,192L230,194L231,196L232,197L233,196L235,198L237,199L235,200L235,201L235,203L233,203L233,205L235,206L234,207L234,209L235,210L234,210L233,212L232,212L231,213L232,216L231,216L230,218L227,220L226,221L226,222L225,222L226,223L225,225L223,225L222,225L220,226L220,227L218,226L217,227L218,229L217,230L216,229L213,228L213,227L212,228L212,229L210,231L211,232L211,233L209,236L210,238L209,239L209,240L208,241L207,243L205,245L205,247L205,249L204,250L204,252L203,251L202,252L201,254L200,255L199,255L198,257L197,257L196,257L195,257L196,255L195,254L193,254L191,255L189,255L188,255L187,256L186,256L185,256L184,255L181,256L181,257L181,259L179,260L178,260L177,259L175,260L174,259L172,259L170,260L168,260L169,262L171,263L171,265L170,266L172,268L174,269L174,272L175,274L176,275L177,276L176,277L177,278L177,279L178,280L178,282L178,284L178,285L176,286L177,289L177,290L176,291L177,293L178,292L179,293L180,293L179,295L178,295L176,296L176,297L174,296L173,297L172,297L170,296L169,295L168,297L167,296L165,297L164,296L165,294L164,294L162,294L161,295L160,296L158,296L156,296L155,296L155,297L155,299L152,296L150,294L148,294L147,294L145,294L144,292L144,291L143,290L140,290L136,287L135,286L134,285L133,285L132,283L131,279L130,277L128,274L127,272L124,268L121,266L121,262L122,262L123,261L125,259L126,256L128,255L127,253L126,253L126,252L123,251L122,250L120,250L119,248L122,247L122,245L121,244L122,242L119,242L118,243L117,243L116,242L115,241L114,240L112,242L109,240L110,238L109,236L108,235L109,235L111,233L112,232ZM115,272L114,273L113,273L112,272L112,271L114,271ZM120,259L119,258L117,258L116,257L116,255L117,255L119,256L119,258L121,259L121,261L120,260ZM73,162L74,161L76,161L76,159L77,158L78,157L76,156L78,154L78,153L81,153L82,155L83,155L85,154L86,153L88,153L89,152L90,152L90,154L92,153L93,152L94,152L95,154L96,155L97,155L97,156L96,157L97,158L99,158L99,160L100,161L101,162L101,163L103,165L103,167L105,168L107,170L107,171L107,173L108,172L110,172L111,171L113,169L115,168L116,167L116,166L117,166L118,166L120,166L122,165L122,167L121,168L122,168L123,166L125,170L126,170L127,169L128,169L128,167L129,167L130,167L132,168L132,170L132,171L134,173L133,170L132,168L133,166L134,165L135,164L137,165L139,165L138,166L138,167L138,169L141,170L145,170L148,169L149,170L149,172L150,172L150,173L151,176L151,177L152,177L153,178L155,179L156,178L157,177L159,176L159,175L161,174L163,175L163,176L166,176L166,180L165,180L166,182L166,183L167,186L165,188L164,190L165,193L166,196L166,199L167,200L166,202L167,204L165,205L164,205L163,206L162,206L161,207L161,210L160,211L159,212L158,214L158,216L155,215L153,215L152,213L151,213L150,212L150,214L148,214L147,215L145,215L144,216L143,217L143,218L141,219L140,219L139,219L136,219L135,219L132,219L131,220L131,219L129,220L128,221L126,222L126,224L126,225L125,227L123,228L123,229L122,230L122,228L120,229L119,228L118,229L117,231L116,231L114,231L113,230L112,230L111,231L110,231L110,229L113,229L112,228L110,227L109,227L107,227L105,226L104,228L103,227L100,228L98,227L97,225L96,225L97,224L97,225L99,225L101,226L102,225L103,224L102,221L102,220L100,221L99,221L97,222L96,223L95,222L94,223L92,223L92,222L89,223L88,223L87,225L88,227L89,228L87,228L87,226L87,225L87,224L87,222L87,221L86,220L85,219L85,217L86,216L88,215L87,214L87,215L85,217L85,218L83,216L82,215L80,215L80,213L79,215L77,215L75,213L74,211L74,210L74,209L74,207L74,209L73,211L71,210L69,210L66,208L65,209L64,209L62,208L61,206L60,203L58,202L58,203L58,205L55,205L54,204L52,204L51,204L51,203L50,204L50,205L50,207L49,207L47,207L46,207L43,207L43,205L44,205L44,203L44,201L43,199L42,197L41,196L39,195L38,194L37,195L35,194L34,193L32,193L32,191L33,191L35,191L37,190L38,191L40,190L41,190L43,190L45,189L47,191L48,190L48,189L49,187L48,186L48,185L47,184L45,184L42,182L41,182L40,184L38,186L39,183L38,182L39,181L38,181L39,179L38,177L39,176L39,179L40,179L43,179L44,179L45,180L47,180L48,179L49,180L51,180L49,179L47,178L48,177L46,177L43,177L43,176L45,174L44,174L41,175L40,175L37,176L35,175L34,176L31,176L32,174L32,173L31,171L32,170L33,168L32,167L33,166L34,164L35,163L38,163L39,162L40,162L41,161L42,160L45,161L46,160L48,159L50,159L51,160L53,161L53,159L54,159L57,158L59,159L60,158L61,158L62,157L62,158L62,160L63,161L64,161L65,162L66,163L66,162L66,160L68,159L69,159L71,159L72,160L73,160L74,161ZM20,169L20,167L22,167L22,168L21,169ZM77,219L76,219L74,218L77,218ZM84,234L86,234L86,236L88,237L89,237L88,238L85,238L84,238L82,236L82,234L82,233L84,233ZM254,298L255,297L256,296L258,294L259,295L260,295L261,295L263,296L264,294L265,296L267,294L266,292L268,292L269,294L272,293L273,293L275,293L278,294L279,294L281,294L282,294L283,294L285,294L287,294L287,296L288,297L287,298L288,299L289,299L291,299L292,300L292,302L294,302L294,304L295,304L296,307L297,308L297,310L297,311L297,313L297,315L299,316L298,318L299,319L297,320L297,321L296,323L294,325L292,326L290,327L292,329L292,330L294,332L295,333L296,335L295,335L295,337L294,337L294,339L294,341L295,342L295,343L295,346L294,349L295,350L294,351L292,351L291,350L290,349L289,350L289,352L289,354L287,354L286,356L285,357L283,359L282,361L283,363L282,365L282,367L280,367L279,369L280,371L280,372L280,373L279,373L277,373L274,373L273,374L271,373L271,374L268,375L268,376L267,375L265,375L264,373L263,372L262,371L261,370L259,369L258,370L257,369L255,370L254,370L252,371L253,375L252,376L253,378L252,379L250,380L250,382L249,382L248,383L247,384L249,384L248,386L247,387L246,387L245,389L242,389L242,391L239,394L237,396L235,396L236,398L236,400L236,402L238,402L238,404L238,405L237,406L235,406L233,406L232,405L231,406L231,407L230,409L231,409L232,410L233,411L232,413L231,415L230,415L229,416L231,418L230,419L228,418L227,418L227,419L225,420L225,421L223,422L223,423L222,424L220,423L219,421L218,421L217,422L215,422L214,422L213,424L211,424L210,424L207,425L205,424L203,424L202,425L202,426L201,426L199,426L198,427L198,428L198,429L198,430L195,428L196,428L194,425L194,427L193,427L191,427L189,428L187,429L186,430L188,431L187,432L188,435L186,435L187,438L186,440L185,441L185,442L185,443L184,444L184,445L185,445L185,447L186,447L188,447L190,447L191,447L191,449L192,449L193,451L193,452L193,453L192,454L192,456L193,457L193,456L195,456L194,458L194,459L195,460L195,462L193,461L192,463L193,464L192,467L191,467L191,470L189,469L189,470L188,472L187,473L186,474L186,475L186,477L185,477L183,477L183,478L182,479L182,483L180,483L181,486L181,487L179,488L178,489L177,490L175,490L173,488L172,489L171,491L170,489L169,487L167,486L166,484L164,484L164,483L163,480L162,480L161,481L159,481L157,480L155,480L153,479L150,477L149,476L148,477L147,475L144,474L144,475L142,474L141,473L142,472L143,470L141,471L140,472L139,475L136,474L135,472L137,470L137,468L138,467L139,466L139,463L138,462L137,462L134,461L132,461L131,463L130,462L129,461L128,459L127,459L125,460L124,457L123,457L123,455L124,455L129,454L131,453L132,450L134,447L136,445L137,443L138,440L138,438L139,433L141,427L143,419L144,415L146,405L148,397L148,394L148,392L149,391L150,388L151,386L152,386L153,387L155,388L157,387L157,386L156,384L154,382L152,380L151,381L150,384L149,385L148,387L148,383L150,376L151,368L152,362L154,352L154,348L154,345L154,344L154,342L155,340L157,338L157,337L158,337L159,339L159,340L160,341L161,343L163,344L164,346L166,348L167,350L169,353L169,355L169,358L171,364L173,366L174,368L175,367L173,365L173,363L172,362L172,360L172,357L171,353L171,351L170,349L169,346L168,343L166,341L163,338L162,338L161,337L161,336L159,334L158,333L156,333L155,331L153,330L152,329L152,325L153,324L156,324L155,322L156,321L157,321L158,320L159,318L159,317L158,314L159,314L159,311L158,308L157,306L156,306L154,305L154,304L155,303L155,302L156,301L157,300L158,299L158,296L160,296L161,295L162,294L164,294L165,294L165,295L165,297L166,297L168,297L169,295L170,295L172,297L173,298L174,296L175,297L176,296L178,295L179,295L180,293L179,293L178,292L177,293L176,291L177,290L177,289L177,287L177,285L178,284L177,283L177,281L177,279L177,278L176,277L177,276L176,275L175,274L174,272L175,269L172,268L171,266L171,265L171,263L170,262L168,260L170,260L172,259L173,260L175,260L177,259L178,260L179,260L181,259L181,257L181,256L184,255L185,255L186,256L187,256L188,255L189,255L191,255L193,254L194,255L196,255L195,257L196,257L197,257L198,257L198,255L200,255L201,254L202,252L203,251L203,252L205,254L207,254L208,255L209,255L209,256L208,257L210,258L211,257L212,258L213,258L213,260L213,261L213,262L213,264L215,264L218,265L220,264L222,263L224,264L223,262L223,261L225,261L225,262L228,263L228,265L228,267L230,269L232,271L232,273L232,274L234,275L235,276L236,278L235,279L235,281L235,282L235,284L236,285L238,286L239,285L239,287L242,287L244,289L244,291L244,292L246,293L245,296L246,295L246,297L248,296L250,296L250,295L252,295L253,296L254,297ZM190,460L191,461L190,461L190,462L191,462L192,460L191,459ZM190,466L191,465L190,464L190,462L189,463L189,466ZM144,301L145,300L146,300L146,301L149,301L150,303L151,303L152,304L151,305L149,304L147,303L145,302L143,302L142,301L141,299L143,298L144,300L143,300ZM152,321L151,320L150,318L148,317L147,315L147,314L147,313L146,310L148,311L150,313L152,314L152,315L153,317L154,319L153,321L154,322L152,324L152,323ZM265,505L262,504L263,502L261,502L259,501L257,502L256,500L253,500L252,501L251,503L250,501L250,500L249,499L247,497L246,496L244,497L243,496L242,496L240,497L239,496L238,494L238,493L236,493L233,492L232,491L230,492L228,490L225,489L223,489L222,488L220,489L220,491L219,492L219,493L220,496L220,497L217,497L214,496L212,496L210,497L209,497L207,495L206,496L206,497L205,498L204,496L203,495L202,495L201,494L200,494L198,495L197,495L195,496L192,497L190,496L190,495L189,494L187,490L186,491L183,489L182,488L181,487L181,486L180,483L182,483L182,479L183,478L183,477L185,477L186,477L186,475L186,474L186,473L188,472L189,470L189,469L191,470L191,467L192,467L193,464L192,464L193,461L195,462L195,460L194,459L194,458L195,456L194,455L193,457L192,456L192,454L193,453L193,452L193,451L192,449L191,449L191,447L190,447L188,447L187,447L185,447L185,445L184,445L184,444L185,443L185,442L185,441L186,440L187,439L186,435L188,435L187,432L188,431L186,430L187,429L188,428L191,427L193,427L194,427L194,425L196,427L195,428L197,430L198,429L198,428L198,427L199,426L201,425L202,426L202,425L203,424L204,424L207,425L210,424L211,425L213,424L214,422L215,422L217,422L218,422L219,421L220,422L222,424L223,423L223,422L225,422L225,420L227,419L227,418L228,418L230,419L231,418L230,417L230,415L231,415L232,413L233,411L232,410L231,409L230,409L231,407L231,406L232,405L233,406L235,406L237,406L238,405L238,404L238,402L237,402L236,400L236,398L235,396L237,396L238,395L239,394L242,391L242,389L245,389L246,387L247,387L248,386L249,384L247,384L248,383L249,382L250,382L250,380L252,380L253,378L252,376L253,375L252,371L254,370L255,371L257,369L258,370L259,369L261,370L262,371L263,372L264,373L265,374L266,376L268,376L268,375L271,374L271,373L273,373L274,373L277,373L278,374L278,376L279,377L279,379L280,382L281,382L281,384L281,385L281,387L281,388L282,390L281,392L283,393L283,391L284,391L286,390L287,390L288,391L289,392L292,392L294,391L294,389L296,387L297,384L298,383L298,382L298,381L299,379L300,378L301,377L303,376L304,376L305,377L305,378L305,380L306,379L308,379L308,380L309,381L309,383L310,384L311,383L311,385L311,386L311,390L313,391L314,388L315,387L315,386L316,385L316,383L316,381L318,381L317,380L318,378L319,377L320,379L322,379L323,378L323,377L323,376L325,376L327,374L328,374L329,375L330,376L331,379L331,380L331,381L332,382L333,382L335,381L337,382L337,380L338,379L339,379L340,381L342,381L343,382L345,384L346,385L346,386L347,386L348,389L348,391L348,393L350,395L352,398L352,401L354,402L355,404L355,406L355,408L355,409L358,408L358,409L360,409L360,410L361,411L362,412L364,411L364,410L364,409L365,409L366,408L367,408L369,408L368,410L370,411L370,408L373,408L374,409L375,410L377,410L378,411L378,412L379,413L379,415L381,414L381,416L381,420L382,422L383,422L384,422L386,425L386,427L385,427L385,428L384,429L382,430L382,431L380,432L378,433L379,435L379,437L379,438L378,439L378,441L378,443L377,443L374,442L373,443L372,444L370,447L372,448L371,449L370,450L367,451L365,453L363,454L363,456L360,455L358,454L358,453L359,452L357,451L356,451L354,451L352,452L350,453L347,455L345,457L342,459L341,460L340,460L338,462L336,464L334,467L332,466L331,466L329,466L327,467L324,469L323,470L321,473L319,475L317,478L317,480L315,484L315,485L316,486L315,490L315,493L315,496L315,499L315,502L315,504L316,506L317,508L319,508L319,510L320,511L321,513L319,512L317,513L316,511L315,510L314,511L313,510L312,510L311,511L308,511L306,512L306,513L304,514L304,513L302,513L300,514L300,515L300,518L298,517L297,517L295,518L293,518L292,517L291,516L287,514L286,513L284,512L281,513L280,513L278,514L278,515L277,516L274,517L273,516L272,515L271,513L271,511L269,511L267,510L265,509L264,509L262,509L262,508L263,506L263,505ZM272,510L272,512L274,512L273,510ZM190,466L188,464L190,462L190,464L191,465ZM190,460L191,459L192,460L191,462L190,462L190,461L191,461L191,460ZM381,307L382,305L382,304L382,302L383,300L384,299L384,297L385,295L385,292L386,291L386,290L387,288L389,289L390,289L391,290L393,289L394,288L395,288L397,288L397,291L399,291L401,292L400,294L402,294L403,295L403,297L404,297L406,299L407,298L407,301L409,301L411,300L412,300L412,298L414,297L415,299L416,299L416,300L417,301L418,301L421,301L422,301L423,300L424,298L426,295L428,294L429,292L430,293L433,295L432,298L432,299L432,301L431,302L428,302L427,303L426,305L427,305L426,308L427,307L429,308L431,307L432,307L434,306L434,305L436,304L438,303L439,301L437,301L436,300L436,298L437,296L438,295L440,294L440,295L442,296L442,295L445,294L445,293L446,292L447,293L449,292L451,292L454,292L457,292L456,295L457,296L458,297L460,298L459,300L458,303L458,304L457,305L457,306L461,307L461,309L461,311L463,310L464,311L465,313L466,315L466,316L467,318L466,319L466,321L464,321L462,322L459,323L459,324L459,326L459,329L461,331L463,332L464,333L465,333L467,333L466,336L467,337L467,339L467,341L469,341L469,342L471,342L471,344L473,345L474,346L474,347L474,348L473,349L473,350L472,352L473,353L473,354L472,355L470,357L470,356L469,356L466,357L466,358L465,359L464,359L464,361L462,362L461,360L459,360L458,361L457,361L456,361L454,363L452,362L451,363L450,364L448,364L448,366L447,366L445,366L444,366L443,364L442,363L441,364L439,363L438,364L439,366L438,369L439,370L441,369L442,371L443,372L444,373L444,375L444,377L442,376L440,377L440,378L438,377L437,378L435,377L434,378L432,380L431,379L430,380L429,380L428,381L429,381L427,383L426,384L424,384L423,386L424,387L423,388L422,389L421,389L420,390L416,389L417,392L416,393L415,395L416,396L418,398L416,398L416,399L414,399L412,398L410,398L410,400L410,401L411,401L410,402L409,402L408,402L409,404L409,405L410,405L411,407L412,406L413,407L416,407L416,408L417,409L417,410L419,410L418,412L419,415L418,416L419,416L417,417L416,415L415,415L414,416L415,417L414,417L413,418L412,419L410,419L409,417L407,417L407,414L406,414L404,414L402,413L401,414L399,414L398,412L398,410L399,409L396,410L395,410L394,409L392,410L389,412L387,412L385,414L385,412L384,411L384,409L383,408L381,408L379,409L378,408L378,410L378,411L377,411L375,410L374,409L373,408L371,408L370,410L368,411L369,408L367,408L366,408L365,409L364,409L364,410L364,411L362,412L361,411L360,410L360,409L358,409L358,408L356,409L354,408L355,406L355,404L354,402L353,401L352,398L351,395L349,393L348,391L348,389L347,386L346,386L346,385L345,384L343,382L342,381L340,381L339,379L338,379L337,379L337,382L335,381L333,382L332,382L331,381L331,380L331,379L330,377L329,374L328,374L327,374L325,375L323,376L323,377L323,378L322,379L321,380L319,377L318,378L317,380L318,381L316,381L316,383L316,385L315,386L315,387L314,388L313,392L311,390L311,387L311,385L311,383L310,384L309,383L309,381L308,380L308,379L306,379L305,380L305,378L305,377L304,376L303,376L302,377L300,378L299,379L298,381L298,382L298,383L297,384L296,386L294,389L294,391L292,391L290,391L288,391L287,390L286,390L284,391L283,391L283,393L281,392L281,390L281,388L281,387L281,385L281,384L281,382L280,382L279,379L278,377L278,376L278,374L277,373L279,373L280,373L280,372L280,371L279,369L280,367L282,367L282,365L283,364L282,361L283,359L284,358L286,356L287,354L289,354L289,353L289,351L290,349L291,350L292,351L294,351L295,351L294,349L295,347L295,343L295,342L294,341L293,340L294,337L295,337L295,336L296,335L295,333L294,332L293,330L292,329L290,327L292,326L293,324L296,323L297,321L297,320L299,319L298,318L299,316L297,315L297,313L297,311L297,310L297,308L296,307L295,304L294,304L294,303L293,301L292,300L291,299L290,300L288,299L287,298L288,297L287,296L287,294L287,292L287,291L289,289L293,289L294,288L296,288L299,287L299,285L298,284L299,283L298,281L299,281L300,281L300,280L302,278L303,277L305,278L306,277L307,277L310,275L312,273L315,274L315,276L317,277L319,278L320,279L321,280L324,278L325,278L325,280L327,280L328,278L330,278L330,279L330,281L332,281L333,280L335,280L334,278L335,278L335,276L337,276L338,279L339,280L340,281L340,283L340,284L342,286L342,288L344,289L345,288L346,289L347,291L348,290L350,290L351,292L351,293L351,295L351,297L351,300L350,300L348,301L348,302L348,303L347,305L350,306L351,308L353,308L353,307L355,306L357,307L359,307L359,306L360,307L361,307L361,308L363,308L365,306L366,305L366,303L367,301L369,301L370,301L371,302L372,302L373,301L374,302L375,302L376,300L377,300L378,301L377,303L379,304L379,305L379,306L380,307ZM388,406L387,407L388,407L388,409L389,409L391,410L393,407L394,406L392,404L391,403L389,404L388,405ZM467,387L468,389L467,391L467,392L466,392L465,393L464,394L465,396L465,397L466,398L467,399L466,400L466,403L467,404L469,406L470,408L470,409L472,411L473,410L475,411L476,412L479,412L479,413L480,414L482,415L484,414L485,416L486,415L488,416L489,415L491,414L493,414L495,413L496,412L497,412L497,413L497,414L499,417L499,419L497,420L497,421L497,423L495,424L494,425L493,426L492,428L491,429L492,432L491,435L488,437L487,438L485,438L484,439L482,439L481,441L480,442L478,441L478,442L477,445L477,447L476,446L475,447L473,447L471,448L470,449L470,451L470,453L468,454L467,454L466,455L464,456L463,455L462,456L462,458L461,459L460,460L460,461L457,463L458,464L460,464L461,464L460,465L460,467L459,468L458,469L457,468L456,468L453,470L452,470L450,471L448,471L448,472L448,474L447,474L446,473L445,472L443,473L442,473L441,473L440,474L440,476L440,478L438,477L439,475L437,474L435,475L435,474L431,474L430,473L430,475L429,476L428,477L427,477L426,475L426,474L425,473L423,472L421,472L420,470L418,470L418,471L416,470L415,468L414,469L412,469L409,469L408,469L407,468L408,467L408,465L407,465L408,463L406,461L405,461L404,462L402,462L400,462L395,463L394,462L392,459L392,457L390,457L389,458L388,458L387,460L388,461L388,463L385,462L382,462L380,462L377,461L376,461L377,459L377,457L376,457L374,456L372,456L369,457L363,456L363,454L365,453L367,451L370,450L370,449L372,448L371,448L371,445L373,443L374,442L376,443L378,443L377,442L378,439L379,438L379,437L379,435L378,433L380,432L382,431L382,430L384,429L385,428L385,427L386,427L386,425L384,423L383,422L382,422L381,420L381,416L381,414L379,415L379,413L378,412L378,410L378,408L379,409L381,408L383,408L384,409L384,411L385,412L385,413L387,412L389,412L391,410L394,409L395,410L396,410L399,409L398,410L398,412L399,414L401,414L402,413L404,414L405,414L407,414L407,417L409,417L410,419L412,419L413,418L414,417L415,417L414,416L415,415L416,415L417,416L419,417L418,416L418,415L419,412L419,410L417,410L417,409L416,408L416,407L413,407L412,406L411,407L410,406L409,405L409,404L408,402L409,402L410,402L411,401L410,401L410,400L410,398L412,398L414,399L415,400L416,398L418,398L416,396L415,395L416,393L417,392L416,389L420,390L421,389L422,389L423,388L424,387L423,386L424,384L426,384L427,383L429,382L428,381L429,380L430,380L431,379L432,380L434,378L435,377L437,378L438,377L440,378L440,377L442,376L443,378L444,376L444,374L443,372L442,371L442,369L439,370L438,369L438,366L438,364L439,363L441,364L442,363L443,364L444,365L445,366L446,366L448,366L448,364L449,363L451,363L452,362L453,362L454,363L455,365L455,366L456,368L458,368L459,369L459,370L459,372L459,374L461,375L463,377L465,377L466,376L468,377L469,377L470,378L469,380L470,381L470,382L471,384L472,385L470,385L469,385L468,386ZM394,450L394,452L393,453L393,455L395,455L396,459L398,458L399,459L400,458L401,457L402,456L402,454L399,455L397,452L396,452L394,451ZM451,478L452,477L453,476L453,478ZM450,479L449,478L451,478ZM444,478L444,479L442,480L440,479L442,479ZM388,406L389,404L390,403L392,404L394,405L393,406L391,410L389,409L388,409L387,408L387,407ZM575,534L575,536L575,537L576,539L576,543L575,544L575,546L573,547L571,548L572,549L573,548L574,548L574,550L572,551L572,552L571,554L571,556L570,557L570,558L571,559L570,561L568,561L567,560L566,560L564,560L565,558L564,557L562,556L560,555L558,555L557,555L555,555L555,554L554,553L553,553L552,551L551,550L551,548L552,548L553,547L555,546L556,545L553,544L552,543L550,544L550,542L548,543L546,542L547,541L548,540L547,539L548,539L549,538L550,537L550,535L550,534L549,532L548,532L547,533L545,533L544,533L543,534L543,532L542,531L542,530L544,530L544,528L545,527L547,526L547,524L546,523L545,522L544,522L542,522L540,520L540,518L539,515L541,514L544,514L543,512L542,511L542,510L540,509L539,510L539,508L541,507L540,506L542,505L543,502L542,501L542,500L544,499L544,498L546,497L547,497L548,495L550,494L551,493L553,493L556,492L558,491L558,488L560,487L562,486L563,487L564,486L567,489L568,488L568,487L569,486L568,484L568,482L567,481L568,479L567,477L568,476L568,474L568,472L570,471L572,472L572,473L573,474L573,476L574,478L574,482L574,484L573,489L575,491L576,494L577,494L577,497L577,499L578,500L578,502L578,504L578,507L579,510L579,512L580,515L580,518L580,520L579,521L577,525L576,526L575,528L575,530L575,533Z","voisins":"M242,0L237,3L242,5L243,7L242,11L239,13L235,14L231,14L228,15L226,17L229,16L232,17L233,20L234,21L241,23L246,23L254,22L258,23L259,23L259,26L259,33L257,35L246,40L244,44L243,47L237,46L234,49L228,50L224,52L220,54L217,55L203,52L194,51L182,53L179,53L175,50L171,48L165,47L161,45L164,49L157,53L154,54L151,53L145,54L139,53L140,56L141,59L140,60L139,60L128,57L126,58L125,59L121,58L117,55L113,53L109,51L106,51L91,55L88,59L86,66L83,71L80,75L76,76L72,72L66,68L63,66L62,66L59,67L56,67L51,67L43,69L40,71L33,75L31,77L28,82L25,82L22,79L18,77L14,78L11,79L10,78L10,75L14,71L22,70L30,63L33,59L35,57L37,56L39,56L40,53L51,43L52,41L53,37L54,33L62,31L67,22L68,21L79,21L87,22L95,24L99,25L103,24L106,22L112,14L116,10L120,7L123,4L126,0L242,0ZM124,0L121,3L118,5L110,6L106,8L100,13L98,14L89,12L83,4L79,1L77,0L75,1L71,2L67,1L68,0L124,0ZM172,57L169,59L168,61L166,62L164,62L157,57L155,57L157,55L161,54L164,52L170,54ZM554,224L556,225L558,227L558,231L556,238L554,243L555,247L555,249L559,249L560,249L565,250L569,251L570,253L570,255L575,257L580,259L582,258L587,251L590,252L592,255L592,257L591,264L591,268L593,270L593,272L593,274L590,275L587,274L584,271L581,272L580,273L579,276L578,279L579,281L580,282L582,285L583,289L584,291L581,293L580,293L577,288L575,286L573,286L570,287L564,291L562,291L560,290L558,288L556,284L555,281L551,281L549,282L550,287L550,292L548,296L544,303L542,306L541,308L541,310L542,313L544,315L543,317L540,318L538,317L537,314L533,310L535,306L527,304L524,301L520,297L519,295L519,288L518,287L516,286L513,289L511,292L506,296L508,301L508,302L504,309L503,311L498,315L496,316L488,314L486,314L483,316L478,318L471,320L468,319L467,318L466,316L464,313L462,311L460,309L458,307L456,305L458,299L457,297L456,294L456,292L448,290L443,291L439,293L436,297L436,298L437,301L435,304L431,307L428,307L426,307L426,304L428,302L431,300L431,297L431,294L429,292L429,290L431,287L431,284L432,282L437,277L441,273L442,269L442,264L443,263L449,259L450,258L451,256L456,250L460,244L461,242L462,241L461,240L459,239L458,238L460,234L463,232L466,232L468,233L469,235L471,235L474,235L477,233L479,230L480,228L484,225L487,226L495,226L501,225L505,223L510,223L513,224L515,223L515,222L518,221L519,220L514,220L513,220L512,218L514,216L516,214L518,213L520,213L524,217L526,216L528,216L530,218L539,217L541,217L548,221ZM0,440L15,445L23,445L35,444L40,442L45,444L52,442L55,443L59,446L73,452L77,449L80,448L91,451L101,456L107,457L115,456L122,454L123,453L123,455L124,458L126,459L129,461L132,461L135,462L138,464L138,466L137,468L135,471L134,473L135,474L136,475L138,475L140,473L141,472L142,474L146,476L156,480L160,481L163,481L164,483L169,489L171,489L174,490L177,489L180,488L181,488L183,490L185,491L187,493L190,495L191,496L201,495L203,497L205,497L208,496L214,497L218,497L219,491L220,489L221,489L224,489L234,493L238,495L242,497L245,497L247,498L250,503L250,506L250,508L250,510L251,512L252,512L254,512L256,511L260,509L268,511L270,513L271,515L273,517L274,517L277,515L281,513L288,515L296,517L300,518L300,515L302,514L304,514L306,513L309,511L312,511L316,512L320,513L322,513L323,516L325,518L326,521L323,522L320,522L320,528L321,529L323,530L323,532L324,539L320,544L314,549L285,566L278,574L276,575L254,580L239,585L232,587L223,596L219,600L220,600L0,600ZM414,0L418,6L419,7L419,9L421,11L423,15L423,17L423,19L422,22L419,29L419,31L421,32L421,33L416,39L413,39L413,42L414,43L416,43L418,44L419,47L418,55L414,55L411,55L409,55L407,54L406,53L405,51L405,49L408,46L408,44L409,43L411,37L411,35L410,34L408,33L403,31L401,29L400,27L399,27L397,27L393,28L390,27L386,24L385,20L384,18L383,17L382,18L380,20L377,21L376,19L375,17L374,16L370,20L368,20L366,19L365,17L363,18L361,20L362,23L361,24L358,23L356,22L353,21L348,19L342,21L337,19L334,19L331,17L329,14L331,12L332,11L339,11L344,12L353,18L355,18L357,17L356,16L354,15L351,13L348,11L354,10L353,9L352,6L347,0L414,0ZM356,22L355,24L354,27L349,30L345,32L342,32L341,31L340,30L337,28L334,28L331,29L330,30L329,30L327,29L327,28L326,23L328,22L334,22L338,23L344,24L348,22L352,24ZM346,3L349,6L350,8L346,9L342,5L339,6L337,5L340,3ZM489,436L487,437L487,435L489,435ZM423,90L423,91L423,94L424,98L427,101L429,103L431,105L435,107L437,107L437,109L437,112L436,113L434,115L434,118L433,123L433,126L430,125L429,124L427,124L425,125L423,126L421,127L419,126L418,125L414,124L413,122L414,121L414,120L415,118L416,116L413,111L412,110L410,107L410,106L410,105L410,101L412,99L413,96L414,92L418,87L421,88L422,88L423,90ZM600,424L599,422L597,417L591,413L578,410L560,400L556,400L545,396L539,395L531,400L521,412L514,425L511,427L501,432L491,435L491,431L490,429L492,427L494,423L497,420L497,417L497,415L496,412L494,412L485,415L483,415L476,412L469,408L466,405L465,402L466,400L465,398L464,395L465,392L467,388L468,386L470,385L470,384L469,378L468,377L466,376L464,376L461,375L458,373L458,370L456,368L454,365L454,362L456,361L459,361L462,361L467,356L469,356L471,355L472,349L473,347L472,345L467,341L465,337L462,332L459,330L458,328L458,326L459,324L464,321L467,318L468,319L471,320L478,318L483,316L486,314L488,314L496,316L498,315L503,311L504,309L508,302L508,301L506,297L511,292L513,289L516,286L518,286L519,288L519,295L520,297L524,301L527,304L534,305L533,310L537,314L538,317L540,318L543,317L544,315L542,313L541,310L541,308L542,306L544,303L548,296L550,292L550,287L549,282L551,281L554,281L556,284L558,288L560,290L562,291L564,291L570,287L573,286L575,286L577,288L580,293L581,293L583,292L583,289L582,285L580,282L579,281L578,279L579,276L580,273L581,272L584,271L587,274L590,275L593,274L593,272L593,270L591,268L591,264L592,257L597,257L600,257L600,424ZM600,482L599,481L600,479L600,482ZM530,600L529,597L530,591L530,589L534,592L536,592L541,593L545,591L550,589L555,585L562,576L566,574L568,571L569,568L571,567L573,570L576,570L580,572L582,574L584,577L586,578L588,579L587,580L585,584L586,585L589,586L591,590L596,600L530,600ZM533,582L531,584L529,584L530,582L532,579L534,577L535,578L534,580ZM600,220L599,220L596,219L590,220L588,220L587,227L586,230L584,233L582,235L580,235L580,233L580,231L578,230L576,230L575,230L575,228L574,226L573,225L571,224L566,222L562,221L561,222L559,224L555,223L554,224L548,221L541,217L539,217L530,219L528,216L527,216L525,217L520,213L518,213L516,214L514,216L512,218L513,220L514,220L518,219L519,221L515,222L515,223L513,224L510,223L505,223L501,225L495,226L487,226L484,225L482,225L480,221L480,216L482,208L482,203L481,200L482,195L485,188L487,180L487,173L489,168L491,164L498,154L498,149L496,148L493,147L486,146L479,145L476,144L473,140L471,141L468,142L464,143L461,142L459,143L458,143L457,140L455,139L453,138L451,139L450,140L449,142L447,141L442,134L441,133L441,131L440,129L437,126L434,126L433,126L433,123L434,118L434,115L436,113L437,112L437,109L437,107L435,107L431,105L429,103L427,101L424,98L423,94L423,91L423,90L425,84L431,79L430,74L430,71L429,70L425,69L424,68L424,66L426,64L423,61L422,59L418,56L419,47L418,44L416,43L414,43L413,42L412,40L415,40L421,33L421,32L419,31L419,29L422,22L423,19L423,17L423,15L421,11L419,9L419,7L418,6L414,0L600,0ZM356,22L358,23L361,24L362,23L361,20L363,18L365,17L366,19L368,20L370,20L374,16L375,17L376,18L376,20L380,20L382,18L383,17L384,18L385,20L386,24L390,27L393,28L397,27L399,27L400,27L401,29L403,31L408,33L410,34L411,35L411,37L409,43L408,44L408,46L405,49L405,51L406,53L407,54L409,55L411,55L414,55L418,55L422,59L423,61L426,64L424,66L424,68L425,69L429,70L430,71L430,74L431,79L425,84L423,89L422,88L421,88L418,87L414,92L413,96L412,99L410,101L410,104L410,106L410,107L412,110L413,111L416,116L415,118L414,120L414,121L413,122L410,122L406,123L404,124L403,124L400,122L397,118L395,116L394,115L392,114L389,113L387,111L385,110L382,109L380,109L379,106L379,102L377,100L379,90L378,89L376,90L374,93L373,95L372,98L368,100L362,101L355,100L354,99L354,97L355,95L356,93L354,91L354,88L355,86L355,85L350,81L347,80L344,80L341,79L340,80L339,81L338,82L337,81L336,73L334,72L330,71L325,71L323,69L322,66L322,62L320,58L319,57L317,56L314,56L311,59L309,59L305,57L302,54L300,50L299,48L300,46L299,44L298,41L297,38L312,29L321,24L326,23L327,28L327,29L329,30L330,30L331,29L334,28L337,28L340,30L341,31L342,32L345,32L349,30L354,27L355,24ZM261,508L256,511L254,512L252,512L251,512L250,510L250,508L250,507L250,503L252,502L253,501L256,501L262,503L263,504L262,507Z"},"europe":{"w":700,"h":620,"fond":"M216,383L213,383L215,383ZM208,299L206,301L206,298L208,296L209,298ZM216,344L213,344L210,346L207,345L205,343L204,341L201,341L203,340L200,339L199,338L197,338L194,339L193,337L192,334L194,333L196,332L200,331L203,330L205,328L207,326L206,324L206,322L204,320L202,321L203,319L205,317L208,315L211,315L214,315L216,315L218,317L217,314L219,316L219,313L220,311L220,308L222,306L223,303L221,303L219,301L217,297L219,292L221,290L224,290L220,289L218,290L215,291L213,291L211,290L208,289L207,288L206,290L204,287L204,285L207,283L209,280L211,278L209,274L210,272L213,271L211,269L209,269L207,271L208,268L211,266L207,267L206,269L206,271L202,278L200,278L202,274L204,271L204,267L206,264L207,262L209,260L210,258L207,259L204,259L204,256L206,254L209,251L209,249L208,246L209,244L209,242L210,240L214,239L214,236L215,234L217,233L218,231L218,229L221,229L223,229L226,230L229,230L232,231L236,231L235,233L234,235L231,237L228,239L225,240L226,242L224,244L225,246L227,246L230,245L232,246L234,246L239,248L242,248L243,251L241,253L240,256L237,261L235,263L233,265L231,266L228,266L226,267L228,267L232,269L230,270L226,272L223,272L221,271L227,274L229,273L231,274L235,276L237,281L238,283L238,288L239,292L239,296L240,298L243,300L245,303L246,305L249,308L247,311L249,314L249,317L247,315L244,314L249,319L250,321L250,324L249,326L247,328L249,330L251,328L254,328L257,329L259,329L262,333L262,336L262,339L260,342L258,345L256,346L254,348L251,348L252,350L251,351L249,351L249,353L251,354L255,354L256,358L252,359L251,361L248,361L245,362L243,363L239,361L236,361L233,361L231,360L228,358L225,360L222,360L220,361L217,360L214,360L212,358L210,357L206,358L204,361L202,364L200,362L198,361L196,360L194,360L191,360L188,362L186,363L185,362L182,362L185,360L187,358L189,357L191,355L195,353L195,351L198,350L200,347L204,347L206,348L208,349L210,349L214,347L216,345L219,342ZM207,314L206,316L204,314L204,312L207,312ZM258,204L258,200L258,202ZM256,203L257,205L256,209L255,212L254,214L254,211L255,209L252,208L255,206L254,204L255,202ZM261,199L260,201L260,199ZM235,228L234,226L235,228ZM237,225L239,226L236,226L234,224L236,222L237,224ZM240,223L238,221L240,222ZM207,278L205,277L205,275L206,273L207,276ZM204,262L200,262L201,259L200,258L202,257L203,259ZM199,268L199,270L199,272L197,273L197,270L195,271L196,269L198,268ZM200,270L201,268L203,266ZM208,229L207,232L204,233L203,235L201,237L199,237L200,235L200,233L200,231L203,231L204,229L208,227ZM205,243L205,246L207,247L207,250L205,251L205,248L203,248L202,245L200,244L201,242L204,241ZM197,238L197,240L194,239L196,238ZM194,247L193,245L194,242L194,247ZM191,297L189,297L187,296L188,294L186,293L185,290L183,291L182,293L179,293L177,291L175,287L179,286L178,284L180,283L183,282L184,280L186,279L189,278L191,278L194,278L196,279L197,281L198,285L199,287L197,288L199,289L200,292L198,291L198,294L197,296L195,297L193,298ZM230,362L228,363L225,361L227,360ZM647,381L643,383L640,384L639,387L636,389L635,392L632,392L629,395L627,396L625,397L622,402L621,406L619,408L620,405L620,403L618,405L617,407L618,410L620,414L618,414L616,411L613,412L610,411L608,411L605,410L604,413L600,413L596,414L591,417L586,415L584,415L585,414L583,412L580,412L583,411L586,411L588,411L590,408L588,409L585,410L583,408L583,406L582,404L580,403L579,401L580,403L582,405L582,408L580,410L579,408L577,411L575,412L571,414L571,417L570,422L568,427L566,428L564,430L562,430L562,432L564,436L560,436L558,437L557,438L554,439L550,440L547,438L550,437L549,434L551,432L551,429L553,427L553,425L552,422L552,420L555,421L556,420L559,420L562,420L564,419L562,417L561,414L558,412L556,411L555,409L555,406L553,406L551,404L550,402L550,400L549,397L547,397L544,395L541,395L539,395L537,394L534,393L532,392L530,392L527,393L524,395L520,397L519,398L517,400L516,402L514,403L511,404L509,405L506,407L504,409L500,407L498,406L496,407L494,407L490,407L487,408L484,406L483,408L481,409L480,407L478,407L476,405L474,404L472,400L473,398L474,395L475,393L477,392L476,390L476,388L475,385L475,383L477,380L478,378L480,374L481,373L483,370L487,368L487,366L486,363L487,361L485,359L484,357L482,355L481,353L480,351L481,349L483,349L485,348L486,346L488,343L492,343L493,342L495,341L498,341L501,341L505,341L509,341L511,341L514,341L516,343L519,342L521,344L522,342L524,342L526,341L529,341L530,342L532,340L534,339L536,340L537,342L539,340L543,339L545,338L547,340L550,341L550,338L549,336L548,334L549,332L550,329L551,327L553,327L556,325L558,324L560,325L562,323L563,320L566,319L568,319L570,317L573,316L576,315L578,316L581,320L585,322L584,324L584,326L585,328L586,330L588,330L591,331L593,329L596,331L598,332L599,334L600,337L602,339L604,340L606,338L608,338L610,339L613,339L615,338L617,336L620,334L622,334L624,336L625,337L629,338L631,338L631,336L634,337L636,336L639,337L641,336L643,337L647,337L649,338L651,336L652,339L654,340L653,343L652,346L654,348L653,350L653,353L656,353L657,355L657,357L658,361L659,363L655,365L653,366L650,367L649,370L647,372L645,374L646,376L647,378L647,381ZM586,416L582,417L580,416ZM538,529L535,530L537,528ZM700,543L700,543L698,545L695,546L692,547L690,546L688,546L686,548L686,552L689,555L687,557L686,561L685,562L685,564L682,564L680,560L678,558L680,554L681,551L680,549L678,548L676,549L675,551L674,553L671,556L668,556L665,555L663,554L660,555L657,560L655,565L651,569L649,570L644,572L642,573L640,574L637,574L634,574L630,570L628,569L625,569L618,567L613,568L609,569L609,574L609,578L607,579L604,580L601,583L595,583L593,582L591,579L589,577L587,577L585,577L581,576L579,577L578,579L576,580L576,578L573,579L571,581L568,581L570,579L574,578L576,576L577,574L570,575L566,576L568,573L565,571L563,570L561,567L562,565L562,562L560,561L557,560L555,559L553,559L550,559L548,558L549,557L548,553L550,552L551,554L552,556L555,555L558,554L555,553L553,551L554,549L555,547L552,546L552,543L550,541L551,538L552,537L546,538L542,539L542,536L541,533L543,530L544,527L547,523L550,522L553,521L556,522L559,521L559,519L562,518L566,519L570,518L575,517L573,516L573,513L580,510L583,509L577,509L574,508L573,505L573,503L575,503L583,502L588,500L594,501L599,499L600,495L607,488L609,486L611,484L616,481L619,478L630,475L636,473L639,471L641,471L642,474L647,475L651,473L656,476L659,478L661,476L663,475L666,475L672,476L676,475L678,476L684,475L686,474L689,471L695,468L700,468L700,543ZM557,494L558,498L561,501L563,502L571,503L572,505L572,507L570,508L563,508L561,509L559,510L557,510L554,512L554,514L552,517L549,520L547,521L544,526L543,528L541,526L542,524L546,521L544,520L542,520L538,521L537,519L539,517L540,515L540,513L539,510L541,508L542,505L540,504L538,503L539,500L540,498L542,497L544,496L547,495L549,495L551,496L554,495ZM313,620L313,620L313,617L312,615L313,612L314,610L314,607L313,604L315,602L316,600L318,599L321,596L324,594L333,591L335,592L335,595L335,593L338,593L339,596L341,599L342,602L344,599L347,598L349,596L351,598L351,600L350,601L347,606L345,607L343,608L343,611L343,613L344,616L347,618L350,620L313,620ZM700,616L699,615L697,615L697,613L695,609L694,607L693,606L694,603L695,601L694,600L694,597L695,596L698,595L697,593L698,591L699,589L697,585L695,584L695,582L693,582L691,583L689,584L687,581L686,578L685,575L684,573L681,570L681,565L681,564L685,564L685,562L686,561L686,558L688,556L686,553L686,548L688,546L690,546L692,547L695,546L698,545L700,543L700,616ZM336,424L337,426L336,428L335,431L338,432L340,434L343,435L345,433L346,435L346,437L346,440L343,439L341,441L342,443L342,445L341,444L338,443L336,444L335,442L333,441L332,444L330,447L329,449L330,451L327,449L325,447L323,445L323,442L321,443L319,444L318,447L316,449L313,448L310,449L308,450L306,447L305,445L305,443L305,441L303,440L300,441L299,443L297,444L297,442L297,440L298,438L300,436L301,434L304,431L306,429L308,427L307,425L309,423L311,425L314,423L315,422L319,423L322,422L324,423L324,420L326,420L328,421L332,422L334,423ZM425,254L423,256L423,260L423,263L421,265L420,267L419,269L419,267L418,265L418,263L417,259L418,258L420,255L423,254ZM404,281L403,278L405,271L406,268L407,265L407,270L406,272ZM358,237L359,239L361,238L361,235L362,233L361,231L361,229L362,226L363,224L365,223L367,221L368,218L368,214L367,210L366,207L366,205L369,204L369,202L370,200L369,198L368,196L366,194L365,189L366,186L364,179L364,176L364,173L364,170L363,167L365,164L366,161L367,158L368,156L371,154L373,154L376,154L378,155L379,152L379,148L377,146L377,142L378,139L380,135L381,133L381,127L382,125L381,122L381,119L383,118L386,117L387,113L389,108L392,104L393,102L392,99L390,96L391,95L393,93L394,88L397,86L399,85L401,86L402,84L403,82L402,80L402,78L403,76L406,77L409,77L412,78L414,78L413,75L415,73L415,70L414,67L416,66L418,67L420,69L422,71L424,73L426,74L429,75L431,76L434,78L435,80L437,81L437,84L438,87L438,89L440,91L441,93L440,95L441,97L442,99L443,101L443,104L443,106L442,109L443,111L445,112L446,115L447,118L444,118L441,119L439,119L437,119L435,121L435,123L433,125L431,127L431,129L431,132L430,134L429,136L430,139L431,142L432,144L430,146L429,148L428,153L426,155L424,157L422,158L421,161L418,161L417,163L416,165L414,166L413,169L412,171L411,172L409,173L409,175L408,178L406,179L405,181L407,183L406,186L405,189L406,191L404,193L404,195L404,197L405,199L405,204L406,207L407,209L409,210L412,210L413,213L415,214L417,217L419,218L420,220L421,223L419,225L417,228L415,229L413,230L415,230L417,229L417,233L415,235L413,237L410,239L407,241L403,242L400,242L403,243L405,245L403,246L404,248L404,250L404,254L403,256L403,259L404,261L403,265L403,267L403,271L402,274L401,276L400,282L398,284L396,283L394,284L391,284L389,284L388,286L386,286L384,289L384,291L385,294L383,297L380,296L376,298L371,297L372,295L372,292L371,289L369,285L368,282L370,283L370,281L372,279L370,276L368,274L365,267L364,263L362,261L361,259L361,255L359,252L358,249L357,247L357,243L357,240L356,238L357,236ZM229,560L227,560L229,560ZM251,544L254,545L255,546L254,549L252,551L250,552L247,551L246,548L244,548L241,547L247,543L252,541L252,544ZM266,545L262,543L261,541L263,541L265,542L266,544ZM228,556L226,556L226,554L230,553L229,556ZM201,477L202,479L204,480L204,482L205,483L209,486L211,486L213,489L215,489L217,490L219,492L222,492L224,492L227,493L228,491L232,492L234,494L236,496L236,498L239,498L241,499L242,501L245,500L247,501L249,502L252,501L255,501L257,501L258,503L256,504L257,507L257,509L254,512L244,516L242,518L235,519L230,520L228,520L225,523L225,525L223,527L218,531L215,534L213,535L211,537L207,543L207,550L209,553L211,555L211,557L208,558L203,560L201,562L199,564L198,567L197,569L196,571L196,573L194,573L189,572L184,574L182,577L179,581L176,583L174,582L170,581L167,582L163,581L159,581L157,580L154,579L147,578L144,579L142,581L138,580L135,580L132,583L130,584L128,585L125,584L124,582L122,579L121,575L120,573L122,570L120,568L116,562L112,561L109,561L109,557L110,554L111,552L114,550L115,548L118,548L119,546L115,541L117,538L118,536L121,534L122,532L120,530L120,527L120,525L118,521L123,522L126,520L127,518L126,515L128,513L130,512L130,510L131,508L131,505L131,501L133,500L135,499L137,498L139,497L141,495L141,493L139,492L139,490L139,488L137,487L134,486L132,485L129,487L127,486L123,485L121,485L120,483L121,482L121,479L117,479L115,480L112,481L113,478L115,476L115,474L115,472L116,470L114,470L115,467L113,465L113,463L114,460L116,459L118,458L121,459L124,459L126,459L127,457L130,455L134,455L136,456L138,459L140,461L145,461L150,462L154,463L156,464L160,466L162,467L169,470L171,470L175,470L178,471L180,471L182,472L186,474L188,473L191,475L194,477L198,477L200,477ZM475,392L474,394L474,397L472,400L472,403L468,405L466,403L465,402L462,403L460,403L456,403L454,404L453,407L451,409L449,410L447,409L444,410L442,412L438,413L437,415L437,417L434,418L430,418L428,418L426,418L423,417L421,415L418,414L417,412L416,409L416,406L417,404L418,401L422,401L425,400L426,398L428,397L428,394L431,392L432,390L434,390L437,390L439,391L440,389L441,387L443,389L445,390L445,393L449,393L449,391L451,390L454,389L456,390L458,389L460,388L465,387L468,388L469,390L471,391L474,392ZM414,440L412,439L411,442L409,442L407,444L405,445L404,447L405,449L404,451L402,452L401,453L401,455L400,458L397,457L394,457L393,455L391,457L388,458L386,457L382,458L383,456L383,453L381,452L382,450L381,448L380,446L380,443L382,442L384,441L386,441L389,442L391,442L393,441L395,439L399,438L402,438L404,437L407,437L408,435L411,434L412,436L413,438ZM471,462L474,463L476,464L479,464L481,465L483,463L486,463L486,465L486,467L488,468L487,471L486,473L485,476L485,478L487,480L488,482L491,483L494,486L493,489L491,491L489,492L489,494L489,496L490,498L489,500L487,500L485,502L482,502L480,503L478,502L480,497L476,495L475,493L472,491L470,490L468,489L466,489L466,491L465,493L463,496L461,494L458,492L455,491L451,488L449,487L449,485L451,485L452,482L450,480L448,479L451,478L450,475L448,473L446,471L447,468L448,465L447,463L445,464L444,460L447,459L444,456L443,454L442,452L441,450L441,447L443,446L445,445L447,444L449,442L452,442L455,442L457,443L459,445L461,447L463,449L463,451L464,453L466,454L469,455L471,456L471,458L473,460L471,461ZM700,426L696,425L694,425L691,426L689,427L688,429L681,427L678,425L669,422L664,422L657,419L654,421L652,420L650,418L645,417L641,417L643,414L641,413L644,412L647,413L651,410L650,408L650,405L651,402L650,399L653,398L654,396L656,395L653,394L650,392L646,391L647,389L649,387L651,387L651,385L653,383L657,379L658,377L657,375L654,377L652,379L652,376L650,378L647,381L647,379L646,377L645,374L647,372L649,370L649,367L652,366L655,365L658,364L658,362L658,358L657,356L656,354L653,353L653,350L655,349L652,348L653,345L654,342L653,339L652,338L650,337L647,337L645,336L642,336L640,337L637,337L635,336L631,336L631,338L629,338L625,337L624,336L622,334L620,334L619,335L615,337L614,339L611,339L609,338L607,338L605,339L603,340L601,338L600,336L598,333L597,331L595,330L592,330L590,330L586,331L585,328L584,326L583,324L585,323L581,320L579,317L577,315L575,316L572,316L568,319L566,319L564,319L563,323L561,325L558,324L557,323L555,320L554,317L553,315L552,313L550,312L550,309L551,308L554,308L557,308L558,307L560,305L561,303L561,301L558,300L558,298L555,297L553,297L551,298L551,296L548,293L546,292L544,290L542,289L542,287L540,286L538,285L538,283L538,280L537,278L536,275L536,273L534,272L531,270L529,269L526,270L524,271L522,273L521,272L521,270L518,269L515,271L514,269L511,269L509,269L509,266L507,263L506,261L504,258L502,259L502,256L502,254L502,251L499,249L497,248L497,246L498,244L500,242L498,240L497,238L496,236L496,233L494,229L494,226L495,223L496,221L497,219L497,216L496,213L495,211L498,212L498,210L501,209L503,208L503,205L508,205L512,205L511,203L509,202L506,201L502,202L499,201L497,199L497,196L494,198L491,199L493,195L494,192L496,190L498,187L499,184L501,181L502,179L503,176L505,172L506,170L508,165L509,162L510,158L510,154L509,153L507,151L504,149L501,147L499,146L496,144L497,142L497,139L498,137L497,135L494,133L492,131L492,128L492,127L489,126L488,125L487,123L488,121L487,120L486,116L486,113L488,112L488,110L486,106L484,104L482,101L480,99L479,96L477,94L476,92L477,90L477,88L478,85L479,83L479,81L479,79L475,75L474,73L472,73L469,72L468,70L467,67L467,62L465,61L466,59L468,57L469,53L471,51L473,49L473,47L475,47L477,45L476,42L479,43L481,40L481,38L484,38L488,39L489,41L484,42L485,44L487,44L490,44L492,44L493,46L493,49L494,46L498,44L502,45L504,43L508,43L513,45L522,48L527,51L529,52L536,54L537,52L539,53L543,56L545,56L547,56L549,60L551,63L553,64L554,68L552,77L551,80L546,85L543,88L538,89L533,88L531,88L527,89L521,90L515,88L513,89L510,87L507,87L503,87L500,85L497,83L494,84L496,84L498,86L500,88L502,90L504,90L505,92L507,92L508,95L512,95L515,96L518,98L519,100L519,103L519,106L518,108L520,110L521,111L523,114L524,117L526,120L528,122L530,123L532,122L537,124L538,126L542,126L544,126L547,126L549,125L550,123L550,120L549,119L547,117L544,118L541,117L538,114L536,113L535,111L536,106L541,106L545,108L548,107L553,108L558,109L559,107L560,105L562,104L561,102L559,100L556,97L554,95L553,92L555,89L556,87L556,84L559,82L560,80L561,77L562,73L564,72L567,72L569,70L572,71L573,73L575,73L578,74L576,71L576,68L575,63L574,61L573,59L571,57L568,57L566,55L565,49L564,43L563,41L562,39L555,36L559,35L565,32L568,31L570,31L573,33L576,35L579,37L580,38L577,40L574,43L572,49L573,51L578,52L581,54L583,56L585,55L588,54L592,50L592,48L590,44L590,41L589,39L590,37L592,35L592,33L594,31L596,25L597,23L599,19L600,17L602,14L604,12L606,12L607,14L608,11L606,9L606,7L608,2L609,0L610,0L612,1L612,5L615,7L614,9L613,12L617,10L618,8L620,7L622,7L621,4L621,2L622,0L700,0ZM529,108L530,111L528,110L528,108ZM589,8L590,10L588,12L588,14L586,17L584,19L580,17L579,15L578,12L578,9L579,6L586,6ZM446,294L443,299L446,300L449,299L449,296L449,294L451,294L453,295L455,296L458,296L462,295L463,297L464,302L464,304L465,306L459,307L454,308L450,308L445,308L441,308L438,309L435,309L437,305L438,303L438,301L442,300L444,297L445,295ZM604,413L604,411L608,411L610,411L613,412L616,411L618,414L620,414L625,417L626,418L629,418L630,416L633,416L635,414L637,413L639,415L639,418L637,420L635,421L634,422L631,421L629,422L628,424L626,426L624,428L620,431L618,435L617,437L615,438L612,439L609,437L609,435L609,431L608,429L606,428L603,428L600,427L596,428L597,423L600,420L603,417L605,415ZM547,438L549,440L554,440L557,438L558,437L560,436L562,436L564,437L565,442L564,444L559,447L558,445L557,447L557,450L558,452L556,454L557,461L557,464L555,465L553,465L551,465L548,462L547,463L543,463L539,462L536,462L532,464L529,466L526,469L525,471L522,473L518,473L514,473L509,473L507,474L504,474L499,474L495,474L491,475L491,473L492,471L489,470L487,468L485,466L486,464L485,462L481,465L479,464L476,464L474,463L471,462L473,461L471,459L472,457L469,455L466,454L464,453L463,451L463,449L461,447L460,446L458,445L456,443L459,441L461,441L462,439L465,439L466,437L467,435L467,433L469,431L469,428L470,426L471,424L472,421L473,419L473,417L474,415L476,413L478,413L481,410L483,408L484,406L487,408L489,407L493,408L496,407L498,406L500,407L503,409L505,409L509,405L511,404L514,403L516,402L517,400L519,398L521,397L523,397L525,399L527,401L528,403L529,404L531,407L534,410L536,411L537,413L540,414L542,417L543,419L543,422L544,424L544,428L544,430L545,433L546,435L546,437ZM113,481L116,479L119,479L121,481L120,483L120,485L122,485L126,485L128,486L131,487L132,485L136,487L139,487L139,490L139,492L141,493L142,495L139,497L137,498L135,499L133,500L131,501L131,504L131,507L130,510L130,512L128,513L126,515L127,517L126,520L123,522L119,521L119,523L120,527L120,530L122,532L121,534L118,536L117,538L116,540L117,546L118,548L115,548L114,550L112,551L110,554L109,557L109,561L103,562L99,560L95,558L92,558L89,558L90,556L92,552L93,549L94,547L94,545L96,540L96,536L99,537L97,535L93,535L92,531L95,531L97,530L98,527L100,526L98,526L95,529L93,530L91,529L91,527L93,523L94,521L95,519L98,517L101,513L104,509L104,507L107,502L109,500L110,497L111,494L111,491L111,487L112,485L112,482ZM480,351L481,353L482,355L484,357L485,359L487,360L486,362L487,364L487,367L484,369L482,372L480,374L478,378L477,380L475,383L475,385L476,387L476,389L478,391L475,392L471,391L469,390L468,388L465,387L462,388L460,388L458,390L455,389L453,389L451,390L449,392L447,393L446,391L444,390L442,387L440,388L439,391L437,390L435,389L432,385L432,383L430,383L427,382L425,383L422,381L423,378L420,378L417,377L414,376L415,379L413,380L410,379L408,378L407,376L409,374L407,373L405,373L403,372L399,371L397,369L395,368L394,370L393,368L394,364L393,362L391,359L391,357L390,355L390,353L391,351L390,348L389,347L389,343L388,341L385,339L384,337L386,335L387,332L385,326L385,324L387,325L388,322L386,322L384,320L389,319L395,317L400,314L403,314L405,311L406,309L409,308L413,306L418,304L420,304L423,303L425,304L427,306L424,305L425,308L428,311L433,310L435,308L438,309L441,308L445,308L450,308L454,308L459,307L465,307L467,306L469,307L471,308L472,310L473,312L475,317L477,322L478,325L479,328L480,330L476,334L475,337L474,339L476,340L477,341L479,342L479,345L479,348ZM417,66L414,67L415,69L415,71L414,74L415,76L414,78L409,77L407,77L403,76L402,78L402,80L403,82L402,84L401,86L399,85L397,86L394,88L393,93L391,95L390,96L392,98L393,101L392,104L389,108L387,111L387,116L385,118L381,119L381,122L382,125L381,127L381,133L380,135L378,139L377,142L375,145L378,147L379,150L378,153L376,154L373,154L371,154L368,156L367,158L366,161L365,164L363,167L364,170L364,173L364,175L364,177L366,184L365,189L365,193L367,195L369,198L370,200L369,202L369,204L366,205L366,207L367,210L368,212L368,216L367,220L366,222L364,223L362,225L361,228L361,231L362,233L361,235L361,238L359,240L358,237L356,236L353,235L352,231L352,228L352,225L351,228L350,230L350,233L348,237L346,238L343,236L343,238L340,240L340,242L337,244L333,249L331,250L329,251L324,253L322,252L319,252L317,251L318,249L315,248L312,246L309,243L308,240L309,236L311,236L313,238L316,236L313,237L312,235L313,233L314,230L316,228L313,229L311,230L308,232L306,233L306,228L308,225L310,224L312,225L314,224L315,223L313,223L312,222L314,219L315,217L317,214L319,216L320,214L322,212L317,213L315,215L313,217L312,219L310,221L308,223L307,225L306,222L307,219L310,218L308,216L308,212L311,209L309,210L307,207L307,205L307,202L310,202L315,201L318,202L320,201L323,202L324,204L324,202L328,201L326,199L327,197L326,199L325,201L322,200L320,199L319,201L316,200L313,200L310,201L308,199L308,196L310,195L309,192L308,191L308,188L312,188L315,189L320,190L322,189L319,189L317,189L314,188L311,187L310,185L310,183L312,183L315,180L317,180L322,180L319,180L319,177L322,177L325,177L327,177L329,178L329,176L331,176L334,175L328,175L326,175L323,175L325,172L328,170L331,169L334,169L335,172L338,174L336,170L334,168L335,166L338,166L336,164L338,161L340,160L342,161L342,164L343,162L345,161L347,163L348,165L351,164L354,164L354,161L356,160L358,159L357,157L359,155L357,155L356,158L351,162L349,163L347,161L345,160L346,157L348,155L350,152L353,148L355,147L357,145L358,144L361,141L358,142L359,140L364,135L367,137L369,135L370,133L367,135L365,134L364,132L365,130L366,128L368,125L369,122L369,120L373,118L375,117L377,116L375,117L373,117L371,114L371,110L373,109L375,108L374,106L377,103L379,101L382,101L386,100L382,99L380,100L380,97L381,96L384,94L386,96L387,98L387,95L385,95L384,93L382,93L381,90L383,88L385,88L384,86L387,84L389,83L390,86L391,88L391,86L390,82L391,80L394,80L397,79L392,78L392,76L394,74L397,72L398,69L401,66L401,63L401,60L403,62L405,63L404,61L405,59L406,57L409,54L410,57L410,60L411,55L412,52L414,55L414,58L412,61L415,58L415,55L414,52L416,51L418,49L421,50L423,52L422,49L420,47L418,46L421,45L423,43L426,42L428,44L429,46L430,48L430,44L432,40L433,38L434,35L434,32L436,29L438,30L440,31L442,30L441,34L440,36L440,40L440,42L442,41L444,34L445,31L446,29L448,31L448,35L448,37L450,35L451,32L451,29L450,27L452,24L455,24L457,27L455,30L457,31L458,35L458,37L458,35L459,31L459,29L460,27L462,27L465,28L467,28L468,30L471,30L473,32L474,34L472,36L469,38L462,39L467,41L468,43L471,44L471,42L473,44L475,42L477,44L477,46L474,46L473,49L471,51L469,52L469,56L467,57L466,55L467,53L468,51L466,46L464,46L461,45L458,43L456,42L454,44L452,45L450,45L449,48L448,50L448,56L447,58L448,61L448,64L446,65L445,67L445,69L443,69L440,69L438,67L436,69L434,71L431,70L428,70L427,68L426,66L424,63L422,62L420,62L419,63L420,66L417,66ZM334,165L332,164L334,163ZM429,33L428,37L425,38L422,39L424,36L426,35L428,33ZM440,26L442,26L444,28L442,28L440,28ZM431,38L431,40L430,42L428,42L428,39L430,37ZM433,37L431,37L431,35L433,36ZM375,83L375,85L373,86L372,84L373,83ZM383,71L385,73L384,76L381,76L379,76L379,74L381,72L382,70ZM409,46L411,48L410,49L408,47ZM415,48L413,48L414,46ZM406,49L409,50L408,52L407,54L405,56L404,58L402,59L400,58L401,56L403,54L404,51L405,49L405,46ZM366,121L366,118L367,120ZM358,140L355,141L356,139L358,140ZM397,58L399,59L400,62L400,64L398,66L395,68L393,68L394,66L394,63L396,62L395,60L397,59ZM387,77L389,75L389,73L391,72L392,74L391,77L389,79L387,80L385,81L383,82L380,84L378,84L379,81L383,79L385,76L385,73L385,70L386,67L387,65L388,67L387,70L388,72L387,76ZM244,21L247,18L249,17L251,17L250,19L248,20L246,20ZM302,370L300,370L298,368L299,366L300,364L298,362L297,361L295,361L293,358L291,358L289,358L287,357L285,358L283,357L279,356L277,355L280,354L284,357L283,354L283,351L284,349L286,347L288,345L289,343L290,341L292,335L293,333L296,333L299,331L300,330L304,327L309,327L311,327L313,327L315,329L317,330L316,334L315,338L312,340L311,342L313,343L314,345L313,347L312,348L311,351L308,352L306,352L304,352L303,353L304,356L305,358L304,360L303,362L302,365L302,367ZM285,358L283,360L280,360L278,359L276,359L278,357L281,358L284,358ZM305,326L302,326L304,326ZM79,620L80,619L92,618L98,616L102,615L105,613L113,603L122,590L125,588L128,588L130,588L130,591L131,593L132,596L135,600L138,602L141,604L146,603L149,604L151,605L154,605L157,606L159,605L161,608L164,609L167,610L169,610L170,613L173,616L174,617L173,620L79,620ZM448,486L450,487L453,490L456,492L461,494L463,495L462,496L460,497L461,499L459,501L457,502L456,500L454,502L453,505L452,508L453,510L453,513L451,511L447,507L443,505L441,503L442,501L441,499L440,496L442,494L442,492L443,490L445,489L445,486L447,486ZM520,397L522,395L526,394L528,393L531,392L533,393L536,393L538,394L540,395L544,395L545,396L547,396L549,399L550,402L550,404L552,405L554,406L555,408L556,410L558,412L561,413L562,415L565,418L562,420L560,419L558,419L555,419L553,419L552,420L552,423L553,426L552,428L551,431L550,433L550,435L548,437L545,437L545,434L544,432L544,428L544,424L543,422L543,419L542,417L540,414L537,413L536,411L534,410L532,408L530,406L529,404L527,401L525,399L523,397L521,397ZM398,616L395,616L398,615ZM479,503L481,503L483,502L486,501L488,501L490,503L493,504L495,505L496,508L498,509L497,515L495,516L495,519L493,520L490,520L487,521L484,524L483,525L480,525L477,526L474,527L472,526L470,524L468,521L467,517L467,514L468,511L470,511L470,508L473,505L476,506L477,504L479,503ZM302,380L302,383L303,384L305,386L305,387L304,390L301,390L299,390L299,388L298,386L298,384L299,382L301,379ZM446,294L446,292L447,289L447,293ZM465,306L464,304L464,302L464,299L462,297L459,296L457,296L453,295L451,294L449,294L448,291L447,288L446,285L446,282L448,279L450,276L454,274L457,274L459,274L461,273L464,274L468,273L472,273L475,273L477,271L480,272L481,273L486,274L489,275L491,277L494,279L496,279L497,281L496,284L499,285L498,288L496,288L495,291L493,292L492,294L492,297L491,300L491,303L493,303L493,305L491,304L489,304L488,306L485,307L485,309L482,311L480,311L478,311L475,312L473,312L472,310L471,308L469,307L467,306ZM689,584L691,583L693,582L695,582L694,584L697,585L699,588L698,591L697,593L698,595L696,596L694,597L694,600L695,601L694,603L693,605L692,607L691,610L688,612L686,613L686,609L686,607L686,605L687,598L687,595L687,592L688,588L689,585ZM497,279L494,279L491,277L489,275L487,274L483,273L480,272L477,271L476,273L473,274L470,273L464,273L462,274L459,274L457,274L454,274L451,276L448,279L445,281L445,278L444,272L444,269L446,267L447,263L447,260L448,256L453,254L455,252L456,254L460,257L463,262L467,263L469,262L472,259L472,256L471,251L470,249L471,247L474,245L476,243L478,243L481,245L483,245L485,246L487,248L489,249L492,248L496,248L498,248L500,250L502,252L502,255L502,259L504,258L505,260L507,262L508,265L509,267L509,269L507,270L506,273L505,275L503,276L500,276L499,278ZM463,496L464,494L466,492L466,490L467,488L469,490L471,490L473,492L476,494L479,496L479,500L479,503L477,504L476,506L474,505L470,507L470,510L468,511L467,509L467,506L465,505L463,504L461,501L460,498L462,496ZM695,620L694,618L696,615L697,615L699,615L700,616L700,620ZM307,449L310,449L313,448L316,449L318,448L320,446L321,443L323,441L323,444L325,446L327,447L328,450L329,449L332,445L333,443L334,441L335,443L338,443L341,444L342,445L342,443L341,441L343,439L345,440L346,437L346,435L349,436L351,437L353,435L355,434L357,433L359,433L363,433L365,432L365,434L366,436L368,438L370,439L372,439L376,440L378,440L382,441L381,443L379,444L381,446L380,449L381,452L383,453L385,455L382,453L380,454L377,453L375,455L372,457L369,458L366,458L366,462L368,465L369,467L368,469L366,470L367,475L368,478L371,482L374,483L379,487L381,488L383,492L385,495L386,501L387,503L390,506L394,510L398,513L402,515L405,515L412,514L414,515L414,517L411,520L413,523L419,526L426,528L429,529L431,531L438,534L443,538L444,540L444,544L444,547L440,546L437,540L432,540L429,539L426,537L424,540L422,544L421,548L422,552L425,553L427,554L429,556L429,560L430,562L427,563L424,564L423,566L423,571L419,575L417,578L416,580L412,580L411,577L413,574L414,571L413,569L415,568L417,567L417,564L415,560L415,557L412,553L411,549L410,547L406,546L400,543L401,541L400,538L398,536L395,537L393,537L394,535L392,534L390,534L386,529L385,527L383,527L380,526L378,527L376,526L374,524L371,523L366,518L364,516L361,513L359,510L357,509L355,508L352,508L353,506L351,503L348,501L347,499L346,497L346,495L345,492L343,490L343,484L340,481L337,480L332,476L328,475L323,475L320,479L317,482L313,484L310,484L311,482L312,480L312,478L309,478L307,477L305,476L304,474L304,471L305,469L305,467L303,466L302,463L303,461L306,460L307,458L306,456L305,453L304,451L306,450ZM344,501L344,503L342,502L344,501ZM410,576L409,578L406,583L405,586L405,588L404,590L406,592L407,595L406,597L405,600L403,602L400,601L398,601L395,597L392,595L389,595L384,593L381,591L379,590L377,589L375,588L373,588L370,586L369,584L370,582L370,580L372,578L374,580L377,579L378,577L381,578L383,579L385,580L389,580L393,580L396,579L399,578L402,577L405,577L407,576L409,575ZM334,533L336,538L335,541L334,543L334,546L334,548L333,558L332,561L330,561L328,560L325,563L323,565L321,564L319,563L317,560L317,555L318,552L319,550L319,548L318,546L319,542L318,539L317,537L316,536L316,532L318,533L321,533L324,531L326,529L328,527L331,527L332,529L334,530ZM685,620L685,617L686,615L686,613L688,612L691,610L690,608L693,606L694,604L694,606L695,608L696,611L697,614L696,615L694,617L695,620L685,620ZM156,290L154,288L156,289ZM186,279L184,280L183,282L182,283L179,283L179,285L176,286L176,290L178,292L180,293L183,293L184,291L186,292L187,294L187,296L189,297L191,297L190,298L190,301L190,304L190,306L189,309L189,312L189,316L187,317L186,319L183,323L183,326L180,326L178,325L176,325L174,325L172,325L170,326L167,327L165,328L163,327L161,329L159,329L156,330L151,330L149,329L147,329L148,327L150,326L146,326L144,326L146,324L148,323L145,323L142,322L144,320L146,319L145,317L146,315L148,316L150,317L150,314L153,312L156,313L159,313L161,313L160,311L157,312L155,312L153,311L150,311L152,310L155,309L157,308L158,305L161,304L157,302L156,300L154,299L152,298L153,295L155,295L156,293L159,293L158,291L157,289L157,287L157,285L159,285L162,285L164,286L165,288L169,288L171,286L174,286L176,284L173,283L170,281L173,280L175,279L175,277L177,275L180,275L182,276L183,278L182,280L184,279L184,276L186,275L188,276L187,278ZM179,83L181,83L184,82L186,83L184,84L181,86L182,88L183,89L182,91L184,93L184,95L186,97L187,98L186,101L186,103L186,105L184,107L183,108L181,110L178,110L177,111L175,114L173,114L171,115L167,114L165,115L161,116L159,117L156,117L154,117L150,116L147,117L145,119L140,118L137,116L134,113L131,111L130,110L131,108L129,107L128,105L127,103L125,103L119,100L117,99L117,97L118,95L119,97L121,98L124,97L126,95L128,95L125,94L125,92L129,91L125,91L125,89L125,86L120,82L117,82L116,80L117,79L120,80L122,80L124,81L126,82L128,82L131,84L132,82L130,82L128,80L130,79L133,78L131,76L130,73L127,72L123,72L121,72L119,69L119,67L121,69L122,67L125,69L127,69L125,67L127,66L126,63L128,64L129,62L131,64L132,66L132,69L134,67L133,64L136,63L134,61L133,60L135,59L137,60L138,64L140,66L140,69L141,70L141,72L139,75L138,76L137,78L137,82L139,80L140,79L142,78L143,80L145,78L147,74L148,73L150,76L150,79L153,76L155,75L158,75L159,78L159,80L159,84L161,81L161,78L164,78L164,81L167,81L169,79L170,81L173,81L174,77L177,77L178,79L179,82ZM472,403L474,404L477,406L479,407L481,408L479,412L477,413L475,414L474,416L473,419L472,421L471,424L470,426L469,428L469,431L468,433L467,435L466,437L465,439L462,439L461,441L459,441L456,442L453,442L450,442L448,443L447,445L445,446L443,446L441,447L438,449L435,450L431,451L428,450L426,448L423,447L421,445L419,444L416,441L414,440L413,438L412,436L411,434L409,434L410,432L413,432L413,429L412,427L412,425L414,424L414,422L412,421L413,419L415,420L418,420L418,418L419,416L421,415L423,417L425,418L428,418L430,418L434,418L437,417L437,415L438,413L442,412L444,411L446,409L448,410L451,409L453,407L454,404L456,403L458,402L461,403L464,402L466,402L467,404L472,403ZM475,568L476,570L478,572L475,572L473,571L472,569L474,568ZM480,577L481,578L479,579L476,577L479,576ZM475,564L474,562L476,564ZM466,551L464,551L462,549L460,547L462,545L463,547L464,550ZM509,554L511,556L513,556L516,557L519,557L521,559L521,562L522,564L525,565L527,567L525,567L522,566L521,564L519,562L517,562L514,562L512,559L509,557L506,556L504,556L506,553L508,553ZM522,524L519,524L519,522L522,522ZM512,600L509,598L512,599ZM569,602L567,600L568,598L569,600ZM562,578L560,576L561,577ZM562,582L563,580L564,578L564,580ZM542,581L540,582L541,578L543,580ZM539,580L537,582L538,579ZM541,587L539,586L541,586ZM556,565L558,565L557,567L554,567L555,565ZM556,585L554,587L554,585ZM530,587L527,589L529,588ZM533,570L530,569L529,567L531,568L533,569ZM537,572L534,572L536,571ZM546,560L543,560L544,558L542,556L543,554L546,554L546,558ZM546,541L548,543L549,545L548,547L544,546L545,544L543,546L540,545L540,543L542,542L545,540ZM534,525L531,525L533,524ZM532,533L532,536L530,535L528,536L527,534L529,533L532,532ZM576,592L574,590L574,588L575,585L579,583L579,587L579,589ZM524,609L526,609L528,607L529,609L531,611L534,610L536,609L540,608L544,609L546,609L550,608L550,610L553,610L556,609L557,607L558,609L557,612L552,613L549,614L544,615L538,617L537,615L535,614L527,614L523,614L521,614L520,612L520,610L522,608ZM538,503L540,504L542,505L542,508L539,510L540,513L540,515L539,517L537,519L535,518L530,518L528,517L525,517L522,520L518,519L516,520L515,522L513,524L509,524L511,527L511,529L513,529L516,530L518,532L515,531L512,530L510,531L511,532L513,534L514,536L509,532L506,532L507,535L510,537L507,537L505,533L502,532L499,531L499,529L496,530L496,532L496,536L500,541L502,544L504,545L506,547L508,550L506,552L505,549L503,548L501,550L503,552L505,553L503,555L500,556L502,557L505,558L508,559L510,561L513,561L514,563L516,563L519,564L520,569L521,571L521,573L518,572L516,571L514,569L512,569L509,570L507,572L509,573L510,576L512,576L514,577L511,580L509,580L508,579L506,578L505,580L506,582L509,586L510,589L510,592L512,595L510,594L507,592L506,590L503,595L504,597L502,594L499,590L497,588L495,590L495,593L493,591L490,588L491,584L489,580L487,579L485,577L483,576L485,573L485,570L489,570L490,568L492,567L496,568L500,569L503,570L505,571L506,569L508,569L507,567L505,567L503,566L500,565L498,564L496,566L492,565L490,566L488,567L486,568L484,565L482,568L480,565L479,563L477,561L476,560L480,559L480,556L478,557L475,557L473,555L471,554L469,553L467,549L465,547L467,548L468,545L468,543L469,541L472,540L472,537L473,535L475,533L476,531L475,528L476,527L479,526L482,526L484,524L486,521L488,520L492,520L494,520L495,516L497,516L500,516L503,514L505,514L507,513L510,512L513,510L516,509L518,511L520,512L523,511L526,513L529,511L532,510L534,510L536,508L536,506L535,504L536,502ZM336,424L334,423L332,422L329,422L326,420L324,420L326,422L323,422L321,423L316,423L314,421L315,417L315,415L317,411L318,409L318,407L320,404L322,402L321,399L319,399L317,398L315,397L312,397L310,396L308,396L306,394L305,391L304,389L305,387L304,385L302,383L302,380L305,377L305,375L303,374L303,371L302,367L301,366L304,364L304,360L305,358L304,356L303,353L304,352L306,352L308,352L311,352L311,350L312,348L314,346L314,344L311,343L311,341L314,340L315,336L317,331L316,329L316,326L317,324L321,323L325,324L326,326L329,326L329,329L330,326L330,322L334,322L337,321L340,326L342,326L338,321L335,321L334,319L334,315L331,314L333,312L335,310L333,308L332,304L334,304L337,305L340,306L342,306L344,307L345,310L343,312L346,311L348,312L351,314L353,313L354,317L352,318L355,319L358,320L360,318L364,317L366,315L369,312L372,313L374,315L377,317L380,317L381,319L381,322L383,323L385,324L385,326L387,331L386,334L385,336L385,339L388,341L389,343L389,346L390,348L390,350L390,352L389,354L390,356L391,359L393,360L394,364L393,366L392,370L390,370L389,368L387,367L388,369L385,371L383,372L381,373L378,374L376,375L374,376L371,377L369,378L367,380L365,379L365,382L366,384L368,385L368,387L368,389L369,391L370,393L372,395L374,396L375,398L378,400L379,401L381,403L383,404L383,407L381,408L379,407L378,410L376,412L373,414L372,415L373,417L374,420L375,422L375,425L372,424L371,422L369,423L366,422L360,424L357,425L356,426L353,427L351,425L349,424L346,424L346,426L344,428L342,427L341,425L339,423L336,424ZM379,313L377,314L375,314L374,311L375,309L377,309L379,311ZM384,320L383,322L382,319L381,317L383,319ZM357,313L355,312L356,312ZM329,306L330,302L329,304L332,304L329,305ZM700,432L699,431L695,432L691,431L688,430L688,427L691,426L693,426L696,425L700,426L700,432ZM333,501L333,503L334,512L332,515L331,519L330,523L326,523L325,521L325,519L323,518L324,515L323,512L322,510L322,508L324,505L327,503L329,502L331,503L331,499L333,500ZM315,422L314,423L311,425L309,423L307,425L308,427L306,429L305,430L302,432L301,435L298,437L297,439L297,441L296,443L298,444L298,442L301,440L305,441L305,443L305,445L306,447L306,450L304,451L305,453L306,456L308,457L307,460L304,461L302,462L303,464L304,466L306,468L304,471L304,473L305,476L307,477L309,478L312,478L312,480L311,482L310,484L307,485L302,489L301,490L299,493L295,494L293,494L289,494L288,492L285,491L284,489L282,489L280,487L278,488L276,488L273,487L271,486L270,484L267,485L259,489L258,491L256,493L256,499L257,501L255,501L252,501L249,502L247,501L245,500L243,501L241,499L239,498L238,496L236,494L233,493L229,491L227,493L224,492L222,492L219,492L217,490L215,489L213,489L211,487L209,486L207,484L205,483L204,480L202,479L200,477L202,476L205,475L208,468L210,459L213,458L213,450L214,447L215,444L216,445L218,448L218,452L219,454L218,447L217,444L214,441L216,440L216,438L216,433L215,431L210,427L209,424L208,422L209,418L207,416L210,414L212,415L210,414L206,413L204,411L205,409L203,409L202,407L200,406L198,405L196,404L191,401L188,401L186,398L184,396L186,396L188,395L186,394L189,393L187,391L184,391L185,388L187,387L193,387L195,388L198,387L202,387L204,388L206,391L209,391L213,392L215,392L220,394L219,391L220,384L219,382L219,379L218,377L221,377L224,377L225,379L225,381L227,382L229,383L232,384L235,385L239,384L242,384L239,383L240,380L245,378L248,377L252,376L253,375L255,374L257,365L258,363L261,361L266,361L267,363L268,365L269,367L271,367L273,368L274,371L276,371L277,374L280,375L282,376L282,379L282,381L284,381L287,381L288,379L288,382L289,384L291,385L293,387L294,389L297,389L299,390L301,390L304,391L306,392L307,396L310,396L311,397L314,397L316,398L319,399L321,399L322,402L320,404L318,407L318,409L317,411L316,413L316,416L315,419L315,422ZM428,212L431,213L429,215L427,217L426,214L427,213ZM447,118L446,115L445,112L443,111L442,109L443,106L443,104L443,102L442,99L441,97L440,95L441,93L440,91L438,89L438,87L437,84L437,81L436,80L434,78L432,76L429,75L426,74L424,73L423,72L421,70L419,68L417,66L419,66L419,63L420,62L422,61L424,63L425,65L427,68L428,70L431,70L433,71L435,70L437,68L439,68L441,69L443,70L445,67L446,65L448,64L448,61L447,58L448,56L447,52L448,50L450,46L452,45L454,44L456,42L458,43L460,44L464,46L466,46L468,50L468,52L466,55L467,57L466,59L465,61L467,61L466,67L468,70L469,72L472,73L474,73L475,75L478,78L479,81L479,83L478,85L477,88L477,90L476,92L477,94L479,96L480,99L482,101L483,103L485,105L488,110L488,112L486,113L486,116L487,118L487,120L488,121L487,123L489,126L492,127L492,128L492,131L494,133L496,134L497,136L498,138L497,142L496,144L499,146L501,147L504,149L506,150L508,152L509,153L510,156L510,160L508,165L506,168L505,172L503,175L502,179L501,181L499,184L498,187L496,189L495,191L493,195L491,199L489,200L486,200L484,202L481,203L481,200L480,202L478,204L476,203L477,205L475,207L473,207L471,209L468,210L466,211L464,212L462,213L460,214L457,214L455,217L455,215L453,213L452,211L452,214L449,215L449,213L450,211L449,209L447,209L444,208L442,207L440,207L439,204L438,201L439,198L439,195L439,193L438,191L438,189L436,185L435,182L435,179L434,177L433,174L433,171L435,168L436,166L435,165L437,163L439,163L440,161L440,159L441,157L443,155L444,152L446,151L447,148L448,146L449,144L450,142L452,139L452,136L453,134L455,132L457,132L457,130L457,128L456,124L456,122L452,119L450,118L448,118ZM445,210L443,209L444,210ZM446,210L448,211L448,213L446,211ZM454,131L452,130L455,129ZM497,248L494,248L490,250L488,249L485,246L483,245L481,245L478,243L476,243L474,245L471,247L471,244L470,241L469,239L468,241L464,240L463,238L461,236L462,234L460,232L460,229L460,227L462,226L464,225L466,222L470,220L475,219L475,217L477,217L483,217L487,218L491,217L495,217L497,217L496,219L495,223L495,225L494,227L496,233L496,236L497,238L498,240L500,242L498,244L497,246ZM454,238L457,238L460,239L458,241L457,242L454,244L452,246L451,249L451,246L448,244L449,242L448,241L450,240L453,238ZM456,234L454,236L451,234L449,234L452,232L452,230L455,231L456,234ZM460,238L457,237L460,236ZM221,167L220,169L219,171L217,168L217,165L219,166ZM369,291L368,293L366,294L365,296L367,297L366,299L364,300L364,304L364,306L361,305L361,303L360,300L358,300L356,298L356,296L355,293L354,291L356,291L358,289L361,289L360,291L362,290L363,288L364,286L366,285L369,286L368,288ZM342,306L340,306L338,306L334,304L332,304L332,302L332,297L330,294L328,293L328,288L328,284L328,281L329,276L332,277L333,278L334,276L335,274L338,274L339,270L337,270L335,272L334,275L332,275L330,274L332,270L333,268L336,268L339,268L342,267L344,263L345,261L348,260L350,259L350,261L350,263L350,267L349,270L348,273L348,277L350,278L353,278L353,281L352,283L350,284L348,283L347,287L347,289L344,289L344,292L342,294L341,296L342,299L340,301L341,303ZM351,293L352,296L352,298L352,301L349,302L345,300L343,297L344,295L348,293L350,294ZM357,305L360,306L361,309L358,309L354,307L354,304ZM351,307L351,305L353,302L352,306ZM368,304L365,305L366,303L368,303ZM349,306L347,304L349,305ZM345,305L343,305L343,302L345,303ZM392,302L388,301L388,299L392,300ZM435,389L433,390L431,391L428,394L428,396L426,398L425,400L422,401L419,401L417,404L414,404L412,403L410,404L407,404L404,402L402,402L400,401L397,401L395,400L395,403L393,404L392,407L390,406L387,407L385,405L383,404L381,403L379,401L378,400L375,398L374,396L372,395L370,393L369,391L368,389L368,387L368,385L366,384L365,382L364,380L366,382L368,379L370,378L372,378L375,376L377,374L379,373L383,372L385,371L388,370L386,368L389,368L390,370L392,370L394,369L397,368L398,371L401,371L403,372L407,373L409,374L407,376L408,378L410,379L411,381L414,380L414,377L417,377L419,378L422,378L421,380L423,381L426,382L428,382L431,383L432,385L435,388ZM661,585L659,586L657,587L655,588L653,586L651,587L648,588L647,589L644,589L646,588L645,584L648,584L650,584L652,583L654,582L660,579L661,577L663,575L665,574L659,582L660,584ZM643,589L646,589L648,588L651,587L653,586L654,588L656,588L658,586L660,586L659,588L656,591L653,594L651,595L650,597L648,596L646,597L643,597L639,594L638,592L641,591L643,589ZM381,457L385,459L387,458L389,457L392,456L394,457L397,457L400,458L401,455L400,453L402,452L404,451L405,449L404,447L405,445L407,444L409,442L411,442L411,440L414,440L416,441L419,444L421,445L423,447L426,448L428,450L431,451L434,450L437,450L439,448L441,447L441,450L442,452L444,454L444,456L447,457L448,458L446,459L445,462L444,464L442,464L440,461L438,461L435,461L432,461L430,462L428,461L426,461L424,461L420,459L415,461L414,463L411,463L410,461L407,461L407,465L406,467L408,470L410,472L412,475L413,477L415,480L417,482L419,484L421,486L423,488L425,489L426,491L428,493L430,495L427,494L424,493L421,490L418,489L415,488L412,489L410,488L408,485L406,484L404,483L401,478L402,477L404,477L401,475L398,472L397,468L397,466L393,462L391,460L389,463L387,465L386,468L383,466L382,464L382,462L381,458ZM419,497L421,497L424,497L421,498L419,497ZM425,494L419,495L416,494L419,493L424,494ZM420,492L417,492L418,490L421,491ZM396,466L394,465L391,464L393,462L394,464ZM400,476L398,474L397,473L395,471L398,473L400,474L401,476ZM392,471L390,467L390,463L391,465L392,467L392,470ZM441,502L442,504L440,503L437,501L433,499L430,499L426,497L424,496L426,496L432,498L434,499L437,500L439,502ZM557,494L555,495L553,495L551,496L548,494L545,495L542,497L540,498L540,500L538,501L536,502L535,504L536,506L536,508L534,510L532,510L529,511L526,513L523,511L520,512L518,511L516,509L514,510L511,511L509,512L506,514L504,514L501,514L499,516L497,511L497,509L495,505L493,504L490,503L488,501L490,499L489,496L489,494L489,492L491,491L492,489L493,488L492,485L490,483L487,481L486,479L485,477L485,474L487,472L488,470L491,471L491,473L491,475L495,474L499,474L504,474L507,474L509,473L514,473L518,473L522,473L524,472L526,469L529,466L532,464L536,462L539,461L543,463L546,463L548,462L551,465L553,465L555,465L558,468L557,470L553,471L553,474L552,478L553,482L549,488L551,488L554,491L556,493ZM448,464L448,467L446,469L446,472L449,474L452,476L449,478L450,480L452,482L451,485L449,485L447,486L447,489L445,489L443,491L442,494L440,495L441,498L442,500L441,502L437,500L434,499L433,497L430,497L428,493L426,491L426,489L423,488L421,486L419,484L417,482L416,480L414,479L412,475L411,473L408,470L407,468L407,465L407,462L409,461L411,463L414,463L415,461L418,461L422,461L424,461L426,461L429,461L431,462L434,461L436,461L440,461L441,463L443,464L445,463L448,463ZM285,358L287,357L289,358L291,358L293,357L293,359L295,361L297,361L300,363L300,366L298,368L299,369L302,370L303,372L304,374L305,376L303,378L301,379L299,382L298,384L298,386L299,388L296,389L294,388L291,386L289,384L289,382L289,379L287,380L284,381L282,381L282,379L282,377L281,375L278,374L277,372L274,371L273,368L272,366L270,367L268,365L267,363L267,361L272,358L275,357L276,359L279,359L281,360L284,359ZM558,324L554,325L552,327L550,329L549,332L548,334L549,336L550,338L550,341L547,340L546,339L543,339L541,340L539,341L536,340L534,338L533,340L531,342L529,341L526,341L524,342L522,342L521,344L519,342L517,343L514,341L511,341L509,341L505,341L502,340L498,341L495,341L493,342L492,343L489,343L487,344L485,348L483,349L481,349L480,351L479,348L479,345L479,342L477,341L476,340L474,339L475,337L476,334L479,332L480,329L479,326L477,322L475,317L473,312L475,312L477,311L479,311L482,311L485,310L485,307L487,307L489,304L491,304L492,306L493,304L492,303L491,300L492,298L492,296L492,293L494,291L495,289L498,288L499,286L497,285L497,283L497,280L498,279L499,276L503,276L505,275L506,273L507,270L509,269L510,270L513,269L515,271L517,269L520,269L521,271L522,273L524,272L525,270L529,269L531,270L533,271L535,272L536,275L536,277L538,279L538,282L538,284L540,286L542,287L542,289L544,290L546,292L548,293L550,294L551,297L553,297L555,297L558,298L558,300L561,301L561,303L560,305L558,307L557,308L555,308L552,307L550,308L550,311L551,312L553,314L554,317L555,320L556,322L558,324ZM336,428L337,426L336,424L339,423L341,425L342,427L343,428L345,427L346,424L349,424L351,425L352,427L354,426L356,426L359,424L365,423L367,422L370,423L372,423L374,425L375,422L373,421L374,419L372,416L373,414L375,412L378,411L379,408L381,408L383,407L383,405L385,405L387,407L389,407L392,407L393,404L395,403L395,400L397,401L400,401L402,402L404,402L407,404L410,404L412,403L414,403L416,405L416,408L417,412L418,414L419,417L418,419L416,420L414,420L412,420L414,422L414,424L412,425L412,427L412,429L413,431L410,432L409,434L408,437L405,437L403,438L399,438L397,439L395,440L392,442L389,442L386,441L384,441L380,440L376,440L372,439L370,439L368,438L366,436L365,434L366,432L363,433L361,433L358,433L355,434L353,435L351,437L349,436L346,435L345,433L343,435L341,435L340,433L337,432L336,430ZM239,498L237,499L236,497L238,496L240,497ZM173,620L173,620L174,618L173,616L170,613L169,610L172,611L177,610L180,609L182,608L184,606L186,605L189,604L196,602L199,603L202,603L204,600L206,599L209,598L213,597L216,596L220,595L230,595L234,595L238,596L241,594L250,594L254,593L267,594L270,596L273,599L276,599L280,597L284,596L287,595L288,594L290,593L296,596L299,596L300,594L303,594L305,596L307,598L312,597L318,597L317,600L315,602L313,604L314,606L314,610L313,612L312,615L313,617L313,620L173,620ZM453,513L453,510L452,508L453,505L454,502L455,500L457,502L459,501L461,501L463,504L465,505L467,506L467,509L468,511L467,514L468,516L468,519L469,523L471,526L473,526L475,528L476,530L475,533L473,535L472,537L472,539L470,541L468,542L469,544L468,546L466,548L464,545L462,542L457,539L455,537L456,535L455,533L455,530L456,528L455,525L456,523L455,520L455,517L456,514Z","extra":""},"antique":{"w":760,"h":460,"fond":"M760,120L757,119L754,120L751,119L750,118L748,120L746,122L750,123L747,124L745,125L746,128L742,131L740,134L739,136L740,139L742,141L743,143L741,144L738,145L735,146L733,147L731,144L730,141L729,138L728,135L727,132L725,129L724,126L723,123L722,120L721,117L719,115L718,112L717,109L716,106L715,103L713,100L716,98L718,96L720,94L723,92L725,90L729,86L732,84L734,83L737,83L740,84L743,84L746,85L750,85L753,86L756,87L759,87L760,87L760,120ZM163,10L161,11L161,9L163,7L164,9ZM162,0L161,2L160,0L162,0ZM191,0L191,1L191,4L191,8L192,10L194,12L196,15L197,17L199,19L197,22L198,25L199,27L197,25L194,24L198,29L199,31L199,34L198,35L196,37L198,39L200,37L203,37L207,39L209,42L210,44L209,47L207,50L205,52L203,54L201,54L199,55L199,57L197,57L197,59L200,60L202,60L203,63L199,65L197,66L194,66L192,67L188,66L185,65L182,65L181,64L178,63L176,64L173,64L171,65L168,64L166,63L164,61L159,61L157,64L155,66L153,65L152,64L149,63L146,63L143,64L141,66L139,64L137,64L141,62L143,61L145,60L149,57L151,54L153,54L154,52L157,52L159,53L161,54L163,54L166,52L168,50L171,48L169,49L166,50L163,51L160,50L159,48L157,47L155,47L155,45L153,43L150,44L148,43L148,40L149,39L155,38L158,37L160,35L161,32L161,30L159,28L157,29L158,27L160,25L162,24L165,24L167,24L171,26L171,24L172,25L172,22L173,20L173,18L175,16L176,14L174,14L172,12L171,8L173,4L175,2L177,2L174,1L172,2L170,2L168,2L165,2L163,0L191,0ZM162,22L161,24L159,23L160,21ZM154,0L156,1L156,3L154,4L153,6L150,8L148,7L145,7L145,5L144,3L143,1L141,2L140,4L138,3L135,2L135,0L154,0ZM180,66L178,67L176,65L178,64ZM540,121L537,121L534,122L533,125L530,126L528,128L526,128L523,130L521,130L516,135L515,138L513,140L514,138L515,136L513,137L511,139L511,142L513,145L511,144L510,142L507,142L505,141L501,140L499,142L496,142L493,142L488,144L484,142L481,141L483,140L480,139L484,138L486,138L488,136L484,137L482,136L482,134L481,130L481,133L482,135L479,137L478,135L477,137L474,138L471,139L471,142L469,146L467,149L465,150L463,152L461,152L462,154L463,157L460,156L456,158L454,158L450,159L448,157L450,156L450,154L452,152L452,150L454,148L454,145L454,142L456,141L456,143L458,142L461,142L463,143L465,142L463,140L463,138L461,136L459,134L458,132L457,130L455,128L454,125L454,122L452,122L450,119L448,119L445,118L443,117L441,117L440,115L437,116L435,117L433,117L430,118L428,119L427,121L426,123L423,123L421,124L419,125L416,126L415,127L411,125L409,125L406,125L403,124L400,124L398,123L395,125L394,123L391,122L389,120L388,119L388,117L389,115L390,112L391,110L394,110L393,108L393,105L392,103L394,99L395,98L397,95L399,93L401,91L404,90L405,88L404,86L404,83L403,82L402,80L401,78L400,75L400,73L402,73L404,72L405,70L407,69L411,68L414,68L417,68L420,68L423,68L426,69L429,69L432,71L435,71L436,73L439,71L441,71L443,71L445,73L446,71L448,70L449,71L452,72L454,72L457,71L459,72L461,73L462,71L461,69L461,66L462,64L464,62L466,61L469,60L472,60L474,60L476,57L478,57L480,57L482,55L485,55L487,54L489,55L491,59L494,61L492,63L493,66L494,68L496,69L498,70L501,69L503,71L504,72L505,74L506,76L507,79L509,80L511,78L513,78L515,80L517,80L521,78L523,77L525,77L526,79L530,81L532,80L535,81L538,81L540,82L542,82L544,82L548,84L550,83L551,85L552,87L551,89L549,91L550,93L549,95L549,97L552,98L552,101L553,103L552,106L552,108L549,108L547,109L545,109L543,111L542,113L540,114L540,116L541,118ZM484,143L481,143L479,142ZM760,182L760,182L756,183L754,184L752,186L751,188L748,189L745,190L743,191L741,194L740,197L740,201L738,202L736,205L732,206L730,202L728,199L727,194L726,191L725,188L724,186L722,184L719,183L717,183L715,184L714,182L714,179L717,179L716,177L715,175L713,175L710,175L711,178L709,177L708,175L706,173L705,171L705,169L705,167L705,164L704,162L706,163L710,164L711,163L713,163L715,164L717,162L719,162L719,159L722,158L722,156L720,154L716,153L713,152L711,149L708,145L706,145L703,147L700,150L700,154L702,158L699,157L697,154L698,151L699,149L700,147L702,146L704,144L708,142L711,141L714,142L716,142L718,143L720,145L723,146L725,148L727,149L729,149L731,148L733,147L735,146L738,145L740,144L742,144L743,142L740,139L739,136L740,134L741,132L744,129L746,126L746,124L748,124L750,125L748,122L747,121L749,120L751,119L753,120L756,119L758,121L760,120L760,182ZM431,232L428,233L430,231ZM589,190L591,190L593,189L596,188L599,188L599,186L601,186L605,188L607,190L609,190L611,192L613,194L614,196L613,198L615,201L617,203L619,204L622,202L625,204L627,205L625,206L625,210L622,211L622,213L624,215L625,218L626,220L627,222L628,225L629,226L629,228L629,230L631,232L633,232L634,235L636,237L637,240L635,240L634,242L632,243L631,241L629,240L627,241L624,242L621,242L619,241L616,242L614,244L613,246L611,245L608,246L606,247L603,249L600,250L597,250L594,251L591,253L587,256L584,258L582,259L578,260L576,261L573,261L570,259L567,259L565,262L563,263L561,264L559,265L556,265L554,264L551,264L550,268L552,271L550,273L549,275L548,278L546,277L544,274L543,272L545,269L546,267L546,265L544,264L542,266L540,268L538,269L535,269L532,268L530,267L526,271L523,275L520,278L517,279L513,280L510,281L507,281L505,280L502,276L498,275L493,273L488,273L485,273L485,277L484,281L482,281L480,282L477,283L472,283L469,281L468,278L467,277L464,277L461,276L458,278L456,279L454,278L451,279L455,276L457,275L458,273L452,274L449,274L451,272L449,270L447,269L446,266L447,262L443,260L440,258L437,258L436,256L436,254L439,254L440,256L442,256L444,255L442,254L441,252L442,250L443,248L441,247L439,244L440,241L441,240L437,240L433,241L433,239L433,236L434,233L436,231L439,228L441,228L444,227L446,229L449,228L449,226L452,226L455,227L458,227L462,226L460,225L462,223L467,221L471,220L466,220L463,218L462,216L465,214L471,215L475,214L480,215L485,214L486,211L492,206L494,204L497,202L501,201L504,199L513,198L519,197L521,195L523,197L525,199L528,200L531,198L535,202L537,204L539,203L541,202L543,202L548,204L552,204L559,205L563,202L569,200L573,201L575,200L578,200L582,197L584,195L588,191ZM450,205L451,209L452,211L461,214L461,217L459,218L454,217L452,218L448,219L446,219L444,224L441,226L439,227L436,230L435,232L434,230L435,228L438,226L434,225L432,226L432,223L434,221L434,218L436,215L436,213L435,211L433,210L435,208L436,206L438,206L442,205L445,206L447,206ZM269,326L269,329L268,331L269,335L267,337L264,338L262,339L260,340L258,342L256,344L253,345L252,346L251,351L252,354L252,356L250,359L247,362L243,364L241,361L241,358L241,356L240,352L240,348L240,345L239,341L239,338L237,336L235,334L234,333L232,331L232,329L231,325L230,323L227,321L226,320L225,316L225,313L225,310L225,308L228,306L229,304L232,303L234,302L235,299L235,297L237,294L236,291L237,289L236,286L237,282L238,278L237,276L239,275L241,273L242,271L245,270L247,268L255,267L255,269L258,268L260,269L260,271L261,274L262,276L264,274L266,273L268,272L270,275L268,276L266,280L264,280L262,282L262,286L262,288L264,289L267,292L267,294L268,297L265,300L264,302L262,304L260,306L256,308L254,310L254,312L255,315L256,317L261,318L261,320L263,320L265,320L265,323L266,325ZM269,304L267,305L269,303ZM264,318L261,318L261,315L264,315L265,317ZM545,277L547,278L548,276L549,273L551,272L550,269L551,265L552,264L555,265L557,265L560,265L563,263L565,262L567,259L570,259L572,260L574,261L578,260L581,260L584,258L587,256L591,253L594,251L597,250L600,250L603,249L605,248L608,246L609,245L612,247L611,249L610,251L607,255L603,257L603,259L603,262L604,265L605,268L605,270L605,274L606,278L606,281L606,284L605,286L602,288L600,291L597,294L594,296L591,299L588,302L586,303L583,306L581,308L578,311L576,313L573,316L571,317L569,320L567,322L564,325L560,325L557,324L554,323L553,322L551,321L551,319L551,316L550,314L550,312L551,310L551,307L552,305L555,305L554,303L556,301L555,297L553,296L553,294L551,295L547,292L547,289L547,287L546,284L544,282L544,278ZM269,126L269,128L268,131L269,133L271,133L272,135L276,134L276,138L276,140L274,139L272,141L272,144L271,143L268,143L266,141L264,143L262,145L261,148L259,146L258,145L256,142L256,140L254,141L253,143L252,145L250,146L248,145L245,146L242,145L241,143L241,140L240,138L237,137L235,138L233,141L234,138L234,136L236,134L238,132L240,130L242,128L244,126L244,124L247,124L249,124L251,123L254,124L256,123L258,124L259,121L261,123L265,123L267,125ZM341,0L339,5L338,3L339,0L341,0ZM338,0L337,1L335,6L333,7L330,7L327,7L325,7L324,9L322,9L320,11L321,14L319,18L316,17L312,18L309,17L310,14L310,11L307,6L306,4L308,5L308,2L310,1L310,0L338,0ZM170,235L168,235L170,235ZM190,223L192,223L192,226L190,227L189,229L186,228L185,226L182,226L181,224L186,221L190,221ZM202,224L199,222L198,221L200,221L202,223ZM169,231L167,232L168,230L171,229L170,231ZM150,163L151,166L153,167L152,169L155,170L157,172L159,173L160,174L162,175L164,176L167,177L170,178L172,177L176,178L177,179L179,181L179,184L182,183L184,185L187,185L190,187L192,187L194,186L197,187L197,189L195,191L196,194L193,196L185,199L183,200L177,201L173,201L168,203L169,206L167,207L162,210L159,213L156,215L153,219L153,226L154,229L156,230L153,233L149,234L147,235L145,237L144,239L143,241L142,243L140,244L136,243L132,245L130,247L128,250L125,252L123,251L120,250L118,251L114,249L111,249L107,248L101,247L97,249L94,248L91,248L89,250L87,252L83,251L82,249L80,246L80,244L79,242L80,239L79,237L76,233L73,232L70,231L71,228L71,226L72,224L74,222L77,221L79,219L76,215L77,212L80,210L82,209L80,206L80,203L80,201L79,198L83,199L85,198L86,196L86,193L88,192L89,189L90,187L90,184L91,182L93,180L97,179L99,177L98,175L97,173L97,171L95,170L93,169L90,170L88,169L84,168L82,168L82,165L82,163L79,163L76,164L75,162L78,160L78,158L78,155L76,155L78,153L76,151L76,148L77,147L81,145L83,146L85,146L87,145L89,144L92,144L95,144L96,145L99,148L103,149L107,150L111,150L113,151L116,153L118,154L123,157L125,157L128,157L131,158L133,158L137,161L139,160L142,161L144,163L148,164ZM391,109L390,111L389,114L388,117L388,119L384,120L383,118L381,117L378,118L374,117L371,121L369,122L367,123L365,122L363,122L361,124L357,124L356,126L356,128L353,128L350,128L347,128L344,126L342,125L340,124L339,122L338,119L339,117L340,113L343,113L346,113L348,111L350,110L350,108L353,106L354,104L356,104L358,104L361,103L363,102L364,104L366,106L368,108L369,106L371,105L373,105L376,106L378,105L380,105L383,105L385,106L386,108L391,109ZM334,145L332,145L331,147L329,148L327,149L325,150L326,152L325,154L322,155L322,157L320,159L318,159L315,157L313,158L311,158L308,159L305,158L307,157L307,154L306,151L306,149L304,147L305,145L307,144L309,144L312,145L315,145L317,144L319,143L322,143L324,143L326,142L329,142L330,140L332,140L333,142L334,145ZM381,169L383,170L387,171L388,173L391,171L394,171L392,174L393,176L394,178L392,180L391,182L392,184L393,187L395,189L397,191L397,193L396,194L394,196L393,198L393,201L393,203L391,203L389,204L387,204L384,205L384,203L385,200L382,198L380,196L379,194L377,192L375,191L374,194L372,195L371,197L369,195L367,193L364,192L362,190L360,188L361,186L363,186L361,183L360,181L362,181L362,178L360,177L359,175L360,172L361,170L360,168L358,168L358,165L361,164L359,162L358,160L357,158L356,155L358,153L361,153L362,152L365,151L367,151L369,151L371,153L373,155L375,156L375,158L376,161L378,162L380,163L382,164L382,166L383,168ZM582,420L580,419L577,418L580,418L582,419ZM618,460L618,459L618,456L617,453L616,451L614,450L612,448L611,446L608,441L606,439L604,437L601,435L598,434L595,433L593,434L591,432L590,430L587,427L588,425L587,422L585,421L582,416L579,415L578,413L575,411L571,405L569,403L565,399L563,396L561,394L558,391L554,387L550,387L548,388L548,385L549,381L548,378L549,369L551,369L554,369L557,369L560,369L562,369L565,366L567,364L568,361L569,359L571,358L574,356L577,355L578,353L578,350L581,348L580,345L577,343L575,341L573,340L569,337L567,336L570,334L573,333L576,331L580,329L583,328L587,325L589,324L591,322L594,322L598,322L602,322L606,322L611,323L614,324L617,325L622,327L624,328L628,329L631,330L635,332L639,334L643,336L647,338L652,340L657,343L660,344L665,346L669,346L675,345L680,344L685,343L687,342L689,341L693,341L698,340L700,342L701,344L705,345L707,344L710,343L712,342L713,345L716,347L718,349L719,351L721,353L723,353L726,353L727,356L729,357L734,359L737,359L740,361L739,363L742,364L743,368L742,371L744,373L746,375L749,376L752,380L754,382L756,383L759,385L760,385L760,460ZM727,0L727,2L726,5L725,8L722,9L719,10L717,9L716,12L716,14L714,16L710,15L708,15L705,14L701,12L699,13L696,15L696,17L693,18L690,17L688,18L687,19L685,21L684,23L684,25L683,27L680,28L677,27L675,26L672,26L671,27L673,30L672,32L670,29L668,28L666,27L664,26L662,25L660,24L658,23L655,25L652,25L650,26L648,24L645,25L644,27L642,29L640,28L637,28L635,28L634,30L633,34L631,36L630,39L627,40L627,42L625,46L623,48L623,52L625,55L626,56L625,59L622,60L621,59L619,57L616,55L614,54L612,56L612,59L612,61L611,63L610,66L611,69L612,71L613,72L614,75L612,78L612,82L613,84L615,85L618,85L619,88L620,90L622,91L624,90L627,89L630,89L633,92L635,93L637,96L639,97L641,99L639,101L637,102L640,104L642,104L645,104L645,107L642,109L642,111L640,112L639,115L637,116L635,118L634,119L632,118L633,120L633,124L632,126L632,129L632,131L630,133L629,135L632,137L634,138L636,140L639,144L640,147L640,143L641,145L641,147L642,150L642,154L644,155L646,158L651,161L653,163L656,165L658,166L657,169L656,171L654,173L654,177L651,177L648,177L646,175L644,174L642,173L640,172L638,172L635,171L632,171L630,171L628,170L628,168L627,166L623,166L622,165L619,165L618,167L616,165L613,167L611,168L608,170L608,168L606,167L603,167L600,166L597,165L595,165L592,164L589,165L584,167L581,165L579,166L576,165L573,165L569,165L568,167L562,164L560,162L553,158L549,158L543,154L541,155L538,154L536,152L534,151L531,150L532,148L531,147L533,146L536,147L540,145L539,143L540,139L541,136L543,134L545,134L544,132L541,131L538,129L541,126L544,126L543,124L545,123L549,120L550,117L547,117L544,119L540,121L540,119L540,116L540,114L542,113L543,111L545,109L547,109L549,108L552,108L552,106L553,103L552,101L552,98L549,97L549,95L551,94L549,93L550,90L551,88L551,86L551,83L549,83L546,83L544,82L542,81L539,82L536,80L533,80L532,82L528,80L526,78L524,76L522,77L519,79L516,79L514,79L512,78L509,80L507,79L506,77L506,74L505,72L504,71L502,70L500,69L498,69L494,69L493,67L493,64L494,62L491,59L490,57L488,55L485,55L482,55L480,57L478,57L476,57L475,59L473,61L471,60L469,58L469,56L468,53L468,51L466,49L465,46L468,45L470,46L472,46L474,44L476,42L474,39L474,37L471,36L468,36L468,34L466,32L464,31L462,28L461,27L461,25L458,23L458,20L459,18L458,16L458,14L457,11L455,10L454,9L451,8L449,8L447,10L446,11L444,9L444,7L441,6L440,8L438,6L436,6L434,5L434,3L433,0L727,0ZM376,21L373,25L375,26L378,26L378,23L378,21L381,22L383,23L385,24L389,24L391,26L390,30L390,32L391,34L386,34L381,34L377,34L373,33L369,33L367,33L365,33L366,30L367,27L369,25L371,26L373,23L375,21ZM499,142L501,140L503,141L506,141L508,142L511,143L513,145L516,148L519,150L521,148L524,148L526,147L529,147L528,149L528,152L525,153L523,153L520,152L518,155L517,156L514,158L510,160L509,162L507,164L504,165L501,163L501,158L501,156L499,155L497,155L494,153L491,154L493,150L495,147L498,146L500,144ZM448,157L450,159L454,159L456,158L458,157L461,157L463,158L462,162L462,164L457,166L457,163L456,165L455,168L454,171L454,177L454,180L452,180L448,180L446,178L444,178L442,177L439,176L436,176L432,177L430,178L427,181L425,183L419,184L416,183L412,182L410,183L407,183L403,182L400,182L397,182L397,180L395,178L394,176L392,174L394,172L392,170L389,173L387,171L384,171L381,169L383,168L381,167L382,165L380,163L378,162L376,161L375,158L375,156L373,155L371,153L370,151L373,150L375,150L378,149L379,147L380,145L382,143L383,140L384,138L385,134L387,132L388,130L390,128L392,128L394,125L396,124L400,124L402,124L405,125L408,125L411,125L413,127L416,127L419,125L421,124L423,123L426,123L427,121L428,119L430,119L433,120L435,123L436,125L437,127L439,129L440,131L442,133L444,135L446,138L447,140L447,143L446,147L446,150L447,152L447,154ZM760,385L759,385L756,383L754,378L753,375L753,372L753,367L756,363L758,365L760,365L760,385ZM76,164L78,163L81,163L82,165L81,166L83,168L86,168L89,170L91,169L95,170L97,171L97,173L98,175L99,177L97,179L93,180L91,181L90,184L90,187L89,189L88,192L86,192L87,195L85,198L83,199L80,198L80,201L80,203L80,206L82,208L81,210L79,211L77,213L77,219L78,221L74,222L72,224L71,226L71,228L70,231L65,232L62,230L59,229L56,228L54,229L54,227L57,223L57,221L58,218L60,214L60,210L62,211L61,209L58,209L57,206L60,205L61,203L64,202L60,204L57,205L55,204L57,201L57,199L59,197L60,196L65,191L67,188L68,186L70,182L72,180L72,178L73,176L73,173L74,169L74,167ZM400,74L400,77L402,80L403,82L404,83L404,86L405,88L404,90L401,91L399,93L397,95L395,98L394,99L392,102L393,105L393,108L394,109L391,109L388,108L386,107L383,105L380,105L378,105L376,106L373,105L371,105L369,106L368,108L366,108L366,105L363,104L361,103L360,105L358,104L357,102L355,100L354,98L352,97L350,96L348,97L347,95L347,92L345,93L342,91L339,90L340,92L338,94L336,92L334,91L335,89L334,87L332,87L330,86L327,84L325,83L324,81L322,83L322,81L323,78L323,75L321,74L321,71L320,69L321,66L321,64L320,62L321,59L318,55L317,53L319,51L320,48L319,44L319,42L321,43L321,41L318,40L323,38L328,36L333,35L335,34L337,32L339,31L341,30L345,28L350,27L352,27L355,28L357,29L355,29L356,32L358,34L363,34L365,33L367,33L369,33L373,33L377,34L381,34L386,34L391,34L393,34L394,35L396,36L397,39L398,45L400,49L401,51L402,54L402,57L398,60L397,61L395,63L398,65L400,66L399,69L399,72ZM242,77L240,76L240,74L241,72L240,70L237,68L236,67L234,66L231,65L229,66L227,65L225,64L223,63L224,61L227,64L227,62L227,59L228,56L231,54L233,51L235,46L236,44L239,44L242,43L244,40L247,39L251,39L255,39L256,41L258,42L257,46L256,50L253,51L252,53L254,54L254,56L253,58L252,60L249,62L246,61L244,62L245,64L246,66L244,70L243,72L243,74ZM228,65L226,67L224,67L221,66L220,64L222,64L225,65L227,65ZM247,38L245,38L247,38ZM0,328L2,328L7,325L10,322L13,320L15,319L16,317L18,314L17,310L16,308L18,304L20,299L23,296L28,292L30,290L31,287L37,283L41,280L45,279L54,278L60,277L63,275L65,274L72,267L80,256L83,255L85,255L88,255L87,257L87,259L88,261L91,264L93,266L96,267L100,267L102,268L104,269L106,269L108,270L111,268L112,271L114,273L116,273L119,274L119,276L121,279L122,280L121,283L121,285L121,288L121,291L120,293L120,296L119,300L120,303L119,306L121,309L122,310L123,313L121,314L120,316L117,317L114,316L111,315L106,314L103,313L101,313L99,315L94,316L91,316L89,316L89,319L88,321L89,324L88,326L86,326L82,326L80,327L77,328L74,328L72,328L70,330L68,332L66,333L64,334L60,334L57,334L55,333L52,332L51,334L48,334L44,333L40,334L38,334L36,334L32,336L28,337L26,338L23,339L21,340L20,342L20,344L19,347L18,350L17,353L15,355L14,357L14,359L12,360L10,359L8,358L5,358L2,359L0,360L0,328ZM0,360L0,360L2,359L5,358L8,358L10,359L12,360L14,359L14,357L15,355L15,353L16,356L15,358L15,360L14,363L13,366L12,369L11,372L11,374L8,375L5,374L3,373L1,373L0,372L0,360ZM360,187L362,190L363,192L365,193L369,195L371,196L370,198L369,200L367,201L365,201L363,202L361,204L360,206L361,208L361,210L359,208L356,205L354,203L352,202L353,200L352,198L352,195L354,194L354,192L356,190L357,188L359,187ZM430,119L432,117L435,117L437,116L440,115L441,117L443,117L445,118L447,120L450,119L452,121L454,122L455,124L454,126L456,129L458,130L458,132L459,135L462,136L463,139L465,142L463,143L461,142L459,142L457,143L456,141L454,142L454,145L454,147L453,149L452,151L451,153L451,155L449,156L447,155L447,153L446,151L446,147L447,144L447,142L446,139L445,136L442,134L441,132L439,129L437,127L436,125L435,123L433,121L431,119ZM0,372L1,373L3,373L5,374L8,375L10,376L11,372L12,369L13,366L14,363L15,360L15,358L17,360L19,363L21,365L23,367L24,369L26,371L28,373L30,376L32,378L34,380L35,382L37,384L39,386L41,389L43,391L45,393L46,395L49,398L51,400L53,403L49,402L43,400L39,399L35,398L31,397L31,400L30,403L30,407L29,410L28,414L28,417L27,421L26,424L26,428L25,431L25,435L24,438L23,442L23,446L22,449L21,453L21,456L20,460L0,460ZM307,292L304,291L307,291ZM20,460L20,460L21,456L21,453L22,449L23,446L23,442L24,438L25,435L25,431L26,428L26,424L27,421L28,417L28,414L29,410L30,407L30,403L31,400L31,397L35,398L39,399L43,400L49,402L53,403L56,407L59,410L62,414L66,418L69,422L73,426L76,430L79,434L83,438L86,442L90,446L93,450L97,454L100,458L103,460L20,460ZM384,205L386,204L389,204L391,203L393,206L395,207L398,210L398,213L398,217L396,219L394,220L391,220L388,220L386,223L384,224L382,224L379,224L377,223L374,221L373,218L372,215L373,212L373,210L375,210L376,207L379,206L381,207L382,205ZM242,86L242,88L243,90L244,92L243,94L241,94L239,94L239,92L238,89L239,87L241,85ZM376,21L376,18L377,16L376,20ZM391,34L390,32L390,30L391,27L390,25L387,24L385,24L382,22L380,21L378,20L377,16L376,13L376,10L378,7L381,6L384,4L387,4L390,4L392,5L397,5L400,5L403,5L406,4L408,4L409,6L413,7L416,9L418,10L419,12L421,13L422,16L423,18L423,21L420,21L419,23L417,25L416,27L416,30L415,33L416,34L415,36L414,34L411,35L409,36L408,38L406,39L404,40L401,40L398,40L397,38L395,35L393,35L391,33ZM268,132L268,129L269,131ZM263,460L262,459L261,456L259,452L258,450L253,447L248,445L245,446L242,444L241,441L240,437L240,434L238,429L236,425L234,422L235,420L238,417L240,416L241,412L240,409L240,406L241,402L243,399L243,395L243,388L244,382L244,380L243,377L243,374L241,370L240,367L241,365L242,364L245,363L249,360L251,358L252,355L251,351L251,348L253,345L255,345L257,343L259,341L262,339L264,338L267,337L269,336L268,333L268,330L269,326L273,327L278,331L283,332L288,331L292,333L296,333L300,335L303,337L311,340L313,343L313,346L314,350L316,352L318,355L322,356L325,357L329,357L336,359L342,361L346,364L352,369L355,370L357,371L359,370L363,369L368,363L369,361L369,358L368,355L367,353L367,349L367,347L369,344L372,341L375,339L380,336L383,336L387,334L389,334L393,334L397,335L400,336L402,337L404,338L404,340L406,343L412,344L415,345L420,346L423,345L425,345L427,347L428,349L427,351L426,353L425,356L426,360L427,362L427,365L424,370L426,375L427,379L427,382L428,384L428,387L429,391L429,394L429,397L429,400L429,403L429,406L430,409L430,413L430,416L430,419L430,422L430,425L431,428L431,432L431,435L431,438L431,441L431,444L432,447L432,451L432,454L432,457L432,460L263,460ZM549,295L552,294L553,296L556,299L555,302L554,303L552,305L551,307L552,309L551,311L549,313L547,315L546,317L544,317L543,315L544,311L545,306L546,304L546,301L547,298L549,296ZM433,0L434,2L434,5L432,6L431,9L430,11L428,11L426,11L424,12L422,13L419,12L418,10L416,9L414,7L410,6L408,4L406,4L404,5L401,6L399,5L394,4L391,4L389,4L385,4L382,5L378,7L376,9L376,6L376,1L376,0L433,0ZM705,329L702,327L703,324L705,326ZM712,342L710,343L707,344L705,345L703,345L700,343L698,340L694,341L689,341L687,342L688,339L690,335L690,332L690,330L690,328L692,326L695,325L697,324L700,325L701,327L704,329L702,330L701,332L702,333L704,334L707,337L710,340ZM371,197L372,195L374,194L375,191L377,192L379,194L380,196L382,197L385,199L384,202L383,204L381,206L379,206L376,207L375,210L374,208L373,206L371,204L370,203L368,201L368,198L370,197ZM661,121L658,121L659,118L660,121ZM760,87L758,87L754,86L751,86L748,85L745,85L742,84L738,83L735,83L733,83L730,85L727,88L724,91L721,93L718,96L716,98L713,100L715,103L716,106L717,109L718,112L719,115L721,117L722,120L723,123L724,126L725,129L727,132L728,135L729,138L730,141L731,144L733,147L730,149L727,149L725,148L723,146L720,145L718,143L716,142L714,142L711,141L709,141L706,143L702,146L700,147L699,149L698,151L697,154L695,151L695,148L695,145L693,141L690,141L687,141L685,141L683,139L681,139L679,140L678,137L677,135L675,134L672,131L670,128L666,128L664,128L663,125L666,123L668,122L670,123L673,122L675,121L673,121L671,120L669,119L668,117L669,114L669,112L671,110L673,109L675,108L679,107L682,106L685,106L682,104L681,100L682,97L682,94L680,91L680,89L678,86L676,85L674,86L671,86L670,89L668,89L664,88L661,88L658,90L656,92L655,93L653,95L652,97L650,99L648,100L646,102L645,104L642,104L640,104L638,103L637,101L640,101L639,97L637,96L636,94L633,92L631,91L629,89L624,90L623,91L620,90L619,88L618,85L615,85L613,84L612,82L612,78L613,76L614,74L613,72L611,71L610,66L611,63L612,61L612,59L612,56L614,54L616,55L619,57L621,59L622,60L625,59L626,57L625,55L623,52L622,50L624,48L627,44L627,41L628,39L630,37L632,35L634,32L635,29L637,28L640,28L641,29L644,27L645,25L648,24L650,26L652,25L655,25L658,23L660,24L662,25L664,26L666,27L668,28L670,29L672,32L672,29L670,27L673,26L677,27L680,28L683,27L684,25L684,23L685,21L687,19L688,18L690,17L693,18L696,17L696,15L699,13L701,12L703,13L707,15L709,15L713,14L716,14L716,12L716,9L719,10L721,10L725,8L726,5L727,2L727,0L760,0ZM551,321L553,322L554,323L557,324L560,325L564,325L567,322L569,320L571,317L573,316L576,313L578,311L581,308L583,306L585,309L586,312L588,315L589,317L589,320L592,319L591,322L590,324L587,325L583,328L580,329L576,331L573,333L570,334L567,336L569,337L573,340L575,341L577,343L580,345L582,347L579,350L578,353L577,355L574,356L571,358L569,358L568,361L567,364L565,366L562,369L560,369L557,369L554,369L551,369L549,369L549,366L549,363L549,360L549,358L549,355L549,350L550,348L551,344L550,341L550,339L550,336L550,332L550,328L549,326L549,323L550,321ZM242,145L245,146L247,145L249,146L251,145L253,143L254,141L256,140L256,142L257,144L260,145L260,148L261,146L263,144L264,141L266,140L267,143L269,143L272,144L272,142L273,139L275,140L276,138L278,136L280,138L282,137L284,135L287,135L289,136L293,135L293,137L294,139L297,141L299,141L302,142L305,143L307,143L305,145L304,147L306,148L305,150L305,153L308,155L306,154L302,154L300,155L297,156L294,157L292,157L291,160L293,163L294,165L291,166L291,172L292,174L295,178L297,179L300,183L302,184L304,187L305,190L306,195L307,197L308,200L312,203L315,206L318,208L320,208L326,208L328,209L327,212L325,214L332,218L337,221L339,222L341,224L346,227L350,231L351,233L351,236L350,238L347,237L345,232L341,231L339,230L336,228L334,231L332,234L331,237L331,240L334,241L336,243L337,248L336,251L333,251L331,253L331,256L327,259L326,262L325,264L321,264L320,260L322,259L323,256L324,253L327,252L327,250L326,247L325,244L324,240L323,237L321,234L319,234L314,231L315,228L314,226L311,226L309,226L309,224L306,223L304,218L302,217L299,216L296,216L293,214L291,213L287,208L286,206L283,204L282,201L279,198L278,197L275,194L274,192L272,190L272,188L271,184L270,182L270,178L268,175L265,174L261,170L258,169L254,169L251,171L249,174L245,175L243,176L243,174L245,172L242,170L240,169L238,168L238,166L239,163L240,160L238,159L237,157L239,156L241,155L242,153L241,151L240,148L240,146ZM270,192L270,194L268,193ZM320,260L318,262L316,265L315,268L314,271L315,273L316,275L315,277L314,279L311,280L308,279L306,276L303,274L301,274L297,272L295,270L293,269L291,268L290,267L287,266L285,264L286,261L287,259L290,260L292,260L295,258L297,260L299,261L302,261L306,262L308,261L311,260L313,260L315,260L319,259ZM259,218L261,223L260,225L259,226L259,229L259,231L257,239L256,241L253,240L251,240L250,242L248,244L246,244L245,241L244,238L244,236L245,233L246,231L245,229L246,227L246,225L246,222L244,220L244,218L245,216L247,217L250,217L253,214L255,213L258,214L259,216ZM550,312L550,314L550,316L552,318L551,321L549,322L549,326L547,325L545,325L543,328L543,331L543,333L543,335L545,335L545,337L544,339L543,341L546,341L548,340L550,339L550,341L551,344L550,346L550,349L549,353L549,357L549,360L549,363L549,366L546,363L545,361L543,358L541,355L541,353L539,350L538,348L536,345L537,343L539,340L540,335L541,330L541,324L542,321L542,319L544,317L546,317L547,315L549,313ZM538,339L537,343L536,345L537,341ZM549,326L550,328L550,332L550,335L550,338L548,340L546,341L544,342L544,339L545,337L546,336L544,335L543,333L543,331L543,328L545,325L547,325L548,326ZM117,0L117,0ZM135,0L135,0L137,2L139,4L141,3L142,1L144,2L144,4L145,7L147,7L148,8L147,10L147,12L147,14L146,17L146,20L145,24L143,26L142,29L140,30L140,32L138,33L135,32L133,32L130,31L128,33L126,33L124,34L122,32L121,34L118,35L116,35L112,35L110,34L107,34L109,32L106,31L108,30L111,29L106,29L104,28L106,26L109,25L107,24L108,22L110,23L111,22L114,20L116,20L119,20L121,20L120,19L118,20L115,19L113,19L116,17L117,15L119,13L121,13L118,11L117,9L115,7L114,5L116,5L118,3L120,2L117,1L118,0L135,0ZM612,247L614,244L615,242L619,241L621,242L624,242L627,241L629,240L631,240L632,243L634,242L635,240L637,240L640,244L642,245L642,247L644,248L647,253L650,253L652,254L655,254L657,253L656,256L656,258L658,260L659,263L657,265L656,268L656,271L655,272L656,276L656,279L660,283L662,283L664,285L667,288L667,290L670,291L673,292L676,293L678,294L681,295L683,294L686,298L689,300L691,301L691,304L691,307L692,310L695,312L697,311L697,314L698,316L699,318L701,319L703,320L705,322L707,323L705,324L702,323L700,325L697,324L695,325L692,326L691,327L690,330L690,332L690,335L689,338L687,342L685,343L680,344L675,345L669,346L665,346L660,344L657,343L652,340L647,338L643,336L639,334L635,332L631,330L628,329L624,328L622,327L617,325L614,324L611,323L607,322L602,322L598,322L594,322L591,322L592,320L590,319L588,318L588,315L586,312L585,309L583,306L586,303L588,302L591,299L594,296L597,294L600,291L602,288L605,287L606,284L606,281L606,278L605,274L605,270L605,268L604,265L603,262L603,259L603,257L606,256L609,253L611,249L612,247ZM760,339L759,339L757,338L755,338L753,339L750,339L747,337L744,333L741,330L739,329L738,326L735,326L734,323L732,321L729,320L727,318L725,316L723,314L718,318L716,318L711,317L713,315L710,314L709,317L711,320L708,322L706,323L704,321L702,319L701,318L698,316L697,314L697,311L695,312L692,310L691,307L691,304L691,301L689,300L687,298L684,295L682,294L678,294L676,293L673,292L670,291L667,291L667,288L665,286L663,284L660,283L657,281L656,277L654,274L655,272L656,269L657,265L659,263L659,260L657,259L656,257L658,255L655,254L652,254L650,253L648,253L645,249L643,248L642,246L641,245L638,241L637,239L634,237L633,234L631,232L629,231L629,229L629,227L629,225L627,222L626,220L625,218L624,217L624,215L622,213L624,211L625,207L628,206L631,209L633,211L636,212L638,213L643,213L645,213L647,212L649,211L651,208L653,206L654,203L657,200L659,198L661,196L663,198L665,199L664,201L666,203L665,205L664,207L667,208L669,209L672,211L675,210L677,214L678,217L681,219L684,220L688,220L691,219L693,219L696,222L699,223L704,224L706,224L713,224L718,222L729,214L733,212L735,213L735,211L733,208L732,206L735,205L737,203L739,202L740,198L741,194L743,191L745,190L748,189L750,188L752,187L753,185L755,183L758,183L760,182L760,339ZM388,119L389,120L391,122L393,123L394,124L393,127L390,128L388,130L387,132L386,133L385,137L383,139L382,142L381,144L380,146L379,148L376,149L374,151L370,151L367,151L365,151L362,152L361,153L359,153L356,154L354,155L352,156L348,156L345,155L344,153L342,152L340,150L338,149L336,146L334,145L333,143L332,141L330,140L332,138L334,138L334,135L334,133L336,132L336,130L334,129L335,128L337,129L340,128L340,126L341,124L344,126L347,128L350,128L353,128L356,128L356,126L357,124L361,124L363,122L365,122L367,123L369,122L371,121L372,118L376,117L379,118L381,117L383,119L387,119ZM374,258L375,260L376,262L374,262L373,260L374,258ZM377,266L377,268L375,266L377,266ZM375,255L374,253L375,255ZM376,259L374,257L376,259ZM368,244L366,244L364,240L366,239L366,241L367,243ZM404,250L406,252L409,253L412,253L413,255L413,258L415,260L417,260L417,263L415,262L413,261L412,258L410,257L407,257L406,255L404,253L401,251L399,252L401,249ZM418,226L415,226L416,224L418,225ZM402,288L400,286L402,287ZM448,296L447,294L448,292L449,294ZM445,275L443,274L445,275ZM445,278L447,276L445,278ZM429,276L427,275L428,273L429,275ZM442,264L444,264L442,266L440,265ZM422,266L420,265L419,263L422,264ZM434,259L432,258L432,256L431,254L434,254L434,257ZM436,243L438,245L438,247L436,248L434,247L435,245L433,246L430,245L432,244L435,242ZM427,228L425,228L427,228ZM425,235L425,237L422,237L421,235L424,235L425,234ZM455,289L454,287L454,285L456,283L458,282L458,285L458,287ZM411,297L413,297L416,298L418,299L420,298L424,298L427,299L429,299L432,298L432,301L436,300L439,299L439,301L437,303L434,303L431,303L427,304L422,305L421,303L418,302L413,301L409,301L408,299L408,297L410,296ZM433,210L435,211L436,213L436,215L433,217L434,219L433,222L432,224L429,222L425,222L423,222L420,221L418,223L415,222L412,224L409,225L407,226L408,228L410,230L412,231L414,233L412,231L409,230L407,231L409,233L410,235L406,232L404,232L404,234L407,236L404,236L403,232L400,231L398,230L398,227L396,228L395,231L395,234L398,238L399,241L401,243L402,244L403,247L401,248L401,246L400,245L399,247L399,249L398,251L396,251L398,252L400,253L403,254L404,256L406,256L408,258L411,259L412,263L412,266L410,266L408,265L407,263L402,264L401,265L402,267L403,269L406,270L403,272L401,270L398,269L398,272L401,277L401,279L401,282L403,285L401,284L399,281L397,280L395,283L394,281L392,279L391,277L389,279L389,281L387,279L385,276L386,273L385,270L383,269L382,267L380,265L382,263L383,261L386,261L387,259L392,261L395,262L398,264L400,262L402,262L400,260L398,260L396,259L394,257L392,259L389,258L386,259L384,259L382,257L380,259L379,257L378,255L377,253L376,251L379,251L380,249L378,249L375,249L374,248L371,245L370,242L368,240L370,241L371,239L371,237L372,235L375,234L375,232L376,230L378,228L378,226L379,224L382,224L384,224L386,223L388,221L390,220L393,220L395,220L396,218L399,217L401,216L403,216L405,216L408,215L410,214L412,214L414,213L416,215L418,215L421,216L424,217L426,216L429,216L431,215L431,212L432,210ZM269,126L266,124L263,123L260,122L258,122L256,123L254,124L251,123L250,122L251,118L251,116L253,113L254,110L256,108L258,106L257,103L253,102L252,101L249,101L247,99L245,98L244,95L243,93L245,91L243,89L242,87L243,84L245,83L244,81L243,78L242,77L243,74L242,73L244,71L245,68L245,65L244,62L246,61L248,62L251,61L251,59L254,57L255,55L252,53L252,51L255,51L256,48L258,44L258,42L257,39L259,37L262,37L265,37L267,40L269,40L269,42L270,40L270,37L273,36L276,36L279,40L277,36L275,35L274,34L274,30L272,29L274,28L274,25L273,22L275,21L277,22L280,22L282,23L284,24L284,26L282,28L285,28L289,31L291,30L292,33L290,34L292,36L295,37L297,35L301,34L303,33L305,30L308,31L310,33L312,35L315,35L315,37L315,40L319,42L319,44L320,48L319,51L317,52L318,55L320,57L320,61L321,63L321,65L321,67L320,70L321,72L322,75L323,78L323,80L321,83L319,82L317,80L316,83L314,83L311,84L309,86L307,86L305,87L302,88L300,88L298,90L296,89L297,91L298,94L299,96L298,97L299,100L300,102L303,104L304,106L306,108L308,109L310,111L310,114L307,114L306,117L304,118L301,119L300,121L301,124L301,126L302,128L300,129L299,127L296,127L294,126L289,127L287,128L284,129L282,129L280,127L278,127L276,129L274,130L274,128L272,126L269,126ZM315,32L313,33L310,33L310,30L312,27L314,29L314,31ZM318,39L316,39L316,37ZM294,30L292,29L294,30ZM270,22L271,18L271,20L273,21L270,21ZM610,190L607,190L605,188L603,187L601,186L599,188L597,188L595,189L592,190L589,190L590,187L590,184L588,181L587,178L585,174L581,173L577,170L574,170L570,168L568,167L568,165L571,165L574,164L577,165L581,165L584,167L589,166L591,165L594,165L597,165L600,166L603,167L605,167L607,168L608,170L610,169L612,168L614,166L618,167L618,165L620,165L623,166L626,166L628,168L628,170L630,171L632,171L635,171L637,172L635,174L636,176L638,178L641,179L641,181L640,183L638,182L636,182L633,182L628,181L626,181L625,184L623,185L621,186L617,187L614,188L612,190ZM261,191L260,193L261,200L259,203L258,206L256,210L254,209L252,208L253,206L251,204L251,202L252,200L251,198L251,196L253,194L256,193L258,192L260,189ZM251,123L249,124L247,124L244,124L244,126L242,128L241,129L239,130L238,133L235,134L234,136L234,139L232,141L235,140L236,138L239,137L240,139L240,141L241,144L241,146L239,147L241,150L242,152L241,155L239,156L237,156L237,158L239,160L240,162L238,164L238,166L240,169L242,170L244,170L244,173L243,175L240,176L236,179L234,180L232,182L229,183L227,183L224,182L221,180L219,178L217,177L215,177L211,175L209,174L207,173L199,177L196,180L196,185L197,187L194,186L192,187L190,187L188,186L185,186L183,184L182,182L180,181L178,180L176,178L173,177L172,178L169,178L165,177L164,175L161,175L159,173L157,172L155,170L153,169L153,167L151,166L150,164L153,162L156,156L159,149L161,148L161,141L162,139L163,136L165,139L166,143L166,139L165,137L163,134L164,131L165,127L164,125L160,121L159,119L158,117L159,114L158,112L160,110L162,112L157,110L156,108L156,106L154,106L152,104L151,102L149,101L145,99L142,98L140,95L138,94L141,93L140,91L143,91L141,90L139,89L142,86L146,86L149,87L152,86L154,86L156,88L157,91L161,91L164,92L166,92L170,93L169,91L170,85L169,81L169,79L172,79L174,79L174,82L177,84L180,85L183,87L186,86L189,86L187,84L188,82L192,80L195,80L198,80L201,77L203,70L204,68L207,67L212,67L213,69L213,71L214,72L217,72L217,74L218,76L220,77L220,79L223,79L225,81L225,83L226,85L229,85L230,83L230,86L230,88L232,90L234,91L235,93L238,93L240,95L242,94L244,95L244,97L246,100L248,100L250,101L252,101L255,103L258,104L256,108L254,110L253,113L251,116L251,118L250,122ZM432,460L432,457L432,454L432,451L432,447L431,444L431,441L431,438L431,435L431,432L431,428L430,425L430,422L430,419L430,416L430,413L430,409L429,406L429,403L429,400L429,397L429,394L429,391L428,387L428,384L427,382L427,379L426,376L424,371L426,367L427,364L426,360L425,356L426,353L427,351L429,351L437,350L444,351L448,351L454,352L457,354L461,354L462,355L469,355L473,356L475,357L477,358L480,356L482,355L485,351L488,351L490,349L493,347L497,345L493,348L496,347L498,346L500,345L504,346L507,344L511,347L508,345L507,348L510,348L511,350L513,348L516,349L520,349L523,347L526,347L530,347L532,346L535,344L538,348L539,350L541,353L541,355L543,358L545,361L546,363L547,366L546,371L546,378L545,384L545,387L544,391L543,392L541,392L537,389L535,387L532,385L530,383L529,380L528,378L524,374L522,372L520,367L519,365L517,368L518,371L520,373L521,376L521,378L524,381L525,383L527,385L530,388L532,390L535,392L535,395L537,398L539,400L541,403L542,408L548,416L552,421L554,424L557,428L563,436L566,439L569,441L571,443L569,443L568,445L569,450L570,452L573,457L575,459L580,460L432,460ZM307,11L306,13L304,14L305,17L304,19L302,19L302,22L301,25L299,23L299,20L297,19L295,17L295,15L295,13L294,11L296,11L298,9L299,11L301,10L301,8L304,6L307,7L306,9ZM294,0L294,1L292,3L290,2L288,6L287,8L285,8L284,11L282,13L282,15L282,17L280,19L282,20L282,23L280,22L278,23L275,21L273,19L273,17L274,14L272,11L270,10L271,6L271,2L271,0L294,0ZM291,12L291,15L291,17L290,20L287,19L285,18L284,15L284,13L288,12L290,12ZM296,23L298,24L299,26L296,27L293,25L293,22ZM290,25L290,22L292,20L290,24ZM306,23L302,24L303,21L305,22ZM288,23L286,21L288,23ZM285,22L283,22L283,19L284,21ZM291,10L290,7L291,9ZM327,23L323,22L324,19L327,22ZM357,103L355,104L353,105L351,107L350,109L349,110L347,112L344,113L342,112L340,115L338,114L336,113L333,114L329,112L327,111L325,110L323,110L321,112L318,114L316,114L314,115L312,113L310,111L308,109L306,108L304,106L303,104L300,102L299,100L298,98L299,96L298,94L297,92L296,90L298,91L299,89L302,88L304,88L306,87L308,86L309,85L313,84L316,83L316,81L319,81L319,83L322,83L323,81L325,82L326,84L328,85L331,86L334,87L335,89L333,90L336,92L337,94L339,93L340,91L342,91L344,93L346,92L346,94L348,96L350,96L352,97L354,98L355,100L357,102ZM526,292L523,293L521,294L519,293L517,292L514,293L512,294L513,291L515,290L517,290L521,289L525,287L528,285L530,283L524,289L525,292ZM511,293L513,294L515,293L518,292L520,294L522,294L524,292L526,293L524,294L521,297L518,298L516,299L515,301L514,300L509,300L507,297L508,295L510,293ZM305,157L308,159L310,158L313,158L314,157L316,158L318,158L321,159L322,157L323,155L325,154L326,151L325,149L328,148L330,147L331,145L334,145L336,146L338,149L340,150L342,152L344,153L345,155L348,156L351,156L353,156L355,154L357,154L357,156L357,158L358,160L361,163L359,165L359,167L357,169L356,167L353,165L351,165L348,165L346,165L344,165L341,164L337,162L334,163L332,165L330,165L329,163L327,163L326,166L326,168L327,170L328,172L330,175L331,178L332,180L334,183L337,185L338,187L340,188L341,191L344,194L341,193L339,191L336,189L333,187L331,186L329,187L327,186L326,183L323,181L320,177L322,175L318,171L317,168L317,166L315,162L313,160L311,163L309,165L308,167L306,165L305,162L304,158ZM334,194L337,194L339,195L336,195L334,194ZM339,192L334,192L331,191L334,191L338,192ZM335,190L332,190L336,189ZM317,166L315,165L313,164L314,162L316,164ZM320,175L318,173L316,170L318,172L320,175ZM313,170L312,166L312,163L313,166L313,169ZM352,201L349,199L346,197L343,196L340,195L338,194L345,196L346,197L349,199L350,200ZM450,205L448,206L446,206L443,205L440,205L438,206L435,207L433,209L431,210L431,213L431,215L428,216L425,216L422,217L420,216L417,216L415,215L413,214L410,214L408,215L405,216L403,216L401,216L399,217L398,213L399,211L397,208L394,207L392,204L393,202L393,199L392,197L395,196L397,194L398,192L396,190L393,188L393,186L392,184L392,181L394,179L394,177L397,178L396,181L400,182L403,182L407,183L410,183L412,182L416,183L419,184L423,184L426,182L430,178L432,177L436,176L438,176L442,177L444,178L446,178L448,180L452,180L454,180L454,184L451,185L449,187L448,191L448,195L444,199L447,200L448,202L450,204ZM361,168L361,171L359,173L359,176L361,177L363,180L361,181L363,185L362,187L360,186L358,187L358,190L355,191L354,192L352,194L352,197L353,199L351,200L349,199L346,197L345,195L344,194L341,191L340,189L338,187L337,185L335,183L334,181L331,179L330,177L329,173L327,170L326,168L326,166L326,163L329,163L330,165L332,165L334,163L336,163L339,164L343,165L345,164L347,165L349,165L351,165L354,166L356,167L358,169L360,168ZM228,65L230,64L233,64L234,66L236,68L239,68L241,70L241,73L239,75L241,76L243,78L243,80L245,82L243,84L241,85L239,87L238,88L238,91L238,93L236,93L234,91L232,90L231,89L230,86L231,84L229,85L226,85L224,85L224,83L224,80L222,79L220,77L218,76L217,74L217,72L214,72L213,71L213,69L212,66L217,65L219,64L220,66L223,66L225,67L227,66ZM471,60L467,61L465,61L463,63L462,65L461,69L462,71L461,73L459,73L458,71L456,71L452,72L450,72L449,70L447,71L445,73L443,71L441,71L439,71L437,72L434,71L431,69L427,69L425,69L420,68L417,68L414,68L411,68L409,69L406,69L404,72L402,73L400,73L399,71L400,68L398,66L396,64L397,61L398,60L401,58L402,56L401,53L400,49L398,45L397,40L399,40L402,40L404,40L407,39L409,37L411,36L412,34L414,35L416,36L416,34L415,31L416,29L416,26L417,24L419,22L423,21L424,19L421,18L422,15L423,13L425,11L428,11L430,11L431,9L432,6L434,5L436,6L438,6L439,8L441,6L444,7L444,9L446,11L447,10L449,8L451,8L453,9L455,10L457,11L458,14L458,16L459,18L458,20L458,22L460,24L461,26L462,28L464,31L466,32L468,33L468,35L471,36L474,37L474,39L476,40L476,42L473,45L470,46L468,45L466,45L465,47L467,50L468,51L469,54L469,57L471,60ZM749,369L747,369L746,366L748,366ZM629,206L630,204L632,206L635,206L637,205L639,206L641,208L644,211L645,213L643,213L639,213L637,212L634,211L632,209L629,206ZM675,210L673,211L670,210L667,209L665,208L665,205L667,204L664,203L665,200L663,198L661,196L659,198L657,200L655,202L653,205L652,207L649,211L648,209L647,207L646,205L646,203L644,202L642,202L640,201L638,200L635,200L638,198L639,196L636,195L634,194L632,193L631,191L632,189L630,187L626,186L625,184L626,181L628,181L632,181L634,183L637,182L639,182L641,181L641,179L638,178L636,176L635,174L637,172L639,172L641,173L643,174L645,175L647,177L650,177L653,177L654,175L655,172L657,170L658,167L661,168L665,171L666,173L668,175L671,177L675,179L677,178L680,179L682,181L680,181L678,182L676,184L674,186L675,190L675,193L676,196L676,201L674,200L674,203L673,205ZM268,129L269,127L272,126L273,127L275,129L277,128L279,127L281,127L283,129L285,129L288,128L294,127L296,127L299,127L300,129L301,130L302,127L301,125L300,122L300,120L303,119L305,118L307,115L309,115L310,113L312,115L315,115L318,115L319,113L321,110L323,110L327,111L329,112L331,113L334,114L336,113L338,114L339,116L338,118L339,122L340,124L340,126L340,128L338,129L335,128L334,129L336,130L336,132L334,133L334,135L334,137L332,138L330,140L329,142L327,142L325,143L322,143L320,143L318,144L316,145L312,145L310,144L307,144L305,143L302,142L299,141L297,141L295,140L294,138L293,136L289,136L287,135L284,135L282,137L280,138L278,136L276,135L274,136L271,134L269,133L268,130ZM628,206L625,204L623,203L621,203L618,204L615,203L614,200L614,197L614,195L612,192L610,191L612,190L614,188L616,187L620,187L623,185L626,185L628,187L631,188L631,190L632,193L634,194L636,195L638,195L638,198L636,199L638,200L640,201L642,202L644,202L646,203L646,205L647,206L647,208L648,210L647,212L645,213L644,211L642,209L640,207L639,205L636,206L634,206L632,205L629,205ZM182,183L179,184L179,181L182,182ZM103,460L100,458L97,454L93,450L90,446L86,442L83,438L79,434L76,430L73,426L69,422L66,418L62,414L59,410L56,407L53,403L51,400L49,398L46,395L45,393L43,391L41,389L39,386L37,384L35,382L34,380L32,378L30,376L28,373L26,371L24,369L23,367L21,365L19,363L17,360L15,358L16,356L17,353L18,350L19,347L20,344L20,342L21,340L23,339L26,338L28,337L31,336L36,334L38,334L40,334L43,333L46,334L49,335L51,333L53,333L55,333L60,334L62,334L66,333L68,332L70,330L72,328L74,328L76,328L80,327L82,326L85,325L88,326L89,324L87,322L88,320L88,318L89,316L92,316L99,316L101,313L103,313L106,313L109,314L114,316L116,316L120,317L120,315L122,313L123,311L121,309L120,307L120,303L119,300L120,296L120,294L121,291L121,288L121,285L121,283L122,280L121,279L119,276L119,274L121,275L125,274L127,273L131,271L135,270L141,268L143,270L146,269L148,267L150,266L152,265L155,265L158,264L161,263L169,264L173,265L176,265L179,264L186,264L189,264L200,265L202,267L204,269L207,270L210,268L214,268L216,267L219,266L224,269L226,269L227,267L230,267L231,269L233,270L237,270L242,271L241,273L239,275L237,276L238,278L238,281L236,285L237,287L236,291L237,294L235,297L235,299L234,302L232,303L229,304L228,306L225,308L225,310L225,313L225,316L226,319L227,321L230,323L231,325L232,329L232,331L234,333L235,334L237,336L239,338L239,341L240,345L240,348L240,352L241,356L241,358L241,361L242,364L239,366L241,370L242,373L243,377L244,379L244,382L243,388L243,395L243,399L241,402L240,405L240,409L241,412L241,415L238,417L235,418L234,421L236,425L238,429L240,433L240,437L241,441L242,443L243,445L248,445L253,447L258,449L259,452L261,456L262,459L263,460L103,460ZM361,210L361,208L360,206L361,204L363,202L364,200L365,202L368,201L370,203L371,204L373,206L374,208L373,210L373,212L373,215L373,217L374,220L375,223L377,224L378,226L378,228L376,230L375,232L375,234L372,235L371,237L372,239L370,241L368,240L367,238L366,235L362,233L361,231L361,227L361,225L362,223L362,221L362,218L362,214L363,211Z","cotes":"M437,300L436,300L434,301L433,301L433,299L430,299L427,299L425,299L421,298L419,299L417,299L416,298L414,297L414,296L413,297L411,297L410,296L409,297L408,299L408,300L409,301L411,301L418,302L421,303L421,304L427,304L431,303L434,303L436,303L438,302L439,301L439,299L437,300M416,261L414,260L413,258L413,256L413,255L409,253L407,252L406,252L404,250L403,249L401,249L400,251L401,251L404,253L405,254L407,255L407,257L410,257L411,257L413,259L413,261L415,262L417,263L417,261L416,261M528,285L525,287L521,289L519,290L517,290L515,290L513,290L513,291L512,293L509,294L508,295L507,297L508,299L512,300L514,300L515,301L516,299L518,298L521,297L522,294L525,294L526,292L524,291L530,284L528,285M302,22L302,19L304,19L305,17L303,15L304,14L306,13L307,11L306,9L307,7L306,6L304,6L303,7L301,8L301,10L300,12L299,10L299,8L298,8L296,11L294,11L294,12L295,15L295,17L295,19L297,19L298,19L299,21L299,23L300,25L301,25L302,22M291,19L291,17L291,15L291,13L289,13L288,12L285,13L284,15L284,17L287,19L288,20L290,20L291,19M190,224L190,222L190,221L187,221L181,224L182,226L184,225L185,227L186,228L188,229L190,229L191,227L193,225L192,223L190,224M715,188L717,190L715,187L715,188M660,122L658,121L658,119L660,121L660,122M661,118L661,120L661,118M260,219L259,217L259,216L258,214L256,213L254,214L251,216L248,217L246,217L245,216L244,218L244,219L245,221L246,222L246,225L246,227L245,229L246,230L246,232L245,233L244,235L244,238L245,241L245,243L248,244L249,243L251,240L252,240L254,241L256,241L257,239L259,231L259,229L259,226L260,225L261,223L260,219M251,200L251,201L252,203L251,205L253,206L252,207L254,209L256,210L257,207L258,206L259,203L260,201L261,195L260,193L261,191L261,189L259,191L259,193L257,192L256,193L254,193L252,195L252,197L251,199L251,200M317,259L315,260L313,260L311,260L309,261L308,261L306,262L303,261L300,262L297,260L296,259L293,258L292,260L291,260L289,258L287,259L286,261L285,263L286,265L287,266L290,267L291,268L293,269L295,270L297,272L299,273L302,274L304,275L306,276L307,279L310,280L312,280L314,279L314,278L316,276L315,274L315,272L314,271L314,269L315,267L316,265L318,262L320,260L317,259M191,0L191,1L191,4L191,8L192,10L194,12L196,15L197,17L198,18L199,19L197,21L198,23L198,25L199,27L197,26L196,25L194,24L193,24L194,25L196,25L198,29L199,31L199,34L198,35L196,37L198,39L200,37L202,37L204,38L207,39L209,42L210,44L209,46L208,48L207,50L205,52L203,52L203,54L202,54L199,55L200,56L198,57L197,57L195,58L197,58L199,60L202,60L203,62L203,63L199,65L198,66L197,66L194,66L192,67L188,66L185,65L182,65L181,64L178,63L176,64L174,64L173,64L172,65L168,64L166,64L165,62L163,61L159,61L157,64L156,65L154,66L152,64L150,63L148,63L146,63L143,64L142,66L140,65L138,64L138,62L141,62L143,61L145,60L146,59L149,57L150,55L153,54L154,52L157,52L159,53L161,54L163,54L166,52L168,50L171,48L169,49L166,50L163,51L160,50L159,48L158,47L156,47L155,45L153,44L151,44L150,44L148,43L148,41L148,39L151,39L155,38L156,38L158,37L159,36L161,34L161,32L161,30L160,28L158,28L156,29L158,27L160,26L161,25L162,24L165,24L167,24L169,24L171,26L171,24L172,25L172,22L173,20L173,19L174,17L176,15L176,13L174,13L172,12L171,8L173,4L175,2L177,2L174,1L172,2L170,2L168,2L167,1L166,2L164,1L163,0M162,0L161,2L160,0M110,32L107,31L105,31L107,30L109,29L111,29L106,29L105,28L106,26L108,26L109,25L107,24L108,22L109,23L111,23L111,22L112,21L114,20L116,20L119,20L121,20L120,19L119,20L116,20L115,19L113,19L116,17L117,16L119,13L121,13L121,12L118,11L117,9L115,9L114,7L114,5L116,5L116,3L118,3L120,2L119,1L118,0M154,0L156,1L156,2L156,4L155,2L154,4L154,6L152,6L150,8L149,8L147,8L147,10L147,12L147,13L147,16L146,17L146,20L145,24L144,25L143,27L142,29L140,30L140,32L138,33L136,32L135,31L133,32L130,31L128,32L126,33L125,34L123,34L122,32L121,34L118,35L116,35L112,35L111,34L108,34L109,32L110,32M303,289L304,289L303,289M303,223L303,223M279,276L280,277L279,276M250,38L250,38M246,38L247,38L246,38M239,39L239,39M243,38L241,38L244,38L243,38M337,195L339,195L337,194L334,194L336,195L337,195M339,192L334,192L332,191L334,192L339,192M334,190L332,189L333,189L336,189L334,190M162,79L162,79M165,83L166,84L165,83M680,105L681,106L680,105M637,119L637,119M582,419L580,418L578,417L579,418L581,419L582,420L582,419M577,416L577,414L577,416M746,365L747,368L748,370L749,368L748,366L747,365L746,365M705,326L703,325L702,326L704,328L705,329L706,327L705,326M479,142L481,143L484,143L480,142L479,142M456,283L454,285L454,287L454,288L457,287L458,286L459,282L456,283M448,293L449,291L448,292L447,294L448,296L449,295L448,293M455,279L455,279M445,275L443,274L444,275L445,275M446,277L444,279L447,278L449,276L447,276L446,277M427,275L428,277L429,275L429,274L427,275M426,274L424,276L426,275L426,274M428,284L428,284M427,281L426,279L427,281M444,264L442,264L440,264L442,266L444,265L444,264M436,266L433,268L436,267L437,266L436,266M433,277L432,278L434,277L433,277M438,281L438,281M414,268L416,267L414,268M416,271L416,271M417,280L417,280M422,269L422,269M422,264L420,263L419,264L421,266L422,264M424,268L423,267L424,268M419,277L419,277M433,253L431,254L432,256L432,257L433,259L434,258L434,255L433,253M438,245L436,244L435,242L433,243L432,244L430,245L433,246L434,245L433,247L436,248L438,248L438,246L438,245M408,248L406,246L407,248L408,248M410,245L409,247L410,245M417,250L416,249L417,251L417,250M426,227L426,229L426,227M425,234L421,235L421,237L423,236L425,237L425,235L425,234M416,224L415,225L416,227L418,226L417,224L416,224M428,232L431,232L430,231L428,232M269,303L267,304L269,303M264,315L261,315L261,317L262,318L264,318L264,315M163,10L164,7L162,8L160,10L163,10M161,21L159,21L159,23L159,24L161,24L163,23L161,21M339,0L339,1L338,5L341,0M324,19L323,22L325,23L327,23L327,22L324,19M314,31L314,30L313,29L312,27L311,29L310,32L312,34L313,33L315,34L314,31M304,22L302,22L304,23L306,23L304,22M306,13L306,13M298,24L296,23L293,22L293,25L296,27L298,27L299,25L298,24M287,22L287,22M283,19L283,22L285,22L284,21L283,19M290,22L289,23L290,25L292,20L290,22M290,10L291,8L290,6L290,9L290,10M293,28L293,30L294,29L293,28M272,18L270,20L270,22L273,21L271,20L271,19L272,18M162,129L163,131L162,129M178,64L176,64L177,66L179,66L178,64M236,42L238,41L236,42M270,192L267,192L269,193L270,192M243,241L244,243L244,241L243,241M246,213L245,214L246,213M200,221L198,221L199,222L201,224L201,222L200,221M169,234L170,235L169,233L169,234M169,229L168,230L169,232L172,230L169,229M306,290L304,291L306,292L306,290M320,179L318,177L320,179M316,164L315,163L313,164L315,165L317,166L316,164M317,169L316,168L317,169M317,173L318,174L320,175L319,173L318,172L317,171L316,169L317,172L317,173M317,178L319,181L317,178M321,181L320,179L321,181M313,169L313,167L312,165L312,163L312,165L312,166L312,168L313,170L313,169M341,197L345,198L343,197L342,197L341,197M376,262L375,260L374,258L373,259L371,261L373,261L376,263L376,262M377,266L375,265L375,266L377,268L379,268L377,266M375,255L375,253L374,255L375,255M375,257L375,259L375,257M367,243L367,242L367,240L365,239L366,242L366,244L369,245L367,243M406,264L406,264M400,286L400,288L402,289L402,287L401,286L400,286M226,60L224,59L226,61L226,60M272,22L272,22M255,37L255,37M427,270L427,270M417,273L417,273M722,157L721,159L719,159L719,160L718,162L715,164L713,163L711,163L710,164L708,164L706,163L704,162L705,164L705,167L705,169L705,171L706,173L708,175L709,177L711,178L710,177L711,175L713,175L715,174L715,176L716,178L718,179L716,180L714,179L714,182L715,184L716,183L718,183L720,183L722,184L723,185L724,187L725,188L725,190L726,193L727,194L728,197L728,199L730,202L732,205L733,208L735,211L735,213L733,214L734,212L733,212L729,214L718,222L713,224L706,224L704,224L699,223L696,222L694,220L691,219L688,220L685,220L682,220L679,218L678,217L677,215L677,214L675,211L673,205L674,203L673,201L675,201L676,198L676,196L675,193L675,190L674,186L675,185L677,183L680,181L682,181L681,179L680,179L677,178L675,179L672,178L671,177L668,175L666,173L665,171L661,168L659,167L657,166L654,164L653,163L651,161L647,158L646,156L643,154L642,151L641,149L641,147L641,145L641,143L640,147L639,144L637,141L636,140L634,138L633,137L630,137L629,135L630,133L631,131L631,130L632,128L632,126L633,124L632,122L633,120L632,118L634,119L634,118L637,116L639,115L640,112L642,112L642,110L642,109L645,107L646,105L645,103L646,101L648,100L650,99L652,97L653,95L654,94L655,93L656,92L658,90L660,88L664,88L666,89L668,89L669,89L671,87L672,86L674,86L676,85L678,86L679,87L680,89L680,91L682,94L682,97L681,100L681,103L685,105L686,105L684,106L680,107L675,108L673,109L671,110L669,112L669,114L668,117L668,119L671,120L672,121L674,121L673,122L671,123L668,122L666,123L664,124L663,125L663,127L666,128L668,127L670,128L672,131L674,133L675,134L677,135L678,136L678,139L681,139L683,139L684,140L686,142L687,141L690,141L691,141L693,141L694,143L695,145L695,148L695,150L696,153L699,157L701,158L702,160L702,158L701,155L700,154L700,151L701,148L703,147L705,146L707,145L710,148L712,150L713,152L715,152L720,154L722,155L722,157M310,0L310,1L308,1L309,3L309,4L307,4L307,6L309,10L310,12L310,14L309,16L312,18L316,17L319,18L321,16L321,14L320,11L322,9L323,8L325,9L325,7L327,7L330,7L331,7L333,7L334,7L336,2L338,0M376,0L376,1L376,6L376,9L376,13L377,16L378,18L378,20L378,23L378,26L376,26L374,26L373,25L375,22L376,20L377,18L377,16L376,18L375,21L373,23L372,25L369,25L367,27L366,30L366,31L364,33L363,34L359,34L356,33L355,28L357,30L355,28L354,27L352,27L350,27L345,28L343,30L339,31L337,32L336,34L334,35L328,36L323,38L320,39L318,39L317,37L315,36L316,38L316,39L318,40L320,40L321,41L321,42L319,42L317,41L315,40L315,37L315,35L312,35L310,33L309,31L307,31L305,30L303,32L301,33L298,34L295,37L292,36L291,36L292,33L292,32L291,30L289,31L287,29L285,29L282,28L284,26L284,24L282,23L282,21L281,19L282,17L282,15L282,13L283,11L285,10L285,9L287,8L288,6L289,3L291,3L292,3L294,1L294,0M271,0L271,2L271,4L270,10L272,11L274,13L274,17L273,18L273,22L274,24L274,25L275,27L272,28L273,29L274,30L274,34L275,35L277,36L279,40L277,37L273,36L271,35L270,37L270,38L270,40L269,42L269,40L268,39L267,41L267,40L265,37L262,37L259,37L258,38L257,41L258,42L256,41L255,39L253,39L251,39L248,39L247,39L244,40L242,43L239,44L237,45L236,45L233,51L232,52L231,54L229,56L228,57L227,59L228,61L227,62L228,63L225,62L223,61L223,63L225,64L226,64L228,65L226,65L224,65L221,64L219,64L217,65L212,66L207,67L205,67L204,69L202,76L200,79L198,80L195,80L192,80L188,82L187,83L188,85L186,86L185,86L180,85L178,85L177,84L175,83L174,82L175,79L172,79L169,78L169,81L170,83L170,85L169,91L170,92L166,92L164,93L161,91L158,92L156,88L154,86L152,86L149,87L146,86L142,86L140,87L139,89L140,90L142,90L143,91L142,91L140,91L141,92L140,94L138,94L140,95L141,98L143,98L145,99L148,101L150,102L151,102L152,104L154,104L154,106L156,106L156,108L156,109L161,110L162,112L161,111L159,110L158,112L159,114L158,115L158,117L159,119L160,121L163,124L164,125L165,127L164,131L164,133L163,134L165,137L166,139L166,143L167,145L166,143L166,140L164,138L163,136L162,139L161,141L159,148L160,147L159,149L156,156L153,162L151,163L150,163L148,164L146,164L142,161L139,160L137,161L134,159L132,158L131,158L128,157L125,157L123,157L118,154L116,153L113,151L111,150L109,150L105,149L101,148L99,148L97,147L96,145L95,144L92,144L90,143L89,144L87,144L86,146L84,146L81,145L79,146L77,147L76,148L76,150L77,152L76,154L78,155L78,157L78,159L77,161L75,162L75,164L74,165L74,167L74,169L73,173L73,175L73,177L72,178L72,180L70,182L68,186L68,187L65,191L62,195L60,196L59,196L57,199L57,201L56,203L55,204L57,205L60,204L62,202L64,202L62,202L61,205L59,206L57,206L57,208L58,209L60,209L62,210L60,210L60,212L60,214L58,216L58,220L57,221L57,223L54,227L53,228L55,228L58,228L62,230L64,232L69,231L73,232L75,232L76,232L79,237L80,239L82,239L80,239L79,240L80,243L80,245L81,249L83,251L85,252L87,252L89,250L90,249L94,248L97,249L99,247L101,247L107,248L109,249L111,249L113,249L117,250L119,251L122,250L123,251L124,252L128,250L130,247L132,245L136,243L140,244L142,244L142,243L143,241L144,239L145,237L147,235L149,234L153,233L155,232L156,230L154,229L153,227L152,221L156,215L158,214L159,213L162,210L165,207L168,206L168,204L171,201L173,201L177,201L182,201L185,199L193,196L195,195L196,194L196,192L196,189L197,189L197,187L196,185L196,181L198,178L199,177L205,174L207,173L208,173L209,175L211,175L213,176L215,177L217,177L218,178L220,178L221,180L223,181L224,182L227,183L229,183L231,182L233,181L234,180L236,179L239,177L241,176L245,175L248,175L251,171L254,169L256,168L258,169L260,170L265,174L268,175L270,176L270,182L271,184L272,187L272,189L272,190L274,191L275,194L278,197L277,198L279,198L281,199L282,201L283,204L286,206L287,208L291,213L293,214L295,215L297,216L299,216L301,217L302,217L304,218L305,222L308,223L310,224L308,226L311,226L313,225L314,227L315,229L314,231L318,234L321,234L323,237L324,240L325,244L326,247L326,249L327,250L327,252L324,253L323,254L323,256L322,259L320,260L320,262L321,264L325,264L326,262L327,259L330,257L331,253L333,251L335,250L336,251L337,248L337,244L336,243L334,241L331,240L331,239L331,237L332,234L334,231L335,229L338,229L339,230L340,231L345,232L347,237L349,238L351,237L352,235L351,233L350,231L347,228L346,227L341,224L339,222L337,221L332,218L326,215L325,214L325,213L327,212L328,210L327,209L320,208L318,208L315,206L312,203L308,200L307,197L306,195L305,190L304,187L303,184L300,183L297,179L295,178L293,176L292,174L291,172L291,167L291,166L293,166L294,164L293,163L292,161L292,158L293,157L294,156L297,156L298,156L301,155L304,155L306,154L307,156L306,157L305,161L305,163L306,165L307,167L309,166L311,163L311,161L314,161L317,164L317,166L317,168L317,169L318,171L321,174L323,176L321,175L319,176L323,181L324,182L326,183L327,185L327,186L330,186L333,187L336,189L339,191L341,193L343,195L344,196L339,194L338,194L340,195L343,196L346,197L349,199L351,201L352,202L356,205L359,208L359,209L361,210L363,211L363,213L362,216L362,219L362,221L362,223L361,225L361,227L362,230L361,230L361,232L366,235L367,238L368,240L370,242L371,245L373,246L374,248L375,249L378,249L379,249L380,251L377,251L376,252L377,253L378,255L379,257L380,258L382,258L382,257L384,259L386,259L387,258L389,258L392,259L393,258L396,259L398,259L399,260L401,260L402,262L400,262L399,264L397,263L395,262L392,261L389,259L387,260L386,261L383,261L382,263L380,265L382,267L382,268L385,270L386,272L385,275L385,276L387,279L389,281L389,279L390,277L391,278L392,279L394,281L394,284L395,285L395,283L397,280L398,280L401,284L402,285L401,282L402,280L401,277L399,273L398,272L397,270L400,270L402,271L402,272L406,271L405,269L403,269L402,267L401,265L402,264L405,263L407,263L408,265L410,266L411,267L412,266L412,263L411,261L411,259L409,258L408,258L406,256L404,256L403,254L400,253L398,252L396,252L398,251L399,250L401,249L399,248L398,246L400,245L401,246L401,248L403,247L403,245L401,243L399,242L398,238L395,235L395,232L395,230L396,228L398,227L398,229L400,231L403,232L403,234L404,236L406,236L404,234L403,232L406,232L408,235L410,235L410,234L408,232L407,231L408,230L410,231L412,232L412,231L410,230L408,229L408,228L407,227L407,225L409,225L412,224L413,222L415,222L417,223L420,221L423,222L425,222L429,222L431,223L432,226L434,225L437,225L439,225L435,228L434,230L434,231L433,233L435,232L436,230L439,227L441,226L444,224L445,221L446,219L448,219L450,219L452,218L454,217L459,218L461,218L462,216L461,214L454,212L452,211L451,209L450,207L450,205L448,202L447,200L444,199L447,195L448,195L448,191L448,189L449,187L450,185L451,185L453,185L454,184L454,180L454,177L454,173L455,169L455,168L455,166L455,164L457,163L457,165L462,164L462,162L463,160L463,158L462,154L461,152L463,152L465,150L467,150L469,146L470,143L471,142L471,140L474,138L476,138L478,136L479,137L481,136L481,133L480,130L479,129L481,130L481,132L482,134L482,136L484,137L486,137L488,136L487,138L484,138L482,138L480,138L479,138L480,139L483,139L482,141L484,142L487,143L488,144L491,143L495,141L497,143L499,142L500,144L498,146L497,147L493,150L490,153L492,153L497,155L499,155L501,156L501,157L501,162L501,163L503,165L505,165L507,164L509,162L510,160L512,158L514,158L516,158L518,155L519,153L521,152L523,153L525,153L527,153L528,152L528,149L529,147L528,147L525,147L524,148L522,148L520,150L518,149L516,148L513,145L512,143L511,142L511,139L513,137L514,135L515,136L512,140L514,139L516,135L519,131L521,130L522,130L525,129L527,128L529,127L531,125L534,122L537,121L540,121L543,119L545,117L543,119L547,118L547,117L549,116L550,118L549,120L546,122L545,123L543,124L544,126L543,126L541,126L539,128L537,128L538,129L539,131L541,131L544,132L546,134L544,134L543,136L541,136L540,139L539,141L539,144L540,145L536,147L534,147L533,146L531,146L533,148L530,150L534,151L536,152L538,154L540,155L542,155L543,154L547,157L552,158L560,162L562,164L566,167L570,168L573,170L577,170L580,172L581,173L584,173L587,178L588,181L590,183L590,185L590,187L589,190L588,191L585,194L583,196L582,197L578,200L575,200L573,201L569,200L563,202L560,204L559,205L554,204L552,204L548,204L544,204L541,202L539,203L537,204L536,203L535,202L533,199L528,200L525,199L523,197L523,195L521,195L519,197L513,198L505,198L501,201L497,202L494,204L492,206L486,211L486,213L480,215L475,214L471,215L465,214L463,215L462,216L462,218L464,220L470,220L467,221L463,223L460,224L462,225L460,226L455,227L451,227L452,226L449,226L450,227L446,229L445,228L443,227L439,228L436,231L434,233L433,236L433,239L433,241L435,241L437,240L440,239L440,241L439,243L441,246L441,248L443,248L442,250L441,251L441,253L443,255L445,255L442,256L440,255L439,254L438,253L436,254L437,255L436,258L437,258L439,259L442,259L443,260L446,261L447,262L447,264L445,265L447,268L448,270L450,271L449,273L448,275L452,274L457,273L457,275L455,276L452,277L450,278L452,279L454,278L457,277L456,279L458,278L459,276L461,276L464,277L466,277L468,277L469,279L469,281L472,283L476,284L480,282L481,281L483,282L484,279L484,274L488,273L492,273L498,275L501,275L502,276L504,279L505,280L507,281L510,281L512,280L513,280L517,279L520,278L522,276L526,271L529,268L531,267L532,268L535,269L538,269L539,269L540,267L542,266L544,264L546,265L546,267L545,269L543,271L543,272L544,274L545,276L544,278L544,282L546,284L546,286L547,289L547,291L549,295L548,297L547,298L546,301L546,304L545,306L544,311L543,313L543,315L542,318L542,319L542,321L541,324L541,330L540,335L538,339L537,341L536,343L532,346L530,347L526,347L524,348L521,349L518,349L516,349L514,347L513,350L511,349L509,348L507,348L508,346L511,347L509,345L507,344L505,346L500,345L498,345L498,347L496,347L494,348L493,348L496,346L493,347L491,347L490,349L489,350L487,351L485,351L482,355L480,356L478,357L476,358L473,356L469,355L462,355L461,354L458,354L454,352L448,351L444,351L437,350L431,352L429,351L429,350L427,347L425,345L423,345L420,346L416,346L413,344L406,343L404,342L404,340L404,338L402,337L400,336L397,335L395,334L393,334L389,334L387,334L384,336L380,336L375,339L372,341L369,344L368,345L367,347L367,349L367,353L368,355L369,356L369,358L369,360L369,361L368,363L364,368L363,369L359,370L357,371L355,370L352,369L346,364L343,362L342,361L336,359L329,357L325,357L322,356L318,355L317,354L316,352L314,350L314,348L313,346L313,343L312,341L311,340L304,338L300,335L296,333L294,333L290,331L288,331L283,332L280,332L278,331L273,327L271,327L269,326L267,325L266,325L265,323L265,320L264,319L262,321L261,319L258,318L256,317L255,315L254,312L254,310L256,308L260,306L262,304L264,302L265,300L268,297L267,296L267,294L267,292L264,289L262,288L262,286L262,284L262,282L264,280L266,280L268,276L269,275L269,273L268,272L266,273L264,274L262,276L261,274L260,271L260,269L258,268L256,270L256,268L255,267L248,268L245,270L242,271L237,270L234,271L231,269L230,267L227,267L227,268L224,269L220,267L219,266L217,266L216,267L214,268L210,268L207,270L204,269L202,267L201,266L189,264L186,264L180,263L179,264L176,265L173,265L169,264L161,263L158,264L155,265L152,265L150,266L148,267L146,269L143,270L141,269L135,270L133,271L131,271L129,273L127,273L125,274L122,275L119,274L116,273L114,273L112,272L111,270L111,268L110,269L108,270L106,269L104,269L102,268L100,267L96,267L93,266L91,264L88,261L87,259L87,257L87,255L85,255L83,255L81,254L72,267L65,274L63,275L60,277L54,278L45,279L42,280L37,283L31,286L30,290L28,292L23,296L20,299L18,304L17,307L16,308L17,310L18,313L16,317L15,319L13,320L10,322L7,325L2,328L0,328M580,460L580,460L576,459L574,458L573,457L570,452L569,450L568,445L568,443L571,443L569,441L567,440L566,439L563,436L557,428L554,424L552,421L548,416L544,410L542,408L541,403L540,401L538,399L535,396L535,392L532,390L530,388L527,385L526,384L524,382L522,379L521,376L520,374L518,371L517,368L518,367L519,365L520,367L522,371L523,372L524,374L527,376L529,380L530,383L532,385L535,387L537,389L541,392L543,392L544,391L545,389L545,384L546,378L546,371L547,368L549,366L549,369L548,378L549,381L548,385L547,386L550,387L553,386L558,391L561,394L563,396L565,399L568,401L569,403L571,405L575,411L578,411L578,413L579,415L582,416L585,421L587,422L588,425L587,427L590,430L591,432L593,434L595,433L597,434L599,435L601,435L604,437L606,439L608,441L611,444L611,446L612,448L615,450L616,451L617,453L618,456L618,459L618,460M760,365L758,365L756,363L754,365L753,367L753,370L753,372L753,374L753,375L754,378L756,382L756,383L755,383L754,382L752,380L750,378L749,376L746,375L744,373L742,371L741,369L743,368L742,365L740,364L739,362L740,361L737,359L734,359L731,357L729,357L727,356L725,354L723,353L721,353L719,352L719,350L716,347L713,345L712,342L710,341L708,338L705,335L704,333L701,334L700,334L701,332L702,330L703,330L703,328L701,327L700,325L701,324L705,324L707,323L708,322L710,321L711,320L710,318L709,316L711,315L713,314L711,315L716,318L718,318L722,314L725,316L726,318L729,320L732,321L734,322L734,325L737,326L738,327L739,329L741,329L743,333L746,336L750,339L753,339L755,338L757,338L759,339L760,339","sansFrontieres":true}};
const ELEMENTS = {"monde|continent:Afrique":{"c":"monde","d":"M592,253L603,261L607,267L605,272L607,275L606,278L606,281L607,283L608,287L607,290L604,291L601,292L598,293L595,292L593,287L591,284L589,284L585,282L583,281L582,276L580,274L580,270L580,266L582,265L584,262L583,259L584,256L583,254L587,254ZM478,151L477,157L469,157L469,166L466,166L466,173L456,173L461,172L463,169L464,164L467,161L469,156L471,153L473,153L476,153L477,151ZM580,266L580,270L580,274L582,276L583,281L579,281L577,284L577,289L576,293L579,295L580,298L577,296L574,294L572,294L569,291L566,291L563,290L560,290L560,286L559,283L559,280L559,277L556,277L553,276L552,278L549,279L546,278L545,274L544,272L536,271L533,272L534,269L535,268L538,267L541,266L543,264L543,260L545,256L546,254L548,253L548,250L548,247L549,244L549,241L550,237L550,235L553,232L555,233L557,234L561,235L562,233L566,231L569,231L572,231L574,231L576,234L579,234L581,235L584,237L584,241L583,244L581,248L581,251L581,255L580,258L579,260ZM613,256L612,253L611,240L614,236L616,234L619,232L622,232L629,221L631,218L632,215L632,210L634,208L637,206L638,209L637,212L637,216L636,220L634,225L632,230L630,235L627,240L624,242L620,246L617,249L614,253ZM607,267L603,263L593,254L592,250L594,246L595,243L594,239L592,234L594,232L596,230L597,232L600,234L604,237L608,237L611,234L614,236L611,240L612,253L613,256L611,258L610,259L609,262L608,266ZM567,220L564,218L563,216L564,213L562,211L562,208L561,205L559,203L560,200L560,196L562,193L564,193L563,179L566,177L566,170L576,170L586,170L597,170L598,174L598,178L599,182L602,185L601,187L598,188L598,191L597,196L597,201L597,204L595,206L594,209L592,211L592,215L592,218L592,215L591,212L589,208L589,206L586,206L587,209L586,211L585,214L581,212L578,215L576,216L573,215L570,213L568,212L566,217ZM563,179L564,193L562,193L560,196L560,198L560,201L559,204L561,207L560,210L557,215L554,217L552,217L550,220L545,223L541,223L541,219L539,217L538,215L540,214L542,213L540,210L540,208L540,205L539,203L537,201L537,199L537,193L541,189L541,185L541,178L541,175L540,173L539,167L541,165L552,172ZM542,352L544,352L546,353L549,354L551,352L552,339L554,343L554,346L557,345L559,342L562,342L565,343L567,341L569,339L571,335L573,333L577,330L580,331L582,331L583,335L583,338L582,342L580,344L579,346L581,348L583,346L584,349L583,352L581,355L579,357L576,361L573,365L571,367L569,368L566,369L563,370L559,370L556,370L554,372L552,372L549,373L546,371L546,368L545,366L546,363L545,360L543,357ZM574,354L572,353L569,357L570,360L573,358L575,355ZM574,354L574,356L572,358L569,357L570,355L573,353ZM582,331L580,331L577,330L576,328L573,326L569,320L568,317L567,315L570,315L574,313L576,310L579,307L581,308L583,308L585,309L588,311L587,315L587,318L586,321L586,324L585,327ZM577,330L573,333L571,335L570,337L568,339L567,342L563,342L561,341L558,344L556,346L553,345L552,340L552,329L555,329L556,316L562,315L564,315L567,314L568,317L569,320L572,324L574,328ZM552,339L551,352L549,354L546,353L544,352L542,352L540,350L539,347L539,344L538,342L538,336L538,332L536,329L535,326L534,321L533,319L531,316L531,313L534,312L537,313L549,313L550,315L557,315L562,314L564,313L567,314L564,315L563,316L558,316L555,329L552,329ZM455,200L454,198L455,193L457,190L460,190L462,191L466,194L467,197L467,199L469,202L469,205L466,205L463,204L458,204L455,205L455,202L457,202L459,201L462,202L460,199ZM469,205L469,202L467,199L467,197L469,194L471,195L474,194L485,194L486,191L484,175L483,160L487,160L496,168L505,175L507,178L508,181L511,180L511,189L510,191L510,193L507,194L504,194L501,196L499,195L495,197L492,200L491,201L488,204L486,207L485,210L484,213L482,212L479,213L477,212L477,209L476,207L475,205L473,207L471,206ZM455,174L466,173L466,168L469,166L469,157L477,157L478,152L487,160L483,160L484,175L485,191L485,194L474,194L471,195L469,194L467,197L466,194L464,192L461,190L458,190L456,191L457,188L457,184L457,181L457,177ZM507,227L505,227L504,225L505,217L504,214L502,212L503,209L505,207L507,205L510,207L510,211L510,213L509,215L507,219L507,221ZM539,167L540,173L541,175L541,178L541,185L541,189L537,193L536,198L537,201L539,203L536,201L533,202L531,201L529,202L526,203L521,201L518,202L515,199L512,200L511,203L510,207L508,205L506,204L503,203L501,199L501,196L504,194L507,194L510,193L510,191L511,189L511,180L515,179L523,172L531,165L536,167L537,169ZM507,227L507,221L507,219L508,217L510,213L510,211L510,209L510,204L511,201L515,199L517,201L520,202L524,203L527,202L530,201L533,202L535,200L538,204L539,207L537,211L536,213L535,216L535,218L533,221L532,224L530,226L527,224L526,226L524,230L523,233L520,234L516,234L515,232L514,229L512,227ZM539,203L540,205L540,208L540,210L542,213L540,214L538,215L539,217L541,219L542,222L540,227L539,230L539,233L541,235L542,238L543,241L543,244L541,243L539,242L536,242L532,241L526,242L527,239L526,236L524,234L524,230L525,226L527,224L530,226L532,224L533,221L535,218L535,216L536,213L537,211L539,208L538,204ZM502,210L503,213L504,216L504,225L505,227L503,228L502,225L502,220L501,215L501,213L500,210ZM500,210L501,213L501,215L501,218L501,223L502,227L499,230L495,233L492,232L491,227L492,223L493,220L492,215L492,212L497,210ZM478,213L481,213L483,212L485,212L487,214L491,214L493,220L492,223L491,227L492,230L489,231L484,232L480,234L479,231L478,228L477,225L477,222L478,220L478,216L478,213ZM463,204L466,205L469,205L471,206L473,207L475,205L476,207L477,209L477,212L478,214L479,219L478,222L476,223L475,221L474,219L471,217L471,215L468,213L466,215L464,217L463,215L461,213L460,211L460,208L463,207ZM455,205L457,204L463,204L463,207L460,208L458,208L456,206ZM477,222L477,225L477,227L479,229L479,234L476,232L473,230L471,228L469,225L470,223L471,221L473,219L475,221L475,223ZM464,217L466,215L468,213L471,215L471,217L472,219L470,223L469,225L466,223L465,221ZM485,212L486,208L488,204L488,202L492,201L494,198L497,195L501,196L501,199L503,201L506,204L506,206L504,208L502,210L500,210L497,210L492,210L492,215L489,214L487,213ZM574,231L572,231L569,231L566,231L563,233L561,235L557,234L555,233L553,232L550,235L550,237L547,236L545,238L544,242L543,239L541,236L539,233L539,230L539,227L541,223L544,223L549,221L551,218L554,217L557,215L559,211L562,209L564,213L563,216L564,218L567,220L568,223L570,224L572,228L574,230ZM550,237L550,239L549,244L548,247L548,250L548,253L546,254L545,256L543,260L544,263L541,266L540,268L537,266L534,266L532,268L530,265L532,263L531,260L534,259L538,259L539,255L539,252L538,250L539,246L536,245L536,242L539,242L541,243L543,244L545,238L547,236ZM531,242L534,242L535,243L538,245L538,250L539,252L539,255L539,257L536,259L534,257L532,259L532,263L530,265L527,261L526,258L524,254L525,252L525,249L526,246L531,246ZM526,242L531,242L531,246L527,246ZM583,281L585,282L589,284L590,288L589,292L590,295L588,300L581,304L581,307L577,308L574,313L572,315L567,315L564,313L562,314L560,312L558,309L559,297L565,297L565,295L565,291L569,291L572,294L574,294L577,296L578,298L580,294L577,294L577,289L578,285L578,281L582,280ZM589,284L591,284L593,287L593,292L592,295L593,300L596,303L596,308L593,311L592,309L592,306L592,303L589,301L589,297L589,292L590,289L590,285ZM593,292L598,293L601,292L604,291L607,290L609,288L609,293L609,296L609,302L608,306L607,309L605,311L603,312L600,314L596,318L593,321L592,324L593,327L593,330L593,333L593,336L591,338L589,340L586,341L585,344L583,346L582,343L583,338L583,335L582,331L585,327L586,324L587,322L587,318L587,315L588,311L585,309L583,308L581,308L581,304L589,301L591,303L592,305L592,309L593,311L594,309L596,303L595,301L592,295ZM583,346L581,348L579,346L580,344L582,343ZM535,268L534,269L533,267ZM533,272L536,271L544,272L545,274L546,276L547,280L550,279L553,276L556,275L559,277L559,279L559,283L559,285L560,291L563,290L564,293L564,296L559,297L558,309L560,312L562,314L557,315L550,315L549,313L538,313L536,312L533,312L531,308L532,304L534,299L536,296L537,291L536,288L535,286L535,284L536,281L535,278L535,275L533,273ZM583,259L584,261L582,265L580,266L580,262L581,259ZM633,296L634,299L635,304L635,307L633,310L632,312L631,315L630,319L628,324L626,331L624,336L622,340L620,341L618,342L614,340L614,335L614,332L614,330L614,327L616,326L617,323L618,321L617,317L617,313L618,311L619,309L622,308L624,307L625,305L628,303L629,300L631,298L633,294ZM455,200L458,200L461,200L463,201L460,201L458,202L455,202ZM524,142L523,136L521,133L519,131L519,129L520,127L521,124L520,121L523,118L525,120L527,119L526,121L527,124L527,126L525,128L527,130L529,132L529,135L527,137L525,139ZM478,152L478,147L482,144L485,144L487,143L491,140L491,137L493,136L497,135L496,129L495,125L497,124L500,123L504,121L508,120L512,120L515,119L518,119L521,120L521,124L520,127L519,129L519,131L521,133L523,136L524,142L525,145L525,149L525,152L524,156L526,159L527,162L530,163L531,165L523,172L515,179L511,180L508,181L508,179L505,177L496,168L487,160ZM598,197L598,191L598,188L601,187L602,185L604,189L605,192L607,194L610,197L612,199L614,201L616,204L613,203L612,201L610,198L607,197L605,196L602,195L601,198ZM495,125L496,127L497,133L493,136L491,137L491,140L488,141L485,144L482,144L478,147L478,151L476,153L473,153L471,153L470,156L467,161L464,164L463,169L461,172L455,172L456,170L457,167L458,164L460,162L461,159L463,156L466,151L470,149L472,147L476,143L475,139L476,136L478,132L481,130L483,129L485,125L487,123L491,125L494,125ZM597,170L586,170L576,170L566,170L565,157L564,145L563,143L563,139L567,137L569,138L572,139L575,139L578,137L581,139L584,139L587,139L589,143L589,146L588,148L587,151L585,148L583,143L584,147L586,151L588,156L589,158L590,160L593,164L593,166L596,170ZM566,170L566,177L563,177L552,172L541,165L539,167L537,169L536,167L531,165L530,163L528,161L526,160L524,156L525,152L525,149L525,146L524,142L525,139L527,137L529,135L529,132L532,133L535,134L538,135L540,138L542,139L546,140L549,142L551,139L550,137L552,134L558,134L559,135L563,136L563,139L563,143L564,145L565,157ZM629,221L622,232L619,232L616,234L614,236L611,234L608,236L606,237L600,234L597,232L596,230L594,226L592,224L591,222L590,219L592,215L592,211L594,209L595,206L597,204L597,201L598,197L601,198L602,195L603,197L605,197L610,198L612,201L613,203L613,206L613,208L615,209L616,213L618,216L627,221ZM614,204L617,205L615,207L615,210L613,210L613,206ZM632,208L632,214L631,218L629,221L627,221L618,216L616,213L615,211L616,208L618,210L620,212L623,211L626,210L628,209L630,208ZM592,253L587,254L584,254L581,255L581,252L581,248L583,244L585,242L584,237L587,237L589,236L592,234L594,237L595,243L594,246L593,248ZM583,254L584,256L583,259L581,261L579,258L580,256ZM584,237L581,235L579,234L576,234L574,231L572,228L571,226L568,223L567,220L565,218L567,214L570,212L572,215L575,215L578,216L580,213L583,214L586,211L587,209L587,207L588,205L589,208L590,211L591,213L592,218L589,221L592,224L594,226L596,230L594,232L592,234L591,236L587,237Z"},"monde|continent:Europe":{"c":"monde","d":"M526,17L529,17L531,17L536,18L532,18L530,19L527,21L524,20L519,18L522,17ZM558,32L555,33L551,31L548,32L546,34L542,34L540,33L537,33L534,34L532,35L529,39L526,42L525,44L524,46L524,49L525,53L524,54L521,54L517,57L515,58L512,56L511,54L510,48L512,47L517,45L521,43L524,40L528,36L531,34L536,32L539,31L542,31L545,30L548,30L551,29L558,31L555,31ZM546,17L544,17L539,17L534,17L531,17L534,16L537,16L543,16ZM542,19L539,20L535,19L539,18ZM360,235L358,238L357,241L355,242L352,242L353,238L352,235L352,232L353,229L356,230L359,233ZM514,81L518,82L517,84L516,87L514,89L516,91L516,94L516,97L515,100L511,99L507,100L504,102L502,101L496,100L497,97L497,91L495,88L493,87L490,85L493,83L496,83L496,80L498,81L503,79L504,77L506,77L508,78L511,80L513,81ZM521,102L523,103L522,105L520,103ZM523,56L525,53L526,50L524,46L525,44L527,43L529,39L531,37L533,35L537,34L541,34L544,35L545,38L543,40L542,43L539,45L536,46L535,50L536,51L538,53L537,56L535,60L534,63L531,63L530,65L528,65L527,62L525,59ZM560,63L562,63L566,64L568,68L571,69L568,71L570,74L568,74L565,76L563,75L558,74L556,74L553,75L551,73L551,70L555,68L557,65ZM570,74L574,73L576,75L578,76L582,79L585,80L590,81L590,83L591,86L588,87L585,89L581,90L578,91L573,90L571,90L569,93L566,93L567,90L569,90L567,87L565,85L563,84L560,85L558,86L554,85L552,86L550,84L552,82L552,79L552,75L554,74L558,74L561,75L564,76L567,76L568,74ZM551,69L552,71L552,74L554,78L551,81L547,81L545,82L543,81L540,79L538,78L535,77L532,75L532,72L531,69L535,67L538,66L540,67L543,67L545,68L549,68ZM539,85L537,89L535,89L532,90L529,89L526,88L523,89L524,87L528,86L529,84L531,83L534,83L536,83ZM550,84L552,86L550,88L549,90L545,91L543,92L539,90L537,89L537,86L540,86L543,86L545,85L547,84L550,84ZM561,85L564,85L567,86L568,88L567,90L566,93L565,90L563,87L561,85ZM566,93L569,93L567,98L564,97L561,97L557,98L554,98L553,96L550,95L549,93L547,91L550,88L552,86L554,85L557,86L559,85L561,85L563,87L565,89L565,91ZM557,64L556,66L553,69L550,68L548,66L546,65L545,63L547,62L551,62L553,63ZM557,59L559,61L558,64L554,63L551,62L547,62L545,63L545,59L549,60L551,58L554,58L556,59ZM558,54L558,58L556,59L554,58L551,58L549,56L551,54L553,54L556,54ZM531,69L532,72L532,75L531,77L529,78L528,81L531,83L529,84L530,87L526,87L524,87L519,86L517,86L518,82L515,82L514,80L514,77L513,74L516,71L517,69L518,66L521,66L524,67L526,68L530,68ZM553,97L557,98L560,98L564,97L567,98L566,102L562,104L560,106L557,106L555,103L553,102L554,100L553,97ZM565,125L561,126L558,125L562,125ZM555,106L558,105L562,106L560,107L557,108L559,109L556,110L557,112L557,115L559,117L556,116L557,121L553,120L552,117L551,115L549,112L550,109L550,107L553,106ZM550,107L550,109L547,109L546,105L546,103L548,102L549,105ZM538,90L541,91L544,92L545,94L542,94L539,94L538,96L540,98L542,100L544,101L541,101L538,99L536,97L535,94L533,95L532,93L535,93L536,91ZM522,87L524,89L521,90L518,92L515,90L516,87L519,86ZM514,77L513,81L511,80L508,78L506,77L509,76L512,77ZM515,70L515,73L514,77L511,75L507,76L510,71L513,70ZM478,104L480,103L482,104L485,105L483,109L482,111L482,115L482,118L479,119L479,117L477,115L477,112L478,109L479,106ZM482,119L482,117L483,113L483,109L484,106L484,104L481,104L478,104L479,102L481,98L484,99L487,99L490,99L496,99L501,102L504,102L507,102L505,106L502,107L500,109L499,112L499,115L496,118L495,120L492,120L489,120L487,123L485,121ZM487,69L485,73L481,75L478,74L480,72L479,69L482,67L484,68ZM524,89L528,88L532,90L532,92L529,93L529,95L532,99L533,101L536,104L539,104L540,106L544,109L541,108L540,110L541,113L539,116L539,114L538,111L536,109L534,107L531,106L529,104L527,102L525,101L524,98L521,96L518,98L516,97L516,94L516,91L519,91L523,90ZM536,116L537,118L537,121L535,119L530,117L534,116ZM521,107L524,108L523,112L521,113L520,109ZM521,66L518,66L517,62L520,60L522,59L522,61L523,63L521,64ZM526,63L526,66L524,65ZM487,69L484,68L484,65L488,67ZM493,70L492,67L490,66L489,64L487,61L488,58L490,56L494,56L491,59L496,59L493,63L496,63L498,67L500,70L504,72L502,74L501,77L498,77L494,78L492,79L488,80L490,76L488,74L491,73L490,70ZM472,38L474,41L471,43L465,44L461,44L455,44L457,43L453,42L457,41L453,40L458,38L460,40L463,39L466,39L469,38ZM532,90L535,89L537,89L536,92L534,92L532,91ZM553,33L557,36L558,40L560,43L563,46L561,49L557,52L554,52L550,53L547,53L543,51L543,49L542,47L544,44L548,42L546,39L544,35L541,34L539,33L542,34L544,33L548,33L551,31L554,32ZM551,82L550,84L547,84L545,85L543,85L541,86L539,85L540,83L542,82L545,82L547,81ZM533,76L536,78L539,79L541,80L541,82L539,83L536,83L534,83L531,83L528,81L527,79L530,77L532,76ZM544,101L542,100L540,98L538,96L537,94L540,94L543,94L545,96L546,99ZM553,102L555,106L552,107L549,106L549,104L551,103ZM544,92L547,91L549,93L550,95L553,96L553,98L554,101L552,103L550,101L548,101L546,99L545,96L545,94ZM548,102L546,104L544,102L544,100L547,100ZM549,104L548,102L549,100L551,101L549,103Z"},"monde|continent:Asie":{"c":"monde","d":"M697,82L695,84L696,87L691,87L692,93L687,95L691,100L691,102L687,101L684,101L680,100L675,99L674,102L670,101L669,103L665,105L665,108L663,106L660,106L658,104L656,100L653,98L649,98L646,99L643,96L641,95L636,93L630,94L634,106L630,103L626,103L624,101L621,100L620,97L618,95L620,96L620,94L624,93L623,91L620,89L618,88L615,89L612,90L610,86L606,84L606,82L606,78L609,80L612,75L616,75L621,77L624,78L626,77L630,77L633,78L637,77L632,74L633,72L633,69L641,67L647,66L652,65L654,68L659,68L662,70L666,67L670,70L678,77L683,77L686,77L689,79L693,80L695,80ZM634,106L630,94L636,92L641,95L643,96L646,99L649,98L653,98L656,100L657,103L660,106L663,106L665,108L665,105L668,103L670,106L675,107L673,109L670,109L669,107L667,107L666,111L664,113L667,116L666,119L663,118L659,115L656,113L654,112L650,110L648,106L645,106L643,103L639,101L637,103L637,106ZM884,260L883,271L882,283L880,280L877,280L873,281L874,278L876,273L875,270L870,267L867,266L864,263L862,265L861,262L859,260L862,259L860,258L859,256L856,255L859,253L865,253L866,260L868,262L871,258L874,256L876,256L879,258L881,259ZM838,283L836,287L834,288L835,284ZM864,275L864,273L865,270L866,273ZM821,235L819,238L821,242L824,247L821,247L820,250L820,253L817,255L817,259L816,265L812,265L811,263L808,261L805,263L802,261L800,261L800,256L797,252L797,248L797,245L798,243L799,245L801,247L804,247L806,245L810,246L812,245L813,240L815,234L818,234ZM852,260L855,261L856,264L854,263L851,262L848,262ZM845,264L843,262L845,261ZM848,242L850,244L850,249L848,251L849,253L848,251L847,246L847,243ZM835,247L838,247L840,244L839,248L834,248L830,249L827,249L827,252L829,255L831,254L836,252L833,256L831,257L833,262L835,267L835,270L832,269L834,266L831,268L831,265L829,263L829,260L827,265L827,270L824,270L825,266L825,263L823,260L824,258L825,255L826,249L829,245L831,246ZM825,288L822,285L824,284L826,286ZM829,281L833,280L828,283L825,282L827,280ZM820,281L823,282L819,283L816,283L817,281L819,280ZM794,274L800,275L805,275L806,278L810,278L813,281L810,282L807,281L805,281L802,280L800,280L797,278L793,278L789,277L786,275L788,272L791,272L793,273ZM784,254L785,257L785,259L789,261L788,266L787,271L784,272L782,268L779,265L778,263L776,260L775,258L773,252L770,249L769,246L768,243L766,241L764,238L762,236L759,232L761,230L765,231L767,234L770,237L774,242L777,242L779,245L781,248L783,250L782,253ZM838,283L841,281L844,280L841,283L838,284ZM590,134L588,136L590,139L589,144L587,139L588,136L588,133L590,132ZM590,132L589,130L590,127L591,129ZM590,138L589,134L590,137ZM589,135L593,135L597,131L599,135L594,138L597,141L594,143L592,145L589,145L590,139L590,137ZM634,162L637,163L641,163L642,161L644,158L645,156L647,160L645,162L645,165L645,168L636,167L635,163ZM632,161L632,158L633,156L634,159L633,161ZM622,143L623,145L624,148L621,146L619,146L620,142ZM599,135L597,131L602,128L602,124L602,121L604,119L608,119L612,123L615,126L613,129L616,133L619,134L621,137L621,139L624,143L620,142L619,146L614,145L606,139L602,136ZM645,168L645,165L646,163L645,160L648,162L652,164L655,167L657,168L656,171L655,173L654,176L653,178L653,181L650,183L650,185L647,186L646,188L643,189L641,187L638,181L645,177L646,170ZM776,205L775,201L776,198L780,197L782,198L785,199L785,197L788,198L789,201L789,205L785,208L787,210L784,210L782,212L779,211L778,209ZM782,198L780,197L776,198L775,201L776,205L774,204L771,204L771,201L769,201L769,205L768,210L768,214L768,216L772,220L772,223L774,225L777,227L775,229L772,226L770,223L768,221L767,219L766,217L766,214L767,210L768,207L767,203L766,200L764,197L764,194L764,191L763,189L760,186L759,183L760,178L763,177L766,177L766,179L768,183L769,186L771,184L774,185L776,184L779,187L780,190L782,193L783,196ZM788,198L785,197L785,199L782,198L782,193L780,190L779,187L776,184L774,185L771,184L769,186L768,183L768,179L766,177L765,175L766,172L767,169L770,172L772,175L775,175L777,178L775,180L779,182L782,186L784,190L787,192L788,195ZM764,176L762,178L760,182L760,186L763,189L764,191L764,194L764,197L766,200L767,203L768,207L767,210L766,214L766,211L766,208L765,206L765,202L763,200L762,196L761,191L759,188L758,190L755,193L752,192L752,187L751,184L748,180L746,178L744,175L743,172L745,169L744,167L743,163L746,164L746,161L746,156L748,152L750,150L753,150L755,154L756,157L754,160L755,164L757,163L759,166L761,170L763,171L766,171L765,175ZM782,212L784,210L787,210L785,208L789,205L789,201L788,198L788,195L787,192L784,190L782,186L779,182L775,180L777,178L775,175L772,175L770,172L768,169L771,168L774,167L775,166L780,168L781,171L784,172L782,175L780,178L780,181L783,185L786,189L789,191L791,194L794,201L794,207L792,210L790,212L788,215L785,219L784,216L784,214ZM810,102L810,105L811,107L810,109L808,111L810,113L812,114L810,115L807,116L804,116L804,113L803,111L800,110L802,106L803,104L806,105L808,102ZM809,117L812,115L817,118L818,120L820,124L819,126L815,128L813,124L810,120ZM698,82L703,79L706,77L708,78L711,78L713,80L715,80L719,80L718,77L718,74L721,75L724,75L727,76L729,78L733,79L737,78L739,79L743,80L745,82L750,82L754,81L756,79L760,80L762,80L763,82L763,85L766,86L768,86L772,86L775,88L771,89L769,92L766,93L762,94L761,96L763,98L761,101L759,102L756,102L753,103L751,105L746,104L742,102L739,101L736,102L731,101L728,101L726,99L724,97L718,94L715,94L712,93L709,89L706,86L703,85L700,84ZM750,149L750,153L746,154L746,159L746,164L743,163L744,167L745,169L741,165L740,167L738,165L740,163L740,160L736,159L734,159L733,157L729,155L729,157L731,159L729,162L731,165L733,167L734,170L732,171L729,172L730,175L729,177L725,179L723,183L721,186L719,188L718,191L716,192L714,195L715,200L716,203L715,206L716,212L713,215L712,217L711,220L707,217L706,212L704,209L701,203L700,199L700,197L696,192L694,185L693,180L692,176L691,173L688,175L682,170L682,167L678,164L679,162L685,162L684,159L682,157L681,155L679,153L681,150L684,150L686,146L687,143L689,139L688,137L690,135L687,133L686,131L684,128L689,128L691,127L693,124L697,128L697,131L699,133L699,138L702,140L706,142L705,147L708,148L711,150L715,152L718,152L720,154L726,155L728,154L727,151L728,149L729,152L732,154L735,154L737,151L739,147L742,145L744,146L747,147ZM743,170L744,173L744,175L742,171L740,168L737,168L737,171L735,170L733,167L731,165L729,162L731,159L729,157L729,155L731,156L734,159L736,159L739,159L740,163L738,165L740,167L740,165ZM736,150L738,153L733,153L729,153L730,149L733,149ZM726,150L728,154L726,155L722,154L718,152L715,152L711,150L708,148L705,147L705,144L707,141L710,142L713,144L716,147L718,147L720,149L723,150ZM693,124L691,127L689,128L685,127L686,131L687,133L690,135L688,137L689,139L687,143L686,146L684,150L681,150L679,153L681,155L682,157L684,159L685,162L679,162L678,164L676,164L675,161L672,158L668,159L663,159L660,160L660,156L663,154L662,152L661,149L658,147L657,145L655,143L660,145L662,144L666,144L669,143L668,140L671,138L673,137L674,134L676,131L675,129L677,129L677,127L677,124L677,121L679,120L682,120L684,119L687,120L688,123ZM663,118L666,119L669,118L672,117L672,115L674,116L675,119L678,119L681,118L684,118L682,120L679,120L677,121L677,124L677,127L677,129L675,129L676,131L674,134L674,137L671,137L668,140L669,143L666,144L664,145L660,145L655,143L657,140L656,138L653,135L652,133L651,130L652,128L652,124L654,125L656,123L659,122L659,119L661,117ZM666,119L667,116L666,113L664,111L666,109L669,107L670,109L668,109L671,111L674,112L678,112L680,115L682,115L684,118L681,118L678,119L675,119L675,116L672,115L672,117L670,119L667,119ZM669,103L670,101L674,102L675,99L679,101L684,101L687,101L691,102L688,105L684,106L681,108L678,110L674,112L671,111L668,111L671,110L673,109L675,107L672,105L668,105L670,103ZM625,104L629,102L633,106L637,106L637,103L639,101L643,103L644,105L647,106L650,110L654,112L656,113L659,115L663,116L661,118L659,122L656,123L654,125L652,124L651,121L645,118L640,116L637,116L634,118L631,116L631,113L629,112L627,110L627,107L629,108L629,105L626,104L627,106ZM624,143L622,141L621,137L619,134L616,133L613,129L614,127L614,124L610,119L608,116L607,112L610,113L613,114L615,111L617,114L619,115L620,118L623,118L625,120L629,120L632,120L634,118L636,116L638,116L643,118L649,121L652,124L652,128L651,130L652,133L653,135L654,137L657,140L655,143L657,145L658,147L661,149L662,152L663,154L660,156L660,160L655,159L652,158L649,157L647,153L644,153L641,155L638,154L635,151L632,150L630,147L628,142L624,142ZM590,134L590,130L591,127L589,125L590,123L590,120L594,120L597,120L600,119L604,119L603,121L602,124L602,128L597,131L593,135ZM613,114L611,112L609,111L605,109L604,106L608,106L609,108L610,110L613,111ZM610,119L605,118L601,119L597,120L594,120L591,121L590,123L589,121L585,120L584,122L580,122L578,121L575,120L573,122L571,120L568,120L566,117L564,115L565,113L563,111L566,108L569,108L570,106L575,106L577,104L580,103L584,103L588,106L592,107L595,106L599,105L602,105L604,106L605,109L608,111L608,115L610,119ZM562,104L565,103L567,105L569,106L566,107L564,109L563,107L564,105ZM722,222L722,226L718,228L717,225L716,220L717,214L719,216L720,219ZM791,184L788,183L788,180L791,177L794,179L793,182ZM691,102L691,100L687,95L691,93L691,87L696,88L695,84L697,82L700,84L703,85L706,86L709,89L710,92L715,94L718,94L722,96L726,99L728,101L731,101L736,102L739,101L742,102L746,104L749,104L753,103L756,102L759,102L761,101L763,98L761,96L762,94L765,95L769,92L771,89L774,89L772,86L769,85L766,86L763,85L763,82L762,80L766,81L768,79L766,75L765,72L764,70L767,70L769,70L773,71L776,72L780,75L782,76L784,77L787,80L792,81L796,83L799,86L803,86L807,84L808,87L810,91L810,94L807,93L808,97L810,101L808,100L805,103L803,104L802,106L801,108L797,111L794,113L793,111L794,108L792,107L789,110L786,112L788,116L791,116L794,119L795,117L798,118L801,120L798,121L796,124L796,126L800,128L802,131L805,134L808,137L809,139L809,142L811,143L812,146L812,149L810,153L810,157L809,161L806,165L804,168L801,168L798,168L794,172L792,172L792,176L789,174L785,171L781,171L780,168L777,167L774,167L771,168L768,169L768,173L766,171L763,171L761,170L761,167L757,163L755,164L754,160L756,157L755,154L754,151L751,148L747,148L745,145L742,145L739,147L738,150L734,149L731,148L729,152L728,149L723,150L720,149L718,147L716,147L713,144L710,142L707,141L702,140L699,138L697,134L697,131L697,128L693,124L688,123L687,120L684,119L683,116L681,114L678,112L680,109L684,108L687,106L691,103ZM817,162L817,168L817,170L815,167L814,165L814,161L815,159ZM611,104L613,106L616,104L618,106L619,108L621,109L620,112L619,115L617,114L616,111L613,114L613,111L610,110L609,108L608,106L610,106ZM594,99L597,99L600,100L604,101L608,102L611,104L612,106L608,105L604,106L602,105L599,105L598,101L595,100ZM825,204L823,201L826,201L827,205ZM831,213L832,210L833,212L835,209L835,212L834,216L831,214ZM842,219L843,222L843,227L841,223L841,228L837,227L836,225L835,221L833,223L831,225L831,221L834,218L837,219L840,217L839,214L841,216ZM821,216L817,219L818,217L820,215L821,212L822,208L823,211L822,213ZM825,184L826,188L826,191L825,195L826,198L829,198L833,200L834,203L832,202L830,201L828,200L825,200L824,198L822,195L820,190L820,186L820,183L824,184ZM829,208L832,208L831,211ZM838,206L839,210L837,209L838,212L837,210L835,208L834,204L837,204ZM772,226L774,227L776,229L780,230L781,232L781,235L781,238L783,241L784,244L782,246L779,243L776,240L774,236L773,233L772,231L772,228ZM821,235L818,234L815,234L814,238L812,245L810,246L807,245L804,247L801,247L799,245L798,243L800,244L803,240L807,239L809,236L810,233L812,235L814,232L816,227L817,225L819,226L821,229L824,230L822,232ZM814,230L814,234L810,233ZM844,112L844,116L846,119L847,122L848,125L846,127L842,127L840,131L838,130L836,127L832,128L830,130L827,130L831,132L832,138L829,138L829,135L826,134L824,132L826,128L828,127L829,125L833,124L836,124L835,118L838,120L839,117L839,112L836,108L838,105L842,110ZM840,97L844,100L841,100L841,103L836,101L837,105L834,105L832,102L831,99L834,99L831,95L830,93L835,96L838,97ZM831,131L833,129L836,129L837,132L834,132ZM638,181L641,187L642,189L639,192L637,195L633,196L631,199L627,200L623,201L621,203L619,204L616,202L616,199L615,196L614,193L614,190L615,188L617,187L620,187L624,187L626,188L628,184L630,182ZM589,145L592,145L594,143L596,142L594,138L598,136L602,136L606,139L614,145L619,146L621,146L624,148L626,151L628,153L630,154L630,157L631,159L632,161L634,162L636,167L644,169L646,170L645,177L638,181L630,182L628,184L626,188L624,187L621,187L617,187L615,188L614,190L613,188L611,185L609,182L608,179L606,177L603,173L603,170L601,164L598,162L597,160L596,158L594,154L592,152L590,149L589,146ZM581,125L583,125L586,124L584,126L582,126ZM581,125L584,126L581,127Z"},"monde|continent:Amérique du Nord":{"c":"monde","d":"M222,82L219,80L216,77L217,75L218,73L218,70L219,66L221,65L223,63L221,62L222,59L222,56L222,53L219,54L215,56L215,53L212,52L228,39L239,32L242,32L245,33L248,33L251,32L253,32L257,32L261,31L263,31L265,31L271,31L273,32L277,33L280,33L283,34L286,34L282,35L285,36L290,36L293,36L296,35L300,34L302,34L305,35L308,36L311,36L314,36L317,34L319,35L317,37L320,35L324,33L322,31L324,29L328,28L331,29L329,32L332,32L330,34L334,33L333,35L337,35L340,34L342,32L344,32L347,32L346,35L340,38L337,39L334,39L331,41L326,43L323,44L321,45L317,46L313,48L308,51L306,53L304,56L307,56L306,58L309,60L312,61L314,63L316,64L321,65L322,68L321,70L320,73L322,76L325,75L327,72L328,68L332,65L335,64L338,62L338,58L337,56L341,53L342,51L344,47L348,48L352,47L355,49L359,50L358,52L356,56L359,57L363,56L366,53L368,52L368,54L369,58L370,61L369,62L371,64L375,66L376,69L378,70L377,73L375,75L369,77L365,79L361,79L357,79L354,79L351,79L348,81L345,82L340,86L336,89L338,88L344,84L350,82L353,82L352,85L351,88L351,91L353,92L357,92L361,88L360,90L358,93L352,95L349,96L346,99L345,96L350,93L346,93L344,94L344,88L342,88L339,89L337,92L335,93L329,94L325,94L321,97L317,98L315,98L313,100L309,102L307,103L303,104L303,102L305,100L306,99L307,96L308,93L306,92L305,90L303,88L300,86L296,85L293,85L289,84L286,83L280,82L272,82L264,82L258,82L251,82L244,82L237,82L235,82L228,82ZM332,47L334,46L337,46L333,48ZM357,27L361,25L363,26L359,26ZM339,48L341,48L339,49ZM336,23L332,24L335,22ZM339,20L335,20L339,19ZM344,24L342,24L338,23L334,21L337,20L342,21L344,22L347,22L349,22L352,22L356,22L359,22L355,24L348,24ZM312,18L309,19L311,18ZM377,76L375,78L372,80L375,80L379,82L378,84L379,87L378,89L375,89L377,86L373,89L371,86L369,87L364,86L366,85L368,82L372,78L374,76L376,75ZM337,41L340,43L342,44L340,45L337,44L334,45L330,46L327,45L330,44L332,42L334,40L336,41ZM358,27L360,27L364,27L369,29L374,30L375,33L371,34L375,35L377,36L379,37L382,38L375,41L372,39L369,39L369,41L371,42L372,45L370,47L368,46L364,44L366,46L367,48L362,47L359,46L356,43L354,42L347,43L349,41L352,41L357,40L358,39L362,37L360,34L356,33L354,31L349,32L343,31L340,31L337,31L339,29L336,29L340,26L343,25L348,25L345,26L349,26L354,25L355,27ZM333,24L336,24L339,25L335,26L333,27L330,28L329,25ZM287,21L291,20L296,20L298,20L301,19L297,21L292,22L289,22ZM212,68L214,68L211,71L211,73L210,71L211,68ZM322,18L325,18L329,18L325,19L321,19ZM219,84L215,83L214,81L213,78L215,78L218,79L218,81ZM286,24L292,24L294,25L291,26L285,27L282,28L275,30L272,28L277,26L280,25ZM312,22L316,22L313,23L307,23L302,24L299,24L304,23L296,23L298,21L305,21L309,22L311,21ZM309,26L310,28L311,30L314,31L309,32L305,33L303,33L300,33L296,34L291,34L287,34L286,33L283,31L288,31L290,31L293,31L290,30L286,30L283,30L288,29L286,29L283,29L286,27L288,27L294,26L299,26L303,26L304,28L306,26ZM320,27L322,25L327,25L324,26L324,28L321,29L319,28L316,27ZM310,25L313,25L311,27ZM330,21L328,23L325,23L321,22L324,21L327,21L330,21ZM339,16L343,16L346,16L350,16L353,16L355,17L352,18L348,19L345,19L342,19L340,17ZM348,15L351,15L356,15L359,14L362,15L366,14L370,14L375,14L380,14L384,14L387,14L392,14L395,14L398,14L393,15L389,15L387,16L384,16L380,17L377,17L370,18L372,18L370,19L367,19L363,20L366,20L360,21L356,21L351,21L348,21L345,21L349,20L354,20L350,19L355,18L359,17L363,16L359,16L353,16L351,16L348,15ZM357,36L353,37L355,35L358,35ZM321,32L318,33L314,33L317,32L319,31L321,32ZM355,80L359,80L360,82L357,81ZM353,88L355,90L352,90ZM222,82L228,82L235,82L237,82L244,82L251,82L258,82L264,82L272,82L280,82L285,82L287,84L291,85L296,85L299,84L302,87L305,89L306,91L308,93L307,96L306,99L305,100L303,102L303,104L307,103L309,102L313,101L315,98L317,98L320,97L324,95L329,94L333,94L336,93L339,89L341,87L344,87L343,92L344,95L341,96L338,97L335,98L333,100L332,102L333,105L330,105L327,106L323,107L327,106L324,108L321,108L321,111L318,113L316,116L314,119L315,116L315,112L314,116L313,119L312,124L310,127L307,128L305,129L302,131L298,134L296,136L294,138L293,140L293,143L293,145L294,148L293,153L293,156L291,159L289,158L288,154L287,151L288,148L287,143L283,144L280,141L277,142L273,142L272,144L270,146L266,144L264,144L261,144L258,144L255,147L252,148L250,150L249,154L248,157L246,156L244,153L244,151L243,147L242,145L239,143L236,146L234,144L233,140L231,138L227,137L224,138L219,138L214,136L211,134L208,134L205,134L205,130L203,129L200,128L200,125L200,122L200,118L200,113L201,111L203,106L204,103L205,101L208,98L210,95L212,93L214,89L216,86L217,84L219,85L218,88L221,85ZM89,177L90,179L88,181L87,178L88,176ZM179,58L177,60L174,61L178,58ZM239,32L228,39L212,52L215,53L215,56L219,54L222,53L222,56L222,59L221,62L223,63L221,65L219,66L217,64L219,62L220,58L215,57L212,54L208,53L205,53L202,52L198,51L196,53L192,54L189,55L186,55L192,51L195,50L191,51L187,53L182,55L178,58L174,59L171,59L169,61L164,62L162,63L158,64L154,65L151,66L148,67L144,67L148,66L151,65L155,63L158,63L160,62L165,60L169,59L172,57L174,56L171,56L169,57L165,56L167,54L163,53L165,50L167,48L171,47L173,46L176,46L179,45L183,44L186,42L182,42L177,43L175,40L179,39L185,38L189,39L188,36L187,35L189,34L193,33L197,33L199,32L202,31L209,30L215,29L217,30L221,30L225,30L228,31L231,31L235,31L239,32ZM161,44L164,45L160,45ZM310,178L310,182L309,184L306,184L304,184L303,182L305,183L308,182L307,179ZM309,184L310,182L310,178L313,178L315,179L316,181L319,182L316,183L314,184L311,184L310,186ZM296,154L299,153L296,155ZM299,153L301,154L300,157L300,155ZM297,159L298,162L297,164L296,161ZM423,14L429,14L434,14L437,14L442,14L456,14L466,14L462,15L456,15L447,15L454,15L459,15L462,15L466,15L474,15L479,15L473,16L466,17L470,17L468,17L466,19L463,21L466,22L464,23L466,24L462,24L458,26L460,27L456,27L460,29L457,31L454,29L451,31L456,31L459,31L453,33L448,34L442,35L438,36L435,38L430,39L426,40L423,40L421,42L418,45L415,47L413,50L411,53L408,53L406,51L402,51L400,47L398,44L398,41L397,39L397,37L400,35L404,34L406,32L403,32L400,33L399,31L402,30L406,30L403,29L400,29L402,27L400,25L397,23L394,22L390,21L385,21L381,22L377,20L382,20L385,20L378,19L375,19L382,18L389,17L386,17L394,16L396,16L400,15L405,15L410,15L417,15L421,15L423,15L426,15L422,15ZM205,134L208,134L212,133L214,136L219,138L224,138L227,137L231,137L232,139L234,142L234,145L239,143L242,145L243,147L244,151L244,153L246,156L248,157L246,160L245,162L244,167L243,171L244,175L245,178L246,182L248,183L252,183L256,182L260,180L261,178L261,175L264,173L267,172L269,172L271,174L269,177L268,179L267,184L264,185L260,185L258,185L256,187L258,189L258,191L255,191L253,194L253,197L250,193L247,191L243,193L240,192L236,190L231,188L229,186L228,185L225,184L222,180L221,178L222,176L223,172L223,169L221,164L219,161L218,159L217,158L217,155L215,152L216,150L213,148L213,145L213,143L213,140L212,137L209,138L208,142L210,146L210,148L211,151L212,154L212,157L212,160L213,164L214,166L212,167L211,163L208,161L209,158L208,155L206,153L204,150L207,149L206,145L205,142L205,140L205,137ZM291,218L291,221L289,224L288,221L287,218L285,217L283,219L283,222L281,224L280,221L278,220L275,220L276,217L277,215L278,217L281,218L284,216L286,215L289,216ZM277,215L276,217L275,220L273,218L273,216L271,215L268,214L269,211L271,210L274,211L276,213ZM274,210L272,209L269,209L267,207L265,204L265,202L267,202L268,200L271,199L272,197L274,196L276,195L277,198L276,200L275,203L274,207L274,209ZM277,195L275,196L273,196L271,199L268,200L267,202L264,201L262,199L260,197L261,195L264,193L266,192L269,193L271,192L274,192L276,194ZM260,197L262,199L264,200L264,202L261,202L259,201L259,198ZM253,197L253,194L255,191L258,191L258,189L256,187L258,185L260,185L263,185L262,188L262,192L264,193L261,195L260,197L258,199L255,199ZM263,185L265,183L265,186L264,190L262,192L262,188ZM294,183L297,184L295,186L292,184ZM285,166L287,166L291,168L295,169L297,172L299,173L302,175L304,176L302,178L298,178L294,178L296,176L294,175L293,172L289,171L285,170L283,168L281,170L278,171L279,168L282,167ZM334,211L335,213L333,213Z"},"monde|continent:Amérique du Sud":{"c":"monde","d":"M349,428L353,431L356,433L360,433L357,435L355,434L352,434ZM353,358L353,361L353,364L354,368L354,370L358,375L358,377L360,379L359,384L356,386L351,387L349,387L350,391L350,393L347,394L345,393L345,397L348,397L348,399L346,401L347,404L345,406L344,410L347,412L349,412L350,415L348,417L348,420L346,423L348,425L350,427L347,426L341,426L339,424L339,422L336,422L334,418L335,415L335,411L334,407L334,405L332,403L330,401L328,397L327,393L327,390L327,387L326,382L325,379L326,377L325,375L326,371L325,368L322,362L322,358L321,355L321,352L322,349L324,347L323,344L322,338L324,337L325,333L326,329L329,330L331,332L332,330L335,330L341,336L343,337L347,339L350,341L349,348L352,348L355,349L358,346L358,343L361,344L362,347L360,349L356,353ZM349,428L352,434L355,434L353,436L350,435L347,434L344,433L341,431L336,428L342,431L346,432L346,429ZM315,314L316,316L317,319L319,320L318,324L320,328L322,333L325,333L324,337L322,338L323,344L324,347L322,349L321,352L321,355L322,358L322,362L324,368L326,371L325,375L326,377L325,379L326,382L328,386L327,390L327,393L329,397L330,401L332,403L334,405L334,407L335,411L334,414L335,417L336,422L339,422L339,424L341,426L347,426L349,427L346,428L346,431L342,430L338,428L335,427L333,425L331,422L328,417L328,414L330,412L326,411L327,408L325,403L328,404L327,398L326,401L323,396L322,390L323,388L321,385L319,381L320,376L320,370L320,366L318,360L318,358L317,353L318,349L317,343L316,335L316,327L314,322L313,317ZM365,426L367,424L369,425L372,425L369,427L366,427ZM353,358L358,360L362,362L364,364L366,367L367,370L364,374L360,374L358,372L354,370L354,368L353,364L353,361ZM367,370L366,367L364,364L362,362L359,360L355,358L356,353L358,350L362,347L361,344L360,342L359,339L357,336L355,335L354,332L352,330L348,330L347,325L346,323L347,320L347,316L346,314L344,311L339,309L338,305L338,302L336,299L333,298L330,296L327,296L324,292L324,290L323,286L320,286L316,289L314,290L311,291L309,285L307,287L305,287L304,285L302,283L301,281L299,278L300,275L301,272L302,269L305,267L307,266L310,266L311,256L311,252L309,248L312,246L310,244L315,244L317,246L319,247L322,246L324,245L326,243L328,242L325,241L325,239L325,236L328,236L331,235L334,233L335,231L337,233L338,235L337,240L338,243L339,245L342,244L344,243L348,243L348,241L350,241L353,242L356,242L358,238L360,235L361,237L363,243L364,246L362,249L368,251L368,255L370,252L373,253L378,256L379,258L382,259L387,261L391,261L395,264L399,268L401,269L403,269L405,275L406,277L405,283L404,285L400,290L399,294L397,298L395,300L396,307L396,313L396,315L395,321L393,326L392,329L390,331L387,333L383,334L382,336L379,337L376,340L374,343L374,346L375,351L373,355L371,361L370,363L368,368ZM312,290L316,290L319,288L323,286L323,288L324,292L327,296L330,296L333,298L336,299L338,302L339,305L339,309L345,309L345,313L347,316L347,319L347,322L343,320L341,320L336,321L336,324L335,331L332,330L331,332L329,330L326,329L324,332L320,328L318,324L319,320L317,319L316,316L315,314L316,310L314,307L314,305L315,300L315,297ZM310,266L308,266L305,267L302,269L301,272L300,275L299,278L301,281L302,283L304,285L305,287L307,287L309,285L310,290L312,290L315,296L315,300L315,303L315,306L316,310L315,314L313,317L310,315L304,310L299,306L296,303L295,300L292,295L289,288L286,281L284,276L281,274L279,272L279,267L279,265L282,262L281,265L284,266L285,268L287,264L288,261L291,260L294,256L295,253L295,251L297,252L300,255L301,258L305,258L307,258L309,260L308,264ZM318,245L316,243L310,244L310,246L311,248L309,251L311,254L310,266L309,264L309,260L307,258L305,258L301,258L300,255L297,252L296,250L292,248L289,249L285,245L286,242L288,240L289,238L290,236L290,233L289,230L290,225L289,222L290,219L294,216L296,211L298,209L302,209L304,207L307,205L308,207L305,209L303,212L303,214L302,217L303,218L304,221L304,223L308,224L312,228L315,227L317,228L316,231L316,233L316,236L316,240L317,242ZM335,231L334,233L331,235L328,236L326,235L324,235L325,239L325,241L327,241L326,243L324,245L322,246L319,247L318,245L317,242L316,240L317,238L316,233L316,231L317,228L315,227L312,228L310,225L305,224L304,222L304,219L303,217L303,214L303,212L305,209L308,207L307,210L305,214L306,217L308,214L307,210L311,208L312,206L312,208L316,210L318,211L321,211L325,213L326,211L330,211L333,211L331,212L334,214L335,216L336,219L338,219L336,222L336,224L334,225L333,228ZM346,243L343,244L341,245L338,243L337,240L337,237L338,234L337,232L333,228L334,225L336,224L336,222L338,219L341,223L342,225L344,227L344,231L343,233L343,238L345,240ZM352,242L349,241L348,243L345,240L343,238L342,235L343,232L345,228L348,229L351,228L353,229L352,232L352,235L353,237L352,240ZM295,251L295,253L294,256L291,260L288,261L287,264L286,267L284,266L281,266L282,264L283,260L280,258L280,254L281,251L282,249L283,246L285,245L288,247L292,249L294,250ZM346,323L347,325L348,330L351,331L354,331L355,335L357,336L359,339L358,343L358,346L357,348L352,348L349,348L351,342L347,339L343,337L341,336L335,331L336,326L336,321L341,320L343,320L346,322Z"},"monde|continent:Océanie":{"c":"monde","d":"M974,314L974,316L971,316L973,313ZM884,260L888,262L893,264L895,266L896,268L901,272L899,275L899,277L901,279L902,283L906,285L907,288L905,289L902,288L900,287L898,285L897,283L896,280L892,278L890,279L888,283L886,284L882,283L883,271ZM915,263L916,266L914,264L912,261L911,259L913,261ZM911,271L908,273L904,272L903,270L906,270L908,268L910,270L912,267L914,265L914,268L913,270ZM920,270L922,273L923,275L920,272L920,269ZM946,307L947,303L947,307ZM937,326L938,329L937,331L935,329L933,324L936,324ZM937,285L935,283L936,280L936,283ZM935,286L932,286L934,285ZM927,390L924,392L921,394L918,396L922,392L921,389L924,386L927,384L928,382L929,380L929,375L930,373L932,375L931,378L930,381L932,379L931,382L933,384L936,382L934,386L932,388L928,388ZM900,401L903,400L906,398L909,396L913,393L916,392L914,394L917,393L916,396L914,397L910,400L908,401L905,402L902,403L900,405L895,408L892,410L888,411L885,409L889,406L895,403ZM855,393L853,397L849,400L846,402L845,399L846,397L847,394L849,393L852,393ZM818,365L814,367L812,367L809,370L805,371L801,371L797,372L795,373L791,374L788,372L788,370L790,368L792,365L792,359L794,356L793,353L793,351L794,348L793,345L794,342L795,345L796,340L796,336L798,333L800,329L800,331L801,329L804,328L806,326L808,325L812,324L814,323L817,322L820,321L822,320L823,318L825,316L826,313L828,310L829,313L829,310L832,309L833,307L834,305L837,303L840,301L843,302L844,304L847,305L849,300L852,296L853,295L857,294L856,291L859,292L862,294L864,295L867,294L868,297L865,299L864,302L863,304L865,307L867,309L869,311L871,313L873,314L875,313L877,310L879,305L880,302L881,297L882,293L884,290L885,293L886,297L885,300L886,303L888,302L889,305L888,309L889,312L889,315L888,319L890,321L893,324L893,327L893,331L895,331L894,335L895,337L897,341L896,344L894,348L894,351L893,354L889,359L886,363L884,366L881,368L878,370L876,372L874,375L872,376L870,379L868,381L865,383L863,383L859,385L858,386L855,387L853,385L854,384L849,386L846,385L843,384L844,379L844,376L844,372L842,374L839,375L842,373L843,371L845,370L846,367L843,370L840,371L838,374L838,371L837,368L835,364L832,362L827,363L824,364L820,365Z"},"monde|continent:Antarctique":{"c":"monde","d":"M417,481L420,481L423,481L425,482L427,483L425,484L422,484L419,484L416,484L412,484L409,484L413,483L415,482ZM389,483L393,484L396,484L400,483L396,484L392,484L390,484ZM365,471L369,471L367,468L369,466L371,468L374,470L376,471L374,473L370,473L366,473L364,472ZM315,472L318,472L321,472L323,472L327,473L323,473L321,473L319,473L316,473ZM282,475L287,475L284,475ZM273,475L276,475L280,475L276,475ZM222,482L226,481L228,482L232,483L229,483L226,482ZM210,488L210,488L206,487L210,487L215,487L222,486L224,487L227,487L232,487L236,487L243,487L247,487L254,487L258,487L262,487L267,487L260,487L255,487L248,486L244,485L239,484L243,484L246,484L249,485L252,484L255,484L251,483L248,483L244,482L241,482L237,482L232,481L227,480L230,480L233,480L235,480L238,480L240,480L244,480L247,479L245,478L248,478L250,477L254,477L258,477L261,476L264,476L266,476L269,476L271,476L276,476L279,476L281,476L284,476L286,476L289,476L292,475L295,476L297,475L301,476L304,476L306,477L309,477L312,477L314,477L319,477L321,477L324,477L321,476L318,476L316,474L314,473L318,474L320,473L322,474L325,474L329,475L333,474L337,474L339,474L342,474L344,474L348,475L351,475L353,475L355,475L359,475L361,475L365,475L367,475L370,474L374,474L378,473L377,471L375,469L373,467L373,465L371,463L373,461L375,460L377,458L379,457L382,456L384,455L387,455L385,457L383,457L380,458L379,460L380,461L378,462L376,464L379,466L382,467L384,469L387,470L389,472L392,474L388,476L385,478L381,478L378,479L375,479L372,479L370,479L367,479L370,480L373,480L370,481L371,483L374,483L377,484L381,484L383,484L387,484L391,485L395,485L398,485L401,485L404,486L409,486L411,485L415,485L417,485L422,485L426,485L429,485L432,485L436,485L440,484L443,484L446,484L450,484L452,484L450,483L447,482L443,483L440,483L442,481L445,481L449,480L452,479L455,479L458,479L461,479L465,478L469,477L472,476L474,474L478,473L480,471L483,471L487,472L489,470L492,471L494,471L497,471L500,472L503,471L508,470L512,469L514,468L518,469L520,470L523,469L527,469L529,469L534,468L538,469L540,469L543,470L548,469L552,469L556,468L559,468L562,466L565,466L567,467L570,468L574,468L576,467L579,466L583,465L586,464L590,464L593,463L597,463L600,461L603,460L607,460L610,461L612,463L615,464L618,465L622,464L625,464L628,465L630,467L627,468L625,470L623,472L626,473L628,472L631,471L634,470L637,468L640,468L644,468L647,466L651,465L655,464L658,463L661,463L665,463L669,461L671,463L674,463L678,463L681,463L684,463L688,463L692,463L695,461L699,460L702,461L704,463L709,462L711,462L713,462L717,461L720,461L723,462L726,463L730,463L732,463L736,462L739,462L742,462L745,462L748,462L751,462L755,461L759,461L762,459L761,462L765,463L767,463L772,462L776,462L778,463L780,466L784,466L787,467L789,466L792,467L795,468L797,470L800,470L804,470L808,470L810,471L807,473L805,474L801,475L798,475L793,476L789,477L785,478L782,479L781,481L784,481L780,482L777,482L774,482L771,483L768,484L771,485L774,486L778,486L782,487L788,487L791,487L794,487L790,488L500,488L210,488Z"},"monde|ocean:océan Atlantique":{"c":"monde","x":419.7,"y":195.3},"monde|ocean:océan Pacifique":{"c":"monde","x":118.9,"y":250},"monde|ocean:océan Indien":{"c":"monde","x":706.2,"y":322.6},"monde|ocean:océan Arctique":{"c":"monde","x":500,"y":13.4},"monde|ocean:océan Austral":{"c":"monde","x":620.6,"y":451.8},"monde|fleuve:le Nil":{"c":"monde","l":"M586,163L586,165L586,166L586,167L585,168L584,168L583,169L582,170L582,171L582,172M586,163L586,162L586,161L585,160L585,159L584,158L585,157L585,156L584,156L583,156L582,155L582,154L581,153L580,152L580,151L579,150L579,149L579,148L579,147L579,146L580,145L580,144L580,143L579,142M589,183L589,182L589,180L588,179L587,179L587,180L586,181L585,181L585,182L584,183L584,184L583,185L582,184L582,183L581,182L581,181L581,180L580,179L581,178L581,177L580,176L580,175L581,174L581,173L582,172M589,183L589,183M590,183L589,183M587,193L587,192L587,191L588,190L589,189L590,189L590,188L590,187L590,186L590,184L590,183L589,183"},"monde|fleuve:l'Amazone":{"c":"monde","l":"M352,258L353,258M357,256L356,256L355,257L353,257L353,258L352,259L351,258L350,258L349,257L348,257L347,258L346,259L345,259L344,259L343,260L342,260L342,262L341,262L340,262L339,262L337,261L336,262L335,262L335,263L334,263L333,264L332,264L331,264L330,264L329,265L328,264L327,264L326,264L325,263L324,262L323,261L323,260L322,260L321,259L320,259L319,259L319,260L318,260L316,260L315,261L314,262L313,262L312,262L311,263L311,264L311,265L310,266L310,265L309,265L308,264L307,265L306,264L305,264L305,263L304,263L302,263L301,263L301,264L301,265L300,266M353,258L353,257L354,257"},"monde|fleuve:le Mississippi":{"c":"monde","l":"M283,87L283,87M284,87L284,87M283,87L284,87M284,87L285,88L285,89L284,89L283,90L282,90L282,91L281,92L282,93L283,94L283,95L284,96L285,97L285,98L285,99L284,100L284,101L285,102L285,103L285,104L284,105L283,105L282,105L282,107L281,107L280,108L280,109L279,110L280,111L280,112L280,113L281,113L281,114M282,88L282,87L283,87M281,114L280,114L280,115L280,116L281,117L281,118L281,119L281,120L280,121L279,122L278,123L277,124L277,125L276,126L275,126L275,127L274,128M274,128L274,128M274,128L273,129L272,130L272,131L272,132L271,133L271,134L271,135L270,136L269,137L268,138L268,139L268,140L268,141L269,142L270,142L271,143L271,144L271,145L271,146M272,145L272,145M272,146L272,145"},"monde|fleuve:le Yangzi Jiang":{"c":"monde","l":"M788,144L788,144L789,144M766,147L767,147L768,147L769,147L770,146L771,147L771,146L772,145L772,144L773,144L774,143L775,142L775,141L775,140L776,139L777,139L778,139L779,139L780,139L781,140L782,140L783,141L785,142L786,142L786,143L787,144L788,144M801,135L800,135L799,136L799,137L799,138L799,139L799,140L798,140L797,141L797,142L797,143L795,144L794,143L794,142L793,142L792,141L791,141L790,141M796,144L796,143M789,144L789,143L790,143L790,142L790,141"},"monde|fleuve:le Congo":{"c":"monde","l":"M572,280L573,280L573,279L573,278L573,277L573,276L573,275L573,274L573,273L573,272L573,271M566,247L565,246L564,245L563,244L562,243L561,242L560,242L559,242L558,243L556,243L555,243L554,243L553,244L552,244L551,245L551,246L550,247L550,248L550,249L549,250L549,251L548,252L547,253L547,254L546,255L545,256L545,257L544,258L544,259L544,260L544,261L544,262L544,263L543,264L542,265L542,266L541,267L540,268L539,268L538,268L538,269L537,270L537,271L536,271"},"monde|fleuve:le Gange":{"c":"monde","l":"M702,140L703,141L702,141L701,142L700,142L699,143L699,144L700,145L700,146L700,147L701,148L701,149L702,150L703,150L704,151L705,151L705,152L706,153L707,154L708,155L709,156L710,156L711,157L711,158L712,158L713,159L714,159L715,159L716,159L717,158L718,158L719,157L720,157L721,158L722,158L723,158L724,159L724,158L725,159L726,159L727,159L728,159L729,160L729,161L730,162L731,162L732,163M729,161L729,161L730,162L730,163L730,164L731,165L731,166L732,167M730,162L731,163L732,164L732,165L733,166L733,167L734,168M732,163L732,163M732,163L734,164M732,163L733,164L734,165L734,166L735,167L736,168L736,169M735,165L736,166M736,166L736,166M736,166L737,167L737,168M732,167L732,167L733,168L734,169L734,170M732,167L732,168L731,169L731,170M732,167L732,167M734,168L734,169L735,170M734,168L734,168M735,169L734,168"},"monde|fleuve:la Volga":{"c":"monde","l":"M580,58L581,58M587,59L586,59L585,59L584,59M580,60L580,59M579,61L578,61L577,61M592,61L591,60L590,59M596,63L597,63L598,62L599,62L600,63L601,63M605,64L606,65L605,66L605,67L605,68L606,69L607,70L608,70L609,70M606,71L606,72L606,73L605,74M602,79L602,78L603,77L602,76L602,75L603,75L604,75M580,59L580,58M584,59L583,58L582,58L581,58M587,59L588,59L589,59L590,59M569,60L569,61L570,61L571,61L572,62L573,62L574,62L575,62L575,61L577,61M579,61L579,60L580,60M592,61L593,62L594,62L595,63L596,63M601,63L602,63L603,63L604,64L605,64M609,70L608,71L607,70L606,71M605,74L604,74L604,75M602,79L602,80L602,81L602,82L601,83L602,84L603,84L604,84L605,85L606,86L607,86L607,87L608,88L609,88L610,89M610,89L611,89L612,90L613,91M610,89L611,90L611,91L610,92"},"monde|fleuve:le Danube":{"c":"monde","l":"M539,85L540,86L541,86L542,86L543,86L544,87L543,88L544,89L544,90L544,91L544,92L544,93L545,94L546,94L547,94L548,95L549,95L550,95L551,95L552,95L553,96L554,97L554,98L555,98M555,98L555,98M555,98L556,98L557,98L558,98L559,98L560,98L561,98L562,97L564,97L565,97L566,96L566,95L565,94L565,93L566,93L567,94"},"monde|zone:les Alpes":{"c":"monde","d":"M535,90L534,90L533,90L532,90L528,91L527,92L522,92L520,91L519,92L518,92L517,94L517,95L518,97L517,98L516,98L515,98L513,98L513,97L512,96L512,95L512,94L513,93L513,92L515,90L516,89L517,88L518,87L520,87L521,87L525,85L527,85L534,85L536,85L537,85L537,87L536,87L535,89Z"},"monde|zone:les Andes":{"c":"monde","d":"M316,211L317,212L321,212L322,213L314,214L313,215L308,220L307,222L305,223L305,226L300,235L300,237L299,240L299,241L291,248L289,255L290,267L295,273L296,283L300,288L303,291L305,293L307,294L308,295L311,297L315,300L317,301L322,306L326,312L328,313L331,315L331,316L333,322L333,323L333,332L333,334L333,340L333,344L331,348L333,352L330,355L330,360L329,362L329,364L327,366L328,371L328,376L329,377L330,378L330,386L331,396L332,400L335,404L335,408L337,419L339,423L341,426L344,428L345,428L345,429L345,430L345,431L344,431L342,430L343,430L344,429L343,429L342,430L341,430L340,429L342,428L343,428L341,428L340,428L340,429L339,429L339,428L338,428L337,427L339,426L340,426L339,425L338,425L339,425L338,426L337,426L336,425L336,424L334,422L335,423L335,422L334,422L333,420L333,419L334,419L333,419L332,418L333,419L332,418L331,416L330,415L332,415L333,415L332,414L331,415L330,414L330,413L329,411L329,409L330,410L329,409L329,407L330,407L329,407L329,406L330,405L329,404L328,403L328,400L327,398L327,397L328,398L327,396L327,395L326,395L326,393L324,384L324,380L323,375L322,373L321,369L320,368L320,366L320,365L319,363L319,362L319,361L318,359L318,357L318,355L318,348L318,343L317,342L317,340L316,338L316,337L316,335L315,334L315,333L316,332L316,330L316,329L316,328L315,325L315,323L314,322L314,321L314,318L313,317L312,315L310,313L308,312L307,311L306,310L304,310L302,308L296,303L296,302L295,300L295,299L295,298L294,297L293,296L293,295L292,294L292,293L291,292L290,290L288,285L287,284L287,282L286,281L286,279L283,272L282,267L282,262L283,261L283,260L283,259L283,258L283,259L282,260L281,259L281,257L281,252L282,251L287,245L289,240L289,238L290,237L290,236L290,235L292,230L292,226L292,221L292,220L293,218L294,220L295,222L296,222L299,218L301,216L300,214L300,212L300,209L304,209L305,209L306,210L306,212L306,213L305,214L305,215L306,216L307,217L308,216L308,214L308,213L307,212L307,211L310,209L311,209L313,208L315,209ZM349,431L356,433L357,433L359,434L358,434L356,434L354,434L353,434L352,434L350,434L349,434L347,433L345,433L347,433L348,433L347,432L346,432L346,431L347,432L348,432L349,432L350,433L348,432L347,431ZM350,434L352,434L353,434ZM210,12L500,12L790,12L841,36L862,49L883,62L902,78L920,94L936,112L950,130L962,149L972,169L980,189L985,209L989,229L990,250L989,271L985,291L980,311L972,331L962,351L950,370L936,388L920,406L902,422L883,438L862,451L841,464L790,488L500,488L210,488L159,464L138,451L117,438L98,422L80,406L64,388L50,370L38,351L28,331L20,311L15,291L11,271L10,250L11,229L15,209L20,189L28,169L38,149L50,130L64,112L80,94L98,78L117,62L138,49L159,36L210,12ZM344,432L343,432L345,431L346,432L345,432ZM342,432L341,431L340,430L341,430L342,430L343,431ZM328,404L330,404L329,405ZM282,261L282,260L282,261ZM354,434L355,434L356,435L355,435L354,435Z"},"monde|zone:l'Atlas":{"c":"monde","d":"M526,120L526,122L525,123L525,125L525,127L525,129L523,129L522,129L520,128L519,128L518,126L516,126L514,127L512,127L510,128L508,129L507,130L505,130L503,132L502,133L499,134L498,136L496,137L494,138L493,138L491,139L490,139L488,140L487,141L486,142L484,143L482,144L480,146L478,147L476,147L474,148L473,148L472,148L473,146L474,145L475,143L476,142L478,141L476,141L475,140L475,139L476,136L477,135L478,135L479,134L480,133L482,132L482,131L483,129L484,129L486,128L485,126L485,125L485,123L486,123L487,124L488,125L489,125L491,125L492,125L493,125L494,126L496,125L497,125L498,124L499,123L500,123L501,122L502,122L503,121L505,121L506,121L508,120L509,120L512,120L513,120L514,120L515,120L517,120L518,119L519,120L521,120L522,119L524,118L525,119L525,120Z"},"monde|zone:l'Himalaya":{"c":"monde","d":"M717,145L723,146L725,145L736,146L738,146L740,146L741,145L742,145L743,144L744,144L743,145L743,147L744,148L745,149L744,150L743,152L742,152L737,153L731,153L730,153L729,152L728,153L727,153L724,153L720,152L718,151L716,151L715,150L712,149L710,148L702,143L696,139L691,135L690,134L690,133L690,131L692,130L694,130L695,131L716,145Z"},"monde|zone:les Rocheuses":{"c":"monde","d":"M244,54L245,55L245,57L245,58L242,61L243,65L243,67L244,69L244,71L246,72L246,73L245,76L244,80L243,87L245,87L247,88L246,91L250,92L251,95L250,98L251,101L249,105L249,108L247,111L246,115L245,118L243,121L241,123L239,125L237,125L236,125L235,123L236,122L237,119L234,119L234,118L235,116L238,115L239,113L237,113L236,112L232,113L230,115L227,117L224,118L223,117L224,116L226,114L229,112L232,108L232,106L232,105L232,104L231,102L228,100L227,99L226,98L227,96L229,94L230,93L230,91L230,89L232,87L233,86L234,85L235,84L236,83L237,80L236,79L237,77L237,74L235,71L236,69L236,66L236,64L236,63L236,61L236,59L236,57L236,56L237,55L238,54L239,54L241,55L243,54Z"},"monde|zone:le Sahara":{"c":"monde","d":"M546,144L547,144L549,144L551,143L556,142L560,142L566,142L568,142L579,142L581,141L582,141L583,142L582,144L583,145L583,146L584,147L585,149L586,150L587,151L587,152L588,154L589,156L590,157L591,159L592,162L592,163L593,164L593,165L593,166L593,167L594,168L595,169L597,170L597,172L598,173L598,174L598,175L598,177L599,178L599,181L599,182L600,183L600,185L602,191L603,195L602,197L602,199L601,201L600,199L599,197L599,196L598,194L597,195L596,198L595,203L592,205L591,206L590,208L591,212L591,213L590,214L588,215L585,215L583,215L581,215L580,216L579,216L575,214L573,214L571,212L570,213L569,213L566,213L565,213L563,212L561,213L560,213L559,212L558,211L556,211L557,212L554,214L553,213L554,211L554,209L551,209L549,208L546,208L548,211L549,212L548,213L546,211L546,210L544,208L542,209L542,212L543,213L541,213L540,214L539,213L538,210L537,207L536,205L534,203L531,203L530,203L527,202L523,199L521,199L516,199L514,199L513,199L509,199L507,199L502,199L499,199L495,198L493,196L492,195L490,196L491,193L493,193L494,191L493,191L492,190L494,189L496,189L499,189L498,188L497,188L494,188L492,189L490,190L489,191L487,193L487,195L487,196L480,195L478,194L477,195L471,195L468,196L466,196L465,196L463,196L456,193L456,192L456,190L456,188L457,187L457,186L457,184L457,182L457,181L456,180L457,178L457,177L457,175L456,174L457,169L461,161L461,160L462,158L462,157L465,154L468,150L472,149L478,147L480,146L486,142L493,139L494,139L506,132L514,127L520,128L522,129L525,132L527,133L529,135L531,137L538,140Z"},"monde|zone:le désert de Gobi":{"c":"monde","d":"M775,96L776,97L777,100L777,101L777,102L770,103L769,103L768,104L767,106L767,107L757,106L757,107L755,109L755,111L755,112L755,115L755,116L753,117L752,117L750,116L749,115L748,115L746,115L745,114L744,113L742,112L741,111L740,111L739,111L737,110L734,110L731,109L730,109L728,108L727,107L726,106L726,105L725,103L725,100L725,99L724,98L723,95L725,95L734,96L736,96L739,95L743,93L752,93L754,92L759,86L760,86L762,86L765,86L770,87L771,88Z"},"monde|zone:le désert d'Atacama":{"c":"monde","d":"M315,317L317,322L318,324L321,331L321,332L322,333L323,336L322,337L321,338L321,339L321,342L321,344L320,346L320,348L320,349L321,350L319,348L318,348L317,347L317,346L317,345L317,343L317,342L317,340L316,338L316,337L316,336L315,334L315,333L316,332L316,327L315,325L315,323L314,322L314,318L313,317L314,316L315,316Z"},"monde|zone:la forêt d'Amazonie":{"c":"monde","d":"M337,237L337,239L337,241L338,243L340,245L343,244L344,243L347,243L347,241L348,241L351,240L352,242L356,242L357,241L358,238L359,235L360,234L361,235L361,237L361,238L362,240L362,241L362,242L363,243L364,244L364,245L364,246L363,247L362,248L362,249L361,250L360,251L359,253L359,254L359,255L357,256L358,256L359,255L360,254L361,254L362,255L362,256L363,257L364,257L365,257L365,258L365,259L366,257L367,255L368,255L368,254L369,253L370,253L370,256L369,260L370,266L373,269L375,273L373,284L373,294L374,305L372,308L371,311L368,312L362,313L361,317L358,317L356,315L355,314L354,308L355,303L354,301L353,300L348,301L346,302L345,303L343,304L341,308L342,311L343,315L339,314L337,315L336,315L334,320L333,321L333,322L331,323L328,321L327,320L324,317L323,313L320,311L319,309L313,303L311,302L308,300L302,296L301,295L294,286L288,275L287,268L287,267L286,266L286,264L286,262L287,254L290,247L293,245L296,241L297,241L299,241L304,243L308,243L310,242L314,242L316,240L317,241L318,245L319,247L321,247L322,247L325,244L327,242L327,241L326,241L326,239L325,238L325,236L324,234L326,235L326,236L328,236L330,235L332,235L335,233L338,234L338,236ZM366,250L365,251L365,250ZM365,251L366,251L367,251L368,251L368,252L368,254L367,254L367,256L366,256L365,256L363,256L362,256L362,255L362,253L362,252L362,251L363,250ZM361,252L360,254L359,255L359,253L360,252ZM362,250L361,251L362,250ZM364,250L363,250L364,249Z"},"monde|zone:la forêt du bassin du Congo":{"c":"monde","d":"M578,231L582,234L584,237L584,240L583,243L581,248L578,254L577,256L577,261L578,266L573,273L570,280L566,288L561,292L560,293L556,293L553,293L551,293L549,291L548,289L547,286L544,279L543,278L541,278L539,278L537,275L536,275L534,273L534,272L535,272L534,272L533,270L533,269L535,268L537,267L540,265L541,262L539,261L538,258L539,254L539,247L538,242L534,241L533,238L537,233L540,228L543,227L547,229L552,227L557,227L558,222L559,219L562,215L569,218L571,220L573,225Z"},"monde|zone:la forêt d'Indonésie":{"c":"monde","d":"M884,260L883,271L882,283L880,280L877,280L876,281L873,281L874,278L876,277L876,273L875,270L870,267L867,266L864,263L863,265L862,265L861,264L861,262L859,260L862,259L864,259L860,258L859,256L856,255L855,253L859,253L860,251L865,253L865,254L866,260L868,262L871,258L874,256L876,256L879,258L881,259ZM838,283L838,284L836,287L834,288L834,286L835,284ZM864,275L864,273L865,271L865,270L866,271L866,273ZM821,235L819,238L821,242L821,243L824,247L821,247L820,250L820,253L817,255L817,259L816,265L815,263L812,265L811,263L809,263L808,261L805,263L804,261L802,261L800,261L800,256L798,255L797,252L797,248L797,245L798,243L799,245L801,247L803,246L804,247L806,245L807,245L810,246L812,245L813,240L814,238L815,234L818,234ZM852,260L855,261L856,264L854,263L851,262L850,263L848,262L849,260ZM845,264L843,263L843,262L845,261L846,263ZM848,242L848,244L850,244L850,246L850,249L849,249L848,251L849,253L848,251L847,246L847,243ZM835,247L838,247L840,244L839,248L837,249L834,248L830,249L827,249L827,252L829,255L831,254L836,252L836,254L834,253L833,256L831,257L833,262L833,263L835,267L835,270L833,271L832,269L834,266L831,268L830,267L831,265L829,263L829,260L827,261L827,265L827,270L825,271L824,270L825,266L825,263L824,263L823,260L824,258L825,255L826,249L827,248L829,245L831,246ZM825,288L822,285L824,284L826,285L826,286L826,287ZM829,281L830,281L833,280L832,282L828,283L825,282L825,281L827,280ZM820,281L822,280L823,282L819,283L817,283L816,283L817,281L819,281L819,280ZM794,274L795,275L800,275L801,274L805,275L806,278L810,278L813,281L810,282L807,281L805,281L802,280L800,280L797,278L795,278L793,278L789,277L788,275L786,275L788,272L791,272L793,273ZM784,254L785,257L785,259L787,259L789,261L788,266L787,271L784,272L782,268L779,265L778,263L776,260L775,258L773,252L770,249L769,246L768,243L766,241L764,238L762,236L759,232L759,230L761,230L765,231L767,234L770,237L771,238L774,242L777,242L779,245L781,248L783,250L782,253L783,254Z"},"monde|zone:l'Antarctique":{"c":"monde","d":"M417,481L420,481L423,481L425,482L426,482L427,483L425,484L422,484L419,484L416,484L412,484L409,484L413,483L414,483L415,482L417,481ZM389,483L393,484L396,484L397,483L400,483L396,484L392,484L390,484ZM365,471L366,471L369,471L368,469L367,468L369,466L370,467L371,468L373,469L374,470L375,470L376,471L376,472L374,473L372,473L370,473L368,473L366,473L365,472ZM315,472L318,472L321,472L323,472L325,472L327,473L325,473L323,473L321,473L319,473L316,473ZM282,475L284,475L287,475L288,475L287,476L284,475ZM273,475L276,475L280,475L279,475L276,475ZM222,482L226,481L228,482L230,482L232,483L229,483L226,482L224,482ZM210,488L210,488L206,487L210,487L212,487L215,487L217,487L222,486L223,487L227,487L232,487L236,487L243,487L247,487L254,487L258,487L262,487L267,487L260,487L255,487L253,487L248,486L247,485L244,485L242,485L239,484L243,484L246,484L249,485L252,484L254,484L251,483L248,483L244,482L241,482L237,482L235,482L232,481L230,481L227,480L228,480L230,480L233,480L235,480L238,480L240,480L242,480L244,480L245,479L247,479L246,479L245,478L246,477L248,478L250,477L252,477L254,477L256,477L258,477L259,476L261,476L263,476L264,476L266,476L269,476L271,476L273,476L276,476L279,476L281,476L284,476L286,476L289,476L290,476L292,475L295,476L296,476L297,475L299,475L301,476L302,477L304,476L306,477L309,477L312,477L314,477L316,477L319,477L321,477L324,477L322,476L321,476L318,476L317,475L316,474L314,473L315,473L318,474L320,473L322,474L325,474L326,475L329,475L331,475L333,474L335,474L337,474L339,474L340,473L342,474L344,474L346,474L348,475L351,475L353,475L355,475L356,475L359,475L361,475L363,475L365,475L367,475L369,475L370,474L372,474L374,474L377,474L378,473L379,472L378,472L377,471L376,470L375,469L374,469L373,467L373,466L372,464L371,463L372,462L373,461L374,460L375,460L376,458L377,458L379,458L379,457L381,457L382,456L383,456L384,455L385,455L387,455L385,457L383,457L381,457L380,458L379,458L379,460L380,461L379,462L378,462L376,463L376,464L377,465L379,466L380,467L382,467L384,468L384,469L385,469L387,470L388,471L389,472L390,473L392,474L391,476L388,476L387,477L385,478L383,478L381,478L379,479L378,479L375,479L372,479L370,479L367,479L368,480L370,480L373,480L374,481L373,481L370,481L367,481L368,482L370,483L374,483L377,484L381,484L383,484L387,484L391,485L395,485L398,485L401,485L403,486L404,486L406,486L409,486L411,485L415,485L417,485L422,485L426,485L429,485L432,485L436,485L440,484L443,484L446,484L450,484L452,484L451,483L450,482L447,482L443,483L440,483L439,481L442,481L445,481L447,480L449,480L450,479L452,479L455,479L456,479L458,479L461,479L463,478L465,478L467,478L469,477L471,477L472,476L471,475L472,474L474,474L476,473L478,473L479,472L480,471L481,471L483,471L484,472L487,472L487,470L489,470L492,471L494,471L497,471L499,471L500,472L502,471L503,471L506,470L508,470L509,470L512,469L513,469L514,468L516,469L518,469L519,469L520,470L522,470L523,469L525,469L527,469L529,469L531,468L534,468L536,468L538,469L540,469L541,470L543,470L546,469L548,469L550,469L552,469L554,469L556,468L557,468L559,468L561,467L562,466L564,466L565,466L567,467L569,467L570,468L572,468L574,468L575,467L576,467L579,466L581,466L583,465L585,465L586,464L588,464L590,464L592,463L593,463L595,463L597,463L598,462L600,461L601,461L603,460L605,460L607,460L609,461L610,461L611,463L612,463L614,464L615,464L616,465L618,465L619,464L622,464L623,464L625,464L626,464L628,465L630,465L630,467L629,468L627,468L625,469L627,470L626,471L624,471L623,472L624,472L626,473L628,472L630,472L631,471L632,470L634,470L635,469L637,468L638,468L640,468L642,468L644,468L646,467L647,466L649,465L651,465L653,465L655,464L656,463L658,463L659,463L661,463L663,463L665,463L667,463L669,461L669,463L671,463L672,463L674,463L676,463L678,463L679,463L681,463L682,464L684,463L686,463L688,463L690,463L692,463L693,462L695,461L699,460L700,460L701,461L703,463L704,463L706,463L709,462L711,462L713,462L715,461L717,461L719,460L720,461L721,462L723,462L726,463L728,463L730,463L732,463L734,462L736,462L738,462L739,462L742,462L743,462L745,462L746,462L748,462L751,462L753,461L755,461L757,461L759,461L761,460L762,459L762,461L761,462L762,463L765,463L767,463L769,462L772,462L773,462L776,462L778,463L777,464L778,465L780,466L782,466L784,466L785,466L787,467L789,466L791,467L792,467L794,468L795,468L796,469L798,470L800,470L802,470L804,470L806,470L808,470L809,471L810,471L809,472L807,473L805,474L803,474L801,475L798,475L796,476L793,476L791,477L789,477L787,478L785,478L784,479L782,479L781,480L781,481L784,481L780,482L777,482L774,482L771,483L770,483L768,484L767,484L768,484L769,485L771,485L772,486L774,486L778,486L782,487L783,487L788,487L791,487L794,487L790,488L500,488L210,488Z"},"monde|ville:Tokyo":{"c":"monde","x":845.8,"y":123.7},"monde|ville:Delhi":{"c":"monde","x":697.8,"y":147.2},"monde|ville:Shanghai":{"c":"monde","x":807.5,"y":138.5},"monde|ville:São Paulo":{"c":"monde","x":378.1,"y":335.1},"monde|ville:Mexico":{"c":"monde","x":237.5,"y":179.5},"monde|ville:Le Caire":{"c":"monde","x":579.6,"y":142.5},"monde|ville:Lagos":{"c":"monde","x":509.2,"y":226.4},"monde|ville:New York":{"c":"monde","x":322.3,"y":107.5},"monde|ville:Sydney":{"c":"monde","x":877.8,"y":370.3},"monde|ville:Bombay":{"c":"monde","x":693.2,"y":180.7},"monde|ville:Dacca":{"c":"monde","x":736.1,"y":164.3},"monde|ville:Kinshasa":{"c":"monde","x":541.6,"y":265.9},"monde|ville:Moscou":{"c":"monde","x":580.3,"y":63.7},"monde|ville:Londres":{"c":"monde","x":499.7,"y":75.3},"monde|ville:Paris":{"c":"monde","x":505.3,"y":82.8},"monde|ville:Pékin":{"c":"monde","x":781,"y":110.1},"monde|ville:Los Angeles":{"c":"monde","x":204.8,"y":129.1},"monde|ville:Buenos Aires":{"c":"monde","x":354.6,"y":372.8},"monde|ville:Johannesburg":{"c":"monde","x":572.5,"y":344.3},"monde|ville:Rio de Janeiro":{"c":"monde","x":386.9,"y":332.8},"monde|ligne:l'équateur":{"c":"monde","l":"M10,250L13,250L15,250L18,250L21,250L24,250L26,250L29,250L32,250L35,250L37,250L40,250L43,250L45,250L48,250L51,250L54,250L56,250L59,250L62,250L64,250L67,250L70,250L73,250L75,250L78,250L81,250L84,250L86,250L89,250L92,250L94,250L97,250L100,250L103,250L105,250L108,250L111,250L113,250L116,250L119,250L122,250L124,250L127,250L130,250L133,250L135,250L138,250L141,250L143,250L146,250L149,250L152,250L154,250L157,250L160,250L162,250L165,250L168,250L171,250L173,250L176,250L179,250L182,250L184,250L187,250L190,250L192,250L195,250L198,250L201,250L203,250L206,250L209,250L211,250L214,250L217,250L220,250L222,250L225,250L228,250L231,250L233,250L236,250L239,250L241,250L244,250L247,250L250,250L252,250L255,250L258,250L260,250L263,250L266,250L269,250L271,250L274,250L277,250L280,250L282,250L285,250L288,250L290,250L293,250L296,250L299,250L301,250L304,250L307,250L309,250L312,250L315,250L318,250L320,250L323,250L326,250L329,250L331,250L334,250L337,250L339,250L342,250L345,250L348,250L350,250L353,250L356,250L358,250L361,250L364,250L367,250L369,250L372,250L375,250L378,250L380,250L383,250L386,250L388,250L391,250L394,250L397,250L399,250L402,250L405,250L407,250L410,250L413,250L416,250L418,250L421,250L424,250L427,250L429,250L432,250L435,250L437,250L440,250L443,250L446,250L448,250L451,250L454,250L456,250L459,250L462,250L465,250L467,250L470,250L473,250L476,250L478,250L481,250L484,250L486,250L489,250L492,250L495,250L497,250L500,250L503,250L505,250L508,250L511,250L514,250L516,250L519,250L522,250L525,250L527,250L530,250L533,250L535,250L538,250L541,250L544,250L546,250L549,250L552,250L554,250L557,250L560,250L563,250L565,250L568,250L571,250L574,250L576,250L579,250L582,250L584,250L587,250L590,250L593,250L595,250L598,250L601,250L603,250L606,250L609,250L612,250L614,250L617,250L620,250L623,250L625,250L628,250L631,250L633,250L636,250L639,250L642,250L644,250L647,250L650,250L652,250L655,250L658,250L661,250L663,250L666,250L669,250L672,250L674,250L677,250L680,250L682,250L685,250L688,250L691,250L693,250L696,250L699,250L701,250L704,250L707,250L710,250L712,250L715,250L718,250L721,250L723,250L726,250L729,250L731,250L734,250L737,250L740,250L742,250L745,250L748,250L750,250L753,250L756,250L759,250L761,250L764,250L767,250L770,250L772,250L775,250L778,250L780,250L783,250L786,250L789,250L791,250L794,250L797,250L799,250L802,250L805,250L808,250L810,250L813,250L816,250L819,250L821,250L824,250L827,250L829,250L832,250L835,250L838,250L840,250L843,250L846,250L848,250L851,250L854,250L857,250L859,250L862,250L865,250L868,250L870,250L873,250L876,250L878,250L881,250L884,250L887,250L889,250L892,250L895,250L897,250L900,250L903,250L906,250L908,250L911,250L914,250L917,250L919,250L922,250L925,250L927,250L930,250L933,250L936,250L938,250L941,250L944,250L946,250L949,250L952,250L955,250L957,250L960,250L963,250L966,250L968,250L971,250L974,250L976,250L979,250L982,250L985,250L987,250L990,250"},"monde|ligne:le tropique du Cancer":{"c":"monde","l":"M29,165L32,165L35,165L37,165L40,165L43,165L45,165L48,165L50,165L53,165L56,165L58,165L61,165L63,165L66,165L69,165L71,165L74,165L76,165L79,165L82,165L84,165L87,165L90,165L92,165L95,165L97,165L100,165L103,165L105,165L108,165L110,165L113,165L116,165L118,165L121,165L124,165L126,165L129,165L131,165L134,165L137,165L139,165L142,165L144,165L147,165L150,165L152,165L155,165L158,165L160,165L163,165L165,165L168,165L171,165L173,165L176,165L178,165L181,165L184,165L186,165L189,165L192,165L194,165L197,165L199,165L202,165L205,165L207,165L210,165L212,165L215,165L218,165L220,165L223,165L226,165L228,165L231,165L233,165L236,165L239,165L241,165L244,165L246,165L249,165L252,165L254,165L257,165L259,165L262,165L265,165L267,165L270,165L273,165L275,165L278,165L280,165L283,165L286,165L288,165L291,165L293,165L296,165L299,165L301,165L304,165L307,165L309,165L312,165L314,165L317,165L320,165L322,165L325,165L327,165L330,165L333,165L335,165L338,165L341,165L343,165L346,165L348,165L351,165L354,165L356,165L359,165L361,165L364,165L367,165L369,165L372,165L375,165L377,165L380,165L382,165L385,165L388,165L390,165L393,165L395,165L398,165L401,165L403,165L406,165L409,165L411,165L414,165L416,165L419,165L422,165L424,165L427,165L429,165L432,165L435,165L437,165L440,165L442,165L445,165L448,165L450,165L453,165L456,165L458,165L461,165L463,165L466,165L469,165L471,165L474,165L476,165L479,165L482,165L484,165L487,165L490,165L492,165L495,165L497,165L500,165L503,165L505,165L508,165L510,165L513,165L516,165L518,165L521,165L524,165L526,165L529,165L531,165L534,165L537,165L539,165L542,165L544,165L547,165L550,165L552,165L555,165L558,165L560,165L563,165L565,165L568,165L571,165L573,165L576,165L578,165L581,165L584,165L586,165L589,165L591,165L594,165L597,165L599,165L602,165L605,165L607,165L610,165L612,165L615,165L618,165L620,165L623,165L625,165L628,165L631,165L633,165L636,165L639,165L641,165L644,165L646,165L649,165L652,165L654,165L657,165L659,165L662,165L665,165L667,165L670,165L673,165L675,165L678,165L680,165L683,165L686,165L688,165L691,165L693,165L696,165L699,165L701,165L704,165L707,165L709,165L712,165L714,165L717,165L720,165L722,165L725,165L727,165L730,165L733,165L735,165L738,165L741,165L743,165L746,165L748,165L751,165L754,165L756,165L759,165L761,165L764,165L767,165L769,165L772,165L774,165L777,165L780,165L782,165L785,165L788,165L790,165L793,165L795,165L798,165L801,165L803,165L806,165L808,165L811,165L814,165L816,165L819,165L822,165L824,165L827,165L829,165L832,165L835,165L837,165L840,165L842,165L845,165L848,165L850,165L853,165L856,165L858,165L861,165L863,165L866,165L869,165L871,165L874,165L876,165L879,165L882,165L884,165L887,165L890,165L892,165L895,165L897,165L900,165L903,165L905,165L908,165L910,165L913,165L916,165L918,165L921,165L924,165L926,165L929,165L931,165L934,165L937,165L939,165L942,165L944,165L947,165L950,165L952,165L955,165L957,165L960,165L963,165L965,165L968,165L971,165"},"monde|ligne:le tropique du Capricorne":{"c":"monde","l":"M29,335L32,335L35,335L37,335L40,335L43,335L45,335L48,335L50,335L53,335L56,335L58,335L61,335L63,335L66,335L69,335L71,335L74,335L76,335L79,335L82,335L84,335L87,335L90,335L92,335L95,335L97,335L100,335L103,335L105,335L108,335L110,335L113,335L116,335L118,335L121,335L124,335L126,335L129,335L131,335L134,335L137,335L139,335L142,335L144,335L147,335L150,335L152,335L155,335L158,335L160,335L163,335L165,335L168,335L171,335L173,335L176,335L178,335L181,335L184,335L186,335L189,335L192,335L194,335L197,335L199,335L202,335L205,335L207,335L210,335L212,335L215,335L218,335L220,335L223,335L226,335L228,335L231,335L233,335L236,335L239,335L241,335L244,335L246,335L249,335L252,335L254,335L257,335L259,335L262,335L265,335L267,335L270,335L273,335L275,335L278,335L280,335L283,335L286,335L288,335L291,335L293,335L296,335L299,335L301,335L304,335L307,335L309,335L312,335L314,335L317,335L320,335L322,335L325,335L327,335L330,335L333,335L335,335L338,335L341,335L343,335L346,335L348,335L351,335L354,335L356,335L359,335L361,335L364,335L367,335L369,335L372,335L375,335L377,335L380,335L382,335L385,335L388,335L390,335L393,335L395,335L398,335L401,335L403,335L406,335L409,335L411,335L414,335L416,335L419,335L422,335L424,335L427,335L429,335L432,335L435,335L437,335L440,335L442,335L445,335L448,335L450,335L453,335L456,335L458,335L461,335L463,335L466,335L469,335L471,335L474,335L476,335L479,335L482,335L484,335L487,335L490,335L492,335L495,335L497,335L500,335L503,335L505,335L508,335L510,335L513,335L516,335L518,335L521,335L524,335L526,335L529,335L531,335L534,335L537,335L539,335L542,335L544,335L547,335L550,335L552,335L555,335L558,335L560,335L563,335L565,335L568,335L571,335L573,335L576,335L578,335L581,335L584,335L586,335L589,335L591,335L594,335L597,335L599,335L602,335L605,335L607,335L610,335L612,335L615,335L618,335L620,335L623,335L625,335L628,335L631,335L633,335L636,335L639,335L641,335L644,335L646,335L649,335L652,335L654,335L657,335L659,335L662,335L665,335L667,335L670,335L673,335L675,335L678,335L680,335L683,335L686,335L688,335L691,335L693,335L696,335L699,335L701,335L704,335L707,335L709,335L712,335L714,335L717,335L720,335L722,335L725,335L727,335L730,335L733,335L735,335L738,335L741,335L743,335L746,335L748,335L751,335L754,335L756,335L759,335L761,335L764,335L767,335L769,335L772,335L774,335L777,335L780,335L782,335L785,335L788,335L790,335L793,335L795,335L798,335L801,335L803,335L806,335L808,335L811,335L814,335L816,335L819,335L822,335L824,335L827,335L829,335L832,335L835,335L837,335L840,335L842,335L845,335L848,335L850,335L853,335L856,335L858,335L861,335L863,335L866,335L869,335L871,335L874,335L876,335L879,335L882,335L884,335L887,335L890,335L892,335L895,335L897,335L900,335L903,335L905,335L908,335L910,335L913,335L916,335L918,335L921,335L924,335L926,335L929,335L931,335L934,335L937,335L939,335L942,335L944,335L947,335L950,335L952,335L955,335L957,335L960,335L963,335L965,335L968,335L971,335"},"monde|ligne:le cercle polaire arctique":{"c":"monde","l":"M155,38L157,38L159,38L161,38L163,38L165,38L167,38L169,38L170,38L172,38L174,38L176,38L178,38L180,38L182,38L184,38L186,38L188,38L190,38L191,38L193,38L195,38L197,38L199,38L201,38L203,38L205,38L207,38L209,38L211,38L213,38L214,38L216,38L218,38L220,38L222,38L224,38L226,38L228,38L230,38L232,38L234,38L236,38L237,38L239,38L241,38L243,38L245,38L247,38L249,38L251,38L253,38L255,38L257,38L259,38L260,38L262,38L264,38L266,38L268,38L270,38L272,38L274,38L276,38L278,38L280,38L282,38L283,38L285,38L287,38L289,38L291,38L293,38L295,38L297,38L299,38L301,38L303,38L305,38L306,38L308,38L310,38L312,38L314,38L316,38L318,38L320,38L322,38L324,38L326,38L328,38L329,38L331,38L333,38L335,38L337,38L339,38L341,38L343,38L345,38L347,38L349,38L351,38L352,38L354,38L356,38L358,38L360,38L362,38L364,38L366,38L368,38L370,38L372,38L374,38L375,38L377,38L379,38L381,38L383,38L385,38L387,38L389,38L391,38L393,38L395,38L397,38L398,38L400,38L402,38L404,38L406,38L408,38L410,38L412,38L414,38L416,38L418,38L420,38L421,38L423,38L425,38L427,38L429,38L431,38L433,38L435,38L437,38L439,38L441,38L443,38L444,38L446,38L448,38L450,38L452,38L454,38L456,38L458,38L460,38L462,38L464,38L466,38L467,38L469,38L471,38L473,38L475,38L477,38L479,38L481,38L483,38L485,38L487,38L489,38L490,38L492,38L494,38L496,38L498,38L500,38L502,38L504,38L506,38L508,38L510,38L511,38L513,38L515,38L517,38L519,38L521,38L523,38L525,38L527,38L529,38L531,38L533,38L534,38L536,38L538,38L540,38L542,38L544,38L546,38L548,38L550,38L552,38L554,38L556,38L557,38L559,38L561,38L563,38L565,38L567,38L569,38L571,38L573,38L575,38L577,38L579,38L580,38L582,38L584,38L586,38L588,38L590,38L592,38L594,38L596,38L598,38L600,38L602,38L603,38L605,38L607,38L609,38L611,38L613,38L615,38L617,38L619,38L621,38L623,38L625,38L626,38L628,38L630,38L632,38L634,38L636,38L638,38L640,38L642,38L644,38L646,38L648,38L649,38L651,38L653,38L655,38L657,38L659,38L661,38L663,38L665,38L667,38L669,38L671,38L672,38L674,38L676,38L678,38L680,38L682,38L684,38L686,38L688,38L690,38L692,38L694,38L695,38L697,38L699,38L701,38L703,38L705,38L707,38L709,38L711,38L713,38L715,38L717,38L718,38L720,38L722,38L724,38L726,38L728,38L730,38L732,38L734,38L736,38L738,38L740,38L741,38L743,38L745,38L747,38L749,38L751,38L753,38L755,38L757,38L759,38L761,38L763,38L764,38L766,38L768,38L770,38L772,38L774,38L776,38L778,38L780,38L782,38L784,38L786,38L787,38L789,38L791,38L793,38L795,38L797,38L799,38L801,38L803,38L805,38L807,38L809,38L810,38L812,38L814,38L816,38L818,38L820,38L822,38L824,38L826,38L828,38L830,38L832,38L833,38L835,38L837,38L839,38L841,38L843,38L845,38"},"monde|ligne:le cercle polaire antarctique":{"c":"monde","l":"M155,462L157,462L159,462L161,462L163,462L165,462L167,462L169,462L170,462L172,462L174,462L176,462L178,462L180,462L182,462L184,462L186,462L188,462L190,462L191,462L193,462L195,462L197,462L199,462L201,462L203,462L205,462L207,462L209,462L211,462L213,462L214,462L216,462L218,462L220,462L222,462L224,462L226,462L228,462L230,462L232,462L234,462L236,462L237,462L239,462L241,462L243,462L245,462L247,462L249,462L251,462L253,462L255,462L257,462L259,462L260,462L262,462L264,462L266,462L268,462L270,462L272,462L274,462L276,462L278,462L280,462L282,462L283,462L285,462L287,462L289,462L291,462L293,462L295,462L297,462L299,462L301,462L303,462L305,462L306,462L308,462L310,462L312,462L314,462L316,462L318,462L320,462L322,462L324,462L326,462L328,462L329,462L331,462L333,462L335,462L337,462L339,462L341,462L343,462L345,462L347,462L349,462L351,462L352,462L354,462L356,462L358,462L360,462L362,462L364,462L366,462L368,462L370,462L372,462L374,462L375,462L377,462L379,462L381,462L383,462L385,462L387,462L389,462L391,462L393,462L395,462L397,462L398,462L400,462L402,462L404,462L406,462L408,462L410,462L412,462L414,462L416,462L418,462L420,462L421,462L423,462L425,462L427,462L429,462L431,462L433,462L435,462L437,462L439,462L441,462L443,462L444,462L446,462L448,462L450,462L452,462L454,462L456,462L458,462L460,462L462,462L464,462L466,462L467,462L469,462L471,462L473,462L475,462L477,462L479,462L481,462L483,462L485,462L487,462L489,462L490,462L492,462L494,462L496,462L498,462L500,462L502,462L504,462L506,462L508,462L510,462L511,462L513,462L515,462L517,462L519,462L521,462L523,462L525,462L527,462L529,462L531,462L533,462L534,462L536,462L538,462L540,462L542,462L544,462L546,462L548,462L550,462L552,462L554,462L556,462L557,462L559,462L561,462L563,462L565,462L567,462L569,462L571,462L573,462L575,462L577,462L579,462L580,462L582,462L584,462L586,462L588,462L590,462L592,462L594,462L596,462L598,462L600,462L602,462L603,462L605,462L607,462L609,462L611,462L613,462L615,462L617,462L619,462L621,462L623,462L625,462L626,462L628,462L630,462L632,462L634,462L636,462L638,462L640,462L642,462L644,462L646,462L648,462L649,462L651,462L653,462L655,462L657,462L659,462L661,462L663,462L665,462L667,462L669,462L671,462L672,462L674,462L676,462L678,462L680,462L682,462L684,462L686,462L688,462L690,462L692,462L694,462L695,462L697,462L699,462L701,462L703,462L705,462L707,462L709,462L711,462L713,462L715,462L717,462L718,462L720,462L722,462L724,462L726,462L728,462L730,462L732,462L734,462L736,462L738,462L740,462L741,462L743,462L745,462L747,462L749,462L751,462L753,462L755,462L757,462L759,462L761,462L763,462L764,462L766,462L768,462L770,462L772,462L774,462L776,462L778,462L780,462L782,462L784,462L786,462L787,462L789,462L791,462L793,462L795,462L797,462L799,462L801,462L803,462L805,462L807,462L809,462L810,462L812,462L814,462L816,462L818,462L820,462L822,462L824,462L826,462L828,462L830,462L832,462L833,462L835,462L837,462L839,462L841,462L843,462L845,462"},"monde|ligne:le méridien de Greenwich":{"c":"monde","l":"M500,488L500,488L500,487L500,486L500,485L500,484L500,483L500,482L500,481L500,480L500,478L500,477L500,475L500,474L500,472L500,470L500,469L500,467L500,465L500,463L500,461L500,459L500,456L500,454L500,452L500,449L500,447L500,445L500,442L500,440L500,437L500,434L500,432L500,429L500,426L500,423L500,420L500,418L500,415L500,412L500,409L500,406L500,403L500,400L500,397L500,393L500,390L500,387L500,384L500,381L500,377L500,374L500,371L500,367L500,364L500,361L500,357L500,354L500,351L500,347L500,344L500,340L500,337L500,333L500,330L500,326L500,323L500,319L500,315L500,312L500,308L500,305L500,301L500,297L500,294L500,290L500,287L500,283L500,279L500,276L500,272L500,268L500,265L500,261L500,257L500,254L500,250L500,246L500,243L500,239L500,235L500,232L500,228L500,224L500,221L500,217L500,213L500,210L500,206L500,203L500,199L500,195L500,192L500,188L500,185L500,181L500,177L500,174L500,170L500,167L500,163L500,160L500,156L500,153L500,149L500,146L500,143L500,139L500,136L500,133L500,129L500,126L500,123L500,119L500,116L500,113L500,110L500,107L500,103L500,100L500,97L500,94L500,91L500,88L500,85L500,82L500,80L500,77L500,74L500,71L500,68L500,66L500,63L500,60L500,58L500,55L500,53L500,51L500,48L500,46L500,44L500,41L500,39L500,37L500,35L500,33L500,31L500,30L500,28L500,26L500,25L500,23L500,22L500,20L500,19L500,18L500,17L500,16L500,15L500,14L500,13L500,12"},"monde|pays:la France":{"c":"monde","d":"M360,235L358,238L357,241L356,242L354,241L353,242L352,240L353,238L353,237L352,235L352,232L353,229L356,230L359,233ZM514,81L518,82L517,84L517,86L515,87L514,89L516,91L517,93L516,97L518,98L515,100L511,99L507,100L507,102L504,102L502,101L496,100L497,97L497,91L495,88L493,87L490,85L490,83L493,83L496,83L496,80L498,81L503,79L504,77L506,76L507,77L510,80L513,81ZM521,102L522,100L523,103L522,105L520,103Z"},"monde|pays:les États-Unis":{"c":"monde","d":"M222,82L228,82L235,82L237,82L244,82L251,82L258,82L264,82L272,82L280,82L285,82L286,81L286,83L287,84L289,84L291,85L293,85L296,85L299,84L300,86L302,87L303,88L305,89L306,90L307,91L308,93L307,96L306,99L305,100L303,102L302,104L307,103L309,102L313,101L313,99L317,98L319,98L320,97L324,95L329,94L333,94L335,93L337,92L339,89L341,87L344,87L343,92L344,94L341,96L338,97L335,98L333,100L332,102L332,104L333,104L331,105L328,106L326,106L323,107L327,106L324,108L321,108L321,111L318,113L317,111L317,113L317,115L316,116L314,119L315,116L315,112L314,114L314,116L313,119L312,124L310,127L307,128L305,129L302,131L298,134L296,136L294,138L293,140L293,143L293,145L294,148L293,153L293,156L291,159L289,159L288,157L288,154L287,151L288,148L288,146L287,143L283,144L282,142L277,142L275,141L273,142L272,143L272,145L270,146L268,146L266,144L264,144L262,143L261,144L258,144L255,147L252,148L250,150L249,152L249,154L248,156L246,156L244,155L244,153L244,151L243,149L243,147L242,145L241,143L239,143L236,146L234,145L234,142L233,140L232,139L231,137L227,137L224,138L219,138L214,136L211,134L208,134L205,134L206,132L205,130L203,129L200,128L200,125L200,122L200,118L200,116L200,113L201,111L200,109L203,106L204,103L205,101L208,98L210,95L212,93L214,89L216,86L217,84L219,85L218,88L221,85ZM89,177L90,179L89,180L87,181L87,178L88,177ZM179,58L177,60L174,61L175,59L178,58ZM239,32L228,39L212,52L214,52L215,54L215,56L219,54L222,53L222,56L222,59L221,62L223,63L221,65L219,66L217,64L219,62L219,60L220,58L218,57L215,57L213,57L212,54L208,53L205,53L202,52L198,51L196,53L192,54L189,55L186,55L188,54L192,51L195,50L191,51L187,53L182,55L178,58L174,59L171,59L169,61L164,62L162,63L158,64L154,65L151,66L148,67L144,67L148,66L151,65L155,63L158,63L160,62L165,60L169,59L172,57L174,56L171,56L169,57L168,55L165,56L167,54L163,53L163,52L165,50L167,48L171,47L173,46L175,45L179,45L183,44L186,42L182,42L180,42L177,43L175,42L175,40L179,39L185,38L189,39L188,37L188,35L187,35L189,34L193,33L197,33L199,32L202,31L204,31L209,30L215,29L217,29L221,30L223,31L225,30L228,31L231,31L235,31L237,32L239,32ZM161,44L163,44L165,45L163,46L160,45Z"},"monde|pays:le Brésil":{"c":"monde","d":"M367,370L365,368L366,367L364,364L362,362L359,360L355,358L353,358L356,353L358,350L360,349L362,347L361,344L360,342L359,341L359,339L358,337L356,337L355,335L354,332L352,330L348,330L347,325L346,323L347,320L347,319L347,316L346,314L345,313L345,309L339,309L338,305L339,303L338,300L336,299L334,299L331,297L330,296L327,296L324,292L324,290L323,286L320,286L319,288L316,289L314,290L312,290L310,290L309,285L307,287L305,287L304,285L302,285L302,283L301,281L299,278L300,275L302,274L301,272L302,269L305,267L307,266L310,266L311,256L311,252L309,251L309,248L311,247L310,246L310,244L315,244L317,244L317,246L319,247L322,247L324,245L326,243L328,242L325,241L325,239L325,236L328,236L331,235L334,233L335,232L336,231L337,233L338,235L337,240L337,242L338,243L339,245L341,245L343,244L345,243L348,243L348,241L350,241L352,242L354,241L356,242L357,241L358,238L360,235L361,237L363,243L364,246L362,249L368,251L368,255L370,252L373,253L378,256L379,258L379,260L382,259L387,261L391,261L395,264L399,268L401,269L403,269L405,275L406,277L405,283L404,285L400,290L399,294L397,298L395,300L396,307L396,313L396,315L395,321L393,326L392,329L390,331L390,333L387,333L383,334L382,336L379,337L376,340L374,343L374,346L375,348L375,351L375,353L373,355L371,361L370,363L368,365L368,368Z"},"monde|pays:la Chine":{"c":"monde","d":"M791,184L788,183L788,180L789,178L791,177L794,179L793,180L793,182ZM691,102L690,101L687,95L691,93L691,87L696,88L695,84L697,84L697,82L700,84L703,85L706,86L709,89L710,92L712,93L715,94L718,94L722,96L724,97L726,99L728,101L731,101L736,102L739,101L742,102L746,104L749,104L751,105L753,103L756,102L759,102L761,101L762,99L762,97L761,96L761,94L765,95L766,93L769,92L770,90L774,89L776,89L772,86L769,85L766,86L763,85L763,82L762,80L766,81L768,79L766,75L765,72L764,72L767,70L769,70L773,71L776,72L780,75L782,76L784,77L787,80L792,81L796,83L799,86L803,86L807,84L808,87L810,91L810,94L807,93L806,94L808,97L810,101L810,102L808,100L808,102L805,103L806,105L804,105L803,104L802,106L801,108L800,110L797,111L796,112L794,113L793,111L794,108L792,107L790,108L789,110L789,112L786,112L788,116L791,116L791,118L794,119L795,117L798,118L800,118L801,120L798,121L798,122L796,124L796,126L800,128L802,131L805,134L808,137L809,139L809,142L811,143L812,146L812,149L810,153L810,157L809,161L806,165L804,168L801,168L800,170L798,168L797,170L794,172L792,172L792,176L789,174L785,171L781,171L780,170L780,168L777,167L775,166L774,167L771,168L769,168L767,169L768,173L766,172L764,172L761,170L761,167L759,166L757,163L755,164L754,160L756,157L755,154L754,151L751,148L747,148L745,145L744,146L742,145L739,147L738,150L736,150L734,149L731,148L729,152L728,149L723,150L720,149L718,147L716,147L714,145L713,144L710,142L707,141L702,140L699,138L697,134L699,134L699,133L697,131L697,128L693,124L688,123L687,120L684,119L683,116L681,114L678,112L680,109L684,108L684,106L687,106L691,103Z"},"monde|pays:l'Inde":{"c":"monde","d":"M750,149L750,151L750,153L748,152L746,154L746,156L746,159L746,161L746,164L743,163L744,167L745,169L741,165L740,167L738,165L739,163L740,160L739,159L736,159L734,159L733,157L729,155L729,157L731,159L730,160L731,163L731,165L733,167L734,170L732,171L729,172L730,175L729,177L725,179L723,183L721,186L719,188L719,190L716,192L714,195L715,200L716,203L715,206L716,212L713,215L712,217L711,220L707,217L706,212L704,209L703,207L701,203L700,199L700,197L696,192L694,185L693,180L692,176L691,173L688,175L686,174L682,170L683,169L682,167L678,164L679,162L685,162L684,159L682,157L681,155L679,153L681,150L684,150L686,146L687,143L689,139L688,137L690,135L687,133L686,131L684,128L685,127L689,128L691,127L693,124L697,128L697,131L699,133L699,134L697,134L699,138L702,140L706,142L705,144L705,147L708,148L711,150L715,152L718,152L720,154L722,154L726,155L728,155L727,151L728,149L729,152L732,154L735,154L738,153L737,151L736,150L738,150L739,147L742,145L744,146L745,145L747,147Z"},"monde|pays:le Japon":{"c":"monde","d":"M844,112L844,116L846,119L847,122L848,123L848,125L846,127L842,127L840,131L838,130L836,127L832,128L830,130L827,130L831,132L832,138L831,139L829,138L829,135L826,134L824,132L826,131L826,128L828,127L829,125L833,124L836,124L835,118L838,120L839,117L839,112L836,108L836,106L838,105L842,110ZM840,97L844,100L841,100L841,103L836,101L837,105L834,105L832,102L831,99L834,99L831,95L830,93L835,96L838,97ZM831,131L832,129L833,129L836,129L837,132L835,131L834,134L832,133Z"},"monde|pays:le Nigeria":{"c":"monde","d":"M507,227L507,221L507,219L508,217L510,213L510,211L510,209L510,204L511,203L511,201L515,199L517,201L518,202L521,201L524,203L527,202L530,201L533,202L535,200L538,204L539,206L539,208L537,211L536,213L536,215L535,218L533,220L533,221L532,224L530,226L528,224L526,226L524,230L523,233L520,234L518,234L516,234L515,232L514,229L512,227L510,227Z"},"monde|pays:l'Égypte":{"c":"monde","d":"M597,170L586,170L576,170L566,170L565,157L564,145L563,143L563,140L564,137L567,137L569,138L572,139L575,139L578,137L580,138L581,139L584,139L586,139L589,143L589,146L588,148L588,150L585,148L583,143L584,147L586,151L588,156L589,158L590,160L593,164L593,166L596,170Z"},"monde|pays:la Russie":{"c":"monde","d":"M826,29L830,30L828,30ZM613,90L613,92L611,92L609,95L612,98L612,100L616,104L615,105L611,104L609,103L608,102L606,101L604,101L600,100L597,99L594,99L591,96L588,95L585,94L587,93L588,91L587,89L590,88L588,88L589,86L591,86L590,83L591,82L587,80L584,78L582,79L579,78L578,76L576,76L574,73L572,73L570,74L569,72L571,71L569,69L566,66L566,64L564,64L560,63L559,61L557,59L557,56L558,55L560,53L557,52L561,49L562,47L559,45L558,42L558,40L555,37L557,36L553,35L555,33L558,32L559,32L563,33L568,33L576,35L578,36L577,39L574,39L565,38L567,40L568,43L571,43L573,44L571,42L578,43L577,40L581,38L583,38L585,39L583,37L582,34L587,35L589,36L586,36L589,38L591,37L595,35L600,34L603,35L608,34L610,34L613,35L614,33L611,32L618,32L621,33L629,35L627,33L624,32L622,30L624,28L625,26L630,27L631,29L632,29L634,31L635,33L638,34L637,39L639,39L641,38L642,36L640,35L638,33L637,32L637,30L633,29L635,28L634,26L636,27L637,29L639,29L637,28L640,27L644,27L648,28L645,27L643,25L646,25L650,25L654,25L652,24L655,23L657,22L662,22L666,21L668,22L671,21L674,21L679,19L682,20L680,20L684,20L687,21L692,21L697,21L699,22L694,24L696,25L699,25L703,26L705,25L711,25L713,26L721,26L719,25L723,25L726,25L730,26L732,27L737,29L741,30L740,28L744,29L746,28L750,29L754,29L751,27L770,28L773,29L780,30L787,30L791,30L794,31L796,32L799,32L801,32L804,32L808,32L811,32L818,34L815,32L821,32L825,32L832,33L836,33L851,42L847,42L851,43L855,45L857,46L859,47L855,47L852,49L850,51L849,52L844,52L842,53L840,53L836,53L837,55L838,57L839,58L843,59L847,63L845,63L847,65L849,66L847,67L850,71L847,71L850,74L849,77L846,75L841,71L833,65L830,61L828,58L831,58L831,55L831,52L832,50L829,47L827,47L828,49L827,52L821,49L817,50L817,54L821,55L817,56L814,56L812,54L808,54L807,55L800,55L794,55L793,60L791,66L795,67L798,68L801,69L803,68L809,71L812,73L812,76L815,79L818,84L819,88L819,90L819,94L818,97L818,99L816,101L812,100L811,102L809,101L808,97L806,94L807,93L810,94L810,91L808,88L807,84L804,85L799,86L796,83L792,81L787,80L784,77L782,76L780,75L776,72L773,71L769,70L767,70L764,70L765,72L767,74L767,78L766,81L762,80L760,80L758,79L756,79L754,81L752,81L750,82L747,82L745,82L743,80L739,79L737,78L734,79L733,79L729,78L727,76L724,75L721,75L718,74L718,77L720,78L719,80L715,80L713,80L711,78L708,78L706,77L703,79L700,81L698,82L695,80L693,80L691,79L689,79L687,77L683,77L679,76L670,70L666,68L662,70L660,70L656,67L654,68L652,65L648,65L647,66L642,67L633,68L635,71L633,72L632,74L637,76L634,77L630,77L626,77L624,78L621,77L616,75L612,75L609,78L609,80L606,78L606,81L606,84L608,86L610,86L612,88ZM656,16L660,16L664,16L669,17L666,18L661,18L657,17L655,17L653,16ZM674,18L679,18L670,19L671,18ZM741,21L746,22L753,22L747,23L745,24L740,23ZM759,23L764,23L760,23L756,23ZM749,26L752,25L756,25L754,26L750,26ZM575,16L578,16L581,16L583,16L586,16L583,16L582,17L580,17L578,17ZM549,68L545,68L543,67L546,65L548,66ZM595,25L598,24L601,22L606,21L612,21L614,21L617,20L619,21L613,22L608,23L603,24L602,26L600,27L601,29L605,30L598,30L594,29L594,27L597,25ZM811,69L814,72L817,75L821,77L828,82L823,82L826,86L830,89L832,91L829,89L829,91L827,89L825,86L822,83L820,81L817,77L813,74L809,70L808,68ZM167,37L165,38L167,37L172,37L172,39L169,40L165,41L162,43L159,43L157,42L154,41L156,39L153,40L149,42L164,33L166,35ZM173,30L170,30L173,29L175,29L176,29ZM577,91L580,91L581,92L583,93L585,93L582,94L579,96L578,94L576,93L578,92Z"},"monde|pays:l'Australie":{"c":"monde","d":"M855,393L853,397L852,398L849,400L846,402L844,401L845,399L846,397L847,394L848,392L851,394L852,393ZM818,365L814,367L812,367L811,369L809,370L807,370L805,371L803,370L801,371L799,371L797,372L795,373L793,374L791,374L790,374L788,372L788,370L790,368L792,365L792,363L792,359L793,357L794,356L793,353L793,351L794,348L793,345L794,342L795,345L796,343L796,340L795,338L796,336L798,333L798,331L800,329L800,331L801,329L804,328L806,326L808,325L810,325L812,324L814,323L815,322L820,321L822,320L823,318L825,316L826,313L828,310L829,313L829,310L831,309L833,307L834,305L835,304L837,302L840,301L843,302L844,304L845,304L847,305L847,303L849,300L850,299L852,296L853,295L857,294L857,292L856,291L857,291L859,292L860,293L862,294L864,295L866,294L868,293L869,295L868,297L866,299L865,300L864,302L863,304L865,307L866,308L867,309L869,311L871,312L873,314L875,313L876,311L877,310L878,308L879,305L879,303L880,300L881,297L881,295L882,293L883,291L885,289L885,291L885,293L885,295L886,297L886,299L886,303L888,302L888,303L889,305L889,306L888,309L888,311L889,315L888,316L888,319L890,321L892,322L893,324L893,327L893,331L895,332L894,335L895,337L897,341L896,344L896,346L894,348L894,351L893,354L891,356L889,359L888,360L886,363L884,366L881,368L878,370L876,372L874,375L872,376L870,379L868,381L865,383L863,383L859,385L858,386L855,387L854,386L854,384L853,384L849,386L848,386L845,385L843,384L843,382L844,379L845,378L842,376L844,374L844,372L842,374L839,375L842,373L843,371L845,370L846,367L843,370L840,371L838,374L837,372L838,371L837,368L838,366L835,364L834,364L832,362L827,363L824,364L820,365Z"},"monde|pays:le Canada":{"c":"monde","d":"M222,82L219,80L216,77L217,75L218,73L217,72L218,70L217,68L219,66L221,65L223,63L221,62L222,59L222,57L221,55L219,54L215,56L215,54L214,52L212,52L228,39L239,32L242,32L243,33L245,33L248,33L251,32L253,32L257,32L261,31L263,31L264,31L266,32L271,31L269,33L272,32L275,32L277,33L280,33L283,34L285,33L286,34L282,35L285,36L290,36L292,35L296,35L297,34L300,34L301,34L303,35L305,35L308,36L311,36L314,36L317,34L319,35L317,37L320,35L324,33L322,31L324,29L328,28L330,28L331,31L329,32L332,32L330,34L334,33L335,34L333,35L337,35L340,34L342,32L344,32L347,32L349,33L346,35L345,37L340,38L337,39L334,39L331,41L329,42L326,43L323,44L321,45L319,46L317,46L313,48L308,51L306,53L304,56L307,56L306,58L305,60L309,60L312,61L313,62L316,64L318,65L321,65L323,65L322,68L321,70L320,73L322,76L325,75L327,72L328,68L332,65L335,64L338,62L339,60L338,58L337,56L341,53L342,51L344,47L345,47L348,48L350,48L352,47L355,49L359,50L358,52L356,56L358,56L359,57L363,56L366,53L368,52L368,54L369,58L370,61L369,62L371,64L372,65L375,66L376,69L378,70L377,73L375,75L373,76L369,77L365,79L361,79L357,79L354,79L351,79L348,81L345,82L340,86L336,89L338,88L344,84L350,82L353,82L354,83L352,85L351,88L351,91L353,92L357,92L361,88L360,90L358,93L352,95L349,96L346,99L344,98L345,96L350,93L346,93L344,94L343,92L344,88L342,88L339,89L337,92L336,93L334,93L329,94L325,94L321,97L319,98L317,98L315,98L313,100L309,102L307,103L303,104L302,103L305,100L306,99L307,96L308,93L306,92L306,90L305,89L303,88L302,87L300,86L299,84L296,85L293,85L291,85L289,84L287,84L286,83L286,81L285,82L280,82L272,82L264,82L258,82L251,82L244,82L237,82L235,82L228,82ZM332,47L334,46L337,46L333,48ZM357,27L361,25L363,26L361,26L359,26L357,27ZM339,48L341,47L339,49ZM336,23L334,24L332,24L330,23L332,23L335,22ZM339,20L335,20L339,19ZM336,18L337,19L334,19L335,18ZM344,24L342,24L338,23L338,22L334,21L337,20L342,21L344,22L347,22L349,22L352,22L356,22L359,22L360,23L355,24L353,24L348,24ZM310,19L312,19L308,20L306,19L308,19ZM312,18L314,18L311,19L309,19L311,18ZM377,76L375,78L372,80L374,79L374,81L376,82L379,82L378,84L380,83L379,87L378,89L375,89L377,86L373,89L373,87L371,86L369,87L364,86L366,85L368,82L372,78L374,76L376,75ZM337,41L338,42L340,43L342,44L340,45L337,44L334,45L330,46L327,45L330,44L332,42L334,40L336,41ZM358,27L360,27L364,27L365,28L369,29L374,30L375,33L371,34L375,35L377,36L379,37L382,38L380,39L375,41L374,41L372,39L369,39L369,41L371,42L372,45L370,47L368,46L364,44L366,46L367,48L362,47L359,46L357,45L356,43L354,42L347,43L349,41L352,41L357,40L358,39L362,37L360,34L356,33L358,33L355,32L353,32L349,32L343,31L340,31L337,31L339,29L336,29L337,27L340,26L343,25L348,25L345,26L349,26L354,25L355,27L354,28ZM333,24L336,24L339,25L335,26L333,27L330,28L328,28L329,25L330,25ZM287,21L291,20L296,20L298,20L301,19L299,20L297,21L296,21L292,22L289,22ZM212,68L214,68L211,71L211,73L210,72L210,70L211,68ZM322,18L325,18L329,18L327,19L325,19L321,19L323,18L321,18ZM219,84L215,83L214,81L212,80L213,78L215,78L218,79L218,81L220,82ZM286,24L288,24L292,24L294,25L291,26L285,27L282,28L275,30L272,28L274,27L277,26L280,25ZM312,22L314,22L316,22L313,23L307,23L302,24L299,24L304,23L296,23L294,23L298,21L300,21L305,21L307,22L309,22L311,21ZM309,26L310,28L311,30L314,31L309,32L308,34L305,33L303,33L300,33L296,34L291,34L287,34L286,33L284,33L285,31L288,31L290,31L293,31L290,30L286,30L283,30L288,29L286,29L283,29L286,27L288,27L294,26L299,26L300,27L303,26L304,28L305,28L306,26L308,26ZM320,27L322,25L324,25L327,25L324,26L326,27L324,28L321,29L319,29L316,27ZM310,25L313,25L311,27L309,25ZM330,21L328,23L325,23L323,23L321,22L322,21L324,21L327,21L330,21ZM339,16L343,16L346,16L348,16L350,16L353,16L355,17L352,18L348,19L345,19L342,19L340,17L338,17ZM348,15L351,15L353,15L356,15L359,14L361,14L364,14L366,14L370,14L375,14L380,14L384,14L387,14L392,14L395,14L398,14L393,15L389,15L388,15L391,15L387,16L384,16L380,17L377,17L370,18L372,18L370,19L367,19L363,20L366,20L360,21L356,21L351,21L348,21L345,21L349,20L354,20L353,19L350,19L352,18L355,18L354,17L359,17L363,16L359,16L353,16L351,16L348,15ZM357,36L356,37L353,37L355,35L357,35ZM321,32L320,34L318,33L316,33L314,33L317,32L319,31L321,32ZM355,80L359,80L360,82L357,81ZM353,88L355,90L357,90L355,91L352,90Z"},"monde|pays:le Mexique":{"c":"monde","d":"M205,134L208,134L212,133L214,136L219,138L224,138L226,138L231,137L232,139L233,140L234,142L234,144L236,146L239,143L241,143L242,145L243,147L243,149L244,151L244,153L244,155L246,156L247,157L246,160L245,162L244,167L243,169L243,171L244,172L244,175L245,178L245,180L246,182L248,183L249,184L252,183L254,183L256,182L258,181L260,180L261,178L261,175L264,173L267,172L269,172L271,172L271,174L269,177L268,179L268,181L267,184L265,183L264,185L260,185L258,185L258,187L258,189L258,191L255,191L253,194L253,197L250,193L249,192L247,191L243,193L240,192L238,191L236,190L234,189L231,188L229,186L228,185L225,184L224,182L222,180L221,178L221,176L222,175L223,172L222,171L222,168L221,164L219,161L218,159L217,158L217,155L215,152L216,150L213,148L213,146L213,143L213,140L212,137L210,137L209,138L209,140L208,142L210,146L210,148L210,150L211,152L212,154L212,157L212,160L212,162L213,164L214,166L212,167L212,165L211,163L209,162L209,158L209,156L207,154L205,152L204,150L207,149L207,148L206,145L205,142L205,140L205,137Z"},"monde|pays:la République démocratique du Congo":{"c":"monde","d":"M580,266L580,270L580,272L580,274L582,276L583,281L579,281L577,284L578,285L577,289L576,293L579,295L580,298L578,298L577,296L576,295L574,294L573,292L572,294L569,293L569,291L567,291L565,290L563,290L562,290L560,291L560,286L559,285L559,283L559,280L559,277L556,277L555,275L553,276L552,278L550,279L547,280L546,278L545,274L544,272L536,271L535,272L533,271L534,269L535,268L537,266L539,268L541,266L543,264L543,260L545,256L546,254L548,253L548,250L548,247L549,244L549,241L550,239L550,237L550,235L551,233L553,232L555,233L557,234L559,235L561,235L562,233L563,233L566,231L568,232L570,231L572,231L573,231L576,234L578,234L581,233L581,235L584,237L584,241L584,243L582,246L581,248L581,251L581,255L580,258L579,260L580,262Z"},"monde|pays:le Niger":{"c":"monde","d":"M539,167L540,173L541,175L542,176L541,178L541,185L541,189L537,193L536,198L537,199L537,201L539,201L539,203L538,204L536,201L533,202L531,201L529,202L526,203L521,201L518,202L517,201L515,199L512,200L511,203L510,204L510,207L508,205L506,206L506,204L503,203L503,201L501,199L501,197L501,196L503,195L504,194L507,194L510,193L510,191L511,189L511,180L515,179L523,172L531,165L536,167L537,169Z"},"monde|pays:Madagascar":{"c":"monde","d":"M633,296L634,297L634,299L635,304L635,305L635,307L633,306L633,310L632,312L631,315L630,319L628,324L626,331L624,336L622,340L620,341L618,342L616,341L614,340L614,338L614,335L614,332L614,330L614,327L616,326L617,323L618,321L617,319L617,317L617,313L618,311L619,309L622,308L624,307L625,305L628,303L629,301L631,298L632,296L633,294Z"},"monde|pays:l'Allemagne":{"c":"monde","d":"M531,69L531,71L532,74L533,76L531,77L530,77L527,79L528,81L531,83L529,84L530,86L528,86L526,87L524,87L522,87L519,86L517,86L517,84L518,82L515,82L514,80L514,77L513,74L515,73L516,71L517,69L519,68L518,66L520,66L524,67L526,68L530,68Z"},"monde|pays:le Royaume-Uni":{"c":"monde","d":"M487,69L485,68L484,67L486,65L488,67ZM493,70L494,68L492,67L490,66L490,64L488,65L488,62L487,61L488,58L490,56L491,57L494,56L491,59L494,59L496,59L495,61L493,63L496,63L498,67L500,70L504,72L503,74L503,76L501,77L498,77L494,78L492,79L490,79L488,80L490,76L492,76L489,75L491,73L490,72L490,70Z"},"monde|pays:l'Argentine":{"c":"monde","d":"M349,428L351,429L353,431L356,433L360,433L357,435L356,434L352,434ZM353,358L353,361L353,364L354,368L354,370L354,372L358,375L358,377L360,379L360,380L359,384L356,386L351,387L349,387L350,388L350,391L351,392L347,394L345,393L345,397L347,398L349,398L348,399L346,401L347,404L347,406L345,406L344,407L344,410L347,412L349,412L350,415L348,417L348,420L346,421L348,425L350,427L347,426L341,426L339,424L339,422L336,422L334,418L335,417L335,415L334,414L335,411L334,407L333,406L333,404L332,402L330,401L328,397L327,393L327,390L327,387L326,382L325,379L326,377L325,375L326,371L325,368L322,362L322,358L321,355L321,352L322,349L324,347L323,345L322,338L324,337L325,333L326,329L329,330L331,332L332,330L335,330L341,336L343,337L347,339L350,341L351,342L349,348L352,348L355,349L357,348L358,346L358,343L361,344L362,347L360,349L358,350L356,353Z"},"monde|pays:l'Afrique du Sud":{"c":"monde","d":"M542,352L543,351L545,353L547,354L551,352L552,339L554,343L553,345L556,346L557,345L558,344L559,342L562,342L565,343L567,342L568,339L570,337L571,335L573,333L577,330L580,331L582,331L583,335L583,338L582,342L580,343L579,345L581,348L583,346L585,346L584,349L583,352L582,353L581,355L579,357L578,359L576,361L573,365L571,367L569,368L566,369L564,371L562,371L559,370L557,370L554,372L552,372L550,373L548,372L546,371L546,368L545,366L546,363L545,360L543,357ZM574,354L572,353L570,355L569,357L570,360L572,358L574,356L575,355Z"},"monde|pays:le Bangladesh":{"c":"monde","d":"M743,170L744,173L744,175L743,173L742,171L741,170L740,168L737,168L737,171L735,170L733,167L731,165L731,163L729,162L731,159L729,157L729,155L731,156L734,159L736,159L739,159L740,160L740,163L738,165L740,167L740,165Z"},"monde|pays:l'Indonésie":{"c":"monde","d":"M884,260L883,271L882,283L880,280L877,280L873,281L874,278L876,277L876,273L875,270L870,267L867,266L864,263L863,265L861,264L859,260L862,259L864,259L860,258L859,256L856,255L855,253L859,253L860,251L865,253L866,260L868,262L871,258L874,256L876,256L879,258L881,259ZM838,283L838,284L836,287L834,288L834,286L835,284ZM864,275L864,273L865,270L866,273ZM821,235L819,238L821,242L821,243L824,247L821,247L820,250L820,253L817,255L817,259L816,265L812,265L811,263L809,263L808,261L805,263L804,261L802,261L800,261L800,256L798,255L797,252L797,248L797,245L798,243L799,245L801,247L803,246L804,247L806,245L810,246L812,245L813,240L814,238L815,234L818,234ZM852,260L855,261L856,264L854,263L851,262L848,262L849,260ZM845,264L843,263L843,262L845,261ZM848,242L848,244L850,244L850,249L848,251L849,253L848,251L847,246L847,243ZM835,247L838,247L840,244L839,248L837,249L834,248L830,249L827,249L827,252L829,255L831,254L836,252L836,254L833,256L831,257L833,262L835,267L835,270L833,271L832,269L834,266L831,268L831,265L829,263L829,260L827,261L827,265L827,270L825,271L825,266L825,263L823,260L824,258L825,255L826,249L827,248L829,245L831,246ZM825,288L822,285L824,284L826,285L826,287ZM829,281L830,281L833,280L832,282L828,283L825,282L827,280ZM820,281L822,280L823,282L819,283L817,283L817,281L819,280ZM794,274L800,275L801,274L805,275L806,278L810,278L813,281L810,282L807,281L805,281L802,280L800,280L797,278L795,278L789,277L788,275L786,275L788,272L791,272L793,273ZM784,254L785,257L785,259L787,259L789,261L788,266L787,271L784,272L782,268L779,265L778,263L776,260L775,258L773,252L770,249L769,246L768,243L766,241L764,238L762,236L759,232L759,230L761,230L765,231L767,234L770,237L771,238L774,242L777,242L779,245L781,248L783,250L782,253L783,254Z"},"france|region:Île-de-France":{"c":"france","d":"M299,149L301,147L302,148L303,150L305,150L306,149L308,149L310,149L313,149L314,148L315,149L316,147L317,147L319,147L320,148L320,150L320,152L322,154L323,155L323,157L325,156L325,158L327,157L327,159L328,161L330,161L331,161L331,163L329,164L330,165L328,165L328,166L329,167L330,168L330,169L331,170L330,172L332,173L334,174L332,175L331,177L331,178L330,179L329,179L329,181L328,182L328,183L328,185L329,185L329,187L328,186L327,188L325,188L323,188L321,188L319,188L317,188L315,188L315,189L314,191L315,193L314,197L313,197L311,198L309,199L307,201L306,200L306,199L304,199L303,201L301,201L301,200L299,201L298,200L297,200L295,201L294,200L295,199L296,198L296,196L294,194L293,194L293,192L292,190L290,191L289,190L288,191L286,191L285,189L284,191L280,192L279,192L277,192L276,191L276,189L277,188L276,186L275,185L275,183L274,184L273,184L272,183L271,182L270,182L269,180L269,179L270,177L269,177L267,176L267,174L265,174L265,173L263,171L264,170L262,169L264,167L263,165L262,164L263,163L262,161L261,160L261,158L260,157L260,154L259,152L258,150L258,149L259,150L261,149L264,148L265,147L266,146L266,144L266,141L267,140L268,141L269,143L271,143L272,144L273,144L275,143L276,144L278,143L281,142L281,143L283,143L284,144L286,143L287,145L288,144L289,143L290,144L292,145L295,146L296,147L298,148Z"},"france|region:Centre-Val de Loire":{"c":"france","d":"M309,234L310,237L311,239L311,240L309,244L309,245L310,246L311,247L313,249L313,251L314,253L315,256L315,258L315,259L316,260L316,262L316,263L317,265L316,268L316,269L316,271L316,272L315,274L312,273L310,274L307,277L306,277L305,278L304,277L302,278L300,280L300,281L299,281L298,281L299,283L298,284L299,285L299,287L296,289L295,289L293,289L290,289L287,291L287,292L287,294L285,294L284,294L282,294L281,294L279,295L278,294L276,294L273,294L272,293L269,294L268,292L266,292L267,294L266,296L264,294L263,296L261,295L260,295L259,295L259,294L256,296L255,297L254,298L253,296L252,295L250,295L250,296L248,296L246,297L246,295L245,296L246,293L244,292L244,291L243,289L242,287L239,287L239,285L238,286L236,285L235,284L235,282L235,281L235,279L236,278L235,276L234,275L232,274L232,273L232,271L230,269L228,267L228,265L228,263L225,262L225,261L223,261L223,262L224,264L223,264L220,264L218,264L215,264L214,265L213,262L213,261L213,260L213,259L212,258L211,257L210,258L208,257L209,256L209,255L208,255L207,254L205,254L204,252L205,250L205,249L205,247L205,245L207,243L208,242L209,240L209,239L210,238L209,236L211,234L211,232L210,231L211,230L212,228L213,227L213,228L215,229L217,230L218,229L217,227L218,226L219,227L220,226L221,226L223,225L225,225L226,224L225,222L226,222L226,221L227,220L230,218L231,216L232,216L231,213L232,212L233,212L234,210L235,210L234,209L234,207L235,206L233,205L233,203L235,203L235,201L235,200L237,200L236,198L233,196L235,195L233,193L233,191L232,189L233,188L234,188L237,187L238,187L239,185L240,183L239,181L239,179L240,178L238,178L237,176L236,175L236,174L235,173L235,170L236,169L237,168L240,168L242,167L244,166L245,166L246,164L247,164L248,165L250,165L251,166L252,165L255,164L254,163L256,160L258,160L259,158L258,157L260,156L261,157L262,159L263,161L263,163L262,164L263,165L264,167L262,169L264,170L263,171L265,173L265,174L267,174L267,176L269,177L270,177L269,179L269,180L270,182L271,182L272,183L273,184L274,184L275,183L275,184L276,186L277,188L276,189L277,190L276,192L279,192L280,192L283,191L285,189L286,191L288,191L289,190L290,191L292,190L293,192L293,194L294,194L296,196L296,197L296,199L294,200L295,201L296,201L298,200L299,201L301,200L301,201L303,201L305,200L306,199L306,200L307,201L309,199L311,199L313,200L315,201L315,203L317,205L317,207L318,210L317,212L314,214L314,215L315,217L315,219L313,220L312,220L311,221L308,221L308,223L310,225L311,226L312,227L311,230L312,231L312,232L310,232L308,232Z"},"france|region:Bourgogne-Franche-Comté":{"c":"france","d":"M337,276L335,276L336,278L334,278L335,280L333,280L332,281L331,282L331,280L330,278L328,278L327,280L325,280L325,278L324,278L322,280L320,279L319,278L317,277L315,276L315,274L316,272L316,271L316,269L316,268L317,265L316,263L316,262L316,260L315,259L315,258L315,256L314,253L313,251L313,249L311,247L310,246L309,245L309,244L311,240L311,239L310,237L310,235L308,233L310,232L312,232L312,231L311,230L311,228L311,226L310,225L308,224L308,221L311,221L312,221L313,220L315,220L314,217L315,216L314,214L316,212L318,210L318,208L317,205L316,204L315,201L313,200L311,199L313,197L314,197L315,193L314,191L315,190L315,188L317,188L319,188L321,188L322,188L324,187L327,188L327,186L329,187L329,188L330,187L332,188L333,189L334,190L335,191L335,193L336,193L336,195L336,196L335,198L336,197L338,200L339,200L341,199L341,200L341,201L342,201L343,202L343,203L344,205L344,206L346,207L344,208L345,209L346,209L347,208L347,209L347,211L348,212L350,212L351,212L352,212L353,211L354,211L354,212L356,210L358,211L358,209L358,210L359,211L361,212L362,210L363,210L365,209L367,210L368,209L371,209L370,207L372,206L373,206L375,207L376,206L378,207L379,207L379,208L380,209L381,209L382,210L381,212L382,213L382,212L384,213L385,214L386,216L387,217L384,219L385,220L386,222L386,223L387,224L388,223L389,225L390,226L392,226L394,224L394,226L395,226L396,228L396,229L397,230L398,228L400,228L401,229L401,228L402,226L402,225L404,225L405,224L407,224L408,223L409,224L411,224L413,224L412,222L413,221L413,219L412,217L413,216L414,216L414,215L417,215L418,211L420,211L420,209L421,208L422,208L421,209L422,208L424,207L425,206L428,204L429,205L430,208L431,209L432,209L434,208L435,208L437,207L439,208L440,210L441,211L444,210L444,209L446,208L447,210L449,211L451,212L453,213L453,214L454,215L455,215L458,217L460,218L461,218L462,219L462,221L463,222L462,223L461,225L462,227L464,226L465,229L466,229L466,231L464,232L462,231L461,232L462,234L460,235L459,235L459,237L458,238L458,239L459,240L462,239L464,239L464,240L464,241L463,242L462,243L460,243L460,246L458,248L457,250L455,252L454,253L453,254L452,255L451,256L452,257L450,258L449,260L448,260L447,261L445,261L442,264L443,266L443,268L442,269L442,271L443,271L442,273L441,274L439,276L437,277L435,279L433,281L431,283L432,285L431,287L430,289L429,290L430,291L429,292L428,294L426,295L425,298L424,300L422,301L421,301L418,301L417,301L416,300L416,299L415,299L414,297L412,298L412,300L411,300L410,301L407,301L407,299L406,299L405,297L403,297L403,295L402,294L400,294L401,293L399,291L397,291L397,288L395,288L394,288L393,289L391,290L390,289L389,289L387,288L386,290L386,291L385,292L385,295L384,297L384,299L383,300L383,302L382,304L382,305L381,307L379,307L379,305L379,304L377,303L378,301L377,300L376,300L375,301L374,302L373,301L372,302L371,302L370,301L369,301L367,301L366,303L366,305L365,306L363,308L362,308L361,307L360,307L359,306L359,307L357,307L355,306L353,307L353,308L351,308L350,306L348,306L348,303L348,302L348,301L349,301L351,300L351,297L351,295L351,294L351,292L350,290L348,290L347,291L346,290L345,289L344,289L343,288L341,287L341,284L340,283L340,281L339,280L338,279Z"},"france|region:Normandie":{"c":"france","d":"M167,130L168,128L170,128L172,128L173,128L176,130L177,130L181,131L184,131L185,132L187,131L188,132L191,132L192,132L194,133L196,134L198,136L200,135L203,135L207,133L209,131L211,130L213,129L215,128L217,128L219,128L217,127L215,127L211,126L210,125L210,124L210,122L211,119L212,118L213,116L213,114L214,113L216,112L217,111L219,111L220,110L223,109L226,107L228,105L230,105L233,104L236,104L237,104L239,103L241,103L242,102L244,102L247,101L250,99L252,98L255,95L257,94L258,95L259,95L259,96L261,97L262,98L263,99L264,101L267,103L268,104L269,109L270,110L271,111L269,112L268,113L268,114L267,115L269,115L269,116L268,116L268,118L268,119L268,120L268,121L268,123L268,125L269,126L270,125L270,126L269,128L268,129L268,131L269,133L270,135L270,137L271,138L270,139L268,138L267,140L266,141L266,144L266,146L265,147L264,149L262,149L259,150L258,149L258,150L258,151L259,154L260,156L258,156L259,158L258,160L256,160L255,162L255,164L253,166L251,166L250,165L248,165L247,164L246,164L246,166L244,166L242,167L240,167L238,168L236,169L235,170L235,172L236,174L236,175L237,176L239,177L240,178L239,179L240,181L240,183L239,184L238,187L237,187L234,188L233,188L232,189L233,191L233,193L235,195L233,196L232,197L231,196L230,194L229,193L227,193L225,193L224,193L222,191L222,190L220,190L219,189L218,188L219,187L218,184L218,181L216,180L213,180L212,181L210,182L209,182L208,184L207,184L207,185L205,185L205,184L203,185L203,182L203,181L201,181L200,181L199,178L200,177L199,176L198,175L196,176L195,177L193,177L193,178L192,178L189,177L188,178L187,178L186,178L185,179L183,179L181,181L181,178L179,179L178,179L179,180L177,181L177,179L174,177L172,177L172,176L170,176L170,177L168,178L167,176L164,176L163,175L161,174L159,175L159,176L157,177L156,178L155,179L153,178L152,177L151,177L151,176L150,174L150,172L149,172L149,170L148,169L149,169L150,170L152,170L153,169L155,168L152,166L150,163L149,163L149,162L149,159L149,158L148,157L149,156L149,154L150,152L150,148L149,147L148,144L149,142L149,141L149,138L150,136L148,137L147,135L147,134L146,130L144,128L142,128L142,126L142,123L141,122L141,120L140,119L140,118L141,118L142,117L142,114L141,112L140,111L138,111L139,110L139,108L141,109L142,109L143,110L145,111L147,111L148,112L149,112L153,113L155,112L155,111L157,110L159,110L161,111L163,111L163,114L164,116L162,117L161,117L161,119L162,123L164,126L165,127L165,129Z"},"france|region:Hauts-de-France":{"c":"france","d":"M351,131L351,133L349,132L348,132L347,131L346,132L344,131L344,132L343,134L341,134L340,135L339,135L337,136L337,137L337,139L338,140L337,142L339,142L339,143L341,143L340,145L339,145L337,145L336,145L336,147L337,149L335,150L335,151L337,151L338,152L337,153L336,155L335,155L334,157L333,158L332,159L331,161L330,162L328,161L327,160L327,157L326,158L325,156L323,157L323,155L322,154L320,152L320,150L319,149L319,147L317,147L316,147L315,149L314,148L313,149L310,149L308,149L306,148L305,150L303,150L302,148L301,147L299,149L298,148L295,147L295,146L293,145L290,144L289,143L288,144L287,145L286,143L284,144L283,143L281,143L281,142L278,143L277,143L275,143L274,144L272,144L271,143L269,143L268,141L267,140L268,138L270,139L271,138L270,137L270,135L269,133L268,131L268,129L269,128L270,127L271,125L269,126L268,125L269,123L269,122L268,120L268,119L268,118L268,116L269,116L269,115L268,116L268,114L268,113L269,112L271,111L270,110L269,109L268,104L267,103L264,101L263,99L262,98L261,97L259,96L259,95L258,94L257,94L259,92L260,89L261,87L263,86L264,88L265,88L267,89L267,86L265,86L264,85L263,84L262,83L263,79L265,78L266,79L266,78L264,77L263,76L264,74L264,70L264,69L266,69L264,67L264,63L264,60L265,58L265,56L265,55L264,51L265,50L267,50L268,49L268,48L270,47L272,46L273,45L275,45L276,44L281,44L283,43L284,42L286,43L287,42L288,41L291,40L293,41L294,41L298,39L299,40L299,43L300,44L301,47L299,48L300,51L301,54L304,54L305,56L306,57L307,59L308,59L309,60L310,60L311,58L313,57L314,56L316,56L317,56L318,55L319,56L321,58L321,59L322,59L323,61L322,62L323,64L323,67L323,68L324,70L326,71L329,71L330,69L332,70L331,71L333,71L335,71L336,73L337,77L337,78L337,80L339,82L339,80L343,79L345,80L348,79L350,79L353,82L353,83L356,83L356,84L355,85L354,87L354,89L353,91L356,91L356,92L357,94L356,95L355,96L354,97L354,99L356,100L357,100L357,103L358,103L358,106L357,107L357,109L356,110L357,111L357,112L356,114L354,115L354,117L353,119L351,118L350,119L352,122L351,123L352,124L351,125L351,127L351,128L351,129Z"},"france|region:Grand Est":{"c":"france","d":"M357,100L360,100L361,101L362,101L365,101L366,101L367,101L368,100L369,99L373,98L373,95L373,94L373,93L375,92L376,90L378,89L380,89L380,90L379,91L379,92L378,95L378,97L378,98L377,99L379,101L380,103L379,105L380,107L380,108L379,109L382,109L383,109L384,109L385,110L387,111L389,112L389,113L390,114L392,114L393,115L394,114L396,116L396,117L396,118L397,118L399,118L400,120L400,122L401,122L401,124L402,125L404,124L406,123L407,122L408,121L410,122L411,122L412,121L414,122L414,123L416,124L418,124L419,124L420,127L421,126L422,126L425,125L426,123L429,123L431,125L433,126L435,125L437,125L440,128L441,129L441,132L442,132L443,134L444,136L445,137L446,138L447,139L446,140L447,141L449,141L451,142L452,140L451,139L452,138L453,138L454,138L455,139L457,139L458,139L458,140L459,142L459,143L461,142L463,143L463,142L466,142L467,143L469,141L470,141L470,140L473,139L473,140L474,139L474,141L475,142L476,143L477,144L479,144L480,145L481,146L482,145L483,146L485,146L486,144L488,146L489,145L491,145L492,145L492,146L495,147L496,148L498,148L501,148L500,150L498,153L498,154L497,158L496,159L495,159L495,160L493,161L493,163L490,166L489,168L488,169L487,170L488,174L487,175L486,176L486,178L486,181L486,182L486,184L486,185L485,186L484,191L483,192L482,193L481,194L481,196L481,197L481,199L481,202L482,203L483,205L482,207L482,209L481,210L481,211L480,215L480,216L481,217L480,220L480,222L482,223L483,225L483,226L480,228L481,229L480,231L479,232L477,231L478,232L477,234L476,235L474,234L472,235L471,235L470,235L468,234L468,232L467,232L466,231L466,229L465,229L464,226L462,227L461,225L462,223L463,222L462,221L462,219L461,218L460,218L458,217L456,216L455,214L453,214L453,213L451,212L449,211L447,210L446,208L444,209L444,210L441,211L440,210L439,208L437,207L435,208L434,208L432,209L431,209L430,208L429,206L428,204L425,206L424,207L423,208L422,209L422,208L421,207L421,209L419,210L419,212L417,215L415,214L415,216L413,216L412,217L412,219L413,220L412,222L413,224L411,224L409,224L409,223L407,224L405,224L404,225L402,225L402,226L401,228L401,229L400,228L398,228L397,230L396,229L396,228L395,226L394,226L394,224L392,226L390,226L389,225L388,223L387,224L386,224L386,222L385,220L384,219L387,218L386,216L385,214L384,213L383,211L382,213L381,212L382,210L381,209L380,209L379,209L379,207L378,207L377,207L375,207L373,206L372,206L370,207L371,209L369,209L367,210L365,209L363,210L362,210L361,212L360,212L358,210L359,209L358,211L356,210L354,212L354,211L353,211L352,212L351,212L350,212L348,212L347,211L347,209L347,208L346,209L345,209L344,208L346,207L344,206L344,205L343,203L343,202L342,201L341,201L341,200L341,199L339,200L338,200L337,198L335,198L336,196L336,195L336,194L335,193L335,191L334,190L333,189L332,188L330,187L329,188L329,187L329,185L328,185L328,183L328,182L329,181L328,179L330,179L331,178L331,177L332,176L334,174L332,173L330,172L331,170L330,169L331,168L329,167L328,166L328,165L330,165L329,164L331,163L331,161L332,159L333,158L334,158L335,156L336,155L337,153L338,152L337,151L335,151L335,150L337,149L336,147L336,145L337,145L338,145L340,145L341,143L339,143L339,142L337,142L338,140L337,139L337,137L337,136L339,135L340,135L341,134L343,134L344,132L344,131L346,132L347,131L348,132L349,132L350,133L351,131L351,129L351,128L351,127L351,125L352,124L351,123L352,122L350,119L351,118L353,119L354,117L354,116L356,115L357,113L358,112L356,110L357,109L357,107L358,106L358,103L357,103Z"},"france|region:Pays de la Loire":{"c":"france","d":"M112,231L113,230L114,231L115,231L117,231L117,230L119,228L120,229L122,228L122,230L123,229L123,228L125,227L126,225L126,224L126,223L127,221L128,220L131,219L131,220L132,219L135,219L136,219L138,219L140,219L141,219L142,219L143,217L144,216L145,215L147,215L148,214L150,214L149,213L151,213L152,213L153,215L155,215L158,216L158,214L159,213L160,211L160,210L161,207L162,206L163,206L164,205L165,205L166,205L166,202L167,200L166,199L166,196L165,194L164,190L165,188L167,186L166,184L166,182L165,180L166,180L166,177L167,176L168,178L170,177L170,176L172,176L172,177L174,177L176,179L177,180L179,180L178,180L179,179L181,178L181,181L183,179L185,179L186,178L187,178L188,178L189,177L192,178L193,178L193,177L195,178L196,176L197,175L199,176L200,177L199,178L200,181L201,181L203,181L203,182L203,185L205,184L205,185L207,185L207,184L208,184L209,182L210,182L211,181L213,180L216,180L218,181L219,183L219,187L218,188L219,189L220,190L222,190L222,191L224,192L225,193L227,193L228,192L230,194L231,196L232,197L233,196L235,198L237,199L235,200L235,201L235,203L233,203L233,205L235,206L234,207L234,209L235,210L234,210L233,212L232,212L231,213L232,216L231,216L230,218L227,220L226,221L226,222L225,222L226,223L225,225L223,225L222,225L220,226L220,227L218,226L217,227L218,229L217,230L216,229L213,228L213,227L212,228L212,229L210,231L211,232L211,233L209,236L210,238L209,239L209,240L208,241L207,243L205,245L205,247L205,249L204,250L204,252L203,251L202,252L201,254L200,255L199,255L198,257L197,257L196,257L195,257L196,255L195,254L193,254L191,255L189,255L188,255L187,256L186,256L185,256L184,255L181,256L181,257L181,259L179,260L178,260L177,259L175,260L174,259L172,259L170,260L168,260L169,262L171,263L171,265L170,266L172,268L174,269L174,272L175,274L176,275L177,276L176,277L177,278L177,279L178,280L178,282L178,284L178,285L176,286L177,289L177,290L176,291L177,293L178,292L179,293L180,293L179,295L178,295L176,296L176,297L174,296L173,297L172,297L170,296L169,295L168,297L167,296L165,297L164,296L165,294L164,294L162,294L161,295L160,296L158,296L156,296L155,296L155,297L155,299L152,296L150,294L148,294L147,294L145,294L144,292L144,291L143,290L140,290L136,287L135,286L134,285L133,285L132,283L131,279L130,277L128,274L127,272L124,268L121,266L121,262L122,262L123,261L125,259L126,256L128,255L127,253L126,253L126,252L123,251L122,250L120,250L119,248L122,247L122,245L121,244L122,242L119,242L118,243L117,243L116,242L115,241L114,240L112,242L109,240L110,238L109,236L108,235L109,235L111,233L112,232ZM115,272L114,273L113,273L112,272L112,271L114,271ZM120,259L119,258L117,258L116,257L116,255L117,255L119,256L119,258L121,259L121,261L120,260Z"},"france|region:Bretagne":{"c":"france","d":"M73,162L74,161L76,161L76,159L77,158L78,157L76,156L78,154L78,153L81,153L82,155L83,155L85,154L86,153L88,153L89,152L90,152L90,154L92,153L93,152L94,152L95,154L96,155L97,155L97,156L96,157L97,158L99,158L99,160L100,161L101,162L101,163L103,165L103,167L105,168L107,170L107,171L107,173L108,172L110,172L111,171L113,169L115,168L116,167L116,166L117,166L118,166L120,166L122,165L122,167L121,168L122,168L123,166L125,170L126,170L127,169L128,169L128,167L129,167L130,167L132,168L132,170L132,171L134,173L133,170L132,168L133,166L134,165L135,164L137,165L139,165L138,166L138,167L138,169L141,170L145,170L148,169L149,170L149,172L150,172L150,173L151,176L151,177L152,177L153,178L155,179L156,178L157,177L159,176L159,175L161,174L163,175L163,176L166,176L166,180L165,180L166,182L166,183L167,186L165,188L164,190L165,193L166,196L166,199L167,200L166,202L167,204L165,205L164,205L163,206L162,206L161,207L161,210L160,211L159,212L158,214L158,216L155,215L153,215L152,213L151,213L150,212L150,214L148,214L147,215L145,215L144,216L143,217L143,218L141,219L140,219L139,219L136,219L135,219L132,219L131,220L131,219L129,220L128,221L126,222L126,224L126,225L125,227L123,228L123,229L122,230L122,228L120,229L119,228L118,229L117,231L116,231L114,231L113,230L112,230L111,231L110,231L110,229L113,229L112,228L110,227L109,227L107,227L105,226L104,228L103,227L100,228L98,227L97,225L96,225L97,224L97,225L99,225L101,226L102,225L103,224L102,221L102,220L100,221L99,221L97,222L96,223L95,222L94,223L92,223L92,222L89,223L88,223L87,225L88,227L89,228L87,228L87,226L87,225L87,224L87,222L87,221L86,220L85,219L85,217L86,216L88,215L87,214L87,215L85,217L85,218L83,216L82,215L80,215L80,213L79,215L77,215L75,213L74,211L74,210L74,209L74,207L74,209L73,211L71,210L69,210L66,208L65,209L64,209L62,208L61,206L60,203L58,202L58,203L58,205L55,205L54,204L52,204L51,204L51,203L50,204L50,205L50,207L49,207L47,207L46,207L43,207L43,205L44,205L44,203L44,201L43,199L42,197L41,196L39,195L38,194L37,195L35,194L34,193L32,193L32,191L33,191L35,191L37,190L38,191L40,190L41,190L43,190L45,189L47,191L48,190L48,189L49,187L48,186L48,185L47,184L45,184L42,182L41,182L40,184L38,186L39,183L38,182L39,181L38,181L39,179L38,177L39,176L39,179L40,179L43,179L44,179L45,180L47,180L48,179L49,180L51,180L49,179L47,178L48,177L46,177L43,177L43,176L45,174L44,174L41,175L40,175L37,176L35,175L34,176L31,176L32,174L32,173L31,171L32,170L33,168L32,167L33,166L34,164L35,163L38,163L39,162L40,162L41,161L42,160L45,161L46,160L48,159L50,159L51,160L53,161L53,159L54,159L57,158L59,159L60,158L61,158L62,157L62,158L62,160L63,161L64,161L65,162L66,163L66,162L66,160L68,159L69,159L71,159L72,160L73,160L74,161ZM20,169L20,167L22,167L22,168L21,169ZM77,219L76,219L74,218L77,218ZM84,234L86,234L86,236L88,237L89,237L88,238L85,238L84,238L82,236L82,234L82,233L84,233Z"},"france|region:Nouvelle-Aquitaine":{"c":"france","d":"M254,298L255,297L256,296L258,294L259,295L260,295L261,295L263,296L264,294L265,296L267,294L266,292L268,292L269,294L272,293L273,293L275,293L278,294L279,294L281,294L282,294L283,294L285,294L287,294L287,296L288,297L287,298L288,299L289,299L291,299L292,300L292,302L294,302L294,304L295,304L296,307L297,308L297,310L297,311L297,313L297,315L299,316L298,318L299,319L297,320L297,321L296,323L294,325L292,326L290,327L292,329L292,330L294,332L295,333L296,335L295,335L295,337L294,337L294,339L294,341L295,342L295,343L295,346L294,349L295,350L294,351L292,351L291,350L290,349L289,350L289,352L289,354L287,354L286,356L285,357L283,359L282,361L283,363L282,365L282,367L280,367L279,369L280,371L280,372L280,373L279,373L277,373L274,373L273,374L271,373L271,374L268,375L268,376L267,375L265,375L264,373L263,372L262,371L261,370L259,369L258,370L257,369L255,370L254,370L252,371L253,375L252,376L253,378L252,379L250,380L250,382L249,382L248,383L247,384L249,384L248,386L247,387L246,387L245,389L242,389L242,391L239,394L237,396L235,396L236,398L236,400L236,402L238,402L238,404L238,405L237,406L235,406L233,406L232,405L231,406L231,407L230,409L231,409L232,410L233,411L232,413L231,415L230,415L229,416L231,418L230,419L228,418L227,418L227,419L225,420L225,421L223,422L223,423L222,424L220,423L219,421L218,421L217,422L215,422L214,422L213,424L211,424L210,424L207,425L205,424L203,424L202,425L202,426L201,426L199,426L198,427L198,428L198,429L198,430L195,428L196,428L194,425L194,427L193,427L191,427L189,428L187,429L186,430L188,431L187,432L188,435L186,435L187,438L186,440L185,441L185,442L185,443L184,444L184,445L185,445L185,447L186,447L188,447L190,447L191,447L191,449L192,449L193,451L193,452L193,453L192,454L192,456L193,457L193,456L195,456L194,458L194,459L195,460L195,462L193,461L192,463L193,464L192,467L191,467L191,470L189,469L189,470L188,472L187,473L186,474L186,475L186,477L185,477L183,477L183,478L182,479L182,483L180,483L181,486L181,487L179,488L178,489L177,490L175,490L173,488L172,489L171,491L170,489L169,487L167,486L166,484L164,484L164,483L163,480L162,480L161,481L159,481L157,480L155,480L153,479L150,477L149,476L148,477L147,475L144,474L144,475L142,474L141,473L142,472L143,470L141,471L140,472L139,475L136,474L135,472L137,470L137,468L138,467L139,466L139,463L138,462L137,462L134,461L132,461L131,463L130,462L129,461L128,459L127,459L125,460L124,457L123,457L123,455L124,455L129,454L131,453L132,450L134,447L136,445L137,443L138,440L138,438L139,433L141,427L143,419L144,415L146,405L148,397L148,394L148,392L149,391L150,388L151,386L152,386L153,387L155,388L157,387L157,386L156,384L154,382L152,380L151,381L150,384L149,385L148,387L148,383L150,376L151,368L152,362L154,352L154,348L154,345L154,344L154,342L155,340L157,338L157,337L158,337L159,339L159,340L160,341L161,343L163,344L164,346L166,348L167,350L169,353L169,355L169,358L171,364L173,366L174,368L175,367L173,365L173,363L172,362L172,360L172,357L171,353L171,351L170,349L169,346L168,343L166,341L163,338L162,338L161,337L161,336L159,334L158,333L156,333L155,331L153,330L152,329L152,325L153,324L156,324L155,322L156,321L157,321L158,320L159,318L159,317L158,314L159,314L159,311L158,308L157,306L156,306L154,305L154,304L155,303L155,302L156,301L157,300L158,299L158,296L160,296L161,295L162,294L164,294L165,294L165,295L165,297L166,297L168,297L169,295L170,295L172,297L173,298L174,296L175,297L176,296L178,295L179,295L180,293L179,293L178,292L177,293L176,291L177,290L177,289L177,287L177,285L178,284L177,283L177,281L177,279L177,278L176,277L177,276L176,275L175,274L174,272L175,269L172,268L171,266L171,265L171,263L170,262L168,260L170,260L172,259L173,260L175,260L177,259L178,260L179,260L181,259L181,257L181,256L184,255L185,255L186,256L187,256L188,255L189,255L191,255L193,254L194,255L196,255L195,257L196,257L197,257L198,257L198,255L200,255L201,254L202,252L203,251L203,252L205,254L207,254L208,255L209,255L209,256L208,257L210,258L211,257L212,258L213,258L213,260L213,261L213,262L213,264L215,264L218,265L220,264L222,263L224,264L223,262L223,261L225,261L225,262L228,263L228,265L228,267L230,269L232,271L232,273L232,274L234,275L235,276L236,278L235,279L235,281L235,282L235,284L236,285L238,286L239,285L239,287L242,287L244,289L244,291L244,292L246,293L245,296L246,295L246,297L248,296L250,296L250,295L252,295L253,296L254,297ZM190,460L191,461L190,461L190,462L191,462L192,460L191,459ZM190,466L191,465L190,464L190,462L189,463L189,466ZM144,301L145,300L146,300L146,301L149,301L150,303L151,303L152,304L151,305L149,304L147,303L145,302L143,302L142,301L141,299L143,298L144,300L143,300ZM152,321L151,320L150,318L148,317L147,315L147,314L147,313L146,310L148,311L150,313L152,314L152,315L153,317L154,319L153,321L154,322L152,324L152,323Z"},"france|region:Occitanie":{"c":"france","d":"M265,505L262,504L263,502L261,502L259,501L257,502L256,500L253,500L252,501L251,503L250,501L250,500L249,499L247,497L246,496L244,497L243,496L242,496L240,497L239,496L238,494L238,493L236,493L233,492L232,491L230,492L228,490L225,489L223,489L222,488L220,489L220,491L219,492L219,493L220,496L220,497L217,497L214,496L212,496L210,497L209,497L207,495L206,496L206,497L205,498L204,496L203,495L202,495L201,494L200,494L198,495L197,495L195,496L192,497L190,496L190,495L189,494L187,490L186,491L183,489L182,488L181,487L181,486L180,483L182,483L182,479L183,478L183,477L185,477L186,477L186,475L186,474L186,473L188,472L189,470L189,469L191,470L191,467L192,467L193,464L192,464L193,461L195,462L195,460L194,459L194,458L195,456L194,455L193,457L192,456L192,454L193,453L193,452L193,451L192,449L191,449L191,447L190,447L188,447L187,447L185,447L185,445L184,445L184,444L185,443L185,442L185,441L186,440L187,439L186,435L188,435L187,432L188,431L186,430L187,429L188,428L191,427L193,427L194,427L194,425L196,427L195,428L197,430L198,429L198,428L198,427L199,426L201,425L202,426L202,425L203,424L204,424L207,425L210,424L211,425L213,424L214,422L215,422L217,422L218,422L219,421L220,422L222,424L223,423L223,422L225,422L225,420L227,419L227,418L228,418L230,419L231,418L230,417L230,415L231,415L232,413L233,411L232,410L231,409L230,409L231,407L231,406L232,405L233,406L235,406L237,406L238,405L238,404L238,402L237,402L236,400L236,398L235,396L237,396L238,395L239,394L242,391L242,389L245,389L246,387L247,387L248,386L249,384L247,384L248,383L249,382L250,382L250,380L252,380L253,378L252,376L253,375L252,371L254,370L255,371L257,369L258,370L259,369L261,370L262,371L263,372L264,373L265,374L266,376L268,376L268,375L271,374L271,373L273,373L274,373L277,373L278,374L278,376L279,377L279,379L280,382L281,382L281,384L281,385L281,387L281,388L282,390L281,392L283,393L283,391L284,391L286,390L287,390L288,391L289,392L292,392L294,391L294,389L296,387L297,384L298,383L298,382L298,381L299,379L300,378L301,377L303,376L304,376L305,377L305,378L305,380L306,379L308,379L308,380L309,381L309,383L310,384L311,383L311,385L311,386L311,390L313,391L314,388L315,387L315,386L316,385L316,383L316,381L318,381L317,380L318,378L319,377L320,379L322,379L323,378L323,377L323,376L325,376L327,374L328,374L329,375L330,376L331,379L331,380L331,381L332,382L333,382L335,381L337,382L337,380L338,379L339,379L340,381L342,381L343,382L345,384L346,385L346,386L347,386L348,389L348,391L348,393L350,395L352,398L352,401L354,402L355,404L355,406L355,408L355,409L358,408L358,409L360,409L360,410L361,411L362,412L364,411L364,410L364,409L365,409L366,408L367,408L369,408L368,410L370,411L370,408L373,408L374,409L375,410L377,410L378,411L378,412L379,413L379,415L381,414L381,416L381,420L382,422L383,422L384,422L386,425L386,427L385,427L385,428L384,429L382,430L382,431L380,432L378,433L379,435L379,437L379,438L378,439L378,441L378,443L377,443L374,442L373,443L372,444L370,447L372,448L371,449L370,450L367,451L365,453L363,454L363,456L360,455L358,454L358,453L359,452L357,451L356,451L354,451L352,452L350,453L347,455L345,457L342,459L341,460L340,460L338,462L336,464L334,467L332,466L331,466L329,466L327,467L324,469L323,470L321,473L319,475L317,478L317,480L315,484L315,485L316,486L315,490L315,493L315,496L315,499L315,502L315,504L316,506L317,508L319,508L319,510L320,511L321,513L319,512L317,513L316,511L315,510L314,511L313,510L312,510L311,511L308,511L306,512L306,513L304,514L304,513L302,513L300,514L300,515L300,518L298,517L297,517L295,518L293,518L292,517L291,516L287,514L286,513L284,512L281,513L280,513L278,514L278,515L277,516L274,517L273,516L272,515L271,513L271,511L269,511L267,510L265,509L264,509L262,509L262,508L263,506L263,505ZM272,510L272,512L274,512L273,510ZM190,466L188,464L190,462L190,464L191,465ZM190,460L191,459L192,460L191,462L190,462L190,461L191,461L191,460Z"},"france|region:Auvergne-Rhône-Alpes":{"c":"france","d":"M381,307L382,305L382,304L382,302L383,300L384,299L384,297L385,295L385,292L386,291L386,290L387,288L389,289L390,289L391,290L393,289L394,288L395,288L397,288L397,291L399,291L401,292L400,294L402,294L403,295L403,297L404,297L406,299L407,298L407,301L409,301L411,300L412,300L412,298L414,297L415,299L416,299L416,300L417,301L418,301L421,301L422,301L423,300L424,298L426,295L428,294L429,292L430,293L433,295L432,298L432,299L432,301L431,302L428,302L427,303L426,305L427,305L426,308L427,307L429,308L431,307L432,307L434,306L434,305L436,304L438,303L439,301L437,301L436,300L436,298L437,296L438,295L440,294L440,295L442,296L442,295L445,294L445,293L446,292L447,293L449,292L451,292L454,292L457,292L456,295L457,296L458,297L460,298L459,300L458,303L458,304L457,305L457,306L461,307L461,309L461,311L463,310L464,311L465,313L466,315L466,316L467,318L466,319L466,321L464,321L462,322L459,323L459,324L459,326L459,329L461,331L463,332L464,333L465,333L467,333L466,336L467,337L467,339L467,341L469,341L469,342L471,342L471,344L473,345L474,346L474,347L474,348L473,349L473,350L472,352L473,353L473,354L472,355L470,357L470,356L469,356L466,357L466,358L465,359L464,359L464,361L462,362L461,360L459,360L458,361L457,361L456,361L454,363L452,362L451,363L450,364L448,364L448,366L447,366L445,366L444,366L443,364L442,363L441,364L439,363L438,364L439,366L438,369L439,370L441,369L442,371L443,372L444,373L444,375L444,377L442,376L440,377L440,378L438,377L437,378L435,377L434,378L432,380L431,379L430,380L429,380L428,381L429,381L427,383L426,384L424,384L423,386L424,387L423,388L422,389L421,389L420,390L416,389L417,392L416,393L415,395L416,396L418,398L416,398L416,399L414,399L412,398L410,398L410,400L410,401L411,401L410,402L409,402L408,402L409,404L409,405L410,405L411,407L412,406L413,407L416,407L416,408L417,409L417,410L419,410L418,412L419,415L418,416L419,416L417,417L416,415L415,415L414,416L415,417L414,417L413,418L412,419L410,419L409,417L407,417L407,414L406,414L404,414L402,413L401,414L399,414L398,412L398,410L399,409L396,410L395,410L394,409L392,410L389,412L387,412L385,414L385,412L384,411L384,409L383,408L381,408L379,409L378,408L378,410L378,411L377,411L375,410L374,409L373,408L371,408L370,410L368,411L369,408L367,408L366,408L365,409L364,409L364,410L364,411L362,412L361,411L360,410L360,409L358,409L358,408L356,409L354,408L355,406L355,404L354,402L353,401L352,398L351,395L349,393L348,391L348,389L347,386L346,386L346,385L345,384L343,382L342,381L340,381L339,379L338,379L337,379L337,382L335,381L333,382L332,382L331,381L331,380L331,379L330,377L329,374L328,374L327,374L325,375L323,376L323,377L323,378L322,379L321,380L319,377L318,378L317,380L318,381L316,381L316,383L316,385L315,386L315,387L314,388L313,392L311,390L311,387L311,385L311,383L310,384L309,383L309,381L308,380L308,379L306,379L305,380L305,378L305,377L304,376L303,376L302,377L300,378L299,379L298,381L298,382L298,383L297,384L296,386L294,389L294,391L292,391L290,391L288,391L287,390L286,390L284,391L283,391L283,393L281,392L281,390L281,388L281,387L281,385L281,384L281,382L280,382L279,379L278,377L278,376L278,374L277,373L279,373L280,373L280,372L280,371L279,369L280,367L282,367L282,365L283,364L282,361L283,359L284,358L286,356L287,354L289,354L289,353L289,351L290,349L291,350L292,351L294,351L295,351L294,349L295,347L295,343L295,342L294,341L293,340L294,337L295,337L295,336L296,335L295,333L294,332L293,330L292,329L290,327L292,326L293,324L296,323L297,321L297,320L299,319L298,318L299,316L297,315L297,313L297,311L297,310L297,308L296,307L295,304L294,304L294,303L293,301L292,300L291,299L290,300L288,299L287,298L288,297L287,296L287,294L287,292L287,291L289,289L293,289L294,288L296,288L299,287L299,285L298,284L299,283L298,281L299,281L300,281L300,280L302,278L303,277L305,278L306,277L307,277L310,275L312,273L315,274L315,276L317,277L319,278L320,279L321,280L324,278L325,278L325,280L327,280L328,278L330,278L330,279L330,281L332,281L333,280L335,280L334,278L335,278L335,276L337,276L338,279L339,280L340,281L340,283L340,284L342,286L342,288L344,289L345,288L346,289L347,291L348,290L350,290L351,292L351,293L351,295L351,297L351,300L350,300L348,301L348,302L348,303L347,305L350,306L351,308L353,308L353,307L355,306L357,307L359,307L359,306L360,307L361,307L361,308L363,308L365,306L366,305L366,303L367,301L369,301L370,301L371,302L372,302L373,301L374,302L375,302L376,300L377,300L378,301L377,303L379,304L379,305L379,306L380,307ZM388,406L387,407L388,407L388,409L389,409L391,410L393,407L394,406L392,404L391,403L389,404L388,405Z"},"france|region:Provence-Alpes-Côte d'Azur":{"c":"france","d":"M467,387L468,389L467,391L467,392L466,392L465,393L464,394L465,396L465,397L466,398L467,399L466,400L466,403L467,404L469,406L470,408L470,409L472,411L473,410L475,411L476,412L479,412L479,413L480,414L482,415L484,414L485,416L486,415L488,416L489,415L491,414L493,414L495,413L496,412L497,412L497,413L497,414L499,417L499,419L497,420L497,421L497,423L495,424L494,425L493,426L492,428L491,429L492,432L491,435L488,437L487,438L485,438L484,439L482,439L481,441L480,442L478,441L478,442L477,445L477,447L476,446L475,447L473,447L471,448L470,449L470,451L470,453L468,454L467,454L466,455L464,456L463,455L462,456L462,458L461,459L460,460L460,461L457,463L458,464L460,464L461,464L460,465L460,467L459,468L458,469L457,468L456,468L453,470L452,470L450,471L448,471L448,472L448,474L447,474L446,473L445,472L443,473L442,473L441,473L440,474L440,476L440,478L438,477L439,475L437,474L435,475L435,474L431,474L430,473L430,475L429,476L428,477L427,477L426,475L426,474L425,473L423,472L421,472L420,470L418,470L418,471L416,470L415,468L414,469L412,469L409,469L408,469L407,468L408,467L408,465L407,465L408,463L406,461L405,461L404,462L402,462L400,462L395,463L394,462L392,459L392,457L390,457L389,458L388,458L387,460L388,461L388,463L385,462L382,462L380,462L377,461L376,461L377,459L377,457L376,457L374,456L372,456L369,457L363,456L363,454L365,453L367,451L370,450L370,449L372,448L371,448L371,445L373,443L374,442L376,443L378,443L377,442L378,439L379,438L379,437L379,435L378,433L380,432L382,431L382,430L384,429L385,428L385,427L386,427L386,425L384,423L383,422L382,422L381,420L381,416L381,414L379,415L379,413L378,412L378,410L378,408L379,409L381,408L383,408L384,409L384,411L385,412L385,413L387,412L389,412L391,410L394,409L395,410L396,410L399,409L398,410L398,412L399,414L401,414L402,413L404,414L405,414L407,414L407,417L409,417L410,419L412,419L413,418L414,417L415,417L414,416L415,415L416,415L417,416L419,417L418,416L418,415L419,412L419,410L417,410L417,409L416,408L416,407L413,407L412,406L411,407L410,406L409,405L409,404L408,402L409,402L410,402L411,401L410,401L410,400L410,398L412,398L414,399L415,400L416,398L418,398L416,396L415,395L416,393L417,392L416,389L420,390L421,389L422,389L423,388L424,387L423,386L424,384L426,384L427,383L429,382L428,381L429,380L430,380L431,379L432,380L434,378L435,377L437,378L438,377L440,378L440,377L442,376L443,378L444,376L444,374L443,372L442,371L442,369L439,370L438,369L438,366L438,364L439,363L441,364L442,363L443,364L444,365L445,366L446,366L448,366L448,364L449,363L451,363L452,362L453,362L454,363L455,365L455,366L456,368L458,368L459,369L459,370L459,372L459,374L461,375L463,377L465,377L466,376L468,377L469,377L470,378L469,380L470,381L470,382L471,384L472,385L470,385L469,385L468,386ZM394,450L394,452L393,453L393,455L395,455L396,459L398,458L399,459L400,458L401,457L402,456L402,454L399,455L397,452L396,452L394,451ZM451,478L452,477L453,476L453,478ZM450,479L449,478L451,478ZM444,478L444,479L442,480L440,479L442,479ZM388,406L389,404L390,403L392,404L394,405L393,406L391,410L389,409L388,409L387,408L387,407Z"},"france|region:Corse":{"c":"france","d":"M575,534L575,536L575,537L576,539L576,543L575,544L575,546L573,547L571,548L572,549L573,548L574,548L574,550L572,551L572,552L571,554L571,556L570,557L570,558L571,559L570,561L568,561L567,560L566,560L564,560L565,558L564,557L562,556L560,555L558,555L557,555L555,555L555,554L554,553L553,553L552,551L551,550L551,548L552,548L553,547L555,546L556,545L553,544L552,543L550,544L550,542L548,543L546,542L547,541L548,540L547,539L548,539L549,538L550,537L550,535L550,534L549,532L548,532L547,533L545,533L544,533L543,534L543,532L542,531L542,530L544,530L544,528L545,527L547,526L547,524L546,523L545,522L544,522L542,522L540,520L540,518L539,515L541,514L544,514L543,512L542,511L542,510L540,509L539,510L539,508L541,507L540,506L542,505L543,502L542,501L542,500L544,499L544,498L546,497L547,497L548,495L550,494L551,493L553,493L556,492L558,491L558,488L560,487L562,486L563,487L564,486L567,489L568,488L568,487L569,486L568,484L568,482L567,481L568,479L567,477L568,476L568,474L568,472L570,471L572,472L572,473L573,474L573,476L574,478L574,482L574,484L573,489L575,491L576,494L577,494L577,497L577,499L578,500L578,502L578,504L578,507L579,510L579,512L580,515L580,518L580,520L579,521L577,525L576,526L575,528L575,530L575,533Z"},"france|fleuve:la Seine":{"c":"france","l":"M377,234L377,233L376,232L377,232L377,231L377,230L376,229L376,227L375,225L375,224L373,224L373,223L373,222L372,220L371,219L370,219L370,218L371,217L371,216L372,215L371,215L371,214L370,214L370,213L370,212L369,210L368,208L368,207L367,206L365,204L364,203L364,201L363,200L362,200L362,199L361,200L357,196L356,196L356,195L355,195L355,194L354,193L353,190L352,189L350,187L349,186L348,183L347,182L346,181L347,181L345,179L344,179L342,179L341,178L340,177L339,177L338,178L337,178L336,179L335,179L334,180L333,179L333,180L332,181L331,181L330,181L329,182L328,182L328,183L327,182L326,182L326,183L325,183L324,184L323,185L321,184L320,184L320,185L319,185L318,186L317,186L316,186L314,186L309,187L308,187L307,186L306,185L305,185L304,184L305,184L305,183L305,182L304,181L303,181L302,181L302,179L301,179L300,179L299,179L297,178L297,177L296,176L295,176L295,175L295,174L294,172L292,170L293,169L293,168L294,167L293,167L293,166L293,165L292,164L292,162L291,161L289,160L288,161L287,162L286,162L286,161L286,160L287,159L288,158L289,157L290,156L289,155L288,156L287,156L286,157L285,157L285,158L284,159L282,159L282,158L283,156L284,156L284,155L284,154L283,153L281,153L280,153L280,154L279,156L278,156L278,155L278,154L277,153L276,152L271,154L269,154L268,153L267,152L265,152L264,152L265,151L267,149L266,149L265,149L263,150L262,151L262,150L261,150L261,149L260,148L259,147L258,146L258,145L257,145L256,143L255,143L255,142L255,141L256,141L256,140L256,139L255,139L254,139L253,141L252,141L251,141L251,140L251,139L251,138L252,137L251,136L245,135L243,136L242,136L242,135L243,134L244,134L246,134L247,133L247,132L246,130L246,128L244,128L243,129L242,132L242,133L241,133L240,133L239,132L239,131L240,130L240,129L240,128L240,126L238,126L237,127L238,129L238,130L237,130L237,131L236,129L236,128L236,127L235,126L235,125L234,124L233,123L232,123L231,124L231,125L230,127L229,128L228,128L227,128L226,126L225,125L224,125"},"france|fleuve:la Loire":{"c":"france","l":"M314,253L313,252L313,251L313,250L313,249L313,248L312,247L311,246L310,246L309,244L309,243L311,240L311,239L311,238L311,237L309,234L308,233L306,231L305,230L304,229L304,228L303,227L294,221L293,220L290,220L289,220L289,219L288,219L288,218L286,217L286,216L285,216L282,215L281,215L280,215L279,215L278,215L278,214L277,214L276,213L273,213L272,213L272,214L271,214L267,216L266,217L265,219L264,219L264,220L263,222L262,222L261,223L259,225L259,226L257,226L256,227L251,231L250,232L249,234L249,235L248,235L247,235L236,240L233,240L232,239L229,239L223,240L221,241L220,242L219,243L218,243L217,244L216,245L210,248L207,248L206,248L205,249L203,247L202,247L201,247L200,246L199,246L197,243L196,243L193,240L193,239L192,238L191,238L189,237L188,237L186,237L184,237L183,237L180,237L180,238L179,238L178,239L177,239L176,239L172,238L170,237L166,238L161,238L159,238L157,239L156,239L155,239L154,240L148,244L147,246L145,246L144,247L143,247L142,247L141,247L139,246L138,246M317,264L316,263L316,262L316,261L316,260L316,259L315,258L315,257L315,256L314,255L314,254L314,253M360,381L360,383L359,384L358,384L357,383L355,382L353,380L350,379L349,378L349,377L349,375L349,374L349,373L348,373L348,372L349,371L350,370L350,369L349,368L349,367L349,366L349,365L349,364L349,363L350,362L349,361L350,361L351,360L352,360L353,360L354,360L356,359L357,357L357,356L357,355L357,354L358,353L359,353L360,351L361,350L361,349L361,347L361,346L362,344L361,343L361,342L362,341L361,339L361,338L361,337L360,336L359,335L360,334L360,332L360,330L359,329L359,327L358,326L357,324L356,324L355,322L353,320L353,319L353,318L353,317L354,316L356,314L356,313L355,312L355,309L355,308L354,306L353,304L352,303L352,301L352,300L351,299L351,298L351,297L351,296L351,294L351,293L351,292L350,291L349,291L348,291L347,290L346,290L346,289L345,289L344,289L344,288L343,288L342,287L341,287L342,286L342,285L342,284L341,283L340,282L340,281L339,280L338,280L338,279L337,277L337,276L336,276L334,274L331,272L330,271L327,271L326,270L325,270L324,269L323,266L322,265L321,264L320,263L319,263L318,264L317,264"},"france|fleuve:la Garonne":{"c":"france","l":"M230,500L230,498L229,497L228,496L226,496L225,495L224,495L222,494L221,493L221,492L223,488L222,487L222,486L221,484L220,484L219,483L219,482L218,480L218,478L217,478L216,477L216,476L217,475L218,475L219,474L220,474L223,475L224,474L227,475L228,475L230,474L231,472L233,471L238,469L240,467L241,465L243,464L244,463L245,460L246,459L247,455L248,454L250,453L252,451L251,447L248,441L247,440L247,439L247,438L245,437L245,436L245,435L243,433L242,430L242,429L241,428L241,427L240,426L239,426L238,424L238,423L237,422L236,421L235,421L234,421L232,422L231,421L229,421L228,420L227,419L226,418L225,418L224,417L221,416L220,416L219,415L219,414L218,413L212,411L210,411L209,411L209,410L209,408L209,407L208,406L208,405L208,403L207,403L207,402L206,402L205,402L204,401L202,398L202,397L201,397L200,396L199,395L198,395L196,394L195,393L195,392L194,393L192,393L188,393L187,393L186,392L183,386L182,386L180,385L178,382L177,381L177,379L176,378L175,378L175,377L176,375"},"france|fleuve:le Rhône":{"c":"france","l":"M516,279L515,280L515,281L514,282L513,283L512,284L506,290L504,292L503,292L503,293L501,294L500,294L495,294L488,294L487,294L486,296L483,297L481,298L480,299L479,300L472,303L469,306L468,306L467,306L467,305L466,303L466,302L465,301L462,297L462,295L461,295L460,294L461,294L460,293L460,292L459,292M432,304L431,304L430,304L429,304L428,305L427,306L426,308L424,308L424,309L423,310L422,310L421,310L421,313L422,317L422,319L421,321L420,325L420,326L420,327L419,327L418,327L417,328L417,329L417,330L417,331L417,332L417,333L415,334L415,335L414,335L413,335L412,332L411,331L408,329L407,327L406,325L404,323L403,323L402,324L400,327L400,328L399,328L398,328L397,327L396,327L395,326L394,326L392,326L390,326L389,326L388,327L387,327L385,328L385,329L385,330L384,330L383,331L384,332L384,334L383,336L383,338L383,339L384,340L385,341L385,343L382,345L381,347L381,349L382,352L382,353L382,354L383,354L383,355L383,356L383,357L383,359L384,361L384,363L384,364L384,365L385,366L385,367L385,368L385,369L385,370L386,371L387,373L387,374L387,375L386,378L385,379L385,380L384,381L383,382L383,383L382,383L382,385L383,385L383,387L384,388L383,390L382,392L381,393L381,395L380,400L379,402L379,403L379,405L379,411L379,412L380,414L381,415L381,417L381,419L381,420L382,421L383,421L384,422L387,425L386,426L385,426L385,427L383,430L381,431L379,432L379,436L379,438L377,441L378,442M378,442L378,442M378,442L377,443L376,442L374,442L372,443L372,444L371,445L370,446L371,447L372,447L372,448L371,448L370,449L369,449L369,450L367,451L369,456M378,442L377,445L378,445L379,446L380,448L381,449"},"france|fleuve:le Rhin":{"c":"france","l":"M530,219L529,218L528,217L526,217L521,217L521,218L520,219L521,219L520,220L520,219L520,222L520,223L519,224L519,225L518,224L517,224L516,224L513,224L511,224L510,224L509,223L509,222L507,222L506,222L504,223L503,224L502,224L502,225L500,226L495,226L494,225L492,225L491,226L490,227L489,227L486,228L484,227L483,227L483,226L483,225L482,224L481,222L480,221L480,220L480,219L480,218L480,217L480,215L480,214L480,213L481,212L481,211L481,210L481,209L482,208L481,207L482,206L482,205L483,205L483,203L481,200L481,198L481,197L481,196L481,195L482,194L482,193L484,190L484,189L484,188L484,187L485,186L485,185L486,185L486,184L486,183L486,182L486,181L486,179L486,178L487,176L487,175L488,174L487,173L487,171L488,169L489,167L490,166L490,165L491,164L492,163L493,163L493,161L494,161L495,160L495,159L496,159L497,158L497,157L499,153L500,150L500,149L501,149M501,149L503,148L503,146L506,141L506,135L506,134L507,133L509,130L508,129L510,126L509,124L509,123L509,122L508,122L507,122L508,121L507,120L506,117L506,116L506,115L505,113L504,112L504,110L504,109L504,108L505,107L506,107L507,106L507,105L507,104L506,105L505,105L505,104L505,103L504,102L504,101L503,100L502,99L502,98L502,96L502,94L498,90L497,90L496,90L491,92L490,93L488,94L487,95L485,95L485,94L485,93L482,91L481,90L481,89L480,87L479,86L479,85L478,84L477,84L476,82L475,81L474,81L474,80L476,80L476,79L475,78L475,77L474,77L474,76L474,75L475,74L475,73L474,71L472,71L471,71L469,71L467,70L465,68L462,63L461,63L461,62L460,61L460,60L460,59L459,58L459,57L459,56L458,56L457,55L456,54L455,53L454,52L453,51L452,50L451,49L452,48L453,47L454,46L451,46L451,45L451,44L451,43L451,42L451,41L450,40L451,39L450,38L448,37L447,36L446,36L447,35L447,34L446,33L446,32L445,32L444,32L444,30L443,31L442,30L442,29L442,28L443,28L443,27L442,27L441,26L441,25L441,24L442,23L441,22L440,22L439,21L440,20L441,20L442,19L442,18L441,18L441,17L441,16L441,15L440,15L440,14L440,13L441,13L440,12L439,11L439,10L438,9L436,9L436,8L436,7L436,6L436,5L434,5L433,5L433,4L431,2L430,2L430,1L430,0"},"france|fleuve:la Dordogne":{"c":"france","l":"M304,340L303,340L302,339L300,338L299,338L298,338L297,340L296,341L295,341L295,344L295,345L295,347L295,348L295,349L294,350L293,351L292,350L291,350L290,349L289,349L289,351L289,352L288,353L288,354L287,356L286,356L285,357L284,358L283,359L281,359L280,359L279,359L279,360L278,359L277,360L276,361L275,363L275,364L272,366L272,367L271,368L272,369L270,369L269,370L268,370L269,371L268,371L268,372L269,373L269,374L268,375L268,376M268,377L266,377L264,376L263,375L262,375L261,376L259,378L258,379L257,379L257,380L256,379L255,379L255,378L254,378L253,378L252,378L249,379L248,379L248,380L247,380L246,380L245,381L243,382L243,381L243,380L242,381L241,380L240,381L238,379L237,379L237,380L235,380L234,380L233,379L232,379L231,378L230,378L229,377L228,377L228,379L226,379L212,378L211,378L210,378L209,378L207,377L206,377L207,377L206,378L205,379L204,380L199,379L198,378L197,377L196,378L194,378L192,379L191,379L190,378L189,377L189,376L189,375L188,376L187,374L186,374L185,374L185,373L184,372L183,372L180,372L179,370L179,369"},"france|fleuve:la Marne":{"c":"france","l":"M402,213L401,213L400,213L399,212L398,211L396,207L396,205L394,204L393,203L393,202L392,200L392,199L392,197L392,196L392,194L392,192L392,191L392,190L391,190L392,189L392,188L392,187L392,186L392,183L392,182L391,181L390,179L388,176L388,175L388,174L387,174L386,173L385,173L384,173L382,173L380,172L379,172L376,172L374,172L373,171L371,169L370,167L370,166L370,165L369,164L368,162L367,161L367,160L366,160L365,159L364,158L363,157L362,155L361,154L359,153L356,151L354,151L351,150L350,150L350,149L348,149L346,148L343,149L341,148L333,148L332,149L330,150L329,151L328,151L327,152L327,153L326,153L326,154L324,154L323,154L322,154L321,154L320,154L319,155L318,156L317,156L315,156L314,155L315,154L315,153L314,153L312,153L311,154L312,155L311,156L310,156L309,157L308,158L307,157L306,157L305,157L304,158L305,159L304,160L301,160L298,160L297,161L297,162L296,162L295,162L295,163L296,163L296,164L296,165L295,164L294,163L293,163L292,163"},"france|montagne:les Alpes":{"c":"france","d":"M600,321L554,312L533,313L516,321L503,333L492,344L486,357L485,373L487,389L491,405L491,409L491,417L483,427L472,434L463,438L448,442L443,442L435,443L421,438L408,427L399,409L398,387L401,367L406,353L410,344L414,336L420,327L446,292L459,277L479,258L500,242L520,230L538,222L600,198L600,321Z"},"france|montagne:les Pyrénées":{"c":"france","d":"M194,462L274,484L287,488L299,490L308,493L314,500L319,509L320,521L320,524L320,525L320,528L321,529L321,533L319,536L317,538L314,539L308,539L245,528L236,525L227,521L210,514L146,498L138,494L131,489L124,484L117,478L116,476L111,472L108,468L105,463L104,461L103,460L103,457L107,457L115,456L122,454L123,453L130,452L130,451L131,451L136,451L139,451L150,455Z"},"france|montagne:le Jura":{"c":"france","d":"M421,312L418,313L416,308L415,301L415,293L416,285L417,277L418,276L418,274L421,268L431,252L438,241L447,233L457,228L468,223L473,222L476,223L478,224L480,227L483,229L485,230L488,231L491,231L495,231L498,233L500,235L499,237L451,268L446,271L442,276L438,281L431,292L430,294L429,296L428,302L427,304L424,309Z"},"france|montagne:les Vosges":{"c":"france","d":"M466,211L456,215L448,211L443,201L442,188L445,173L453,154L475,111L479,107L485,103L491,103L495,108L497,117L497,126L495,134L490,143L480,156L476,163L475,184L472,199Z"},"france|montagne:le Massif central":{"c":"france","d":"M356,320L357,324L358,326L359,329L360,330L360,332L359,337L360,338L361,340L363,341L366,341L368,341L370,340L373,338L375,336L377,334L384,330L384,332L384,334L383,336L383,337L383,339L384,340L385,341L385,343L382,345L381,347L381,349L382,352L382,353L383,354L383,355L383,356L383,357L383,359L384,360L384,363L384,364L384,365L385,366L385,367L385,368L385,369L385,371L387,373L387,374L387,375L386,377L386,378L385,379L385,380L384,381L383,382L382,383L382,385L383,387L384,388L383,390L382,391L381,393L381,395L380,395L379,395L378,397L377,399L376,403L376,405L376,410L376,413L374,417L371,418L368,419L364,420L363,422L363,423L362,425L361,427L360,428L358,430L354,434L352,435L349,436L346,436L336,435L331,437L328,441L326,444L325,446L323,447L320,448L316,450L314,450L309,454L307,455L301,457L296,459L291,460L285,460L278,458L275,457L272,456L271,455L271,452L274,447L275,445L273,444L272,443L270,441L270,439L270,437L271,435L273,434L273,431L271,429L268,427L265,425L264,421L265,416L267,411L267,407L265,403L262,401L258,399L256,397L253,394L253,387L256,381L264,372L265,369L269,361L271,359L272,357L276,354L290,338L292,337L294,335L296,333L297,331L298,329L299,327L301,324L302,321L304,319L309,315L311,313L314,313L316,314L318,316L319,318L320,320L321,322L322,323L326,324L330,322L334,318L340,309L341,308L343,302L345,301L347,300L350,301L352,302L354,304L355,308L356,312Z"},"france|montagne:la Corse":{"c":"france","d":"M575,534L575,536L575,537L576,539L576,543L575,544L575,546L573,547L571,548L572,549L573,548L574,548L575,548L574,550L572,551L572,552L571,554L572,555L571,556L570,557L570,558L571,559L570,561L568,561L567,560L566,560L564,560L565,558L564,557L563,557L562,556L560,555L558,555L557,555L557,554L555,555L555,554L554,553L553,552L552,551L551,550L551,549L551,548L552,548L553,547L555,546L556,545L553,544L552,543L550,544L550,542L548,543L546,542L547,541L548,540L547,539L548,539L549,538L550,537L550,535L550,534L549,532L548,532L547,533L545,533L544,533L543,534L543,532L542,531L542,530L544,530L545,529L544,528L545,527L547,526L547,524L546,523L545,522L544,522L543,522L542,522L540,520L540,518L540,517L539,515L541,514L544,514L544,513L543,512L542,512L542,510L541,509L540,509L539,510L538,509L539,508L541,507L540,506L542,505L543,502L542,501L542,500L544,499L544,498L546,497L547,497L548,497L548,495L550,494L551,493L552,493L553,493L556,492L558,491L557,490L558,488L560,487L562,486L563,487L564,486L567,489L568,488L568,487L569,486L568,484L568,482L567,481L568,479L567,477L568,476L568,474L568,472L568,471L570,471L572,472L572,473L573,474L573,476L574,478L574,482L574,484L573,489L575,491L576,494L577,494L577,497L577,499L578,500L578,502L578,504L578,507L579,510L579,512L580,515L580,518L580,520L579,521L577,525L576,526L575,528L575,530L575,533Z"},"france|ville:Paris":{"c":"france","x":290.3,"y":160.9},"france|ville:Lyon":{"c":"france","x":383.5,"y":329.7},"france|ville:Marseille":{"c":"france","x":408.1,"y":463.7},"france|ville:Toulouse":{"c":"france","x":251.8,"y":448.1},"france|ville:Lille":{"c":"france","x":315.7,"y":64},"france|ville:Bordeaux":{"c":"france","x":174.8,"y":377.7},"france|ville:Nice":{"c":"france","x":482.2,"y":438.7},"france|ville:Nantes":{"c":"france","x":144.7,"y":245.8},"france|ville:Strasbourg":{"c":"france","x":485.5,"y":171.1},"france|ville:Rennes":{"c":"france","x":142.8,"y":196.9},"france|ville:Montpellier":{"c":"france","x":348.5,"y":448},"france|ville:Brest":{"c":"france","x":41.9,"y":173.8},"france|ville:Le Havre":{"c":"france","x":210.9,"y":124.6},"france|ville:Grenoble":{"c":"france","x":418.5,"y":359.9},"france|ville:Dijon":{"c":"france","x":389.3,"y":244.2},"france|ville:Orléans":{"c":"france","x":273.7,"y":213.2},"france|ville:Rouen":{"c":"france","x":246,"y":128.4},"france|ville:Ajaccio":{"c":"france","x":547.7,"y":531.8},"france|lac:le lac Léman":{"c":"france","d":"M460,290L459,292L459,293L452,292L444,293L440,295L433,304L432,304L433,298L440,290L449,285L457,288L460,290Z"},"france|lac:le lac de Serre-Ponçon":{"c":"france","x":444.3,"y":395.6},"europe|pays:l'Allemagne":{"c":"europe","d":"M336,424L334,423L332,422L329,422L328,421L326,420L324,420L326,422L324,423L322,422L319,423L316,423L314,421L315,419L315,417L315,415L317,411L318,409L318,407L320,404L322,402L322,400L319,399L317,398L315,397L312,397L311,397L309,396L307,396L306,394L306,392L304,391L304,389L305,387L305,386L303,384L302,383L302,381L303,378L305,377L305,375L304,374L304,373L303,371L302,370L302,367L301,366L304,364L304,360L305,358L304,356L303,353L304,352L306,352L308,352L311,352L311,350L312,348L313,347L314,345L314,343L311,343L311,341L314,340L315,338L315,336L316,334L317,331L316,329L316,326L317,324L321,323L325,324L326,326L327,328L328,325L329,327L329,329L330,326L330,324L330,322L331,321L334,322L337,321L340,326L342,326L340,326L338,321L335,321L334,320L334,315L332,314L332,312L333,312L335,310L333,308L332,306L332,304L334,304L337,305L340,306L342,306L344,307L345,308L344,311L346,311L348,312L351,314L353,313L354,315L354,317L352,318L353,320L355,319L358,320L360,318L364,317L366,315L369,312L371,312L373,313L374,315L377,317L380,317L381,319L381,322L383,323L385,324L385,325L387,331L386,334L385,336L384,338L385,339L388,341L389,343L389,345L389,347L390,348L391,350L390,352L389,354L390,356L391,359L393,360L394,364L393,366L392,370L391,371L389,369L387,367L388,369L386,370L384,371L381,373L379,373L378,375L376,375L374,376L372,378L371,378L369,378L367,380L366,382L365,380L365,382L366,384L368,385L369,387L367,389L369,390L370,393L371,395L373,395L374,396L375,398L377,399L378,400L380,401L381,403L383,404L383,407L381,408L379,407L378,410L376,412L373,414L372,415L373,417L374,419L373,421L375,422L375,425L373,425L372,424L371,422L369,423L367,422L366,422L365,423L360,424L359,424L357,425L355,426L353,427L351,425L349,425L347,424L346,426L345,428L343,427L342,426L340,424L338,424ZM379,313L380,315L377,314L376,315L375,314L374,311L375,309L377,308L379,310L378,312ZM384,320L383,322L382,320L381,319ZM357,313L355,312L356,311ZM329,306L329,304L330,302L329,304L332,304L329,305ZM331,307L329,307L331,307Z"},"europe|pays:l'Autriche":{"c":"europe","d":"M336,428L337,426L336,424L338,424L341,425L342,426L343,427L345,427L346,424L349,424L351,425L352,426L354,427L356,426L357,425L360,424L365,423L366,422L367,422L369,423L371,422L372,424L373,425L375,425L375,422L373,422L374,419L373,417L372,416L373,414L375,412L378,411L379,408L381,408L383,407L383,405L385,405L387,407L389,407L391,407L392,406L393,404L395,400L397,401L399,400L402,402L403,402L407,404L408,404L410,403L412,403L414,404L416,405L416,407L416,409L417,412L418,414L419,416L418,418L419,420L416,420L414,420L412,420L414,422L414,424L413,425L412,427L412,429L413,431L410,432L409,434L408,435L408,437L405,437L403,438L399,438L397,439L395,439L394,441L392,442L390,442L389,442L387,442L385,441L383,441L380,440L376,440L372,439L370,439L368,438L366,436L365,434L366,432L363,433L361,433L359,433L357,433L355,434L353,435L351,437L350,436L348,435L346,434L343,435L341,435L340,433L338,432L337,432L336,430L336,429Z"},"europe|pays:la Belgique":{"c":"europe","d":"M285,358L286,358L288,357L290,357L291,358L293,358L293,359L295,361L297,361L298,362L300,363L300,366L298,368L299,369L302,370L303,371L304,373L304,374L305,375L305,377L303,378L302,380L300,381L299,382L298,384L298,386L299,388L298,389L296,389L294,389L293,387L291,386L289,384L289,382L289,379L288,379L287,381L284,381L282,381L282,379L282,377L281,375L279,374L277,375L277,372L276,371L274,371L273,368L273,367L270,367L269,366L267,364L267,362L267,361L272,358L275,357L276,359L278,359L280,360L281,360L284,359Z"},"europe|pays:la Bulgarie":{"c":"europe","d":"M557,494L555,494L554,495L552,496L549,495L547,494L545,495L543,497L541,498L540,499L538,501L536,502L535,504L536,506L536,508L534,510L532,510L530,511L528,512L526,513L524,512L523,511L521,511L518,511L516,509L515,510L513,510L511,511L509,512L507,513L506,514L504,514L501,514L499,516L497,511L498,509L496,508L495,505L493,504L490,503L488,501L490,499L489,497L489,494L488,492L491,491L492,489L493,488L494,486L492,485L491,483L488,482L487,480L486,478L485,476L485,474L487,472L487,470L489,470L491,471L492,472L491,473L491,475L495,474L499,474L504,474L507,474L509,473L514,473L518,473L522,473L524,472L525,471L526,469L529,466L532,464L536,462L539,461L543,463L546,463L548,462L551,465L553,465L555,465L557,465L558,468L557,470L555,470L553,471L553,474L552,475L552,478L553,482L551,483L549,488L551,488L554,491L556,493Z"},"europe|pays:Chypre":{"c":"europe","d":"M643,589L646,589L647,588L650,587L652,587L654,587L654,588L656,588L658,587L659,585L661,585L660,587L658,588L656,591L655,593L653,594L652,594L650,595L650,597L649,596L646,597L643,597L641,596L639,594L638,592L641,591L643,589Z"},"europe|pays:la Croatie":{"c":"europe","d":"M381,457L385,459L386,457L388,458L390,457L392,456L393,456L395,457L397,457L399,458L401,457L401,455L400,453L402,452L404,451L405,449L404,447L405,445L407,444L408,443L409,442L411,442L411,440L413,439L414,440L416,441L418,442L420,445L422,446L424,448L427,448L428,450L431,451L434,450L436,450L438,449L439,448L441,447L441,450L442,451L444,453L443,455L447,457L448,458L446,459L444,460L445,462L444,464L442,464L441,463L440,461L438,461L436,461L435,461L432,461L431,462L429,461L427,461L424,461L422,461L420,459L418,461L415,461L414,463L412,464L410,461L408,461L407,465L406,467L408,470L410,472L412,475L413,477L414,479L416,480L417,482L418,483L421,486L423,488L425,489L426,491L428,493L430,495L430,497L427,494L424,493L421,490L418,489L415,488L412,489L410,489L410,486L408,485L406,484L404,483L401,478L400,477L403,476L401,475L398,472L397,470L397,468L397,466L396,464L393,462L391,460L389,461L389,463L387,465L386,468L383,466L382,464L382,462L381,458ZM419,497L421,497L423,497L425,497L423,498L421,498L420,498ZM425,494L419,495L416,494L419,493L424,494ZM420,492L418,492L417,492L416,490L418,490L421,491ZM396,466L394,465L391,464L393,462L394,464ZM400,476L399,475L397,473L395,471L397,471L398,473L400,474L401,476ZM392,471L391,469L390,467L390,465L390,463L391,465L392,467L392,470ZM431,500L432,501L427,500ZM441,502L442,504L440,503L437,501L433,499L430,499L426,497L424,496L426,496L432,498L434,499L436,500L439,502Z"},"europe|pays:le Danemark":{"c":"europe","d":"M369,291L369,292L367,293L366,295L366,297L367,299L364,300L364,302L364,305L362,307L361,305L361,303L360,300L358,300L357,300L356,298L356,296L355,294L354,293L355,291L356,291L358,289L360,288L360,290L360,291L362,291L363,289L364,286L365,285L367,285L369,286L368,288ZM342,306L340,306L338,306L334,304L332,304L332,302L332,300L332,297L330,294L328,293L328,288L328,284L328,281L329,276L332,277L333,278L334,276L335,274L337,274L338,275L338,273L339,270L337,270L335,272L334,275L332,275L330,274L330,272L332,270L333,268L335,268L337,268L339,268L342,267L344,263L345,261L348,260L350,259L350,261L350,263L350,267L349,270L348,273L348,277L350,278L353,278L353,281L352,283L350,284L349,282L347,287L347,289L344,289L345,291L343,292L342,294L341,296L342,299L340,301L341,303L342,304ZM351,293L352,296L352,298L352,300L350,302L349,302L347,302L345,300L343,297L344,295L348,293L350,294ZM357,305L359,306L361,306L361,309L359,309L354,307L354,305L356,304ZM351,307L350,306L352,304L353,302L353,301L352,306ZM368,304L367,304L365,305L365,303L367,303ZM349,306L347,304L348,305ZM345,305L343,305L343,302L345,303ZM392,302L390,302L388,301L388,299L392,300Z"},"europe|pays:l'Espagne":{"c":"europe","d":"M229,560L227,560L228,558L229,560ZM251,544L254,545L255,546L254,549L252,551L250,552L247,551L246,550L246,548L244,547L243,549L241,547L247,543L249,542L252,541L252,543ZM266,545L262,543L261,542L263,541L265,542L266,544ZM228,556L226,556L226,555L227,553L230,553L229,556ZM201,477L201,478L203,479L204,480L204,482L205,483L207,484L209,486L211,486L213,489L215,489L217,490L218,491L222,492L224,492L226,493L228,491L232,492L234,494L236,494L236,496L236,498L238,499L239,498L241,499L242,501L245,500L247,501L249,502L251,501L254,501L255,501L257,501L258,503L257,504L256,506L257,507L257,509L255,511L254,512L244,516L242,518L235,519L230,520L228,520L225,523L223,523L225,525L223,527L218,531L215,534L213,535L211,537L207,543L207,544L207,550L208,552L209,553L211,555L211,557L208,558L203,560L201,562L201,564L198,567L197,568L196,570L197,573L194,573L189,572L184,574L182,577L179,581L176,583L174,582L172,581L170,581L167,582L163,581L159,581L157,580L154,579L147,578L144,579L142,581L138,580L135,580L132,583L131,585L130,585L127,585L125,584L124,582L122,579L121,577L121,575L120,573L122,570L123,569L121,570L120,568L116,562L112,561L109,561L109,557L109,555L111,552L114,550L115,548L118,548L119,546L117,546L115,541L116,539L117,537L120,536L121,534L122,532L120,530L120,527L120,525L119,523L118,521L123,522L126,520L127,518L127,517L126,515L128,513L130,512L130,511L131,508L131,505L131,504L131,501L133,500L135,499L137,498L139,497L141,496L142,495L141,493L139,492L139,490L139,488L138,487L136,486L134,486L132,485L131,487L129,487L127,486L123,485L121,485L120,483L121,482L121,480L117,479L115,480L112,481L113,478L115,476L115,474L115,473L116,471L114,470L115,467L113,465L113,463L114,460L116,459L118,458L121,459L124,459L126,459L126,457L128,456L130,455L132,456L134,455L136,456L138,459L140,461L142,461L145,461L147,462L150,462L152,463L154,463L156,464L160,466L162,467L169,470L171,470L175,470L176,470L180,471L182,472L186,474L187,473L191,475L194,477L196,477L198,477L200,477Z"},"europe|pays:l'Estonie":{"c":"europe","d":"M497,248L494,248L492,248L490,250L488,249L485,246L483,245L481,245L478,243L476,243L475,245L471,247L471,244L470,241L469,239L468,241L466,241L464,240L463,238L461,236L462,234L461,233L460,232L460,230L460,227L462,226L464,225L466,222L468,222L470,220L475,219L475,217L477,217L483,217L487,218L491,217L495,217L497,217L497,219L496,221L495,223L495,225L494,227L494,229L496,233L496,235L496,237L498,240L499,241L498,244L497,246L497,248ZM454,238L455,237L460,239L458,240L457,241L456,243L454,244L452,246L452,247L451,249L451,246L450,245L448,244L449,242L448,241L449,241L451,240L453,238ZM456,234L454,236L452,236L451,234L449,234L452,232L452,230L455,231L456,234ZM460,238L457,237L460,236Z"},"europe|pays:la Finlande":{"c":"europe","d":"M447,118L446,115L445,112L443,111L442,109L442,107L443,105L443,103L443,101L442,99L441,97L440,95L441,93L440,91L438,91L438,89L438,87L437,85L438,83L437,81L436,80L434,78L432,76L429,75L426,74L424,73L423,72L421,70L419,68L417,66L418,65L419,63L420,62L422,61L424,63L425,65L427,68L428,70L431,70L433,70L434,71L436,69L437,67L439,68L441,69L443,70L445,69L445,67L446,65L448,64L448,61L447,58L448,56L447,52L448,50L449,48L450,46L452,45L454,45L456,42L457,41L458,43L460,44L464,46L466,46L468,50L468,52L467,53L466,55L467,57L466,59L465,60L467,61L467,62L466,67L468,70L469,72L472,73L474,73L475,75L478,78L479,79L479,81L479,83L478,85L477,88L477,90L476,92L477,94L479,96L480,99L481,100L483,102L484,104L485,105L488,110L488,112L486,113L486,116L487,118L487,119L488,120L488,121L487,123L488,125L489,126L492,127L492,128L492,130L493,132L496,134L497,135L498,137L497,139L497,142L495,143L499,146L501,147L504,149L506,150L508,152L509,153L510,156L510,160L509,162L508,165L506,168L505,172L503,175L502,179L501,181L499,184L498,187L496,189L495,191L494,192L493,195L491,199L489,200L486,200L484,202L482,202L481,203L481,201L480,203L477,203L477,205L476,206L473,206L471,208L469,210L466,211L465,213L462,213L460,214L457,214L455,217L454,218L455,216L455,214L453,213L452,211L452,213L451,215L449,214L449,212L449,209L447,209L444,208L443,206L441,208L440,207L439,205L439,203L438,201L439,198L439,195L439,193L439,192L438,189L437,187L436,185L435,182L436,180L435,178L434,177L433,176L433,174L433,172L435,168L436,166L435,165L437,163L439,163L440,161L440,159L441,157L443,155L444,152L446,151L447,148L448,146L449,144L450,142L452,139L452,136L453,134L454,133L457,132L457,130L457,128L457,126L456,124L456,122L452,119L450,118L450,116L449,118ZM432,163L434,164L432,164ZM446,210L448,211L448,212L446,211ZM440,208L438,208L438,206ZM454,131L452,131L453,129L455,129Z"},"europe|pays:la France":{"c":"europe","d":"M333,501L333,503L333,505L334,512L332,515L331,519L331,520L330,523L326,523L325,521L325,519L324,518L324,516L322,515L323,513L322,511L322,510L322,508L324,505L327,503L329,502L331,503L331,501L331,499L332,498L333,500ZM315,422L314,423L312,425L310,424L308,424L308,426L306,429L305,430L302,432L301,434L300,436L298,437L297,438L297,441L297,442L296,443L297,444L299,443L300,441L303,440L305,441L305,442L304,445L306,447L307,448L306,450L304,450L304,452L306,454L308,457L307,460L304,461L302,461L302,463L303,465L304,466L306,468L305,470L303,472L304,474L305,476L307,477L309,478L312,478L313,479L312,481L310,483L310,484L307,485L302,489L301,490L300,492L298,493L295,494L293,494L289,494L288,492L285,491L284,489L282,489L281,487L279,487L278,488L276,488L273,487L271,486L270,484L268,484L266,485L259,489L258,491L256,493L256,499L257,501L255,501L254,501L252,501L250,502L247,501L245,500L243,501L242,500L239,498L240,496L238,496L236,496L236,494L234,494L232,492L229,491L227,493L224,492L222,492L219,492L217,490L216,489L214,489L211,487L209,486L207,484L205,483L204,483L204,482L204,480L202,479L201,478L202,476L205,475L208,468L210,459L211,458L212,456L211,458L213,450L214,447L215,444L216,445L217,447L218,452L219,454L219,452L218,447L217,444L214,441L216,441L216,438L216,433L216,431L215,431L210,427L209,424L208,422L208,420L209,418L208,416L209,414L211,415L212,416L210,414L206,413L205,413L205,411L205,409L203,409L202,407L201,407L199,405L197,404L195,403L191,401L190,401L188,401L186,399L184,396L186,396L188,395L186,394L189,393L188,392L186,391L184,390L185,388L187,387L193,387L195,388L198,387L202,387L204,388L206,391L209,391L213,392L215,392L220,394L219,391L220,384L219,382L219,379L218,378L220,376L224,377L225,379L225,380L225,382L227,382L229,383L232,384L235,385L237,385L239,384L242,384L239,383L240,380L245,378L248,377L252,376L253,375L255,374L257,365L258,363L261,361L266,361L267,362L267,364L269,366L270,367L272,366L273,368L274,371L276,371L277,372L277,374L279,374L281,375L282,376L282,378L282,380L284,381L286,381L287,380L288,379L288,382L289,383L290,385L292,386L294,388L295,389L297,389L299,390L301,391L303,390L305,391L306,393L307,396L309,396L310,397L312,397L315,397L316,398L319,399L321,399L322,402L320,404L318,407L318,409L317,411L316,413L316,416L315,419L314,421Z"},"europe|pays:la Grèce":{"c":"europe","d":"M475,568L475,570L478,572L475,572L474,572L472,572L472,569L474,568ZM480,577L481,578L479,579L477,578L476,577L477,575L479,576ZM475,564L474,565L474,562L475,560L476,564ZM466,551L464,551L462,549L460,547L462,545L464,546L463,548L464,550L465,551ZM509,554L510,555L513,556L516,557L519,557L521,559L521,562L522,564L525,565L527,565L527,567L525,567L523,566L522,566L521,564L519,562L517,562L515,562L513,560L511,559L509,557L508,556L505,556L503,556L504,555L506,553L508,553ZM526,553L524,554L523,553ZM522,524L521,525L519,524L519,522L521,521L522,523ZM514,570L512,570L513,570ZM512,600L510,600L509,598L512,599ZM569,602L567,600L568,598L568,596L568,598L569,600ZM562,578L560,576L561,577ZM562,582L563,580L564,578L566,578L564,580L562,581ZM542,581L540,582L541,578L543,580ZM539,580L538,582L537,580L538,579ZM543,591L542,592L542,590ZM541,587L539,586L541,586ZM556,565L558,565L560,566L557,567L555,567L553,567L555,565ZM547,571L547,569L549,569L550,568L549,570ZM547,584L548,582L549,581ZM556,585L554,587L553,586L555,585ZM530,587L527,589L528,588ZM533,574L533,576L532,574ZM533,570L530,569L529,568L529,567L531,568L533,569ZM537,572L534,572L536,571ZM532,584L531,583L532,584ZM546,560L543,560L544,558L542,556L543,554L546,554L546,558ZM546,541L548,543L549,545L548,547L544,546L545,544L543,546L540,545L540,543L542,542L545,540ZM534,525L531,525L532,524ZM532,533L531,534L531,536L530,535L529,536L527,534L529,533L531,532ZM539,574L538,574L540,573ZM576,592L574,592L574,590L573,589L574,587L575,585L579,583L579,587L578,589L577,590ZM524,609L526,609L528,607L528,609L530,609L531,611L532,610L535,609L540,608L541,609L544,609L546,609L550,608L550,610L552,611L554,609L556,609L557,607L558,609L558,611L555,612L552,613L549,614L544,615L538,617L537,615L535,614L533,614L527,614L523,614L521,614L520,612L520,610L522,609L522,607L523,609ZM538,503L539,503L541,504L542,507L539,510L540,513L540,514L539,516L538,519L535,518L530,518L528,517L525,517L522,520L518,519L516,520L515,522L513,524L511,523L509,524L510,526L511,527L511,529L513,529L516,530L517,531L518,532L516,531L514,530L512,530L510,531L511,532L513,534L514,536L512,535L509,532L506,532L507,535L510,537L507,537L506,535L505,533L502,532L499,531L499,529L497,529L496,531L496,534L496,536L500,541L502,544L504,545L506,547L508,550L507,552L506,550L503,548L501,550L503,552L505,553L503,555L502,556L500,556L502,557L505,558L507,559L510,561L513,561L514,563L516,563L518,564L519,566L520,569L521,571L521,573L518,572L516,571L514,569L512,569L509,570L507,572L509,573L510,576L512,576L514,577L511,580L509,580L508,579L506,578L504,578L505,580L506,582L509,586L510,589L510,592L512,594L512,595L510,594L507,592L507,590L504,591L503,595L504,597L502,596L502,594L499,590L498,589L496,588L495,590L495,593L493,591L490,588L490,586L491,584L489,580L487,579L485,577L483,576L485,573L485,570L487,570L490,568L492,567L496,568L500,569L503,570L505,571L506,569L508,569L508,567L506,567L504,567L500,565L498,564L497,565L492,565L490,566L488,567L486,568L485,566L482,568L480,565L479,563L477,561L476,560L477,558L480,559L480,557L479,557L476,557L473,555L471,554L469,553L467,549L466,548L465,547L466,548L468,547L468,545L469,544L468,542L470,541L472,540L472,537L473,536L473,534L475,533L476,531L475,529L474,527L476,527L479,526L480,525L483,525L484,524L486,521L488,520L492,520L494,520L495,519L495,516L497,516L500,516L503,514L505,514L507,513L509,512L510,512L513,510L515,510L516,509L518,511L520,512L523,511L524,512L526,513L528,512L529,511L532,510L534,510L536,509L536,508L535,505L535,503Z"},"europe|pays:la Hongrie":{"c":"europe","d":"M472,403L474,403L475,405L477,406L479,407L480,407L481,409L479,412L477,413L476,413L474,415L473,417L473,419L472,421L471,424L470,426L469,428L469,430L468,432L467,434L467,436L466,437L465,439L462,439L461,441L459,441L456,442L453,442L450,442L448,443L447,444L445,445L443,445L442,447L439,448L438,449L436,450L435,450L431,451L429,450L427,449L426,448L423,447L421,445L419,444L416,441L414,440L413,438L412,437L411,435L409,434L410,432L412,432L413,430L412,428L412,426L414,425L415,423L412,421L413,420L415,420L418,420L418,418L419,417L419,415L421,415L423,417L425,418L428,418L430,418L434,418L437,417L437,415L437,414L442,412L444,411L445,409L448,410L451,409L453,407L454,404L456,403L458,402L461,403L464,402L466,402L467,404L468,405L472,403Z"},"europe|pays:l'Irlande":{"c":"europe","d":"M156,290L154,288L156,289ZM186,279L185,279L183,281L182,283L180,284L178,283L179,285L176,286L175,287L176,290L178,292L180,293L183,293L184,291L186,291L186,293L188,294L187,296L189,297L191,297L190,298L190,300L190,302L190,304L190,306L189,308L189,312L189,316L187,317L186,319L185,321L183,323L183,326L180,326L178,325L177,324L175,326L172,325L170,326L167,327L166,328L164,328L163,326L162,328L160,329L157,329L151,330L150,329L147,329L148,327L149,326L146,326L144,326L146,324L148,323L150,323L145,323L143,322L142,321L144,320L146,319L148,318L145,317L144,316L146,315L148,316L150,317L150,314L151,313L153,312L156,313L159,313L161,313L160,311L158,312L155,312L154,311L152,311L155,309L157,308L158,305L160,305L162,304L161,303L157,302L157,300L155,300L154,298L152,298L153,295L155,295L155,294L157,293L159,293L158,291L156,291L157,289L157,287L156,285L158,285L160,285L164,286L165,288L167,287L169,288L171,289L170,287L172,286L174,286L175,284L173,283L170,281L172,280L174,280L175,278L176,277L178,276L180,275L182,276L183,277L182,278L184,277L184,276L186,275L188,276L187,278Z"},"europe|pays:l'Italie":{"c":"europe","d":"M307,449L310,449L313,448L316,449L318,448L320,446L319,444L321,443L323,441L323,444L325,446L327,447L328,450L329,452L330,450L330,448L332,445L333,443L333,441L335,442L336,444L338,443L340,443L341,445L342,443L341,441L342,439L344,440L346,440L345,438L346,435L349,436L350,437L352,437L354,434L357,433L359,433L361,433L363,433L365,432L365,433L366,436L368,438L370,439L372,439L376,440L378,440L382,441L381,443L379,444L379,446L382,446L381,448L380,450L381,452L383,453L384,454L384,456L382,453L380,454L377,453L375,455L372,457L370,458L368,458L369,457L367,458L366,460L366,462L368,465L369,466L369,468L367,468L366,470L367,475L368,478L369,480L371,482L374,483L379,487L381,488L383,492L385,495L386,501L387,503L390,506L394,510L398,513L402,515L405,515L412,514L414,515L414,517L413,518L411,520L411,522L413,523L419,526L426,528L429,529L431,531L438,534L439,535L443,538L444,540L445,542L444,544L444,547L442,547L440,546L437,540L432,540L429,539L428,537L426,537L424,540L422,544L421,548L421,550L422,552L425,553L427,554L429,556L429,560L430,562L429,563L427,563L424,564L423,566L423,571L419,575L417,578L416,580L412,580L411,579L411,577L411,575L413,574L414,571L413,569L415,568L417,567L417,564L416,562L415,560L415,557L412,553L411,549L410,547L408,546L406,546L400,543L401,541L400,538L398,536L396,536L394,537L394,535L392,534L390,534L386,529L385,527L383,527L380,526L378,527L376,527L374,524L371,523L366,518L364,516L361,513L359,510L357,509L355,508L353,508L353,506L351,503L349,501L348,500L346,499L346,497L346,495L345,492L343,490L343,484L342,483L340,481L337,480L332,476L328,475L326,474L323,475L320,479L317,482L313,484L310,484L310,483L312,481L313,479L312,478L309,478L307,477L305,476L304,474L303,472L305,470L306,468L305,467L303,466L303,464L302,462L303,461L306,460L307,458L306,456L305,453L304,451L306,450ZM344,501L344,503L342,502L343,501ZM364,601L362,600L364,601ZM410,576L409,578L406,583L405,586L405,588L404,590L406,592L406,594L407,596L406,597L405,599L405,601L403,602L400,601L398,601L395,597L393,596L392,595L389,595L384,593L381,591L380,590L379,589L377,589L375,588L373,588L372,587L370,586L369,584L370,582L370,580L372,579L374,580L377,579L378,577L380,577L381,578L385,580L389,580L393,580L395,579L398,579L399,578L402,577L404,577L405,576L409,575L411,575ZM334,533L336,538L336,540L334,543L334,545L334,547L333,558L332,559L331,561L328,560L326,560L325,563L323,565L321,564L320,564L318,561L317,560L317,555L318,552L319,551L320,549L318,548L318,546L319,544L319,542L318,539L317,537L316,536L316,534L316,532L318,533L321,533L322,532L324,531L326,529L328,527L331,527L332,529L334,530L333,532ZM318,562L317,564L317,561Z"},"europe|pays:la Lettonie":{"c":"europe","d":"M497,279L495,279L493,278L491,277L489,275L487,274L483,273L480,272L479,270L476,273L473,274L470,273L468,273L464,273L462,274L460,274L459,274L457,274L454,274L451,276L448,279L445,281L445,278L444,272L444,269L446,267L446,265L447,263L446,262L448,256L450,255L453,254L455,252L456,254L460,257L463,262L467,263L469,262L472,259L472,256L471,251L470,249L471,247L474,245L476,243L478,244L481,245L483,245L485,246L487,248L489,249L492,248L494,248L497,248L499,248L500,250L502,251L502,253L502,255L502,259L504,258L505,260L506,261L507,262L508,265L509,267L509,269L507,270L506,273L505,275L503,276L500,276L499,278L497,279Z"},"europe|pays:la Lituanie":{"c":"europe","d":"M446,294L446,292L447,289L447,293ZM465,306L464,304L464,302L464,299L463,297L462,295L459,296L458,296L455,296L453,295L451,294L449,294L448,291L447,288L446,285L446,282L448,279L450,276L454,274L457,274L459,274L460,274L462,274L464,273L468,273L470,273L472,273L475,273L477,271L479,270L481,273L486,274L489,275L491,277L493,278L495,279L497,279L497,281L497,283L496,285L499,285L499,287L496,288L495,290L494,291L492,293L492,296L492,298L491,300L491,303L493,303L494,305L492,306L491,304L489,304L488,306L485,307L485,309L483,310L481,312L479,311L476,312L474,312L472,310L471,308L469,307L467,306L465,306Z"},"europe|pays:le Luxembourg":{"c":"europe","d":"M302,380L302,383L303,384L305,386L305,387L304,389L304,391L302,390L300,391L298,390L299,388L298,386L298,384L299,382L300,381L301,379Z"},"europe|pays:Malte":{"c":"europe","d":"M398,616L396,616L395,614L398,615ZM395,613L393,613L395,613Z"},"europe|pays:les Pays-Bas":{"c":"europe","d":"M302,370L300,370L298,368L299,367L300,364L298,362L297,361L295,361L293,359L293,358L291,358L290,357L289,358L287,357L286,359L284,358L281,357L278,356L277,355L280,354L284,357L284,355L284,353L283,351L284,349L285,348L288,345L289,343L290,341L292,335L293,333L296,333L299,331L300,330L304,327L306,327L309,327L311,327L313,327L315,329L317,330L316,334L315,336L315,338L314,340L312,340L311,342L312,343L314,344L314,346L312,348L311,349L311,351L308,352L307,353L305,352L303,352L303,355L304,357L305,359L303,362L302,365L302,367ZM285,358L283,360L280,360L279,359L277,359L276,357L278,357L281,358L284,358ZM305,326L303,326L305,326ZM294,331L292,332L294,330ZM283,352L284,353L281,353Z"},"europe|pays:la Pologne":{"c":"europe","d":"M480,351L481,353L482,355L484,357L485,359L487,360L486,362L487,364L487,366L487,368L484,369L482,372L480,374L478,378L477,380L475,383L475,385L476,387L477,389L477,390L478,392L475,392L471,391L469,390L468,388L466,388L462,388L460,388L458,389L456,390L454,389L452,389L450,390L449,392L447,393L445,393L446,391L444,390L443,389L441,387L440,388L439,391L437,391L436,389L435,388L432,385L432,383L430,383L427,382L425,383L423,381L421,380L423,378L421,378L417,377L415,376L415,379L414,380L412,381L410,379L408,378L407,376L408,375L408,373L405,373L403,372L402,372L399,371L397,370L397,368L394,367L394,370L392,370L393,368L394,364L393,362L391,359L391,358L390,355L390,353L391,351L390,349L390,348L389,346L389,343L388,341L385,339L384,338L385,336L386,334L387,332L385,326L385,324L387,325L388,322L386,322L384,321L386,320L389,319L395,317L400,314L403,314L405,311L406,309L409,308L413,306L418,304L420,304L423,303L425,304L427,306L424,305L425,308L428,311L433,310L435,309L438,309L441,308L445,308L450,308L454,308L459,307L465,307L466,306L468,307L470,308L472,309L473,311L475,317L477,322L478,325L479,328L480,330L479,332L476,334L475,337L474,338L476,340L477,341L479,342L479,345L479,347L479,349Z"},"europe|pays:le Portugal":{"c":"europe","d":"M113,481L116,479L119,479L121,481L120,483L120,485L122,485L126,485L128,486L131,487L132,485L134,486L136,487L138,487L139,488L139,490L138,492L140,493L142,494L141,496L139,497L137,498L135,499L133,500L131,501L131,504L131,505L131,507L130,510L130,512L128,513L126,514L127,517L127,518L126,520L124,522L119,521L119,523L120,525L120,527L120,530L122,531L122,533L120,536L117,537L116,539L115,541L117,546L119,546L118,548L115,548L114,550L112,551L110,554L109,557L109,561L103,562L99,560L95,558L92,558L89,558L90,556L92,552L93,549L94,547L94,545L94,543L96,540L96,538L96,536L99,537L97,535L93,535L93,533L92,531L95,531L97,530L97,528L98,527L100,526L98,526L95,529L94,530L91,530L90,529L91,527L92,525L93,523L94,521L95,519L98,517L101,513L104,509L104,507L107,502L109,500L110,497L111,495L111,493L111,491L111,487L112,485L111,483Z"},"europe|pays:la Roumanie":{"c":"europe","d":"M547,438L549,440L550,440L554,440L555,439L557,438L558,437L560,436L562,436L564,437L564,439L565,442L564,444L559,447L559,445L559,444L557,444L557,447L557,448L557,450L558,452L556,454L557,461L557,464L555,465L553,465L551,465L549,463L547,463L545,463L539,462L536,462L532,464L529,466L526,469L525,471L524,472L522,473L518,473L514,473L509,473L507,474L504,474L499,474L495,474L491,475L491,474L492,472L491,471L489,470L488,468L486,467L485,465L486,464L485,462L483,463L481,465L479,464L476,464L474,463L471,462L473,461L472,460L472,458L472,456L469,455L467,455L465,454L463,452L463,450L463,448L461,447L460,446L459,445L457,443L459,441L461,441L462,440L465,439L466,438L467,436L467,434L468,432L469,431L469,428L470,426L471,424L472,421L473,419L473,418L474,416L475,414L477,413L479,413L481,410L483,408L484,407L487,408L489,407L493,408L495,408L497,407L500,407L503,409L504,409L506,407L509,405L511,404L514,403L516,402L517,400L519,398L520,397L522,397L524,398L526,400L527,401L528,403L529,404L531,407L534,410L536,411L537,413L539,414L542,417L543,419L543,422L544,424L544,428L544,430L545,433L545,434L545,436L546,437Z"},"europe|pays:la Slovaquie":{"c":"europe","d":"M475,392L474,394L474,397L472,400L472,403L468,405L467,404L466,402L464,402L462,403L460,403L456,403L454,403L453,407L451,409L449,410L447,409L444,410L442,412L438,413L437,415L437,417L434,418L430,418L428,418L426,418L423,417L421,415L419,415L417,412L416,409L416,407L416,405L417,402L419,401L422,401L425,400L426,399L428,398L428,395L431,392L432,391L433,390L434,390L436,389L437,391L439,391L440,389L441,388L443,389L444,390L445,390L446,392L449,393L449,391L451,390L453,389L455,389L457,390L459,388L462,388L465,387L468,388L469,390L471,391L474,392Z"},"europe|pays:la Slovénie":{"c":"europe","d":"M414,440L412,439L411,442L409,442L408,443L407,444L405,445L404,446L405,448L405,450L402,452L401,453L401,454L401,456L400,458L397,457L395,457L393,456L393,455L391,457L389,457L387,458L385,458L382,458L383,456L385,455L383,453L381,452L382,450L380,449L382,447L380,446L379,444L381,443L382,441L385,441L387,442L389,442L390,442L392,442L394,441L395,439L397,439L399,438L402,438L404,437L407,437L408,435L409,434L411,434L412,436L413,438L414,439Z"},"europe|pays:la Suède":{"c":"europe","d":"M425,254L424,256L423,260L424,261L423,263L421,265L420,267L420,269L418,270L419,267L418,265L418,263L417,261L417,259L418,258L419,256L420,255L422,254L423,253ZM404,281L403,278L405,271L406,268L407,265L408,264L408,265L407,270L406,272ZM358,237L359,239L361,238L361,235L362,233L361,231L361,229L362,226L363,224L365,223L367,221L368,218L368,216L368,214L367,210L366,207L366,205L369,204L369,202L370,200L369,198L368,196L366,194L365,189L366,186L366,184L364,179L364,176L364,175L364,173L364,170L363,167L365,164L365,162L367,158L368,156L371,154L372,154L376,154L378,155L379,152L379,148L377,146L375,145L377,142L378,139L380,135L380,134L381,127L381,125L382,124L381,119L383,118L385,118L386,117L387,113L389,108L392,104L393,103L393,101L392,99L390,96L391,95L393,93L394,88L397,86L397,84L399,85L401,86L402,84L403,82L402,80L402,78L403,76L406,77L408,77L412,78L414,78L415,76L413,75L415,73L415,70L414,67L416,66L418,67L420,69L422,71L424,72L425,73L428,75L431,76L433,77L435,80L437,81L438,83L437,85L438,87L438,88L438,90L440,91L441,93L440,94L440,96L441,98L443,100L443,102L443,104L443,106L442,109L443,111L445,112L445,114L447,118L445,118L443,118L441,119L439,119L437,118L436,120L435,121L435,123L434,125L433,126L431,127L431,129L431,130L430,134L429,136L429,138L430,140L432,143L430,146L429,148L428,153L426,155L424,157L422,158L421,161L419,160L418,162L416,165L414,165L413,167L413,169L411,170L412,171L411,172L410,173L408,172L408,174L409,175L409,177L407,178L406,179L405,181L407,183L406,186L405,189L406,191L404,192L404,194L404,196L404,198L405,199L405,201L405,204L406,207L406,208L407,209L409,210L411,210L412,211L413,213L415,214L417,215L417,217L419,218L420,219L421,222L420,223L419,225L418,226L417,228L415,229L413,230L415,230L417,230L419,230L417,231L417,233L415,235L413,237L410,239L407,241L403,242L400,242L402,243L403,243L405,245L403,246L404,248L404,250L404,254L403,256L403,259L404,261L403,265L403,267L403,271L403,273L402,274L401,276L400,282L398,284L396,283L394,284L391,284L389,284L388,286L387,286L385,287L384,289L384,291L384,293L385,294L383,297L380,296L376,298L371,297L372,295L372,292L372,290L369,285L368,283L370,283L370,281L369,280L371,280L371,277L370,276L368,274L367,272L365,267L364,263L363,262L362,260L361,258L361,255L359,252L358,249L357,248L357,247L357,243L357,240L356,238L357,236Z"},"europe|pays:la Tchéquie":{"c":"europe","d":"M435,389L434,390L432,391L431,392L428,394L428,396L426,398L425,399L423,401L420,401L418,401L417,404L415,404L412,403L410,403L408,404L407,404L404,402L402,402L400,401L398,401L396,400L395,403L393,404L392,407L390,406L387,407L385,405L383,404L381,403L380,401L378,400L377,399L375,398L374,396L373,395L371,395L370,393L369,391L368,390L368,388L369,386L367,385L365,383L365,381L364,379L366,381L368,379L370,378L372,378L374,376L375,376L377,375L378,374L379,373L383,372L385,371L388,370L387,368L389,368L390,369L391,371L393,370L394,368L397,368L397,370L399,371L401,371L403,372L404,373L407,373L409,374L407,375L408,377L410,379L411,381L413,380L415,379L414,377L417,377L419,378L422,378L421,380L423,381L425,383L426,382L428,382L431,383L432,385L435,388Z"},"europe|pays:le Royaume-Uni":{"c":"europe","d":"M216,344L213,344L210,346L207,345L205,343L204,341L202,342L201,339L199,338L197,338L194,339L193,337L193,335L193,333L196,332L200,331L202,331L203,330L205,328L207,326L206,324L207,323L207,321L204,320L202,321L203,319L205,317L206,316L208,315L211,315L214,315L216,315L218,317L217,314L219,316L221,317L220,316L219,313L220,311L220,309L220,307L222,305L223,303L221,303L219,301L217,297L219,292L221,290L224,290L220,289L218,290L216,290L214,291L212,289L211,290L208,289L207,288L206,290L205,289L204,287L204,285L207,283L209,280L211,278L211,276L209,274L210,272L213,271L211,269L212,267L210,269L209,269L207,271L207,269L208,267L211,266L207,267L206,269L206,271L202,278L201,278L201,277L202,274L203,273L204,271L204,267L206,264L207,263L208,260L209,259L211,257L207,259L205,259L204,258L203,256L205,255L206,254L207,253L209,251L209,249L209,247L208,245L209,244L209,242L210,240L211,238L214,239L215,239L214,236L215,235L216,233L217,233L218,231L218,230L219,228L221,229L223,229L226,230L229,230L230,230L232,231L234,230L236,231L235,233L234,234L233,236L231,237L228,239L225,240L225,242L226,243L224,244L223,246L225,246L227,246L230,245L232,246L234,246L239,248L242,248L243,251L241,253L240,255L239,256L237,261L235,263L234,264L232,266L228,266L227,267L230,267L232,269L230,270L228,270L226,272L224,272L221,271L227,274L229,273L231,274L235,276L236,278L237,281L238,283L238,288L239,292L239,296L240,298L243,300L245,303L246,305L247,307L249,308L247,310L248,312L249,314L249,317L247,316L246,314L244,314L242,314L244,314L246,315L249,319L250,321L250,324L249,326L247,328L249,330L250,329L252,328L254,328L257,329L259,329L262,333L262,336L262,337L262,339L260,342L258,345L256,345L256,347L254,348L251,348L252,349L252,351L250,351L248,351L249,353L251,354L255,354L256,355L256,358L252,359L251,361L249,361L246,362L244,363L239,361L236,361L233,361L231,360L228,358L225,360L224,360L222,360L220,359L220,361L217,360L214,360L212,358L210,357L206,358L205,359L204,361L203,362L202,364L200,362L198,361L196,360L194,360L191,360L188,362L186,363L185,362L182,362L183,360L185,360L187,358L189,357L191,356L195,353L195,351L198,350L200,347L204,347L206,348L208,349L210,349L214,347L216,345L219,342ZM207,314L207,315L205,316L204,314L204,312L207,312ZM258,204L257,202L258,200L258,202ZM256,203L257,205L256,209L255,212L254,214L254,211L255,209L253,208L252,207L255,206L254,204L255,202ZM261,199L260,201L260,199ZM235,228L234,227L235,228ZM237,225L238,226L236,226L234,225L235,223L237,224ZM240,223L238,221L240,222ZM207,278L205,277L205,275L206,273L207,274L207,277ZM204,262L200,262L201,259L200,258L202,257L203,259L205,260ZM199,268L199,270L199,272L197,273L197,271L195,271L196,269L198,268ZM200,270L200,268L201,267L203,266L203,268ZM208,229L207,232L204,233L205,234L203,235L201,237L200,237L200,236L200,234L200,232L200,230L202,231L203,229L206,228L208,227ZM202,251L201,250L202,251ZM205,243L205,246L207,247L208,248L207,250L206,251L205,248L203,248L202,245L200,244L200,243L202,242L204,241L206,242ZM197,238L197,240L194,239L196,238ZM194,247L193,245L194,244L195,242L194,247ZM191,297L189,297L187,296L188,295L186,294L186,292L185,290L183,291L182,293L179,293L177,291L175,287L176,286L179,286L178,284L180,283L183,282L184,280L186,279L188,279L189,278L191,278L194,278L196,279L197,281L197,283L198,285L199,287L197,288L199,289L200,291L199,293L199,291L198,294L198,295L195,296L194,298L192,298ZM230,362L228,363L225,361L227,360L229,361Z"},"europe|pays:la Suisse":{"c":"europe","d":"M336,424L337,426L336,428L336,430L335,432L338,432L340,433L341,435L343,435L345,433L346,435L346,437L346,439L344,440L343,439L341,441L342,443L342,445L341,444L338,443L337,444L335,443L335,441L333,441L332,444L330,447L329,449L330,451L328,451L327,449L325,447L323,445L323,442L322,442L319,444L320,446L318,447L316,449L313,448L312,449L308,450L307,448L306,447L305,445L305,443L305,441L303,440L301,440L299,442L298,444L296,444L297,442L297,441L297,438L298,437L300,436L301,435L302,432L304,431L306,429L308,427L307,425L309,423L311,424L313,424L314,423L316,423L319,423L321,423L323,422L325,422L324,420L326,420L328,421L329,422L332,422L334,423Z"},"europe|pays:la Norvège":{"c":"europe","d":"M417,66L414,67L415,68L415,71L414,74L415,76L414,78L412,78L409,77L407,77L403,76L402,78L402,80L403,82L402,84L401,86L399,85L397,84L397,86L394,88L393,93L391,95L390,96L392,98L393,101L393,103L392,104L389,108L387,111L387,116L385,118L383,118L381,119L381,122L382,125L381,127L381,133L380,135L378,139L377,142L375,145L377,146L378,147L379,150L378,153L376,154L373,154L371,154L369,155L367,158L366,161L365,164L363,167L364,170L364,173L364,175L364,176L364,179L366,184L366,186L365,189L365,193L367,195L369,198L370,199L370,201L369,203L367,204L366,207L367,210L368,212L368,216L368,218L367,220L366,222L364,223L362,225L361,228L361,231L362,233L361,235L361,238L360,239L358,237L356,236L354,235L353,233L352,231L352,228L352,225L351,228L350,229L350,232L350,233L348,237L346,238L345,237L343,236L344,237L343,239L340,240L341,242L339,243L337,244L333,249L331,250L330,251L328,252L324,253L322,252L320,252L319,251L317,251L318,249L316,248L312,246L309,243L309,242L308,240L309,236L311,236L313,238L316,236L313,237L312,235L313,233L313,231L315,229L317,227L315,228L313,229L312,230L310,231L308,232L306,233L306,228L307,226L309,225L312,225L314,224L315,223L313,223L312,222L312,221L314,219L315,217L315,216L317,214L319,213L319,216L320,214L321,213L323,212L317,213L316,214L314,216L313,218L311,219L310,221L308,223L307,225L306,223L306,222L307,219L308,217L310,218L312,217L309,217L308,214L308,212L311,209L309,210L307,207L307,205L307,202L310,202L311,202L315,201L318,202L320,201L323,202L323,204L324,202L328,201L326,199L327,197L326,199L326,201L323,201L321,200L318,201L316,200L313,200L311,201L308,199L308,196L309,195L309,192L308,191L308,189L309,187L312,188L315,189L316,190L320,190L322,189L319,189L317,189L314,188L311,187L310,185L310,183L312,184L313,182L315,180L317,180L319,181L322,180L319,180L319,178L320,177L322,177L325,177L327,177L329,178L330,178L329,177L331,176L334,175L328,175L326,175L323,175L325,172L328,170L330,169L332,169L334,169L335,171L338,174L336,170L334,168L335,166L338,166L338,164L336,163L338,161L340,160L342,161L342,163L343,162L345,161L347,163L348,165L350,164L353,164L354,163L354,161L357,160L359,158L358,157L359,155L358,155L355,156L356,158L351,162L349,163L348,162L347,160L346,158L348,156L349,153L350,152L353,148L355,147L357,145L358,144L360,143L358,142L359,140L364,135L365,137L369,135L370,133L368,134L367,135L365,134L364,132L365,130L366,128L368,125L368,123L370,122L369,120L373,118L375,118L376,117L375,117L373,117L371,117L371,114L371,112L371,110L373,109L374,108L376,108L375,107L375,105L377,103L379,101L381,101L386,100L382,99L380,100L380,97L381,96L383,94L385,96L387,98L387,95L385,95L384,93L385,91L383,92L381,92L381,90L383,88L385,88L387,87L385,87L386,85L388,83L390,86L391,88L391,86L391,85L390,82L391,80L394,80L397,79L399,78L396,78L392,78L392,76L394,74L397,72L398,69L399,67L401,66L401,63L401,61L403,62L405,63L404,61L404,59L406,58L407,55L409,54L410,57L410,59L411,55L411,53L412,52L414,55L414,58L412,61L415,58L415,56L414,52L416,51L418,51L418,49L421,50L423,52L422,49L420,47L419,46L420,45L422,44L424,44L426,42L428,43L429,46L430,48L430,46L430,44L432,40L433,39L434,35L435,34L434,32L436,29L438,30L439,31L441,30L442,31L441,34L440,36L440,40L440,42L440,44L442,41L442,40L444,34L445,31L446,29L448,29L448,31L448,33L448,35L448,37L450,35L451,33L451,31L453,29L451,28L452,24L455,24L457,25L457,27L455,30L457,31L457,32L458,35L458,37L458,35L459,33L459,31L459,29L459,27L461,26L463,28L465,28L467,28L468,29L470,30L473,32L474,34L472,36L471,37L469,38L462,39L467,41L468,42L468,44L471,44L471,42L473,44L475,42L477,44L477,46L474,46L473,48L472,50L469,52L469,56L468,58L466,56L467,53L468,52L468,50L466,46L464,46L461,45L458,43L457,41L456,42L454,44L453,45L451,45L449,48L448,50L447,52L448,56L447,58L448,61L448,64L446,65L445,67L445,69L443,70L441,69L439,68L437,67L436,69L435,70L433,71L431,70L429,70L427,68L426,66L424,63L422,62L420,62L419,63L420,65L417,66ZM307,214L307,216L306,214L306,212ZM470,43L469,42L471,42ZM334,165L333,165L333,163L334,165ZM429,33L429,35L428,37L426,39L425,39L422,39L421,37L423,37L426,35L428,33ZM440,26L442,26L443,27L442,28L440,28ZM431,38L431,40L430,42L428,41L428,39L430,37ZM433,37L431,37L431,36L432,35ZM375,83L377,83L375,84L374,85L372,86L372,84L373,83L375,82ZM383,71L384,72L384,75L382,76L381,75L379,76L378,75L379,73L381,73L381,72L382,70ZM409,46L411,47L410,49L408,47ZM415,48L414,48L413,46L415,46ZM406,49L409,50L408,52L407,54L405,55L404,57L402,59L400,59L401,57L401,55L403,54L404,51L405,50L405,48L405,46ZM366,121L366,119L367,120ZM358,140L355,141L356,139L358,140ZM397,58L398,59L400,60L400,62L400,64L399,66L397,65L395,68L393,68L394,66L394,64L394,62L396,62L395,61L396,60ZM387,77L388,75L389,74L389,72L391,72L392,74L391,77L389,79L388,80L385,81L383,82L380,84L378,84L379,81L383,79L385,76L385,73L385,71L385,69L386,67L387,65L389,66L388,67L387,69L388,71L388,74L387,76ZM244,21L247,18L249,17L251,17L250,19L248,20L246,20Z"},"europe|pays:l'Ukraine":{"c":"europe","d":"M647,381L643,383L640,384L639,387L636,389L635,392L632,392L629,395L627,396L625,397L622,402L621,406L620,407L620,405L620,403L618,405L617,407L617,409L619,412L620,414L618,414L617,412L616,411L614,412L612,411L609,411L605,410L604,411L604,413L602,414L600,413L596,414L595,415L591,417L590,416L586,415L584,415L585,414L583,412L580,412L583,411L586,411L588,411L590,408L588,409L585,410L583,408L583,406L582,404L580,403L579,401L580,403L582,405L582,408L582,410L579,410L579,408L577,411L575,412L571,414L571,417L571,419L570,422L568,427L566,428L564,430L562,430L562,432L564,436L562,436L560,436L558,437L557,438L555,439L554,440L550,440L549,440L547,438L550,437L550,435L550,433L551,431L552,428L553,427L553,425L552,423L551,421L552,420L554,419L555,421L555,419L557,419L559,420L560,419L562,420L564,419L562,417L561,414L560,412L558,412L557,411L556,410L555,407L554,406L552,405L551,404L549,403L550,401L549,399L549,397L547,396L546,397L544,395L542,395L540,396L539,395L537,394L535,393L533,393L531,392L530,392L528,393L526,394L524,395L522,395L520,397L519,398L517,400L516,402L514,403L511,404L509,405L506,407L505,409L503,409L500,407L498,406L496,407L494,407L490,407L487,408L484,406L483,408L482,409L480,407L479,407L477,406L475,405L474,404L472,403L472,400L473,398L474,395L475,393L475,392L478,392L477,390L477,389L476,387L475,385L475,383L477,380L478,378L480,374L481,373L483,370L487,368L487,366L487,364L486,363L487,361L485,359L484,357L482,355L481,353L480,351L480,349L482,349L485,348L486,346L487,344L489,343L492,343L493,342L495,341L498,341L501,341L505,341L507,341L511,341L513,341L514,341L516,343L518,342L520,342L522,342L524,342L525,341L528,341L529,341L531,342L532,340L533,339L535,339L537,341L539,341L541,340L543,339L544,338L546,339L547,340L550,341L550,339L549,337L548,335L549,332L549,330L551,327L552,327L554,325L556,325L558,324L560,325L562,323L563,320L566,319L567,319L570,317L573,316L575,316L577,315L579,317L581,320L585,322L584,324L583,325L584,327L585,329L586,331L588,330L591,331L592,330L594,329L596,331L598,331L598,333L599,334L600,336L601,338L603,339L604,340L606,338L608,338L610,339L613,339L614,339L615,337L617,336L619,335L620,334L622,334L624,336L625,337L629,338L630,338L631,337L634,337L636,336L637,337L639,337L641,336L642,336L645,336L647,337L649,338L651,337L652,337L652,339L654,340L654,342L653,345L651,346L652,348L655,348L654,349L653,352L655,353L656,354L657,355L658,357L658,358L658,361L659,363L655,365L653,366L650,367L649,370L647,372L645,374L646,376L646,378L647,380ZM586,416L588,416L582,417L581,417L580,415L582,416Z"},"europe|pays:la Turquie":{"c":"europe","d":"M538,529L535,530L537,528ZM700,543L700,543L698,545L695,546L694,547L692,547L690,546L688,546L686,547L686,552L689,555L687,557L686,561L685,562L685,564L682,564L680,560L678,558L678,556L680,554L681,551L680,549L678,548L676,549L675,551L674,552L673,555L671,556L668,556L665,555L663,554L660,555L657,560L655,565L651,569L649,570L644,572L642,573L640,574L637,574L634,574L633,573L630,570L628,569L625,569L618,567L613,568L609,569L609,574L609,578L608,579L606,579L604,580L601,583L595,583L593,582L591,581L591,579L589,577L588,576L586,577L581,576L579,577L578,579L576,580L576,578L573,579L571,581L568,581L570,579L574,578L576,576L577,574L570,575L566,576L564,575L566,574L568,573L565,571L564,571L562,569L561,567L560,566L562,565L562,562L561,561L557,560L555,559L553,559L551,560L549,559L548,557L549,555L548,553L550,552L551,554L552,556L554,555L558,554L556,554L554,552L553,551L554,549L555,547L553,546L552,545L552,543L550,541L551,538L552,537L546,538L545,539L542,539L542,538L541,533L541,531L543,530L544,527L547,523L550,522L551,521L553,521L556,522L559,521L560,520L559,519L560,518L562,519L561,520L566,519L570,518L575,517L573,516L573,513L580,510L583,509L577,509L574,508L573,505L573,503L575,503L583,502L588,500L594,501L599,499L600,495L607,488L609,486L611,484L616,481L619,478L630,475L636,473L639,471L641,471L641,473L642,474L647,475L651,473L653,473L656,476L657,477L659,478L661,476L663,475L666,475L667,476L672,476L676,475L678,476L684,475L686,474L689,471L695,468L700,468L700,543ZM557,494L557,496L558,498L561,501L563,502L571,503L572,505L572,507L570,508L563,508L561,509L559,510L557,510L554,512L554,514L552,517L549,520L547,521L544,526L543,528L541,529L542,527L541,525L542,524L546,521L547,519L544,520L542,520L540,521L538,520L539,517L540,515L540,513L539,510L541,508L542,505L541,504L539,503L537,502L539,500L540,498L542,497L544,496L547,495L549,495L551,496L553,495L554,495Z"},"europe|pays:l'Islande":{"c":"europe","d":"M179,83L181,83L184,82L186,83L184,84L182,85L182,87L183,88L183,89L182,91L184,93L184,95L182,96L185,96L186,97L186,98L187,100L185,101L186,103L185,104L186,105L184,107L183,108L181,110L179,110L178,109L177,111L176,112L175,114L173,114L171,115L169,114L167,114L165,115L163,115L161,116L159,117L156,117L154,117L150,116L148,117L146,119L144,118L140,118L137,116L135,115L134,113L131,111L130,110L130,108L129,107L128,105L128,103L125,103L119,100L117,99L117,97L118,95L119,97L121,98L123,97L124,97L126,95L127,95L125,94L125,93L126,91L129,91L127,91L125,90L125,89L126,87L125,86L123,85L120,82L117,82L116,81L116,79L118,80L121,80L122,80L124,81L126,82L128,82L131,84L132,82L130,82L128,80L130,79L133,78L133,76L131,76L130,73L128,72L127,72L123,72L121,72L119,69L118,68L119,67L121,69L122,67L125,69L126,69L125,67L125,65L127,66L126,63L128,64L128,62L130,62L131,64L131,66L133,66L133,68L135,67L133,64L133,62L136,63L135,62L134,61L135,59L137,60L138,62L138,64L139,65L140,69L141,70L141,72L139,75L137,74L138,76L138,78L138,80L137,82L139,80L140,79L142,78L143,80L145,78L146,76L147,74L148,73L150,74L150,76L150,79L153,76L154,75L156,75L158,75L159,76L159,80L160,81L159,84L161,81L161,78L164,78L164,81L167,81L169,79L170,81L172,81L174,80L174,77L177,77L178,77L178,79L179,82Z"},"europe|pays:la Serbie":{"c":"europe","d":"M471,462L473,462L475,463L478,464L480,465L483,463L485,462L486,463L488,464L486,465L485,466L486,468L488,469L487,471L486,473L485,476L485,478L487,480L488,482L490,483L492,484L494,486L493,488L492,489L491,491L489,491L488,493L489,496L490,498L489,500L488,501L486,501L484,501L482,502L480,503L478,502L479,500L480,497L479,496L476,495L475,493L473,492L472,491L470,490L468,489L467,488L466,489L466,491L465,493L463,496L462,494L458,492L456,492L454,491L451,488L450,487L448,486L449,485L451,485L452,483L450,480L448,479L451,478L452,477L450,475L448,473L446,472L446,470L447,468L448,467L448,464L447,463L445,464L445,462L444,460L446,459L448,459L447,457L444,456L443,454L442,453L441,450L441,448L443,446L445,446L447,445L448,443L450,442L453,442L455,442L457,443L459,445L460,446L461,447L463,448L463,450L463,452L465,454L467,455L469,455L471,456L472,457L471,458L473,460L471,461Z"},"europe|groupe:UE":{"c":"europe","d":"M425,254L423,256L423,260L423,263L421,265L420,267L419,269L419,267L418,265L418,263L417,259L418,258L420,255L423,254ZM404,281L403,278L405,271L406,268L407,265L407,270L406,272ZM358,237L359,239L361,238L361,235L362,233L361,231L361,229L362,226L363,224L365,223L367,221L368,218L368,214L367,210L366,207L366,205L369,204L369,202L370,200L369,198L368,196L366,194L365,189L366,186L364,179L364,176L364,173L364,170L363,167L365,164L366,161L367,158L368,156L371,154L373,154L376,154L378,155L379,152L379,148L377,146L377,142L378,139L380,135L381,133L381,127L382,125L381,122L381,119L383,118L386,117L387,113L389,108L392,104L393,102L392,99L390,96L391,95L393,93L394,88L397,86L399,85L401,86L402,84L403,82L402,80L402,78L403,76L406,77L409,77L412,78L414,78L413,75L415,73L415,70L414,67L416,66L418,67L420,69L422,71L424,73L426,74L429,75L431,76L434,78L435,80L437,81L437,84L438,87L438,89L440,91L441,93L440,95L441,97L442,99L443,101L443,104L443,106L442,109L443,111L445,112L446,115L447,118L444,118L441,119L439,119L437,119L435,121L435,123L433,125L431,127L431,129L431,132L430,134L429,136L430,139L431,142L432,144L430,146L429,148L428,153L426,155L424,157L422,158L421,161L418,161L417,163L416,165L414,166L413,169L412,171L411,172L409,173L409,175L408,178L406,179L405,181L407,183L406,186L405,189L406,191L404,193L404,195L404,197L405,199L405,204L406,207L407,209L409,210L412,210L413,213L415,214L417,217L419,218L420,220L421,223L419,225L417,228L415,229L413,230L415,230L417,229L417,233L415,235L413,237L410,239L407,241L403,242L400,242L403,243L405,245L403,246L404,248L404,250L404,254L403,256L403,259L404,261L403,265L403,267L403,271L402,274L401,276L400,282L398,284L396,283L394,284L391,284L389,284L388,286L386,286L384,289L384,291L385,294L383,297L380,296L376,298L371,297L372,295L372,292L371,289L369,285L368,282L370,283L370,281L372,279L370,276L368,274L365,267L364,263L362,261L361,259L361,255L359,252L358,249L357,247L357,243L357,240L356,238L357,236ZM229,560L227,560L229,560ZM251,544L254,545L255,546L254,549L252,551L250,552L247,551L246,548L244,548L241,547L247,543L252,541L252,544ZM266,545L262,543L261,541L263,541L265,542L266,544ZM228,556L226,556L226,554L230,553L229,556ZM201,477L202,479L204,480L204,482L205,483L209,486L211,486L213,489L215,489L217,490L219,492L222,492L224,492L227,493L228,491L232,492L234,494L236,496L236,498L239,498L241,499L242,501L245,500L247,501L249,502L252,501L255,501L257,501L258,503L256,504L257,507L257,509L254,512L244,516L242,518L235,519L230,520L228,520L225,523L225,525L223,527L218,531L215,534L213,535L211,537L207,543L207,550L209,553L211,555L211,557L208,558L203,560L201,562L199,564L198,567L197,569L196,571L196,573L194,573L189,572L184,574L182,577L179,581L176,583L174,582L170,581L167,582L163,581L159,581L157,580L154,579L147,578L144,579L142,581L138,580L135,580L132,583L130,584L128,585L125,584L124,582L122,579L121,575L120,573L122,570L120,568L116,562L112,561L109,561L109,557L110,554L111,552L114,550L115,548L118,548L119,546L115,541L117,538L118,536L121,534L122,532L120,530L120,527L120,525L118,521L123,522L126,520L127,518L126,515L128,513L130,512L130,510L131,508L131,505L131,501L133,500L135,499L137,498L139,497L141,495L141,493L139,492L139,490L139,488L137,487L134,486L132,485L129,487L127,486L123,485L121,485L120,483L121,482L121,479L117,479L115,480L112,481L113,478L115,476L115,474L115,472L116,470L114,470L115,467L113,465L113,463L114,460L116,459L118,458L121,459L124,459L126,459L127,457L130,455L134,455L136,456L138,459L140,461L145,461L150,462L154,463L156,464L160,466L162,467L169,470L171,470L175,470L178,471L180,471L182,472L186,474L188,473L191,475L194,477L198,477L200,477ZM475,392L474,394L474,397L472,400L472,403L468,405L466,403L465,402L462,403L460,403L456,403L454,404L453,407L451,409L449,410L447,409L444,410L442,412L438,413L437,415L437,417L434,418L430,418L428,418L426,418L423,417L421,415L418,414L417,412L416,409L416,406L417,404L418,401L422,401L425,400L426,398L428,397L428,394L431,392L432,390L434,390L437,390L439,391L440,389L441,387L443,389L445,390L445,393L449,393L449,391L451,390L454,389L456,390L458,389L460,388L465,387L468,388L469,390L471,391L474,392ZM414,440L412,439L411,442L409,442L407,444L405,445L404,447L405,449L404,451L402,452L401,453L401,455L400,458L397,457L394,457L393,455L391,457L388,458L386,457L382,458L383,456L383,453L381,452L382,450L381,448L380,446L380,443L382,442L384,441L386,441L389,442L391,442L393,441L395,439L399,438L402,438L404,437L407,437L408,435L411,434L412,436L413,438ZM547,438L549,440L554,440L557,438L558,437L560,436L562,436L564,437L565,442L564,444L559,447L558,445L557,447L557,450L558,452L556,454L557,461L557,464L555,465L553,465L551,465L548,462L547,463L543,463L539,462L536,462L532,464L529,466L526,469L525,471L522,473L518,473L514,473L509,473L507,474L504,474L499,474L495,474L491,475L491,473L492,471L489,470L487,468L485,466L486,464L485,462L481,465L479,464L476,464L474,463L471,462L473,461L471,459L472,457L469,455L466,454L464,453L463,451L463,449L461,447L460,446L458,445L456,443L459,441L461,441L462,439L465,439L466,437L467,435L467,433L469,431L469,428L470,426L471,424L472,421L473,419L473,417L474,415L476,413L478,413L481,410L483,408L484,406L487,408L489,407L493,408L496,407L498,406L500,407L503,409L505,409L509,405L511,404L514,403L516,402L517,400L519,398L521,397L523,397L525,399L527,401L528,403L529,404L531,407L534,410L536,411L537,413L540,414L542,417L543,419L543,422L544,424L544,428L544,430L545,433L546,435L546,437ZM113,481L116,479L119,479L121,481L120,483L120,485L122,485L126,485L128,486L131,487L132,485L136,487L139,487L139,490L139,492L141,493L142,495L139,497L137,498L135,499L133,500L131,501L131,504L131,507L130,510L130,512L128,513L126,515L127,517L126,520L123,522L119,521L119,523L120,527L120,530L122,532L121,534L118,536L117,538L116,540L117,546L118,548L115,548L114,550L112,551L110,554L109,557L109,561L103,562L99,560L95,558L92,558L89,558L90,556L92,552L93,549L94,547L94,545L96,540L96,536L99,537L97,535L93,535L92,531L95,531L97,530L98,527L100,526L98,526L95,529L93,530L91,529L91,527L93,523L94,521L95,519L98,517L101,513L104,509L104,507L107,502L109,500L110,497L111,494L111,491L111,487L112,485L112,482ZM480,351L481,353L482,355L484,357L485,359L487,360L486,362L487,364L487,367L484,369L482,372L480,374L478,378L477,380L475,383L475,385L476,387L476,389L478,391L475,392L471,391L469,390L468,388L465,387L462,388L460,388L458,390L455,389L453,389L451,390L449,392L447,393L446,391L444,390L442,387L440,388L439,391L437,390L435,389L432,385L432,383L430,383L427,382L425,383L422,381L423,378L420,378L417,377L414,376L415,379L413,380L410,379L408,378L407,376L409,374L407,373L405,373L403,372L399,371L397,369L395,368L394,370L393,368L394,364L393,362L391,359L391,357L390,355L390,353L391,351L390,348L389,347L389,343L388,341L385,339L384,337L386,335L387,332L385,326L385,324L387,325L388,322L386,322L384,320L389,319L395,317L400,314L403,314L405,311L406,309L409,308L413,306L418,304L420,304L423,303L425,304L427,306L424,305L425,308L428,311L433,310L435,308L438,309L441,308L445,308L450,308L454,308L459,307L465,307L467,306L469,307L471,308L472,310L473,312L475,317L477,322L478,325L479,328L480,330L476,334L475,337L474,339L476,340L477,341L479,342L479,345L479,348ZM302,370L300,370L298,368L299,366L300,364L298,362L297,361L295,361L293,358L291,358L289,358L287,357L285,358L283,357L279,356L277,355L280,354L284,357L283,354L283,351L284,349L286,347L288,345L289,343L290,341L292,335L293,333L296,333L299,331L300,330L304,327L309,327L311,327L313,327L315,329L317,330L316,334L315,338L312,340L311,342L313,343L314,345L313,347L312,348L311,351L308,352L306,352L304,352L303,353L304,356L305,358L304,360L303,362L302,365L302,367ZM285,358L283,360L280,360L278,359L276,359L278,357L281,358L284,358ZM305,326L302,326L304,326ZM398,616L395,616L398,615ZM302,380L302,383L303,384L305,386L305,387L304,390L301,390L299,390L299,388L298,386L298,384L299,382L301,379ZM446,294L446,292L447,289L447,293ZM465,306L464,304L464,302L464,299L462,297L459,296L457,296L453,295L451,294L449,294L448,291L447,288L446,285L446,282L448,279L450,276L454,274L457,274L459,274L461,273L464,274L468,273L472,273L475,273L477,271L480,272L481,273L486,274L489,275L491,277L494,279L496,279L497,281L496,284L499,285L498,288L496,288L495,291L493,292L492,294L492,297L491,300L491,303L493,303L493,305L491,304L489,304L488,306L485,307L485,309L482,311L480,311L478,311L475,312L473,312L472,310L471,308L469,307L467,306ZM497,279L494,279L491,277L489,275L487,274L483,273L480,272L477,271L476,273L473,274L470,273L464,273L462,274L459,274L457,274L454,274L451,276L448,279L445,281L445,278L444,272L444,269L446,267L447,263L447,260L448,256L453,254L455,252L456,254L460,257L463,262L467,263L469,262L472,259L472,256L471,251L470,249L471,247L474,245L476,243L478,243L481,245L483,245L485,246L487,248L489,249L492,248L496,248L498,248L500,250L502,252L502,255L502,259L504,258L505,260L507,262L508,265L509,267L509,269L507,270L506,273L505,275L503,276L500,276L499,278ZM307,449L310,449L313,448L316,449L318,448L320,446L321,443L323,441L323,444L325,446L327,447L328,450L329,449L332,445L333,443L334,441L335,443L338,443L341,444L342,445L342,443L341,441L343,439L345,440L346,437L346,435L349,436L351,437L353,435L355,434L357,433L359,433L363,433L365,432L365,434L366,436L368,438L370,439L372,439L376,440L378,440L382,441L381,443L379,444L381,446L380,449L381,452L383,453L385,455L382,453L380,454L377,453L375,455L372,457L369,458L366,458L366,462L368,465L369,467L368,469L366,470L367,475L368,478L371,482L374,483L379,487L381,488L383,492L385,495L386,501L387,503L390,506L394,510L398,513L402,515L405,515L412,514L414,515L414,517L411,520L413,523L419,526L426,528L429,529L431,531L438,534L443,538L444,540L444,544L444,547L440,546L437,540L432,540L429,539L426,537L424,540L422,544L421,548L422,552L425,553L427,554L429,556L429,560L430,562L427,563L424,564L423,566L423,571L419,575L417,578L416,580L412,580L411,577L413,574L414,571L413,569L415,568L417,567L417,564L415,560L415,557L412,553L411,549L410,547L406,546L400,543L401,541L400,538L398,536L395,537L393,537L394,535L392,534L390,534L386,529L385,527L383,527L380,526L378,527L376,526L374,524L371,523L366,518L364,516L361,513L359,510L357,509L355,508L352,508L353,506L351,503L348,501L347,499L346,497L346,495L345,492L343,490L343,484L340,481L337,480L332,476L328,475L323,475L320,479L317,482L313,484L310,484L311,482L312,480L312,478L309,478L307,477L305,476L304,474L304,471L305,469L305,467L303,466L302,463L303,461L306,460L307,458L306,456L305,453L304,451L306,450ZM344,501L344,503L342,502L344,501ZM410,576L409,578L406,583L405,586L405,588L404,590L406,592L407,595L406,597L405,600L403,602L400,601L398,601L395,597L392,595L389,595L384,593L381,591L379,590L377,589L375,588L373,588L370,586L369,584L370,582L370,580L372,578L374,580L377,579L378,577L381,578L383,579L385,580L389,580L393,580L396,579L399,578L402,577L405,577L407,576L409,575ZM334,533L336,538L335,541L334,543L334,546L334,548L333,558L332,561L330,561L328,560L325,563L323,565L321,564L319,563L317,560L317,555L318,552L319,550L319,548L318,546L319,542L318,539L317,537L316,536L316,532L318,533L321,533L324,531L326,529L328,527L331,527L332,529L334,530ZM156,290L154,288L156,289ZM186,279L184,280L183,282L182,283L179,283L179,285L176,286L176,290L178,292L180,293L183,293L184,291L186,292L187,294L187,296L189,297L191,297L190,298L190,301L190,304L190,306L189,309L189,312L189,316L187,317L186,319L183,323L183,326L180,326L178,325L176,325L174,325L172,325L170,326L167,327L165,328L163,327L161,329L159,329L156,330L151,330L149,329L147,329L148,327L150,326L146,326L144,326L146,324L148,323L145,323L142,322L144,320L146,319L145,317L146,315L148,316L150,317L150,314L153,312L156,313L159,313L161,313L160,311L157,312L155,312L153,311L150,311L152,310L155,309L157,308L158,305L161,304L157,302L156,300L154,299L152,298L153,295L155,295L156,293L159,293L158,291L157,289L157,287L157,285L159,285L162,285L164,286L165,288L169,288L171,286L174,286L176,284L173,283L170,281L173,280L175,279L175,277L177,275L180,275L182,276L183,278L182,280L184,279L184,276L186,275L188,276L187,278ZM472,403L474,404L477,406L479,407L481,408L479,412L477,413L475,414L474,416L473,419L472,421L471,424L470,426L469,428L469,431L468,433L467,435L466,437L465,439L462,439L461,441L459,441L456,442L453,442L450,442L448,443L447,445L445,446L443,446L441,447L438,449L435,450L431,451L428,450L426,448L423,447L421,445L419,444L416,441L414,440L413,438L412,436L411,434L409,434L410,432L413,432L413,429L412,427L412,425L414,424L414,422L412,421L413,419L415,420L418,420L418,418L419,416L421,415L423,417L425,418L428,418L430,418L434,418L437,417L437,415L438,413L442,412L444,411L446,409L448,410L451,409L453,407L454,404L456,403L458,402L461,403L464,402L466,402L467,404L472,403ZM475,568L476,570L478,572L475,572L473,571L472,569L474,568ZM480,577L481,578L479,579L476,577L479,576ZM475,564L474,562L476,564ZM466,551L464,551L462,549L460,547L462,545L463,547L464,550ZM509,554L511,556L513,556L516,557L519,557L521,559L521,562L522,564L525,565L527,567L525,567L522,566L521,564L519,562L517,562L514,562L512,559L509,557L506,556L504,556L506,553L508,553ZM522,524L519,524L519,522L522,522ZM512,600L509,598L512,599ZM569,602L567,600L568,598L569,600ZM562,578L560,576L561,577ZM562,582L563,580L564,578L564,580ZM542,581L540,582L541,578L543,580ZM539,580L537,582L538,579ZM541,587L539,586L541,586ZM556,565L558,565L557,567L554,567L555,565ZM556,585L554,587L554,585ZM530,587L527,589L529,588ZM533,570L530,569L529,567L531,568L533,569ZM537,572L534,572L536,571ZM546,560L543,560L544,558L542,556L543,554L546,554L546,558ZM546,541L548,543L549,545L548,547L544,546L545,544L543,546L540,545L540,543L542,542L545,540ZM534,525L531,525L533,524ZM532,533L532,536L530,535L528,536L527,534L529,533L532,532ZM576,592L574,590L574,588L575,585L579,583L579,587L579,589ZM524,609L526,609L528,607L529,609L531,611L534,610L536,609L540,608L544,609L546,609L550,608L550,610L553,610L556,609L557,607L558,609L557,612L552,613L549,614L544,615L538,617L537,615L535,614L527,614L523,614L521,614L520,612L520,610L522,608ZM538,503L540,504L542,505L542,508L539,510L540,513L540,515L539,517L537,519L535,518L530,518L528,517L525,517L522,520L518,519L516,520L515,522L513,524L509,524L511,527L511,529L513,529L516,530L518,532L515,531L512,530L510,531L511,532L513,534L514,536L509,532L506,532L507,535L510,537L507,537L505,533L502,532L499,531L499,529L496,530L496,532L496,536L500,541L502,544L504,545L506,547L508,550L506,552L505,549L503,548L501,550L503,552L505,553L503,555L500,556L502,557L505,558L508,559L510,561L513,561L514,563L516,563L519,564L520,569L521,571L521,573L518,572L516,571L514,569L512,569L509,570L507,572L509,573L510,576L512,576L514,577L511,580L509,580L508,579L506,578L505,580L506,582L509,586L510,589L510,592L512,595L510,594L507,592L506,590L503,595L504,597L502,594L499,590L497,588L495,590L495,593L493,591L490,588L491,584L489,580L487,579L485,577L483,576L485,573L485,570L489,570L490,568L492,567L496,568L500,569L503,570L505,571L506,569L508,569L507,567L505,567L503,566L500,565L498,564L496,566L492,565L490,566L488,567L486,568L484,565L482,568L480,565L479,563L477,561L476,560L480,559L480,556L478,557L475,557L473,555L471,554L469,553L467,549L465,547L467,548L468,545L468,543L469,541L472,540L472,537L473,535L475,533L476,531L475,528L476,527L479,526L482,526L484,524L486,521L488,520L492,520L494,520L495,516L497,516L500,516L503,514L505,514L507,513L510,512L513,510L516,509L518,511L520,512L523,511L526,513L529,511L532,510L534,510L536,508L536,506L535,504L536,502ZM336,424L334,423L332,422L329,422L326,420L324,420L326,422L323,422L321,423L316,423L314,421L315,417L315,415L317,411L318,409L318,407L320,404L322,402L321,399L319,399L317,398L315,397L312,397L310,396L308,396L306,394L305,391L304,389L305,387L304,385L302,383L302,380L305,377L305,375L303,374L303,371L302,367L301,366L304,364L304,360L305,358L304,356L303,353L304,352L306,352L308,352L311,352L311,350L312,348L314,346L314,344L311,343L311,341L314,340L315,336L317,331L316,329L316,326L317,324L321,323L325,324L326,326L329,326L329,329L330,326L330,322L334,322L337,321L340,326L342,326L338,321L335,321L334,319L334,315L331,314L333,312L335,310L333,308L332,304L334,304L337,305L340,306L342,306L344,307L345,310L343,312L346,311L348,312L351,314L353,313L354,317L352,318L355,319L358,320L360,318L364,317L366,315L369,312L372,313L374,315L377,317L380,317L381,319L381,322L383,323L385,324L385,326L387,331L386,334L385,336L385,339L388,341L389,343L389,346L390,348L390,350L390,352L389,354L390,356L391,359L393,360L394,364L393,366L392,370L390,370L389,368L387,367L388,369L385,371L383,372L381,373L378,374L376,375L374,376L371,377L369,378L367,380L365,379L365,382L366,384L368,385L368,387L368,389L369,391L370,393L372,395L374,396L375,398L378,400L379,401L381,403L383,404L383,407L381,408L379,407L378,410L376,412L373,414L372,415L373,417L374,420L375,422L375,425L372,424L371,422L369,423L366,422L360,424L357,425L356,426L353,427L351,425L349,424L346,424L346,426L344,428L342,427L341,425L339,423L336,424ZM379,313L377,314L375,314L374,311L375,309L377,309L379,311ZM384,320L383,322L382,319L381,317L383,319ZM357,313L355,312L356,312ZM329,306L330,302L329,304L332,304L329,305ZM333,501L333,503L334,512L332,515L331,519L330,523L326,523L325,521L325,519L323,518L324,515L323,512L322,510L322,508L324,505L327,503L329,502L331,503L331,499L333,500ZM315,422L314,423L311,425L309,423L307,425L308,427L306,429L305,430L302,432L301,435L298,437L297,439L297,441L296,443L298,444L298,442L301,440L305,441L305,443L305,445L306,447L306,450L304,451L305,453L306,456L308,457L307,460L304,461L302,462L303,464L304,466L306,468L304,471L304,473L305,476L307,477L309,478L312,478L312,480L311,482L310,484L307,485L302,489L301,490L299,493L295,494L293,494L289,494L288,492L285,491L284,489L282,489L280,487L278,488L276,488L273,487L271,486L270,484L267,485L259,489L258,491L256,493L256,499L257,501L255,501L252,501L249,502L247,501L245,500L243,501L241,499L239,498L238,496L236,494L233,493L229,491L227,493L224,492L222,492L219,492L217,490L215,489L213,489L211,487L209,486L207,484L205,483L204,480L202,479L200,477L202,476L205,475L208,468L210,459L213,458L213,450L214,447L215,444L216,445L218,448L218,452L219,454L218,447L217,444L214,441L216,440L216,438L216,433L215,431L210,427L209,424L208,422L209,418L207,416L210,414L212,415L210,414L206,413L204,411L205,409L203,409L202,407L200,406L198,405L196,404L191,401L188,401L186,398L184,396L186,396L188,395L186,394L189,393L187,391L184,391L185,388L187,387L193,387L195,388L198,387L202,387L204,388L206,391L209,391L213,392L215,392L220,394L219,391L220,384L219,382L219,379L218,377L221,377L224,377L225,379L225,381L227,382L229,383L232,384L235,385L239,384L242,384L239,383L240,380L245,378L248,377L252,376L253,375L255,374L257,365L258,363L261,361L266,361L267,363L268,365L269,367L271,367L273,368L274,371L276,371L277,374L280,375L282,376L282,379L282,381L284,381L287,381L288,379L288,382L289,384L291,385L293,387L294,389L297,389L299,390L301,390L304,391L306,392L307,396L310,396L311,397L314,397L316,398L319,399L321,399L322,402L320,404L318,407L318,409L317,411L316,413L316,416L315,419L315,422ZM447,118L446,115L445,112L443,111L442,109L443,106L443,104L443,102L442,99L441,97L440,95L441,93L440,91L438,89L438,87L437,84L437,81L436,80L434,78L432,76L429,75L426,74L424,73L423,72L421,70L419,68L417,66L419,66L419,63L420,62L422,61L424,63L425,65L427,68L428,70L431,70L433,71L435,70L437,68L439,68L441,69L443,70L445,67L446,65L448,64L448,61L447,58L448,56L447,52L448,50L450,46L452,45L454,44L456,42L458,43L460,44L464,46L466,46L468,50L468,52L466,55L467,57L466,59L465,61L467,61L466,67L468,70L469,72L472,73L474,73L475,75L478,78L479,81L479,83L478,85L477,88L477,90L476,92L477,94L479,96L480,99L482,101L483,103L485,105L488,110L488,112L486,113L486,116L487,118L487,120L488,121L487,123L489,126L492,127L492,128L492,131L494,133L496,134L497,136L498,138L497,142L496,144L499,146L501,147L504,149L506,150L508,152L509,153L510,156L510,160L508,165L506,168L505,172L503,175L502,179L501,181L499,184L498,187L496,189L495,191L493,195L491,199L489,200L486,200L484,202L481,203L481,200L480,202L478,204L476,203L477,205L475,207L473,207L471,209L468,210L466,211L464,212L462,213L460,214L457,214L455,217L455,215L453,213L452,211L452,214L449,215L449,213L450,211L449,209L447,209L444,208L442,207L440,207L439,204L438,201L439,198L439,195L439,193L438,191L438,189L436,185L435,182L435,179L434,177L433,174L433,171L435,168L436,166L435,165L437,163L439,163L440,161L440,159L441,157L443,155L444,152L446,151L447,148L448,146L449,144L450,142L452,139L452,136L453,134L455,132L457,132L457,130L457,128L456,124L456,122L452,119L450,118L448,118ZM445,210L443,209L444,210ZM446,210L448,211L448,213L446,211ZM454,131L452,130L455,129ZM497,248L494,248L490,250L488,249L485,246L483,245L481,245L478,243L476,243L474,245L471,247L471,244L470,241L469,239L468,241L464,240L463,238L461,236L462,234L460,232L460,229L460,227L462,226L464,225L466,222L470,220L475,219L475,217L477,217L483,217L487,218L491,217L495,217L497,217L496,219L495,223L495,225L494,227L496,233L496,236L497,238L498,240L500,242L498,244L497,246ZM454,238L457,238L460,239L458,241L457,242L454,244L452,246L451,249L451,246L448,244L449,242L448,241L450,240L453,238ZM456,234L454,236L451,234L449,234L452,232L452,230L455,231L456,234ZM460,238L457,237L460,236ZM369,291L368,293L366,294L365,296L367,297L366,299L364,300L364,304L364,306L361,305L361,303L360,300L358,300L356,298L356,296L355,293L354,291L356,291L358,289L361,289L360,291L362,290L363,288L364,286L366,285L369,286L368,288ZM342,306L340,306L338,306L334,304L332,304L332,302L332,297L330,294L328,293L328,288L328,284L328,281L329,276L332,277L333,278L334,276L335,274L338,274L339,270L337,270L335,272L334,275L332,275L330,274L332,270L333,268L336,268L339,268L342,267L344,263L345,261L348,260L350,259L350,261L350,263L350,267L349,270L348,273L348,277L350,278L353,278L353,281L352,283L350,284L348,283L347,287L347,289L344,289L344,292L342,294L341,296L342,299L340,301L341,303ZM351,293L352,296L352,298L352,301L349,302L345,300L343,297L344,295L348,293L350,294ZM357,305L360,306L361,309L358,309L354,307L354,304ZM351,307L351,305L353,302L352,306ZM368,304L365,305L366,303L368,303ZM349,306L347,304L349,305ZM345,305L343,305L343,302L345,303ZM392,302L388,301L388,299L392,300ZM435,389L433,390L431,391L428,394L428,396L426,398L425,400L422,401L419,401L417,404L414,404L412,403L410,404L407,404L404,402L402,402L400,401L397,401L395,400L395,403L393,404L392,407L390,406L387,407L385,405L383,404L381,403L379,401L378,400L375,398L374,396L372,395L370,393L369,391L368,389L368,387L368,385L366,384L365,382L364,380L366,382L368,379L370,378L372,378L375,376L377,374L379,373L383,372L385,371L388,370L386,368L389,368L390,370L392,370L394,369L397,368L398,371L401,371L403,372L407,373L409,374L407,376L408,378L410,379L411,381L414,380L414,377L417,377L419,378L422,378L421,380L423,381L426,382L428,382L431,383L432,385L435,388ZM643,589L646,589L648,588L651,587L653,586L654,588L656,588L658,586L660,586L659,588L656,591L653,594L651,595L650,597L648,596L646,597L643,597L639,594L638,592L641,591L643,589ZM381,457L385,459L387,458L389,457L392,456L394,457L397,457L400,458L401,455L400,453L402,452L404,451L405,449L404,447L405,445L407,444L409,442L411,442L411,440L414,440L416,441L419,444L421,445L423,447L426,448L428,450L431,451L434,450L437,450L439,448L441,447L441,450L442,452L444,454L444,456L447,457L448,458L446,459L445,462L444,464L442,464L440,461L438,461L435,461L432,461L430,462L428,461L426,461L424,461L420,459L415,461L414,463L411,463L410,461L407,461L407,465L406,467L408,470L410,472L412,475L413,477L415,480L417,482L419,484L421,486L423,488L425,489L426,491L428,493L430,495L427,494L424,493L421,490L418,489L415,488L412,489L410,488L408,485L406,484L404,483L401,478L402,477L404,477L401,475L398,472L397,468L397,466L393,462L391,460L389,463L387,465L386,468L383,466L382,464L382,462L381,458ZM419,497L421,497L424,497L421,498L419,497ZM425,494L419,495L416,494L419,493L424,494ZM420,492L417,492L418,490L421,491ZM396,466L394,465L391,464L393,462L394,464ZM400,476L398,474L397,473L395,471L398,473L400,474L401,476ZM392,471L390,467L390,463L391,465L392,467L392,470ZM441,502L442,504L440,503L437,501L433,499L430,499L426,497L424,496L426,496L432,498L434,499L437,500L439,502ZM557,494L555,495L553,495L551,496L548,494L545,495L542,497L540,498L540,500L538,501L536,502L535,504L536,506L536,508L534,510L532,510L529,511L526,513L523,511L520,512L518,511L516,509L514,510L511,511L509,512L506,514L504,514L501,514L499,516L497,511L497,509L495,505L493,504L490,503L488,501L490,499L489,496L489,494L489,492L491,491L492,489L493,488L492,485L490,483L487,481L486,479L485,477L485,474L487,472L488,470L491,471L491,473L491,475L495,474L499,474L504,474L507,474L509,473L514,473L518,473L522,473L524,472L526,469L529,466L532,464L536,462L539,461L543,463L546,463L548,462L551,465L553,465L555,465L558,468L557,470L553,471L553,474L552,478L553,482L549,488L551,488L554,491L556,493ZM285,358L287,357L289,358L291,358L293,357L293,359L295,361L297,361L300,363L300,366L298,368L299,369L302,370L303,372L304,374L305,376L303,378L301,379L299,382L298,384L298,386L299,388L296,389L294,388L291,386L289,384L289,382L289,379L287,380L284,381L282,381L282,379L282,377L281,375L278,374L277,372L274,371L273,368L272,366L270,367L268,365L267,363L267,361L272,358L275,357L276,359L279,359L281,360L284,359ZM336,428L337,426L336,424L339,423L341,425L342,427L343,428L345,427L346,424L349,424L351,425L352,427L354,426L356,426L359,424L365,423L367,422L370,423L372,423L374,425L375,422L373,421L374,419L372,416L373,414L375,412L378,411L379,408L381,408L383,407L383,405L385,405L387,407L389,407L392,407L393,404L395,403L395,400L397,401L400,401L402,402L404,402L407,404L410,404L412,403L414,403L416,405L416,408L417,412L418,414L419,417L418,419L416,420L414,420L412,420L414,422L414,424L412,425L412,427L412,429L413,431L410,432L409,434L408,437L405,437L403,438L399,438L397,439L395,440L392,442L389,442L386,441L384,441L380,440L376,440L372,439L370,439L368,438L366,436L365,434L366,432L363,433L361,433L358,433L355,434L353,435L351,437L349,436L346,435L345,433L343,435L341,435L340,433L337,432L336,430Z"},"europe|groupe:fondateurs":{"c":"europe","d":"M302,370L300,370L298,368L299,367L300,364L298,362L297,361L295,361L293,359L293,358L291,358L290,357L289,358L287,357L286,359L284,358L281,357L278,356L277,355L280,354L284,357L284,355L284,353L283,351L284,349L285,348L288,345L289,343L290,341L292,335L293,333L296,333L299,331L300,330L304,327L306,327L309,327L311,327L313,327L315,329L317,330L316,334L315,336L315,338L314,340L312,340L311,342L312,343L314,344L314,346L312,348L311,349L311,351L308,352L307,353L305,352L303,352L303,355L304,357L305,359L303,362L302,365L302,367ZM285,358L283,360L280,360L279,359L277,359L276,357L278,357L281,358L284,358ZM305,326L303,326L305,326ZM294,331L292,332L294,330ZM283,352L284,353L281,353ZM302,380L302,383L303,384L305,386L305,387L304,389L304,391L302,390L300,391L298,390L299,388L298,386L298,384L299,382L300,381L301,379ZM307,449L310,449L313,448L316,449L318,448L320,446L319,444L321,443L323,441L323,444L325,446L327,447L328,450L329,452L330,450L330,448L332,445L333,443L333,441L335,442L336,444L338,443L340,443L341,445L342,443L341,441L342,439L344,440L346,440L345,438L346,435L349,436L350,437L352,437L354,434L357,433L359,433L361,433L363,433L365,432L365,433L366,436L368,438L370,439L372,439L376,440L378,440L382,441L381,443L379,444L379,446L382,446L381,448L380,450L381,452L383,453L384,454L384,456L382,453L380,454L377,453L375,455L372,457L370,458L368,458L369,457L367,458L366,460L366,462L368,465L369,466L369,468L367,468L366,470L367,475L368,478L369,480L371,482L374,483L379,487L381,488L383,492L385,495L386,501L387,503L390,506L394,510L398,513L402,515L405,515L412,514L414,515L414,517L413,518L411,520L411,522L413,523L419,526L426,528L429,529L431,531L438,534L439,535L443,538L444,540L445,542L444,544L444,547L442,547L440,546L437,540L432,540L429,539L428,537L426,537L424,540L422,544L421,548L421,550L422,552L425,553L427,554L429,556L429,560L430,562L429,563L427,563L424,564L423,566L423,571L419,575L417,578L416,580L412,580L411,579L411,577L411,575L413,574L414,571L413,569L415,568L417,567L417,564L416,562L415,560L415,557L412,553L411,549L410,547L408,546L406,546L400,543L401,541L400,538L398,536L396,536L394,537L394,535L392,534L390,534L386,529L385,527L383,527L380,526L378,527L376,527L374,524L371,523L366,518L364,516L361,513L359,510L357,509L355,508L353,508L353,506L351,503L349,501L348,500L346,499L346,497L346,495L345,492L343,490L343,484L342,483L340,481L337,480L332,476L328,475L326,474L323,475L320,479L317,482L313,484L310,484L310,483L312,481L313,479L312,478L309,478L307,477L305,476L304,474L303,472L305,470L306,468L305,467L303,466L303,464L302,462L303,461L306,460L307,458L306,456L305,453L304,451L306,450ZM344,501L344,503L342,502L343,501ZM364,601L362,600L364,601ZM410,576L409,578L406,583L405,586L405,588L404,590L406,592L406,594L407,596L406,597L405,599L405,601L403,602L400,601L398,601L395,597L393,596L392,595L389,595L384,593L381,591L380,590L379,589L377,589L375,588L373,588L372,587L370,586L369,584L370,582L370,580L372,579L374,580L377,579L378,577L380,577L381,578L385,580L389,580L393,580L395,579L398,579L399,578L402,577L404,577L405,576L409,575L411,575ZM334,533L336,538L336,540L334,543L334,545L334,547L333,558L332,559L331,561L328,560L326,560L325,563L323,565L321,564L320,564L318,561L317,560L317,555L318,552L319,551L320,549L318,548L318,546L319,544L319,542L318,539L317,537L316,536L316,534L316,532L318,533L321,533L322,532L324,531L326,529L328,527L331,527L332,529L334,530L333,532ZM318,562L317,564L317,561ZM336,424L334,423L332,422L329,422L328,421L326,420L324,420L326,422L324,423L322,422L319,423L316,423L314,421L315,419L315,417L315,415L317,411L318,409L318,407L320,404L322,402L322,400L319,399L317,398L315,397L312,397L311,397L309,396L307,396L306,394L306,392L304,391L304,389L305,387L305,386L303,384L302,383L302,381L303,378L305,377L305,375L304,374L304,373L303,371L302,370L302,367L301,366L304,364L304,360L305,358L304,356L303,353L304,352L306,352L308,352L311,352L311,350L312,348L313,347L314,345L314,343L311,343L311,341L314,340L315,338L315,336L316,334L317,331L316,329L316,326L317,324L321,323L325,324L326,326L327,328L328,325L329,327L329,329L330,326L330,324L330,322L331,321L334,322L337,321L340,326L342,326L340,326L338,321L335,321L334,320L334,315L332,314L332,312L333,312L335,310L333,308L332,306L332,304L334,304L337,305L340,306L342,306L344,307L345,308L344,311L346,311L348,312L351,314L353,313L354,315L354,317L352,318L353,320L355,319L358,320L360,318L364,317L366,315L369,312L371,312L373,313L374,315L377,317L380,317L381,319L381,322L383,323L385,324L385,325L387,331L386,334L385,336L384,338L385,339L388,341L389,343L389,345L389,347L390,348L391,350L390,352L389,354L390,356L391,359L393,360L394,364L393,366L392,370L391,371L389,369L387,367L388,369L386,370L384,371L381,373L379,373L378,375L376,375L374,376L372,378L371,378L369,378L367,380L366,382L365,380L365,382L366,384L368,385L369,387L367,389L369,390L370,393L371,395L373,395L374,396L375,398L377,399L378,400L380,401L381,403L383,404L383,407L381,408L379,407L378,410L376,412L373,414L372,415L373,417L374,419L373,421L375,422L375,425L373,425L372,424L371,422L369,423L367,422L366,422L365,423L360,424L359,424L357,425L355,426L353,427L351,425L349,425L347,424L346,426L345,428L343,427L342,426L340,424L338,424ZM379,313L380,315L377,314L376,315L375,314L374,311L375,309L377,308L379,310L378,312ZM384,320L383,322L382,320L381,319ZM357,313L355,312L356,311ZM329,306L329,304L330,302L329,304L332,304L329,305ZM331,307L329,307L331,307ZM333,501L333,503L333,505L334,512L332,515L331,519L331,520L330,523L326,523L325,521L325,519L324,518L324,516L322,515L323,513L322,511L322,510L322,508L324,505L327,503L329,502L331,503L331,501L331,499L332,498L333,500ZM315,422L314,423L312,425L310,424L308,424L308,426L306,429L305,430L302,432L301,434L300,436L298,437L297,438L297,441L297,442L296,443L297,444L299,443L300,441L303,440L305,441L305,442L304,445L306,447L307,448L306,450L304,450L304,452L306,454L308,457L307,460L304,461L302,461L302,463L303,465L304,466L306,468L305,470L303,472L304,474L305,476L307,477L309,478L312,478L313,479L312,481L310,483L310,484L307,485L302,489L301,490L300,492L298,493L295,494L293,494L289,494L288,492L285,491L284,489L282,489L281,487L279,487L278,488L276,488L273,487L271,486L270,484L268,484L266,485L259,489L258,491L256,493L256,499L257,501L255,501L254,501L252,501L250,502L247,501L245,500L243,501L242,500L239,498L240,496L238,496L236,496L236,494L234,494L232,492L229,491L227,493L224,492L222,492L219,492L217,490L216,489L214,489L211,487L209,486L207,484L205,483L204,483L204,482L204,480L202,479L201,478L202,476L205,475L208,468L210,459L211,458L212,456L211,458L213,450L214,447L215,444L216,445L217,447L218,452L219,454L219,452L218,447L217,444L214,441L216,441L216,438L216,433L216,431L215,431L210,427L209,424L208,422L208,420L209,418L208,416L209,414L211,415L212,416L210,414L206,413L205,413L205,411L205,409L203,409L202,407L201,407L199,405L197,404L195,403L191,401L190,401L188,401L186,399L184,396L186,396L188,395L186,394L189,393L188,392L186,391L184,390L185,388L187,387L193,387L195,388L198,387L202,387L204,388L206,391L209,391L213,392L215,392L220,394L219,391L220,384L219,382L219,379L218,378L220,376L224,377L225,379L225,380L225,382L227,382L229,383L232,384L235,385L237,385L239,384L242,384L239,383L240,380L245,378L248,377L252,376L253,375L255,374L257,365L258,363L261,361L266,361L267,362L267,364L269,366L270,367L272,366L273,368L274,371L276,371L277,372L277,374L279,374L281,375L282,376L282,378L282,380L284,381L286,381L287,380L288,379L288,382L289,383L290,385L292,386L294,388L295,389L297,389L299,390L301,391L303,390L305,391L306,393L307,396L309,396L310,397L312,397L315,397L316,398L319,399L321,399L322,402L320,404L318,407L318,409L317,411L316,413L316,416L315,419L314,421ZM285,358L286,358L288,357L290,357L291,358L293,358L293,359L295,361L297,361L298,362L300,363L300,366L298,368L299,369L302,370L303,371L304,373L304,374L305,375L305,377L303,378L302,380L300,381L299,382L298,384L298,386L299,388L298,389L296,389L294,389L293,387L291,386L289,384L289,382L289,379L288,379L287,381L284,381L282,381L282,379L282,377L281,375L279,374L277,375L277,372L276,371L274,371L273,368L273,367L270,367L269,366L267,364L267,362L267,361L272,358L275,357L276,359L278,359L280,360L281,360L284,359Z"},"europe|ville:Bruxelles":{"c":"europe","x":285.1,"y":366.7},"europe|ville:Strasbourg":{"c":"europe","x":317.7,"y":406.3},"europe|ville:Berlin":{"c":"europe","x":377.1,"y":343.5},"europe|ville:Rome":{"c":"europe","x":369.2,"y":516.4},"europe|ville:Madrid":{"c":"europe","x":168.1,"y":520},"europe|ville:Londres":{"c":"europe","x":241.4,"y":350.2},"europe|ville:Amsterdam":{"c":"europe","x":293,"y":342.7},"europe|ville:Varsovie":{"c":"europe","x":452.7,"y":342.9},"europe|ville:Rotterdam":{"c":"europe","x":288.2,"y":349.6},"europe|ville:Maastricht":{"c":"europe","x":298.7,"y":368},"europe|ville:Luxembourg":{"c":"europe","x":301.6,"y":388.4},"antique|fleuve:le Nil":{"c":"antique","l":"M534,448L534,448L534,449L535,450L535,451L535,452L535,453L535,454L535,455L536,456L536,457L536,458L535,459L534,459L534,460M534,448L534,446L534,445L534,444L534,443L534,442L533,441L533,439L533,438L533,437L532,435L532,434L532,433L532,432L530,431L529,431L528,431L528,430L527,428L527,427L526,426L526,425L527,425L528,423L529,423L529,422L529,421L529,420L529,419L529,418L528,418L527,417L526,418L525,418L524,419L523,419L522,420L522,419L521,419L520,418L519,418L519,417L518,417L517,416L516,415L516,414L515,414L515,413L514,412L513,412L512,411L512,410L511,409L510,408L509,407L508,406L507,406L507,405L506,405L505,404L504,404L504,403L503,403L502,402L502,401L502,400L503,399L502,397L502,396L501,395L501,394L500,393L500,392L500,391L500,390L500,389L500,388L500,387L500,386L501,385L501,384L501,383L501,382L502,381L502,380L503,379L504,377L504,375L504,374L504,373L504,372L504,371L504,370L504,369L504,368L503,367L503,366L503,365"},"antique|fleuve:le Tigre":{"c":"antique","l":"M612,247L613,248L613,249L614,249L615,250L616,250L617,251L618,251L619,251L618,252L618,253L618,254L619,254L620,254L621,255L622,254L623,255L623,256L624,256L624,257L625,257L626,258L626,259L626,260L626,261L626,262M626,262L626,263L626,264L626,265L627,266L627,267L628,268L629,269L630,270L631,271L632,271L632,272L632,273L632,274L633,274L633,275L634,275L634,276L635,277L635,278L636,280L637,281L638,282L639,283L640,283L641,283L642,283L643,283L644,283L645,283L645,284L645,286L646,286L646,288L645,288L645,289L645,290L646,291L647,292L648,292L648,293L649,294L650,294L650,295L651,295L652,296L653,296L654,296L655,296L656,296L657,297L659,297L660,298L661,299L662,298L662,299L663,299L664,298L665,298L666,299M626,262L626,262M666,298L666,298L667,297L667,296L668,296L669,295L670,296L671,296L672,296L673,296L674,296L675,296L677,297L677,298L677,299L677,300L678,301L679,301L680,302L681,303L682,303L683,303L683,304L684,305L685,305L685,306L686,307L687,307L688,308L688,309L689,310L689,311L689,312L690,313"},"antique|fleuve:l'Euphrate":{"c":"antique","l":"M605,286L606,287L607,287L607,286L608,286L609,285L610,285L611,285L612,285L613,284L614,284L615,283L616,283L617,284L618,285L619,285L620,284L621,284L621,285L621,286L622,287L622,288L623,288L624,288L624,289L624,290L625,290L625,289L626,289L626,290L627,291L627,292L628,292L629,293L630,293L631,293L632,293L633,293L634,293L635,293L636,293L637,293L638,293L639,294L640,294L641,295L642,295L643,295L644,296L645,296L646,297L646,298L647,298L648,299L647,300L647,302L648,303L649,304L649,305L650,306L650,307L651,308L651,309L652,309L653,310L653,311L653,312L654,313L654,314L655,314L657,315L658,315L659,315L660,316L661,315L662,315L663,315L664,316M664,316L665,316L666,316M664,316L664,316M666,316L667,316L668,317L668,316L669,317L670,316L671,316L672,317L673,316L674,316L675,317L676,317L677,317L678,317L679,318L680,318L682,316L685,315L687,315L688,314L689,314L690,313"},"antique|fleuve:le Tibre":{"c":"antique","l":"M288,181L288,181L288,183L289,184L290,185L289,186L290,187L291,187L291,188L291,189L291,190L291,191L291,192L290,192L290,193L290,194L290,195L289,195L289,196L289,197L289,198L290,199L290,200L291,201L291,202L292,202L292,203L292,204L291,204L291,205L290,206L290,207L289,208L288,209L287,209"},"antique|fleuve:le Rhône":{"c":"antique","l":"M256,138L256,138L255,139L253,140L252,141L251,141L250,141L249,140L247,141L246,141L244,142L243,142L242,140L242,139L241,138M234,140L233,140L232,141L231,141L231,143L230,144L230,145L229,145L229,146L228,147L228,146L227,145L227,144L226,143L225,144L224,144L223,144L222,144L221,144L220,144L220,145L220,146L220,147L219,148L219,149L219,150L219,151L219,152L219,153L219,154L219,155L219,156L218,157L218,158L218,159L217,160L216,162L216,164L216,165L216,167L217,168L216,169L215,170L214,171L214,172M214,172L214,172M214,172L213,172L212,173L211,174L211,175M214,172L214,173L214,174"},"antique|fleuve:le Danube":{"c":"antique","l":"M341,124L342,124L343,125L344,126L345,127L346,127L346,128L347,128L350,128L351,128L352,128L354,128L355,128L356,127L357,127L358,127L359,127L359,128L359,130L359,131L359,132L359,133L358,134L357,135L357,136L357,137L358,138L358,140L357,140L358,141L358,142L358,143L357,144L357,145L357,146L357,147L357,150L356,151L355,152L355,153L356,154L356,155L357,156L357,157L357,158L357,159L358,159L359,159L358,160L358,161L358,162L359,162L359,163L361,163L363,163L364,163L365,163L366,163L367,163L367,164L368,164L369,164L370,165L371,166L371,167L372,169L373,169L374,169L374,170L375,171L376,171L377,171L378,170L379,170L380,169L381,169L381,170L382,170L383,170L384,171L385,171L387,171L388,172L388,173L389,173L390,171L391,171L392,170L393,171L394,171L395,172L394,173L393,172L393,173L392,174L393,174L393,175L393,176L394,176L394,177L397,178L397,179L398,179L398,180L397,180L396,182L397,182L399,182L400,182L401,182M401,182L401,182M401,182L403,182L404,182L405,182L406,182L409,183L411,183L412,182L415,183L417,183L419,183L420,183L421,183L421,184L423,184L424,183L425,183L426,182L427,181L428,180L429,179L430,178L431,178L434,177L435,177L436,176L437,176L438,176L439,176L440,176L442,176L443,175L444,175L445,174L447,174L448,172L448,171L448,170L447,170L447,169L447,168L446,168L445,167L445,166L445,165L445,164L445,163L446,162L446,161L446,159L446,158L447,157L448,157L449,158L450,159L451,159L452,159L453,160"},"antique|ville:Rome":{"c":"antique","x":290.2,"y":206.7},"antique|ville:Athènes":{"c":"antique","x":408.3,"y":263.2},"antique|ville:Alexandrie":{"c":"antique","x":485.4,"y":351.6},"antique|ville:Memphis":{"c":"antique","x":503.3,"y":368.5},"antique|ville:Thèbes":{"c":"antique","x":527.9,"y":424},"antique|ville:Babylone":{"c":"antique","x":649.9,"y":302.3},"antique|ville:Ur":{"c":"antique","x":674.9,"y":318.2},"antique|ville:Uruk":{"c":"antique","x":668.2,"y":314.9},"antique|ville:Jérusalem":{"c":"antique","x":546.6,"y":335.2},"antique|ville:Massalia":{"c":"antique","x":220.4,"y":178.9},"antique|ville:Carthage":{"c":"antique","x":260.8,"y":274.1},"antique|ville:Byzance":{"c":"antique","x":461.3,"y":217.6},"antique|ville:Alésia":{"c":"antique","x":221.5,"y":119.1},"antique|ville:Bibracte":{"c":"antique","x":215.7,"y":127},"antique|ville:Olympie":{"c":"antique","x":385.5,"y":268.5},"antique|ville:Sparte":{"c":"antique","x":394.4,"y":276.2},"antique|ville:Lutèce":{"c":"antique","x":204.9,"y":97.4},"antique|ville:Lugdunum":{"c":"antique","x":220.5,"y":144.2},"antique|mer:la mer Méditerranée":{"c":"antique","x":333.9,"y":297.7},"antique|mer:la mer Égée":{"c":"antique","x":421.7,"y":255.4},"antique|mer:la mer Noire":{"c":"antique","x":508.8,"y":181.2},"antique|mer:la mer Rouge":{"c":"antique","x":586.3,"y":414.6},"antique|mer:le golfe Persique":{"c":"antique","x":734.5,"y":350.3}};
/* ============================================================
   MNEMOHISTOGEO : LE TIRAGE DES QUESTIONS, LES DOCUMENTS, LES CARTES MUETTES, LA FRISE
   ============================================================ */
const GEN = {};
const ligne = (x1, y1, x2, y2, c = CRAIE, w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const escAttr = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/* --- Les documents : des images de Wikimedia Commons ---
   Pourquoi Commons : des tableaux, des gravures, des photographies anciennes, des images satellites, presque toujours
   libres de droits. L'image est chargée depuis Commons (largeur réduite) ; le petit lien sous la légende mène à sa page
   (auteur et licence), comme dans MNEMOSCIENCES. */
const commonsUrl = (f, w = 900) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f.replace(/ /g, '_'))}?width=${w}`;
const commonsPage = (f) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, '_'))}`;
function figDoc(f, leg) {
  return `<figure class="hg-doc"><img src="${commonsUrl(f)}" alt="${escAttr(String(leg || '').replace(/<[^>]+>/g, ''))}" loading="eager" decoding="async" onerror="this.closest('figure').classList.add('hg-sans-image')" />`
    + `<figcaption>${leg || ''} <a class="hg-credit" href="${commonsPage(f)}" target="_blank" rel="noopener" title="Auteur et licence de l'image, sur Wikimedia Commons">Wikimedia Commons</a></figcaption></figure>`;
}

/* --- Les cartes muettes ---
   Le fond (les terres) à la craie, la mer couleur du tableau ; ce qu'on demande s'allume en jaune (une zone),
   en bleu (un fleuve) ou en rouge (une ville). On peut montrer plusieurs éléments à la fois, numérotés. */
function figCarte(ids, o = {}) {
  const L = [].concat(ids).map((id) => ({ id, ...ELEMENTS[id] })).filter((e) => e.c);
  if (!L.length) return '';
  const C = CARTES[o.carte || L[0].c];
  let s = '';
  if (!C.extra) s += `<rect x="1.5" y="1.5" width="${C.w - 3}" height="${C.h - 3}" rx="8" fill="rgba(143,211,255,.05)" stroke="${CRAIE}" stroke-opacity=".35" stroke-width="1.5"/>`;
  if (C.extra) s += `<path d="${C.extra}" fill="rgba(143,211,255,.07)" stroke="${CRAIE}" stroke-width="1.2" stroke-opacity=".5"/>`;
  if (C.voisins) s += `<path d="${C.voisins}" fill="rgba(244,241,230,.06)" stroke="${CRAIE}" stroke-width=".8" stroke-opacity=".35"/>`;
  if (C.cotes) s += `<path d="${C.fond}" fill="rgba(244,241,230,.13)" stroke="none"/><path d="${C.cotes}" fill="none" stroke="${CRAIE}" stroke-width="1.2" stroke-opacity=".8" stroke-linejoin="round"/>`;
  else s += `<path d="${C.fond}" fill="rgba(244,241,230,.13)" stroke="${CRAIE}" stroke-width=".8" stroke-opacity=".55" stroke-linejoin="round"/>`;
  (o.fleuvesFond || []).forEach((id) => { const e = ELEMENTS[id]; if (e && e.l) s += `<path d="${e.l}" fill="none" stroke="${BLEU}" stroke-width="1.6" stroke-opacity=".55"/>`; });
  const couleurs = [JAUNE, ROSE, VERT, BLEU];
  L.forEach((e, i) => {
    const t = typeDe(e.id), c = L.length > 1 ? couleurs[i % couleurs.length] : (t === 'fleuve' ? BLEU : JAUNE);
    if (e.d) s += `<path d="${e.d}" fill="${c}" fill-opacity=".55" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`;
    if (e.l) s += t === 'ligne' ? `<path d="${e.l}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="10 6"/>` : `<path d="${e.l}" fill="none" stroke="${c}" stroke-width="${C.w > 800 ? 4 : 4.5}" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (e.x !== undefined) {
      if (t === 'ocean' || t === 'mer') s += `<circle cx="${e.x}" cy="${e.y}" r="${C.w > 800 ? 22 : 17}" fill="${ROUGE}" fill-opacity=".85" stroke="${CRAIE}" stroke-width="2.5"/>${txt(e.x, e.y + 1, '?', { taille: C.w > 800 ? 26 : 20, gras: true })}`;
      else s += `<circle cx="${e.x}" cy="${e.y}" r="${C.w > 800 ? 12 : 9}" fill="none" stroke="${ROUGE}" stroke-width="3"/><circle cx="${e.x}" cy="${e.y}" r="${C.w > 800 ? 5.5 : 4.5}" fill="${ROUGE}"/>`;
    }
    if (L.length > 1) { const [x, y] = centreElement(e); s += `<circle cx="${x}" cy="${y}" r="13" fill="#1d2b22" stroke="${c}" stroke-width="2.5"/>${txt(x, y + 1, String(i + 1), { taille: 16, gras: true, c })}`; }
  });
  (o.villes || []).forEach((id) => { const e = ELEMENTS[id]; if (e) s += `<circle cx="${e.x}" cy="${e.y}" r="4" fill="${CRAIE}"/>${txt(e.x + 8, e.y, nomDe(id), { taille: 15, ancre: 'start' })}`; });
  const carte = `<span class="hg-carte">${svgArdoise(C.w, C.h, s, o.label || 'Une carte muette')}</span>`;
  /* v6 : une photo à côté de la carte quand on montre un seul lieu (voir hg-photos.js) */
  const photo = L.length === 1 && !o.sansPhoto && typeof photoPour === 'function' ? photoPour(L[0].id) : '';
  return photo ? `<span class="hg-avec-photo">${carte}${photo}</span>` : carte;
}
/* « france|fleuve:la Loire » : la carte, le genre, le nom */
const typeDe = (id) => String(id).split('|').pop().split(':')[0];
const nomDe = (id) => String(id).split('|').pop().split(':').slice(1).join(':');
const majuscule = (t) => t.charAt(0).toUpperCase() + t.slice(1);
/* le centre approximatif d'un élément (pour y écrire son numéro) */
function centreElement(e) {
  if (e.x !== undefined) return [e.x + 18, e.y - 18];
  const nums = String(e.d || e.l).match(/-?\d+(?:\.\d+)?/g).map(Number);
  let sx = 0, sy = 0, n = 0; for (let i = 0; i + 1 < nums.length; i += 2) { sx += nums[i]; sy += nums[i + 1]; n += 1; }
  return [Math.round(sx / n), Math.round(sy / n)];
}

/* --- La frise chronologique ---
   Les cinq grandes périodes, de couleurs différentes, et un repère rouge à la date demandée. L'échelle n'est pas régulière
   (sinon la Préhistoire, des millions d'années, écraserait tout le reste) : chaque période a sa largeur, comme sur les
   frises de classe. */
const PERIODES = [
  { nom: 'la Préhistoire', court: 'Préhistoire', de: -3000000, a: -3000, c: '#8d7b68' },
  { nom: "l'Antiquité", court: 'Antiquité', de: -3000, a: 476, c: '#c9a227' },
  { nom: 'le Moyen Âge', court: 'Moyen Âge', de: 476, a: 1492, c: '#4f8a5b' },
  { nom: 'les Temps modernes', court: 'Temps modernes', de: 1492, a: 1789, c: '#3d6fa8' },
  { nom: "l'Époque contemporaine", court: 'Époque contemporaine', de: 1789, a: 2030, c: '#a8473d' },
];
const FRISE_X = [30, 170, 400, 560, 700, 870];   /* les bords des cinq périodes sur le dessin */
function xFrise(an) {
  for (let i = 0; i < PERIODES.length; i += 1) {
    const P = PERIODES[i];
    if (an <= P.a || i === PERIODES.length - 1) {
      if (i === 0) { const t = Math.log10(-(an) + 1), t0 = Math.log10(3000001), t1 = Math.log10(3001); return FRISE_X[0] + ((t0 - t) / (t0 - t1)) * (FRISE_X[1] - FRISE_X[0]); }
      return FRISE_X[i] + ((an - P.de) / (P.a - P.de)) * (FRISE_X[i + 1] - FRISE_X[i]);
    }
  }
  return FRISE_X[5];
}
const periodeDe = (an) => PERIODES.find((P, i) => an < P.a || i === PERIODES.length - 1);
const fmtAn = (an) => (an < 0 ? `${Math.abs(an).toLocaleString('fr-FR')} av. J.-C.` : String(an));
function figFrise(o = {}) {
  let s = '';
  PERIODES.forEach((P, i) => {
    s += `<rect x="${FRISE_X[i]}" y="70" width="${FRISE_X[i + 1] - FRISE_X[i]}" height="34" fill="${P.c}" fill-opacity="${o.cache ? 0.35 : 0.8}" stroke="${CRAIE}" stroke-width="1.5"/>`;
    if (!o.sansNoms) s += txt((FRISE_X[i] + FRISE_X[i + 1]) / 2, 87, P.court, { taille: P.court.length > 14 ? 13 : 15, gras: true });
  });
  if (!o.sansDates) [[476, '476'], [1492, '1492'], [1789, '1789'], [-3000, '3000 av. J.-C.']].forEach(([a, t]) => { const x = xFrise(a); s += ligne(x, 104, x, 116, CRAIE, 2) + txt(x, 128, t, { taille: 13 }); });
  if (o.an !== undefined) { const x = xFrise(o.an); s += `<path d="M${x} 66 L${x - 9} 46 L${x + 9} 46 Z" fill="${ROUGE}"/>` + ligne(x, 66, x, 108, ROUGE, 3) + (o.etiquette ? txt(x, 32, o.etiquette, { taille: 15, gras: true, c: JAUNE }) : ''); }
  (o.marques || []).forEach(([an, t], i) => { const x = xFrise(an); s += ligne(x, 60, x, 70, JAUNE, 2) + txt(x, i % 2 ? 22 : 44, t, { taille: 13, c: JAUNE }); });
  return `<span class="hg-frise">${svgArdoise(900, 140, s, 'La frise des grandes périodes de l\'histoire')}</span>`;
}

/* --- Le tirage dans une banque ---
   Chaque question : { q: énoncé, r: bonne réponse, f: [mauvaises réponses], e: explication,
   n: 1 si plus difficile (2e année du cycle), doc: [fichier Commons, légende], carte: élément(s) à montrer,
   frise: { an, etiquette… }, v: phrase lue si elle diffère }.
   Au début de la partie, surtout des questions faciles ; à la fin, surtout des difficiles. */
function genBanque(B, notion) {
  let recents = [];
  return (p) => {
    const neuf = (L) => L.filter((x) => !recents.includes(x));
    const faciles = B.filter((x) => !x.n), dures = B.filter((x) => x.n);
    const voulu = p < 0.45 || !dures.length ? faciles : dures;
    let L = neuf(voulu);
    if (!L.length || Math.random() < 0.2) L = neuf(B);
    if (!L.length) L = B;
    const x = pick(L);
    recents = [...recents, x].slice(-(B.length - 1));
    return depuisBanque(x, notion);
  };
}
function depuisBanque(x, notion) {
  let figure;
  if (x.doc) figure = figDoc(x.doc[0], x.doc[1]);
  else if (x.carte) figure = figCarte(x.carte, x.carteO || {});
  else if (x.frise) figure = figFrise(x.frise);
  const base = { enonce: x.q, explication: x.e, notion, voix: x.v, figure, court: x.q.replace(/<[^>]+>/g, '').slice(0, 90) };
  return { ...base, choix: shuffle([x.r, ...x.f]).map((v) => ({ v, html: v })), bonne: x.r, rep: x.r };
}
/* une partie avec des questions fabriquées (cartes, frise) et des questions de banque, mélangées */
function genMixte(B, notion, fab, part = 0.4) {
  const g = genBanque(B, notion);
  return (p) => (Math.random() < part ? fab(p) : g(p));
}
/* fabrique une question de carte : « Quel est ce fleuve ? » avec trois autres du même genre pour leurrer */
function qCarte(ids, question, notion, expl, o = {}) {
  const id = pick(ids), nom = nomDe(id);
  const autres = shuffle(ids.filter((x) => x !== id)).slice(0, 3).map(nomDe);
  const Nom = majuscule(nom);
  return {
    enonce: question, figure: figCarte(id, o), notion, court: `${question} (${nom})`,
    explication: typeof expl === 'function' ? expl(nom) : `C'est <strong>${nom}</strong>.`,
    choix: shuffle([Nom, ...autres.map(majuscule)]).map((v) => ({ v, html: v })), bonne: Nom, rep: Nom,
  };
}

/* --- Les questions de frise ---
   REP : la liste des repères d'un niveau, [année, ce qui s'est passé, la date telle qu'on l'écrit (facultatif)].
   o.periodes : demander la période (CE, 6e) ; o.siecles : demander le siècle (à partir du CM). */
const romain = (n) => { const T = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, r] of T) while (n >= v) { s += r; n -= v; } return s; };
function siecleDe(an) {
  const n = Math.ceil(Math.abs(an) / 100) || 1;
  return `${romain(n)}${n === 1 ? 'er' : 'e'} siècle${an < 0 ? ' av. J.-C.' : ''}`;
}
const dateDe = (R) => R[2] || fmtAn(R[0]);
function genFrise(REP, o = {}) {
  const types = ['date', 'ordre', ...(o.periodes ? ['periode', 'periode'] : []), ...(o.siecles ? ['siecle', 'siecle'] : [])];
  let recents = [];
  return (p) => {
    let t = pick(types);
    const libres = REP.filter((R) => !recents.includes(R[1]));
    const R = pick(libres.length ? libres : REP);
    /* pas de « centième siècle avant Jésus-Christ » : les siècles seulement pour les dates après 1000 av. J.-C. */
    if (t === 'siecle' && R[0] < -1000) t = 'date';
    recents = [...recents, R[1]].slice(-Math.min(8, REP.length - 2));
    const lib = R[1], Lib = majuscule(lib);
    if (t === 'periode') {
      const P = periodeDe(R[0]);
      return { enonce: `<strong>${Lib}</strong> (${dateDe(R)}) : dans quelle période de l'histoire cela se passe-t-il ?`, figure: figFrise({ an: R[0], sansNoms: false, cache: true }), notion: 'Les grandes périodes',
        court: `Période : ${lib}`, explication: `${Lib} : <strong>${dateDe(R)}</strong>, c'est pendant <strong>${P.nom}</strong> (${P.de < -3000 ? 'jusqu\'à 3000 av. J.-C.' : `de ${fmtAn(P.de)} à ${P.a > 2000 ? 'aujourd\'hui' : fmtAn(P.a)}`}).`,
        choix: shuffle(PERIODES.map((x) => ({ v: majuscule(x.nom), html: majuscule(x.nom) }))), bonne: majuscule(P.nom), rep: majuscule(P.nom) };
    }
    if (t === 'siecle') {
      const s = siecleDe(R[0]), n = Math.ceil(Math.abs(R[0]) / 100);
      const voisins = shuffle([n - 1, n + 1, n + 2, n - 2].filter((k) => k >= 1)).slice(0, 3).map((k) => siecleDe(R[0] < 0 ? -k * 100 : k * 100));
      return { enonce: `<strong>${Lib}</strong> (${dateDe(R)}) : en quel siècle ?`, figure: figFrise({ an: R[0], etiquette: dateDe(R) }), notion: 'Les siècles', court: `Siècle : ${lib}`,
        explication: `${dateDe(R)}, c'est le <strong>${s}</strong>. ${R[0] > 0 ? (R[0] % 100 === 0 ? `Attention : une année ronde comme ${R[0]} est la <strong>dernière</strong> année de son siècle.` : `Pour trouver le siècle, on ajoute 1 au nombre des centaines : ${R[0]} → ${Math.floor(R[0] / 100)} + 1 = ${n}.`) : ''}`,
        choix: shuffle([s, ...voisins]).map((v) => ({ v, html: v })), bonne: s, rep: s };
    }
    if (t === 'ordre') {
      const trois = [R, ...shuffle(REP.filter((x) => x[0] !== R[0])).slice(0, 2)];
      const plusVieux = trois.reduce((a, b) => (a[0] <= b[0] ? a : b));
      const recentQ = Math.random() < 0.5;
      const bon = recentQ ? trois.reduce((a, b) => (a[0] >= b[0] ? a : b)) : plusVieux;
      return { enonce: `Lequel de ces trois événements s'est passé ${recentQ ? 'le plus récemment' : 'en premier, le plus anciennement'} ?`, figure: figFrise({ marques: trois.map((x, i) => [x[0], String.fromCharCode(65 + i)]) }), notion: 'Ordonner les événements',
        court: `Le plus ${recentQ ? 'récent' : 'ancien'} : ${trois.map((x) => x[1]).join(' / ')}`,
        explication: trois.slice().sort((a, b) => a[0] - b[0]).map((x) => `${majuscule(x[1])} : <strong>${dateDe(x)}</strong>`).join(' ; ') + '.',
        choix: shuffle(trois.map((x) => ({ v: majuscule(x[1]), html: majuscule(x[1]) }))), bonne: majuscule(bon[1]), rep: majuscule(bon[1]) };
    }
    /* des leurres du même genre : un siècle contre des siècles, une année contre des années */
    const genre = (x) => /siècle|millénaire/.test(dateDe(x)), memes = REP.filter((x) => dateDe(x) !== dateDe(R) && genre(x) === genre(R));
    const autres = [...shuffle(memes), ...shuffle(REP.filter((x) => dateDe(x) !== dateDe(R) && !memes.includes(x)))].slice(0, 3).map(dateDe);
    return { enonce: `Quelle est la date ? <strong>${Lib}</strong>.`, figure: figFrise({ an: R[0], etiquette: '?' }), notion: 'Les dates à connaître', court: `Date : ${lib}`,
      explication: `${Lib} : <strong>${dateDe(R)}</strong>.`, choix: shuffle([dateDe(R), ...autres]).map((v) => ({ v, html: v })), bonne: dateDe(R), rep: dateDe(R) };
  };
}
/* ============================================================
   MNEMOHISTOGEO v6 : UNE PHOTO À CÔTÉ DE CHAQUE CARTE MUETTE (demande de Stéphane : « les enfants ont besoin d'images »)
   Quand la carte montre une ville, un fleuve, une montagne, un désert…, une photo d'aujourd'hui s'affiche à côté.
   Photos de Wikimedia Commons, libres (domaine public, CC0, ou licence CC qui demande de citer l'auteur :
   le lien « Wikimedia Commons » sous la photo mène à sa page, avec l'auteur et la licence).
   La clé : le genre et le nom, sans la carte (« ville:Paris » sert sur la carte du monde et sur celle de la France).
   La légende ne dit pas le nom (ce serait donner la réponse) : il est dans l'explication.
   ============================================================ */
const PHOTOS = {
  /* les grandes villes du monde */
  'ville:Tokyo': 'Shibuya and Mount Fuji seen from Roppongi Hills.jpg', 'ville:Le Caire': 'Cairo skyline, Nile River, Egypt.jpg',
  'ville:New York': 'Brooklyn Bridge and the Lower Manhattan skyline from Pebble Beach, New York.jpg', 'ville:São Paulo': 'Panorama of Sao Paulo from Avenida Santa Catarina.jpg',
  'ville:Sydney': 'Sydney Opera House and Harbour Bridge Dusk (3) 2019-06-21.jpg', 'ville:Paris': 'Champ de Mars from the Eiffel Tower - July 2006 edit.jpg',
  'ville:Delhi': 'India Gate, New Delhi from West.jpg', 'ville:Lagos': 'Lagos skyline with marina.jpg', 'ville:Mexico': 'Zocalo - West Side - Mexico 2024.jpg',
  'ville:Shanghai': 'Pudong skyline at dusk.jpg', 'ville:Bombay': 'Mumbai Skyline at Night.jpg', 'ville:Dacca': 'DHAKA NEW MARKET.jpg',
  'ville:Kinshasa': 'Kinshasa city from above, 2020.jpg', 'ville:Moscou': 'Kremlin wall - Red Square.jpg', 'ville:Londres': 'Tower Bridge London Feb 2006.jpg',
  'ville:Pékin': 'The Forbidden City - View from Coal Hill.jpg', 'ville:Los Angeles': 'Los Angeles Skyline; August 30, 2022.jpg',
  'ville:Buenos Aires': 'Obelisco de Buenos Aires at sunset.jpg', 'ville:Johannesburg': 'Johannesburg skyline 2017.jpg',
  'ville:Rio de Janeiro': 'Rio de Janeiro skyline and Sugarloaf Mountain at sunset, Brazil 3.jpg',
  /* les villes de France */
  'ville:Lyon': 'Lyon 2e 5e Saône Quai Fulchiron.jpg', 'ville:Marseille': 'Vieux-Port de Marseille, forts Saint-Jean et Saint-Nicolas et Mucem vus depuis Notre-Dame de la Garde-photo Bertrand SOUBEYRAND.jpg',
  'ville:Lille': 'Lille gd place.jpg', 'ville:Toulouse': 'Place du Capitole, Toulouse.jpg', 'ville:Bordeaux': 'Place de la Bourse et le miroir d\'eau - Bordeaux 01.jpg',
  'ville:Nantes': 'Nantes - rempart sud du château.jpg', 'ville:Strasbourg': 'Straßburg (Frankreich), Petite France -- 2011 -- 1759.jpg',
  'ville:Rennes': 'Palais du parlement de Bretagne, Rennes.jpg', 'ville:Montpellier': 'Place de la Comédie Montpellier.jpg', 'ville:Nice': 'Nice (06) Promenade des Anglais 720.jpg',
  'ville:Brest': 'Brest port in 2003 5.jpg', 'ville:Le Havre': 'Port of Le Havre.jpg', 'ville:Grenoble': 'Grenoble-Bastille cable car - Téléphérique de Grenoble Bastille photo1.jpg',
  'ville:Dijon': 'Dijon - Palais des Ducs et des États de Bourgogne - 12.jpg', 'ville:Orléans': 'Orléans - cathédrale, extérieur (16).jpg',
  'ville:Rouen': 'Rouen France Place-de-la-cathédrale-02.jpg', 'ville:Ajaccio': 'Port of Ajaccio.jpg',
  /* les villes de l'Antiquité, telles qu'elles sont aujourd'hui */
  'ville:Rome': 'Colosseum of Rome and Roman forum.jpg', 'ville:Athènes': 'Attica 06-13 Athens 50 View from Philopappos - Acropolis Hill.jpg',
  'ville:Byzance': 'Hagia Sophia Mars 2013.jpg', 'ville:Bibracte': 'Monumental Basin in Bibracte.jpg',
  'ville:Massalia': 'Vieux-Port de Marseille, forts Saint-Jean et Saint-Nicolas et Mucem vus depuis Notre-Dame de la Garde-photo Bertrand SOUBEYRAND.jpg',
  'ville:Memphis': ['All Gizah Pyramids.jpg', 'Les pyramides construites tout près de cette ville'],
  'ville:Olympie': ['Olympie, entree du stade, RP-F-F25728-CU.jpg', 'L\'entrée du stade de cette ville'],
  'ville:Alexandrie': 'Egypt, Alexandria, The Corniche of Alexandria, Mediterranean Sea.jpg',
  'ville:Thèbes': ['Templo de Karnak, Luxor, Egipto, 2022-04-03, DD 144.jpg', 'Un grand temple de cette ville, encore debout aujourd\'hui'],
  'ville:Babylone': ['Ishtar Gate in the Pergamon Museum -.jpg', 'Une porte de cette ville, remontée aujourd\'hui dans un musée de Berlin'],
  'ville:Ur': ['Ziggurat of Ur Site in Nasiriyah 16.jpg', 'La grande tour à étages (la ziggourat) de cette ville, aujourd\'hui'],
  'ville:Jérusalem': 'Jerusalem-2013(2)-Temple Mount-Dome of the Rock (SE exposure).jpg',
  'ville:Carthage': ['01996 Ruins of Antonine Baths at Carthage.jpg', 'Les ruines des thermes romains de cette ville'],
  'ville:Alésia': ['MuséoParc Alésia.jpg', 'Le lieu de ce siège aujourd\'hui, avec des fortifications romaines reconstituées'],
  'ville:Sparte': ['The ruins of the ancient Theatre of Sparta on May 15, 2019.jpg', 'Les ruines du théâtre de cette ville'],
  'ville:Lutèce': ['Paris - Orthophotographie - 2018 - Île de la Cité et île Saint-Louis 01.jpg', 'L\'île où cette ville est née, vue d\'avion aujourd\'hui'],
  'ville:Lugdunum': ['Théâtre romain Fourvière Lyon 5.jpg', 'Le théâtre romain de cette ville, encore utilisé aujourd\'hui'],
  'ville:Bruxelles': 'Edificios en la Grand-Place, Bruselas, Bélgica, 2021-12-15, DD 184-186 HDR.jpg', 'ville:Berlin': 'Brandenburger Tor morgens.jpg',
  'ville:Madrid': 'Plaza Mayor de Madrid - 01.jpg', 'ville:Amsterdam': 'Amsterdam Canals - July 2006.jpg', 'ville:Varsovie': 'Old Town Market Square, 2026.., Warsaw, Poland.jpg',
  'ville:Rotterdam': 'Erasmusbrug, September 2019.jpg', 'ville:Maastricht': 'Maastricht Vrijthof 15 BW 2017-08-19 12-06-24.jpg', 'ville:Luxembourg': 'Luxembourg City - Grund from Corniche.jpg',
  'fleuve:le Congo': 'Overlooking the Brazzaville bridge from Kinshasa.jpg', 'montagne:le Jura': 'Saint-Claude 17072017 1.jpg',
  /* les fleuves */
  'fleuve:la Seine': 'Seine Pont Royal Louvre Paris.jpg', 'fleuve:la Loire': 'View of Saumur and castle on the Loire.jpg', 'fleuve:la Garonne': 'La Garonne et le pont de Pierre (Bordeaux).jpg',
  'fleuve:le Rhône': 'Avignon - Pont de chemin de fer sur le Rhône.JPG', 'fleuve:le Rhin': 'Panorama sur le Rhin avec à gauche le rocher de la Loreleï - A44533.jpg',
  'fleuve:la Dordogne': 'Paysage Dordogne Domme.jpg', 'fleuve:la Marne': 'River Marne in July 2022.jpg',
  'fleuve:le Nil': 'Nile River, Felucca boats, Aswan, Egypt.jpg', 'fleuve:l\'Amazone': 'Amazon River - 2018.jpg', 'fleuve:le Mississippi': 'Mississippi River - New Orleans.jpg',
  'fleuve:le Yangzi Jiang': 'Three gorges on the Yangtze river.jpg', 'fleuve:le Gange': 'Varanasi, India, Varanasi eternal.jpg', 'fleuve:la Volga': 'Volga river P6190247 2600.jpg',
  'fleuve:le Danube': 'HUN-2015-Budapest-Hungarian Parliament (Budapest) 2015-02.jpg', 'fleuve:le Tigre': 'Tigris 2015.jpg', 'fleuve:l\'Euphrate': 'Crossing the Euphrates River (2).JPG',
  'fleuve:le Tibre': 'Tiber from Castel Sant Angelo Rome Italy.jpg',
  /* les montagnes */
  'montagne:les Alpes': 'Panorama of Mont Blanc du Tacul, Mont Maudit and Mont Blanc from Aiguille du Midi, Chamonix, Haute-Savoie.jpg', 'montagne:les Pyrénées': 'Cirque de Gavarnie, Haute-Pyrénées, France.jpg',
  'montagne:le Massif central': 'Chaîne des Puys - 139.jpg', 'montagne:les Vosges': 'Grand Ballon de l\'ouest.jpg', 'montagne:la Corse': 'Paysage (Barrettali).jpg',
  'zone:les Alpes': 'Matterhorn sunset 2016 (Unsplash).jpg', 'zone:les Andes': 'Aconcagua, 2019.jpg', 'zone:l\'Atlas': 'Jebel Toubkal in Atlas Mountains, 31.10.2022.jpg',
  'zone:l\'Himalaya': 'Everest, Himalayas.jpg', 'zone:les Rocheuses': 'Rocky Mountains around Mount Ida, Rocky Mountains National Park 20110824 1.jpg',
  /* les déserts, les forêts, les glaces */
  'zone:le Sahara': 'Sunset over the Sahara in Morocco.jpg', 'zone:le désert de Gobi': 'Mongolian Gobi desert dune 119.jpg', 'zone:le désert d\'Atacama': 'Atacama desert - Luna valey.jpg',
  'zone:la forêt d\'Amazonie': 'Aerial view of the Amazon Rainforest.jpg', 'zone:la forêt du bassin du Congo': 'Loxodontacyclotis.jpg',
  'zone:la forêt d\'Indonésie': 'Rainforest cloud forming Kinabalu Sabah Borneo Kampong Kundasang 1.jpg', 'zone:l\'Antarctique': 'Penguins moving on ice Coral Princess Antarctica.jpg',
  /* les lacs */
  'lac:le lac Léman': 'Lake Geneva from Chillon Castle.jpg', 'lac:le lac de Serre-Ponçon': 'Lac de Serre-Ponçon DSC00730.jpg',
};
const LEGENDE_PHOTO = { ville: 'Une vue de cette ville aujourd\'hui', fleuve: 'Ce fleuve aujourd\'hui', montagne: 'Un paysage de ces montagnes', zone: 'Un paysage de ce milieu', lac: 'Ce lac aujourd\'hui' };
function photoPour(id) {
  const cle = String(id).split('|').pop();
  const v = PHOTOS[cle];
  if (!v) return '';
  const [f, leg] = Array.isArray(v) ? v : [v, LEGENDE_PHOTO[typeDe(cle)] || ''];
  return `<figure class="hg-doc hg-photo-carte"><img src="${commonsUrl(f, 640)}" alt="" loading="eager" decoding="async" onerror="this.closest('figure').remove()" />`
    + `<figcaption>${leg} <a class="hg-credit" href="${commonsPage(f)}" target="_blank" rel="noopener" title="Auteur et licence de la photo, sur Wikimedia Commons">Wikimedia Commons</a></figcaption></figure>`;
}
/* ============================================================
   CE1 – CE2 · HISTOIRE ET GÉOGRAPHIE (programme du cycle 2, BO n° 22 du 28 mai 2026)
   n: 1 = plutôt CE2 (fin de partie)
   ============================================================ */

/* ---------- HISTOIRE ---------- */
const CE_TEMPS = [
  { q: 'Une <strong>décennie</strong>, c\'est…', r: '10 ans', f: ['100 ans', '1 000 ans'], e: 'Une décennie = <strong>10 ans</strong>. Un siècle = 100 ans. Un millénaire = 1 000 ans.' },
  { q: 'Un <strong>siècle</strong>, c\'est…', r: '100 ans', f: ['10 ans', '1 000 ans'], e: 'Un siècle = <strong>100 ans</strong>.' },
  { q: 'Un <strong>millénaire</strong>, c\'est…', r: '1 000 ans', f: ['100 ans', '10 ans'], e: 'Un millénaire = <strong>1 000 ans</strong>, c\'est-à-dire dix siècles.' },
  { q: 'Ton grand-père est né il y a soixante ans. C\'est…', r: 'un passé proche', f: ['un passé lointain', 'la Préhistoire'], e: 'Soixante ans, c\'est le temps d\'une vie : on parle de <strong>passé proche</strong>. Les personnes qui l\'ont vécu peuvent encore le raconter.' },
  { q: 'Les châteaux forts ont été construits il y a près de mille ans. C\'est…', r: 'un passé lointain', f: ['un passé proche', 'hier'], e: 'Mille ans, c\'est bien plus qu\'une vie humaine : c\'est un <strong>passé lointain</strong>. Personne ne peut nous le raconter ; on le connaît par les traces.' },
  { q: 'Combien de grandes périodes compte l\'histoire, selon la frise de la classe ?', r: 'cinq', f: ['trois', 'dix'], e: 'Cinq : la <strong>Préhistoire</strong>, l\'<strong>Antiquité</strong>, le <strong>Moyen Âge</strong>, les <strong>Temps modernes</strong> et l\'<strong>Époque contemporaine</strong>.', frise: {} },
  { q: 'Quelle est la plus ancienne des grandes périodes ?', r: 'la Préhistoire', f: ['l\'Antiquité', 'le Moyen Âge'], e: 'La <strong>Préhistoire</strong> commence avec les premiers humains, il y a environ 3 millions d\'années.', frise: {} },
  { q: 'Quelle période vivons-nous aujourd\'hui ?', r: 'l\'Époque contemporaine', f: ['les Temps modernes', 'le Moyen Âge'], e: 'Depuis <strong>1789</strong> (la Révolution française), c\'est l\'<strong>Époque contemporaine</strong> : la nôtre.', frise: { an: 2026, etiquette: 'aujourd\'hui' } },
  { q: 'Quelle invention marque la fin de la Préhistoire, vers 3000 av. J.-C. ?', r: 'l\'écriture', f: ['la roue', 'le feu'], e: 'Avec l\'<strong>écriture</strong>, vers 3000 av. J.-C., commence l\'Antiquité : on peut enfin lire ce que les hommes ont écrit.', frise: { an: -3000, etiquette: 'l\'écriture' } },
  { q: 'Le Moyen Âge commence en <strong>476</strong>. Que se passe-t-il cette année-là ?', r: 'la fin de l\'Empire romain d\'Occident', f: ['la découverte de l\'Amérique', 'la Révolution française'], e: 'En <strong>476</strong>, le dernier empereur romain d\'Occident perd son trône : l\'Antiquité s\'achève, le Moyen Âge commence.', frise: { an: 476, etiquette: '476' }, n: 1 },
  { q: 'Les Temps modernes commencent en <strong>1492</strong>. Que se passe-t-il cette année-là ?', r: 'Christophe Colomb arrive en Amérique', f: ['les Romains conquièrent la Gaule', 'la Révolution française commence'], e: 'En <strong>1492</strong>, Christophe Colomb atteint l\'Amérique : les Européens découvrent un « Nouveau Monde ».', frise: { an: 1492, etiquette: '1492' }, n: 1 },
  { q: 'L\'Époque contemporaine commence en <strong>1789</strong>, avec…', r: 'la Révolution française', f: ['la fin de l\'Empire romain', 'l\'invention de l\'écriture'], e: 'En <strong>1789</strong>, la Révolution française met fin à la monarchie absolue : c\'est le début de l\'Époque contemporaine.', frise: { an: 1789, etiquette: '1789' }, n: 1 },
  { q: 'Une <strong>figure historique</strong>, c\'est…', r: 'une personne qui a marqué l\'histoire', f: ['un dessin dans un livre', 'une période de l\'histoire'], e: 'Une figure historique est un homme ou une femme qui a marqué son époque : Vercingétorix, Jeanne d\'Arc, Louis XIV, Napoléon, Marie Curie…', n: 1 },
  { q: 'Qui est cette reine du Moyen Âge, mère de Saint Louis, qui a gouverné le royaume pendant l\'enfance de son fils ?', r: 'Blanche de Castille', f: ['Cléopâtre', 'Marie Curie'], e: '<strong>Blanche de Castille</strong> (XIIIe siècle) a gouverné le royaume de France pendant que son fils Louis IX était un enfant.', doc: ['Blanche of Castile and King Louis IX of France.jpg', 'Blanche de Castille et son fils Louis IX, enluminure du XIIIe siècle'], n: 1 },
];
const CE_TRACES = [
  { q: 'Comment connaît-on la vie des hommes de la Préhistoire, qui n\'écrivaient pas ?', r: 'grâce aux traces qu\'ils ont laissées', f: ['grâce à leurs livres', 'grâce à leurs photos'], e: 'Ossements, outils, peintures des grottes : les <strong>traces du passé</strong> nous renseignent quand il n\'y a pas d\'écrits.' },
  { q: 'Qui fouille le sol pour retrouver les traces du passé ?', r: 'l\'archéologue', f: ['l\'archiviste', 'le boulanger'], e: 'L\'<strong>archéologue</strong> fouille le sol avec soin pour retrouver des objets, des os, des ruines.' },
  { q: 'Qui conserve et range les documents écrits anciens (actes, lettres, registres) ?', r: 'l\'archiviste', f: ['l\'archéologue', 'le médecin'], e: 'L\'<strong>archiviste</strong> garde les documents écrits dans les archives, pour qu\'on puisse les consulter.' },
  { q: 'Qui étudie toutes les traces pour raconter et expliquer le passé ?', r: 'l\'historien ou l\'historienne', f: ['l\'archiviste', 'le géographe'], e: 'L\'<strong>historien</strong> (ou l\'<strong>historienne</strong>) croise les traces et les écrits pour comprendre et raconter le passé.' },
  { q: 'Ce document est une peinture de la grotte de Lascaux. Quel genre de trace est-ce ?', r: 'une œuvre d\'art de la Préhistoire', f: ['un écrit du Moyen Âge', 'une photographie'], e: 'Les peintures des grottes sont des <strong>œuvres d\'art</strong> laissées par les hommes de la Préhistoire, il y a environ 20 000 ans.', doc: ['Lascaux painting.jpg', 'Peinture de la grotte de Lascaux (Dordogne)'] },
  { q: 'Ce pont romain, le pont du Gard, a près de 2 000 ans. Quel genre de trace est-ce ?', r: 'un monument', f: ['un témoignage', 'un fossile'], e: 'Le pont du Gard est un <strong>monument</strong> : un aqueduc construit par les Romains pour amener l\'eau à Nîmes.', doc: ['Pont du Gard BLS.jpg', 'Le pont du Gard, aqueduc romain près de Nîmes, aujourd\'hui'] },
  { q: 'Un <strong>fossile</strong>, c\'est…', r: 'la trace d\'un être vivant très ancien conservée dans la pierre', f: ['un vieux livre', 'une pièce de monnaie'], e: 'Un fossile est la trace (os, coquille, empreinte) d\'un être vivant très ancien, conservée dans la roche.' },
  { q: 'Ton arrière-grand-mère raconte son enfance pendant la guerre. Quel genre de trace est-ce ?', r: 'un témoignage', f: ['un monument', 'un fossile'], e: 'Un <strong>témoignage</strong> est le récit d\'une personne qui a vécu les événements.' },
  { q: 'Ce document est une page d\'un livre écrit à la main au Moyen Âge. Quel genre de trace est-ce ?', r: 'un écrit', f: ['une ruine', 'un ossement'], e: 'C\'est un <strong>écrit</strong> : une enluminure des <em>Très Riches Heures du duc de Berry</em> (XVe siècle), qui montre des paysans au travail.', doc: ['Les Très Riches Heures du duc de Berry mars.jpg', 'Le mois de mars, Très Riches Heures du duc de Berry, XVe siècle'], n: 1 },
  { q: 'Ces pierres levées de Carnac (Bretagne) datent de la Préhistoire. Quel genre de trace est-ce ?', r: 'un monument', f: ['un écrit', 'un témoignage'], e: 'Les menhirs de Carnac sont des <strong>monuments</strong> dressés par les hommes du Néolithique, il y a plus de 6 000 ans.', doc: ['Carnac Alignements du Menec.jpg', 'Les alignements du Ménec, à Carnac'], n: 1 },
  { q: 'Pour savoir quand une photographie a été prise, l\'historien regarde…', r: 'les vêtements, les objets, ce qui est écrit au dos', f: ['la couleur du ciel seulement', 'rien : c\'est impossible'], e: 'Les vêtements, les voitures, les objets, une date au dos : ce sont des <strong>indices</strong> pour dater un document.', n: 1 },
];
const CE_PREHIST = [
  { q: 'Au <strong>Paléolithique</strong>, les hommes vivaient…', r: 'de la chasse, de la pêche et de la cueillette', f: ['de l\'agriculture et de l\'élevage', 'dans des villes'], e: 'Au Paléolithique, les hommes sont des <strong>chasseurs-cueilleurs</strong> : ils trouvent leur nourriture dans la nature.' },
  { q: 'Les chasseurs-cueilleurs se déplaçaient pour suivre les animaux. On dit qu\'ils étaient…', r: 'nomades', f: ['sédentaires', 'paysans'], e: '<strong>Nomade</strong> : qui se déplace sans cesse, sans habitation fixe.' },
  { q: 'Au <strong>Néolithique</strong>, les hommes inventent…', r: 'l\'agriculture et l\'élevage', f: ['l\'imprimerie', 'l\'électricité'], e: 'Vers 10 000 à 9 000 ans av. J.-C., au Proche-Orient, les hommes se mettent à cultiver la terre et à élever des animaux : c\'est le <strong>Néolithique</strong>.' },
  { q: 'Les premiers agriculteurs restent près de leurs champs et construisent des villages. Ils deviennent…', r: 'sédentaires', f: ['nomades', 'chevaliers'], e: '<strong>Sédentaire</strong> : qui vit au même endroit. Les agriculteurs ne peuvent pas abandonner leurs champs.' },
  { q: 'Cette peinture de lions a été faite sur la paroi d\'une grotte. Comment appelle-t-on cet art ?', r: 'l\'art pariétal', f: ['l\'art roman', 'la bande dessinée'], e: 'L\'<strong>art pariétal</strong> est peint ou gravé sur les parois des grottes (du latin <em>paries</em>, « paroi »). Ici, une réplique de la grotte Chauvet.', doc: ['Lions painting, Chauvet Cave (museum replica).jpg', 'Lions peints dans la grotte Chauvet (Ardèche), réplique'] },
  { q: 'Cet outil de pierre taillée des deux côtés s\'appelle…', r: 'un biface', f: ['une épée', 'une charrue'], e: 'Le <strong>biface</strong> est un outil du Paléolithique, taillé sur ses deux faces, pour couper, gratter, creuser.', doc: ['Musée BA besancon biface paleolithique.jpg', 'Un biface du Paléolithique (musée de Besançon)'] },
  { q: 'Ötzi, l\'homme retrouvé dans un glacier des Alpes, vivait vers…', r: '3200 av. J.-C.', f: ['1789', '52 av. J.-C.'], e: '<strong>Ötzi</strong> vivait vers <strong>3200 av. J.-C.</strong>, à la fin de la Préhistoire. La glace a conservé son corps, ses vêtements et ses outils, dont une hache en cuivre.', n: 1 },
  { q: 'À la fin de la Préhistoire, les hommes commencent à fabriquer des outils…', r: 'en métal (cuivre, bronze)', f: ['en plastique', 'en acier inoxydable'], e: 'Les premiers <strong>métaux</strong> travaillés sont le cuivre, puis le bronze (cuivre + étain). La hache d\'Ötzi était en cuivre.', n: 1 },
  { q: 'Quelle grande invention, vers 3000 av. J.-C., fait passer de la Préhistoire à l\'Antiquité ?', r: 'l\'écriture', f: ['l\'agriculture', 'le feu'], e: 'L\'<strong>écriture</strong> naît vers 3000 av. J.-C., en Mésopotamie et en Égypte.', n: 1 },
  { q: 'Lascaux et Chauvet sont…', r: 'des grottes ornées de la Préhistoire', f: ['des châteaux forts', 'des villes romaines'], e: 'Lascaux (Dordogne) et Chauvet (Ardèche) sont des <strong>grottes ornées</strong> : leurs parois sont couvertes de peintures d\'animaux.', n: 1 },
  { q: 'Les menhirs et les dolmens ont été dressés…', r: 'au Néolithique', f: ['au Moyen Âge', 'par les Romains'], e: 'Les grandes pierres levées (<strong>menhirs</strong>) et les tombes en pierre (<strong>dolmens</strong>) datent du <strong>Néolithique</strong>.', doc: ['Menhirs de Carnac (1).jpg', 'Les menhirs de Carnac'], n: 1 },
];
const CE_ROME = [
  { q: 'En <strong>52 av. J.-C.</strong>, à Alésia, le chef gaulois Vercingétorix…', r: 'est vaincu par Jules César', f: ['bat les Romains', 'devient empereur de Rome'], e: 'Assiégé à <strong>Alésia</strong>, <strong>Vercingétorix</strong> se rend à <strong>Jules César</strong> en 52 av. J.-C. La Gaule devient romaine.', doc: ['Lionel Royer - Vercingetorix Throwing down His Weapons at the feet of Julius Caesar.jpg', 'Vercingétorix jette ses armes aux pieds de César, peint par Lionel Royer en 1899'] },
  { q: 'Qui est le premier empereur romain, qui règne de 27 av. J.-C. à 14 apr. J.-C. ?', r: 'Auguste', f: ['Vercingétorix', 'Clovis'], e: '<strong>Auguste</strong> est le premier empereur de Rome. Sous son règne, l\'Empire connaît la paix.', doc: ['Statue-Augustus.jpg', 'La statue d\'Auguste dite « de Prima Porta »'] },
  { q: 'Ce pont qui portait l\'eau jusqu\'à la ville est…', r: 'un aqueduc', f: ['un amphithéâtre', 'un temple'], e: 'Un <strong>aqueduc</strong> amène l\'eau des sources jusqu\'aux villes, pour les fontaines et les thermes. Ici, le pont du Gard, près de Nîmes.', doc: ['Pont du Gard (30).jpg', 'Le pont du Gard, près de Nîmes'] },
  { q: 'Où les Romains allaient-ils voir les combats de gladiateurs ?', r: 'à l\'amphithéâtre', f: ['au forum', 'aux thermes'], e: 'L\'<strong>amphithéâtre</strong> (comme le Colisée à Rome ou les arènes de Nîmes) accueillait les combats de gladiateurs.', doc: ['Colosseum of Rome and Roman forum.jpg', 'Le Colisée de Rome aujourd\'hui'] },
  { q: 'Le <strong>forum</strong>, dans une ville romaine, c\'est…', r: 'la grande place au centre de la ville', f: ['les bains publics', 'une ferme'], e: 'Le <strong>forum</strong> est la grande place publique : on y fait du commerce, on y rend la justice, on y discute.' },
  { q: 'Les <strong>thermes</strong>, ce sont…', r: 'des bains publics', f: ['des écoles', 'des temples'], e: 'Aux <strong>thermes</strong>, les Romains se lavent, se baignent (eau chaude, tiède, froide), font du sport et se retrouvent.' },
  { q: 'Ce temple de Nîmes, bien conservé, s\'appelle…', r: 'la Maison carrée', f: ['le Colisée', 'Notre-Dame'], e: 'La <strong>Maison carrée</strong> de Nîmes est un temple romain construit au début de notre ère.', doc: ['Maison Carree in Nimes (16).jpg', 'La Maison carrée de Nîmes aujourd\'hui'] },
  { q: 'Une <strong>villa</strong>, en Gaule romaine, c\'est…', r: 'un grand domaine agricole à la campagne', f: ['une petite maison en ville', 'un bateau'], e: 'La <strong>villa</strong> est un grand domaine à la campagne, avec la maison du maître, les bâtiments agricoles et les champs.', n: 1 },
  { q: 'On appelle <strong>gallo-romains</strong>…', r: 'les habitants de la Gaule devenue romaine', f: ['les soldats de César', 'les rois du Moyen Âge'], e: 'Les <strong>Gallo-Romains</strong> mêlent les coutumes gauloises et romaines : la langue latine, les villes, les routes, les dieux.', n: 1 },
  { q: 'Au début du IIe siècle, l\'Empire romain…', r: 'est à son plus grand', f: ['n\'existe pas encore', 'a déjà disparu'], e: 'Vers l\'an 100 à 117, l\'Empire romain atteint sa <strong>plus grande étendue</strong>, de l\'Angleterre à l\'Égypte.', n: 1 },
  { q: 'Dans la société romaine, qui n\'était pas libre et appartenait à un maître ?', r: 'l\'esclave', f: ['le citoyen', 'le sénateur'], e: 'La société romaine est très inégale : les <strong>esclaves</strong> appartiennent à leur maître et travaillent pour lui.', n: 1 },
];
const CE_ROYAUME = [
  { q: 'En <strong>987</strong>, qui est élu roi de France ?', r: 'Hugues Capet', f: ['Louis XIV', 'Charlemagne'], e: 'En <strong>987</strong>, <strong>Hugues Capet</strong> est élu roi. Ses descendants, les <strong>Capétiens</strong>, régneront pendant des siècles.', doc: ['Sacre Hugues Capet 1.jpg', 'Le sacre d\'Hugues Capet, enluminure'] },
  { q: 'Les descendants d\'Hugues Capet forment une <strong>dynastie</strong>. Elle s\'appelle…', r: 'les Capétiens', f: ['les Romains', 'les Gaulois'], e: 'Une <strong>dynastie</strong> est une suite de rois d\'une même famille. Après les <strong>Capétiens</strong> viennent les <strong>Valois</strong> (1328).' },
  { q: 'Le <strong>sacre</strong>, c\'est…', r: 'la cérémonie religieuse où le roi reçoit l\'huile sainte', f: ['une bataille', 'un impôt'], e: 'Au <strong>sacre</strong>, dans la cathédrale de Reims, le roi est oint d\'huile sainte et reçoit la couronne : son pouvoir vient de Dieu.' },
  { q: 'Qui est ce roi capétien qui agrandit le royaume et gagne la bataille de Bouvines en 1214 ?', r: 'Philippe Auguste', f: ['Hugues Capet', 'Napoléon'], e: '<strong>Philippe Auguste</strong> agrandit beaucoup le domaine royal ; il bat l\'empereur et ses alliés à Bouvines en 1214.', doc: ['Bataille de Bouvines gagnee par Philippe Auguste.jpg', 'La bataille de Bouvines, gagnée par Philippe Auguste en 1214'] },
  { q: 'Aliénor d\'Aquitaine fut reine de France, puis reine…', r: 'd\'Angleterre', f: ['d\'Espagne', 'de Rome'], e: '<strong>Aliénor d\'Aquitaine</strong> (XIIe siècle) épouse d\'abord le roi de France Louis VII, puis le roi d\'Angleterre Henri II : ses terres passent aux Anglais.', n: 1 },
  { q: 'La guerre qui oppose la France et l\'Angleterre aux XIVe et XVe siècles s\'appelle…', r: 'la guerre de Cent Ans', f: ['la Grande Guerre', 'la guerre des Gaules'], e: 'La <strong>guerre de Cent Ans</strong> (de 1337 à 1453) oppose les rois de France et d\'Angleterre. Jeanne d\'Arc y aide le roi Charles VII.' },
  { q: 'Après les Capétiens « directs », quelle dynastie règne à partir de 1328 ?', r: 'les Valois', f: ['les Romains', 'les Bourbons'], e: 'En 1328, la couronne passe aux <strong>Valois</strong>, une branche de la famille capétienne.', n: 1 },
  { q: 'Pour payer ses soldats, le roi crée…', r: 'des impôts', f: ['des thermes', 'des grottes'], e: 'Le roi lève des <strong>impôts</strong>, frappe sa <strong>monnaie</strong>, rend la justice : c\'est ainsi qu\'il affirme son autorité.', n: 1 },
  { q: 'Le <strong>royaume</strong>, c\'est…', r: 'le territoire gouverné par un roi', f: ['la maison du roi', 'une armée'], e: 'Le <strong>royaume</strong> est le territoire sur lequel règne le roi. La <strong>monarchie</strong> est le gouvernement d\'un roi.' },
  { q: 'Qui est Jeanne d\'Arc ?', r: 'une jeune paysanne qui aida Charles VII contre les Anglais', f: ['une reine d\'Angleterre', 'une savante'], e: '<strong>Jeanne d\'Arc</strong> délivre Orléans en 1429 et fait sacrer Charles VII à Reims. Capturée, elle est brûlée à Rouen en 1431.', doc: ['Jeanne d Arc(1412-1431) Miniaturmalerei 15 Jahrhundert.jpg', 'Jeanne d\'Arc, miniature du XVe siècle'], n: 1 },
];
const CE_REPERES = [
  [-3000000, 'les premiers humains', 'il y a 3 millions d\'années'], [-10000, 'la naissance de l\'agriculture', 'vers 10 000 av. J.-C.'], [-3200, 'Ötzi vit dans les Alpes', 'vers 3200 av. J.-C.'],
  [-3000, 'l\'invention de l\'écriture', 'vers 3000 av. J.-C.'], [-52, 'Vercingétorix est vaincu à Alésia'], [-27, 'Auguste devient le premier empereur romain'], [476, 'la fin de l\'Empire romain d\'Occident'],
  [987, 'Hugues Capet est élu roi de France'], [1214, 'Philippe Auguste gagne la bataille de Bouvines'], [1429, 'Jeanne d\'Arc délivre Orléans'], [1492, 'Christophe Colomb arrive en Amérique'],
  [1789, 'la Révolution française commence'], [1969, 'les premiers hommes marchent sur la Lune'],
];
GEN['ce-temps'] = genBanque(CE_TEMPS, 'Le temps qui passe, les grandes périodes');
GEN['ce-traces'] = genBanque(CE_TRACES, 'Les traces du passé');
GEN['ce-prehist'] = genBanque(CE_PREHIST, 'Paléolithique et Néolithique');
GEN['ce-rome'] = genBanque(CE_ROME, 'Rome et la Gaule romaine');
GEN['ce-royaume'] = genBanque(CE_ROYAUME, 'Le royaume de France');
GEN['ce-frise'] = genFrise(CE_REPERES, { periodes: true });
exo('histoire', 'ce', 'temps', 'ce-temps', 'Du passé proche au passé lointain (CE1)', 'Décennie, siècle, millénaire ; passé proche et passé lointain ; les cinq grandes périodes de l\'histoire et leurs dates.');
exo('histoire', 'ce', 'traces', 'ce-traces', 'Les traces du passé (CE1)', 'Fossiles, monuments, objets, écrits, œuvres d\'art, témoignages : comment connaît-on le passé ? Et qui l\'étudie : l\'archéologue, l\'archiviste, l\'historien.');
exo('histoire', 'ce', 'prehist', 'ce-prehist', 'Paléolithique et Néolithique (CE2)', 'Chasseurs-cueilleurs nomades, premiers agriculteurs sédentaires, art des grottes, Ötzi, premiers métaux, naissance de l\'écriture.');
exo('histoire', 'ce', 'rome', 'ce-rome', 'Vivre à Rome et en Gaule romaine (CE2)', 'Alésia et Vercingétorix, l\'empereur Auguste, la vie dans les villes romaines : forum, thermes, amphithéâtre, aqueduc, villa.');
exo('histoire', 'ce', 'royaume', 'ce-royaume', 'La construction du royaume de France (CE2)', 'Hugues Capet, les Capétiens et les Valois, le sacre, Philippe Auguste, Aliénor d\'Aquitaine, Blanche de Castille, la guerre de Cent Ans.');
exo('histoire', 'ce', 'frise', 'ce-frise', 'La frise chronologique', 'Place les événements dans les cinq grandes périodes, retrouve leur date, et dis lequel s\'est passé en premier.');
finDePage('histoire', 'ce', 'sur l\'histoire au CE');

/* ---------- GÉOGRAPHIE ---------- */
const CE_VILLES_MONDE = ['monde|ville:Tokyo', 'monde|ville:Le Caire', 'monde|ville:New York', 'monde|ville:São Paulo', 'monde|ville:Sydney', 'monde|ville:Paris', 'monde|ville:Delhi', 'monde|ville:Lagos', 'monde|ville:Mexico'];
const CE_PEUPLEE = [
  { q: 'La Terre compte aujourd\'hui environ…', r: '8 milliards d\'habitants', f: ['8 millions d\'habitants', '800 habitants'], e: 'Nous sommes environ <strong>8 milliards</strong> d\'êtres humains sur la Terre.' },
  { q: 'La plupart des êtres humains vivent…', r: 'en Asie', f: ['en Antarctique', 'en Océanie'], e: 'Six humains sur dix vivent en <strong>Asie</strong>, surtout en Chine et en Inde.' },
  { q: 'Cette image prise de nuit par un satellite montre les lumières des villes. Où les humains sont-ils nombreux ?', r: 'là où il y a beaucoup de lumières', f: ['là où tout est noir', 'au milieu des océans'], e: 'Les lumières montrent les <strong>villes</strong> : là où la population est <strong>dense</strong>. Les zones noires (déserts, forêts, océans) sont presque vides.', doc: ['Black Marble Americas.jpg', 'Les Amériques de nuit, vues par un satellite de la NASA'] },
  { q: 'Une <strong>ville</strong> se distingue d\'un <strong>village</strong> parce qu\'elle a…', r: 'beaucoup plus d\'habitants et de bâtiments', f: ['moins de rues', 'plus de champs'], e: 'Une <strong>ville</strong> a beaucoup d\'habitants, des immeubles, des magasins, des services. Un <strong>village</strong> est petit, entouré de champs.' },
  { q: 'La <strong>campagne</strong>, c\'est…', r: 'l\'espace des champs, des prés et des villages', f: ['le centre d\'une grande ville', 'un quartier d\'immeubles'], e: 'À la <strong>campagne</strong>, on trouve des champs, des forêts, des fermes et des villages, avec peu d\'habitants.' },
  { q: 'Quelle est cette très grande ville d\'Asie, la plus peuplée du Japon ?', r: 'Tokyo', f: ['Le Caire', 'New York'], e: '<strong>Tokyo</strong>, au Japon, est l\'une des plus grandes villes du monde.', carte: 'monde|ville:Tokyo' },
  { q: 'Quelle est cette très grande ville d\'Afrique, au bord du Nil ?', r: 'Le Caire', f: ['Tokyo', 'São Paulo'], e: '<strong>Le Caire</strong>, en Égypte, est la plus grande ville d\'Afrique du Nord.', carte: 'monde|ville:Le Caire' },
  { q: 'Quelle est cette très grande ville d\'Amérique du Nord ?', r: 'New York', f: ['Sydney', 'Paris'], e: '<strong>New York</strong>, aux États-Unis, est une immense ville au bord de l\'océan Atlantique.', carte: 'monde|ville:New York' },
  { q: 'Quelle est cette très grande ville d\'Amérique du Sud ?', r: 'São Paulo', f: ['New York', 'Le Caire'], e: '<strong>São Paulo</strong>, au Brésil, est la plus grande ville d\'Amérique du Sud.', carte: 'monde|ville:São Paulo', n: 1 },
  { q: 'Quelle est cette grande ville d\'Océanie ?', r: 'Sydney', f: ['Tokyo', 'Paris'], e: '<strong>Sydney</strong>, en Australie, est la plus grande ville d\'Océanie.', carte: 'monde|ville:Sydney', n: 1 },
  { q: 'Quelle est cette grande ville d\'Europe ?', r: 'Paris', f: ['New York', 'Sydney'], e: '<strong>Paris</strong> est la plus grande ville de France, et l\'une des plus grandes d\'Europe.', carte: 'monde|ville:Paris' },
  { q: 'Un endroit où vivent beaucoup d\'habitants serrés les uns près des autres est un espace…', r: 'densément peuplé', f: ['vide', 'désert'], e: 'On dit qu\'il est <strong>densément peuplé</strong> (forte densité). Au contraire, un désert est très peu peuplé.', n: 1 },
];
const CE_MILIEUX = [
  { q: 'Quel est ce très grand désert chaud d\'Afrique ?', r: 'le Sahara', f: ['l\'Antarctique', 'l\'Amazonie'], e: 'Le <strong>Sahara</strong> est le plus grand désert chaud du monde.', carte: 'monde|zone:le Sahara' },
  { q: 'Quel est ce continent de glace, un désert froid ?', r: 'l\'Antarctique', f: ['le Sahara', 'l\'Europe'], e: 'L\'<strong>Antarctique</strong>, autour du pôle Sud, est couvert de glace : c\'est un <strong>désert froid</strong>, sans habitants permanents.', carte: 'monde|zone:l\'Antarctique' },
  { q: 'Quelle est cette immense forêt d\'Amérique du Sud ?', r: 'la forêt amazonienne', f: ['la forêt du bassin du Congo', 'la forêt de Fontainebleau'], e: 'La <strong>forêt amazonienne</strong> est la plus grande forêt tropicale du monde.', carte: 'monde|zone:la forêt d\'Amazonie' },
  { q: 'Quelle est cette grande forêt tropicale d\'Afrique ?', r: 'la forêt du bassin du Congo', f: ['la forêt amazonienne', 'le Sahara'], e: 'La forêt du <strong>bassin du Congo</strong> est la deuxième forêt tropicale du monde.', carte: 'monde|zone:la forêt du bassin du Congo', n: 1 },
  { q: 'Quel est ce grand fleuve d\'Afrique ?', r: 'le Nil', f: ['l\'Amazone', 'le Mississippi'], e: 'Le <strong>Nil</strong> traverse l\'Afrique du sud au nord et se jette dans la mer Méditerranée.', carte: 'monde|fleuve:le Nil' },
  { q: 'Quel est ce grand fleuve d\'Amérique du Sud ?', r: 'l\'Amazone', f: ['le Nil', 'le Mississippi'], e: 'L\'<strong>Amazone</strong> traverse la forêt amazonienne ; c\'est le fleuve qui porte le plus d\'eau au monde.', carte: 'monde|fleuve:l\'Amazone' },
  { q: 'Quel est ce grand fleuve d\'Amérique du Nord ?', r: 'le Mississippi', f: ['le Nil', 'l\'Amazone'], e: 'Le <strong>Mississippi</strong> traverse les États-Unis du nord au sud.', carte: 'monde|fleuve:le Mississippi' },
  { q: 'Quelle est cette chaîne de montagnes d\'Asie, la plus haute du monde ?', r: 'l\'Himalaya', f: ['les Andes', 'les Alpes'], e: 'L\'<strong>Himalaya</strong> porte le plus haut sommet du monde, l\'Everest (8 849 m).', carte: 'monde|zone:l\'Himalaya' },
  { q: 'Quelle est cette longue chaîne de montagnes d\'Amérique du Sud ?', r: 'les Andes', f: ['les Rocheuses', 'l\'Atlas'], e: 'Les <strong>Andes</strong> longent toute la côte ouest de l\'Amérique du Sud.', carte: 'monde|zone:les Andes' },
  { q: 'Quelle est cette chaîne de montagnes d\'Amérique du Nord ?', r: 'les Rocheuses', f: ['les Andes', 'l\'Himalaya'], e: 'Les montagnes <strong>Rocheuses</strong> s\'étendent à l\'ouest du Canada et des États-Unis.', carte: 'monde|zone:les Rocheuses', n: 1 },
  { q: 'Quelle est cette chaîne de montagnes du nord de l\'Afrique ?', r: 'l\'Atlas', f: ['les Alpes', 'les Andes'], e: 'L\'<strong>Atlas</strong> se trouve au Maroc, en Algérie et en Tunisie.', carte: 'monde|zone:l\'Atlas', n: 1 },
  { q: 'Quelle différence entre un <strong>fleuve</strong> et une <strong>rivière</strong> ?', r: 'le fleuve se jette dans la mer, la rivière dans un autre cours d\'eau', f: ['le fleuve est toujours plus petit', 'il n\'y en a aucune'], e: 'Un <strong>fleuve</strong> se jette dans la mer ou l\'océan ; une <strong>rivière</strong> se jette dans un autre cours d\'eau.' },
  { q: 'Une étendue plate et basse s\'appelle…', r: 'une plaine', f: ['une montagne', 'une vallée'], e: 'Une <strong>plaine</strong> est plate et basse. Un <strong>plateau</strong> est plat mais en hauteur. Une <strong>vallée</strong> est creusée entre des montagnes.', n: 1 },
  { q: 'La France métropolitaine se trouve dans la zone de climat…', r: 'tempéré', f: ['froid', 'tropical'], e: 'La France métropolitaine a un <strong>climat tempéré</strong> : ni trop chaud, ni trop froid. La Guyane ou La Réunion ont un climat <strong>tropical</strong>.', n: 1 },
  { q: 'Le <strong>climat</strong>, c\'est…', r: 'le temps qu\'il fait habituellement dans une région', f: ['le temps qu\'il fait aujourd\'hui', 'la température d\'une maison'], e: 'Le <strong>climat</strong> décrit le temps habituel d\'une région, sur de longues années. La <strong>météo</strong>, c\'est le temps d\'aujourd\'hui ou de demain.', n: 1 },
];
const CE_FRANCE = [
  { q: 'Quel est ce fleuve, le plus long de France ?', r: 'la Loire', f: ['la Seine', 'la Garonne'], e: 'La <strong>Loire</strong> est le plus long fleuve de France (plus de 1 000 km). Elle se jette dans l\'océan Atlantique.', carte: 'france|fleuve:la Loire' },
  { q: 'Quel est ce fleuve qui traverse Paris ?', r: 'la Seine', f: ['la Loire', 'le Rhône'], e: 'La <strong>Seine</strong> traverse Paris et se jette dans la Manche, au Havre.', carte: 'france|fleuve:la Seine' },
  { q: 'Quel est ce fleuve qui passe à Lyon et se jette dans la Méditerranée ?', r: 'le Rhône', f: ['le Rhin', 'la Seine'], e: 'Le <strong>Rhône</strong> vient de Suisse, passe à Lyon et se jette dans la mer Méditerranée.', carte: 'france|fleuve:le Rhône' },
  { q: 'Quel est ce fleuve qui passe à Toulouse et à Bordeaux ?', r: 'la Garonne', f: ['la Loire', 'le Rhin'], e: 'La <strong>Garonne</strong> descend des Pyrénées, passe à Toulouse et à Bordeaux, et rejoint l\'océan Atlantique.', carte: 'france|fleuve:la Garonne' },
  { q: 'Quel est ce fleuve qui forme la frontière avec l\'Allemagne ?', r: 'le Rhin', f: ['le Rhône', 'la Seine'], e: 'Le <strong>Rhin</strong> sépare la France de l\'Allemagne, près de Strasbourg.', carte: 'france|fleuve:le Rhin', n: 1 },
  { q: 'Quelles sont ces montagnes, les plus hautes de France ?', r: 'les Alpes', f: ['les Vosges', 'le Massif central'], e: 'Les <strong>Alpes</strong> portent le mont Blanc (4 806 m), le plus haut sommet de France.', carte: 'france|montagne:les Alpes' },
  { q: 'Quelles sont ces montagnes, à la frontière de l\'Espagne ?', r: 'les Pyrénées', f: ['les Alpes', 'le Jura'], e: 'Les <strong>Pyrénées</strong> séparent la France de l\'Espagne.', carte: 'france|montagne:les Pyrénées' },
  { q: 'Quel est ce massif, au centre de la France, avec ses anciens volcans ?', r: 'le Massif central', f: ['les Vosges', 'les Alpes'], e: 'Le <strong>Massif central</strong> est un vieux massif au centre du pays ; on y voit d\'anciens volcans (les puys).', carte: 'france|montagne:le Massif central' },
  { q: 'Quelles sont ces montagnes de l\'est, près de Strasbourg ?', r: 'les Vosges', f: ['le Jura', 'les Pyrénées'], e: 'Les <strong>Vosges</strong> sont des montagnes anciennes et arrondies, dans l\'est de la France.', carte: 'france|montagne:les Vosges', n: 1 },
  { q: 'Quel est ce massif, le long de la frontière suisse ?', r: 'le Jura', f: ['les Vosges', 'le Massif central'], e: 'Le <strong>Jura</strong> s\'étend le long de la frontière avec la Suisse.', carte: 'france|montagne:le Jura', n: 1 },
  { q: 'Quelle est cette grande ville, la plus peuplée de France ?', r: 'Paris', f: ['Lyon', 'Marseille'], e: '<strong>Paris</strong> et sa banlieue forment de loin la plus grande ville de France (plus de 13 millions d\'habitants dans son aire).', carte: 'france|ville:Paris' },
  { q: 'Quelle est cette grande ville, au bord de la mer Méditerranée ?', r: 'Marseille', f: ['Lille', 'Bordeaux'], e: '<strong>Marseille</strong> est un grand port sur la mer Méditerranée.', carte: 'france|ville:Marseille' },
  { q: 'Quelle est cette grande ville, au bord du Rhône ?', r: 'Lyon', f: ['Toulouse', 'Lille'], e: '<strong>Lyon</strong> est la deuxième grande ville de France, au confluent du Rhône et de la Saône.', carte: 'france|ville:Lyon' },
  { q: 'Quelle est cette grande ville du nord, près de la Belgique ?', r: 'Lille', f: ['Marseille', 'Toulouse'], e: '<strong>Lille</strong> est la grande ville du nord de la France.', carte: 'france|ville:Lille', n: 1 },
  { q: 'Quelle est cette grande ville du sud-ouest, au bord de la Garonne ?', r: 'Toulouse', f: ['Lyon', 'Lille'], e: '<strong>Toulouse</strong>, la « ville rose », est la grande ville du sud-ouest, où l\'on construit des avions.', carte: 'france|ville:Toulouse', n: 1 },
  { q: 'En France, la population est plus nombreuse…', r: 'dans les grandes villes et sur les côtes', f: ['au sommet des montagnes', 'partout pareil'], e: 'Les Français vivent surtout dans les <strong>grandes villes</strong>, dans les vallées et sur les <strong>littoraux</strong>. Les montagnes et le centre sont moins peuplés.', n: 1 },
];
const CE_LOGER = [
  { q: 'Les vieilles rues, l\'église ou la cathédrale, la mairie, les places : c\'est…', r: 'le centre-ville historique', f: ['un lotissement', 'une zone industrielle'], e: 'Le <strong>centre-ville historique</strong> est la partie la plus ancienne de la ville, avec ses monuments.', doc: ['Straßburg (Frankreich), Petite France -- 2011 -- 1759.jpg', 'Le centre historique de Strasbourg'] },
  { q: 'De grands immeubles construits ensemble, avec des espaces verts, à la périphérie des villes : c\'est…', r: 'un grand ensemble', f: ['un village', 'un centre-ville historique'], e: 'Les <strong>grands ensembles</strong> ont été construits surtout dans les années 1950 à 1970, pour loger beaucoup de familles rapidement.' },
  { q: 'Des maisons individuelles avec jardin, toutes construites en même temps : c\'est…', r: 'un lotissement pavillonnaire', f: ['un grand ensemble', 'un quartier d\'affaires'], e: 'Un <strong>lotissement pavillonnaire</strong> réunit des maisons individuelles (des pavillons) avec un jardin.' },
  { q: 'Quelques maisons autour d\'une église, entourées de champs : c\'est…', r: 'un village', f: ['une métropole', 'un grand ensemble'], e: 'Le <strong>village</strong> est une petite agglomération à la campagne.' },
  { q: 'Pourquoi a-t-on construit beaucoup de grands ensembles après la Seconde Guerre mondiale ?', r: 'pour loger vite de nombreuses familles', f: ['pour attirer les touristes', 'pour faire des champs'], e: 'Après la guerre, il manquait des logements : on a construit vite et beaucoup, en hauteur.', n: 1 },
  { q: 'Où trouve-t-on le plus souvent les lotissements pavillonnaires ?', r: 'à la périphérie des villes et autour des villages', f: ['au centre de Paris', 'au sommet des montagnes'], e: 'Les lotissements s\'étendent à la <strong>périphérie</strong> : là où il y a de la place pour des maisons avec jardin.', n: 1 },
  { q: 'Les quartiers récents ont souvent…', r: 'des immeubles neufs, des pistes cyclables, des espaces verts', f: ['des remparts', 'des châteaux forts'], e: 'Les <strong>quartiers récents</strong> mêlent logements neufs, commerces, transports et nature.', n: 1 },
];
const CE_TRAVAILLER = [
  { q: 'Des usines, des cheminées, des entrepôts : c\'est un paysage…', r: 'industriel', f: ['agricole', 'touristique'], e: 'Un paysage <strong>industriel</strong> est fait d\'<strong>usines</strong> où l\'on fabrique des objets.' },
  { q: 'Des champs, des prés, des fermes, des tracteurs : c\'est un paysage…', r: 'agricole', f: ['industriel', 'commercial'], e: 'Un paysage <strong>agricole</strong> est fait de champs et d\'<strong>exploitations agricoles</strong> (des fermes).', doc: ['Les Très Riches Heures du duc de Berry juin.jpg', 'Les foins au mois de juin, Très Riches Heures du duc de Berry'] },
  { q: 'Des magasins, de grands parkings, un hypermarché au bord de la route : c\'est…', r: 'une zone commerciale', f: ['un quartier d\'affaires', 'une station de ski'], e: 'Une <strong>zone commerciale</strong> regroupe de grands magasins, souvent à l\'entrée des villes.' },
  { q: 'De très hautes tours de bureaux, comme à La Défense près de Paris : c\'est…', r: 'un quartier d\'affaires', f: ['un village', 'un lotissement'], e: 'Un <strong>quartier d\'affaires</strong> réunit des tours de bureaux, où travaillent des milliers de personnes.' },
  { q: 'Des pistes de ski, des remontées mécaniques, des hôtels en montagne : c\'est…', r: 'une station touristique de montagne', f: ['une zone industrielle', 'une exploitation agricole'], e: 'Une <strong>station touristique</strong> accueille les vacanciers, en montagne (ski) ou au bord de la mer.' },
  { q: 'Le bâtiment où l\'on fabrique des voitures, des avions ou des yaourts s\'appelle…', r: 'une usine', f: ['une ferme', 'une école'], e: 'Dans une <strong>usine</strong>, des ouvriers et des machines fabriquent des produits.', doc: ['Chaine Citroen typea.jpg', 'La chaîne de montage des voitures Citroën, en 1919'], n: 1 },
  { q: 'Le travail de l\'agriculteur est un travail…', r: 'agricole', f: ['industriel', 'touristique'], e: 'L\'agriculteur cultive la terre et élève des animaux : c\'est une activité <strong>agricole</strong>.', n: 1 },
  { q: 'Plages, hôtels, campings, promenades au bord de la mer : c\'est…', r: 'une station touristique littorale', f: ['un quartier d\'affaires', 'une usine'], e: 'Une <strong>station littorale</strong> (au bord de la mer) accueille les vacanciers en été.', n: 1 },
];
const CE_CARTES_IDS = {
  continents: ['monde|continent:Afrique', 'monde|continent:Europe', 'monde|continent:Asie', 'monde|continent:Amérique du Nord', 'monde|continent:Amérique du Sud', 'monde|continent:Océanie', 'monde|continent:Antarctique'],
  oceans: ['monde|ocean:océan Atlantique', 'monde|ocean:océan Pacifique', 'monde|ocean:océan Indien', 'monde|ocean:océan Arctique', 'monde|ocean:océan Austral'],
  fleuvesFr: ['france|fleuve:la Seine', 'france|fleuve:la Loire', 'france|fleuve:la Garonne', 'france|fleuve:le Rhône', 'france|fleuve:le Rhin'],
  montagnesFr: ['france|montagne:les Alpes', 'france|montagne:les Pyrénées', 'france|montagne:le Massif central', 'france|montagne:le Jura', 'france|montagne:les Vosges', 'france|montagne:la Corse'],
};
function fabCartesCE() {
  const t = pick(['continents', 'continents', 'oceans', 'fleuvesFr', 'montagnesFr']);
  if (t === 'continents') return qCarte(CE_CARTES_IDS.continents, 'Quel est ce continent ?', 'Les continents', (n) => `C'est l'<strong>${n}</strong>. Les sept continents : Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Asie, Europe, Océanie.`.replace("l'<strong>Afrique", "l'<strong>Afrique").replace("l'<strong>Europe", "l'<strong>Europe"));
  if (t === 'oceans') return qCarte(CE_CARTES_IDS.oceans, 'Quel est cet océan ?', 'Les océans', (n) => `C'est l'<strong>${n}</strong>. Les cinq océans : Atlantique, Pacifique (le plus grand), Indien, Arctique et Austral.`);
  if (t === 'fleuvesFr') return qCarte(CE_CARTES_IDS.fleuvesFr, 'Quel est ce fleuve de France ?', 'Les fleuves de France', (n) => `C'est <strong>${n}</strong>.`);
  return qCarte(CE_CARTES_IDS.montagnesFr, 'Quelles sont ces montagnes de France ?', 'Les montagnes de France', (n) => `Ce sont ${n === 'la Corse' ? 'les montagnes de <strong>la Corse</strong>, une île montagneuse' : `<strong>${n}</strong>`}.`);
}
GEN['ce-peuplee'] = genBanque(CE_PEUPLEE, 'La Terre est peuplée');
GEN['ce-milieux'] = genBanque(CE_MILIEUX, 'Les lieux où vivent les humains');
GEN['ce-france'] = genBanque(CE_FRANCE, 'La population en France');
GEN['ce-loger'] = genBanque(CE_LOGER, 'Se loger en France');
GEN['ce-travailler'] = genBanque(CE_TRAVAILLER, 'Travailler en France');
GEN['ce-cartes'] = fabCartesCE;
exo('geo', 'ce', 'peuplee', 'ce-peuplee', 'La Terre est peuplée (CE1)', 'Où vivent les êtres humains ? Une très grande ville sur chaque continent ; ville, village et campagne.');
exo('geo', 'ce', 'milieux', 'ce-milieux', 'Les lieux où vivent les êtres humains (CE1)', 'Déserts, forêts, grands fleuves et grandes chaînes de montagnes du monde ; plaine, plateau, vallée ; climat et météo.');
exo('geo', 'ce', 'france', 'ce-france', 'Où vivent les Français ? (CE2)', 'Les grandes villes, les fleuves et les montagnes de France, et la population inégalement répartie.');
exo('geo', 'ce', 'loger', 'ce-loger', 'Se loger en France (CE2)', 'Centre-ville historique, quartier récent, grand ensemble, lotissement pavillonnaire, village.');
exo('geo', 'ce', 'travailler', 'ce-travailler', 'Travailler en France (CE2)', 'Paysages industriels, agricoles, commerciaux, quartiers d\'affaires, stations touristiques.');
exo('geo', 'ce', 'cartes', 'ce-cartes', 'Les cartes muettes', 'Sur la carte, retrouve les continents, les océans, les fleuves et les montagnes de France.');
finDePage('geo', 'ce', 'sur la géographie au CE');
/* ============================================================
   CM1 – CM2 · HISTOIRE ET GÉOGRAPHIE (programme du cycle 3, BO n° 22 du 28 mai 2026)
   n: 1 = plutôt CM2 ou plus difficile
   ============================================================ */

/* ---------- HISTOIRE, CM1 ---------- */
const CM_MOYENAGE = [
  { q: 'Le Moyen Âge va de…', r: '476 à 1492', f: ['52 av. J.-C. à 476', '1492 à 1789'], e: 'Le <strong>Moyen Âge</strong> s\'étend de <strong>476</strong> (fin de l\'Empire romain d\'Occident) à <strong>1492</strong> (Christophe Colomb en Amérique).', frise: { marques: [[476, '476'], [1492, '1492']] } },
  { q: 'La <strong>seigneurie</strong>, c\'est…', r: 'le domaine d\'un seigneur et les paysans qui y vivent', f: ['une église', 'une ville libre'], e: 'Le <strong>seigneur</strong> possède la terre, protège les paysans depuis son château, rend la justice et leur fait payer des taxes.' },
  { q: 'La <strong>corvée</strong>, c\'est…', r: 'le travail gratuit que les paysans doivent au seigneur', f: ['l\'impôt payé à l\'Église', 'une fête au village'], e: 'Pendant la <strong>corvée</strong>, les paysans travaillent gratuitement pour le seigneur : labourer ses champs, réparer ses routes…' },
  { q: 'La <strong>dîme</strong>, c\'est…', r: 'la part des récoltes donnée à l\'Église', f: ['le travail gratuit pour le seigneur', 'la monnaie du roi'], e: 'La <strong>dîme</strong> (environ un dixième des récoltes) est versée à l\'Église.' },
  { q: 'Cette enluminure du mois de mars montre des paysans qui labourent au pied d\'un château. Que fait le seigneur, d\'après ce que tu sais ?', r: 'il protège les paysans et leur fait payer des taxes', f: ['il laboure avec eux', 'il n\'a aucun lien avec eux'], e: 'Le château domine les champs : le <strong>seigneur</strong> protège les paysans, mais ils lui doivent des taxes et des corvées.', doc: ['Les Très Riches Heures du duc de Berry mars.jpg', 'Le mois de mars, Très Riches Heures du duc de Berry (XVe siècle)'] },
  { q: 'Une <strong>paroisse</strong>, c\'est…', r: 'le territoire d\'une église et de son curé', f: ['le château du seigneur', 'un marché'], e: 'La <strong>paroisse</strong> rassemble les fidèles autour de leur église : on y est baptisé, marié, enterré.' },
  { q: 'Le <strong>clergé</strong>, ce sont…', r: 'les hommes et les femmes d\'Église', f: ['les chevaliers', 'les paysans'], e: 'Le <strong>clergé</strong> : les prêtres, les moines, les moniales, les évêques.' },
  { q: 'Une <strong>abbaye</strong> comme celle de Cluny est…', r: 'un monastère où vivent des moines', f: ['un château fort', 'une cathédrale'], e: 'L\'<strong>abbaye</strong> de Cluny (fondée en 910, en Bourgogne) fut l\'une des plus grandes de la chrétienté.' },
  { q: 'Notre-Dame de Paris est une cathédrale de style…', r: 'gothique', f: ['roman', 'romain'], e: 'L\'<strong>art gothique</strong> (à partir du XIIe siècle) élève des cathédrales très hautes, avec de grands vitraux et des arcs-boutants. L\'<strong>art roman</strong>, plus ancien, a des murs épais et des voûtes en plein cintre.', n: 1 },
  { q: 'Quel bâtiment montre cette image : un donjon, des tours, des remparts ?', r: 'un château fort', f: ['une abbaye', 'un temple romain'], e: 'Le <strong>château fort</strong> est la demeure fortifiée du seigneur. Ici, le château comtal de Carcassonne.', doc: ['Ciudadela, Carcasona, Francia, 2023-01-07, DD 216-218 HDR.jpg', 'La cité fortifiée de Carcassonne aujourd\'hui'] },
  { q: 'Au Moyen Âge, les habitants des villes s\'appellent…', r: 'les bourgeois', f: ['les serfs', 'les moines'], e: 'Les <strong>bourgeois</strong> (habitants des bourgs, des villes) sont marchands ou artisans.', n: 1 },
];
const CM_MONARCHIE = [
  { q: 'Quel roi règne de 1515 à 1547 et invite Léonard de Vinci en France ?', r: 'François Ier', f: ['Henri IV', 'Louis XIV'], e: '<strong>François Ier</strong>, roi de la Renaissance, est un <strong>mécène</strong> : il protège les artistes, comme Léonard de Vinci (en France de 1516 à 1519).', doc: ['François Ier Louvre.jpg', 'Portrait de François Ier, par Jean Clouet'] },
  { q: 'Un <strong>mécène</strong>, c\'est…', r: 'une personne riche qui protège et paie des artistes', f: ['un soldat du roi', 'un paysan'], e: 'Le <strong>mécène</strong> commande des œuvres et fait vivre les artistes. François Ier fut un grand mécène.' },
  { q: 'Quel roi signe l\'édit de Nantes en 1598 ?', r: 'Henri IV', f: ['François Ier', 'Louis XIV'], e: '<strong>Henri IV</strong> (roi de 1589 à 1610) met fin aux guerres de Religion avec l\'<strong>édit de Nantes</strong> (1598).', doc: ['Henri IV (hlw17 0143).jpg', 'Portrait d\'Henri IV'] },
  { q: 'L\'édit de Nantes (1598) permet aux <strong>protestants</strong>…', r: 'de pratiquer leur religion, sous conditions', f: ['de devenir rois', 'de ne plus payer d\'impôts'], e: 'Catholiques et <strong>protestants</strong> s\'étaient affrontés pendant les guerres de Religion. L\'édit de Nantes accorde aux protestants la liberté de culte, dans certains lieux.', n: 1 },
  { q: 'Qui fait construire le château de Versailles ?', r: 'Louis XIV', f: ['François Ier', 'Henri IV'], e: '<strong>Louis XIV</strong> (roi de 1643 à 1715) fait de <strong>Versailles</strong> le décor de sa puissance.', doc: ['Chateau de Versailles 1668 Pierre Patel.jpg', 'Le château de Versailles en 1668, peint par Pierre Patel'] },
  { q: 'Dans une <strong>monarchie absolue</strong>, le roi…', r: 'a tous les pouvoirs', f: ['partage le pouvoir avec des députés élus', 'n\'a aucun pouvoir'], e: 'Le roi absolu fait les lois, les fait appliquer et rend la justice : il a <strong>tous les pouvoirs</strong>, qu\'il dit tenir de Dieu.' },
  { q: 'Ce portrait montre Louis XIV en costume du sacre. Que veut montrer le peintre ?', r: 'la puissance et la majesté du roi', f: ['la pauvreté du roi', 'un roi en guerre'], e: 'Manteau fleurdelisé, couronne, épée, sceptre : Rigaud peint un roi <strong>tout-puissant</strong>, le « Roi-Soleil ».', doc: ['Louis XIV of France in armour (by Hyacinthe Rigaud).jpg', 'Louis XIV, par Hyacinthe Rigaud'], n: 1 },
  { q: 'Sous l\'Ancien Régime, la société est divisée en trois <strong>ordres</strong> : le clergé, la noblesse et…', r: 'le tiers état', f: ['les rois', 'les esclaves'], e: 'Trois ordres : le <strong>clergé</strong> (ceux qui prient), la <strong>noblesse</strong> (ceux qui combattent), le <strong>tiers état</strong> (tous les autres : paysans, artisans, bourgeois).' },
  { q: 'Dans la société d\'ordres, qui paie la plus grande partie des impôts ?', r: 'le tiers état', f: ['la noblesse', 'le clergé'], e: 'Le clergé et la noblesse ont des <strong>privilèges</strong> : ils paient peu ou pas d\'impôts. Le <strong>tiers état</strong> paie presque tout.', n: 1 },
];
const CM_EXPLORATIONS = [
  { q: 'En <strong>1492</strong>, Christophe Colomb…', r: 'atteint l\'Amérique', f: ['fait le tour du monde', 'découvre l\'Australie'], e: 'Parti pour atteindre l\'Asie par l\'ouest, <strong>Christophe Colomb</strong> arrive aux Antilles en <strong>1492</strong>.' },
  { q: 'Qui dirige le premier voyage autour du monde (1519-1522) ?', r: 'Magellan', f: ['Christophe Colomb', 'Jacques Cartier'], e: 'L\'expédition de <strong>Magellan</strong> fait le premier tour du monde. Magellan meurt en route ; un seul navire, la <em>Victoria</em>, rentre en Espagne en 1522.', doc: ['Magellan expedition by Stradanus.jpg', 'Magellan dans le détroit qui porte son nom, gravure de Stradanus'] },
  { q: 'Quel instrument indique le nord aux navigateurs ?', r: 'la boussole', f: ['la caravelle', 'le sablier'], e: 'La <strong>boussole</strong>, venue de Chine, indique le nord grâce à une aiguille aimantée.' },
  { q: 'La <strong>caravelle</strong> est…', r: 'un navire léger et rapide', f: ['un instrument de mesure', 'une carte'], e: 'La <strong>caravelle</strong> est un navire léger, capable de remonter le vent : celui des grands explorateurs.' },
  { q: 'La <strong>traite</strong> des Noirs, c\'est…', r: 'le commerce d\'Africains réduits en esclavage', f: ['le commerce des épices', 'une exploration'], e: 'Des millions d\'Africains ont été capturés, vendus et transportés de force en Amérique pour travailler comme <strong>esclaves</strong>.' },
  { q: 'Le <strong>commerce triangulaire</strong> relie…', r: 'l\'Europe, l\'Afrique et l\'Amérique', f: ['l\'Asie, l\'Europe et l\'Océanie', 'Paris, Lyon et Marseille'], e: 'Des navires partent d\'Europe avec des marchandises, achètent des captifs en Afrique, les vendent en Amérique, et reviennent chargés de sucre, de café, de coton.', n: 1 },
  { q: 'Cette gravure montre la récolte de la canne à sucre aux Antilles. Qui fait ce travail ?', r: 'des esclaves africains', f: ['des nobles français', 'des touristes'], e: 'Dans les <strong>plantations</strong> des colonies, le travail est fait par des <strong>esclaves</strong>, dans des conditions terribles.', doc: ['Récolte de la canne à sucre aux Antilles.jpg', 'La récolte de la canne à sucre aux Antilles, gravure'] },
  { q: 'Le <strong>Code noir</strong> (1685) est…', r: 'un texte qui organise l\'esclavage dans les colonies françaises', f: ['un traité de paix', 'une déclaration des droits'], e: 'Signé sous Louis XIV, le <strong>Code noir</strong> fait de l\'esclave un « bien meuble » qui appartient à son maître.', doc: ['Le code noir ou Edit du roy de mars 1685, Girard 1735.png', 'Le Code noir, édition de 1735'], n: 1 },
  { q: 'Quelle plante venue d\'Amérique est arrivée en Europe après les grandes découvertes ?', r: 'la pomme de terre', f: ['le blé', 'la vigne'], e: 'La <strong>pomme de terre</strong>, la tomate, le maïs, le cacao viennent d\'Amérique.', n: 1 },
];
const CM_1789 = [
  { q: 'Au printemps 1789, les Français écrivent leurs plaintes et leurs souhaits dans…', r: 'les cahiers de doléances', f: ['le Code civil', 'les journaux du roi'], e: 'Dans les <strong>cahiers de doléances</strong>, chaque paroisse écrit ses plaintes avant la réunion des États généraux.', doc: ['Cahier de doléances de la commune d\'Andel (Côtes-d\'Armor), 1788-1789 (page 1).jpg', 'Le cahier de doléances d\'Andel, en Bretagne'] },
  { q: 'Le <strong>14 juillet 1789</strong>, le peuple de Paris…', r: 'prend la Bastille', f: ['couronne Napoléon', 'élit un président'], e: 'Le <strong>14 juillet 1789</strong>, les Parisiens prennent la <strong>Bastille</strong>, une prison-forteresse, symbole du pouvoir du roi.', doc: ['Prise de la Bastille.jpg', 'La prise de la Bastille, peinte par Jean-Pierre Houël'] },
  { q: 'Dans la nuit du <strong>4 août 1789</strong>, les députés…', r: 'abolissent les privilèges', f: ['déclarent la guerre', 'rétablissent la corvée'], e: 'La nuit du <strong>4 août</strong>, les <strong>privilèges</strong> de la noblesse et du clergé sont abolis : tous les Français deviennent égaux devant l\'impôt.' },
  { q: 'Le <strong>26 août 1789</strong>, l\'Assemblée adopte…', r: 'la Déclaration des droits de l\'homme et du citoyen', f: ['le Code noir', 'l\'édit de Nantes'], e: '« Les hommes naissent et demeurent libres et égaux en droits » : la <strong>Déclaration des droits de l\'homme et du citoyen</strong> est adoptée le 26 août 1789.', doc: ['Declaration of the Rights of Man and of the Citizen in 1789.jpg', 'La Déclaration des droits de l\'homme et du citoyen, peinte par Le Barbier'] },
  { q: 'Les 5 et 6 octobre 1789, des femmes de Paris marchent sur Versailles pour…', r: 'réclamer du pain et ramener le roi à Paris', f: ['visiter le château', 'fêter le roi'], e: 'Les femmes de Paris marchent sur <strong>Versailles</strong> : la famille royale est ramenée à Paris.', doc: ['Marche des femmes sur Versailles 5 et 6 oct 1789.jpg', 'La marche des femmes sur Versailles, octobre 1789'], n: 1 },
  { q: 'La <strong>souveraineté nationale</strong> veut dire que le pouvoir appartient…', r: 'à la nation, c\'est-à-dire à l\'ensemble des citoyens', f: ['au roi seul', 'à l\'Église'], e: 'Avec la Révolution, le pouvoir ne vient plus de Dieu par le roi, mais de la <strong>nation</strong>.', n: 1 },
  { q: 'Les philosophes des <strong>Lumières</strong>, comme Voltaire ou Diderot, défendent…', r: 'la raison, la liberté et la tolérance', f: ['la monarchie absolue', 'l\'esclavage'], e: 'Les <strong>Lumières</strong> (XVIIIe siècle) veulent éclairer les hommes par la raison et critiquent l\'absolutisme.' },
  { q: 'L\'<strong>Encyclopédie</strong> de Diderot et d\'Alembert, c\'est…', r: 'un grand ouvrage qui rassemble les connaissances de l\'époque', f: ['un journal du roi', 'une loi'], e: 'L\'<strong>Encyclopédie</strong> (à partir de 1751) veut diffuser tous les savoirs, des sciences aux métiers.', doc: ['Encyclopedie frontispice full.jpg', 'Le frontispice de l\'Encyclopédie'], n: 1 },
  { q: 'Ce tableau de David montre les députés qui jurent, le 20 juin 1789, de ne pas se séparer avant d\'avoir…', r: 'donné une constitution à la France', f: ['couronné un nouveau roi', 'pris la Bastille'], e: 'Au <strong>serment du Jeu de paume</strong>, les députés du tiers état jurent de donner une <strong>constitution</strong> au royaume.', doc: ['Serment du Jeu de Paume - Jacques-Louis David.jpg', 'Le serment du Jeu de paume, dessin de Jacques-Louis David'], n: 1 },
];
/* ---------- HISTOIRE, CM2 ---------- */
const CM_REPUBLIQUE = [
  { q: 'En septembre 1792…', r: 'la République est proclamée', f: ['Napoléon devient empereur', 'la Bastille est prise'], e: 'Le roi est renversé en août 1792 ; en <strong>septembre 1792</strong>, la <strong>République</strong> est proclamée. La France est en guerre.' },
  { q: 'La <strong>Marseillaise</strong> a été composée en 1792 par…', r: 'Rouget de Lisle', f: ['Napoléon', 'Victor Hugo'], e: 'Composée à Strasbourg par <strong>Rouget de Lisle</strong> en avril 1792, chantée par les soldats marseillais, elle devient l\'hymne national.', doc: ['Pils - Rouget de Lisle chantant la Marseillaise.jpg', 'Rouget de Lisle chantant la Marseillaise, par Isidore Pils'] },
  { q: 'En 1794, la Convention…', r: 'abolit l\'esclavage', f: ['rétablit le roi', 'crée l\'euro'], e: 'En <strong>1794</strong>, l\'esclavage est aboli dans les colonies françaises. Napoléon le <strong>rétablit en 1802</strong>.' },
  { q: 'Le <strong>2 décembre 1804</strong>, à Notre-Dame de Paris…', r: 'Napoléon est sacré empereur', f: ['Louis XVI est sacré roi', 'la République est proclamée'], e: 'Le 2 décembre 1804, <strong>Napoléon Bonaparte</strong> est sacré <strong>empereur des Français</strong>. David a peint la scène.', doc: ['Jacques-Louis David - Le Sacre de Napoléon.jpg', 'Le Sacre de Napoléon, par Jacques-Louis David'] },
  { q: 'Le <strong>Code civil</strong> (1804) est…', r: 'un ensemble de lois communes à tous les Français', f: ['un journal', 'un traité de paix'], e: 'Le <strong>Code civil</strong> rassemble les lois sur la famille, la propriété, les contrats : les mêmes pour tous les Français.', doc: ['Code Civil 1804.png', 'Le Code civil des Français, 1804'] },
  { q: 'Napoléon crée les <strong>lycées</strong> pour…', r: 'former les futurs cadres de l\'État et de l\'armée', f: ['soigner les malades', 'élire les députés'], e: 'Les <strong>lycées</strong> (1802) forment les fils de la bourgeoisie qui serviront l\'État.', n: 1 },
  { q: 'Que fait Napoléon en 1802 dans les colonies ?', r: 'il rétablit l\'esclavage', f: ['il abolit l\'esclavage', 'il donne l\'indépendance'], e: 'En <strong>1802</strong>, Napoléon <strong>rétablit l\'esclavage</strong> aboli en 1794. Il faudra attendre 1848.', n: 1 },
  { q: 'En mars 1792, 319 femmes signent une pétition pour…', r: 'avoir le droit de porter les armes', f: ['obtenir le droit de vote', 'rétablir le roi'], e: 'Ces <strong>319 femmes</strong> demandent le droit de s\'armer pour défendre la patrie : les femmes veulent participer à la Révolution.', n: 1 },
];
const CM_REPUBLICAINE = [
  { q: 'En <strong>1848</strong>, la IIe République…', r: 'établit le suffrage universel masculin et abolit l\'esclavage', f: ['donne le droit de vote aux femmes', 'rétablit le roi'], e: 'En 1848, tous les hommes de plus de 21 ans peuvent voter (<strong>suffrage universel masculin</strong>), et l\'esclavage est <strong>définitivement aboli</strong>, grâce à Victor Schœlcher.', doc: ['Biard Abolition de l\'esclavage 1849.jpg', 'L\'abolition de l\'esclavage dans les colonies françaises, par François-Auguste Biard (1849)'] },
  { q: 'Les lois de Jules Ferry (1881-1882) rendent l\'école primaire…', r: 'gratuite, obligatoire et laïque', f: ['payante et religieuse', 'réservée aux garçons'], e: 'Grâce à <strong>Jules Ferry</strong>, l\'école primaire devient <strong>gratuite</strong>, <strong>obligatoire</strong> de 6 à 13 ans, et <strong>laïque</strong>.', doc: ['JulesFerryBonnat.jpg', 'Jules Ferry, par Léon Bonnat'] },
  { q: 'La loi du <strong>9 décembre 1905</strong> établit…', r: 'la séparation des Églises et de l\'État', f: ['l\'école obligatoire', 'le vote des femmes'], e: 'La loi de 1905 sépare les Églises et l\'État : l\'État garantit la liberté de culte, mais ne paie aucune religion. C\'est la <strong>laïcité</strong>.' },
  { q: 'Quel est le symbole de la République, une femme coiffée du bonnet phrygien ?', r: 'Marianne', f: ['Jeanne d\'Arc', 'la reine'], e: '<strong>Marianne</strong> représente la République. Les autres symboles : le drapeau tricolore, la Marseillaise, le 14 juillet, la devise « Liberté, Égalité, Fraternité ».' },
  { q: 'Quelle est la devise de la République ?', r: 'Liberté, Égalité, Fraternité', f: ['Travail, Famille, Patrie', 'Un roi, une foi, une loi'], e: '« <strong>Liberté, Égalité, Fraternité</strong> » est inscrite au fronton des mairies et des écoles.' },
  { q: 'Depuis 1880, le 14 juillet est…', r: 'la fête nationale', f: ['le jour de l\'an', 'la fête du roi'], e: 'En <strong>1880</strong>, la IIIe République fait du <strong>14 juillet</strong> la fête nationale.', doc: ['Fête nationale, 14 juillet 1880, ND12138.jpg', 'La fête nationale du 14 juillet 1880, à Paris'], n: 1 },
  { q: 'Au début du XXe siècle, la France possède…', r: 'un grand empire colonial, surtout en Afrique et en Asie', f: ['aucune colonie', 'toute l\'Amérique'], e: 'L\'<strong>empire colonial</strong> français s\'étend en Afrique (Algérie, Afrique de l\'Ouest, Madagascar…) et en Asie (Indochine).', n: 1 },
  { q: 'Qui a fait voter l\'abolition définitive de l\'esclavage en 1848 ?', r: 'Victor Schœlcher', f: ['Jules Ferry', 'Napoléon'], e: '<strong>Victor Schœlcher</strong> a mené le combat pour l\'abolition de 1848.', doc: ['Victor Schoelcher 1885.jpg', 'Victor Schœlcher en 1885'], n: 1 },
];
const CM_INDUSTRIE = [
  { q: 'Au XIXe siècle, quelle machine fait avancer les premiers trains ?', r: 'la machine à vapeur', f: ['le moteur électrique', 'le moteur à essence'], e: 'La <strong>machine à vapeur</strong> fait tourner les usines et avancer les locomotives. La <em>Rocket</em> de Stephenson (1829) est l\'une des premières.', doc: ['Stephenson\'s Rocket drawing.jpg', 'La locomotive <em>Rocket</em> de George Stephenson'] },
  { q: 'Ce tableau de Monet (1877) montre…', r: 'une gare de Paris et ses locomotives', f: ['un château fort', 'une ferme'], e: 'La <strong>gare Saint-Lazare</strong> : le chemin de fer est le symbole de l\'âge industriel.', doc: ['Claude Monet - The Saint-Lazare Station - Google Art Project.jpg', 'La Gare Saint-Lazare, par Claude Monet (1877)'] },
  { q: 'Louis Pasteur met au point, en 1885, le vaccin contre…', r: 'la rage', f: ['la grippe', 'la peste'], e: 'En <strong>1885</strong>, <strong>Pasteur</strong> sauve le jeune Joseph Meister avec le vaccin contre la <strong>rage</strong>.', doc: ['Albert Edelfelt - Louis Pasteur - 1885.jpg', 'Louis Pasteur dans son laboratoire, par Albert Edelfelt'] },
  { q: 'Dans les usines du XIXe siècle, les <strong>ouvriers</strong>…', r: 'travaillent de longues journées pour un petit salaire', f: ['travaillent 35 heures par semaine', 'sont tous très riches'], e: 'Les <strong>ouvriers</strong>, et même les enfants, travaillent 12 à 15 heures par jour, dans des conditions dures.' },
  { q: 'Les propriétaires des usines et des banques forment…', r: 'la bourgeoisie', f: ['le clergé', 'la noblesse'], e: 'La <strong>bourgeoisie</strong> s\'enrichit grâce à l\'industrie, au commerce et à la banque.' },
  { q: 'Au XIXe siècle, la majorité des Français vivent encore…', r: 'à la campagne', f: ['dans de grandes villes', 'à l\'étranger'], e: 'Malgré l\'industrie, la France reste une société surtout <strong>rurale</strong> : la plupart des Français sont paysans.', n: 1 },
  { q: 'Dans la seconde moitié du XIXe siècle, les ouvriers obtiennent…', r: 'le droit de grève et le droit de former des syndicats', f: ['le droit de vote des femmes', 'les congés payés'], e: 'Le <strong>droit de grève</strong> (1864) et la liberté <strong>syndicale</strong> (1884) permettent aux ouvriers de se défendre.', n: 1 },
  { q: 'Ce dessin montre les forges du Creusot. Qu\'y fabrique-t-on ?', r: 'du fer, de l\'acier et des machines', f: ['du pain', 'des tissus de soie'], e: 'Au <strong>Creusot</strong>, les usines Schneider produisent de l\'acier, des locomotives, des canons.', doc: ['Le Creuzot. (Les forges) - dessin - btv1b7742608p.jpg', 'Les forges du Creusot, dessin du XIXe siècle'], n: 1 },
];
const CM_GUERRE1 = [
  { q: 'La Première Guerre mondiale a duré…', r: 'de 1914 à 1918', f: ['de 1939 à 1945', 'de 1789 à 1799'], e: 'La Première Guerre mondiale dure plus de quatre ans, de <strong>1914 à 1918</strong>.' },
  { q: 'Comment appelle-t-on les soldats français de la Grande Guerre ?', r: 'les poilus', f: ['les grognards', 'les chevaliers'], e: 'Les <strong>poilus</strong> vivaient dans les tranchées, dans la boue, le froid, sous les bombardements.', doc: ['Poilus dans une tranchée, AFF3835.jpg', 'Des poilus dans une tranchée'] },
  { q: 'Dans quoi les soldats vivaient-ils sur le front ?', r: 'dans des tranchées', f: ['dans des châteaux', 'dans des hôtels'], e: 'Les <strong>tranchées</strong> sont des fossés creusés dans la terre pour se protéger. C\'est la <strong>guerre de position</strong>.' },
  { q: 'La guerre s\'arrête avec l\'armistice du…', r: '11 novembre 1918', f: ['14 juillet 1918', '8 mai 1945'], e: 'L\'<strong>armistice</strong> est signé le <strong>11 novembre 1918</strong>, à Rethondes, dans un wagon.' },
  { q: 'Combien de Français sont morts pendant la Première Guerre mondiale ?', r: 'environ 1,4 million', f: ['environ 1 000', 'environ 100 millions'], e: 'Environ <strong>1,4 million</strong> de soldats français sont morts, et environ 10 millions dans le monde.' },
  { q: 'Pendant la guerre, qui remplace les hommes partis au front dans les usines et les champs ?', r: 'les femmes', f: ['les rois', 'les touristes'], e: 'Les <strong>femmes</strong> font marcher les usines (de munitions), les fermes, les transports : toute la population est mobilisée.', n: 1 },
  { q: 'Cette photographie de 1916 montre un champ de bataille près de Verdun. Que voit-on ?', r: 'un paysage détruit par les obus', f: ['une ville en fête', 'une forêt intacte'], e: 'À <strong>Verdun</strong> (1916), les bombardements ont labouré la terre : plus d\'arbres, plus de villages.', doc: ['Verdun 1916 - btv1b6952126f.jpg', 'Verdun en 1916'], n: 1 },
  { q: 'Au début de la guerre, en 1914, les armées se déplacent beaucoup : c\'est…', r: 'la guerre de mouvement', f: ['la guerre de position', 'la guerre froide'], e: 'En 1914, c\'est la <strong>guerre de mouvement</strong> ; puis le front se fige dans les tranchées : <strong>guerre de position</strong>.', n: 1 },
];
const CM_GUERRE2 = [
  { q: 'La Seconde Guerre mondiale a duré…', r: 'de 1939 à 1945', f: ['de 1914 à 1918', 'de 1870 à 1871'], e: 'La Seconde Guerre mondiale dure de <strong>1939 à 1945</strong>.' },
  { q: 'Le <strong>18 juin 1940</strong>, à la radio de Londres, le général de Gaulle…', r: 'appelle les Français à continuer le combat', f: ['annonce la fin de la guerre', 'demande l\'armistice'], e: 'Par l\'<strong>appel du 18 juin 1940</strong>, de Gaulle refuse la défaite et appelle à la Résistance.', doc: ['Affiche A tous les Français 05-04063.jpg', 'L\'affiche « À tous les Français », Londres, 1940'] },
  { q: 'Après la défaite de juin 1940, le régime de Vichy, dirigé par Pétain, choisit de…', r: 'collaborer avec l\'Allemagne nazie', f: ['continuer la guerre', 'se réfugier à Londres'], e: 'Le régime de <strong>Vichy</strong> collabore avec l\'occupant : c\'est la <strong>collaboration</strong>.' },
  { q: 'En juillet 1942, lors de la rafle du Vél d\'Hiv, la police française…', r: 'arrête des milliers de Juifs à Paris', f: ['libère Paris', 'arrête des soldats allemands'], e: 'Les 16 et 17 juillet <strong>1942</strong>, plus de 13 000 Juifs, dont 4 000 enfants, sont arrêtés à Paris puis déportés : le régime de Vichy participe à la persécution des Juifs.' },
  { q: 'Le <strong>6 juin 1944</strong>, les Alliés…', r: 'débarquent en Normandie', f: ['signent la paix', 'bombardent Londres'], e: 'Le <strong>6 juin 1944</strong>, des milliers de soldats américains, britanniques, canadiens et français débarquent en Normandie.', doc: ['Into the Jaws of Death 23-0455M edit.jpg', 'Des soldats américains débarquent à Omaha Beach, le 6 juin 1944'] },
  { q: 'La guerre s\'arrête en Europe le…', r: '8 mai 1945', f: ['11 novembre 1918', '14 juillet 1789'], e: 'Le <strong>8 mai 1945</strong>, l\'Allemagne nazie capitule.' },
  { q: 'Qui unifie les mouvements de la Résistance intérieure, au nom de de Gaulle ?', r: 'Jean Moulin', f: ['Philippe Pétain', 'Jules Ferry'], e: '<strong>Jean Moulin</strong> unifie la Résistance en 1943 ; arrêté, il meurt sous la torture.', n: 1 },
  { q: 'Les « <strong>Justes parmi les Nations</strong> » sont des personnes qui…', r: 'ont sauvé des Juifs au péril de leur vie', f: ['ont collaboré avec les nazis', 'ont gagné une bataille'], e: 'Des Français ont caché des enfants et des familles juives : ils sont honorés comme <strong>Justes parmi les Nations</strong>.', n: 1 },
];
const CM_DEPUIS45 = [
  { q: 'En quelle année les Françaises votent-elles pour la première fois ?', r: '1945', f: ['1789', '1848'], e: 'Le droit de vote des femmes est accordé en <strong>1944</strong> ; elles votent pour la première fois en <strong>1945</strong>.' },
  { q: 'Le traité de Rome (1957) crée…', r: 'la Communauté économique européenne', f: ['l\'euro', 'l\'ONU'], e: 'En <strong>1957</strong>, six pays (France, Allemagne de l\'Ouest, Italie, Belgique, Pays-Bas, Luxembourg) créent la <strong>CEE</strong>, l\'ancêtre de l\'Union européenne.' },
  { q: 'En <strong>1958</strong>, le général de Gaulle fonde…', r: 'la Ve République', f: ['la IIIe République', 'l\'Empire'], e: 'La <strong>Ve République</strong> naît en <strong>1958</strong>. C\'est toujours notre République aujourd\'hui.', doc: ['Generaal de Gaulle, Bestanddeelnr 909-5916 (cropped).jpg', 'Le général de Gaulle'] },
  { q: 'Depuis 1965, les femmes mariées peuvent…', r: 'travailler et ouvrir un compte en banque sans l\'accord de leur mari', f: ['voter', 'aller à l\'école'], e: 'Avant <strong>1965</strong>, une femme mariée avait besoin de l\'accord de son mari pour travailler ou ouvrir un compte en banque.', n: 1 },
  { q: 'Les pièces et les billets en euros circulent en France depuis…', r: '2002', f: ['1957', '1789'], e: 'L\'<strong>euro</strong> est notre monnaie : les pièces et les billets circulent depuis le 1er janvier <strong>2002</strong>.' },
  { q: 'Depuis 1946, la République française est dite « démocratique et sociale ». Social veut dire…', r: 'qu\'elle protège les plus fragiles (santé, retraite, chômage)', f: ['qu\'elle n\'a pas de lois', 'qu\'elle est gouvernée par un roi'], e: 'Avec la <strong>Sécurité sociale</strong> (1945), la République protège face à la maladie, la vieillesse, le chômage.', n: 1 },
];
const CM_REPERES = [
  [910, 'la fondation de l\'abbaye de Cluny'], [1163, 'le début de la construction de Notre-Dame de Paris'], [1492, 'Christophe Colomb arrive en Amérique'], [1515, 'François Ier devient roi'],
  [1516, 'Léonard de Vinci s\'installe en France'], [1522, 'le retour de l\'expédition de Magellan, premier tour du monde'], [1598, 'l\'édit de Nantes'], [1643, 'Louis XIV devient roi'], [1685, 'le Code noir'],
  [1789, 'la prise de la Bastille', '14 juillet 1789'], [1792, 'la proclamation de la République', 'septembre 1792'], [1794, 'la première abolition de l\'esclavage'], [1804, 'le sacre de Napoléon', '2 décembre 1804'],
  [1848, 'le suffrage universel masculin et l\'abolition définitive de l\'esclavage'], [1882, 'les lois de Jules Ferry sur l\'école', '1881-1882'], [1885, 'le vaccin de Pasteur contre la rage'], [1905, 'la séparation des Églises et de l\'État'],
  [1918, 'l\'armistice de la Première Guerre mondiale', '11 novembre 1918'], [1940, 'l\'appel du général de Gaulle', '18 juin 1940'], [1942, 'la rafle du Vél d\'Hiv', 'juillet 1942'],
  [1944, 'le débarquement en Normandie', '6 juin 1944'], [1945, 'la fin de la guerre en Europe', '8 mai 1945'], [1957, 'le traité de Rome'], [1958, 'la naissance de la Ve République'], [2002, 'l\'arrivée des pièces et billets en euros'],
];
GEN['cm-moyenage'] = genBanque(CM_MOYENAGE, 'Vivre au Moyen Âge');
GEN['cm-monarchie'] = genBanque(CM_MONARCHIE, 'La monarchie en France');
GEN['cm-explorations'] = genBanque(CM_EXPLORATIONS, 'Explorations et conquêtes');
GEN['cm-1789'] = genBanque(CM_1789, '1789');
GEN['cm-republique'] = genBanque(CM_REPUBLIQUE, 'De la République à l\'Empire');
GEN['cm-republicaine'] = genBanque(CM_REPUBLICAINE, 'Vers une France républicaine');
GEN['cm-industrie'] = genBanque(CM_INDUSTRIE, 'L\'âge industriel');
GEN['cm-guerre1'] = genBanque(CM_GUERRE1, 'La Première Guerre mondiale');
GEN['cm-guerre2'] = genBanque(CM_GUERRE2, 'La Seconde Guerre mondiale');
GEN['cm-depuis45'] = genBanque(CM_DEPUIS45, 'La France depuis 1945');
GEN['cm-frise'] = genFrise(CM_REPERES, { siecles: true });
exo('histoire', 'cm', 'moyenage', 'cm-moyenage', 'La vie quotidienne au Moyen Âge (CM1)', 'Seigneurie et paroisse, seigneurs, paysans et bourgeois, le rôle de l\'Église ; château, abbaye, cathédrale.');
exo('histoire', 'cm', 'monarchie', 'cm-monarchie', 'La monarchie en France, XVIe – XVIIe siècles (CM1)', 'François Ier et Léonard de Vinci, Henri IV et l\'édit de Nantes, Louis XIV et Versailles, la société d\'ordres.');
exo('histoire', 'cm', 'explorations', 'cm-explorations', 'Explorations et conquêtes européennes (CM1)', 'Colomb, Magellan, la boussole et la caravelle, les plantations, la traite et le commerce triangulaire, le Code noir.');
exo('histoire', 'cm', '1789', 'cm-1789', '1789 (CM1)', 'Les Lumières, les cahiers de doléances, la prise de la Bastille, la nuit du 4 août, la Déclaration des droits de l\'homme et du citoyen.');
exo('histoire', 'cm', 'republique', 'cm-republique', 'De la République à l\'Empire, 1792 – 1815 (CM2)', 'La République proclamée en guerre, la Marseillaise, l\'abolition puis le rétablissement de l\'esclavage, Napoléon, le Code civil.');
exo('histoire', 'cm', 'republicaine', 'cm-republicaine', 'Vers une France républicaine (CM2)', '1848, les lois de Jules Ferry, la loi de 1905, les symboles de la République, l\'empire colonial.');
exo('histoire', 'cm', 'industrie', 'cm-industrie', 'L\'âge industriel en France (CM2)', 'Machine à vapeur et chemin de fer, usines et ouvriers, bourgeoisie, Pasteur, droit de grève et syndicats.');
exo('histoire', 'cm', 'guerre1', 'cm-guerre1', 'La France dans la Première Guerre mondiale (CM2)', 'Le front, les tranchées, les poilus, la mobilisation de toute la population, l\'armistice du 11 novembre 1918.');
exo('histoire', 'cm', 'guerre2', 'cm-guerre2', 'La France dans la Seconde Guerre mondiale (CM2)', 'La défaite de 1940, l\'appel du 18 juin, Vichy et la collaboration, la persécution des Juifs, la Résistance, la Libération.');
exo('histoire', 'cm', 'depuis45', 'cm-depuis45', 'La France depuis 1945 (CM2)', 'Le vote des femmes, la Ve République, la construction européenne, l\'euro.');
exo('histoire', 'cm', 'frise', 'cm-frise', 'La frise chronologique et les siècles', 'Retrouve les dates, le siècle de chaque événement, et l\'ordre dans lequel ils se sont passés.');
finDePage('histoire', 'cm', 'sur l\'histoire au CM');

/* ---------- GÉOGRAPHIE ---------- */
const CM_NOURRIR = [
  { q: 'Un produit <strong>transformé</strong>, c\'est…', r: 'un aliment fabriqué à partir de produits agricoles', f: ['un fruit cueilli sur l\'arbre', 'un œuf frais'], e: 'Le pain (fait avec la farine de blé), le yaourt (avec le lait), les biscuits sont des produits <strong>transformés</strong> par l\'industrie ou l\'artisan.' },
  { q: 'Dans un pays riche, le problème alimentaire le plus fréquent est…', r: 'de trop manger ou mal manger', f: ['de ne jamais avoir assez à manger', 'l\'absence de magasins'], e: 'Dans les pays riches, la nourriture est abondante : le risque est de <strong>trop</strong> ou de <strong>mal</strong> manger (trop de sucre, de gras).' },
  { q: 'Dans les pays pauvres, des millions de personnes…', r: 'ne mangent pas à leur faim', f: ['mangent trop', 'jettent beaucoup de nourriture'], e: 'La <strong>sous-alimentation</strong> touche encore des centaines de millions de personnes, surtout en Afrique subsaharienne et en Asie du Sud.' },
  { q: 'Du champ de blé à la baguette, quel est le bon ordre ?', r: 'l\'agriculteur, le meunier, le boulanger', f: ['le boulanger, le meunier, l\'agriculteur', 'le meunier, l\'agriculteur, le boulanger'], e: 'L\'<strong>agriculteur</strong> cultive le blé, le <strong>meunier</strong> en fait de la farine, le <strong>boulanger</strong> fait le pain. C\'est une chaîne de production.' },
  { q: 'Quel pays, sur la carte, est l\'un de ceux où l\'on mange le plus (beaucoup de calories par habitant) ?', r: 'les États-Unis', f: ['le Niger', 'Madagascar'], e: 'Aux <strong>États-Unis</strong>, la nourriture est très abondante. Au Niger ou à Madagascar, beaucoup d\'habitants manquent de nourriture.', carte: 'monde|pays:les États-Unis', n: 1 },
  { q: 'Quel pays, sur la carte, compte beaucoup d\'habitants qui manquent de nourriture ?', r: 'Madagascar', f: ['la France', 'l\'Australie'], e: 'À <strong>Madagascar</strong>, une grande partie de la population souffre de la faim.', carte: 'monde|pays:Madagascar', n: 1 },
];
const CM_INEGALITES = [
  { q: 'Dans le monde, tout le monde a-t-il accès à l\'eau potable ?', r: 'non, plus de deux milliards de personnes en manquent', f: ['oui, partout', 'non, seulement en France'], e: 'Plus de <strong>deux milliards</strong> de personnes n\'ont pas d\'eau potable à la maison, surtout en Afrique subsaharienne et en Asie.' },
  { q: 'Quelle grande région du monde est la plus touchée par la pauvreté ?', r: 'l\'Afrique subsaharienne', f: ['l\'Europe', 'l\'Amérique du Nord'], e: 'L\'<strong>Afrique subsaharienne</strong> (au sud du Sahara) est la région où la pauvreté est la plus forte.' },
  { q: 'Le <strong>Maghreb</strong>, c\'est…', r: 'le nord-ouest de l\'Afrique : Maroc, Algérie, Tunisie', f: ['le sud de l\'Asie', 'une île d\'Océanie'], e: 'Le <strong>Maghreb</strong> réunit le Maroc, l\'Algérie et la Tunisie (et parfois la Libye et la Mauritanie).' },
  { q: 'Quel est ce continent, sur la carte ?', r: 'l\'Afrique', f: ['l\'Asie', 'l\'Océanie'], e: 'C\'est l\'<strong>Afrique</strong>. Au nord, le Maghreb ; au sud du Sahara, l\'Afrique subsaharienne.', carte: 'monde|continent:Afrique' },
  { q: 'Dans les pays pauvres, beaucoup d\'enfants…', r: 'ne vont pas à l\'école ou la quittent tôt', f: ['vont tous à l\'université', 'n\'ont jamais de devoirs'], e: 'L\'accès à l\'<strong>éducation</strong> est très inégal : des millions d\'enfants, surtout des filles, ne vont pas à l\'école.', n: 1 },
  { q: 'L\'accès aux soins (médecins, hôpitaux, vaccins) est…', r: 'très inégal selon les pays', f: ['le même partout', 'meilleur dans les pays pauvres'], e: 'L\'accès à la <strong>santé</strong> dépend de la richesse : dans les pays pauvres, il y a peu de médecins et d\'hôpitaux.', n: 1 },
];
const CM_DEPLACER = [
  { q: 'Pour aller loin et vite, à l\'autre bout du monde, on prend…', r: 'l\'avion', f: ['le vélo', 'le métro'], e: 'L\'<strong>avion</strong> part d\'un <strong>aéroport</strong> ; il relie les continents en quelques heures.' },
  { q: 'Un <strong>port</strong>, c\'est…', r: 'un lieu aménagé pour les bateaux', f: ['une gare pour les trains', 'une piste pour les avions'], e: 'Dans un <strong>port</strong>, les bateaux chargent et déchargent passagers et marchandises (conteneurs).', doc: ['Aerial photograph of the port of Rotterdam in 2017 (1).jpg', 'Le port de Rotterdam (Pays-Bas), le plus grand d\'Europe'] },
  { q: 'Pour se déplacer dans une grande ville sans voiture, on peut prendre…', r: 'le métro, le tramway, le bus ou le vélo', f: ['le bateau de croisière', 'l\'avion'], e: 'Les <strong>transports en commun</strong> et les <strong>pistes cyclables</strong> permettent de circuler en ville en polluant moins.' },
  { q: 'Paris – Marseille : 775 km. Combien de temps faut-il environ en TGV ?', r: '3 heures', f: ['3 jours', '30 minutes'], e: 'Le <strong>TGV</strong> roule jusqu\'à 320 km/h : environ <strong>3 heures</strong>. En voiture, il faut plutôt 8 heures. La distance se mesure aussi en <strong>temps</strong>.', n: 1 },
  { q: 'Une <strong>autoroute</strong> sert surtout à…', r: 'relier rapidement les villes en voiture ou en camion', f: ['aller à l\'école à pied', 'faire atterrir les avions'], e: 'Les <strong>autoroutes</strong> relient les grandes villes ; on y roule vite (130 km/h au maximum en France).' },
  { q: 'Pourquoi encourage-t-on le vélo et les transports en commun en ville ?', r: 'pour réduire la pollution et les embouteillages', f: ['parce que les voitures n\'existent plus', 'pour aller plus loin que l\'avion'], e: 'Moins de voitures : moins de <strong>pollution</strong>, moins de bruit, moins d\'<strong>embouteillages</strong>.', n: 1 },
];
const CM_INTERNET = [
  { q: 'Par où passe surtout Internet entre les continents ?', r: 'par des câbles posés au fond des océans', f: ['par des pigeons voyageurs', 'par la poste'], e: 'Plus de 95 % des données d\'Internet passent par des <strong>câbles sous-marins</strong> en fibre optique.' },
  { q: 'Un <strong>satellite</strong> de communication, c\'est…', r: 'un engin qui tourne autour de la Terre et transmet des signaux', f: ['un câble sous la mer', 'un ordinateur de bureau'], e: 'Les <strong>satellites</strong> relaient les signaux là où les câbles ne vont pas : en mer, en montagne, dans les déserts.' },
  { q: 'Tout le monde dans le monde a-t-il accès à Internet ?', r: 'non, environ un tiers de l\'humanité n\'y a pas accès', f: ['oui, tout le monde', 'non, seulement les Français'], e: 'Environ <strong>un tiers</strong> de l\'humanité n\'utilise pas Internet, surtout dans les pays pauvres et les campagnes isolées.' },
  { q: 'En France, la couverture en 5G est meilleure…', r: 'dans les grandes villes que dans les campagnes isolées', f: ['en montagne qu\'en ville', 'partout pareille'], e: 'Les opérateurs installent d\'abord leurs antennes là où vivent beaucoup de gens : les <strong>villes</strong>. Certaines campagnes sont mal couvertes (« zones blanches »).', n: 1 },
  { q: 'Un <strong>réseau</strong>, c\'est…', r: 'un ensemble de lignes reliées entre elles', f: ['un seul ordinateur', 'un livre'], e: 'Un <strong>réseau</strong> relie des points entre eux : réseau routier, ferroviaire, réseau Internet…', n: 1 },
];
const CM_TERRITOIRE = [
  { q: 'Combien la France compte-t-elle de régions, en métropole et outre-mer ?', r: '18', f: ['13', '101'], e: 'La France compte <strong>18 régions</strong> : 13 en métropole et 5 en outre-mer (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte). Elle compte 101 départements.' },
  { q: 'Quelle est cette région, à l\'extrémité ouest de la France ?', r: 'la Bretagne', f: ['la Normandie', 'la Corse'], e: 'C\'est la <strong>Bretagne</strong> ; sa capitale régionale est <strong>Rennes</strong>.', carte: 'france|region:Bretagne' },
  { q: 'Quelle est cette région, autour de Paris ?', r: 'l\'Île-de-France', f: ['le Centre-Val de Loire', 'les Hauts-de-France'], e: 'C\'est l\'<strong>Île-de-France</strong>, la région la plus peuplée ; sa capitale est <strong>Paris</strong>.', carte: 'france|region:Île-de-France' },
  { q: 'Quelle est la capitale de la région Auvergne-Rhône-Alpes ?', r: 'Lyon', f: ['Marseille', 'Toulouse'], e: '<strong>Lyon</strong> est la capitale de la région <strong>Auvergne-Rhône-Alpes</strong>.', carte: 'france|region:Auvergne-Rhône-Alpes' },
  { q: 'Quelle est la capitale de la région Occitanie ?', r: 'Toulouse', f: ['Bordeaux', 'Lyon'], e: '<strong>Toulouse</strong> est la capitale de l\'<strong>Occitanie</strong> (Montpellier est l\'autre grande ville de la région).', carte: 'france|region:Occitanie', n: 1 },
  { q: 'Quelle est la capitale de la région Nouvelle-Aquitaine ?', r: 'Bordeaux', f: ['Nantes', 'Toulouse'], e: '<strong>Bordeaux</strong> est la capitale de la <strong>Nouvelle-Aquitaine</strong>, la plus vaste région de métropole.', carte: 'france|region:Nouvelle-Aquitaine', n: 1 },
  { q: 'Quelle est la capitale de la région Provence-Alpes-Côte d\'Azur ?', r: 'Marseille', f: ['Nice', 'Lyon'], e: '<strong>Marseille</strong> est la capitale de la région <strong>Provence-Alpes-Côte d\'Azur</strong>.', carte: 'france|region:Provence-Alpes-Côte d\'Azur', n: 1 },
  { q: 'Quelle est la capitale de la région Hauts-de-France ?', r: 'Lille', f: ['Amiens', 'Rouen'], e: '<strong>Lille</strong> est la capitale des <strong>Hauts-de-France</strong>.', carte: 'france|region:Hauts-de-France', n: 1 },
  { q: 'Les lignes de TGV partent presque toutes de…', r: 'Paris', f: ['Lyon', 'Brest'], e: 'Le réseau des TGV et des autoroutes est en <strong>étoile</strong> autour de <strong>Paris</strong> : il est souvent plus facile d\'aller de Lyon à Paris que de Lyon à Bordeaux.', n: 1 },
  { q: 'Quelle est la plus grande agglomération de France ?', r: 'Paris', f: ['Lyon', 'Marseille'], e: 'Les cinq plus grandes agglomérations : <strong>Paris</strong>, Lyon, Marseille, Lille, Toulouse.' },
];
const CM_EAU = [
  { q: 'L\'eau douce est une ressource…', r: 'limitée, qu\'il faut économiser', f: ['infinie', 'inutile'], e: 'L\'eau douce (rivières, lacs, nappes) est une <strong>ressource limitée</strong>, surtout pendant les sécheresses.' },
  { q: 'Une <strong>nappe phréatique</strong>, c\'est…', r: 'de l\'eau stockée sous terre, dans les roches', f: ['un lac en montagne', 'une piscine'], e: 'La <strong>nappe phréatique</strong> est une réserve d\'eau souterraine ; on y puise l\'eau des puits et d\'une partie du robinet.' },
  { q: 'En France, qui utilise le plus d\'eau en été ?', r: 'l\'agriculture, pour l\'irrigation', f: ['les piscines', 'les écoles'], e: 'En été, l\'<strong>irrigation</strong> des cultures consomme beaucoup d\'eau. L\'eau sert aussi aux villes, aux centrales électriques, aux loisirs.' },
  { q: 'Un <strong>conflit d\'usages</strong> de l\'eau, c\'est quand…', r: 'plusieurs utilisateurs veulent la même eau', f: ['il pleut trop', 'l\'eau est gratuite'], e: 'Agriculteurs, villes, pêcheurs, touristes : quand l\'eau manque, ils se disputent son usage. C\'est un <strong>conflit d\'usages</strong>.', n: 1 },
  { q: 'Quel est ce grand lac naturel, partagé avec la Suisse ?', r: 'le lac Léman', f: ['le lac de Serre-Ponçon', 'le lac du Bourget'], e: 'Le <strong>lac Léman</strong> est le plus grand lac naturel d\'Europe de l\'Ouest. Le lac de <strong>Serre-Ponçon</strong>, lui, est un lac artificiel (un barrage).', carte: 'france|lac:le lac Léman', n: 1 },
  { q: 'Le lac de Serre-Ponçon, dans les Alpes, est un lac…', r: 'artificiel, créé par un barrage', f: ['naturel', 'souterrain'], e: 'Le lac de <strong>Serre-Ponçon</strong> a été créé par un <strong>barrage</strong> sur la Durance (1960) : il produit de l\'électricité et fournit de l\'eau.', carte: 'france|lac:le lac de Serre-Ponçon', n: 1 },
  { q: 'Quel est ce fleuve de Guyane, à la frontière du Suriname ?', r: 'le Maroni', f: ['la Seine', 'le Rhône'], e: 'Le <strong>Maroni</strong> coule en Guyane, en Amérique du Sud : c\'est aussi un fleuve français.' },
];
const CM_UE = [
  { q: 'L\'<strong>Europe</strong> et l\'<strong>Union européenne</strong>, est-ce la même chose ?', r: 'non : l\'Europe est un continent, l\'UE une union de pays', f: ['oui, exactement', 'non : l\'UE est plus grande que l\'Europe'], e: 'L\'<strong>Europe</strong> est un continent (de l\'Atlantique à l\'Oural). L\'<strong>Union européenne</strong> réunit 27 pays qui ont choisi de s\'unir.' },
  { q: 'Combien l\'Union européenne compte-t-elle de pays ?', r: '27', f: ['6', '50'], e: 'L\'Union européenne compte <strong>27</strong> pays depuis le départ du Royaume-Uni (2020).', carte: 'europe|groupe:UE' },
  { q: 'Quels sont les six pays fondateurs, en 1957 ?', r: 'France, Allemagne, Italie, Belgique, Pays-Bas, Luxembourg', f: ['France, Espagne, Portugal, Grèce, Irlande, Danemark', 'France, Royaume-Uni, Suisse, Norvège, Islande, Russie'], e: 'Les <strong>six fondateurs</strong> du traité de Rome (1957) : France, Allemagne (de l\'Ouest), Italie, Belgique, Pays-Bas, Luxembourg.', carte: 'europe|groupe:fondateurs' },
  { q: 'Quel traité, en 1992, crée l\'Union européenne ?', r: 'le traité de Maastricht', f: ['le traité de Rome', 'l\'édit de Nantes'], e: 'Le <strong>traité de Maastricht</strong> (1992) crée l\'Union européenne et prépare l\'euro.' },
  { q: 'Quel est ce pays de l\'Union européenne ?', r: 'l\'Allemagne', f: ['la Pologne', 'l\'Italie'], e: 'C\'est l\'<strong>Allemagne</strong>, le pays le plus peuplé de l\'Union européenne.', carte: 'europe|pays:l\'Allemagne' },
  { q: 'Quel est ce pays de l\'Union européenne ?', r: 'l\'Espagne', f: ['le Portugal', 'la Grèce'], e: 'C\'est l\'<strong>Espagne</strong>, voisine de la France au sud.', carte: 'europe|pays:l\'Espagne' },
  { q: 'Quel est ce pays de l\'Union européenne ?', r: 'l\'Italie', f: ['la Grèce', 'l\'Espagne'], e: 'C\'est l\'<strong>Italie</strong>, en forme de botte, l\'un des six pays fondateurs.', carte: 'europe|pays:l\'Italie' },
  { q: 'Quel est ce pays de l\'Union européenne ?', r: 'la Pologne', f: ['l\'Allemagne', 'la Suède'], e: 'C\'est la <strong>Pologne</strong>, entrée dans l\'Union européenne en 2004.', carte: 'europe|pays:la Pologne', n: 1 },
  { q: 'Dans quelle ville siège le Parlement européen ?', r: 'Strasbourg', f: ['Paris', 'Madrid'], e: 'Le <strong>Parlement européen</strong> siège à <strong>Strasbourg</strong> ; la Commission européenne est à <strong>Bruxelles</strong>.', carte: 'europe|ville:Strasbourg', n: 1 },
  { q: 'Près de chez toi, un panneau dit qu\'un projet a été « cofinancé par l\'Union européenne ». Cela veut dire que…', r: 'l\'UE a payé une partie de ce projet', f: ['l\'UE a interdit ce projet', 'le projet se trouve à Bruxelles'], e: 'L\'UE aide à financer des routes, des écoles, des projets agricoles ou culturels près de chez nous.', n: 1 },
];
const CM_CARTES_IDS = {
  regions: ['france|region:Bretagne', 'france|region:Normandie', 'france|region:Hauts-de-France', 'france|region:Grand Est', 'france|region:Île-de-France', 'france|region:Centre-Val de Loire', 'france|region:Pays de la Loire', 'france|region:Bourgogne-Franche-Comté', 'france|region:Nouvelle-Aquitaine', 'france|region:Auvergne-Rhône-Alpes', 'france|region:Occitanie', 'france|region:Provence-Alpes-Côte d\'Azur', 'france|region:Corse'],
  villes: ['france|ville:Paris', 'france|ville:Lyon', 'france|ville:Marseille', 'france|ville:Lille', 'france|ville:Toulouse', 'france|ville:Bordeaux', 'france|ville:Nantes', 'france|ville:Strasbourg', 'france|ville:Rennes', 'france|ville:Montpellier', 'france|ville:Nice'],
  ue: ['europe|pays:la France', 'europe|pays:l\'Allemagne', 'europe|pays:l\'Italie', 'europe|pays:l\'Espagne', 'europe|pays:la Belgique', 'europe|pays:les Pays-Bas', 'europe|pays:le Luxembourg', 'europe|pays:le Portugal', 'europe|pays:la Pologne', 'europe|pays:la Grèce', 'europe|pays:la Suède', 'europe|pays:l\'Irlande', 'europe|pays:l\'Autriche', 'europe|pays:la Roumanie'],
};
function fabCartesCM() {
  const t = pick(['regions', 'regions', 'villes', 'fleuves', 'montagnes', 'ue']);
  if (t === 'regions') return qCarte(CM_CARTES_IDS.regions, 'Quelle est cette région ?', 'Les régions françaises', (n) => `C'est la région <strong>${n}</strong>.`);
  if (t === 'villes') return qCarte(CM_CARTES_IDS.villes, 'Quelle est cette grande ville ?', 'Les grandes villes de France', (n) => `C'est <strong>${n}</strong>.`);
  if (t === 'fleuves') return qCarte(CE_CARTES_IDS.fleuvesFr, 'Quel est ce fleuve ?', 'Les fleuves de France', (n) => `C'est <strong>${n}</strong>.`);
  if (t === 'montagnes') return qCarte(CE_CARTES_IDS.montagnesFr, 'Quel est ce massif ?', 'Les montagnes de France', (n) => `C'est ${n === 'la Corse' ? 'le massif de <strong>la Corse</strong>' : `<strong>${n}</strong>`}.`);
  return qCarte(CM_CARTES_IDS.ue, 'Quel est ce pays de l\'Union européenne ?', 'Les pays de l\'Union européenne', (n) => `C'est <strong>${n}</strong>.`);
}
GEN['cm-nourrir'] = genBanque(CM_NOURRIR, 'Se nourrir');
GEN['cm-inegalites'] = genBanque(CM_INEGALITES, 'Les inégalités dans le monde');
GEN['cm-deplacer'] = genBanque(CM_DEPLACER, 'Se déplacer');
GEN['cm-internet'] = genBanque(CM_INTERNET, 'Communiquer avec Internet');
GEN['cm-territoire'] = genBanque(CM_TERRITOIRE, 'Le territoire français');
GEN['cm-eau'] = genBanque(CM_EAU, 'L\'eau douce en France');
GEN['cm-ue'] = genBanque(CM_UE, 'L\'Union européenne');
GEN['cm-cartes'] = fabCartesCM;
exo('geo', 'cm', 'nourrir', 'cm-nourrir', 'Se nourrir dans le monde (CM1)', 'Produits agricoles et produits transformés, du champ à l\'assiette, pays où l\'on mange trop et pays où l\'on a faim.');
exo('geo', 'cm', 'inegalites', 'cm-inegalites', 'Les inégalités dans le monde (CM1)', 'L\'accès à l\'eau, à la santé, à l\'école, selon les grandes régions du monde.');
exo('geo', 'cm', 'deplacer', 'cm-deplacer', 'Se déplacer (CM1)', 'Aéroport, port, gare, autoroute, métro, piste cyclable ; la distance en kilomètres et en temps.');
exo('geo', 'cm', 'internet', 'cm-internet', 'Communiquer dans le monde avec Internet (CM1)', 'Câbles sous-marins, satellites, réseaux, et l\'accès inégal à Internet.');
exo('geo', 'cm', 'territoire', 'cm-territoire', 'L\'organisation du territoire français (CM2)', 'Les grandes villes, les axes de transport, les 18 régions et leurs capitales.');
exo('geo', 'cm', 'eau', 'cm-eau', 'Les usages de l\'eau douce en France (CM2)', 'Une ressource limitée, ses usages et ses conflits ; nappes, fleuves, lacs.');
exo('geo', 'cm', 'ue', 'cm-ue', 'L\'Union européenne (CM2)', 'L\'Europe continent et l\'Union européenne, les pays fondateurs, les traités de Rome et de Maastricht.');
exo('geo', 'cm', 'cartes', 'cm-cartes', 'Les cartes muettes', 'Régions, grandes villes, fleuves, montagnes de France, pays de l\'Union européenne : retrouve-les sur la carte.');
finDePage('geo', 'cm', 'sur la géographie au CM');
/* ============================================================
   6e – 5e · HISTOIRE ET GÉOGRAPHIE
   6e : programme du cycle 3 (BO n° 22 du 28 mai 2026) ; 5e : programme du cycle 4 en vigueur.
   n: 1 = plutôt 5e ou plus difficile
   ============================================================ */

/* ---------- HISTOIRE, 6e ---------- */
const H65_PREHIST = [
  { q: 'Les plus anciennes traces d\'<em>Homo sapiens</em> connues ont été trouvées…', r: 'au Maroc, il y a environ 300 000 ans', f: ['en France, il y a 10 000 ans', 'en Chine, il y a 3 000 ans'], e: 'Les fossiles de <strong>Djebel Irhoud</strong> (Maroc) ont environ <strong>300 000 ans</strong> : ce sont les plus anciens <em>Homo sapiens</em> connus.' },
  { q: 'La maîtrise du <strong>feu</strong> remonte à environ…', r: '400 000 ans av. J.-C.', f: ['3000 av. J.-C.', '476'], e: 'Les humains maîtrisent le <strong>feu</strong> depuis environ <strong>400 000 ans</strong> : il réchauffe, éclaire, protège, permet de cuire.' },
  { q: 'Néandertal et <em>Homo sapiens</em> sont…', r: 'deux espèces humaines qui ont vécu en même temps', f: ['la même personne', 'des singes'], e: '<strong>Néandertal</strong> a vécu en Europe jusqu\'à il y a environ 40 000 ans, en même temps qu\'<em>Homo sapiens</em>, notre espèce.' },
  { q: 'La <strong>domestication</strong>, c\'est…', r: 'apprivoiser et élever des animaux, sélectionner et cultiver des plantes', f: ['chasser les animaux sauvages', 'construire des maisons'], e: 'Au <strong>Néolithique</strong>, les humains domestiquent le blé, l\'orge, la chèvre, le mouton, le bœuf.' },
  { q: 'Le Néolithique commence au Proche-Orient vers…', r: '10 000 à 9 000 av. J.-C.', f: ['400 000 av. J.-C.', '52 av. J.-C.'], e: 'Le <strong>Néolithique</strong> naît vers 10 000 à 9 000 av. J.-C. au Proche-Orient (le Croissant fertile), puis gagne l\'Europe.' },
  { q: 'La <strong>roue</strong> apparaît vers…', r: '4000 av. J.-C.', f: ['400 000 av. J.-C.', 'l\'an 1000'], e: 'La <strong>roue</strong> apparaît vers <strong>4000 av. J.-C.</strong>, au Proche-Orient et en Europe.', n: 1 },
  { q: 'Cette peinture d\'aurochs et de chevaux orne la grotte de…', r: 'Lascaux', f: ['Versailles', 'Carnac'], e: 'La grotte de <strong>Lascaux</strong> (Dordogne) a été peinte il y a environ 20 000 ans.', doc: ['Lascaux painting.jpg', 'Une paroi de la grotte de Lascaux'] },
  { q: 'Les premières <strong>nécropoles</strong> et les premiers <strong>sanctuaires</strong> montrent que les hommes du Néolithique…', r: 'avaient des croyances et honoraient leurs morts', f: ['n\'enterraient jamais leurs morts', 'savaient écrire'], e: 'Une <strong>nécropole</strong> est un cimetière ; un <strong>sanctuaire</strong> un lieu sacré. Les tombes et les monuments montrent des croyances.', n: 1 },
];
const H65_ORIENT = [
  { q: 'L\'écriture <strong>cunéiforme</strong> apparaît vers 3000 av. J.-C. en…', r: 'Mésopotamie', f: ['Grèce', 'Gaule'], e: 'En <strong>Mésopotamie</strong>, on écrit en appuyant un roseau taillé dans l\'argile : les signes ont la forme de « clous » (en latin <em>cuneus</em>).', doc: ['Tablette cunéiforme - btv1b55011069v (1 of 3).jpg', 'Une tablette d\'argile couverte d\'écriture cunéiforme'] },
  { q: 'La Mésopotamie est située entre deux fleuves : le Tigre et…', r: 'l\'Euphrate', f: ['le Nil', 'le Danube'], e: 'Mésopotamie veut dire « entre les fleuves » : le <strong>Tigre</strong> et l\'<strong>Euphrate</strong>, dans l\'Irak actuel.', carte: 'antique|fleuve:l\'Euphrate' },
  { q: 'Ur et Uruk sont des <strong>cités-États</strong>. Une cité-État, c\'est…', r: 'une ville indépendante qui gouverne les terres autour d\'elle', f: ['un empire immense', 'un village sans chef'], e: 'Chaque <strong>cité-État</strong> a son roi, son dieu protecteur, son temple, ses terres.' },
  { q: 'Ce panneau de mosaïque de coquillages et de lapis-lazuli, l\'« Étendard d\'Ur », montre…', r: 'l\'armée d\'un roi de la cité d\'Ur', f: ['des pharaons égyptiens', 'des chevaliers'], e: 'L\'<strong>Étendard d\'Ur</strong> (vers 2500 av. J.-C.) montre le roi, ses chars et ses soldats, et des prisonniers.', doc: ['Standard of Ur - War.jpg', 'L\'Étendard d\'Ur, face de la guerre (British Museum)'] },
  { q: 'Le roi d\'Égypte s\'appelle…', r: 'le pharaon', f: ['l\'empereur', 'le consul'], e: 'Le <strong>pharaon</strong> est roi et dieu vivant : il fait régner l\'ordre et assure la crue du Nil.' },
  { q: 'Quel fleuve fait vivre l\'Égypte ?', r: 'le Nil', f: ['le Tigre', 'le Tibre'], e: 'Chaque année, la crue du <strong>Nil</strong> dépose un limon fertile : « L\'Égypte est un don du Nil », écrit Hérodote.', carte: 'antique|fleuve:le Nil' },
  { q: 'Les <strong>hiéroglyphes</strong> sont…', r: 'l\'écriture de l\'Égypte ancienne', f: ['des temples grecs', 'des tablettes d\'argile'], e: 'Les <strong>hiéroglyphes</strong> (« gravures sacrées ») mêlent des signes-images et des signes-sons. Champollion les a déchiffrés en 1822.' },
  { q: 'Ce scribe accroupi tient un papyrus. Quel est le rôle du <strong>scribe</strong> ?', r: 'il sait lire et écrire, et travaille pour le pharaon', f: ['il cultive les champs', 'il combat dans l\'armée'], e: 'Le <strong>scribe</strong> tient les comptes, recense les récoltes, calcule les impôts : il est indispensable au pouvoir.', doc: ['Le Scribe accroupi - Musée du Louvre Antiquités égyptiennes E 3023.jpg', 'Le Scribe accroupi (musée du Louvre)'] },
  { q: 'Le grand temple d\'Abou Simbel a été construit par le pharaon…', r: 'Ramsès II', f: ['Toutankhamon', 'Alexandre le Grand'], e: '<strong>Ramsès II</strong> (XIIIe siècle av. J.-C.) a fait tailler dans la falaise ce temple orné de quatre statues colossales de lui-même.', doc: ['Templo de Ramsés II, Abu Simbel, Egipto, 2022-04-02, DD 26-28 HDR.jpg', 'Le grand temple d\'Abou Simbel aujourd\'hui'], n: 1 },
  { q: 'Les Hébreux sont parmi les premiers à croire en un dieu unique. On appelle cela…', r: 'le monothéisme', f: ['le polythéisme', 'la démocratie'], e: 'Le <strong>monothéisme</strong> est la croyance en un seul dieu (Yahvé). Le judaïsme est le premier monothéisme.' },
  { q: 'La Bible hébraïque commence à être écrite au…', r: 'IXe siècle av. J.-C.', f: ['Ier siècle apr. J.-C.', 'XVe siècle'], e: 'La <strong>Bible hébraïque</strong> commence à être écrite au <strong>IXe siècle av. J.-C.</strong> Ses cinq premiers livres forment la <strong>Torah</strong>.', n: 1 },
  { q: 'Le <strong>Croissant fertile</strong>, c\'est…', r: 'une région en arc, du Nil à la Mésopotamie, où sont nés l\'agriculture et les premiers États', f: ['un pain égyptien', 'une île grecque'], e: 'Le <strong>Croissant fertile</strong> va de l\'Égypte à la Mésopotamie : on y invente l\'agriculture, les villes, l\'écriture.', n: 1 },
  { q: 'Cette page du <em>Livre des morts</em> égyptien montre le jugement du défunt. Que croyaient les Égyptiens ?', r: 'qu\'une vie existe après la mort', f: ['que rien n\'existe après la mort', 'qu\'il n\'y avait qu\'un seul dieu'], e: 'Les Égyptiens croient à une vie après la mort : le cœur du mort est pesé face à la plume de Maât (la justice). Ils momifient les corps.', doc: ['BD Hunefer.jpg', 'Le Livre des morts d\'Hounéfer (vers 1300 av. J.-C.)'], n: 1 },
];
const H65_GRECS = [
  { q: 'Les épopées d\'Homère, l\'<em>Iliade</em> et l\'<em>Odyssée</em>, datent du…', r: 'VIIIe siècle av. J.-C.', f: ['Ve siècle apr. J.-C.', 'XVe siècle'], e: 'Les poèmes d\'<strong>Homère</strong> (VIIIe siècle av. J.-C.) racontent la guerre de Troie et le retour d\'Ulysse : tous les Grecs les connaissaient.' },
  { q: 'À Athènes, au Ve siècle av. J.-C., le pouvoir appartient…', r: 'aux citoyens : c\'est la démocratie', f: ['à un roi', 'à un pharaon'], e: '<strong>Démocratie</strong> : du grec <em>dêmos</em> (le peuple) et <em>kratos</em> (le pouvoir). À Athènes, les citoyens votent les lois à l\'Assemblée.' },
  { q: 'Qui peut être <strong>citoyen</strong> à Athènes ?', r: 'les hommes libres, nés de parents athéniens, de plus de 18 ans', f: ['tous les habitants', 'les femmes et les esclaves'], e: 'Seuls les <strong>hommes</strong> libres nés de parents athéniens sont citoyens : ni les femmes, ni les étrangers (métèques), ni les esclaves.' },
  { q: 'Qui dirige Athènes à l\'apogée de sa démocratie, au Ve siècle av. J.-C. ?', r: 'Périclès', f: ['Alexandre', 'Ramsès'], e: '<strong>Périclès</strong> fait reconstruire l\'Acropole, avec le Parthénon dédié à Athéna.' },
  { q: 'Le temple du Parthénon, sur l\'Acropole d\'Athènes, est dédié à…', r: 'Athéna', f: ['Zeus', 'Poséidon'], e: 'Le <strong>Parthénon</strong> honore <strong>Athéna</strong>, déesse protectrice de la cité.', doc: ['Attica 06-13 Athens 50 View from Philopappos - Acropolis Hill.jpg', 'L\'Acropole d\'Athènes et le Parthénon aujourd\'hui'] },
  { q: 'Tous les quatre ans, les Grecs de toutes les cités se retrouvent à Olympie pour…', r: 'les Jeux en l\'honneur de Zeus', f: ['élire un roi commun', 'faire la guerre'], e: 'Les <strong>Jeux olympiques</strong> honorent Zeus. Les Grecs, divisés en cités, partagent la langue, les dieux, les sanctuaires et les jeux.', carte: 'antique|ville:Olympie' },
  { q: 'Un <strong>sanctuaire</strong> comme Olympie ou Delphes est…', r: 'un lieu sacré où l\'on honore un dieu', f: ['un marché', 'un camp militaire'], e: 'Le <strong>sanctuaire</strong> est un espace sacré, avec temples, autels et offrandes.' },
  { q: 'Ce tesson de poterie porte le nom de Thémistocle. À quoi servait-il ?', r: 'à voter l\'exil d\'un homme jugé dangereux pour la cité', f: ['à payer au marché', 'à écrire une lettre'], e: 'C\'est un <strong>ostracon</strong> : les citoyens y écrivaient le nom de celui qu\'ils voulaient exiler pour dix ans (l\'ostracisme).', doc: ['AGMA Ostrakon Thémistocle 1.jpg', 'Un ostracon au nom de Thémistocle (Athènes)'], n: 1 },
  { q: 'Alexandre le Grand règne de 336 à 323 av. J.-C. Qu\'a-t-il fait ?', r: 'il a conquis un immense empire, de la Grèce à l\'Inde', f: ['il a fondé Rome', 'il a construit les pyramides'], e: '<strong>Alexandre</strong>, roi de Macédoine, conquiert l\'Empire perse jusqu\'à l\'Inde ; il fonde de nombreuses villes, dont <strong>Alexandrie</strong> en Égypte.', doc: ['Alexander the Great mosaic.jpg', 'Alexandre à la bataille d\'Issos, mosaïque de Pompéi'], n: 1 },
  { q: 'Quelle est cette ville, sur la carte ?', r: 'Athènes', f: ['Rome', 'Alexandrie'], e: 'C\'est <strong>Athènes</strong>, en Attique, au bord de la mer Égée.', carte: 'antique|ville:Athènes', n: 1 },
];
const H65_CELTES = [
  { q: 'Les Grecs fondent Massalia, l\'actuelle Marseille, vers…', r: '600 av. J.-C.', f: ['52 av. J.-C.', '1000 apr. J.-C.'], e: 'Des Grecs venus de Phocée fondent <strong>Massalia</strong> vers <strong>600 av. J.-C.</strong> : les Gaulois commercent avec la Méditerranée.', carte: 'antique|ville:Massalia' },
  { q: 'Un <strong>oppidum</strong> gaulois, c\'est…', r: 'une ville fortifiée sur une hauteur', f: ['un temple romain', 'un bateau'], e: 'L\'<strong>oppidum</strong> est une ville protégée par des remparts, comme <strong>Bibracte</strong>, en Bourgogne.', doc: ['Monumental Basin in Bibracte.jpg', 'Le grand bassin de l\'oppidum de Bibracte, mis au jour par les archéologues'] },
  { q: 'Le <strong>druide</strong>, chez les Gaulois, est…', r: 'un prêtre, savant et juge', f: ['un guerrier', 'un marchand grec'], e: 'Les <strong>druides</strong> célèbrent les cultes, transmettent les savoirs (oralement) et rendent la justice.', doc: ['Motte Druide coupant le gui au 6e jour de la lune.jpg', 'Druide coupant le gui, par Henri-Paul Motte (XIXe siècle)'] },
  { q: 'Le célèbre vase de Vix, trouvé dans la tombe d\'une princesse celte (vers 500 av. J.-C.), venait de…', r: 'Grèce', f: ['Chine', 'Amérique'], e: 'Le <strong>cratère de Vix</strong>, immense vase de bronze grec, montre les échanges entre les Celtes et le monde méditerranéen.', n: 1 },
  { q: 'La culture de <strong>La Tène</strong> (450 à 50 av. J.-C.) est…', r: 'la civilisation celte de l\'âge du fer', f: ['une dynastie de pharaons', 'une ville grecque'], e: '<strong>La Tène</strong>, site suisse, a donné son nom à la civilisation celte du second âge du fer.', n: 1 },
  { q: 'En 52 av. J.-C., le siège d\'Alésia…', r: 'marque la victoire de César sur Vercingétorix', f: ['marque la fondation de Marseille', 'marque la victoire des Gaulois'], e: 'Après <strong>Alésia</strong> (52 av. J.-C.), la Gaule est intégrée au monde romain.', carte: 'antique|ville:Alésia' },
  { q: 'La <strong>romanisation</strong>, c\'est…', r: 'l\'adoption par les peuples conquis de la langue et des modes de vie romains', f: ['la destruction de Rome', 'la construction des pyramides'], e: 'Avec la <strong>romanisation</strong>, les Gaulois adoptent le latin, les villes, les routes, les thermes, le droit romain.', n: 1 },
];
/* ---------- HISTOIRE, 5e ---------- */
const H65_CHRETIENTES = [
  { q: 'Qui fait construire Sainte-Sophie de Constantinople au VIe siècle ?', r: 'l\'empereur byzantin Justinien', f: ['Charlemagne', 'Mahomet'], e: '<strong>Justinien</strong> fait bâtir la basilique Sainte-Sophie (537), centre de la chrétienté orthodoxe.', doc: ['Hagia Sophia Mars 2013.jpg', 'Sainte-Sophie, à Istanbul (autrefois Constantinople), aujourd\'hui'] },
  { q: 'Charlemagne est couronné empereur à Rome par le pape en…', r: '800', f: ['476', '987'], e: 'Le jour de Noël <strong>800</strong>, le pape couronne <strong>Charlemagne</strong> empereur d\'Occident.', doc: ['Albrecht Dürer - Emperor Charlemagne - WGA06998.jpg', 'Charlemagne imaginé par Albrecht Dürer (vers 1512)'] },
  { q: 'L\'empire chrétien d\'Orient, autour de Constantinople, s\'appelle…', r: 'l\'Empire byzantin', f: ['l\'Empire carolingien', 'l\'Empire ottoman'], e: 'L\'<strong>Empire byzantin</strong> prolonge l\'Empire romain en Orient, jusqu\'en 1453.' },
  { q: 'En quelle année a lieu l\'Hégire, départ de Mahomet de La Mecque pour Médine, début du calendrier musulman ?', r: '622', f: ['800', '1095'], e: 'L\'<strong>Hégire</strong>, en <strong>622</strong>, ouvre le calendrier musulman.' },
  { q: 'Le livre sacré des musulmans est…', r: 'le Coran', f: ['la Bible', 'la Torah'], e: 'Le <strong>Coran</strong> rassemble, pour les musulmans, la parole de Dieu (Allah) révélée à Mahomet.' },
  { q: 'Bagdad, fondée en 762, devient…', r: 'la capitale du califat abbasside', f: ['la capitale de Charlemagne', 'une ville grecque'], e: '<strong>Bagdad</strong> est la brillante capitale des califes abbassides, jusqu\'à sa prise par les Mongols en <strong>1258</strong>.', n: 1 },
  { q: 'Un <strong>calife</strong>, c\'est…', r: 'le successeur de Mahomet, chef des musulmans', f: ['un empereur chrétien', 'un moine'], e: 'Le <strong>calife</strong> est le successeur du Prophète, chef religieux et politique.', n: 1 },
  { q: 'Les chrétiens d\'Orient et d\'Occident se séparent en 1054 en deux Églises : l\'Église catholique et…', r: 'l\'Église orthodoxe', f: ['l\'Église protestante', 'l\'Église anglicane'], e: 'En <strong>1054</strong>, l\'Église de Rome (<strong>catholique</strong>) et celle de Constantinople (<strong>orthodoxe</strong>) se séparent.', n: 1 },
  { q: 'Les <strong>croisades</strong>, à partir de 1095, sont…', r: 'des expéditions de chrétiens pour prendre Jérusalem', f: ['des voyages de commerce vers l\'Amérique', 'des fêtes religieuses'], e: 'En <strong>1095</strong>, le pape appelle à la <strong>croisade</strong> ; les croisés prennent Jérusalem en 1099.', n: 1 },
];
const H65_FEODAL = [
  { q: 'Au Moyen Âge, un seigneur qui reçoit une terre (un fief) d\'un autre seigneur devient son…', r: 'vassal', f: ['suzerain', 'serf'], e: 'Le <strong>vassal</strong> prête hommage à son <strong>suzerain</strong> et lui jure fidélité ; en échange, il reçoit un <strong>fief</strong>.' },
  { q: 'La société féodale est divisée en trois ordres : ceux qui prient, ceux qui combattent et…', r: 'ceux qui travaillent', f: ['ceux qui gouvernent', 'ceux qui voyagent'], e: 'Les trois ordres : <strong>oratores</strong> (le clergé), <strong>bellatores</strong> (les guerriers), <strong>laboratores</strong> (les paysans).' },
  { q: 'Cette enluminure montre un intendant surveillant des paysans au travail. Qui sont ces paysans ?', r: 'des paysans qui travaillent sur la terre du seigneur', f: ['des chevaliers', 'des moines'], e: 'Dans la <strong>seigneurie</strong>, les paysans cultivent les terres du seigneur (la réserve) et lui doivent des corvées.', doc: ['Reeve and Serfs.jpg', 'Des paysans surveillés par un intendant, enluminure anglaise du XIVe siècle'] },
  { q: 'À partir du XIe siècle, les villes grandissent grâce…', r: 'au commerce et à l\'artisanat', f: ['à la disparition des campagnes', 'à l\'arrivée du chemin de fer'], e: 'Avec l\'essor des <strong>foires</strong>, des marchands et des artisans, une nouvelle société <strong>urbaine</strong> apparaît : les bourgeois.' },
  { q: 'Les villes obtiennent des <strong>chartes de franchise</strong>, qui leur donnent…', r: 'des libertés face au seigneur', f: ['un roi', 'une armée de chevaliers'], e: 'Les <strong>chartes de franchise</strong> accordent aux bourgeois des libertés : s\'administrer, juger, commercer.', n: 1 },
  { q: 'Le roi Philippe Auguste (1180 à 1223)…', r: 'agrandit le domaine royal et renforce son administration', f: ['perd tout son royaume', 'devient empereur romain'], e: '<strong>Philippe Auguste</strong> prend la Normandie aux Anglais, crée les baillis et fait de Paris sa capitale.', n: 1 },
  { q: 'Saint Louis (Louis IX) est réputé pour…', r: 'sa justice et sa piété', f: ['ses conquêtes en Amérique', 'son goût du luxe à Versailles'], e: '<strong>Louis IX</strong> (roi de 1226 à 1270) rend la justice, part en croisade ; il est fait saint.', doc: ['Blanche of Castile and King Louis IX of France.jpg', 'Blanche de Castille et Louis IX, enluminure'], n: 1 },
  { q: 'Les cathédrales comme celle de Chartres sont construites par…', r: 'les bourgeois, le clergé et des artisans spécialisés', f: ['les esclaves romains', 'les pharaons'], e: 'Une cathédrale demande des décennies de travail : architectes, tailleurs de pierre, verriers, payés par l\'évêque et les bourgeois.', doc: ['Cathédrale de Chartres - dessin - btv1b77413691.jpg', 'La cathédrale de Chartres, dessin du XIXe siècle'], n: 1 },
];
const H65_EUROPE16 = [
  { q: 'Au XVIe siècle, l\'empereur Charles Quint règne sur…', r: 'l\'Espagne, les Pays-Bas, l\'Empire germanique et l\'Amérique espagnole', f: ['la France seulement', 'l\'Empire ottoman'], e: '<strong>Charles Quint</strong> règne sur un empire « où le soleil ne se couche jamais ».', doc: ['Titian - Emperor Charles V at Mühlberg - WGA22965.jpg', 'Charles Quint à cheval, par Titien (1548)'] },
  { q: 'Soliman le Magnifique (1520 à 1566) est…', r: 'le sultan de l\'Empire ottoman', f: ['un roi de France', 'un pape'], e: '<strong>Soliman</strong> porte l\'Empire ottoman à son apogée ; il assiège Vienne en 1529.' },
  { q: 'Les <strong>humanistes</strong>, comme Érasme, veulent…', r: 'redécouvrir les textes antiques et placer l\'homme au centre de la réflexion', f: ['interdire les livres', 'retourner au Néolithique'], e: '<strong>Érasme</strong>, Rabelais, Montaigne : les humanistes relisent les Anciens et défendent l\'éducation.', doc: ['Hans Holbein d. J. - Erasmus - Louvre.jpg', 'Érasme, par Hans Holbein le Jeune'] },
  { q: 'Quelle invention de Gutenberg, vers 1450, permet de diffuser les livres ?', r: 'l\'imprimerie à caractères mobiles', f: ['la boussole', 'la machine à vapeur'], e: 'L\'<strong>imprimerie</strong> de <strong>Gutenberg</strong> (vers 1450) multiplie les livres et diffuse les idées.' },
  { q: 'En 1517, qui critique l\'Église catholique et lance la Réforme protestante ?', r: 'Martin Luther', f: ['Érasme', 'Charles Quint'], e: '<strong>Luther</strong> critique la vente des indulgences : les <strong>protestants</strong> rompent avec Rome.', doc: ['Lucas Cranach d.Ä. - Martin Luther, 1528 (Veste Coburg).jpg', 'Martin Luther, par Lucas Cranach (1528)'] },
  { q: 'Ce tableau montre le massacre de la Saint-Barthélemy (1572). Qui en sont les victimes ?', r: 'les protestants', f: ['les catholiques', 'les musulmans'], e: 'Le 24 août <strong>1572</strong>, des milliers de <strong>protestants</strong> sont massacrés à Paris : c\'est l\'un des pires épisodes des guerres de Religion.', doc: ['François Dubois - Le massacre de la Saint-Barthélemy - 729 -DUBOIS num4000 nr.jpg', 'Le massacre de la Saint-Barthélemy, par François Dubois'], n: 1 },
  { q: 'Laurent de Médicis, à Florence, est un exemple de…', r: 'prince de la Renaissance, mécène des artistes', f: ['roi absolu', 'moine copiste'], e: 'Les princes de la Renaissance, comme <strong>Laurent de Médicis</strong> ou François Ier, protègent les artistes.', doc: ['Portrait of Lorenzo de\' Medici, the Magnificent (1449–1492), by Giorgio Vasari - Uffizi Gallery.jpg', 'Laurent de Médicis, par Giorgio Vasari'], n: 1 },
  { q: 'En 1661, Louis XIV décide de gouverner seul. C\'est le début de…', r: 'la monarchie absolue', f: ['la République', 'la démocratie'], e: 'À la mort de Mazarin (1661), <strong>Louis XIV</strong> gouverne sans Premier ministre : la <strong>monarchie absolue</strong> s\'affirme.', n: 1 },
  { q: 'En 1453, Constantinople est prise par…', r: 'les Ottomans', f: ['les Mongols', 'les Vikings'], e: 'En <strong>1453</strong>, le sultan Mehmed II prend Constantinople : l\'Empire byzantin disparaît. La ville deviendra Istanbul.', n: 1 },
];
const H65_REPERES = [
  [-400000, 'la maîtrise du feu', 'vers 400 000 av. J.-C.'], [-300000, 'les plus anciens Homo sapiens connus (Maroc)', 'vers 300 000 av. J.-C.'], [-10000, 'le début du Néolithique au Proche-Orient', 'vers 10 000 av. J.-C.'],
  [-4000, 'l\'apparition de la roue', 'vers 4000 av. J.-C.'], [-3000, 'l\'écriture cunéiforme en Mésopotamie', 'vers 3000 av. J.-C.'], [-1250, 'le règne de Ramsès II', 'XIIIe siècle av. J.-C.'],
  [-750, 'les poèmes d\'Homère', 'VIIIe siècle av. J.-C.'], [-600, 'la fondation de Massalia', 'vers 600 av. J.-C.'], [-450, 'Athènes au temps de Périclès', 'Ve siècle av. J.-C.'],
  [-330, 'les conquêtes d\'Alexandre le Grand', '336-323 av. J.-C.'], [-52, 'le siège d\'Alésia'], [476, 'la fin de l\'Empire romain d\'Occident'], [622, 'l\'Hégire'], [800, 'le couronnement de Charlemagne'],
  [1095, 'l\'appel à la première croisade'], [1258, 'la prise de Bagdad par les Mongols'], [1453, 'la prise de Constantinople par les Ottomans'], [1492, 'Christophe Colomb en Amérique'],
  [1517, 'Luther lance la Réforme'], [1572, 'le massacre de la Saint-Barthélemy'], [1598, 'l\'édit de Nantes'], [1661, 'Louis XIV gouverne seul'],
];
GEN['65-prehist'] = genBanque(H65_PREHIST, 'Du Paléolithique au Néolithique');
GEN['65-orient'] = genBanque(H65_ORIENT, 'Proche-Orient et Égypte');
GEN['65-grecs'] = genBanque(H65_GRECS, 'Le monde grec');
GEN['65-celtes'] = genBanque(H65_CELTES, 'Les mondes celtes');
GEN['65-chretientes'] = genBanque(H65_CHRETIENTES, 'Chrétientés et islam');
GEN['65-feodal'] = genBanque(H65_FEODAL, 'L\'Occident féodal');
GEN['65-europe16'] = genBanque(H65_EUROPE16, 'L\'Europe des XVIe et XVIIe siècles');
GEN['65-antique'] = fabCartesAntiques;
GEN['65-frise'] = genFrise(H65_REPERES, { periodes: true, siecles: true });
exo('histoire', '65', 'prehist', '65-prehist', 'Du Paléolithique au Néolithique (6e)', 'Premiers humains et migrations, Néandertal et Homo sapiens, chasseurs-cueilleurs, domestication et sédentarisation.');
exo('histoire', '65', 'orient', '65-orient', 'Sociétés, États et dieux : Proche-Orient et Égypte (6e)', 'Cités-États de Mésopotamie, pharaons, scribes, écritures, temples, et la naissance du judaïsme.');
exo('histoire', '65', 'grecs', '65-grecs', 'Le monde grec (6e)', 'Les cités grecques, Homère, la démocratie athénienne, les sanctuaires et les Jeux, Alexandre.');
exo('histoire', '65', 'celtes', '65-celtes', 'Les mondes celtes (6e)', 'Celtes et Gaulois, oppidums et druides, les échanges avec la Méditerranée, Alésia et la romanisation.');
exo('histoire', '65', 'chretientes', '65-chretientes', 'Chrétientés et islam, VIe – XIIIe siècles (5e)', 'Byzance, l\'Europe carolingienne, la naissance de l\'islam, Bagdad.');
exo('histoire', '65', 'feodal', '65-feodal', 'Société, Église et pouvoir dans l\'Occident féodal (5e)', 'Seigneurs et vassaux, paysans, l\'essor des villes, l\'affirmation de l\'État royal.');
exo('histoire', '65', 'europe16', '65-europe16', 'Transformations de l\'Europe, XVIe – XVIIe siècles (5e)', 'Charles Quint et Soliman, l\'humanisme, les Réformes et les guerres de Religion, du prince de la Renaissance au roi absolu.');
exo('histoire', '65', 'antique', '65-antique', 'La carte du monde antique (6e)', 'Les cités, les mers et les fleuves de l\'Antiquité : Mésopotamie, Égypte, Grèce, Rome, Gaule.');
exo('histoire', '65', 'frise', '65-frise', 'La frise : périodes, siècles et dates', 'Pour chaque repère, retrouve la période, le siècle et la date, et remets les événements dans l\'ordre.');
finDePage('histoire', '65', 'sur l\'histoire en 6e et 5e');

/* ---------- GÉOGRAPHIE ---------- */
const G65_REPERER = [
  { q: 'Quelle est cette ligne imaginaire qui partage la Terre en deux hémisphères, nord et sud ?', r: 'l\'équateur', f: ['le méridien de Greenwich', 'le tropique du Cancer'], e: 'L\'<strong>équateur</strong> (latitude 0°) sépare l\'hémisphère Nord et l\'hémisphère Sud.', carte: 'monde|ligne:l\'équateur' },
  { q: 'Quelle est cette ligne, le méridien d\'origine ?', r: 'le méridien de Greenwich', f: ['l\'équateur', 'le cercle polaire arctique'], e: 'Le <strong>méridien de Greenwich</strong> (longitude 0°) passe près de Londres.', carte: 'monde|ligne:le méridien de Greenwich' },
  { q: 'Quelle est cette ligne, au nord de l\'équateur ?', r: 'le tropique du Cancer', f: ['le tropique du Capricorne', 'le cercle polaire antarctique'], e: 'Le <strong>tropique du Cancer</strong> (23° N) ; au sud, le <strong>tropique du Capricorne</strong> (23° S). Entre les deux : la zone intertropicale, chaude.', carte: 'monde|ligne:le tropique du Cancer' },
  { q: 'Quelle est cette ligne, au sud de l\'équateur ?', r: 'le tropique du Capricorne', f: ['le tropique du Cancer', 'l\'équateur'], e: 'Le <strong>tropique du Capricorne</strong> passe par l\'Australie, l\'Afrique australe et le Brésil.', carte: 'monde|ligne:le tropique du Capricorne', n: 1 },
  { q: 'Quelle est cette ligne, tout au nord ?', r: 'le cercle polaire arctique', f: ['le tropique du Cancer', 'le méridien de Greenwich'], e: 'Au-delà du <strong>cercle polaire arctique</strong>, le soleil ne se couche pas au moins un jour d\'été.', carte: 'monde|ligne:le cercle polaire arctique', n: 1 },
  { q: 'Sur la carte de Mercator, le Groenland paraît aussi grand que l\'Afrique. En réalité, l\'Afrique est…', r: 'environ quatorze fois plus grande', f: ['aussi grande', 'plus petite'], e: 'Toute carte <strong>déforme</strong> la Terre, qui est ronde. La projection de <strong>Mercator</strong> grossit les régions proches des pôles.' },
  { q: 'Une <strong>projection</strong>, c\'est…', r: 'une façon de représenter la Terre ronde sur une carte plate', f: ['un film au cinéma', 'une ligne imaginaire'], e: 'Mercator, Peters, Lambert, Equal Earth : chaque <strong>projection</strong> déforme quelque chose (les surfaces, les formes ou les distances). La carte de cette appli utilise <strong>Equal Earth</strong>, qui respecte les surfaces.', n: 1 },
  { q: 'Quel est le plus grand océan du monde ?', r: 'l\'océan Pacifique', f: ['l\'océan Atlantique', 'l\'océan Indien'], e: 'Le <strong>Pacifique</strong> couvre à lui seul près d\'un tiers de la surface de la Terre.', carte: 'monde|ocean:océan Pacifique' },
];
const G65_PEUPLEMENT = [
  { q: 'Les trois grands <strong>foyers de peuplement</strong> du monde sont…', r: 'l\'Asie de l\'Est, l\'Asie du Sud et l\'Europe', f: ['le Sahara, l\'Amazonie et l\'Antarctique', 'l\'Australie, le Canada et la Russie'], e: 'Ces trois <strong>foyers</strong> rassemblent plus de la moitié de l\'humanité. Les <strong>vides</strong> : déserts, forêts denses, hautes montagnes, régions polaires.' },
  { q: 'Le <strong>taux de natalité</strong> mesure…', r: 'le nombre de naissances pour 1 000 habitants en un an', f: ['le nombre de morts', 'le nombre d\'habitants par km²'], e: 'Le <strong>taux de natalité</strong> : naissances pour 1 000 habitants par an. Le <strong>taux de mortalité</strong> : décès pour 1 000 habitants par an.' },
  { q: 'Le <strong>solde naturel</strong>, c\'est…', r: 'la différence entre les naissances et les décès', f: ['la différence entre les arrivées et les départs', 'le nombre d\'enfants par femme'], e: 'Solde naturel = naissances − décès. Le <strong>solde migratoire</strong> = arrivées − départs.' },
  { q: 'L\'<strong>espérance de vie à la naissance</strong>, c\'est…', r: 'le nombre moyen d\'années qu\'un nouveau-né peut espérer vivre', f: ['l\'âge du plus vieil habitant', 'l\'âge moyen de la population'], e: 'L\'espérance de vie dépasse 80 ans en France, mais reste autour de 60 ans dans certains pays d\'Afrique.', n: 1 },
  { q: 'Dans quel pays la population augmente-t-elle très vite, avec beaucoup de naissances ?', r: 'le Nigeria', f: ['le Japon', 'l\'Allemagne'], e: 'Au <strong>Nigeria</strong>, la natalité est forte : la population est très jeune et augmente vite. Au Japon, elle vieillit et diminue.', carte: 'monde|pays:le Nigeria', n: 1 },
  { q: 'Quel est ce pays où la population vieillit et diminue ?', r: 'le Japon', f: ['le Nigeria', 'l\'Inde'], e: 'Au <strong>Japon</strong>, peu de naissances et une longue espérance de vie : la population <strong>vieillit</strong>.', carte: 'monde|pays:le Japon', n: 1 },
  { q: 'Quel est ce pays, le plus peuplé du monde depuis 2023 ?', r: 'l\'Inde', f: ['la Chine', 'les États-Unis'], e: 'L\'<strong>Inde</strong> a dépassé la Chine en 2023 : plus de 1,4 milliard d\'habitants chacune.', carte: 'monde|pays:l\'Inde' },
];
const G65_METROPOLE = [
  { q: 'Une <strong>métropole</strong>, c\'est…', r: 'une très grande ville qui concentre population, richesses et pouvoirs', f: ['un petit village', 'une ville sans habitants'], e: 'Une <strong>métropole</strong> attire les sièges d\'entreprises, les universités, les grands équipements (aéroport, bourse).' },
  { q: 'Des gratte-ciel de bureaux et de banques : c\'est…', r: 'un quartier d\'affaires', f: ['un bidonville', 'un centre historique'], e: 'Le <strong>quartier d\'affaires</strong> (Pudong à Shanghai, La Défense à Paris, Manhattan à New York) concentre les bureaux.' },
  { q: 'Des habitations construites sans autorisation, souvent sans eau courante ni égouts : c\'est…', r: 'un quartier d\'habitat informel', f: ['un quartier d\'affaires', 'un écoquartier'], e: 'L\'<strong>habitat informel</strong> (bidonvilles, favelas) abrite souvent les plus pauvres, dans les métropoles des pays émergents.' },
  { q: 'Quelle est cette métropole d\'Asie, l\'une des plus grandes du monde ?', r: 'Tokyo', f: ['Delhi', 'Shanghai'], e: '<strong>Tokyo</strong> (Japon) compte environ 37 millions d\'habitants avec son agglomération.', carte: 'monde|ville:Tokyo' },
  { q: 'Quelle est cette métropole d\'Inde ?', r: 'Delhi', f: ['Bombay', 'Dacca'], e: '<strong>Delhi</strong>, capitale de l\'Inde, est l\'une des plus grandes agglomérations du monde.', carte: 'monde|ville:Delhi', n: 1 },
  { q: 'Quelle est cette métropole d\'Amérique du Sud ?', r: 'São Paulo', f: ['Mexico', 'Buenos Aires'], e: '<strong>São Paulo</strong> (Brésil) est la plus grande métropole d\'Amérique du Sud.', carte: 'monde|ville:São Paulo', n: 1 },
  { q: 'Quelle est cette métropole d\'Amérique centrale ?', r: 'Mexico', f: ['Los Angeles', 'São Paulo'], e: '<strong>Mexico</strong> est l\'une des plus grandes métropoles du monde.', carte: 'monde|ville:Mexico', n: 1 },
  { q: 'Pourquoi les métropoles attirent-elles autant d\'habitants ?', r: 'pour les emplois, les études, les services', f: ['parce que la vie y est calme et bon marché', 'parce qu\'il n\'y a pas d\'embouteillages'], e: 'Les métropoles offrent des <strong>emplois</strong>, des universités, des hôpitaux, des loisirs ; mais aussi pollution, embouteillages, logements chers.' },
];
const G65_CONTRAINTES = [
  { q: 'Une <strong>contrainte naturelle</strong>, c\'est…', r: 'une difficulté imposée par la nature (froid, sécheresse, relief…)', f: ['une loi du gouvernement', 'un embouteillage'], e: 'Le froid, la sécheresse, la pente, l\'altitude, la forêt dense rendent la vie difficile : ce sont des <strong>contraintes naturelles</strong>.' },
  { q: 'Quel est ce désert chaud d\'Amérique du Sud, l\'un des plus secs du monde ?', r: 'le désert d\'Atacama', f: ['le Sahara', 'le désert de Gobi'], e: 'Le désert d\'<strong>Atacama</strong> (Chili) est le désert chaud le plus sec du monde.', carte: 'monde|zone:le désert d\'Atacama' },
  { q: 'Quel est ce désert d\'Asie ?', r: 'le désert de Gobi', f: ['le désert d\'Atacama', 'le Sahara'], e: 'Le désert de <strong>Gobi</strong> s\'étend en Mongolie et en Chine.', carte: 'monde|zone:le désert de Gobi', n: 1 },
  { q: 'Quelle est cette grande forêt tropicale ?', r: 'la forêt amazonienne', f: ['la forêt du bassin du Congo', 'la forêt d\'Indonésie'], e: 'Les trois grandes forêts tropicales : <strong>Amazonie</strong>, <strong>bassin du Congo</strong>, <strong>Indonésie</strong>.', carte: 'monde|zone:la forêt d\'Amazonie' },
  { q: 'Comment les sociétés s\'adaptent-elles à la haute montagne ?', r: 'cultures en terrasses, tunnels, téléphériques, stations de ski', f: ['en asséchant les océans', 'en abandonnant toute activité'], e: 'Les <strong>terrasses</strong> retiennent la terre, les <strong>tunnels</strong> traversent les montagnes ; le tourisme apporte des emplois.' },
  { q: 'Quelles sont ces montagnes, les plus hautes du monde ?', r: 'l\'Himalaya', f: ['les Alpes', 'les Andes'], e: 'L\'<strong>Himalaya</strong> porte l\'Everest (8 849 m).', carte: 'monde|zone:l\'Himalaya' },
  { q: 'Les Pays-Bas, dont une grande partie est sous le niveau de la mer, se protègent par…', r: 'des digues et des polders', f: ['des forêts', 'des volcans'], e: 'Les <strong>digues</strong> retiennent la mer ; les <strong>polders</strong> sont des terres gagnées sur la mer et asséchées.', n: 1 },
  { q: 'Quel delta, très peuplé, est menacé par la montée de la mer ?', r: 'le delta du Gange (Bangladesh)', f: ['le Sahara', 'les Alpes'], e: 'Le <strong>delta du Gange</strong> est l\'une des régions les plus peuplées et les plus menacées par la submersion marine.', doc: ['Ganges River Delta, Bangladesh, India.jpg', 'Le delta du Gange vu par un satellite de la NASA'], n: 1 },
];
const G65_RISQUES = [
  { q: 'Un <strong>aléa</strong>, c\'est…', r: 'un phénomène naturel ou humain qui peut se produire (séisme, cyclone, accident)', f: ['les dégâts causés', 'les personnes protégées'], e: '<strong>Aléa</strong> × <strong>vulnérabilité</strong> = <strong>risque</strong>. Un séisme dans un désert vide est un aléa, pas une catastrophe.' },
  { q: 'La <strong>vulnérabilité</strong>, c\'est…', r: 'la fragilité d\'une population face à un aléa', f: ['la force d\'un séisme', 'la vitesse du vent'], e: 'Plus une population est pauvre et mal protégée, plus elle est <strong>vulnérable</strong>.' },
  { q: 'Cette image satellite montre un cyclone qui a dévasté La Nouvelle-Orléans en 2005. C\'est…', r: 'l\'ouragan Katrina', f: ['un séisme', 'un tsunami'], e: 'L\'ouragan <strong>Katrina</strong> (2005) a inondé La Nouvelle-Orléans : même un pays riche peut être vulnérable.', doc: ['Katrina 2005-08-28 1702Z.jpg', 'L\'ouragan Katrina vu par satellite, le 28 août 2005'] },
  { q: 'Le dérèglement climatique rend plus fréquents…', r: 'les canicules, les sécheresses, les fortes pluies', f: ['les séismes', 'les éruptions volcaniques'], e: 'Le <strong>réchauffement</strong> aggrave les risques climatiques. Les séismes et les volcans, eux, ne dépendent pas du climat.' },
  { q: 'Un risque <strong>anthropique</strong> est un risque…', r: 'causé par les activités humaines', f: ['causé uniquement par la nature', 'qui n\'existe pas'], e: 'Accident d\'usine chimique, de centrale nucléaire (Tchernobyl, 1986 ; Fukushima, 2011) : risques <strong>anthropiques</strong>.', n: 1 },
  { q: 'Face à un même séisme, pourquoi un pays riche compte-t-il en général moins de morts qu\'un pays pauvre ?', r: 'grâce aux constructions antisismiques, à la prévention et aux secours', f: ['parce que la terre y tremble moins', 'par hasard'], e: 'Normes de construction, alertes, exercices, secours organisés : la <strong>prévention</strong> réduit la vulnérabilité.', n: 1 },
];
/* 5e */
const G65_DEMO = [
  { q: 'La population mondiale a dépassé 8 milliards en…', r: '2022', f: ['1950', '2000'], e: 'La population mondiale atteint <strong>8 milliards</strong> en novembre 2022 (2,5 milliards en 1950).' },
  { q: 'Le <strong>développement</strong>, c\'est…', r: 'l\'amélioration des conditions de vie d\'une population', f: ['l\'augmentation de la population', 'la construction de routes seulement'], e: 'On le mesure avec l\'<strong>IDH</strong> (indice de développement humain) : revenu, santé (espérance de vie), éducation.' },
  { q: 'L\'<strong>IDH</strong> prend en compte…', r: 'le revenu, l\'espérance de vie et l\'éducation', f: ['seulement la richesse', 'la superficie du pays'], e: 'L\'<strong>indice de développement humain</strong> combine trois critères : niveau de vie, santé, éducation.' },
  { q: 'Les pays où la croissance démographique est la plus forte se trouvent surtout…', r: 'en Afrique subsaharienne', f: ['en Europe', 'en Amérique du Nord'], e: 'L\'<strong>Afrique subsaharienne</strong> a la fécondité la plus forte : sa population pourrait doubler d\'ici 2050.' },
  { q: 'La <strong>transition démographique</strong>, c\'est…', r: 'le passage d\'une forte natalité et mortalité à une faible natalité et mortalité', f: ['une migration vers les villes', 'une guerre'], e: 'D\'abord la mortalité baisse (progrès de la médecine), puis la natalité : la population augmente vite entre les deux.', n: 1 },
  { q: 'La favela de Rocinha, à Rio, montre…', r: 'la pauvreté au cœur d\'une grande métropole', f: ['un quartier d\'affaires', 'un village de campagne'], e: 'Les <strong>inégalités</strong> existent entre pays, mais aussi à l\'intérieur d\'une même ville.', doc: ['Favela Rocinha.jpg', 'La favela de Rocinha, à Rio de Janeiro'], n: 1 },
];
const G65_RESSOURCES = [
  { q: 'Une énergie <strong>renouvelable</strong>, c\'est…', r: 'une énergie qui ne s\'épuise pas (soleil, vent, eau)', f: ['le pétrole', 'le charbon'], e: 'Soleil, vent, eau, bois, géothermie : <strong>renouvelables</strong>. Pétrole, gaz, charbon, uranium : <strong>non renouvelables</strong> (ils s\'épuisent).' },
  { q: 'Les énergies fossiles (charbon, pétrole, gaz) posent problème car…', r: 'elles s\'épuisent et émettent des gaz à effet de serre', f: ['elles sont inépuisables', 'elles ne servent à rien'], e: 'Brûler du charbon, du pétrole, du gaz rejette du <strong>CO₂</strong>, qui réchauffe le climat.' },
  { q: 'L\'<strong>accès à l\'eau</strong> est difficile surtout…', r: 'dans les régions sèches et les pays pauvres', f: ['en Europe du Nord', 'partout de la même façon'], e: 'Le <strong>stress hydrique</strong> touche les régions arides (Sahel, Moyen-Orient) et les pays qui n\'ont pas les moyens d\'équiper.' },
  { q: 'Pour nourrir une humanité en croissance, on peut…', r: 'produire plus et mieux, réduire le gaspillage', f: ['supprimer l\'agriculture', 'arrêter de manger'], e: 'Augmenter les rendements, développer une agriculture durable, réduire le <strong>gaspillage</strong> (environ un tiers de la nourriture produite est perdu).' },
  { q: 'Le <strong>développement durable</strong>, c\'est…', r: 'répondre aux besoins d\'aujourd\'hui sans compromettre ceux des générations futures', f: ['produire toujours plus sans limite', 'interdire toute industrie'], e: 'Le <strong>développement durable</strong> concilie économie, société et environnement.', n: 1 },
  { q: 'L\'<strong>irrigation</strong>, c\'est…', r: 'apporter de l\'eau aux cultures par des canaux ou des tuyaux', f: ['drainer un marais', 'construire une digue'], e: 'L\'<strong>irrigation</strong> permet de cultiver en région sèche, mais consomme beaucoup d\'eau.', n: 1 },
];
const G65_CLIMAT = [
  { q: 'Le changement climatique actuel est surtout causé par…', r: 'les gaz à effet de serre émis par les activités humaines', f: ['le Soleil qui s\'éteint', 'les séismes'], e: 'Les rejets de <strong>CO₂</strong> et de méthane (énergies fossiles, déforestation, élevage) renforcent l\'<strong>effet de serre</strong>.' },
  { q: 'Une conséquence du réchauffement climatique est…', r: 'la fonte des glaciers et la montée du niveau des mers', f: ['la baisse du niveau des mers', 'des hivers de plus en plus froids partout'], e: 'Les glaciers et les calottes fondent, l\'eau se dilate en se réchauffant : le <strong>niveau des mers monte</strong>.', doc: ['Thwaites Glacier.jpg', 'Le glacier Thwaites, en Antarctique, vu par la NASA'] },
  { q: 'Une usine qui fabrique ou stocke des produits dangereux présente un risque…', r: 'industriel', f: ['naturel', 'climatique'], e: 'Exemple : l\'explosion de l\'usine AZF à Toulouse (2001). On classe ces sites « <strong>Seveso</strong> » et on les surveille.' },
  { q: 'Pour limiter le réchauffement, on peut…', r: 'économiser l\'énergie et développer les énergies renouvelables', f: ['brûler plus de charbon', 'couper les forêts'], e: 'C\'est l\'<strong>atténuation</strong> ; l\'<strong>adaptation</strong>, c\'est se préparer aux effets (digues, végétaliser les villes).' },
  { q: 'L\'accord de Paris (2015) vise à…', r: 'limiter le réchauffement bien en dessous de 2 °C', f: ['interdire les voitures', 'supprimer les frontières'], e: 'Lors de la COP21 à Paris, presque tous les pays se sont engagés à limiter le réchauffement.', n: 1 },
  { q: 'La centrale de Fukushima (Japon) a été frappée en 2011 par…', r: 'un tsunami provoqué par un séisme', f: ['un ouragan', 'une sécheresse'], e: 'En 2011, un séisme puis un <strong>tsunami</strong> ont provoqué un accident nucléaire : un aléa naturel déclenche un risque technologique.', n: 1 },
];
const G65_CARTES_IDS = {
  lignes: ['monde|ligne:l\'équateur', 'monde|ligne:le tropique du Cancer', 'monde|ligne:le tropique du Capricorne', 'monde|ligne:le cercle polaire arctique', 'monde|ligne:le cercle polaire antarctique', 'monde|ligne:le méridien de Greenwich'],
  milieux: ['monde|zone:le Sahara', 'monde|zone:le désert de Gobi', 'monde|zone:le désert d\'Atacama', 'monde|zone:la forêt d\'Amazonie', 'monde|zone:la forêt du bassin du Congo', 'monde|zone:la forêt d\'Indonésie', 'monde|zone:l\'Himalaya', 'monde|zone:les Andes', 'monde|zone:les Alpes', 'monde|zone:les Rocheuses', 'monde|zone:l\'Atlas'],
  antique: ['antique|ville:Rome', 'antique|ville:Athènes', 'antique|ville:Alexandrie', 'antique|ville:Babylone', 'antique|ville:Ur', 'antique|ville:Memphis', 'antique|ville:Thèbes', 'antique|ville:Jérusalem', 'antique|ville:Massalia', 'antique|ville:Carthage', 'antique|ville:Byzance', 'antique|ville:Alésia'],
  mers: ['antique|mer:la mer Méditerranée', 'antique|mer:la mer Égée', 'antique|mer:la mer Noire', 'antique|mer:la mer Rouge', 'antique|mer:le golfe Persique'],
  fleuves: ['antique|fleuve:le Nil', 'antique|fleuve:le Tigre', 'antique|fleuve:l\'Euphrate', 'antique|fleuve:le Tibre', 'antique|fleuve:le Rhône', 'antique|fleuve:le Danube'],
};
function fabCartes65() {
  const t = pick(['lignes', 'continents', 'oceans', 'milieux', 'milieux']);
  if (t === 'lignes') return qCarte(G65_CARTES_IDS.lignes, 'Quelle est cette ligne imaginaire ?', 'Se repérer sur la Terre', (n) => `C'est <strong>${n}</strong>.`);
  if (t === 'continents') return qCarte(CE_CARTES_IDS.continents, 'Quel est ce continent ?', 'Les continents', (n) => `C'est l'<strong>${n}</strong>.`);
  if (t === 'oceans') return qCarte(CE_CARTES_IDS.oceans, 'Quel est cet océan ?', 'Les océans', (n) => `C'est l'<strong>${n}</strong>.`);
  return qCarte(G65_CARTES_IDS.milieux, 'Quel est ce milieu ?', 'Les milieux à fortes contraintes', (n) => `C'est <strong>${n}</strong>.`);
}
function fabCartesAntiques() {
  const t = pick(['antique', 'antique', 'mers', 'fleuves']);
  const fond = ['antique|fleuve:le Nil', 'antique|fleuve:le Tigre', 'antique|fleuve:l\'Euphrate'];
  if (t === 'antique') return qCarte(G65_CARTES_IDS.antique, 'Quelle est cette cité de l\'Antiquité ?', 'Les lieux de l\'Antiquité', (n) => `C'est <strong>${n}</strong>.`, { fleuvesFond: fond });
  if (t === 'mers') return qCarte(G65_CARTES_IDS.mers, 'Quelle est cette mer ?', 'Les mers de l\'Antiquité', (n) => `C'est <strong>${n}</strong>.`);
  return qCarte(G65_CARTES_IDS.fleuves, 'Quel est ce fleuve ?', 'Les fleuves de l\'Antiquité', (n) => `C'est <strong>${n}</strong>.`);
}
GEN['65-reperer'] = genBanque(G65_REPERER, 'Se repérer sur la Terre');
GEN['65-peuplement'] = genBanque(G65_PEUPLEMENT, 'Le peuplement de la Terre');
GEN['65-metropole'] = genBanque(G65_METROPOLE, 'Habiter une métropole');
GEN['65-contraintes'] = genBanque(G65_CONTRAINTES, 'Les contraintes naturelles');
GEN['65-risques'] = genBanque(G65_RISQUES, 'Les risques');
GEN['65-demo'] = genBanque(G65_DEMO, 'Démographie et développement');
GEN['65-ressources'] = genBanque(G65_RESSOURCES, 'Les ressources');
GEN['65-climat'] = genBanque(G65_CLIMAT, 'Le changement global');
GEN['65-cartes'] = fabCartes65;
exo('geo', '65', 'reperer', '65-reperer', 'Je me repère à la surface de la Terre (6e)', 'Continents et océans, équateur, tropiques, cercles polaires, méridien de Greenwich ; les projections et leurs déformations.');
exo('geo', '65', 'peuplement', '65-peuplement', 'Le peuplement de la Terre (6e)', 'Foyers de peuplement et vides, natalité, mortalité, solde naturel et migratoire, espérance de vie.');
exo('geo', '65', 'metropole', '65-metropole', 'Habiter une métropole (6e)', 'Fonctions et habitants des métropoles, quartier d\'affaires, habitat informel, centre historique ; les plus grandes métropoles du monde.');
exo('geo', '65', 'contraintes', '65-contraintes', 'Habiter un espace à fortes contraintes (6e)', 'Déserts chauds et froids, forêts tropicales, hautes montagnes, littoraux menacés par la mer : comment s\'adapter ?');
exo('geo', '65', 'risques', '65-risques', 'Habiter un espace exposé aux risques (6e)', 'Aléa, vulnérabilité, risque ; risques naturels et anthropiques ; prévention dans les pays riches et pauvres.');
exo('geo', '65', 'demo', '65-demo', 'La question démographique et l\'inégal développement (5e)', 'La croissance de la population mondiale, l\'IDH, richesse et pauvreté dans le monde.');
exo('geo', '65', 'ressources', '65-ressources', 'Des ressources limitées à gérer (5e)', 'L\'énergie, l\'eau, l\'alimentation ; renouvelable ou non ; le développement durable.');
exo('geo', '65', 'climat', '65-climat', 'Le changement global et les risques (5e)', 'Effet de serre, réchauffement et ses effets, risques industriels et technologiques, adaptation.');
exo('geo', '65', 'cartes', '65-cartes', 'Les cartes muettes du monde', 'Lignes imaginaires, continents, océans, déserts, forêts et montagnes.');
finDePage('geo', '65', 'sur la géographie en 6e et 5e');
/* ============================================================
   4e – 3e · HISTOIRE ET GÉOGRAPHIE (programme du cycle 4 en vigueur)
   n: 1 = plutôt 3e ou plus difficile
   ============================================================ */

/* ---------- HISTOIRE, 4e ---------- */
const H43_XVIII = [
  { q: 'Au XVIIIe siècle, les grands ports français comme Bordeaux et Nantes s\'enrichissent grâce…', r: 'au commerce colonial et à la traite négrière', f: ['à la pêche à la morue seulement', 'au tourisme'], e: 'Les <strong>bourgeoisies marchandes</strong> de Bordeaux, Nantes, La Rochelle s\'enrichissent par le commerce du sucre, du café… et par la <strong>traite</strong>.', doc: ['Vernet-port-Bordeaux.jpg', 'Le port de Bordeaux, peint par Claude Joseph Vernet (1759)'] },
  { q: 'Ce plan du navire négrier <em>Brookes</em> (1788) a été diffusé par les abolitionnistes pour…', r: 'dénoncer les conditions inhumaines de la traite', f: ['vanter la rapidité du navire', 'recruter des marins'], e: 'Plus de 450 captifs entassés : ce plan est devenu une arme des <strong>abolitionnistes</strong> britanniques.', doc: ['Brookes slave ship, British Library (cropped).jpg', 'Plan du navire négrier Brookes, 1788'] },
  { q: 'Quel philosophe des Lumières défend la séparation des pouvoirs dans <em>De l\'esprit des lois</em> (1748) ?', r: 'Montesquieu', f: ['Voltaire', 'Rousseau'], e: '<strong>Montesquieu</strong> veut séparer les pouvoirs législatif, exécutif et judiciaire pour éviter le despotisme.', doc: ['Montesquieu 1.png', 'Portrait de Montesquieu'] },
  { q: 'Les idées des Lumières se diffusent notamment dans…', r: 'les salons, les cafés et l\'Encyclopédie', f: ['les tranchées', 'les usines'], e: 'Dans les <strong>salons</strong> (comme celui de Madame Geoffrin), les cafés, les académies, on discute des idées nouvelles.', doc: ['Anicet-Charles-Gabriel Lemonnier - In the Salon of Madame Geoffrin in 1755 - WGA12652.jpg', 'Le salon de Madame Geoffrin en 1755, par Lemonnier'] },
  { q: 'Le 4 juillet 1776, les treize colonies anglaises d\'Amérique…', r: 'proclament leur indépendance', f: ['deviennent françaises', 'abolissent l\'esclavage'], e: 'La <strong>déclaration d\'indépendance</strong> des États-Unis (1776) inspire les révolutionnaires français.' },
  { q: 'Le 21 septembre 1792…', r: 'la monarchie est abolie : la Ire République commence', f: ['Napoléon devient empereur', 'Louis XVI est sacré'], e: 'La Convention abolit la royauté ; Louis XVI est guillotiné en janvier 1793.' },
  { q: 'Le 18 brumaire an VIII (novembre 1799), Bonaparte…', r: 'prend le pouvoir par un coup d\'État', f: ['est battu à Waterloo', 'abolit l\'esclavage'], e: 'Par le coup d\'État du <strong>18 Brumaire</strong>, Bonaparte devient Premier consul ; il se fait sacrer empereur en 1804.', n: 1 },
  { q: 'Quelle bataille, en 1815, marque la fin de l\'Empire de Napoléon ?', r: 'Waterloo', f: ['Austerlitz', 'Verdun'], e: 'Vaincu à <strong>Waterloo</strong> (juin 1815), Napoléon est exilé à Sainte-Hélène.', n: 1 },
  { q: 'Le Code civil (1804), les préfets, le baccalauréat… Napoléon…', r: 'consolide certains acquis de la Révolution dans un régime autoritaire', f: ['rétablit tous les privilèges', 'crée une démocratie parlementaire'], e: 'Égalité devant la loi, propriété : Napoléon garde des acquis de 1789, mais supprime les libertés politiques.', n: 1 },
];
const H43_XIX = [
  { q: 'La révolution industrielle commence à la fin du XVIIIe siècle en…', r: 'Grande-Bretagne', f: ['Russie', 'Italie'], e: 'Charbon, machine à vapeur, textile : la <strong>Grande-Bretagne</strong> est le premier pays industriel.', doc: ['Philipp Jakob Loutherbourg d. J. 002.jpg', 'Coalbrookdale la nuit, par Loutherbourg (1801)'] },
  { q: 'Au XIXe siècle, les ouvriers s\'organisent en…', r: 'syndicats', f: ['seigneuries', 'cités-États'], e: 'Les <strong>syndicats</strong> défendent les ouvriers : salaires, durée du travail, sécurité.' },
  { q: 'La conférence de Berlin (1884-1885) organise…', r: 'le partage de l\'Afrique entre puissances européennes', f: ['l\'abolition de l\'esclavage', 'la paix entre la France et l\'Allemagne'], e: 'Les puissances européennes se fixent des règles pour se partager l\'<strong>Afrique</strong>.', doc: ['Cartoon depicting Leopold 2 and other emperial powers at Berlin conference 1884.jpg', 'Caricature de la conférence de Berlin (1884)'] },
  { q: 'Dans les colonies, les « indigènes »…', r: 'n\'ont pas les mêmes droits que les colons', f: ['sont tous citoyens français', 'votent les lois à Paris'], e: 'La <strong>société coloniale</strong> est inégale : les colonisés sont soumis au code de l\'indigénat (travail forcé, impôts).' },
  { q: 'La colonisation est justifiée à l\'époque par l\'idée d\'une « mission civilisatrice ». Aujourd\'hui, l\'historien y voit…', r: 'une domination fondée sur la violence et l\'inégalité', f: ['une aide désintéressée', 'un simple voyage'], e: 'Conquêtes militaires, exploitation des ressources, inégalités : la colonisation est une <strong>domination</strong>.', n: 1 },
  { q: 'Le <strong>prolétariat</strong>, c\'est…', r: 'l\'ensemble des ouvriers qui ne possèdent que leur force de travail', f: ['les propriétaires d\'usines', 'les nobles'], e: 'Karl Marx oppose le <strong>prolétariat</strong> (ouvriers) à la <strong>bourgeoisie</strong> (propriétaires).', n: 1 },
  { q: 'Le <strong>Petit Journal</strong>, journal populaire bon marché, montre que…', r: 'la presse devient un média de masse', f: ['personne ne lit au XIXe siècle', 'les journaux sont interdits'], e: 'Avec l\'école et les progrès de l\'imprimerie, la <strong>presse</strong> touche des millions de lecteurs à la fin du XIXe siècle.', n: 1 },
];
const H43_FRANCE19 = [
  { q: 'En 1830, les « Trois Glorieuses »…', r: 'renversent le roi Charles X', f: ['proclament l\'Empire', 'donnent le vote aux femmes'], e: 'Delacroix a peint <em>La Liberté guidant le peuple</em> en souvenir des <strong>Trois Glorieuses</strong> (juillet 1830).', doc: ['Eugène Delacroix - La liberté guidant le peuple.jpg', 'La Liberté guidant le peuple, par Eugène Delacroix (1830)'] },
  { q: 'En 1848, la France adopte…', r: 'le suffrage universel masculin', f: ['le suffrage universel des hommes et des femmes', 'le suffrage censitaire'], e: 'En 1848, tous les hommes de plus de 21 ans votent. Avant, seuls les plus riches votaient (<strong>suffrage censitaire</strong>).', doc: ['Suffrage universel, G.33080.jpg', 'Le suffrage universel, estampe de 1848'] },
  { q: 'La IIIe République est proclamée le…', r: '4 septembre 1870', f: ['14 juillet 1789', '2 décembre 1851'], e: 'Après la défaite de Napoléon III face à la Prusse, la <strong>République</strong> est proclamée le 4 septembre 1870.' },
  { q: 'La Commune de Paris (1871) est…', r: 'une insurrection parisienne écrasée par le gouvernement', f: ['une fête nationale', 'une loi sur l\'école'], e: 'Au printemps 1871, Paris se soulève ; la <strong>Commune</strong> est écrasée pendant la « Semaine sanglante » (mai 1871).', n: 1 },
  { q: 'L\'affaire Dreyfus (1894-1906) divise la France. Dreyfus était…', r: 'un officier juif accusé à tort de trahison', f: ['un roi déchu', 'un savant'], e: 'Le capitaine <strong>Dreyfus</strong>, innocent, est condamné ; Zola publie « J\'accuse… ! » en 1898. Dreyfus est réhabilité en 1906.', doc: ['L\'aurore. Deuxième année. Numéro 87. Jeudi 13 janvier 1898. J\'accuse. Paris Musées 20231001210027.jpg', '« J\'accuse… ! » d\'Émile Zola, L\'Aurore, 13 janvier 1898'] },
  { q: 'Hubertine Auclert se bat, à la fin du XIXe siècle, pour…', r: 'le droit de vote des femmes', f: ['le retour du roi', 'la colonisation'], e: '<strong>Hubertine Auclert</strong> est une figure du féminisme : elle réclame les droits politiques des femmes.', doc: ['Hubertine Auclert 1910.jpg', 'Hubertine Auclert en 1910'], n: 1 },
  { q: 'Quelles sont les grandes lois républicaines des années 1880 ?', r: 'liberté de la presse, liberté syndicale, école gratuite, laïque et obligatoire', f: ['rétablissement de l\'esclavage', 'suppression du suffrage universel'], e: 'Liberté de la <strong>presse</strong> (1881), de réunion, <strong>école</strong> (1881-1882), liberté <strong>syndicale</strong> (1884) : la République s\'enracine.', n: 1 },
  { q: 'La loi de 1905 garantit…', r: 'la liberté de conscience et la séparation des Églises et de l\'État', f: ['le vote des femmes', 'la gratuité des transports'], e: 'La loi du 9 décembre 1905 fonde la <strong>laïcité</strong> : l\'État ne reconnaît ni ne finance aucun culte.', n: 1 },
];
/* ---------- HISTOIRE, 3e ---------- */
const H43_GUERRES = [
  { q: 'Une guerre <strong>totale</strong>, c\'est une guerre qui…', r: 'mobilise toutes les ressources d\'un pays : soldats, civils, économie', f: ['ne dure qu\'une journée', 'n\'implique que des soldats professionnels'], e: 'Dans une <strong>guerre totale</strong>, toute la société est engagée : usines, femmes, propagande, et les civils deviennent des cibles.' },
  { q: 'La bataille de Verdun (1916) est symbole de…', r: 'la violence de masse et de l\'enlisement de la guerre', f: ['la victoire rapide de 1914', 'la Seconde Guerre mondiale'], e: 'À <strong>Verdun</strong>, en 1916, environ 300 000 soldats français et allemands meurent en dix mois.', doc: ['Bataille de Verdun 1916.jpg', 'Soldats français à Verdun, 1916'] },
  { q: 'En 1915, l\'Empire ottoman commet contre les Arméniens…', r: 'un génocide', f: ['une alliance', 'une réforme agraire'], e: 'Le <strong>génocide des Arméniens</strong> (1915-1916) fait plus d\'un million de morts.' },
  { q: 'En Russie, en 1917, les révolutions mènent au pouvoir…', r: 'les bolcheviks de Lénine', f: ['le tsar Nicolas II', 'Hitler'], e: 'En octobre 1917, <strong>Lénine</strong> et les bolcheviks prennent le pouvoir : naît le premier État communiste, l\'URSS (1922).' },
  { q: 'Un régime <strong>totalitaire</strong> cherche à…', r: 'contrôler toute la société et embrigader les individus', f: ['garantir les libertés', 'organiser des élections libres'], e: 'Parti unique, culte du chef, propagande, terreur : l\'URSS de <strong>Staline</strong> et l\'Allemagne de <strong>Hitler</strong> sont totalitaires.', doc: ['1934 Nuremberg rally (cropped).jpg', 'Le congrès du parti nazi à Nuremberg, 1934'] },
  { q: 'La crise de 1929 commence par…', r: 'le krach de la Bourse de New York', f: ['la prise de la Bastille', 'la chute du mur de Berlin'], e: 'Le <strong>krach</strong> d\'octobre 1929 à Wall Street déclenche une grave crise mondiale : chômage, misère.', doc: ['Crowd outside nyse.jpg', 'La foule devant la Bourse de New York en octobre 1929'] },
  { q: 'Hitler devient chancelier en Allemagne en…', r: '1933', f: ['1918', '1945'], e: 'Nommé <strong>chancelier</strong> en janvier 1933, Hitler installe en quelques mois une dictature.' },
  { q: 'En 1936, le Front populaire obtient en France…', r: 'les congés payés et la semaine de 40 heures', f: ['le vote des femmes', 'l\'école obligatoire'], e: 'Après de grandes grèves, le gouvernement de Léon Blum accorde deux semaines de <strong>congés payés</strong> et la semaine de <strong>40 heures</strong>.', doc: ['Front populaire - Robert Capa, photogr. - btv1b2400004g (01 of 42).jpg', 'Le Front populaire photographié par Robert Capa, 1936'], n: 1 },
  { q: 'La Shoah, c\'est…', r: 'l\'extermination d\'environ six millions de Juifs d\'Europe par les nazis', f: ['une bataille de 1944', 'une loi de Vichy sur le travail'], e: 'Les nazis ont assassiné environ <strong>six millions de Juifs</strong>, dans les ghettos, par les fusillades, dans les centres de mise à mort comme Auschwitz-Birkenau.', doc: ['Selection on the ramp at Auschwitz-Birkenau, 1944 (Auschwitz Album) 1b.jpg', 'La « sélection » à l\'arrivée à Auschwitz-Birkenau, 1944 (Album d\'Auschwitz)'] },
  { q: 'Les bombes atomiques lancées sur Hiroshima et Nagasaki en août 1945…', r: 'entraînent la capitulation du Japon', f: ['déclenchent la guerre', 'sont lancées sur l\'Allemagne'], e: 'Les 6 et 9 août 1945, deux bombes atomiques détruisent <strong>Hiroshima</strong> et <strong>Nagasaki</strong> ; le Japon capitule le 2 septembre.', doc: ['Atomic cloud over Hiroshima.jpg', 'Le champignon atomique au-dessus d\'Hiroshima, 6 août 1945'], n: 1 },
  { q: 'Le régime de Vichy, dirigé par le maréchal Pétain…', r: 'met fin à la République et collabore avec l\'Allemagne', f: ['organise la Résistance', 'libère Paris en 1944'], e: 'L\'« État français » de <strong>Vichy</strong> (1940-1944) supprime la République, adopte des lois antisémites, collabore avec l\'occupant.', n: 1 },
  { q: 'Le Conseil national de la Résistance (CNR), créé en 1943 par Jean Moulin…', r: 'unifie la Résistance et prépare l\'après-guerre', f: ['dirige le régime de Vichy', 'signe l\'armistice de 1940'], e: 'Le <strong>CNR</strong> rassemble les mouvements, partis et syndicats ; son programme inspire la Sécurité sociale (1945).', n: 1 },
];
const H43_MONDE45 = [
  { q: 'La conférence de Yalta (février 1945) réunit…', r: 'Roosevelt, Churchill et Staline', f: ['de Gaulle, Hitler et Mussolini', 'Kennedy, Khrouchtchev et Castro'], e: 'À <strong>Yalta</strong>, les trois Grands préparent l\'après-guerre.', doc: ['Yalta summit 1945 with Churchill, Roosevelt, Stalin.jpg', 'Churchill, Roosevelt et Staline à Yalta, février 1945'] },
  { q: 'La <strong>guerre froide</strong> oppose…', r: 'les États-Unis et l\'URSS', f: ['la France et l\'Allemagne', 'le Japon et la Chine'], e: 'De 1947 à 1991, deux blocs s\'affrontent sans guerre directe : le bloc de l\'Ouest (États-Unis, capitalisme, démocratie) et le bloc de l\'Est (URSS, communisme).' },
  { q: 'Le mur de Berlin a été construit en 1961 et détruit en…', r: '1989', f: ['1945', '2001'], e: 'Le <strong>9 novembre 1989</strong>, le mur de Berlin tombe ; l\'Allemagne est réunifiée en 1990, l\'URSS disparaît en 1991.' },
  { q: 'La <strong>décolonisation</strong>, c\'est…', r: 'l\'accès à l\'indépendance des peuples colonisés', f: ['la conquête de nouvelles colonies', 'la construction européenne'], e: 'L\'Inde (1947), l\'Afrique (années 1960), l\'Algérie (1962, après une longue guerre) deviennent indépendantes.' },
  { q: 'Gandhi a mené la lutte pour l\'indépendance de l\'Inde par…', r: 'la non-violence', f: ['la guerre totale', 'le terrorisme'], e: '<strong>Gandhi</strong> prône la désobéissance civile non violente (marche du sel, 1930). L\'Inde est indépendante en 1947.', doc: ['Marche sel.jpg', 'Gandhi pendant la marche du sel, 1930'] },
  { q: 'L\'Algérie devient indépendante en…', r: '1962', f: ['1945', '1830'], e: 'Après une guerre de 1954 à 1962, les accords d\'Évian ouvrent la voie à l\'<strong>indépendance de l\'Algérie</strong> (juillet 1962).' },
  { q: 'Ce document montre Reagan et Gorbatchev signant un traité en 1987. Il illustre…', r: 'le rapprochement entre les deux blocs à la fin de la guerre froide', f: ['le début de la guerre froide', 'la crise de 1929'], e: 'Le traité de 1987 supprime des missiles nucléaires : la tension Est-Ouest retombe.', doc: ['Reagan and Gorbachev signing.jpg', 'Reagan et Gorbatchev signent le traité sur les forces nucléaires, 1987'], n: 1 },
  { q: 'Le 11 septembre 2001…', r: 'des attentats terroristes frappent les États-Unis', f: ['le mur de Berlin tombe', 'l\'euro est créé'], e: 'Les attentats d\'<strong>Al-Qaïda</strong> à New York et Washington font près de 3 000 morts.', n: 1 },
  { q: 'Qui prononce la déclaration du 9 mai 1950, acte fondateur de la construction européenne ?', r: 'Robert Schuman', f: ['Charles de Gaulle', 'Winston Churchill'], e: '<strong>Robert Schuman</strong> propose de mettre en commun le charbon et l\'acier : la CECA naît en 1951.', n: 1 },
];
const H43_REPUBLIQUE = [
  { q: 'Les femmes votent pour la première fois en France en…', r: '1945', f: ['1848', '1968'], e: 'Accordé par l\'ordonnance de 1944, le droit de vote des femmes s\'exerce pour la première fois aux municipales d\'avril <strong>1945</strong>.' },
  { q: 'La Sécurité sociale est créée en…', r: '1945', f: ['1905', '1981'], e: 'Inspirée du programme du CNR, la <strong>Sécurité sociale</strong> (1945) protège contre la maladie, la vieillesse, les accidents du travail.' },
  { q: 'La IVe République (1946-1958) est un régime…', r: 'parlementaire, aux gouvernements instables', f: ['présidentiel très fort', 'monarchique'], e: 'Sous la IVe République, les gouvernements changent souvent ; la guerre d\'Algérie la fait tomber en 1958.' },
  { q: 'La Constitution de la Ve République (1958) renforce le pouvoir…', r: 'du président de la République', f: ['du roi', 'des préfets'], e: 'La <strong>Ve République</strong> donne un rôle central au <strong>président</strong>, élu au suffrage universel direct depuis 1962.' },
  { q: 'En 1981, l\'élection de François Mitterrand est la première…', r: 'alternance : la gauche arrive au pouvoir sous la Ve République', f: ['élection d\'une femme présidente', 'élection au suffrage universel'], e: 'L\'<strong>alternance</strong> : le pouvoir passe d\'un camp politique à l\'autre, pacifiquement.' },
  { q: 'Une <strong>cohabitation</strong>, c\'est quand…', r: 'le président et le Premier ministre sont de camps opposés', f: ['deux présidents gouvernent ensemble', 'le Parlement est supprimé'], e: 'Première cohabitation en <strong>1986</strong> : le président Mitterrand (gauche) nomme Jacques Chirac (droite) Premier ministre.', n: 1 },
  { q: 'La loi Veil (1975), défendue par Simone Veil…', r: 'autorise l\'interruption volontaire de grossesse', f: ['crée l\'euro', 'abolit la peine de mort'], e: 'Ministre de la Santé, <strong>Simone Veil</strong> fait voter la loi sur l\'<strong>IVG</strong> en 1975.', n: 1 },
  { q: 'La peine de mort est abolie en France en…', r: '1981', f: ['1789', '1945'], e: 'Défendue par le garde des Sceaux Robert Badinter, l\'<strong>abolition de la peine de mort</strong> est votée en 1981.', n: 1 },
];
const H43_REPERES = [
  [1751, 'le premier volume de l\'Encyclopédie'], [1776, 'la déclaration d\'indépendance des États-Unis'], [1789, 'la Révolution française'], [1792, 'la proclamation de la Ire République'],
  [1799, 'le coup d\'État de Bonaparte'], [1804, 'Napoléon empereur'], [1815, 'la bataille de Waterloo'], [1830, 'les Trois Glorieuses'], [1848, 'le suffrage universel masculin et l\'abolition de l\'esclavage'],
  [1870, 'la proclamation de la IIIe République'], [1871, 'la Commune de Paris'], [1885, 'la conférence de Berlin', '1884-1885'], [1898, '« J\'accuse… ! » de Zola'], [1905, 'la loi de séparation des Églises et de l\'État'],
  [1914, 'le début de la Première Guerre mondiale'], [1916, 'la bataille de Verdun'], [1917, 'la révolution bolchevique en Russie'], [1918, 'l\'armistice', '11 novembre 1918'], [1929, 'le krach de Wall Street'],
  [1933, 'Hitler devient chancelier'], [1936, 'le Front populaire'], [1939, 'le début de la Seconde Guerre mondiale'], [1940, 'l\'appel du 18 juin', '18 juin 1940'], [1944, 'le débarquement en Normandie', '6 juin 1944'],
  [1945, 'la capitulation de l\'Allemagne', '8 mai 1945'], [1947, 'l\'indépendance de l\'Inde'], [1957, 'le traité de Rome'], [1958, 'la naissance de la Ve République'], [1961, 'la construction du mur de Berlin'],
  [1962, 'l\'indépendance de l\'Algérie'], [1981, 'l\'alternance : Mitterrand président'], [1989, 'la chute du mur de Berlin'], [1991, 'la disparition de l\'URSS'], [1992, 'le traité de Maastricht'], [2001, 'les attentats du 11 septembre'],
];
GEN['43-xviii'] = genBanque(H43_XVIII, 'Le XVIIIe siècle');
GEN['43-xix'] = genBanque(H43_XIX, 'L\'Europe et le monde au XIXe siècle');
GEN['43-france19'] = genBanque(H43_FRANCE19, 'La France au XIXe siècle');
GEN['43-guerres'] = genBanque(H43_GUERRES, 'Les guerres totales');
GEN['43-monde45'] = genBanque(H43_MONDE45, 'Le monde depuis 1945');
GEN['43-republique'] = genBanque(H43_REPUBLIQUE, 'Une République repensée');
GEN['43-frise'] = genFrise(H43_REPERES, { siecles: true });
exo('histoire', '43', 'xviii', '43-xviii', 'Le XVIIIe siècle : expansions, Lumières et révolutions (4e)', 'Bourgeoisies marchandes et traite, l\'Europe des Lumières, la Révolution française et l\'Empire.');
exo('histoire', '43', 'xix', '43-xix', 'L\'Europe et le monde au XIXe siècle (4e)', 'La révolution industrielle, le monde ouvrier, les conquêtes et les sociétés coloniales.');
exo('histoire', '43', 'france19', '43-france19', 'Société, culture et politique dans la France du XIXe siècle (4e)', 'Voter de 1815 à 1870, la IIIe République, l\'affaire Dreyfus, la condition des femmes.');
exo('histoire', '43', 'guerres', '43-guerres', 'L\'Europe, théâtre des guerres totales, 1914 – 1945 (3e)', 'La Grande Guerre, les totalitarismes, la Seconde Guerre mondiale, la Shoah, la France occupée.');
exo('histoire', '43', 'monde45', '43-monde45', 'Le monde depuis 1945 (3e)', 'La guerre froide, les décolonisations, la construction européenne, le monde après 1989.');
exo('histoire', '43', 'republique', '43-republique', 'Françaises et Français dans une République repensée (3e)', '1944-1947 : refonder la République ; la Ve République, l\'alternance, la cohabitation ; femmes et hommes dans la société.');
exo('histoire', '43', 'frise', '43-frise', 'La frise : dates et siècles du brevet', 'Les grandes dates de la 4e et de la 3e : retrouve-les, place-les dans leur siècle, remets-les dans l\'ordre.');
finDePage('histoire', '43', 'sur l\'histoire en 4e et 3e');

/* ---------- GÉOGRAPHIE ---------- */
const G43_URBAIN = [
  { q: 'Aujourd\'hui, quelle part de l\'humanité vit en ville ?', r: 'plus de la moitié', f: ['un dixième', 'presque personne'], e: 'Depuis 2007 environ, plus d\'un humain sur deux vit en ville : c\'est l\'<strong>urbanisation</strong> du monde.' },
  { q: 'L\'<strong>étalement urbain</strong>, c\'est…', r: 'l\'extension des villes sur les campagnes autour', f: ['la destruction des villes', 'la construction de gratte-ciel seulement'], e: 'Les villes s\'étendent en <strong>périphérie</strong> : lotissements, zones commerciales, routes.' },
  { q: 'Une ville <strong>mondiale</strong> comme New York, Londres ou Tokyo…', r: 'concentre les pouvoirs de commandement de l\'économie mondiale', f: ['est isolée du reste du monde', 'n\'a pas d\'aéroport'], e: 'Sièges de grandes firmes, bourses, médias, universités : les <strong>villes mondiales</strong> commandent la mondialisation.' },
  { q: 'Cette photographie de Shanghai montre…', r: 'le quartier d\'affaires de Pudong', f: ['un village de pêcheurs', 'un bidonville'], e: 'En trente ans, <strong>Pudong</strong> est devenu le symbole de la puissance économique chinoise.', doc: ['Shanghai skyline waterfront pudong 5166168 69 70.jpg', 'Le quartier de Pudong, à Shanghai'] },
  { q: 'Une ville « inégalement connectée » à la mondialisation, c\'est une ville…', r: 'peu reliée aux grands réseaux (aéroports, ports, Internet)', f: ['sans aucun habitant', 'très riche'], e: 'Beaucoup de villes d\'Afrique ou d\'Asie, même très peuplées, sont peu reliées aux réseaux mondiaux.', n: 1 },
  { q: 'Les <strong>périphéries</strong> d\'une ville, ce sont…', r: 'les espaces autour du centre, souvent moins favorisés', f: ['le cœur historique', 'les gratte-ciel'], e: 'Centre et <strong>périphérie</strong> : une opposition clé de la géographie, à toutes les échelles.', n: 1 },
];
const G43_MOBILITES = [
  { q: 'Un <strong>migrant</strong> international est une personne qui…', r: 'vit dans un autre pays que celui où elle est née', f: ['part en vacances une semaine', 'déménage dans sa ville'], e: 'Environ <strong>280 millions</strong> de migrants internationaux dans le monde (environ 3,5 % de l\'humanité).' },
  { q: 'Pourquoi migre-t-on ?', r: 'pour travailler, étudier, fuir la guerre ou la pauvreté', f: ['uniquement pour le tourisme', 'jamais volontairement'], e: 'Migrations de travail, d\'études, familiales, de <strong>réfugiés</strong> (guerres, persécutions), climatiques.' },
  { q: 'Un <strong>réfugié</strong>, c\'est…', r: 'une personne qui fuit son pays pour échapper à la guerre ou aux persécutions', f: ['un touriste', 'un diplomate'], e: 'Un <strong>réfugié</strong> est protégé par la convention de Genève (1951).' },
  { q: 'Quel est le pays le plus visité au monde par les touristes internationaux ?', r: 'la France', f: ['le Brésil', 'l\'Australie'], e: 'La <strong>France</strong> accueille environ 100 millions de touristes étrangers par an.' },
  { q: 'Le tourisme transforme les espaces : stations balnéaires, de ski, villes patrimoniales. Un effet négatif peut être…', r: 'le surtourisme et la pollution', f: ['la disparition des emplois', 'l\'arrêt des transports'], e: 'Venise, Barcelone, le Mont-Saint-Michel souffrent de <strong>surtourisme</strong>.', n: 1 },
  { q: 'Les <strong>remises</strong> (l\'argent envoyé par les migrants à leur famille)…', r: 'sont une ressource importante pour beaucoup de pays pauvres', f: ['n\'existent pas', 'sont interdites'], e: 'Pour certains pays, les remises des émigrés rapportent plus que l\'aide internationale.', n: 1 },
];
const G43_MONDIALISATION = [
  { q: 'Environ quelle part du commerce mondial de marchandises passe par la mer ?', r: 'près de 90 %', f: ['10 %', '50 %'], e: 'La <strong>maritimisation</strong> : porte-conteneurs, pétroliers, vraquiers transportent l\'essentiel des marchandises.', doc: ['Aerial photograph of the port of Rotterdam in 2017 (4).jpg', 'Le port de Rotterdam (Pays-Bas)'] },
  { q: 'Le <strong>conteneur</strong> a révolutionné le transport parce qu\'il…', r: 'standardise le chargement et le rend rapide et bon marché', f: ['ne flotte pas', 'ne transporte que du pétrole'], e: 'Une « boîte » de taille standard passe du navire au train ou au camion sans être ouverte.' },
  { q: 'Une <strong>zone économique exclusive</strong> (ZEE), c\'est…', r: 'l\'espace maritime où un État exploite seul les ressources, jusqu\'à 200 milles des côtes', f: ['un port franc', 'une zone de pêche interdite à tous'], e: 'Grâce à ses outre-mer, la <strong>France</strong> possède la deuxième ZEE du monde.' },
  { q: 'Quel est ce pays, première puissance mondiale, qui s\'adapte à la mondialisation ?', r: 'les États-Unis', f: ['le Canada', 'le Mexique'], e: 'Les <strong>États-Unis</strong> : la façade atlantique (Nord-Est) et la Sun Belt (sud et ouest) sont les plus dynamiques.', carte: 'monde|pays:les États-Unis' },
  { q: 'La <strong>Sun Belt</strong>, aux États-Unis, c\'est…', r: 'la « ceinture du soleil » du sud et de l\'ouest, très dynamique', f: ['la région des Grands Lacs', 'l\'Alaska'], e: 'Californie, Texas, Floride : la <strong>Sun Belt</strong> attire habitants et entreprises de haute technologie.', n: 1 },
  { q: 'Quel est ce grand pays africain, le plus peuplé du continent ?', r: 'le Nigeria', f: ['l\'Afrique du Sud', 'l\'Égypte'], e: 'Le <strong>Nigeria</strong> compte plus de 220 millions d\'habitants ; Lagos est l\'une des plus grandes villes d\'Afrique.', carte: 'monde|pays:le Nigeria', n: 1 },
  { q: 'Les détroits comme Ormuz, Malacca ou Gibraltar sont…', r: 'des passages stratégiques pour le commerce maritime', f: ['des déserts', 'des fleuves'], e: 'Les <strong>détroits</strong> et canaux (Suez, Panama) sont des points de passage obligés : on parle de « points chauds » de la mondialisation.', n: 1 },
];
const G43_FRANCE = [
  { q: 'Une <strong>aire d\'attraction</strong> d\'une ville, c\'est…', r: 'la ville et toutes les communes dont beaucoup d\'habitants y travaillent', f: ['seulement le centre-ville', 'la région administrative'], e: 'L\'INSEE regroupe le <strong>pôle</strong> (la ville) et sa <strong>couronne</strong> (les communes d\'où l\'on vient y travailler). Plus de 9 Français sur 10 vivent dans une aire d\'attraction.' },
  { q: 'La <strong>périurbanisation</strong>, c\'est…', r: 'l\'installation de citadins dans les communes rurales autour des villes', f: ['le retour à la terre de tous les Français', 'la construction de tours au centre'], e: 'On vit dans un village, on travaille en ville : d\'où les longs trajets quotidiens (les « mobilités pendulaires »).' },
  { q: 'Les espaces productifs, ce sont…', r: 'les espaces où l\'on crée des richesses : agricoles, industriels, de services', f: ['les espaces vides', 'les seuls parcs naturels'], e: 'Agriculture, industrie, services, tourisme : les <strong>espaces productifs</strong> évoluent avec la mondialisation.' },
  { q: 'Un <strong>technopôle</strong>, comme Sophia-Antipolis, réunit…', r: 'des entreprises de haute technologie, des universités et des laboratoires', f: ['des fermes', 'des stations de ski'], e: 'Un <strong>technopôle</strong> associe recherche et industrie de pointe.', n: 1 },
  { q: 'Les espaces de faible densité, comme une partie du Massif central, ont des atouts…', r: 'nature, tourisme vert, agriculture de qualité, télétravail', f: ['de très grands aéroports', 'des gratte-ciel'], e: 'Ces espaces attirent de nouveaux habitants (néo-ruraux) et des touristes.', carte: 'france|montagne:le Massif central', n: 1 },
  { q: 'Aménager le territoire, c\'est…', r: 'agir pour réduire les inégalités entre les territoires', f: ['construire uniquement à Paris', 'supprimer les régions'], e: 'L\'<strong>aménagement du territoire</strong> : routes, TGV, fibre, services publics, pour que tous les territoires aient leur chance.' },
  { q: 'Les territoires <strong>ultramarins</strong>, ce sont…', r: 'les territoires français situés outre-mer', f: ['les grandes villes de métropole', 'les pays voisins'], e: 'Guadeloupe, Martinique, Guyane, La Réunion, Mayotte, Nouvelle-Calédonie, Polynésie… : <strong>éloignement</strong>, insularité, risques naturels.', n: 1 },
  { q: 'Quelle est cette région, la plus riche et la plus peuplée de France ?', r: 'l\'Île-de-France', f: ['la Bretagne', 'la Corse'], e: 'L\'<strong>Île-de-France</strong> concentre environ 18 % de la population et 30 % des richesses produites en France.', carte: 'france|region:Île-de-France' },
];
const G43_UE = [
  { q: 'Les citoyens européens peuvent circuler librement entre la plupart des pays de l\'Union grâce…', r: 'à l\'espace Schengen', f: ['au traité de Versailles', 'à l\'OTAN'], e: 'Dans l\'<strong>espace Schengen</strong>, plus de contrôles aux frontières intérieures.' },
  { q: 'Combien de pays de l\'Union européenne utilisent l\'euro ?', r: '21', f: ['27', '6'], e: 'Depuis 2026 (entrée de la Bulgarie), <strong>21</strong> des 27 pays utilisent l\'euro : c\'est la <strong>zone euro</strong>.' },
  { q: 'Le Parlement européen est élu…', r: 'au suffrage universel direct par les citoyens européens', f: ['par le roi de Belgique', 'par les maires'], e: 'Les députés européens sont élus tous les cinq ans ; le Parlement siège à <strong>Strasbourg</strong>.' },
  { q: 'Quel pays a quitté l\'Union européenne en 2020 ?', r: 'le Royaume-Uni', f: ['la France', 'la Grèce'], e: 'Après le référendum de 2016, le <strong>Royaume-Uni</strong> quitte l\'Union : c\'est le <strong>Brexit</strong>.', carte: 'europe|pays:le Royaume-Uni' },
  { q: 'La France et l\'Union européenne dans le monde : la France est…', r: 'membre permanent du Conseil de sécurité de l\'ONU et puissance nucléaire', f: ['un pays sans armée', 'membre de l\'OPEP'], e: 'La France a un <strong>siège permanent</strong> au Conseil de sécurité, une présence sur tous les océans, une grande influence culturelle (la francophonie).', n: 1 },
  { q: 'Les régions européennes les plus riches forment un axe allant de Londres à Milan, appelé…', r: 'la « dorsale européenne »', f: ['la Sun Belt', 'le Croissant fertile'], e: 'La <strong>dorsale européenne</strong> concentre villes, industries et richesses ; les périphéries (sud, est) sont moins riches.', n: 1 },
];
const G43_CARTES_IDS = {
  pays: ['monde|pays:les États-Unis', 'monde|pays:la Chine', 'monde|pays:l\'Inde', 'monde|pays:le Brésil', 'monde|pays:la Russie', 'monde|pays:le Japon', 'monde|pays:le Nigeria', 'monde|pays:l\'Afrique du Sud', 'monde|pays:l\'Australie', 'monde|pays:le Canada', 'monde|pays:le Mexique', 'monde|pays:l\'Égypte', 'monde|pays:l\'Argentine', 'monde|pays:l\'Indonésie'],
  ue: ['europe|pays:la France', 'europe|pays:l\'Allemagne', 'europe|pays:l\'Italie', 'europe|pays:l\'Espagne', 'europe|pays:la Pologne', 'europe|pays:la Roumanie', 'europe|pays:la Suède', 'europe|pays:la Finlande', 'europe|pays:la Grèce', 'europe|pays:le Portugal', 'europe|pays:l\'Irlande', 'europe|pays:la Hongrie', 'europe|pays:la Tchéquie', 'europe|pays:l\'Autriche', 'europe|pays:les Pays-Bas', 'europe|pays:la Belgique', 'europe|pays:le Danemark', 'europe|pays:la Croatie', 'europe|pays:la Bulgarie'],
  horsUE: ['europe|pays:le Royaume-Uni', 'europe|pays:la Suisse', 'europe|pays:la Norvège', 'europe|pays:l\'Ukraine'],
};
function fabCartes43() {
  const t = pick(['pays', 'ue', 'ue', 'regions', 'villes']);
  if (t === 'pays') return qCarte(G43_CARTES_IDS.pays, 'Quel est ce pays ?', 'Les grandes puissances et les pays du monde', (n) => `C'est <strong>${n}</strong>.`);
  if (t === 'ue') return qCarte([...G43_CARTES_IDS.ue, ...G43_CARTES_IDS.horsUE], 'Quel est ce pays d\'Europe ?', 'Les pays d\'Europe', (n) => `C'est <strong>${n}</strong>${G43_CARTES_IDS.horsUE.some((x) => x.endsWith(n)) ? ', qui ne fait pas partie de l\'Union européenne' : ', membre de l\'Union européenne'}.`);
  if (t === 'regions') return qCarte(CM_CARTES_IDS.regions, 'Quelle est cette région ?', 'Les régions françaises', (n) => `C'est la région <strong>${n}</strong>.`);
  return qCarte(CM_CARTES_IDS.villes, 'Quelle est cette grande ville de France ?', 'Les grandes villes de France', (n) => `C'est <strong>${n}</strong>.`);
}
GEN['43-urbain'] = genBanque(G43_URBAIN, 'L\'urbanisation du monde');
GEN['43-mobilites'] = genBanque(G43_MOBILITES, 'Les mobilités humaines');
GEN['43-mondialisation'] = genBanque(G43_MONDIALISATION, 'Les espaces de la mondialisation');
GEN['43-france'] = genBanque(G43_FRANCE, 'Les territoires français');
GEN['43-ue'] = genBanque(G43_UE, 'La France et l\'Union européenne');
GEN['43-cartes'] = fabCartes43;
exo('geo', '43', 'urbain', '43-urbain', 'L\'urbanisation du monde (4e)', 'Espaces et paysages de l\'urbanisation, centres et périphéries, villes mondiales et villes peu connectées.');
exo('geo', '43', 'mobilites', '43-mobilites', 'Les mobilités humaines transnationales (4e)', 'Un monde de migrants, les réfugiés, le tourisme et ses espaces.');
exo('geo', '43', 'mondialisation', '43-mondialisation', 'Des espaces transformés par la mondialisation (4e)', 'Mers et océans, le territoire des États-Unis, un grand ensemble africain.');
exo('geo', '43', 'france', '43-france', 'Dynamiques et aménagement du territoire français (3e)', 'Aires urbaines, espaces productifs, espaces de faible densité, aménager le territoire, les outre-mer.');
exo('geo', '43', 'ue', '43-ue', 'La France et l\'Union européenne (3e)', 'Un territoire de référence et d\'appartenance ; la France et l\'Europe dans le monde.');
exo('geo', '43', 'cartes', '43-cartes', 'Les cartes muettes du brevet', 'Les grands pays du monde, les pays d\'Europe, les régions et les grandes villes de France.');
finDePage('geo', '43', 'sur la géographie en 4e et 3e');
/* ============================================================
   L'ENSEIGNEMENT MORAL ET CIVIQUE (EMC), du CE1 à la 3e (v4, 15 déc. 2026, demande de Stéphane)
   Programme publié au Bulletin officiel du 13 juin 2024, appliqué à tous les niveaux à la rentrée 2026.
   Les thèmes de l'année : CE1 respecter autrui et les règles ; CE2 apprendre et vivre ensemble ;
   CM1 faire société ; CM2 vivre en République ; 6e apprendre à vivre dans une société démocratique ;
   5e égalité, fraternité et solidarité ; 4e l'État de droit, les droits et les libertés ; 3e faire vivre la démocratie.
   n: 1 = plutôt la 2e année de la page, ou plus difficile
   ============================================================ */

/* ---------- CE1 – CE2 ---------- */
const EMC_CE_REGLES = [
  { q: 'Pourquoi y a-t-il des règles dans la classe ?', r: 'pour que chacun puisse apprendre et vivre en sécurité', f: ['pour punir les élèves', 'pour faire plaisir à la maîtresse'], e: 'Les <strong>règles</strong> protègent tout le monde et permettent de <strong>vivre ensemble</strong> : écouter, lever la main, ne pas courir dans les couloirs.' },
  { q: 'Un camarade a fait tomber son plateau à la cantine. Que fais-tu ?', r: 'je l\'aide à ramasser', f: ['je me moque de lui', 'je fais semblant de ne pas voir'], e: 'Aider, c\'est faire preuve d\'<strong>entraide</strong> et de <strong>respect</strong>.' },
  { q: 'Respecter les autres, c\'est…', r: 'les écouter et ne pas les blesser, ni par des gestes ni par des mots', f: ['être d\'accord avec eux sur tout', 'jouer seulement avec ses amis'], e: 'On peut ne pas être d\'accord, mais on <strong>respecte</strong> toujours l\'autre : pas de coups, pas d\'insultes, pas de moqueries.' },
  { q: 'Tu es en colère contre un camarade. Que vaut-il mieux faire ?', r: 'dire ce que je ressens avec des mots, ou demander l\'aide d\'un adulte', f: ['le pousser', 'crier très fort'], e: 'La <strong>colère</strong> est une émotion normale. On apprend à la dire avec des mots, sans faire de mal.' },
  { q: 'La peur, la joie, la tristesse, la colère sont…', r: 'des émotions', f: ['des règles', 'des métiers'], e: 'Ce sont des <strong>émotions</strong>. Savoir les reconnaître, chez soi et chez les autres, aide à mieux vivre ensemble.' },
  { q: 'Le bien, c\'est par exemple…', r: 'partager, aider, dire la vérité', f: ['tricher pour gagner', 'prendre les affaires des autres'], e: 'Distinguer le <strong>bien</strong> du <strong>mal</strong> : ce qui respecte les autres, et ce qui leur fait du tort.' },
  { q: 'Qui peut t\'aider si un élève te fait du mal dans la cour ?', r: 'un adulte de l\'école', f: ['personne', 'un autre enfant plus petit'], e: 'Il faut toujours en <strong>parler à un adulte</strong> : enseignant, surveillant, parent. Ce n\'est pas « rapporter », c\'est se protéger.' },
  { q: 'Prendre une initiative, c\'est…', r: 'proposer ou faire quelque chose d\'utile sans attendre qu\'on te le demande', f: ['désobéir aux règles', 'ne rien faire'], e: 'Ranger la classe, aider un camarade, proposer une idée au conseil d\'élèves : ce sont des <strong>initiatives</strong>.', n: 1 },
];
const EMC_CE_REPUBLIQUE = [
  { q: 'Quelle est la devise de la République française ?', r: 'Liberté, Égalité, Fraternité', f: ['Travail, Famille, Patrie', 'Un pour tous, tous pour un'], e: 'La devise <strong>« Liberté, Égalité, Fraternité »</strong> est écrite sur les mairies et les écoles.' },
  { q: 'Quelles sont les couleurs du drapeau français ?', r: 'bleu, blanc, rouge', f: ['vert, blanc, rouge', 'noir, jaune, rouge'], e: 'Le drapeau <strong>tricolore</strong> : bleu, blanc, rouge.' },
  { q: 'Comment s\'appelle l\'hymne national de la France ?', r: 'La Marseillaise', f: ['La Chanson de Roland', 'Frère Jacques'], e: '<strong>La Marseillaise</strong> a été composée en 1792 par Rouget de Lisle.' },
  { q: 'Cette femme qui représente la République s\'appelle…', r: 'Marianne', f: ['Jeanne d\'Arc', 'la reine de France'], e: '<strong>Marianne</strong>, coiffée d\'un bonnet phrygien, représente la République. Son buste est dans toutes les mairies. Ici, la République peinte par Daumier en 1848.', doc: ['Daumier République.jpg', 'La République, esquisse d\'Honoré Daumier (1848)'] },
  { q: 'Quel jour est la fête nationale ?', r: 'le 14 juillet', f: ['le 1er janvier', 'le 11 novembre'], e: 'Le <strong>14 juillet</strong> rappelle la prise de la Bastille (1789) et la fête de la Fédération (1790).', doc: ['Défilé du 14 juillet 1919 aux Champs-Elysées - btv1b53018093b.jpg', 'Le défilé du 14 juillet 1919 sur les Champs-Élysées'] },
  { q: 'Qui dirige la commune ?', r: 'le maire, avec le conseil municipal', f: ['le président de la République', 'le directeur de l\'école'], e: 'Le <strong>maire</strong> et le <strong>conseil municipal</strong>, élus par les habitants, s\'occupent de la commune : écoles, routes, cantine…' },
  { q: 'Qui est à la tête de la France ?', r: 'le président de la République', f: ['le roi', 'le maire de Paris'], e: 'Le <strong>président de la République</strong> est élu par les Français tous les cinq ans.' },
  { q: 'Trier ses déchets, éteindre la lumière, fermer le robinet : ce sont…', r: 'des écogestes', f: ['des jeux de cour', 'des règles de politesse'], e: 'Les <strong>écogestes</strong> sont de petits gestes de tous les jours pour protéger la planète.', doc: ['Paris - Tri sélectif dans le métro 1.jpg', 'Des poubelles de tri sélectif dans le métro de Paris'], n: 1 },
  { q: 'Un camarade veut te prendre dans ses bras et tu n\'en as pas envie. Que peux-tu faire ?', r: 'dire « non » : mon corps m\'appartient', f: ['me laisser faire pour lui faire plaisir', 'le frapper'], e: 'C\'est le <strong>consentement</strong> : on demande avant de toucher l\'autre, et un « non » doit toujours être respecté.', n: 1 },
  { q: 'Le bien commun, c\'est…', r: 'ce qui appartient à tous et sert à tous (l\'école, le parc, la nature)', f: ['ce qui appartient à une seule personne', 'l\'argent de poche'], e: 'S\'engager pour le <strong>bien commun</strong> : prendre soin de ce qui est à tous, comme le matériel de la classe ou le jardin de l\'école.', n: 1 },
];
GEN['ce-emc-regles'] = genBanque(EMC_CE_REGLES, 'Respecter autrui et les règles');
GEN['ce-emc-republique'] = genBanque(EMC_CE_REPUBLIQUE, 'Les symboles de la République et le bien commun');
exo('emc', 'ce', 'emc-regles', 'ce-emc-regles', 'Les règles, le respect des autres et les émotions (CE1)', 'Pourquoi des règles, comment respecter les autres, reconnaître ses émotions, distinguer le bien du mal.');
exo('emc', 'ce', 'emc-republique', 'ce-emc-republique', 'Vivre ensemble et les symboles de la République (CE1 – CE2)', 'La devise, le drapeau, la Marseillaise, Marianne, le 14 juillet, le maire ; les écogestes et le consentement.');

/* ---------- CM1 – CM2 ---------- */
const EMC_CM_SOCIETE = [
  { q: 'La Convention internationale des droits de l\'enfant a été adoptée par l\'ONU en…', r: '1989', f: ['1789', '1945'], e: 'Le <strong>20 novembre 1989</strong>. Le 20 novembre est la journée internationale des droits de l\'enfant.' },
  { q: 'Lequel de ces droits est un droit de l\'enfant ?', r: 'le droit d\'aller à l\'école', f: ['le droit de conduire une voiture', 'le droit de voter'], e: 'Droit à l\'éducation, à la santé, à une famille, à être protégé de la violence, à donner son avis…' },
  { q: 'Un enfant en danger peut appeler gratuitement le…', r: '119', f: ['17', '15'], e: 'Le <strong>119</strong>, « Allô enfance en danger », répond jour et nuit.' },
  { q: 'Traiter quelqu\'un moins bien à cause de sa couleur de peau, de sa religion ou de son handicap, c\'est…', r: 'une discrimination', f: ['une règle', 'une élection'], e: 'Une <strong>discrimination</strong> est interdite par la loi : tous les êtres humains sont <strong>égaux en dignité</strong>.' },
  { q: 'La <strong>solidarité</strong>, c\'est…', r: 'aider ceux qui en ont besoin', f: ['ne penser qu\'à soi', 'gagner une compétition'], e: 'Collecte pour les Restos du cœur, aide aux sinistrés, tutorat entre élèves : la <strong>solidarité</strong> crée du lien.' },
  { q: 'Le <strong>délégué de classe</strong> est…', r: 'un élève élu pour représenter ses camarades', f: ['le meilleur élève', 'un adulte de l\'école'], e: 'Le délégué est <strong>élu</strong> : il porte la parole de la classe. C\'est une première expérience de la <strong>démocratie représentative</strong>.' },
  { q: 'Le <strong>civisme</strong>, c\'est…', r: 'respecter les règles et agir pour le bien de tous', f: ['ne jamais voter', 'faire ce que l\'on veut'], e: 'Ne pas jeter de papiers par terre, respecter le matériel public, voter plus tard : c\'est le <strong>civisme</strong>.' },
  { q: 'Pourquoi faut-il des lois dans une société ?', r: 'pour protéger les droits de chacun et permettre de vivre ensemble', f: ['pour que les plus forts commandent', 'il n\'en faut pas'], e: 'Sans règles communes, ce serait la « loi du plus fort ». La loi est la même pour tous.', n: 1 },
];
const EMC_CM_REPUBLIQUE = [
  { q: 'À partir de quel âge peut-on voter en France ?', r: '18 ans', f: ['16 ans', '21 ans'], e: 'Depuis <strong>1974</strong>, on est électeur à <strong>18 ans</strong>.' },
  { q: 'Qui élit le maire ?', r: 'le conseil municipal, lui-même élu par les habitants', f: ['le président de la République', 'les enfants de l\'école'], e: 'Les habitants élisent les conseillers municipaux pour 6 ans ; les conseillers élisent le <strong>maire</strong>.' },
  { q: 'La France compte environ…', r: '35 000 communes', f: ['100 communes', '1 million de communes'], e: 'Près de <strong>35 000 communes</strong> : la plus petite cellule de la démocratie.' },
  { q: 'Le Parlement français est composé…', r: 'de l\'Assemblée nationale et du Sénat', f: ['du maire et du préfet', 'du président et du roi'], e: 'Le <strong>Parlement</strong> vote les lois : l\'<strong>Assemblée nationale</strong> (577 députés) et le <strong>Sénat</strong>.' },
  { q: 'Le Parlement européen siège à…', r: 'Strasbourg', f: ['Madrid', 'Lyon'], e: 'Les députés européens, élus tous les 5 ans par les citoyens de l\'Union, siègent à <strong>Strasbourg</strong> (et à Bruxelles).', doc: ['European Parliament Strasbourg Hemicycle - Diliff.jpg', 'L\'hémicycle du Parlement européen, à Strasbourg'] },
  { q: 'La <strong>laïcité</strong> à l\'école, c\'est…', r: 'la neutralité de l\'école et la liberté de croire ou de ne pas croire', f: ['l\'interdiction de toutes les religions dans le pays', 'une religion d\'État'], e: 'L\'école est <strong>laïque</strong> : elle ne favorise aucune religion, protège la liberté de conscience de chacun et apprend à vivre ensemble.' },
  { q: 'Se moquer d\'un élève tous les jours, l\'insulter en ligne, l\'exclure toujours : c\'est…', r: 'du harcèlement', f: ['un jeu', 'une blague sans importance'], e: 'Le <strong>harcèlement</strong> est interdit et puni par la loi. Victime ou témoin, on en parle à un adulte, ou on appelle le <strong>3018</strong>.' },
  { q: 'Une cérémonie comme celle du 11 novembre devant le monument aux morts sert à…', r: 'se souvenir des soldats morts pour la France', f: ['fêter la fin de l\'école', 'élire le maire'], e: 'Le <strong>devoir de mémoire</strong> : les cérémonies civiques honorent ceux qui sont morts pour la France.', n: 1 },
  { q: 'Être de nationalité française permet notamment…', r: 'de voter aux élections nationales à 18 ans', f: ['de ne pas respecter les lois', 'de ne jamais payer d\'impôts'], e: 'La <strong>nationalité</strong> française donne des droits (voter, être élu) et des devoirs (respecter les lois, participer à la défense).', n: 1 },
  { q: 'La liberté d\'expression permet-elle d\'insulter ou de menacer quelqu\'un ?', r: 'non : elle a des limites fixées par la loi', f: ['oui, on peut tout dire', 'oui, sur Internet seulement'], e: 'On est libre de donner son avis, mais l\'<strong>insulte</strong>, la <strong>menace</strong> et l\'appel à la haine sont interdits, en ligne aussi.', n: 1 },
];
GEN['cm-emc-societe'] = genBanque(EMC_CM_SOCIETE, 'Faire société');
GEN['cm-emc-republique'] = genBanque(EMC_CM_REPUBLIQUE, 'Vivre en République');
exo('emc', 'cm', 'emc-societe', 'cm-emc-societe', 'Faire société : droits de l\'enfant, égalité, solidarité (CM1)', 'Les droits de l\'enfant, l\'égalité en dignité, les discriminations, la solidarité, le délégué de classe.');
exo('emc', 'cm', 'emc-republique', 'cm-emc-republique', 'Vivre en République : la commune, la nation, l\'Europe (CM2)', 'Voter, la commune et le maire, le Parlement, l\'Union européenne, la laïcité, le harcèlement, les cérémonies civiques.');

/* ---------- 6e – 5e ---------- */
const EMC_65_DEMOCRATIE = [
  { q: 'Dans une démocratie <strong>représentative</strong>…', r: 'les citoyens élisent des représentants qui décident en leur nom', f: ['un roi décide de tout', 'chaque loi est votée par tous les habitants chaque jour'], e: 'Députés, sénateurs, conseillers municipaux sont des <strong>représentants</strong> élus.' },
  { q: 'Servir l\'<strong>intérêt général</strong>, c\'est…', r: 'agir pour le bien de tous, pas pour son intérêt personnel', f: ['défendre seulement ses amis', 'gagner de l\'argent'], e: 'Les élus et les agents publics doivent servir l\'<strong>intérêt général</strong>.' },
  { q: 'La Charte de la laïcité affichée dans les écoles date de…', r: '2013', f: ['1905', '1789'], e: 'La <strong>Charte de la laïcité à l\'École</strong> (2013) explique en 15 articles ce que la laïcité garantit à chacun.' },
  { q: 'La loi de 1905…', r: 'sépare les Églises et l\'État', f: ['crée l\'école obligatoire', 'donne le droit de vote aux femmes'], e: 'Avec la loi du <strong>9 décembre 1905</strong>, l\'État garantit la liberté de culte et ne reconnaît ni ne finance aucune religion.' },
  { q: 'Publier la photo d\'un camarade sur un réseau social sans son accord…', r: 'est interdit : c\'est son droit à l\'image', f: ['est toujours permis', 'est obligatoire'], e: 'Chacun a droit au respect de sa <strong>vie privée</strong> et de son <strong>image</strong>, en ligne aussi.' },
  { q: 'Une intelligence artificielle qui répond à tes questions…', r: 'peut se tromper : il faut vérifier', f: ['a toujours raison', 'sait tout sur toi'], e: 'Une <strong>IA</strong> peut inventer des réponses fausses ou fabriquer de fausses images : on vérifie les <strong>sources</strong>.', n: 1 },
  { q: 'Les données personnelles (nom, adresse, photos)…', r: 'doivent être protégées : on ne les donne pas à n\'importe qui', f: ['peuvent être partagées avec tout le monde', 'n\'ont aucune valeur'], e: 'En Europe, le <strong>RGPD</strong> (2018) protège les données personnelles.', n: 1 },
];
const EMC_65_EGALITE = [
  { q: 'Qui a écrit la <em>Déclaration des droits de la femme et de la citoyenne</em> en 1791 ?', r: 'Olympe de Gouges', f: ['Simone Veil', 'Marie Curie'], e: '<strong>Olympe de Gouges</strong> réclame en 1791 l\'égalité des droits entre les femmes et les hommes.', doc: ['Olympe de Gouges - portrait.jpg', 'Olympe de Gouges, portrait du XVIIIe siècle'] },
  { q: 'Les femmes votent en France depuis…', r: '1944 (premier vote en 1945)', f: ['1789', '1848'], e: 'Le droit de vote des femmes est accordé en <strong>1944</strong> ; elles votent pour la première fois en 1945.' },
  { q: 'La loi sur la <strong>parité</strong> (2000) veut…', r: 'autant de femmes que d\'hommes parmi les candidats aux élections', f: ['interdire aux femmes d\'être élues', 'supprimer les élections'], e: 'La <strong>parité</strong> favorise l\'égal accès des femmes et des hommes aux mandats électoraux.' },
  { q: 'Le racisme, l\'antisémitisme, l\'homophobie sont…', r: 'des discriminations punies par la loi', f: ['des opinions comme les autres', 'des règles de politesse'], e: 'Ce sont des atteintes à l\'<strong>égalité</strong> et à la <strong>dignité</strong> : la loi les punit.' },
  { q: 'La <strong>fraternité</strong>, c\'est…', r: 'le lien de solidarité entre les citoyens', f: ['avoir des frères et sœurs', 'l\'obéissance au chef'], e: 'La <strong>fraternité</strong> invite à l\'entraide : c\'est la troisième valeur de la devise.' },
  { q: 'La Sécurité sociale, créée en 1945, est une forme de…', r: 'solidarité nationale', f: ['charité privée', 'commerce'], e: 'Chacun cotise selon ses moyens et reçoit selon ses besoins (santé, retraite, famille) : c\'est la <strong>solidarité nationale</strong>.' },
  { q: 'Selon le Code civil (2015), les animaux sont…', r: 'des êtres vivants doués de sensibilité', f: ['des objets comme les autres', 'des personnes'], e: 'Depuis 2015, le Code civil reconnaît que les animaux sont des <strong>êtres vivants doués de sensibilité</strong> : leur bien-être doit être respecté.', n: 1 },
  { q: 'Une <strong>association</strong> loi 1901, c\'est…', r: 'un groupe de personnes réunies pour un but commun, sans chercher à faire de bénéfices', f: ['une entreprise', 'un parti unique'], e: 'Clubs sportifs, Restos du cœur, associations de parents : la loi de <strong>1901</strong> garantit la liberté d\'association.', n: 1 },
  { q: 'Lors d\'une catastrophe (inondation, incendie), la sécurité civile organise…', r: 'les secours et la protection des personnes et des biens', f: ['les élections', 'la fête nationale'], e: 'Pompiers, bénévoles, État et collectivités : la loi du <strong>13 août 2004</strong> organise la sécurité civile ; chacun doit aussi savoir comment réagir.', n: 1 },
  { q: 'Simone Veil, ministre puis première présidente du Parlement européen élu, est connue pour…', r: 'son combat pour les droits des femmes et la construction européenne', f: ['avoir inventé le vaccin contre la rage', 'avoir écrit la Marseillaise'], e: 'Rescapée d\'Auschwitz, <strong>Simone Veil</strong> fait voter la loi de 1975 sur l\'IVG et préside le premier Parlement européen élu au suffrage universel (1979).', doc: ['Simone Veil bij uitreiking Four Freedoms Awards in Middelburg, Bestanddeelnr 933-0124 - Restoration.jpg', 'Simone Veil en 1990'], n: 1 },
];
GEN['65-emc-democratie'] = genBanque(EMC_65_DEMOCRATIE, 'Vivre dans une société démocratique');
GEN['65-emc-egalite'] = genBanque(EMC_65_EGALITE, 'Égalité, fraternité et solidarité');
exo('emc', '65', 'emc-democratie', '65-emc-democratie', 'Apprendre à vivre dans une société démocratique (6e)', 'Représenter les autres et servir l\'intérêt général, la laïcité, la vie privée en ligne, l\'intelligence artificielle.');
exo('emc', '65', 'emc-egalite', '65-emc-egalite', 'Égalité, fraternité et solidarité (5e)', 'L\'égalité femmes-hommes, les discriminations, les solidarités, la sécurité civile, le bien-être animal.');

/* ---------- 4e – 3e ---------- */
const EMC_43_DROIT = [
  { q: 'Un <strong>État de droit</strong>, c\'est un État où…', r: 'tout le monde, y compris l\'État, doit respecter le droit', f: ['le chef fait ce qu\'il veut', 'il n\'y a pas de lois'], e: 'Dans un <strong>État de droit</strong>, le pouvoir est soumis aux règles : hiérarchie des normes, juges indépendants, droits garantis.' },
  { q: 'La <strong>présomption d\'innocence</strong> signifie…', r: 'qu\'une personne est innocente tant qu\'elle n\'a pas été jugée coupable', f: ['qu\'un suspect est forcément coupable', 'qu\'on ne juge jamais personne'], e: 'C\'est un principe de la Déclaration de 1789 (article 9).' },
  { q: 'Qui juge les crimes les plus graves, avec des citoyens tirés au sort ?', r: 'la cour d\'assises', f: ['le conseil municipal', 'le Sénat'], e: 'À la <strong>cour d\'assises</strong>, des jurés (citoyens tirés au sort) jugent avec des magistrats.', doc: ['Aspect intérieur de la salle d\'audience du Tribunal de Tours, procès de Pierre-Napoléon Bonaparte en 1870.jpeg', 'Une audience au tribunal de Tours, en 1870'] },
  { q: 'Qui défend une personne devant le tribunal ?', r: 'l\'avocat', f: ['le procureur', 'le maire'], e: 'L\'<strong>avocat</strong> défend ; le <strong>procureur</strong> représente la société et accuse ; le <strong>juge</strong> décide.' },
  { q: 'La peine de mort a été abolie en France en…', r: '1981', f: ['1789', '1945'], e: 'Grâce au combat du garde des Sceaux <strong>Robert Badinter</strong>, la peine de mort est abolie en <strong>1981</strong>.' },
  { q: 'Une liberté <strong>individuelle</strong>, c\'est par exemple…', r: 'la liberté d\'aller et venir', f: ['la liberté de réunion', 'la liberté syndicale'], e: 'Libertés individuelles : aller et venir, conscience, vie privée. Libertés <strong>collectives</strong> : réunion, association, manifestation, syndicats.' },
  { q: 'Pourquoi la liberté a-t-elle des limites ?', r: 'parce qu\'elle ne doit pas nuire aux autres', f: ['parce que l\'État n\'aime pas la liberté', 'elle n\'en a aucune'], e: '« La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui » (Déclaration de 1789, article 4).' },
  { q: 'L\'<strong>ordre public</strong> sert à…', r: 'garantir la sécurité et l\'exercice des libertés de tous', f: ['interdire toutes les libertés', 'punir sans procès'], e: 'Police, gendarmerie, règles de sécurité : l\'<strong>ordre public</strong> est une garantie des libertés.', n: 1 },
  { q: 'Une <strong>dérive sectaire</strong> se reconnaît notamment quand un groupe…', r: 'isole une personne de sa famille et la manipule', f: ['organise un match de football', 'vote des lois'], e: 'Emprise mentale, rupture avec l\'entourage, demandes d\'argent : ce sont des signes de <strong>dérive sectaire</strong>.', n: 1 },
  { q: 'Le <strong>Défenseur des droits</strong> peut être saisi…', r: 'gratuitement par toute personne qui pense que ses droits ne sont pas respectés', f: ['seulement par le président', 'uniquement par les avocats'], e: 'Créé en 2011, le <strong>Défenseur des droits</strong> défend les droits des enfants, lutte contre les discriminations, aide face aux administrations.', n: 1 },
];
const EMC_43_DEMOCRATIE = [
  { q: 'La Constitution de la Ve République date de…', r: '1958', f: ['1789', '1946'], e: 'La <strong>Constitution du 4 octobre 1958</strong> est le texte le plus important : elle organise les pouvoirs.' },
  { q: 'Selon l\'article 1er de la Constitution, la France est une République…', r: 'indivisible, laïque, démocratique et sociale', f: ['royale et catholique', 'fédérale et impériale'], e: 'Article 1er : « La France est une République indivisible, laïque, démocratique et sociale. »' },
  { q: 'Le président de la République est élu pour…', r: '5 ans, au suffrage universel direct', f: ['7 ans, par les députés', 'à vie'], e: 'Le <strong>quinquennat</strong> remplace le septennat depuis 2002.' },
  { q: 'Combien y a-t-il de députés à l\'Assemblée nationale ?', r: '577', f: ['348', '27'], e: '<strong>577 députés</strong>, élus pour 5 ans. Le <strong>Sénat</strong> compte 348 sénateurs, élus au suffrage indirect.', doc: ['Assemblée Nationale - Hémicycle.JPG', 'L\'hémicycle de l\'Assemblée nationale'] },
  { q: 'Qui vote les lois ?', r: 'le Parlement (Assemblée nationale et Sénat)', f: ['le président seul', 'les juges'], e: 'Un projet (du gouvernement) ou une proposition de loi (des parlementaires) fait la navette entre les deux assemblées ; le président la <strong>promulgue</strong>.' },
  { q: 'Qui vérifie qu\'une loi respecte la Constitution ?', r: 'le Conseil constitutionnel', f: ['le maire', 'le Défenseur des droits'], e: 'Le <strong>Conseil constitutionnel</strong> (9 membres) contrôle la conformité des lois à la Constitution.', n: 1 },
  { q: 'Une <strong>fausse information</strong> se reconnaît souvent…', r: 'à l\'absence de source fiable et à un titre fait pour choquer', f: ['parce qu\'elle est longue', 'parce qu\'elle est sur papier'], e: 'On vérifie : qui écrit ? quelle source ? d\'autres médias sérieux le disent-ils ? C\'est l\'<strong>éducation aux médias</strong>.' },
  { q: 'Un <strong>fait</strong>, une <strong>opinion</strong> : « Il pleut aujourd\'hui à Lyon », c\'est…', r: 'un fait, qu\'on peut vérifier', f: ['une opinion', 'une croyance'], e: 'Un <strong>fait</strong> se vérifie ; une <strong>opinion</strong> est un avis personnel ; une <strong>croyance</strong> ne se prouve pas.' },
  { q: 'Le <strong>complotisme</strong>, c\'est…', r: 'croire qu\'un groupe secret organise les événements, sans preuve', f: ['l\'étude scientifique des faits', 'une forme de vote'], e: 'Le <strong>complotisme</strong> refuse les preuves : on lui oppose l\'esprit critique et la vérification des sources.', n: 1 },
  { q: 'Un <strong>lanceur d\'alerte</strong> est…', r: 'une personne qui révèle une menace grave pour l\'intérêt général', f: ['un pompier', 'un journaliste sportif'], e: 'La loi protège les <strong>lanceurs d\'alerte</strong> qui signalent de bonne foi des faits graves (danger pour la santé, fraude…).', n: 1 },
  { q: 'Les syndicats sont autorisés en France depuis…', r: '1884', f: ['1958', '1789'], e: 'La loi Waldeck-Rousseau (<strong>1884</strong>) autorise les syndicats, qui défendent les intérêts des salariés.', n: 1 },
  { q: 'S\'engager au collège, c\'est par exemple…', r: 'être délégué, éco-délégué ou membre du conseil de la vie collégienne', f: ['ne jamais donner son avis', 'refuser de voter'], e: 'La <strong>démocratie scolaire</strong> prépare à l\'engagement du citoyen.' },
];
GEN['43-emc-droit'] = genBanque(EMC_43_DROIT, 'L\'État de droit, les droits et les libertés');
GEN['43-emc-democratie'] = genBanque(EMC_43_DEMOCRATIE, 'Faire vivre la démocratie');
exo('emc', '43', 'emc-droit', '43-emc-droit', 'L\'État de droit, les droits et les libertés (4e)', 'Libertés individuelles et collectives, la justice, l\'ordre public, les dérives sectaires, le Défenseur des droits.');
exo('emc', '43', 'emc-democratie', '43-emc-democratie', 'Faire vivre la démocratie (3e)', 'La Constitution, les institutions, la fabrication de la loi, s\'informer et vérifier, l\'engagement.');

/* les bilans et les quiz de cours de l'EMC */
['ce', 'cm', '65', '43'].forEach((c) => finDePage('emc', c, 'sur l\'EMC'));
/* ============================================================
   LES QUIZ DE COURS : à la fin de chaque page, 12 questions tirées d'une banque fixe
   (les dates, les personnages, les lieux et les mots du programme, à savoir par cœur).
   Toujours les mêmes questions qui reviennent, pour être apprises.
   En histoire, les dates viennent des repères de la frise de chaque niveau (une seule liste à tenir à jour).
   ============================================================ */
function quizDates(REP) {
  return REP.filter((R) => R[0] > -100000).map((R, i) => {
    /* trois mauvaises dates, prises parmi les repères voisins : toujours les mêmes */
    const voisins = [REP[i - 1], REP[i + 1], REP[i + 2] || REP[i - 2], REP[i - 3]].filter((x) => x && dateDe(x) !== dateDe(R)).slice(0, 3).map(dateDe);
    return { q: `${majuscule(R[1])} : en quelle année ?`, r: dateDe(R), f: voisins, e: `${majuscule(R[1])} : <strong>${dateDe(R)}</strong>.` };
  });
}
const QUIZ = {
  'ce-histoire': [
    ...quizDates(CE_REPERES),
    { q: 'Les cinq grandes périodes, dans l\'ordre :', r: 'Préhistoire, Antiquité, Moyen Âge, Temps modernes, Époque contemporaine', f: ['Antiquité, Préhistoire, Moyen Âge, Époque contemporaine, Temps modernes', 'Moyen Âge, Antiquité, Préhistoire, Temps modernes, Époque contemporaine'], e: 'Préhistoire → Antiquité (3000 av. J.-C.) → Moyen Âge (476) → Temps modernes (1492) → Époque contemporaine (1789).' },
    { q: 'Un siècle = …', r: '100 ans', f: ['10 ans', '1 000 ans'], e: 'Un siècle = 100 ans ; une décennie = 10 ans ; un millénaire = 1 000 ans.' },
    { q: 'Celui qui fouille le sol pour retrouver les traces du passé :', r: 'l\'archéologue', f: ['l\'archiviste', 'l\'historien'], e: 'L\'<strong>archéologue</strong> fouille ; l\'<strong>archiviste</strong> conserve les écrits ; l\'<strong>historien</strong> raconte et explique.' },
    { q: 'Se déplacer sans cesse, sans habitation fixe :', r: 'être nomade', f: ['être sédentaire', 'être gallo-romain'], e: '<strong>Nomade</strong> ; le contraire : <strong>sédentaire</strong>.' },
    { q: 'Les peintures sur les parois des grottes :', r: 'l\'art pariétal', f: ['l\'art gothique', 'les hiéroglyphes'], e: 'L\'<strong>art pariétal</strong> (Lascaux, Chauvet).' },
    { q: 'La grande place au centre d\'une ville romaine :', r: 'le forum', f: ['les thermes', 'la villa'], e: 'Le <strong>forum</strong>.' },
    { q: 'Les bains publics des Romains :', r: 'les thermes', f: ['l\'aqueduc', 'l\'amphithéâtre'], e: 'Les <strong>thermes</strong>.' },
    { q: 'Le pont qui amène l\'eau aux villes romaines :', r: 'l\'aqueduc', f: ['le forum', 'le temple'], e: 'L\'<strong>aqueduc</strong>, comme le pont du Gard.' },
    { q: 'La cérémonie où le roi reçoit l\'huile sainte, à Reims :', r: 'le sacre', f: ['le forum', 'l\'impôt'], e: 'Le <strong>sacre</strong>.' },
    { q: 'Une suite de rois d\'une même famille :', r: 'une dynastie', f: ['un royaume', 'une monarchie'], e: 'Une <strong>dynastie</strong> : les Capétiens, puis les Valois.' },
    { q: 'La guerre entre la France et l\'Angleterre aux XIVe et XVe siècles :', r: 'la guerre de Cent Ans', f: ['la Grande Guerre', 'la guerre des Gaules'], e: 'La <strong>guerre de Cent Ans</strong> (1337 à 1453).' },
  ],
  'ce-geo': [
    { q: 'Les sept continents :', r: 'Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Asie, Europe, Océanie', f: ['Afrique, Amérique, Asie, Europe, France, Océanie, Sahara', 'Atlantique, Pacifique, Indien, Arctique, Austral, Europe, Asie'], e: 'Sept continents : Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Asie, Europe, Océanie.' },
    { q: 'Les cinq océans :', r: 'Atlantique, Pacifique, Indien, Arctique, Austral', f: ['Atlantique, Méditerranée, Manche, Pacifique, Indien', 'Pacifique, Nil, Amazone, Atlantique, Arctique'], e: 'Atlantique, Pacifique (le plus grand), Indien, Arctique, Austral.' },
    { q: 'Les trois plus longs fleuves du monde :', r: 'le Nil, l\'Amazone, le Mississippi', f: ['la Seine, la Loire, le Rhône', 'le Rhin, le Danube, la Volga'], e: 'Le <strong>Nil</strong>, l\'<strong>Amazone</strong>, le <strong>Mississippi</strong>.' },
    { q: 'Le plus long fleuve de France :', r: 'la Loire', f: ['la Seine', 'le Rhône'], e: 'La <strong>Loire</strong>.' },
    { q: 'Le fleuve qui traverse Paris :', r: 'la Seine', f: ['la Loire', 'la Garonne'], e: 'La <strong>Seine</strong>.' },
    { q: 'Les plus hautes montagnes de France :', r: 'les Alpes', f: ['les Vosges', 'le Jura'], e: 'Les <strong>Alpes</strong>, avec le mont Blanc.' },
    { q: 'Les montagnes entre la France et l\'Espagne :', r: 'les Pyrénées', f: ['les Alpes', 'le Massif central'], e: 'Les <strong>Pyrénées</strong>.' },
    { q: 'Le plus grand désert chaud du monde :', r: 'le Sahara', f: ['l\'Antarctique', 'le Gobi'], e: 'Le <strong>Sahara</strong>.' },
    { q: 'La plus grande forêt tropicale du monde :', r: 'l\'Amazonie', f: ['le bassin du Congo', 'la forêt de Brocéliande'], e: 'L\'<strong>Amazonie</strong>.' },
    { q: 'Un cours d\'eau qui se jette dans la mer :', r: 'un fleuve', f: ['une rivière', 'un lac'], e: 'Un <strong>fleuve</strong> se jette dans la mer ; une <strong>rivière</strong> dans un autre cours d\'eau.' },
    { q: 'Le temps qu\'il fait habituellement dans une région :', r: 'le climat', f: ['la météo', 'le relief'], e: 'Le <strong>climat</strong> ; la <strong>météo</strong>, c\'est le temps du jour.' },
    { q: 'Des maisons avec jardin construites toutes en même temps :', r: 'un lotissement pavillonnaire', f: ['un grand ensemble', 'un centre-ville'], e: 'Un <strong>lotissement pavillonnaire</strong>.' },
    { q: 'De grands immeubles construits ensemble à la périphérie des villes :', r: 'un grand ensemble', f: ['un lotissement', 'un village'], e: 'Un <strong>grand ensemble</strong>.' },
    { q: 'Le lieu où l\'on fabrique des objets :', r: 'une usine', f: ['une exploitation agricole', 'une station touristique'], e: 'Une <strong>usine</strong>.' },
    { q: 'La plus grande ville de France :', r: 'Paris', f: ['Lyon', 'Marseille'], e: '<strong>Paris</strong>, puis Lyon, Marseille, Lille, Toulouse.' },
  ],
  'cm-histoire': [
    ...quizDates(CM_REPERES),
    { q: 'Le travail gratuit des paysans pour le seigneur :', r: 'la corvée', f: ['la dîme', 'la taille'], e: 'La <strong>corvée</strong>.' },
    { q: 'La part des récoltes donnée à l\'Église :', r: 'la dîme', f: ['la corvée', 'la gabelle'], e: 'La <strong>dîme</strong>.' },
    { q: 'Les trois ordres de la société d\'Ancien Régime :', r: 'le clergé, la noblesse, le tiers état', f: ['le roi, la reine, le dauphin', 'les ouvriers, les bourgeois, les paysans'], e: 'Clergé, noblesse, tiers état.' },
    { q: 'Celui qui protège et paie les artistes :', r: 'un mécène', f: ['un vassal', 'un bourgeois'], e: 'Un <strong>mécène</strong>, comme François Ier.' },
    { q: 'Le roi qui a tous les pouvoirs règne en…', r: 'monarchie absolue', f: ['république', 'démocratie'], e: '<strong>Monarchie absolue</strong> : Louis XIV.' },
    { q: 'Le commerce entre l\'Europe, l\'Afrique et l\'Amérique :', r: 'le commerce triangulaire', f: ['la route de la soie', 'le marché commun'], e: 'Le <strong>commerce triangulaire</strong>.' },
    { q: 'Le mouvement d\'idées du XVIIIe siècle (Voltaire, Diderot) :', r: 'les Lumières', f: ['la Renaissance', 'l\'humanisme'], e: 'Les <strong>Lumières</strong>.' },
    { q: 'L\'école de Jules Ferry est…', r: 'gratuite, obligatoire et laïque', f: ['payante et religieuse', 'facultative'], e: 'Gratuite (1881), obligatoire et laïque (1882).' },
    { q: 'La devise de la République :', r: 'Liberté, Égalité, Fraternité', f: ['Travail, Famille, Patrie', 'Paix, Pain, Liberté'], e: '<strong>Liberté, Égalité, Fraternité</strong>.' },
    { q: 'Les soldats français de 1914-1918 :', r: 'les poilus', f: ['les grognards', 'les sans-culottes'], e: 'Les <strong>poilus</strong>.' },
    { q: 'Collaborer avec l\'occupant allemand :', r: 'la collaboration', f: ['la Résistance', 'la Libération'], e: 'La <strong>collaboration</strong> (régime de Vichy) ; s\'y opposer : la <strong>Résistance</strong>.' },
  ],
  'cm-geo': [
    { q: 'Le nombre de régions en France :', r: '18 (13 en métropole, 5 outre-mer)', f: ['22', '101'], e: '18 régions, 101 départements.' },
    { q: 'La capitale de la Bretagne :', r: 'Rennes', f: ['Nantes', 'Brest'], e: '<strong>Rennes</strong>.' },
    { q: 'La capitale de l\'Occitanie :', r: 'Toulouse', f: ['Montpellier', 'Marseille'], e: '<strong>Toulouse</strong>.' },
    { q: 'La capitale de la Nouvelle-Aquitaine :', r: 'Bordeaux', f: ['Limoges', 'Poitiers'], e: '<strong>Bordeaux</strong>.' },
    { q: 'La capitale d\'Auvergne-Rhône-Alpes :', r: 'Lyon', f: ['Clermont-Ferrand', 'Grenoble'], e: '<strong>Lyon</strong>.' },
    { q: 'La capitale du Grand Est :', r: 'Strasbourg', f: ['Metz', 'Nancy'], e: '<strong>Strasbourg</strong>.' },
    { q: 'La capitale des Hauts-de-France :', r: 'Lille', f: ['Amiens', 'Rouen'], e: '<strong>Lille</strong>.' },
    { q: 'La capitale de Provence-Alpes-Côte d\'Azur :', r: 'Marseille', f: ['Nice', 'Toulon'], e: '<strong>Marseille</strong>.' },
    { q: 'Les six fleuves du programme :', r: 'Garonne, Loire, Maroni, Rhin, Rhône, Seine', f: ['Nil, Amazone, Mississippi, Seine, Loire, Rhône', 'Garonne, Dordogne, Marne, Oise, Saône, Meuse'], e: 'Garonne, Loire, <strong>Maroni</strong> (Guyane), Rhin, Rhône, Seine.' },
    { q: 'L\'eau stockée sous la terre :', r: 'une nappe phréatique', f: ['un barrage', 'un delta'], e: 'Une <strong>nappe phréatique</strong>.' },
    { q: 'Quand plusieurs utilisateurs se disputent la même eau :', r: 'un conflit d\'usages', f: ['une sécheresse', 'une irrigation'], e: 'Un <strong>conflit d\'usages</strong>.' },
    { q: 'Le nombre de pays de l\'Union européenne :', r: '27', f: ['6', '12'], e: '<strong>27</strong> pays.' },
    { q: 'Le traité qui crée la Communauté économique européenne en 1957 :', r: 'le traité de Rome', f: ['le traité de Maastricht', 'le traité de Versailles'], e: 'Le <strong>traité de Rome</strong> (1957) ; l\'Union européenne naît à <strong>Maastricht</strong> (1992).' },
    { q: 'Les câbles qui font passer Internet entre les continents sont…', r: 'au fond des océans', f: ['dans l\'espace', 'sous les routes seulement'], e: 'Les <strong>câbles sous-marins</strong>.' },
    { q: 'Un aliment fabriqué à partir de produits agricoles :', r: 'un produit transformé', f: ['un produit brut', 'un produit frais'], e: 'Un <strong>produit transformé</strong> (pain, yaourt…).' },
  ],
  '65-histoire': [
    ...quizDates(H65_REPERES),
    { q: 'Le roi de l\'Égypte ancienne :', r: 'le pharaon', f: ['le calife', 'le consul'], e: 'Le <strong>pharaon</strong>.' },
    { q: 'L\'écriture de la Mésopotamie :', r: 'le cunéiforme', f: ['les hiéroglyphes', 'l\'alphabet latin'], e: 'Le <strong>cunéiforme</strong> ; en Égypte, les <strong>hiéroglyphes</strong>.' },
    { q: 'La croyance en un dieu unique :', r: 'le monothéisme', f: ['le polythéisme', 'l\'humanisme'], e: 'Le <strong>monothéisme</strong> ; plusieurs dieux : le <strong>polythéisme</strong>.' },
    { q: 'Une ville indépendante qui gouverne les terres autour d\'elle :', r: 'une cité-État', f: ['un empire', 'un oppidum'], e: 'Une <strong>cité-État</strong> (Ur, Athènes).' },
    { q: 'Le pouvoir des citoyens, à Athènes :', r: 'la démocratie', f: ['la monarchie', 'la tyrannie'], e: 'La <strong>démocratie</strong>.' },
    { q: 'Une ville gauloise fortifiée sur une hauteur :', r: 'un oppidum', f: ['un forum', 'un sanctuaire'], e: 'Un <strong>oppidum</strong> (Bibracte).' },
    { q: 'L\'adoption par les Gaulois de la langue et des modes de vie romains :', r: 'la romanisation', f: ['la colonisation', 'la Réforme'], e: 'La <strong>romanisation</strong>.' },
    { q: 'Le livre sacré des musulmans :', r: 'le Coran', f: ['la Torah', 'les Évangiles'], e: 'Le <strong>Coran</strong>.' },
    { q: 'Celui qui reçoit un fief et jure fidélité à son seigneur :', r: 'le vassal', f: ['le suzerain', 'le serf'], e: 'Le <strong>vassal</strong> ; celui qui donne le fief : le <strong>suzerain</strong>.' },
    { q: 'Le mouvement de Luther qui rompt avec l\'Église catholique :', r: 'la Réforme protestante', f: ['la Renaissance', 'la croisade'], e: 'La <strong>Réforme</strong>.' },
    { q: 'Les savants qui relisent les auteurs antiques au XVIe siècle :', r: 'les humanistes', f: ['les philosophes des Lumières', 'les scribes'], e: 'Les <strong>humanistes</strong> (Érasme).' },
  ],
  '65-geo': [
    { q: 'La ligne qui sépare les hémisphères Nord et Sud :', r: 'l\'équateur', f: ['le méridien de Greenwich', 'le tropique du Cancer'], e: 'L\'<strong>équateur</strong>.' },
    { q: 'Le méridien d\'origine (longitude 0°) :', r: 'le méridien de Greenwich', f: ['l\'équateur', 'le méridien de Paris'], e: 'Le méridien de <strong>Greenwich</strong>.' },
    { q: 'Les trois grands foyers de peuplement :', r: 'Asie de l\'Est, Asie du Sud, Europe', f: ['Sahara, Amazonie, Antarctique', 'Amérique, Afrique, Océanie'], e: 'Asie de l\'Est, Asie du Sud, Europe.' },
    { q: 'Naissances − décès = …', r: 'le solde naturel', f: ['le solde migratoire', 'le taux de natalité'], e: 'Le <strong>solde naturel</strong>.' },
    { q: 'Arrivées − départs = …', r: 'le solde migratoire', f: ['le solde naturel', 'l\'espérance de vie'], e: 'Le <strong>solde migratoire</strong>.' },
    { q: 'Une très grande ville qui concentre population, richesses et pouvoirs :', r: 'une métropole', f: ['une mégalopole', 'un village'], e: 'Une <strong>métropole</strong>.' },
    { q: 'Les trois déserts chauds du programme :', r: 'Atacama, Gobi, Sahara', f: ['Arctique, Antarctique, Sahara', 'Amazonie, Congo, Indonésie'], e: 'Atacama, Gobi, Sahara ; déserts froids : Antarctique et Arctique.' },
    { q: 'Les trois grandes forêts tropicales :', r: 'Amazonie, bassin du Congo, Indonésie', f: ['Alpes, Andes, Himalaya', 'Sahara, Gobi, Atacama'], e: 'Amazonie, Congo, Indonésie.' },
    { q: 'Aléa × vulnérabilité = …', r: 'le risque', f: ['la catastrophe', 'la prévention'], e: 'Le <strong>risque</strong>.' },
    { q: 'L\'indicateur qui mesure le développement (revenu, santé, éducation) :', r: 'l\'IDH', f: ['le PIB', 'le taux de natalité'], e: 'L\'<strong>IDH</strong>, indice de développement humain.' },
    { q: 'Une énergie qui ne s\'épuise pas :', r: 'une énergie renouvelable', f: ['une énergie fossile', 'une énergie nucléaire'], e: 'Une énergie <strong>renouvelable</strong> (soleil, vent, eau).' },
    { q: 'Répondre aux besoins présents sans compromettre ceux des générations futures :', r: 'le développement durable', f: ['la croissance', 'la mondialisation'], e: 'Le <strong>développement durable</strong>.' },
    { q: 'Le phénomène qui réchauffe la Terre, renforcé par le CO₂ :', r: 'l\'effet de serre', f: ['la couche d\'ozone', 'la marée'], e: 'L\'<strong>effet de serre</strong>.' },
  ],
  '43-histoire': [
    ...quizDates(H43_REPERES),
    { q: 'Le philosophe de la séparation des pouvoirs :', r: 'Montesquieu', f: ['Voltaire', 'Rousseau'], e: '<strong>Montesquieu</strong>.' },
    { q: 'Le vote réservé aux plus riches (avant 1848) :', r: 'le suffrage censitaire', f: ['le suffrage universel', 'le plébiscite'], e: 'Le <strong>suffrage censitaire</strong>.' },
    { q: 'Une guerre qui mobilise toute la société :', r: 'une guerre totale', f: ['une guerre froide', 'une guerre civile'], e: 'Une <strong>guerre totale</strong>.' },
    { q: 'Un régime qui veut contrôler toute la société (parti unique, propagande, terreur) :', r: 'un régime totalitaire', f: ['une démocratie', 'une monarchie constitutionnelle'], e: 'Un régime <strong>totalitaire</strong> (URSS de Staline, Allemagne nazie).' },
    { q: 'L\'extermination des Juifs d\'Europe par les nazis :', r: 'la Shoah', f: ['la Commune', 'la décolonisation'], e: 'La <strong>Shoah</strong>.' },
    { q: 'L\'affrontement des États-Unis et de l\'URSS de 1947 à 1991 :', r: 'la guerre froide', f: ['la guerre totale', 'la Grande Guerre'], e: 'La <strong>guerre froide</strong>.' },
    { q: 'L\'accès des colonies à l\'indépendance :', r: 'la décolonisation', f: ['la colonisation', 'la mondialisation'], e: 'La <strong>décolonisation</strong>.' },
    { q: 'Quand le pouvoir passe pacifiquement d\'un camp politique à l\'autre :', r: 'l\'alternance', f: ['la cohabitation', 'le coup d\'État'], e: 'L\'<strong>alternance</strong> (1981).' },
    { q: 'Un président et un Premier ministre de camps opposés :', r: 'la cohabitation', f: ['l\'alternance', 'la dissolution'], e: 'La <strong>cohabitation</strong> (1986).' },
  ],
  '43-geo': [
    { q: 'L\'extension des villes sur les campagnes :', r: 'l\'étalement urbain', f: ['l\'exode rural', 'la métropolisation'], e: 'L\'<strong>étalement urbain</strong>.' },
    { q: 'Une ville qui commande l\'économie mondiale (New York, Londres, Tokyo) :', r: 'une ville mondiale', f: ['une ville moyenne', 'une ville nouvelle'], e: 'Une <strong>ville mondiale</strong>.' },
    { q: 'Une personne qui vit dans un autre pays que son pays de naissance :', r: 'un migrant international', f: ['un touriste', 'un navetteur'], e: 'Un <strong>migrant</strong> international.' },
    { q: 'Une personne qui fuit la guerre ou les persécutions :', r: 'un réfugié', f: ['un expatrié', 'un touriste'], e: 'Un <strong>réfugié</strong>.' },
    { q: 'L\'importance croissante des mers dans les échanges :', r: 'la maritimisation', f: ['la littoralisation', 'la mondialisation financière'], e: 'La <strong>maritimisation</strong>.' },
    { q: 'L\'espace maritime exploité par un État jusqu\'à 200 milles :', r: 'la ZEE', f: ['les eaux internationales', 'le plateau continental'], e: 'La <strong>zone économique exclusive</strong>.' },
    { q: 'La « ceinture du soleil » des États-Unis :', r: 'la Sun Belt', f: ['la Rust Belt', 'la Megalopolis'], e: 'La <strong>Sun Belt</strong>.' },
    { q: 'L\'installation de citadins dans les communes rurales autour des villes :', r: 'la périurbanisation', f: ['l\'exode rural', 'la gentrification'], e: 'La <strong>périurbanisation</strong>.' },
    { q: 'Un lieu qui associe recherche et industrie de pointe :', r: 'un technopôle', f: ['une zone commerciale', 'un port'], e: 'Un <strong>technopôle</strong> (Sophia-Antipolis).' },
    { q: 'Agir pour réduire les inégalités entre territoires :', r: 'aménager le territoire', f: ['décentraliser l\'État', 'mondialiser'], e: 'L\'<strong>aménagement du territoire</strong>.' },
    { q: 'L\'espace de libre circulation des personnes en Europe :', r: 'l\'espace Schengen', f: ['la zone euro', 'l\'OTAN'], e: 'L\'<strong>espace Schengen</strong>.' },
    { q: 'Le pays qui a quitté l\'Union européenne en 2020 :', r: 'le Royaume-Uni', f: ['la Suisse', 'la Norvège'], e: 'Le <strong>Royaume-Uni</strong> (Brexit).' },
    { q: 'L\'axe le plus riche d\'Europe, de Londres à Milan :', r: 'la dorsale européenne', f: ['l\'arc atlantique', 'la diagonale du vide'], e: 'La <strong>dorsale européenne</strong>.' },
  ],
};

/* v4 : l'EMC */
Object.assign(QUIZ, {
  'ce-emc': [
    { q: 'La devise de la République :', r: 'Liberté, Égalité, Fraternité', f: ['Paix, Travail, Patrie', 'Un pour tous, tous pour un'], e: '<strong>Liberté, Égalité, Fraternité</strong>.' },
    { q: 'Les couleurs du drapeau français :', r: 'bleu, blanc, rouge', f: ['vert, blanc, rouge', 'bleu, jaune, rouge'], e: 'Le drapeau <strong>tricolore</strong>.' },
    { q: 'L\'hymne national :', r: 'La Marseillaise', f: ['Le Chant du départ', 'Au clair de la lune'], e: '<strong>La Marseillaise</strong>.' },
    { q: 'La femme qui représente la République :', r: 'Marianne', f: ['Jeanne d\'Arc', 'Clio'], e: '<strong>Marianne</strong>.' },
    { q: 'La fête nationale :', r: 'le 14 juillet', f: ['le 8 mai', 'le 1er mai'], e: 'Le <strong>14 juillet</strong>.' },
    { q: 'Celui qui dirige la commune :', r: 'le maire', f: ['le préfet', 'le président'], e: 'Le <strong>maire</strong>, avec le conseil municipal.' },
    { q: 'Celui qui est à la tête de l\'État :', r: 'le président de la République', f: ['le maire', 'le Premier ministre'], e: 'Le <strong>président de la République</strong>.' },
    { q: 'La joie, la peur, la colère, la tristesse sont des…', r: 'émotions', f: ['règles', 'symboles'], e: 'Des <strong>émotions</strong>.' },
    { q: 'Les petits gestes pour protéger la planète :', r: 'les écogestes', f: ['les règles de politesse', 'les jeux de cour'], e: 'Les <strong>écogestes</strong>.' },
    { q: 'Demander avant de toucher quelqu\'un et respecter son « non », c\'est respecter son…', r: 'consentement', f: ['emploi du temps', 'drapeau'], e: 'Le <strong>consentement</strong>.' },
    { q: 'Ce qui appartient à tous et sert à tous :', r: 'le bien commun', f: ['la propriété privée', 'l\'argent de poche'], e: 'Le <strong>bien commun</strong>.' },
    { q: 'Si quelqu\'un te fait du mal à l\'école, tu en parles…', r: 'à un adulte', f: ['à personne', 'seulement à ton chat'], e: 'Toujours en parler à un <strong>adulte</strong>.' },
  ],
  'cm-emc': [
    { q: 'L\'année de la Convention internationale des droits de l\'enfant :', r: '1989', f: ['1789', '1905'], e: '<strong>1989</strong> (20 novembre).' },
    { q: 'Le numéro pour un enfant en danger :', r: '119', f: ['112', '18'], e: 'Le <strong>119</strong>.' },
    { q: 'Le numéro contre le harcèlement :', r: '3018', f: ['3615', '119'], e: 'Le <strong>3018</strong>.' },
    { q: 'Traiter quelqu\'un moins bien à cause de son origine, de sa religion, de son handicap :', r: 'une discrimination', f: ['une solidarité', 'une élection'], e: 'Une <strong>discrimination</strong>, punie par la loi.' },
    { q: 'L\'âge pour voter en France :', r: '18 ans', f: ['16 ans', '21 ans'], e: '<strong>18 ans</strong> (depuis 1974).' },
    { q: 'Les deux assemblées du Parlement :', r: 'l\'Assemblée nationale et le Sénat', f: ['le conseil municipal et la mairie', 'l\'Élysée et Matignon'], e: 'L\'<strong>Assemblée nationale</strong> et le <strong>Sénat</strong>.' },
    { q: 'La ville où siège le Parlement européen :', r: 'Strasbourg', f: ['Paris', 'Genève'], e: '<strong>Strasbourg</strong>.' },
    { q: 'La neutralité de l\'école face aux religions :', r: 'la laïcité', f: ['la solidarité', 'la parité'], e: 'La <strong>laïcité</strong>.' },
    { q: 'Se souvenir des morts des guerres lors des cérémonies civiques :', r: 'le devoir de mémoire', f: ['le devoir de vacances', 'le droit de grève'], e: 'Le <strong>devoir de mémoire</strong>.' },
    { q: 'L\'élève élu pour représenter sa classe :', r: 'le délégué', f: ['le meilleur élève', 'le maire'], e: 'Le <strong>délégué de classe</strong>.' },
    { q: 'Aider ceux qui en ont besoin :', r: 'la solidarité', f: ['la discrimination', 'la concurrence'], e: 'La <strong>solidarité</strong>.' },
    { q: 'Respecter les règles et agir pour le bien de tous :', r: 'le civisme', f: ['l\'égoïsme', 'l\'incivilité'], e: 'Le <strong>civisme</strong>.' },
  ],
  '65-emc': [
    { q: 'Des citoyens qui élisent des représentants :', r: 'la démocratie représentative', f: ['la monarchie absolue', 'la dictature'], e: 'La <strong>démocratie représentative</strong>.' },
    { q: 'L\'année de la loi de séparation des Églises et de l\'État :', r: '1905', f: ['1789', '1958'], e: '<strong>1905</strong>.' },
    { q: 'L\'année de la Charte de la laïcité à l\'École :', r: '2013', f: ['1905', '1881'], e: '<strong>2013</strong>.' },
    { q: 'Le règlement européen qui protège les données personnelles :', r: 'le RGPD', f: ['le Code noir', 'la CIDE'], e: 'Le <strong>RGPD</strong> (2018).' },
    { q: 'L\'autrice de la Déclaration des droits de la femme et de la citoyenne (1791) :', r: 'Olympe de Gouges', f: ['Simone Veil', 'Louise Michel'], e: '<strong>Olympe de Gouges</strong>.' },
    { q: 'Autant de femmes que d\'hommes candidats aux élections :', r: 'la parité', f: ['la laïcité', 'la fraternité'], e: 'La <strong>parité</strong> (loi de 2000).' },
    { q: 'L\'année de création de la Sécurité sociale :', r: '1945', f: ['1905', '1981'], e: '<strong>1945</strong>.' },
    { q: 'La loi qui garantit la liberté d\'association :', r: 'la loi de 1901', f: ['la loi de 1905', 'la loi de 1884'], e: 'La loi de <strong>1901</strong>.' },
    { q: 'Le lien de solidarité entre les citoyens :', r: 'la fraternité', f: ['l\'égalité', 'la liberté'], e: 'La <strong>fraternité</strong>.' },
    { q: 'Selon le Code civil, les animaux sont des…', r: 'êtres vivants doués de sensibilité', f: ['objets', 'personnes'], e: 'Des <strong>êtres vivants doués de sensibilité</strong> (2015).' },
    { q: 'Agir pour le bien de tous plutôt que pour soi :', r: 'servir l\'intérêt général', f: ['défendre son intérêt personnel', 'faire du commerce'], e: 'Servir l\'<strong>intérêt général</strong>.' },
  ],
  '43-emc': [
    { q: 'Un État où tout le monde, l\'État compris, respecte le droit :', r: 'un État de droit', f: ['une dictature', 'une monarchie absolue'], e: 'Un <strong>État de droit</strong>.' },
    { q: 'Être considéré innocent tant qu\'on n\'a pas été jugé coupable :', r: 'la présomption d\'innocence', f: ['la peine de mort', 'le droit de grève'], e: 'La <strong>présomption d\'innocence</strong>.' },
    { q: 'L\'année de l\'abolition de la peine de mort :', r: '1981', f: ['1945', '1789'], e: '<strong>1981</strong>.' },
    { q: 'Le tribunal qui juge les crimes avec des jurés :', r: 'la cour d\'assises', f: ['le tribunal de police', 'le Conseil constitutionnel'], e: 'La <strong>cour d\'assises</strong>.' },
    { q: 'L\'année de la Constitution de la Ve République :', r: '1958', f: ['1946', '1875'], e: '<strong>1958</strong> (4 octobre).' },
    { q: 'La durée du mandat du président de la République :', r: '5 ans', f: ['7 ans', '6 ans'], e: '<strong>5 ans</strong> (le quinquennat).' },
    { q: 'Le nombre de députés :', r: '577', f: ['348', '100'], e: '<strong>577</strong>.' },
    { q: 'Le nombre de sénateurs :', r: '348', f: ['577', '27'], e: '<strong>348</strong>.' },
    { q: 'Ceux qui votent les lois :', r: 'le Parlement', f: ['le président seul', 'les juges'], e: 'Le <strong>Parlement</strong>.' },
    { q: 'L\'institution qui vérifie que les lois respectent la Constitution :', r: 'le Conseil constitutionnel', f: ['le Conseil d\'État', 'le Sénat'], e: 'Le <strong>Conseil constitutionnel</strong>.' },
    { q: 'Une information qu\'on peut vérifier :', r: 'un fait', f: ['une opinion', 'une croyance'], e: 'Un <strong>fait</strong>.' },
    { q: 'Celui qui révèle une menace grave pour l\'intérêt général :', r: 'un lanceur d\'alerte', f: ['un influenceur', 'un procureur'], e: 'Un <strong>lanceur d\'alerte</strong>.' },
    { q: 'L\'année de la loi qui autorise les syndicats :', r: '1884', f: ['1901', '1936'], e: '<strong>1884</strong>.' },
  ],
});

function questionsQuiz(cle, n) {
  return shuffle(QUIZ[cle]).slice(0, n).map((x) => {
    const base = { enonce: `<span class="mm-cours">Question de cours</span>${x.q.replace(/…/, '<span class="mm-trou">…</span>')}`, voix: x.v || x.q.replace(/…/g, ''), explication: x.e, notion: 'Quiz de cours', court: x.q.replace(/<[^>]+>/g, '').slice(0, 90) };
    return { ...base, choix: shuffle([x.r, ...x.f]).map((v) => ({ v, html: v })), bonne: x.r, rep: x.r };
  });
}
const NOTION_QUIZ = {};

/* ------------------------------------------------------------
   L'ACCUEIL : les quatre onglets de niveau, les deux parties (Histoire, Géographie), la liste des exercices
   ------------------------------------------------------------ */
let classeAccueil = (() => { try { return localStorage.getItem('mnemohistogeo-classe') || 'ce'; } catch (e) { return 'ce'; } })();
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
      ? '<p class="home-etape"><strong>Retenir</strong> : le quiz de cours (les questions à savoir par cœur, toujours les mêmes) et le quiz de culture (personnages, métiers, œuvres d\'art… de cette page).</p>'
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
    try { localStorage.setItem('mnemohistogeo-classe', classeAccueil); } catch (e) {}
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

/* Mosaïque de l'accueil, comme dans Mnemart : des images floutées et pâlies, nettes au survol.
   MNEMOHISTOGEO v1 : des œuvres et des images libres de Wikimedia Commons (comme MNEMOTEXTES), en attendant
   le dossier « mosaïque » de Stéphane. Au centre, sur deux cases, le Sacre de Napoléon. */
const BG_MOSAIC_CENTRE = 'Jacques-Louis David - Le Sacre de Napoléon.jpg';
const BG_MOSAIC_FILES = [
  'Lascaux painting.jpg', 'Blue Marble Western Hemisphere.jpg', 'Leo von Klenze - The Acropolis at Athens - WGA12199.jpg', 'Les Très Riches Heures du duc de Berry mars.jpg',
  'Magellan expedition by Stradanus.jpg', 'Eugène Delacroix - La liberté guidant le peuple.jpg', 'Le pont du Gard - Hubert Robert - Musée du Louvre Peintures INV 7650.jpg', 'Ganges River Delta, Bangladesh, India.jpg',
  'Vernet-port-Bordeaux.jpg', 'Prise de la Bastille.jpg',
];
function initMosaic() {
  const c = $('bg-mosaic');
  const tuile = (f, cl) => `<div class="bg-tile${cl ? ` ${cl}` : ''}"><img src="${/\//.test(f) || !/\s|[A-Z]/.test(f) ? `assets/mosaique/${f}` : commonsUrl(f, 400)}" alt="" loading="lazy" draggable="false" onerror="this.style.visibility='hidden'" /></div>`;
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
    do { q = GEN[g](p); cle = `${q.enonce}|${q.rep}|${q.figure || ''}`; essai += 1; } while (vus.has(cle) && essai < 30);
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
    z.innerHTML = `<form class="mm-saisie" id="mm-form" autocomplete="off"><input id="mm-input" name="mm-reponse-calcul" type="text" inputmode="${q.saisie.h || q.saisie.neg ? 'text' : 'decimal'}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" aria-label="Ta réponse" placeholder="${q.saisie.h ? '15 h 45' : '?'}" />${q.saisie.unite ? `<span class="mm-unite">${q.saisie.unite}</span>` : ''}</form>
      <p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p>
      ${calc ? '<p id="mm-calcul" class="mm-calcul hidden" aria-live="polite"></p>' : ''}
      <div class="mm-clavier${calc ? ' calc' : (q.saisie.h || q.saisie.neg ? ' avec-h' : '')}">${(calc ? touchesCalculatrice : touchesClavier)(q.saisie.h, q.saisie.neg).map((t) => `<button type="button" class="mm-touche${/^[+−×÷]$/.test(t) && calc ? ' op' : ''}${t === '=' ? ' egal' : ''}" data-t="${t}"${t === '=' ? ` style="grid-column:span ${3 - (q.saisie.neg ? 1 : 0) - (q.saisie.h ? 1 : 0)}"` : ''}>${t}</button>`).join('')}</div>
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
  if (q.saisie && !sansCalculatrice(q) && contientOperation(inp.value)) faisLeCalcul(inp);   /* v14 : un calcul dans la case est d'abord calculé */
  const brut = inp.value.trim();
  if (!brut) { montreIndice('Écris d\'abord ta réponse.'); return; }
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
  /* v14 : le sorcier parle dans la marge de droite, il ne cache plus le tableau : il ne part plus tout seul */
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
  /* v14 : l'explication s'écrit sur le tableau, sous la question et la figure ; la marge de droite garde la
     consigne, les réponses et les sorciers */
  $('nat-sentence').insertAdjacentHTML('beforeend', `<span class="mm-explic-tableau">${nbspFr(q.explication)}</span>`);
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
const explicationDite = () => voixMaths(String(game.questions[game.index]?.explication || '').replace(/<table[\s\S]*?<\/table>/g, ' ').replace(/•/g, ''));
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
  const id = content ? pick(['fiole', 'loupe']) : pick(['circuit', 'piste']);
  const pe = playerProfile?.enfant?.photo;
  $('results-character').innerHTML = characterSvg(id) + (pe ? `<img class="results-photo" src="${pe}" alt="" />` : '');
  $('results-title').textContent = `${s} bonne${s > 1 ? 's' : ''} réponse${s > 1 ? 's' : ''} sur ${n}`;
  const E = playerProfile?.enfant?.prenom;
  const adultes = (playerProfile?.adultes || []).filter((a) => a.lien);
  const a = adultes.length ? pick(adultes) : null;
  const famille = a ? ` ${fillMessage('{Adulte} sera très {fier} de toi !', null, a)}` : '';
  const parole = s === n ? (E ? `Un sans-faute, ${E} ! Tu es un vrai historien !${famille}` : 'Un sans-faute ! Tu es un grand sorcier de l\'histoire !')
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
   SCORES : enregistrés dans le compte (users/{identifiant}/mnemohistogeo), et envoyés par e-mail à la famille
   (par la messagerie de l'appareil : le site n'a pas de serveur, il ne peut pas expédier un e-mail tout seul).
   ------------------------------------------------------------ */
const SITE_URL = 'https://mnemeducation.fr/sciences/';
let lastResult = null;
async function saveScore(r) {
  if (!currentUser || !db) return;
  const id = `score-${Date.now()}`;
  try {
    await db.collection('users').doc(currentUser.uid).collection('mnemohistogeo').doc(id)
      .set({ type: 'score', ...r, creeLe: firebase.firestore.FieldValue.serverTimestamp() });
  } catch (e) { console.warn('Enregistrement du score', e); }
}
async function loadScores() {
  if (!currentUser || !db) return [];
  try {
    const snap = await db.collection('users').doc(currentUser.uid).collection('mnemohistogeo').where('type', '==', 'score').get();
    return snap.docs.map((d) => ({ ...d.data(), _id: d.id })).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  } catch (e) { console.warn('Lecture des scores', e); return []; }
}
const ligneErreur = (e) => `- ${e.question} : c'était ${e.bonne}, et j'avais répondu ${e.choisie}.`;
function scoreMessage(r) {
  const E = playerProfile?.enfant?.prenom || '';
  const l = [`J'ai fait l'exercice « ${r.jeu} » sur MNEMOHISTOGEO.`, `Mon score : ${r.score} bonne${r.score > 1 ? 's' : ''} réponse${r.score > 1 ? 's' : ''} du premier coup sur ${r.total}.`];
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
  wireSendBox('esend', () => `${E ? E + ' : ' : ''}mon score sur MNEMOHISTOGEO (${fmtPts(lastResult.score)}/${lastResult.total})`, async () => scoreMessage(lastResult));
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
  showFiche(`fiche-${p || 'matiere'}.html`);
  $('fiche-modal').classList.remove('hidden');
}
document.querySelectorAll('.fiche-tab').forEach((b) => b.addEventListener('click', () => showFiche(b.dataset.fiche)));

/* ------------------------------------------------------------
   COMPTES (Firebase, le même service que Mnemart)
   Pourquoi le même : la connexion par e-mail fonctionne déjà pour Mnemart, il n'y a rien de nouveau
   à configurer. Les données de MNEMOHISTOGEO sont rangées à part, dans
   users/{identifiant}/mnemohistogeo/profil : elles ne se mélangent pas aux scores de Mnemart.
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
      <span><b>Les sorciers encouragent le joueur</b> (option plutôt réservée aux enfants).<br>Après chaque réponse, un sorcier apparaît ; les prénoms servent à personnaliser ses encouragements (« Joseph, tu es un génie des sciences ! », « Ton papa Marc sera fier de toi ! »).</span></label>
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

const localKey = (uid) => `mnemohistogeo-profil-${uid}`;
async function loadProfile(uid) {
  let p = null;
  try { const snap = await db.collection('users').doc(uid).collection('mnemohistogeo').doc('profil').get(); if (snap.exists) p = snap.data(); } catch (e) { console.warn('Lecture de la fiche', e); }
  if (!p) { try { p = JSON.parse(localStorage.getItem(localKey(uid)) || 'null'); } catch (e) {} }
  /* v5 : pas encore de fiche ici ? On reprend celle des autres applications de Mneméducation (même compte, même enfant),
     d'abord sur l'appareil, puis en ligne. */
  const AUTRES = ['mnemotextes', 'mnemosciences', 'mnemomaths', 'mnemortho', 'mnemogram'];
  if (!p) {
    for (const app of AUTRES) {
      try { p = JSON.parse(localStorage.getItem(`${app}-profil-${uid}`) || 'null'); } catch (e) {}
      if (p) break;
    }
  }
  if (!p) {
    for (const app of AUTRES) {
      try { const snap = await db.collection('users').doc(uid).collection(app).doc('profil').get(); if (snap.exists) { p = snap.data(); break; } } catch (e) {}
    }
  }
  if (p) { delete p.misAJour; try { localStorage.setItem(localKey(uid), JSON.stringify(p)); } catch (e) {} }
  return p;
}
async function saveProfile(uid, p) {
  try { localStorage.setItem(localKey(uid), JSON.stringify(p)); } catch (e) {}
  await db.collection('users').doc(uid).collection('mnemohistogeo').doc('profil')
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
    wireSendButtons('psend-list', 'pscore', () => `${E ? E + ' : ' : ''}mes scores sur MNEMOHISTOGEO`, async () => scoresMessage(await loadScores()));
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
    try { await db.collection('users').doc(currentUser.uid).collection('mnemohistogeo').doc(b.dataset.id).delete(); }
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
  const intro = taux >= 80 ? `Bravo ! Tu as trouvé ${taux} % des réponses du premier coup : tu connais très bien tes leçons de sciences.`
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
        <div class="rp-eyebrow">MNEMOHISTOGEO</div>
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
        <span class="rp-foot rp-sign">L'histoire et la géographie à travers la mémoire<br><strong>MNEMOHISTOGEO</strong></span>
      </div>
    </div>`;
}
function bilanMessage(scores) {
  const A = analyseScores(scores);
  const E = playerProfile?.enfant?.prenom || '';
  const taux = A.questions ? Math.round((A.bonnes / A.questions) * 100) : 0;
  const l = [`Mon bilan sur MNEMOHISTOGEO : ${A.list.length} partie${A.list.length > 1 ? 's' : ''}, ${taux} % des réponses trouvées du premier coup.`, ''];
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
  const l = ['Mes derniers scores sur MNEMOHISTOGEO :', ''];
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
const bilanSubject = () => `${playerProfile?.enfant?.prenom ? playerProfile.enfant.prenom + ' : ' : ''}mon bilan sur MNEMOHISTOGEO`;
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
   v13 : « MES DONNÉES » — chacun efface lui-même ses scores, ses données MNEMOHISTOGEO, ou son compte entier,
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
    if (!currentUser || !confirm('Effacer tous les scores MNEMOHISTOGEO de ce compte ? Le bilan de progression repartira de zéro.')) return;
    try { const n = await deleteCollection('mnemohistogeo', (d) => d.type === 'score'); setDataMsg('ok', `${n} score${n > 1 ? 's' : ''} effacé${n > 1 ? 's' : ''}.`); renderScoreHistory(); }
    catch (e) { setDataMsg('err', 'Les scores n\'ont pas pu être effacés. Réessayez.'); }
  });
  $('data-del-mnemohistogeo').addEventListener('click', async () => {
    if (!currentUser || !confirm('Effacer toutes vos données MNEMOHISTOGEO : la fiche du joueur, les photos, les proches et tous les scores ?\n\nLe compte lui-même est gardé (vous pourrez toujours vous connecter, ici, sur MNEMOGRAM et sur MNEMART).')) return;
    try {
      await deleteCollection('mnemohistogeo');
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
    if (!confirm('Dernière vérification : supprimer définitivement ce compte, pour toutes les applications de Mneméducation et pour MNEMART ? Cette action ne peut pas être annulée.')) return;
    try {
      const cred = firebase.auth.EmailAuthProvider.credential(currentUser.email, pw);
      await currentUser.reauthenticateWithCredential(cred);
      for (const c of ['mnemohistogeo', 'mnemotextes', 'mnemortho', 'mnemosciences', 'mnemomaths', 'mnemogram', 'scores', 'atelier']) { try { await deleteCollection(c); } catch (e) { console.warn('Effacement', c, e); } }
      try { localStorage.removeItem(localKey(currentUser.uid)); } catch (e) {}
      await currentUser.delete();
      $('profile-modal').classList.add('hidden');
      alert('Votre compte a été supprimé. Merci d\'avoir joué avec MNEMOHISTOGEO !');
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
        /* v5 (Stéphane) : la fiche du joueur ne s'ouvre plus toute seule au démarrage ; on la remplit dans « Mon compte » 👤. */
      }
    }
    updateAccountBar();
  });
}
let pendingProfile = null;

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
let ambiance = ''; try { ambiance = localStorage.getItem('mnemohistogeo-ambiance') || ''; } catch (e) {}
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
  try { localStorage.setItem('mnemohistogeo-ambiance', ambiance); } catch (e) {}
}));
/* v14 : DROITIER OU GAUCHER (comme dans MNEMART) — la marge (consigne, réponses, sorciers) passe à droite ou à gauche
   du tableau. Pourquoi : un gaucher qui touche l'écran ou tient la souris de la main gauche ne doit pas cacher le
   tableau avec son bras. Le choix est gardé sur l'appareil, sous le même nom pour MNEMOGRAM, MNEMOMATHS,
   MNEMOHISTOGEO et MNEMORTHO (même site) : il suffit de le régler une fois. */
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
   MON COMPTE, SUR LE MODÈLE DE MNEMART (v15 de MNEMOHISTOGEO)
   Pourquoi : Stéphane veut, dans toutes les applications MNEMO, le même chemin que dans Mnemart :
   une page d'accueil du compte (photo, adresse, quatre boutons), puis une page par sujet, avec
   « Effacer la sélection » et « Retour à la page d'accueil de mon compte ».
   Ce qui n'a pas de sens ici a été retiré (chronomètre, drapeaux, micro, configurations enregistrées) ;
   à la place des configurations, la fiche du joueur (prénoms des proches pour les sorciers, e-mails).
   Les réglages communs à toutes les applications MNEMO (même site) sont rangés sous le même nom :
   « handedness » (droitier / gaucher, comme Mnemart) et « mnemo-voix » (la voix choisie).
   ------------------------------------------------------------ */
const MC_APP = 'mnemohistogeo';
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
   LA PETITE CALCULATRICE (MNEMOHISTOGEO v16, comme dans MNEMOMATHS v14)
   Retour de Stéphane (sur MNEMOMATHS) : le pavé de chiffres ne faisait qu'écrire des chiffres ; pour trouver le troisième angle
   d'un triangle, il faut pourtant calculer 54 + 52 = 106, puis 180 − 106 = 74. Le pavé devient donc une
   calculatrice simple, avec les quatre opérations et rien de plus : + − × ÷, « = » et « C » pour effacer.
   On écrit le calcul dans la case (54 + 52), on appuie sur « = » : le résultat le remplace, et le calcul fait
   reste écrit au-dessus. « Valider » avec un calcul dans la case calcule d'abord, puis valide le résultat.
   Comme sur les calculatrices du collège, × et ÷ passent avant + et −.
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
/* ------------------------------------------------------------
   LES DIAPORAMAS DES PERSONNAGES DE L'HISTOIRE (MNEMOHISTOGEO)
   Sur le modèle des savants de MNEMOSCIENCES : le personnage raconte sa vie, à la première personne, en images
   de Wikimedia Commons ; « apres » = l'exercice après lequel le film prend place dans le parcours.
   Liste validée par Stéphane le 15 décembre 2026 (34 films, du CE à la 3e). Fabriqués d'abord : le CM.
   Source : films/cm.py (le texte est assemblé par ce script, les images passent par Special:FilePath).
   ------------------------------------------------------------ */
const DIAPO_INTRO = 'Les grands personnages de l\'histoire racontent leur vie, en images.';
const lisibleParLaVoix = (t) => (typeof voixHisto === 'function' ? voixHisto(t) : t);   /* « Henri IV » → « Henri quatre », « XVIe siècle »… */
const SAVANTS = [
 {
  "niveau": "CE1 – CE2",
  "nom": "Vercingétorix",
  "dates": "vers 80 – 46 av. J.-C.",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "vercingetorix",
  "partie": "histoire",
  "apres": "ce-rome",
  "titre": "Vercingétorix, le chef gaulois",
  "retenir": "Chef des Gaulois, il a résisté à Jules César, puis il a été vaincu à Alésia.",
  "texte": "Je m'appelle Vercingétorix. J'étais un Gaulois, du peuple des Arvernes, dans le Massif central. Il y a plus de deux mille ans, la Gaule était partagée entre de nombreux peuples. Un général romain, Jules César, voulait conquérir toute la Gaule. J'ai réuni beaucoup de peuples gaulois pour lutter ensemble contre lui. Ils m'ont choisi comme chef. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Plateau_de_Gergovie_au_soleil_couchant.jpg?width=1280 | Le plateau de Gergovie, aujourd'hui | enchaîné 10] Près de chez moi, à Gergovie, j'ai battu l'armée de César. C'était une grande victoire. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Mus%C3%A9oParc_Al%C3%A9sia.jpg?width=1280 | Les fortifications romaines reconstruites à Alésia | enchaîné 10] Ensuite, je me suis enfermé avec mes guerriers dans la ville d'Alésia, sur une colline. César a fait construire des murs et des fossés tout autour. Nous n'avions plus rien à manger. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Lionel_Royer_-_Vercingetorix_Throwing_down_His_Weapons_at_the_feet_of_Julius_Caesar.jpg?width=1280 | Vercingétorix jette ses armes aux pieds de César, peint par Lionel Royer | enchaîné 10] Pour sauver mes hommes, je me suis rendu. J'ai jeté mes armes aux pieds de César. Il m'a emmené prisonnier à Rome, et je ne suis jamais revenu. Après Alésia, la Gaule est devenue romaine. Les Gaulois ont appris le latin et ont construit des villes à la romaine. [retour | 5]",
  "questions": [
   {
    "q": "Contre qui Vercingétorix a-t-il combattu ?",
    "r": "Jules César et les Romains",
    "f": [
     "les Francs",
     "les Anglais"
    ],
    "e": "Contre <strong>Jules César</strong>, le général romain."
   },
   {
    "q": "Où Vercingétorix a-t-il été vaincu ?",
    "r": "à Alésia",
    "f": [
     "à Gergovie",
     "à Paris"
    ],
    "e": "À <strong>Alésia</strong>. À Gergovie, il avait gagné."
   },
   {
    "q": "Que s'est-il passé pour la Gaule après Alésia ?",
    "r": "elle est devenue romaine",
    "f": [
     "elle est devenue anglaise",
     "elle a disparu sous la mer"
    ],
    "e": "La Gaule est devenue <strong>romaine</strong>."
   },
   {
    "q": "Où se trouve la grande statue de Vercingétorix ?",
    "r": "sur le site d'Alésia",
    "f": [
     "à Rome",
     "à Versailles"
    ],
    "e": "Sur le site d'<strong>Alésia</strong>, en Bourgogne."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Alise-Sainte-Reine_statue_Vercingetorix_par_Millet_large.jpg?width=1280",
   "leg": "La statue de Vercingétorix, sur le site d'Alésia"
  }
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Charlemagne",
  "dates": "742 – 814",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "charlemagne",
  "partie": "histoire",
  "apres": "ce-royaume",
  "titre": "Charlemagne, l'empereur à la barbe fleurie",
  "retenir": "Roi des Francs devenu empereur en l'an 800, il a ouvert des écoles dans les monastères.",
  "texte": "Je m'appelle Charles. On m'appelle Charlemagne, ce qui veut dire Charles le Grand. Je suis devenu roi des Francs il y a plus de mille deux cents ans. J'ai passé ma vie à cheval, avec mon armée. J'ai conquis de nombreux pays : mon royaume est devenu immense. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Raphael-_Coronation_of_Charlemagne_2.jpg?width=1280 | Le pape couronne Charlemagne, peint par Raphaël | enchaîné 10] Le jour de Noël de l'an 800, à Rome, le pape m'a posé une couronne sur la tête. Je suis devenu empereur. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Het_Karolus-monogram.jpg?width=1280 | Ma signature : les lettres de mon nom, Karolus, en forme de croix | enchaîné 10] Je savais lire, mais j'avais du mal à écrire. Je signais avec les lettres de mon nom, en latin, rangées en forme de croix. Je voulais que les enfants apprennent à lire et à écrire. J'ai demandé aux moines d'ouvrir des écoles dans les monastères. Les moines ont aussi recopié des livres à la main, très lentement. [image: https://commons.wikimedia.org/wiki/Special:FilePath/D%C3%B4me_baroque%2C_cath%C3%A9drale%2C_Aix-la-Chapelle%2C_Allemagne.jpg?width=1280 | La cathédrale d'Aix-la-Chapelle, qui garde ma chapelle | enchaîné 10] Mon palais était à Aix-la-Chapelle, aujourd'hui en Allemagne. J'y ai fait construire une très belle chapelle. C'est là que je repose. [retour | 5]",
  "questions": [
   {
    "q": "Que veut dire le nom Charlemagne ?",
    "r": "Charles le Grand",
    "f": [
     "Charles le Petit",
     "Charles le Chauve"
    ],
    "e": "<strong>Charles le Grand</strong>."
   },
   {
    "q": "En quelle année Charlemagne est-il devenu empereur ?",
    "r": "en l'an 800",
    "f": [
     "en 1789",
     "en 1515"
    ],
    "e": "Le jour de Noël de l'an <strong>800</strong>, à Rome."
   },
   {
    "q": "Qui ouvrait des écoles, à la demande de Charlemagne ?",
    "r": "les moines",
    "f": [
     "les chevaliers",
     "les marchands"
    ],
    "e": "Les <strong>moines</strong>, dans les monastères."
   },
   {
    "q": "Où était le palais de Charlemagne ?",
    "r": "à Aix-la-Chapelle",
    "f": [
     "à Versailles",
     "à Rome"
    ],
    "e": "À <strong>Aix-la-Chapelle</strong>, aujourd'hui en Allemagne."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Albrecht_D%C3%BCrer_-_Emperor_Charlemagne_-_WGA06998.jpg?width=1280",
   "leg": "Charlemagne, imaginé par le peintre Albrecht Dürer, bien après sa mort"
  }
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Jeanne d'Arc",
  "dates": "1412 – 1431",
  "domaine": "Histoire",
  "voix": "femme",
  "id": "jeannedarc",
  "partie": "histoire",
  "apres": "ce-royaume",
  "titre": "Jeanne d'Arc, la jeune fille qui a aidé le roi",
  "retenir": "Pendant la guerre de Cent Ans, elle a délivré Orléans en 1429 et fait sacrer le roi Charles VII à Reims.",
  "texte": "Je m'appelle Jeanne. Je suis née dans un village de Lorraine, Domrémy. J'étais une fille de paysans et je gardais les moutons. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Domr%C3%A9my-la-Pucelle_%2888%29_Maison_natale_de_Jeanne_d%27Arc_03.jpg?width=1280 | Ma maison natale, à Domrémy | enchaîné 10] À cette époque, les Anglais et les Français se faisaient la guerre depuis très longtemps : on l'appelle la guerre de Cent Ans. Les Anglais occupaient une grande partie du royaume. J'ai entendu des voix. Elles me disaient d'aller aider le roi de France. Je n'avais que dix-sept ans. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_image_of_Ch%C3%A2teau_de_Chinon_%28view_from_the_south%29.jpg?width=1280 | Le château de Chinon, où j'ai rencontré le roi | enchaîné 10] Je suis allée voir le roi Charles VII au château de Chinon. Il m'a fait confiance et m'a donné une armée. J'ai porté une armure, comme un chevalier. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Orl%C3%A9ans_-_f%C3%AAtes_johanniques_2018%2C_d%C3%A9fil%C3%A9_%2841%29.jpg?width=1280 | Les fêtes de Jeanne d'Arc, chaque année à Orléans | enchaîné 10] En 1429, j'ai délivré la ville d'Orléans, assiégée par les Anglais. Chaque année, Orléans fait encore une fête pour s'en souvenir. Puis j'ai emmené le roi à Reims, où il a été sacré. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Place_du_Vieux-March%C3%A9%2C_Rouen.jpg?width=1280 | La place du Vieux-Marché, à Rouen | enchaîné 10] L'année suivante, les ennemis m'ont fait prisonnière. Les Anglais m'ont jugée et m'ont fait mourir sur un bûcher, à Rouen, en 1431. J'avais dix-neuf ans. [retour | 5]",
  "questions": [
   {
    "q": "Contre qui Jeanne d'Arc a-t-elle combattu ?",
    "r": "les Anglais",
    "f": [
     "les Romains",
     "les Gaulois"
    ],
    "e": "Contre les <strong>Anglais</strong>, pendant la guerre de Cent Ans."
   },
   {
    "q": "Quelle ville Jeanne d'Arc a-t-elle délivrée en 1429 ?",
    "r": "Orléans",
    "f": [
     "Rouen",
     "Marseille"
    ],
    "e": "La ville d'<strong>Orléans</strong>."
   },
   {
    "q": "Dans quelle ville le roi Charles VII a-t-il été sacré ?",
    "r": "Reims",
    "f": [
     "Paris",
     "Chinon"
    ],
    "e": "À <strong>Reims</strong>, comme les rois avant lui."
   },
   {
    "q": "Où Jeanne d'Arc est-elle née ?",
    "r": "à Domrémy, en Lorraine",
    "f": [
     "à Paris",
     "à Orléans"
    ],
    "e": "À <strong>Domrémy</strong>, un village de Lorraine."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ingres_coronation_charles_vii.jpg?width=1280",
   "leg": "Jeanne d'Arc au sacre de Charles VII, peinte par Ingres"
  }
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Louis XIV",
  "dates": "1638 – 1715",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "louis14",
  "partie": "histoire",
  "apres": "ce-royaume",
  "titre": "Louis XIV, le Roi-Soleil",
  "retenir": "Roi pendant soixante-douze ans, il a gouverné seul et a fait construire le château de Versailles.",
  "texte": "Je m'appelle Louis. Je suis devenu roi de France quand j'avais quatre ans ! Ma mère et un ministre ont gouverné pour moi jusqu'à ce que je sois grand. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Charles_Le_Brun_-_Le_Roi_gouverne_par_lui-m%C3%AAme%2C_1661_-_Google_Art_Project.jpg?width=1280 | Le roi gouverne par lui-même, peint par Charles Le Brun | enchaîné 10] À vingt-deux ans, j'ai décidé de gouverner seul. C'est moi qui prenais toutes les décisions. J'avais choisi le Soleil comme emblème : on m'appelle le Roi-Soleil. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Vue_a%C3%A9rienne_des_jardins_du_ch%C3%A2teau_de_Versailles.jpg?width=1280 | Le château et les jardins de Versailles, vus du ciel | enchaîné 10] J'ai fait construire le château de Versailles, près de Paris, avec d'immenses jardins et des fontaines. Des milliers d'ouvriers y ont travaillé pendant des années. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Chateau_Versailles_Galerie_des_Glaces.jpg?width=1280 | La galerie des Glaces, à Versailles | enchaîné 10] Les nobles vivaient avec moi à Versailles : c'était la cour. Il y avait des fêtes, des ballets, des pièces de théâtre de Molière et de la musique de Lully. J'ai aussi fait beaucoup de guerres. J'ai régné soixante-douze ans : c'est le plus long règne de toute l'histoire de France. Je suis mort à Versailles en 1715. [retour | 5]",
  "questions": [
   {
    "q": "Quel château Louis XIV a-t-il fait construire ?",
    "r": "Versailles",
    "f": [
     "Chambord",
     "Chinon"
    ],
    "e": "Le château de <strong>Versailles</strong>."
   },
   {
    "q": "Comment appelle-t-on Louis XIV ?",
    "r": "le Roi-Soleil",
    "f": [
     "le Roi-Lune",
     "le Roi justicier"
    ],
    "e": "Le <strong>Roi-Soleil</strong>, car il avait choisi le Soleil comme emblème."
   },
   {
    "q": "À quel âge Louis XIV est-il devenu roi ?",
    "r": "à quatre ans",
    "f": [
     "à quarante ans",
     "à vingt ans"
    ],
    "e": "À <strong>quatre ans</strong> : d'autres ont gouverné pour lui au début."
   },
   {
    "q": "Comment s'appelle la grande salle de miroirs de Versailles ?",
    "r": "la galerie des Glaces",
    "f": [
     "la salle des Fêtes",
     "la Sainte-Chapelle"
    ],
    "e": "La <strong>galerie des Glaces</strong>."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Portrait_of_Louis_XIV_of_France_in_Coronation_Robes_%28by_Hyacinthe_Rigaud%29_-_Louvre_Museum.jpg?width=1280",
   "leg": "Louis XIV, peint par Hyacinthe Rigaud"
  }
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Jules Ferry",
  "dates": "1832 – 1893",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "ferry",
  "partie": "histoire",
  "apres": "ce-temps",
  "titre": "Jules Ferry et l'école pour tous",
  "retenir": "Ministre, il a rendu l'école gratuite, obligatoire et laïque, dans les années 1881 et 1882.",
  "texte": "Je m'appelle Jules Ferry. Je suis né dans les Vosges, il y a presque deux cents ans. J'ai été avocat, puis homme politique. À mon époque, beaucoup d'enfants n'allaient pas à l'école. Ils travaillaient aux champs ou à l'usine. Beaucoup ne savaient ni lire ni écrire. Je suis devenu ministre de l'Instruction publique. J'ai fait voter des lois très importantes pour les enfants. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Ecole_%28une_salle_de_classe_au_travail%2C_16-10-12%29_-_btv1b6921817r.jpg?width=1280 | Une salle de classe en 1912 | enchaîné 10] En 1881, l'école publique est devenue gratuite : les parents n'avaient plus rien à payer. En 1882, elle est devenue obligatoire pour tous les enfants, filles et garçons, de six à treize ans. Elle est aussi devenue laïque : on n'y enseigne aucune religion. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Salle_de_classe_ancienne_%C3%A9cole_communale_-_Montrol-S%C3%A9nard.JPG?width=1280 | Une ancienne salle de classe, avec ses pupitres | enchaîné 10] Dans chaque village, on a construit une école. Les élèves écrivaient à la plume, avec de l'encre, sur des pupitres en bois. Les maîtres et les maîtresses étaient formés dans des écoles spéciales. Aujourd'hui, beaucoup d'écoles portent mon nom. Regarde si c'est le cas de la tienne ! [retour | 5]",
  "questions": [
   {
    "q": "Qu'a fait Jules Ferry pour l'école ?",
    "r": "il l'a rendue gratuite, obligatoire et laïque",
    "f": [
     "il l'a fermée le samedi",
     "il a inventé les vacances"
    ],
    "e": "Il a rendu l'école <strong>gratuite, obligatoire et laïque</strong>."
   },
   {
    "q": "Avant les lois de Jules Ferry, que faisaient beaucoup d'enfants ?",
    "r": "ils travaillaient aux champs ou à l'usine",
    "f": [
     "ils allaient tous à l'école",
     "ils partaient en voyage"
    ],
    "e": "Beaucoup <strong>travaillaient</strong> au lieu d'aller à l'école."
   },
   {
    "q": "Avec quoi écrivaient les élèves d'autrefois ?",
    "r": "une plume et de l'encre",
    "f": [
     "un ordinateur",
     "un feutre"
    ],
    "e": "Avec une <strong>plume</strong> trempée dans l'<strong>encre</strong>."
   },
   {
    "q": "Que veut dire « école laïque » ?",
    "r": "on n'y enseigne aucune religion",
    "f": [
     "on y apprend le latin",
     "elle est payante"
    ],
    "e": "Une école <strong>laïque</strong> n'enseigne aucune religion : elle accueille tout le monde."
   }
  ],
  "cours": [
   0,
   2
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/JulesFerryBonnat.jpg?width=1280",
   "leg": "Jules Ferry, peint par Léon Bonnat"
  }
 },
 {
  "niveau": "CE1 – CE2",
  "nom": "Marco Polo",
  "dates": "1254 – 1324",
  "domaine": "Géographie",
  "voix": "homme",
  "id": "marcopolo",
  "partie": "geo",
  "apres": "ce-peuplee",
  "titre": "Marco Polo, le voyage jusqu'en Chine",
  "retenir": "Marchand de Venise, il a voyagé jusqu'en Chine et a raconté son voyage dans le Livre des merveilles.",
  "texte": "Je m'appelle Marco Polo. Je suis né à Venise, en Italie, une ville construite sur l'eau, avec des canaux à la place des rues. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Panorama_of_Canal_Grande_and_Ponte_di_Rialto%2C_Venice_-_September_2017.jpg?width=1280 | Le Grand Canal de Venise, aujourd'hui | enchaîné 10] Mon père et mon oncle étaient marchands. Quand j'avais dix-sept ans, ils m'ont emmené avec eux vers l'Asie, très loin à l'est. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Caravane_sur_la_Route_de_la_soie_-_Atlas_catalan.jpg?width=1280 | Une caravane sur la route de la soie, dans une carte de l'Atlas catalan | enchaîné 10] Nous avons voyagé pendant plus de trois ans, à cheval et à dos de chameau. Nous avons traversé des montagnes et des déserts. On appelle ce chemin la route de la soie. [image: https://commons.wikimedia.org/wiki/Special:FilePath/YuanEmperorAlbumKhubilaiPortrait.jpg?width=1280 | Kubilaï Khan, l'empereur des Mongols et de la Chine | enchaîné 10] Nous sommes arrivés en Chine, chez le grand empereur Kubilaï Khan. Il m'a gardé à son service pendant dix-sept ans. J'ai découvert le papier-monnaie, des villes immenses et des marchés pleins d'épices et de soie. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Le_livre_des_merveilles_de_Marco_Polo-pepper.jpg?width=1280 | La récolte du poivre, dans le Livre des merveilles | enchaîné 10] Quand je suis rentré à Venise, j'ai raconté mon voyage. Ce récit est devenu un livre, le Livre des merveilles. Pendant des siècles, les Européens l'ont lu pour connaître l'Asie. [retour | 5]",
  "questions": [
   {
    "q": "Dans quelle ville Marco Polo est-il né ?",
    "r": "Venise",
    "f": [
     "Paris",
     "Pékin"
    ],
    "e": "À <strong>Venise</strong>, une ville construite sur l'eau."
   },
   {
    "q": "Jusqu'où Marco Polo a-t-il voyagé ?",
    "r": "jusqu'en Chine",
    "f": [
     "jusqu'en Amérique",
     "jusqu'au pôle Nord"
    ],
    "e": "Jusqu'en <strong>Chine</strong>, en Asie."
   },
   {
    "q": "Comment s'appelle le livre de Marco Polo ?",
    "r": "le Livre des merveilles",
    "f": [
     "le Livre de la jungle",
     "le Code civil"
    ],
    "e": "Le <strong>Livre des merveilles</strong>."
   },
   {
    "q": "Comment s'appelle le chemin entre l'Europe et la Chine ?",
    "r": "la route de la soie",
    "f": [
     "la route du sel",
     "la route des vacances"
    ],
    "e": "La <strong>route de la soie</strong>."
   }
  ],
  "cours": [
   1,
   2
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Marco_Polo_Mosaic_from_Palazzo_Tursi.jpg?width=1280",
   "leg": "Marco Polo, sur une mosaïque de Gênes"
  }
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Clovis",
  "dates": "vers 466 – 511",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "clovis",
  "partie": "histoire",
  "apres": "cm-moyenage",
  "titre": "Clovis, le roi des Francs",
  "retenir": "Roi des Francs, il a uni une grande partie de la Gaule et s'est fait baptiser à Reims.",
  "texte": "Je m'appelle Clovis. Je suis né il y a plus de mille cinq cents ans, chez les Francs, un peuple venu des bords du Rhin. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Les_Royaumes_Francs_en_511.jpg?width=1280 | Les royaumes francs à la mort de Clovis, en 511 | enchaîné 10] À quinze ans, je suis devenu roi des Francs de Tournai, une petite partie du pays. À cette époque, l'Empire romain d'Occident venait de disparaître. La Gaule était partagée entre plusieurs peuples et plusieurs rois. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Clovis_Ier_et_le_vase_de_Soissons.jpg?width=1280 | Clovis et le vase de Soissons, dans un livre ancien | enchaîné 10] En 486, j'ai battu le dernier chef romain de la Gaule, près de Soissons. Après la bataille, mes guerriers se sont partagé le butin. Un soldat a brisé d'un coup de hache un beau vase pris dans une église : c'est l'histoire du vase de Soissons. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Ary_Scheffer_-_Bataille_de_Tolbiac_496.jpg?width=1280 | La bataille de Tolbiac, peinte par Ary Scheffer | enchaîné 10] Mon épouse, Clotilde, était chrétienne. Pendant une bataille très difficile contre les Alamans, à Tolbiac, j'ai promis de devenir chrétien si je gagnais. J'ai gagné. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Master_Of_Saint_Gilles_-_The_Baptism_of_Clovis_-_WGA14482.jpg?width=1280 | Le baptême de Clovis, peint par le Maître de Saint-Gilles vers 1500 | enchaîné 10] Alors l'évêque Remi m'a baptisé à Reims, avec trois mille de mes guerriers. Les évêques et les habitants de la Gaule, qui étaient chrétiens, m'ont soutenu. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Reims_Cathedral_%28Cath%C3%A9drale_Notre-Dame_de_Reims%29.jpg?width=1280 | La cathédrale de Reims, construite plus tard à l'endroit de mon baptême | enchaîné 10] Plus tard, beaucoup de rois de France sont venus se faire sacrer à Reims, en souvenir de mon baptême. J'ai continué mes conquêtes jusqu'aux Pyrénées. J'ai choisi Paris pour capitale et j'ai fait écrire les lois des Francs. Je suis mort à Paris, en 511. Mon royaume a été partagé entre mes quatre fils. [retour | 5]",
  "questions": [
   {
    "q": "Quel peuple Clovis gouvernait-il ?",
    "r": "les Francs",
    "f": [
     "les Romains",
     "les Gaulois"
    ],
    "e": "Clovis était le roi des <strong>Francs</strong>, un peuple venu des bords du Rhin."
   },
   {
    "q": "Dans quelle ville Clovis a-t-il été baptisé ?",
    "r": "Reims",
    "f": [
     "Paris",
     "Rome"
    ],
    "e": "Clovis a été baptisé par l'évêque Remi à <strong>Reims</strong>."
   },
   {
    "q": "Quelle ville Clovis a-t-il choisie pour capitale ?",
    "r": "Paris",
    "f": [
     "Soissons",
     "Tournai"
    ],
    "e": "Clovis a fait de <strong>Paris</strong> sa capitale."
   },
   {
    "q": "Qui était l'épouse de Clovis ?",
    "r": "Clotilde",
    "f": [
     "Aliénor",
     "Jeanne"
    ],
    "e": "<strong>Clotilde</strong>, une princesse chrétienne."
   },
   {
    "q": "Que s'est-il passé à Soissons ?",
    "r": "un soldat a brisé un vase pris dans une église",
    "f": [
     "Clovis y a été couronné empereur",
     "Clovis y est mort"
    ],
    "e": "C'est l'histoire du <strong>vase de Soissons</strong>, brisé pendant le partage du butin."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Clovis_-_Grandes_Chroniques_de_France_%28BNF%2C_FR_2609%29%2C_f._18r.jpeg?width=1280",
   "leg": "Clovis dans les Grandes Chroniques de France, un manuscrit du Moyen Âge"
  }
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Aliénor d'Aquitaine",
  "dates": "1122 – 1204",
  "domaine": "Histoire",
  "voix": "femme",
  "id": "alienor",
  "partie": "histoire",
  "apres": "cm-moyenage",
  "titre": "Aliénor d'Aquitaine, deux fois reine",
  "retenir": "Duchesse d'Aquitaine, elle a été reine de France puis reine d'Angleterre, et a protégé les poètes.",
  "texte": "Je m'appelle Aliénor. Je suis la fille du duc d'Aquitaine. Mon père possédait une immense région du sud-ouest de la France, plus grande que le domaine du roi. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Palais_des_Comtes_de_Poitiers_1.jpg?width=1280 | Le palais des ducs d'Aquitaine, à Poitiers | enchaîné 10] J'ai grandi entre Poitiers et Bordeaux. J'ai appris à lire, ce qui était rare pour une fille. À la cour de mon père, les troubadours chantaient l'amour en langue d'oc. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Mariage_de_Louis_VII_et_Ali%C3%A9nor_d%27Aquitaine.jpg?width=1280 | Le mariage d'Aliénor et de Louis VII, dans un manuscrit | enchaîné 10] À quinze ans, j'ai hérité de l'Aquitaine. La même année, j'ai épousé le futur roi Louis VII. Je suis devenue reine de France. Je suis même partie avec lui en croisade, jusqu'à Jérusalem. Mais nous ne nous entendions pas. Au bout de quinze ans, l'Église a annulé notre mariage. J'ai repris l'Aquitaine. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Gisant_d%27Ali%C3%A9nor.jpg?width=1280 | Le gisant d'Aliénor, à l'abbaye de Fontevraud | enchaîné 10] Deux mois plus tard, j'ai épousé Henri Plantagenêt. Deux ans après, il est devenu roi d'Angleterre : j'étais reine une seconde fois. Avec l'Aquitaine, son royaume allait de l'Écosse aux Pyrénées. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Gisant_de_Richard_Coeur_de_Lion.JPG?width=1280 | Le gisant de mon fils Richard Cœur de Lion | enchaîné 10] J'ai eu dix enfants. Deux de mes fils sont devenus rois d'Angleterre : Richard Cœur de Lion, puis Jean sans Terre. Quand Richard était prisonnier en Allemagne, j'ai réuni moi-même l'argent de sa rançon. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Abbaye_de_Fontevraud_-_11.jpg?width=1280 | L'abbaye de Fontevraud, en Anjou | enchaîné 10] J'ai vécu plus de quatre-vingts ans, un âge très rare au Moyen Âge. Je repose à l'abbaye de Fontevraud, près d'Henri et de Richard. [retour | 5]",
  "questions": [
   {
    "q": "De quelle région Aliénor était-elle duchesse ?",
    "r": "l'Aquitaine",
    "f": [
     "la Bretagne",
     "la Bourgogne"
    ],
    "e": "Aliénor était duchesse d'<strong>Aquitaine</strong>, dans le sud-ouest de la France."
   },
   {
    "q": "Aliénor a été reine de deux pays. Lesquels ?",
    "r": "la France et l'Angleterre",
    "f": [
     "la France et l'Espagne",
     "l'Angleterre et l'Écosse"
    ],
    "e": "Reine de <strong>France</strong> avec Louis VII, puis d'<strong>Angleterre</strong> avec Henri II."
   },
   {
    "q": "Lequel de ses fils est devenu roi d'Angleterre ?",
    "r": "Richard Cœur de Lion",
    "f": [
     "Louis VII",
     "Clovis"
    ],
    "e": "<strong>Richard Cœur de Lion</strong>, puis son frère Jean sans Terre."
   },
   {
    "q": "Où Aliénor est-elle enterrée ?",
    "r": "à l'abbaye de Fontevraud",
    "f": [
     "à Notre-Dame de Paris",
     "à Londres"
    ],
    "e": "Son gisant est à l'<strong>abbaye de Fontevraud</strong>, en Anjou."
   },
   {
    "q": "Qui chantait l'amour à la cour du duc d'Aquitaine ?",
    "r": "les troubadours",
    "f": [
     "les moines",
     "les chevaliers de la croisade"
    ],
    "e": "Les <strong>troubadours</strong> chantaient en langue d'oc."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ali%C3%A9nor_et_Henri_II_Cath%C3%A9drale_Saint-Pierre_de_Poitiers.jpg?width=1280",
   "leg": "Aliénor et Henri II sur un vitrail de la cathédrale de Poitiers"
  }
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Saint Louis",
  "dates": "1214 – 1270",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "saintlouis",
  "partie": "histoire",
  "apres": "cm-moyenage",
  "titre": "Saint Louis, le roi justicier",
  "retenir": "Louis IX a voulu un royaume juste, a fait bâtir la Sainte-Chapelle et est mort en croisade.",
  "texte": "Je m'appelle Louis. Je suis le neuvième roi de France à porter ce nom : on dit Louis IX. Je suis né en 1214. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Blanche_of_Castile_and_King_Louis_IX_of_France.jpg?width=1280 | Blanche de Castille et son fils Louis, dans une Bible du Moyen Âge | enchaîné 10] Mon père est mort quand j'avais douze ans. Ma mère, Blanche de Castille, a gouverné le royaume à ma place jusqu'à ce que je sois assez grand. Elle m'a appris la foi chrétienne et le sens de la justice. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Rouget_-_Saint_Louis_rendant_la_justice_sous_le_ch%C3%AAne_de_Vincennes.jpg?width=1280 | Saint Louis rend la justice sous le chêne de Vincennes, peint par Georges Rouget | enchaîné 10] Je voulais que chacun soit jugé avec justice, le pauvre comme le riche. L'été, je m'asseyais sous un grand chêne, dans le bois de Vincennes, et j'écoutais tous ceux qui venaient se plaindre. J'ai interdit les guerres privées entre seigneurs et j'ai fait frapper une monnaie valable dans tout le royaume. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Sainte_Chapelle_Interior_Stained_Glass.jpg?width=1280 | Les vitraux de la Sainte-Chapelle, à Paris | enchaîné 10] J'ai acheté à l'empereur de Constantinople la couronne d'épines du Christ. Pour l'abriter, j'ai fait bâtir à Paris une chapelle toute en vitraux : la Sainte-Chapelle. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Aigues-Mortes_-_Remparts_-_03.jpg?width=1280 | Les remparts d'Aigues-Mortes, le port d'où je suis parti | enchaîné 10] J'ai fait construire le port d'Aigues-Mortes, au bord de la Méditerranée. De là, je suis parti deux fois en croisade. La première fois, en Égypte, j'ai été fait prisonnier et il a fallu payer une rançon. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Rouget_-_Mort_de_saint_Louis_devant_Tunis_au_milieu_des_princes_fran%C3%A7ais_et_des_envoy%C3%A9s_de_l%27empereur_de_Constantinople_Baudoin_II_le_25_aout_1270.jpg?width=1280 | La mort de Saint Louis devant Tunis, peinte par Georges Rouget | enchaîné 10] La seconde fois, en 1270, une maladie a frappé l'armée devant Tunis. J'en suis mort. Vingt-sept ans plus tard, l'Église m'a déclaré saint : depuis, on m'appelle Saint Louis. [retour | 5]",
  "questions": [
   {
    "q": "Sous quel arbre Saint Louis rendait-il la justice ?",
    "r": "un chêne",
    "f": [
     "un tilleul",
     "un olivier"
    ],
    "e": "Sous un <strong>chêne</strong>, dans le bois de Vincennes."
   },
   {
    "q": "Quel monument Saint Louis a-t-il fait bâtir à Paris ?",
    "r": "la Sainte-Chapelle",
    "f": [
     "la tour Eiffel",
     "le château de Versailles"
    ],
    "e": "La <strong>Sainte-Chapelle</strong>, pour abriter la couronne d'épines."
   },
   {
    "q": "Qui a gouverné quand Saint Louis était enfant ?",
    "r": "sa mère, Blanche de Castille",
    "f": [
     "son oncle",
     "le pape"
    ],
    "e": "Sa mère, <strong>Blanche de Castille</strong>."
   },
   {
    "q": "Où Saint Louis est-il mort ?",
    "r": "devant Tunis, pendant une croisade",
    "f": [
     "à Paris, dans son palais",
     "à Jérusalem"
    ],
    "e": "Il est mort de maladie <strong>devant Tunis</strong>, en 1270."
   },
   {
    "q": "De quel port Saint Louis est-il parti en croisade ?",
    "r": "Aigues-Mortes",
    "f": [
     "Marseille",
     "Brest"
    ],
    "e": "Il a fait construire le port d'<strong>Aigues-Mortes</strong>."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Saint_Louis_IX_by_El_Greco.jpg?width=1280",
   "leg": "Saint Louis, peint par le Greco, bien après sa mort"
  }
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "François Ier",
  "dates": "1494 – 1547",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "francois1",
  "partie": "histoire",
  "apres": "cm-monarchie",
  "titre": "François Ier, le roi de la Renaissance",
  "retenir": "Roi de la Renaissance, il a accueilli Léonard de Vinci, bâti Chambord et imposé le français dans les actes officiels.",
  "texte": "Je m'appelle François. Je suis devenu roi de France en 1515, à vingt ans : je suis François Ier. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Francis_at_Marignan.jpg?width=1280 | François Ier à la bataille de Marignan | enchaîné 10] La même année, j'ai gagné en Italie la bataille de Marignan. En Italie, j'ai découvert les palais, les tableaux et les savants de la Renaissance. J'ai voulu les mêmes merveilles en France. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Jean-Auguste-Dominique_Ingres_-_Fran%C3%A7ois_Ier_re%C3%A7oit_les_derniers_soupirs_de_L%C3%A9onard_de_Vinci_-_PDUT1165_-_Mus%C3%A9e_des_Beaux-Arts_de_la_ville_de_Paris.jpg?width=1280 | François Ier auprès de Léonard de Vinci mourant, peint par Ingres | enchaîné 10] J'ai invité le plus grand d'entre eux, Léonard de Vinci. Il est venu vivre près de mon château d'Amboise, avec La Joconde dans ses bagages. C'est pourquoi elle est aujourd'hui au Louvre. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Chambord_Castle_Northwest_facade.jpg?width=1280 | Le château de Chambord | enchaîné 10] J'ai fait bâtir le château de Chambord, avec ses quatre cents pièces et son escalier à double vis, où deux personnes montent sans jamais se croiser. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Ch%C3%A2teau_de_Fontainebleau_-_Galerie_Fran%C3%A7ois_Ier_%283%29.jpg?width=1280 | La galerie François Ier, au château de Fontainebleau | enchaîné 10] À Fontainebleau, des artistes italiens ont décoré pour moi une longue galerie de peintures et de sculptures. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Ordonnance_de_Villers-Cotterets_%28Titre%29.png?width=1280 | L'ordonnance de Villers-Cotterêts, de 1539 | enchaîné 10] En 1539, au château de Villers-Cotterêts, j'ai décidé que les actes de justice et les registres seraient écrits en français, et non plus en latin. Les prêtres devaient aussi noter chaque baptême : c'est le début de l'état civil. J'ai fait la guerre presque toute ma vie contre Charles Quint, l'empereur le plus puissant d'Europe. J'ai même été son prisonnier. Je suis mort en 1547, après trente-deux ans de règne. [retour | 5]",
  "questions": [
   {
    "q": "Quel grand artiste italien François Ier a-t-il invité en France ?",
    "r": "Léonard de Vinci",
    "f": [
     "Michel-Ange",
     "Raphaël"
    ],
    "e": "<strong>Léonard de Vinci</strong> est venu vivre près d'Amboise."
   },
   {
    "q": "Quel château François Ier a-t-il fait bâtir ?",
    "r": "Chambord",
    "f": [
     "Versailles",
     "Carcassonne"
    ],
    "e": "<strong>Chambord</strong>, avec son escalier à double vis."
   },
   {
    "q": "Quelle langue l'ordonnance de Villers-Cotterêts impose-t-elle dans les actes officiels ?",
    "r": "le français",
    "f": [
     "le latin",
     "l'italien"
    ],
    "e": "Le <strong>français</strong> remplace le latin dans les actes de justice."
   },
   {
    "q": "Quelle bataille François Ier a-t-il gagnée en 1515 ?",
    "r": "Marignan",
    "f": [
     "Tolbiac",
     "Austerlitz"
    ],
    "e": "La bataille de <strong>Marignan</strong>, en Italie."
   },
   {
    "q": "Contre quel empereur François Ier a-t-il fait la guerre ?",
    "r": "Charles Quint",
    "f": [
     "Napoléon",
     "Charlemagne"
    ],
    "e": "<strong>Charles Quint</strong>, l'empereur le plus puissant d'Europe."
   }
  ],
  "cours": [
   0,
   2
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Fran%C3%A7ois_Ier_Louvre.jpg?width=1280",
   "leg": "François Ier, peint par Jean Clouet, musée du Louvre"
  }
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Henri IV",
  "dates": "1553 – 1610",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "henri4",
  "partie": "histoire",
  "apres": "cm-monarchie",
  "titre": "Henri IV, le roi de la paix",
  "retenir": "Roi protestant devenu catholique, il a mis fin aux guerres de Religion par l'édit de Nantes, en 1598.",
  "texte": "Je m'appelle Henri. Je suis né à Pau, au pied des Pyrénées, en 1553. Ma mère était reine de Navarre, un petit royaume, et protestante. Dans ma jeunesse, les catholiques et les protestants de France se faisaient la guerre : ce sont les guerres de Religion. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Fran%C3%A7ois_Dubois_-_Le_massacre_de_la_Saint-Barth%C3%A9lemy_-_729_-DUBOIS_num4000_nr.jpg?width=1280 | Le massacre de la Saint-Barthélemy, peint par François Dubois, un protestant qui y a échappé | enchaîné 10] En 1572, j'ai épousé à Paris Marguerite, la sœur du roi, qui était catholique. Ce mariage devait apporter la paix. Mais quelques jours plus tard, des milliers de protestants ont été tués : c'est le massacre de la Saint-Barthélemy. J'ai échappé à la mort. En 1589, le roi est mort sans enfant. C'était à moi de devenir roi de France. Mais beaucoup de catholiques refusaient un roi protestant. Après des années de guerre, j'ai choisi de devenir catholique. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Entr%C3%A9e_de_Henri_IV_%C3%A0_Paris_de_G%C3%A9rard_Fran%C3%A7ois_mus%C3%A9e_des_Beaux-Arts_de_Chartres_Eure-et-Loir_France.jpg?width=1280 | L'entrée d'Henri IV dans Paris en 1594, peinte par François Gérard | enchaîné 10] En 1594, Paris m'a enfin ouvert ses portes. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Edit_de_Nantes_Avril_1598.jpg?width=1280 | L'édit de Nantes, signé en 1598 | enchaîné 10] En 1598, j'ai signé l'édit de Nantes. Il permettait aux protestants de prier selon leur foi dans certains lieux, et leur donnait les mêmes droits que les catholiques. Les guerres de Religion étaient finies. Avec mon ministre Sully, j'ai fait reconstruire les routes et les ponts, et j'ai aidé les paysans à mieux cultiver. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Statue_of_Henri_IV%2C_Pont_Neuf%2C_Paris_April_2017_001.jpg?width=1280 | Ma statue sur le Pont-Neuf, à Paris | enchaîné 10] J'ai fait terminer le Pont-Neuf, à Paris. En 1610, un homme qui refusait la paix avec les protestants m'a frappé d'un coup de couteau, dans une rue de Paris. Je suis mort ce jour-là. [retour | 5]",
  "questions": [
   {
    "q": "Quel texte Henri IV a-t-il signé en 1598 ?",
    "r": "l'édit de Nantes",
    "f": [
     "la Déclaration des droits de l'homme",
     "le Code civil"
    ],
    "e": "L'<strong>édit de Nantes</strong>, qui donne des droits aux protestants."
   },
   {
    "q": "Entre qui étaient les guerres de Religion ?",
    "r": "les catholiques et les protestants",
    "f": [
     "les Français et les Anglais",
     "les nobles et les paysans"
    ],
    "e": "Entre <strong>catholiques et protestants</strong>."
   },
   {
    "q": "Dans quelle ville Henri IV est-il né ?",
    "r": "Pau",
    "f": [
     "Paris",
     "Nantes"
    ],
    "e": "À <strong>Pau</strong>, au pied des Pyrénées."
   },
   {
    "q": "Comment s'appelle le massacre de protestants de 1572 ?",
    "r": "la Saint-Barthélemy",
    "f": [
     "la Saint-Louis",
     "la Saint-Jean"
    ],
    "e": "Le massacre de la <strong>Saint-Barthélemy</strong>."
   },
   {
    "q": "Qui était le ministre d'Henri IV ?",
    "r": "Sully",
    "f": [
     "Colbert",
     "Richelieu"
    ],
    "e": "<strong>Sully</strong> l'a aidé à reconstruire le royaume."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Henri_IV_by_F._Pourbus_the_Younger_%28Royal_Collection%29.jpg?width=1280",
   "leg": "Henri IV, peint par Frans Pourbus le Jeune"
  }
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Olympe de Gouges",
  "dates": "1748 – 1793",
  "domaine": "Histoire",
  "voix": "femme",
  "id": "gouges",
  "partie": "histoire",
  "apres": "cm-1789",
  "titre": "Olympe de Gouges, les droits des femmes",
  "retenir": "Pendant la Révolution, elle a écrit la Déclaration des droits de la femme et de la citoyenne, en 1791.",
  "texte": "Je m'appelle Marie Gouze, mais j'ai choisi de signer Olympe de Gouges. Je suis née en 1748 à Montauban, dans le sud-ouest de la France. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Montauban_-_le_Pont_Vieux.jpg?width=1280 | Montauban et son Pont-Vieux, aujourd'hui | enchaîné 10] Ma famille n'était pas riche, et je parlais l'occitan. Mariée très jeune, je me suis vite retrouvée veuve, avec un petit garçon. Je suis partie vivre à Paris. À Paris, j'ai écrit des pièces de théâtre. Dans l'une d'elles, j'ai dénoncé l'esclavage des Noirs dans les colonies. Beaucoup de gens ont été choqués. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Prise_de_la_Bastille_clean.jpg?width=1280 | La prise de la Bastille, le 14 juillet 1789 | enchaîné 10] En 1789, la Révolution a commencé. Les députés ont écrit la Déclaration des droits de l'homme et du citoyen : « Les hommes naissent et demeurent libres et égaux en droits ». Mais les femmes n'avaient toujours pas le droit de voter. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Olympe_de_Gouges_19178_%28D%C3%A9couper%29.jpg?width=1280 | La Déclaration des droits de la femme et de la citoyenne, imprimée en 1791 | enchaîné 10] Alors, en 1791, j'ai écrit la Déclaration des droits de la femme et de la citoyenne. J'y ai écrit : « La femme naît libre et demeure égale à l'homme en droits ». J'ai demandé que les femmes puissent voter et occuper tous les emplois. J'ai aussi critiqué les révolutionnaires qui faisaient tuer leurs adversaires. Ils m'ont arrêtée, et j'ai été guillotinée en 1793. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Paris%2C_Panth%C3%A9on_--_2014_--_1667.jpg?width=1280 | Le Panthéon, à Paris | enchaîné 10] Il a fallu attendre 1944 pour que les Françaises obtiennent le droit de vote. Aujourd'hui, des écoles et des rues portent mon nom, et un buste de moi a été placé à l'Assemblée nationale. [retour | 5]",
  "questions": [
   {
    "q": "Quel texte Olympe de Gouges a-t-elle écrit en 1791 ?",
    "r": "la Déclaration des droits de la femme et de la citoyenne",
    "f": [
     "l'édit de Nantes",
     "le Code civil"
    ],
    "e": "La <strong>Déclaration des droits de la femme et de la citoyenne</strong>."
   },
   {
    "q": "Que réclamait Olympe de Gouges pour les femmes ?",
    "r": "les mêmes droits que les hommes, et le droit de vote",
    "f": [
     "le droit de devenir reine",
     "le droit de ne plus travailler"
    ],
    "e": "L'<strong>égalité des droits</strong>, et le droit de voter."
   },
   {
    "q": "En quelle année les Françaises ont-elles obtenu le droit de vote ?",
    "r": "1944",
    "f": [
     "1789",
     "1848"
    ],
    "e": "En <strong>1944</strong>, plus de cent cinquante ans après le texte d'Olympe de Gouges."
   },
   {
    "q": "Contre quelle injustice Olympe de Gouges a-t-elle aussi écrit au théâtre ?",
    "r": "l'esclavage",
    "f": [
     "les impôts",
     "la guerre contre l'Angleterre"
    ],
    "e": "Elle a dénoncé l'<strong>esclavage</strong> dans les colonies."
   },
   {
    "q": "Dans quelle ville Olympe de Gouges est-elle née ?",
    "r": "Montauban",
    "f": [
     "Paris",
     "Lyon"
    ],
    "e": "À <strong>Montauban</strong>, dans le sud-ouest."
   }
  ],
  "cours": [
   0,
   2
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Olympe_de_Gouges.png?width=1280",
   "leg": "Olympe de Gouges, portrait du XVIIIe siècle"
  }
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Napoléon Bonaparte",
  "dates": "1769 – 1821",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "napoleon",
  "partie": "histoire",
  "apres": "cm-republique",
  "titre": "Napoléon, de la Corse à Sainte-Hélène",
  "retenir": "Général devenu empereur des Français, il a créé le Code civil, les préfets et les lycées, puis a été vaincu à Waterloo.",
  "texte": "Je m'appelle Napoléon Bonaparte. Je suis né à Ajaccio, en Corse, en 1769, l'année où l'île est devenue française. J'ai fait l'école militaire et je suis devenu officier d'artillerie. La Révolution a éclaté quand j'avais vingt ans. Elle a donné leur chance aux jeunes officiers. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Antoine-Jean_Gros_-_Bonaparte_au_pont_d%27Arcole%281796%29.jpg?width=1280 | Bonaparte au pont d'Arcole, peint par Antoine-Jean Gros | enchaîné 10] À vingt-six ans, j'ai commandé l'armée d'Italie et j'ai gagné bataille sur bataille. Puis, en 1799, j'ai pris le pouvoir par un coup d'État : je suis devenu Premier consul. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Code_civil_des_Fran%C3%A7ais_%281804%29.jpg?width=1280 | Le Code civil des Français, de 1804 | enchaîné 10] J'ai réorganisé la France. J'ai fait écrire le Code civil, qui rassemble les lois de tous les Français. J'ai créé les préfets, les lycées, la Banque de France et la Légion d'honneur. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Jacques-Louis_David_-_Le_Sacre_de_Napol%C3%A9on.jpg?width=1280 | Le Sacre de Napoléon, peint par Jacques-Louis David | enchaîné 10] En dix-huit cent quatre, à Notre-Dame de Paris, je me suis couronné empereur des Français. Le pape était là, mais c'est moi qui ai posé la couronne sur ma tête. [image: https://commons.wikimedia.org/wiki/Special:FilePath/La_bataille_d%27Austerlitz._2_decembre_1805_%28Fran%C3%A7ois_G%C3%A9rard%29.jpg?width=1280 | La bataille d'Austerlitz, peinte par François Gérard | enchaîné 10] J'ai fait la guerre à presque toute l'Europe. Ma plus grande victoire a été Austerlitz, en dix-huit cent cinq. Mais en 1812, en Russie, le froid et la faim ont détruit ma Grande Armée. En 1815, j'ai été vaincu à Waterloo, en Belgique. Les Anglais m'ont envoyé sur l'île de Sainte-Hélène, au milieu de l'océan Atlantique. J'y suis mort en 1821. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Paris_-_D%C3%B4me_des_Invalides_-_Tombeau_de_Napol%C3%A9on_-_002.jpg?width=1280 | Le tombeau de Napoléon, aux Invalides, à Paris | enchaîné 10] Vingt ans plus tard, mon corps a été ramené en France. Mon tombeau est aux Invalides, à Paris. Ces guerres ont fait des centaines de milliers de morts. Mais mon Code civil existe toujours. [retour | 5]",
  "questions": [
   {
    "q": "Sur quelle île Napoléon est-il né ?",
    "r": "la Corse",
    "f": [
     "Sainte-Hélène",
     "la Sicile"
    ],
    "e": "Il est né à Ajaccio, en <strong>Corse</strong>."
   },
   {
    "q": "Quel recueil de lois Napoléon a-t-il fait écrire ?",
    "r": "le Code civil",
    "f": [
     "l'édit de Nantes",
     "la Déclaration des droits de l'homme"
    ],
    "e": "Le <strong>Code civil</strong>, qui existe toujours."
   },
   {
    "q": "Où Napoléon s'est-il fait sacrer empereur ?",
    "r": "à Notre-Dame de Paris",
    "f": [
     "à Reims",
     "à Rome"
    ],
    "e": "À <strong>Notre-Dame de Paris</strong>, devant le pape."
   },
   {
    "q": "Quelle bataille Napoléon a-t-il perdue en 1815 ?",
    "r": "Waterloo",
    "f": [
     "Austerlitz",
     "Marignan"
    ],
    "e": "La bataille de <strong>Waterloo</strong>, en Belgique."
   },
   {
    "q": "Où Napoléon est-il mort ?",
    "r": "sur l'île de Sainte-Hélène",
    "f": [
     "à Paris",
     "en Corse"
    ],
    "e": "En exil sur l'île de <strong>Sainte-Hélène</strong>, dans l'Atlantique."
   }
  ],
  "cours": [
   1,
   2
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gros_-_First_Consul_Bonaparte.png?width=1280",
   "leg": "Bonaparte Premier consul, peint par Antoine-Jean Gros"
  }
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Victor Schœlcher",
  "dates": "1804 – 1893",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "schoelcher",
  "partie": "histoire",
  "apres": "cm-republicaine",
  "titre": "Victor Schœlcher et la fin de l'esclavage",
  "retenir": "Il a fait abolir l'esclavage dans les colonies françaises par le décret du 27 avril 1848.",
  "texte": "Je m'appelle Victor Schœlcher. Je suis né à Paris en dix-huit cent quatre. Mon père fabriquait de la porcelaine. À vingt-cinq ans, il m'a envoyé vendre sa porcelaine en Amérique. Au Mexique et à Cuba, j'ai vu des esclaves. Des hommes, des femmes et des enfants étaient achetés, vendus, battus, et travaillaient sans salaire dans les plantations de canne à sucre. [image: https://commons.wikimedia.org/wiki/Special:FilePath/%27The_slave_ship_Brooks%27_RMG_F0872.tiff?width=1280 | Le plan d'un navire négrier : des centaines d'Africains entassés pour la traversée | enchaîné 10] Depuis plus de deux siècles, des navires emmenaient de force des millions d'Africains vers l'Amérique. Dans les colonies françaises, comme la Martinique, la Guadeloupe, la Guyane et la Réunion, l'esclavage existait toujours. Je suis rentré en France décidé à me battre. Pendant vingt ans, j'ai écrit des livres et des articles, et j'ai voyagé dans les colonies pour témoigner. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Biard_Abolition_de_l%27esclavage_1849.jpg?width=1280 | La proclamation de l'abolition de l'esclavage, peinte par François-Auguste Biard | enchaîné 10] En 1848, une révolution a créé la Deuxième République. On m'a chargé de préparer la fin de l'esclavage. Le 27 avril 1848, le gouvernement a signé le décret : « L'esclavage sera entièrement aboli dans toutes les colonies et possessions françaises ». Deux cent cinquante mille personnes sont devenues libres. Ensuite, j'ai été élu député de la Martinique et de la Guadeloupe. Plus tard, je me suis opposé à l'empereur Napoléon III et j'ai dû vivre en exil en Angleterre pendant dix-huit ans. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Paris%2C_Panth%C3%A9on_--_2014_--_1667.jpg?width=1280 | Le Panthéon, à Paris, où je repose | enchaîné 10] Je suis mort en 1893. En 1949, mes cendres ont été placées au Panthéon, à Paris, avec celles de Félix Éboué, un homme noir né en Guyane, petit-fils d'esclaves. [retour | 5]",
  "questions": [
   {
    "q": "Qu'a aboli le décret du 27 avril 1848 ?",
    "r": "l'esclavage dans les colonies françaises",
    "f": [
     "la royauté",
     "la peine de mort"
    ],
    "e": "Il abolit l'<strong>esclavage</strong> dans les colonies françaises."
   },
   {
    "q": "Où Victor Schœlcher a-t-il vu des esclaves pour la première fois ?",
    "r": "au Mexique et à Cuba",
    "f": [
     "en Angleterre",
     "en Corse"
    ],
    "e": "Pendant un voyage pour vendre de la porcelaine, au <strong>Mexique et à Cuba</strong>."
   },
   {
    "q": "Où les cendres de Victor Schœlcher reposent-elles ?",
    "r": "au Panthéon",
    "f": [
     "aux Invalides",
     "à Fontevraud"
    ],
    "e": "Au <strong>Panthéon</strong>, depuis 1949."
   },
   {
    "q": "Quel régime a aboli l'esclavage en 1848 ?",
    "r": "la Deuxième République",
    "f": [
     "l'Empire de Napoléon",
     "la monarchie de Louis XIV"
    ],
    "e": "La <strong>Deuxième République</strong>, née de la révolution de 1848."
   },
   {
    "q": "Que transportaient les navires négriers ?",
    "r": "des Africains réduits en esclavage",
    "f": [
     "du sucre vers l'Afrique",
     "des soldats"
    ],
    "e": "Des <strong>Africains</strong> emmenés de force vers l'Amérique."
   }
  ],
  "cours": [
   0,
   3
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Statue_de_Schoelcher.jpg?width=1280",
   "leg": "La statue de Victor Schœlcher, à Fort-de-France, en Martinique"
  }
 },
 {
  "niveau": "CM1 – CM2",
  "nom": "Charles de Gaulle",
  "dates": "1890 – 1970",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "degaulle",
  "partie": "histoire",
  "apres": "cm-guerre2",
  "titre": "Charles de Gaulle et l'appel du 18 Juin",
  "retenir": "Le 18 juin 1940, depuis Londres, il a appelé les Français à continuer le combat ; il a fondé la Ve République en 1958.",
  "texte": "Je m'appelle Charles de Gaulle. Je suis né à Lille en 1890. Je suis devenu officier et, pendant la Première Guerre mondiale, j'ai été blessé trois fois et fait prisonnier. En 1940, l'armée allemande d'Hitler a envahi la France en quelques semaines. Le maréchal Pétain a demandé l'arrêt des combats. Moi, je refusais la défaite. [image: https://commons.wikimedia.org/wiki/Special:FilePath/BBC_Broadcasting_House_-_geograph.org.uk_-_5867280.jpg?width=1280 | Le bâtiment de la radio anglaise, la BBC, à Londres | enchaîné 10] Je suis parti à Londres. Le 18 juin 1940, à la radio anglaise, la BBC, j'ai appelé les Français à continuer le combat : « Quoi qu'il arrive, la flamme de la résistance française ne doit pas s'éteindre et ne s'éteindra pas ». [image: https://commons.wikimedia.org/wiki/Special:FilePath/A_TOUS_LES_FRANCAIS_La_France_a_perdu_une_bataille_Mais_la_France_n%27a_pas_perdu_la_guerre%2C_2022.0.252.jpg?width=1280 | L'affiche « À tous les Français », collée sur les murs de Londres | enchaîné 10] Ce jour-là, peu de gens m'ont entendu. Mais peu à peu, des Français m'ont rejoint : ce sont les Forces françaises libres. Notre symbole était la croix de Lorraine. En France, des résistants se sont organisés, avec l'aide de Jean Moulin. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Crowds_of_French_patriots_line_the_Champs_Elysees-edit2.jpg?width=1280 | La foule sur les Champs-Élysées, le 26 août 1944 | enchaîné 10] En août 1944, Paris a été libéré. J'ai descendu les Champs-Élysées au milieu d'une foule immense. J'ai dirigé le gouvernement, et les femmes ont voté pour la première fois. En 1958, j'ai fondé la Cinquième République, celle d'aujourd'hui, et j'en ai été le premier président. J'ai mis fin à la guerre d'Algérie. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Colombey-les-Deux-%C3%89glises_%28_52_%29_M%C3%A9morial_Charles-de-Gaulle.jpg?width=1280 | Le mémorial Charles-de-Gaulle, à Colombey-les-Deux-Églises | enchaîné 10] Je suis mort en 1970 dans ma maison de Colombey-les-Deux-Églises, en Haute-Marne. Une grande croix de Lorraine domine aujourd'hui le village. [retour | 5]",
  "questions": [
   {
    "q": "Depuis quelle ville de Gaulle a-t-il lancé son appel du 18 juin 1940 ?",
    "r": "Londres",
    "f": [
     "Paris",
     "Alger"
    ],
    "e": "Depuis <strong>Londres</strong>, à la radio anglaise, la BBC."
   },
   {
    "q": "Que demandait l'appel du 18 Juin ?",
    "r": "de continuer le combat contre l'Allemagne",
    "f": [
     "d'arrêter la guerre",
     "de partir en Angleterre en vacances"
    ],
    "e": "De <strong>continuer le combat</strong> : la défaite n'était pas définitive."
   },
   {
    "q": "Quel était le symbole de la France libre ?",
    "r": "la croix de Lorraine",
    "f": [
     "le lys",
     "l'aigle"
    ],
    "e": "La <strong>croix de Lorraine</strong>."
   },
   {
    "q": "Quelle République de Gaulle a-t-il fondée en 1958 ?",
    "r": "la Cinquième République",
    "f": [
     "la Première République",
     "la Troisième République"
    ],
    "e": "La <strong>Cinquième République</strong>, celle d'aujourd'hui."
   },
   {
    "q": "Quand Paris a-t-il été libéré ?",
    "r": "en août 1944",
    "f": [
     "en juin 1940",
     "en 1918"
    ],
    "e": "En <strong>août 1944</strong>."
   }
  ],
  "cours": [
   0,
   3
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/M%C3%A9morial_Charles_de_Gaulle.jpg?width=1280",
   "leg": "La grande croix de Lorraine du mémorial Charles-de-Gaulle, à Colombey-les-Deux-Églises"
  }
 },
 {
  "niveau": "6e – 5e",
  "nom": "Ramsès II",
  "dates": "vers 1303 – 1213 av. J.-C.",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "ramses",
  "partie": "histoire",
  "apres": "65-orient",
  "titre": "Ramsès II, le pharaon bâtisseur",
  "retenir": "Pharaon pendant soixante-six ans, il a fait bâtir Abou Simbel et signé avec les Hittites un des plus anciens traités de paix connus.",
  "texte": "Je suis Ramsès, deuxième du nom. Il y a plus de trois mille ans, j'ai été pharaon d'Égypte, le roi des deux terres, la Haute et la Basse-Égypte. Pour les Égyptiens, le pharaon était le fils des dieux. Je devais faire régner l'ordre, faire couler la crue du Nil et honorer les dieux dans leurs temples. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Abu_Simbel-28-Relief-Ramses_II._erschlaegt_Feinde-1982-gje.jpg?width=1280 | Ramsès II frappe ses ennemis, sur un relief d'Abou Simbel | enchaîné 10] Au début de mon règne, j'ai combattu les Hittites, un peuple puissant venu de l'actuelle Turquie, près de la ville de Qadesh, en Syrie. Sur les murs de mes temples, j'ai fait graver cette bataille comme une grande victoire. En réalité, personne ne l'a vraiment gagnée. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Kadesh_Treaty%2C_written_in_Akkadian._1269_BCE._From_Bo%C4%9Fazk%C3%B6y%2C_Turkey._Clay_tablet._Museum_of_the_Ancient_Orient%2C_Istanbul%2C_Turkey.jpg?width=1280 | Le traité de paix entre l'Égypte et les Hittites, sur une tablette d'argile | enchaîné 10] Quinze ans plus tard, j'ai signé la paix avec le roi des Hittites. C'est l'un des plus anciens traités de paix que l'on connaisse. Il a été écrit sur des tablettes d'argile. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Templo_de_Rams%C3%A9s_II%2C_Abu_Simbel%2C_Egipto%2C_2022-04-02%2C_DD_26-28_HDR.jpg?width=1280 | Le grand temple d'Abou Simbel | enchaîné 10] J'ai fait construire beaucoup de temples. À Abou Simbel, j'ai fait creuser deux temples dans la falaise, au bord du Nil. Quatre statues géantes de moi en gardent l'entrée. Le second temple était dédié à mon épouse préférée, Néfertari. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Luxor_Ramesseum_R02.jpg?width=1280 | Le Ramesséum, mon temple funéraire, à Thèbes | enchaîné 10] J'ai régné soixante-six ans et j'ai eu plus de cent enfants. Ma momie a été retrouvée en 1881. Au vingtième siècle, quand on a construit un grand barrage sur le Nil, les temples d'Abou Simbel ont été découpés en blocs et remontés plus haut pour ne pas être engloutis. [retour | 5]",
  "questions": [
   {
    "q": "Quels temples Ramsès II a-t-il fait creuser dans la falaise ?",
    "r": "Abou Simbel",
    "f": [
     "le Parthénon",
     "les pyramides de Gizeh"
    ],
    "e": "Les temples d'<strong>Abou Simbel</strong>, au bord du Nil."
   },
   {
    "q": "Contre quel peuple Ramsès II a-t-il combattu à Qadesh ?",
    "r": "les Hittites",
    "f": [
     "les Romains",
     "les Perses"
    ],
    "e": "Contre les <strong>Hittites</strong>, avec qui il a ensuite signé la paix."
   },
   {
    "q": "Sur quoi le traité de paix avec les Hittites a-t-il été écrit ?",
    "r": "des tablettes d'argile",
    "f": [
     "du papier",
     "du marbre"
    ],
    "e": "Sur des <strong>tablettes d'argile</strong>."
   },
   {
    "q": "Pour les Égyptiens, qui était le pharaon ?",
    "r": "le fils des dieux",
    "f": [
     "un simple chef de guerre élu",
     "un prêtre comme les autres"
    ],
    "e": "Le pharaon était considéré comme le <strong>fils des dieux</strong>."
   },
   {
    "q": "Pourquoi les temples d'Abou Simbel ont-ils été déplacés au XXe siècle ?",
    "r": "pour ne pas être engloutis par le lac d'un barrage",
    "f": [
     "pour être exposés dans un musée",
     "parce qu'ils gênaient une route"
    ],
    "e": "Le grand barrage d'Assouan allait les <strong>engloutir</strong> : on les a découpés et remontés plus haut."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Head_of_Ramesses_II_at_Luxor_Temple_Egypt.JPG?width=1280",
   "leg": "Une statue de Ramsès II, au temple de Louxor"
  }
 },
 {
  "niveau": "6e – 5e",
  "nom": "Périclès",
  "dates": "vers 495 – 429 av. J.-C.",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "pericles",
  "partie": "histoire",
  "apres": "65-grecs",
  "titre": "Périclès et la démocratie athénienne",
  "retenir": "Stratège d'Athènes, il a renforcé la démocratie et fait bâtir le Parthénon, mais les femmes, les étrangers et les esclaves n'étaient pas citoyens.",
  "texte": "Je m'appelle Périclès. Je suis né à Athènes il y a environ deux mille cinq cents ans. Athènes était une cité grecque : une ville et ses campagnes, avec ses propres lois. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Pnyx_seen_from_Acropolis_in_2017_%282%29.jpg?width=1280 | La Pnyx, la colline où se réunissait l'assemblée des citoyens | enchaîné 10] À Athènes, ce sont les citoyens qui décidaient. Ils se réunissaient sur une colline, la Pnyx, et votaient les lois à main levée. C'est la démocratie : le pouvoir du peuple. Chaque année, les citoyens m'ont élu stratège, c'est-à-dire chef de l'armée. Je l'ai été quinze ans de suite. J'ai fait payer les citoyens pauvres quand ils siégeaient dans les tribunaux : ainsi, tous pouvaient participer. Mais attention : être citoyen était réservé aux hommes nés de parents athéniens. Les femmes, les étrangers et les esclaves, très nombreux, n'avaient aucun droit politique. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Attica_06-13_Athens_35_Parthenon.jpg?width=1280 | Le Parthénon, sur l'Acropole d'Athènes | enchaîné 10] Avec l'argent de la ligue des cités alliées, j'ai fait reconstruire les temples de l'Acropole, détruits par les Perses. Le plus beau est le Parthénon, dédié à la déesse Athéna, protectrice de la ville. [image: https://commons.wikimedia.org/wiki/Special:FilePath/PericlesFuneralOrationRijksmuseum.jpg?width=1280 | Périclès prononce un discours devant les Athéniens | enchaîné 10] En 431 avant Jésus-Christ, la guerre a éclaté entre Athènes et Sparte. Une terrible épidémie a frappé Athènes, et j'en suis mort deux ans plus tard. [retour | 5]",
  "questions": [
   {
    "q": "Que veut dire « démocratie » ?",
    "r": "le pouvoir du peuple",
    "f": [
     "le pouvoir d'un seul roi",
     "le pouvoir des prêtres"
    ],
    "e": "<strong>Démocratie</strong> vient du grec : le pouvoir (kratos) du peuple (dêmos)."
   },
   {
    "q": "Qui n'était pas citoyen à Athènes ?",
    "r": "les femmes, les étrangers et les esclaves",
    "f": [
     "les hommes nés à Athènes",
     "les soldats"
    ],
    "e": "Seuls les hommes nés de parents athéniens étaient citoyens : <strong>femmes, étrangers et esclaves</strong> étaient exclus."
   },
   {
    "q": "À quelle déesse le Parthénon est-il dédié ?",
    "r": "Athéna",
    "f": [
     "Aphrodite",
     "Héra"
    ],
    "e": "À <strong>Athéna</strong>, la protectrice d'Athènes."
   },
   {
    "q": "Comment s'appelait la colline où votaient les citoyens ?",
    "r": "la Pnyx",
    "f": [
     "le Capitole",
     "l'Olympe"
    ],
    "e": "La <strong>Pnyx</strong>, face à l'Acropole."
   },
   {
    "q": "Contre quelle cité Athènes est-elle entrée en guerre en 431 avant Jésus-Christ ?",
    "r": "Sparte",
    "f": [
     "Rome",
     "Babylone"
    ],
    "e": "Contre <strong>Sparte</strong> : c'est la guerre du Péloponnèse."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bust_Pericles_Chiaramonti.jpg?width=1280",
   "leg": "Le buste de Périclès, copie romaine d'un portrait grec"
  }
 },
 {
  "niveau": "6e – 5e",
  "nom": "Alexandre le Grand",
  "dates": "356 – 323 av. J.-C.",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "alexandre",
  "partie": "histoire",
  "apres": "65-grecs",
  "titre": "Alexandre le Grand, de la Grèce à l'Inde",
  "retenir": "Roi de Macédoine, il a conquis l'Empire perse jusqu'à l'Inde et a fondé Alexandrie ; la culture grecque s'est répandue dans tout l'Orient.",
  "texte": "Je m'appelle Alexandre. Je suis né en Macédoine, un royaume au nord de la Grèce. Mon père, le roi Philippe, a soumis les cités grecques. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Aristotle_Altemps_Inv8575.jpg?width=1280 | Aristote, mon professeur | enchaîné 10] Mon professeur était le grand savant Aristote. Il m'a appris la philosophie, les sciences, et m'a fait aimer l'Iliade d'Homère. Je dormais avec ce livre sous mon oreiller. À vingt ans, je suis devenu roi. Avec l'armée des Macédoniens et des Grecs, je suis parti conquérir l'immense Empire perse. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Battle_of_Issus_mosaic_%28from_Pompeii%29.jpg?width=1280 | Alexandre, à gauche, à la bataille d'Issos : une mosaïque retrouvée à Pompéi | enchaîné 10] J'ai battu le roi des Perses, Darius, plusieurs fois. J'ai conquis l'Égypte, la Mésopotamie, la Perse, et je suis allé jusqu'au fleuve Indus, en Inde. En onze ans, j'ai parcouru plus de vingt mille kilomètres. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Pharos_of_Alexandria%2C_reconstruction_2021.jpg?width=1280 | Le phare d'Alexandrie, tel qu'on l'imagine aujourd'hui | enchaîné 10] J'ai fondé de nombreuses villes. La plus célèbre est Alexandrie, en Égypte. Après moi, on y a construit un phare immense et une bibliothèque qui rassemblait les livres du monde entier. Mes soldats, épuisés, ont refusé d'aller plus loin. Je suis mort à Babylone, à trente-deux ans. Mon empire a été partagé entre mes généraux. Mais la langue et la culture grecques se sont répandues de l'Égypte jusqu'à l'Inde. [retour | 5]",
  "questions": [
   {
    "q": "De quel royaume Alexandre était-il roi ?",
    "r": "la Macédoine",
    "f": [
     "l'Égypte",
     "la Perse"
    ],
    "e": "Roi de <strong>Macédoine</strong>, au nord de la Grèce."
   },
   {
    "q": "Qui était le professeur d'Alexandre ?",
    "r": "Aristote",
    "f": [
     "Périclès",
     "Homère"
    ],
    "e": "Le savant <strong>Aristote</strong>."
   },
   {
    "q": "Quel empire Alexandre a-t-il conquis ?",
    "r": "l'Empire perse",
    "f": [
     "l'Empire romain",
     "l'Empire chinois"
    ],
    "e": "L'<strong>Empire perse</strong> du roi Darius."
   },
   {
    "q": "Quelle ville célèbre Alexandre a-t-il fondée en Égypte ?",
    "r": "Alexandrie",
    "f": [
     "Athènes",
     "Memphis"
    ],
    "e": "<strong>Alexandrie</strong>, avec plus tard son phare et sa bibliothèque."
   },
   {
    "q": "Jusqu'où Alexandre est-il allé vers l'est ?",
    "r": "jusqu'à l'Indus, en Inde",
    "f": [
     "jusqu'en Chine",
     "jusqu'au Japon"
    ],
    "e": "Jusqu'au fleuve <strong>Indus</strong>, en Inde."
   }
  ],
  "cours": [
   2,
   3
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bust_of_Alexander_the_Great_in_Musei_Capitolini.jpg?width=1280",
   "leg": "Le buste d'Alexandre, aux musées du Capitole, à Rome"
  }
 },
 {
  "niveau": "6e – 5e",
  "nom": "Jules César",
  "dates": "100 – 44 av. J.-C.",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "cesar",
  "partie": "histoire",
  "apres": "65-celtes",
  "titre": "Jules César, la conquête de la Gaule",
  "retenir": "Général romain, il a conquis la Gaule entre 58 et 50 av. J.-C., puis a pris le pouvoir à Rome et a été assassiné en 44 av. J.-C.",
  "texte": "Je m'appelle Caius Julius Caesar. Je suis né à Rome, dans une vieille famille noble. À mon époque, Rome était une république, gouvernée par le Sénat et par des magistrats élus. J'ai fait carrière en politique et je suis devenu consul, le plus haut magistrat de Rome. Puis on m'a confié le gouvernement d'une province, au sud de la Gaule. En 58 avant Jésus-Christ, j'ai commencé la conquête de toute la Gaule, peuplée de nombreux peuples celtes. La guerre a duré huit ans. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Lionel_Royer_-_Vercingetorix_Throwing_down_His_Weapons_at_the_feet_of_Julius_Caesar.jpg?width=1280 | Vercingétorix se rend à César, à Alésia, peint par Lionel Royer | enchaîné 10] Le chef gaulois Vercingétorix a uni plusieurs peuples contre moi. Je l'ai assiégé dans Alésia et il s'est rendu. J'ai raconté cette guerre dans un livre, la Guerre des Gaules. C'est grâce à lui qu'on connaît une grande partie de l'histoire des Gaulois. [image: https://commons.wikimedia.org/wiki/Special:FilePath/RRC_452-2_Julius_Caesar_coin.jpg?width=1280 | Une pièce de monnaie frappée pour César | enchaîné 10] Revenu en Italie avec mon armée, j'ai franchi le Rubicon, une petite rivière que les généraux n'avaient pas le droit de passer en armes. Ce fut la guerre civile. Je l'ai gagnée et je suis devenu dictateur à vie. J'ai aussi réformé le calendrier : le calendrier julien, avec ses années de trois cent soixante-cinq jours et ses années bissextiles. Le mois de juillet porte mon nom. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Jean-L%C3%A9on_G%C3%A9r%C3%B4me_-_The_Death_of_Caesar_-_Walters_37884.jpg?width=1280 | La mort de César, peinte par Jean-Léon Gérôme | enchaîné 10] Des sénateurs craignaient que je devienne roi. Le 15 mars de l'an 44 avant Jésus-Christ, ils m'ont tué en plein Sénat. Mon fils adoptif, Octave, a pris ma suite : il est devenu Auguste, le premier empereur. [retour | 5]",
  "questions": [
   {
    "q": "Quel territoire César a-t-il conquis de 58 à 50 avant Jésus-Christ ?",
    "r": "la Gaule",
    "f": [
     "l'Égypte",
     "la Grèce"
    ],
    "e": "La <strong>Gaule</strong>."
   },
   {
    "q": "Quel livre César a-t-il écrit ?",
    "r": "la Guerre des Gaules",
    "f": [
     "l'Iliade",
     "le Livre des merveilles"
    ],
    "e": "La <strong>Guerre des Gaules</strong>, source précieuse sur les Gaulois."
   },
   {
    "q": "Quel mois porte le nom de César ?",
    "r": "juillet",
    "f": [
     "août",
     "mars"
    ],
    "e": "<strong>Juillet</strong> (Julius). Août porte le nom d'Auguste."
   },
   {
    "q": "Comment César est-il mort ?",
    "r": "assassiné par des sénateurs",
    "f": [
     "à la bataille d'Alésia",
     "de vieillesse en Gaule"
    ],
    "e": "Il a été <strong>assassiné par des sénateurs</strong>, le 15 mars 44 avant Jésus-Christ."
   },
   {
    "q": "Qui a succédé à César et est devenu le premier empereur ?",
    "r": "Octave, devenu Auguste",
    "f": [
     "Vercingétorix",
     "Alexandre"
    ],
    "e": "Son fils adoptif <strong>Octave</strong>, devenu <strong>Auguste</strong>."
   }
  ],
  "cours": [
   0,
   2
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/The_%22Tusculum_portrait%22%2C_a_rare_bust_of_Julius_Caesar_in_his_lifetime%2C_45_-_43_BC%2C_Moi%2C_Auguste%2C_Empereur_de_Rome_exhibition%2C_Grand_Palais%2C_Paris_-_14628246546.jpg?width=1280",
   "leg": "Un portrait de César sculpté de son vivant"
  }
 },
 {
  "niveau": "6e – 5e",
  "nom": "Auguste",
  "dates": "63 av. J.-C. – 14 apr. J.-C.",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "auguste",
  "partie": "histoire",
  "apres": "65-antique",
  "titre": "Auguste, le premier empereur romain",
  "retenir": "Premier empereur romain, il a établi la paix romaine dans un empire organisé autour de la Méditerranée.",
  "texte": "Je m'appelle Octave. Jules César était mon grand-oncle. Il m'a adopté et m'a choisi pour lui succéder. J'avais dix-huit ans quand il a été assassiné. Pendant treize ans, j'ai combattu ses assassins, puis mon rival Marc Antoine, allié à la reine d'Égypte, Cléopâtre. Je les ai vaincus à la bataille d'Actium, en 31 avant Jésus-Christ. L'Égypte est devenue romaine. Les Romains étaient fatigués des guerres civiles. Le Sénat m'a donné le titre d'Auguste, qui veut dire « celui qui est sacré ». Je n'ai pas voulu être appelé roi : je me disais seulement le premier des citoyens. Mais en réalité, je décidais de tout : j'étais le premier empereur. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Ara_Pacis_%28SW%29.jpg?width=1280 | L'autel de la Paix d'Auguste, à Rome | enchaîné 10] J'ai mis fin aux guerres civiles. Le Sénat a fait construire à Rome un autel de la Paix. On parle de la paix romaine : pendant deux siècles, l'Empire a connu peu de guerres à l'intérieur de ses frontières. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Pont_du_Gard_BLS.jpg?width=1280 | Le pont du Gard, construit au premier siècle pour amener l'eau à Nîmes | enchaîné 10] L'Empire faisait le tour de la Méditerranée, que nous appelions « notre mer ». On y a construit des routes, des aqueducs comme le pont du Gard, des villes avec un forum, des thermes et un théâtre. Le latin s'y est répandu. Je me suis vanté d'avoir trouvé Rome en briques et de la laisser en marbre. J'ai régné quarante et un ans. Le mois d'août porte mon nom. [retour | 5]",
  "questions": [
   {
    "q": "Quel titre le Sénat a-t-il donné à Octave ?",
    "r": "Auguste",
    "f": [
     "Pharaon",
     "Roi des Francs"
    ],
    "e": "Le titre d'<strong>Auguste</strong>, « celui qui est sacré »."
   },
   {
    "q": "Comment appelle-t-on la longue période de paix commencée sous Auguste ?",
    "r": "la paix romaine",
    "f": [
     "la guerre de Cent Ans",
     "la Renaissance"
    ],
    "e": "La <strong>paix romaine</strong>."
   },
   {
    "q": "Quelle mer était au centre de l'Empire romain ?",
    "r": "la Méditerranée",
    "f": [
     "la mer du Nord",
     "la mer Baltique"
    ],
    "e": "La <strong>Méditerranée</strong>, « notre mer » pour les Romains."
   },
   {
    "q": "À quoi servait le pont du Gard ?",
    "r": "à amener l'eau à Nîmes",
    "f": [
     "à faire passer les chars de course",
     "à défendre la ville"
    ],
    "e": "C'est un <strong>aqueduc</strong> : il amenait l'eau à Nîmes."
   },
   {
    "q": "Contre qui Octave a-t-il gagné la bataille d'Actium ?",
    "r": "Marc Antoine et Cléopâtre",
    "f": [
     "Vercingétorix",
     "Darius"
    ],
    "e": "Contre <strong>Marc Antoine et Cléopâtre</strong>."
   }
  ],
  "cours": [
   0,
   1
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Statue-Augustus.jpg?width=1280",
   "leg": "L'Auguste de Prima Porta, au Vatican"
  }
 },
 {
  "niveau": "6e – 5e",
  "nom": "Justinien et Théodora",
  "dates": "VIe siècle",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "justinien",
  "partie": "histoire",
  "apres": "65-chretientes",
  "titre": "Justinien et Théodora, l'empire de Byzance",
  "retenir": "Empereur byzantin, avec son épouse Théodora, il a fait bâtir Sainte-Sophie et rassembler le droit romain.",
  "texte": "Je m'appelle Justinien. J'ai été empereur à Constantinople, il y a près de mille cinq cents ans. L'Empire romain d'Occident avait disparu, mais l'Empire romain d'Orient continuait : on l'appelle aujourd'hui l'Empire byzantin. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Mosaic_of_Theodora_-_Basilica_San_Vitale_%28Ravenna%29.jpg?width=1280 | L'impératrice Théodora et sa cour, sur une mosaïque de Ravenne | enchaîné 10] Mon épouse, Théodora, était fille d'un gardien d'ours du cirque et elle avait été actrice. Pour l'épouser, j'ai fait changer la loi. Elle a gouverné avec moi. En 532, une grande révolte a éclaté à Constantinople. Je voulais fuir. Théodora m'a convaincu de rester et de résister. La révolte a été écrasée. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Hagia_Sophia_Mars_2013.jpg?width=1280 | Sainte-Sophie, à Istanbul (autrefois Constantinople) | enchaîné 10] Après cette révolte, j'ai fait reconstruire la grande église de Sainte-Sophie. En cinq ans, des milliers d'ouvriers ont élevé une coupole immense, qui semblait suspendue au ciel. C'est le cœur de la chrétienté orthodoxe. [image: https://commons.wikimedia.org/wiki/Special:FilePath/1st_page_of_1488_Nuremberg_ed._of_Codex_%28Corpus_juris_civilis%29_LCCN2006691926.jpg?width=1280 | Une édition imprimée, bien plus tard, du droit rassemblé par Justinien | enchaîné 10] J'ai fait rassembler toutes les lois romaines dans un grand recueil, le Code de Justinien. Beaucoup de pays d'Europe s'en sont inspirés, jusqu'au Code civil de Napoléon. Mes généraux ont reconquis l'Italie, Rome et Ravenne. Mais une terrible épidémie de peste a ravagé l'empire. Théodora est morte en 548, et moi en 565, après trente-huit ans de règne. [retour | 5]",
  "questions": [
   {
    "q": "Quelle était la capitale de l'Empire byzantin ?",
    "r": "Constantinople",
    "f": [
     "Rome",
     "Athènes"
    ],
    "e": "<strong>Constantinople</strong>, aujourd'hui Istanbul."
   },
   {
    "q": "Quelle grande église Justinien a-t-il fait reconstruire ?",
    "r": "Sainte-Sophie",
    "f": [
     "Notre-Dame de Paris",
     "Saint-Pierre de Rome"
    ],
    "e": "<strong>Sainte-Sophie</strong>, avec son immense coupole."
   },
   {
    "q": "Qu'a fait rassembler Justinien dans un grand recueil ?",
    "r": "les lois romaines",
    "f": [
     "les poèmes grecs",
     "les cartes du monde"
    ],
    "e": "Le <strong>Code de Justinien</strong> rassemble les lois romaines."
   },
   {
    "q": "Qui était Théodora ?",
    "r": "l'impératrice, épouse de Justinien",
    "f": [
     "la reine d'Égypte",
     "une sainte du Moyen Âge"
    ],
    "e": "L'<strong>impératrice</strong>, qui gouvernait avec Justinien."
   },
   {
    "q": "Dans quelle ville d'Italie voit-on les mosaïques de Justinien et Théodora ?",
    "r": "Ravenne",
    "f": [
     "Venise",
     "Florence"
    ],
    "e": "À <strong>Ravenne</strong>, dans l'église Saint-Vital."
   }
  ],
  "cours": [
   1,
   2
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Justinian_mosaic%2C_San_Vitale%2C_consecrated_547%2C_Ravenna%2C_Italy.jpg?width=1280",
   "leg": "Justinien et sa cour, sur une mosaïque de Ravenne"
  }
 },
 {
  "niveau": "6e – 5e",
  "nom": "Haroun al-Rachid",
  "dates": "766 – 809",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "haroun",
  "partie": "histoire",
  "apres": "65-chretientes",
  "titre": "Haroun al-Rachid et Bagdad",
  "retenir": "Calife abbasside, il a régné sur un immense empire depuis Bagdad, ville de savants et de commerce.",
  "texte": "Je m'appelle Haroun al-Rachid. J'ai été calife, c'est-à-dire le chef des musulmans, il y a plus de mille deux cents ans. Je suis de la famille des Abbassides. Mon empire allait de l'Afrique du Nord jusqu'à l'Asie centrale. Ma capitale était Bagdad, une ville toute neuve, construite en cercle au bord du Tigre, sur ordre de mon grand-père. Bagdad était l'une des plus grandes villes du monde. Des caravanes et des bateaux y apportaient la soie de Chine, les épices de l'Inde, l'or d'Afrique. On y payait avec des pièces d'or, les dinars. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Persian_astrolabe.jpg?width=1280 | Un astrolabe, instrument perfectionné par les savants du monde musulman | enchaîné 10] J'ai fait venir à Bagdad des savants, des poètes et des médecins. Ils ont traduit en arabe les livres des savants grecs, comme Aristote. Ils ont fabriqué du papier, appris des Chinois, bien moins cher que le parchemin. Sous mon fils, cette grande bibliothèque est devenue la Maison de la sagesse. Les savants de Bagdad ont fait progresser les mathématiques, l'astronomie et la médecine. C'est par eux que l'Europe a reçu les chiffres que tu utilises : on les appelle les chiffres arabes, mais ils sont venus de l'Inde. J'ai échangé des ambassades avec l'empereur Charlemagne. Je lui ai envoyé des cadeaux, et même un éléphant, nommé Abul-Abbas, qui a fait le voyage jusqu'à Aix-la-Chapelle. Ma cour était si brillante que des conteurs m'ont fait entrer, bien plus tard, dans les histoires des Mille et Une Nuits. [retour | 5]",
  "questions": [
   {
    "q": "Quelle était la capitale du calife Haroun al-Rachid ?",
    "r": "Bagdad",
    "f": [
     "Constantinople",
     "Le Caire"
    ],
    "e": "<strong>Bagdad</strong>, au bord du Tigre."
   },
   {
    "q": "Que veut dire « calife » ?",
    "r": "le chef des musulmans",
    "f": [
     "un marchand de soie",
     "un savant grec"
    ],
    "e": "Le <strong>calife</strong> est le successeur du prophète, chef des musulmans."
   },
   {
    "q": "Quel animal Haroun al-Rachid a-t-il offert à Charlemagne ?",
    "r": "un éléphant",
    "f": [
     "un lion",
     "un chameau"
    ],
    "e": "Un <strong>éléphant</strong>, nommé Abul-Abbas."
   },
   {
    "q": "Dans quelle langue les savants de Bagdad ont-ils traduit les livres grecs ?",
    "r": "l'arabe",
    "f": [
     "le latin",
     "le chinois"
    ],
    "e": "En <strong>arabe</strong>."
   },
   {
    "q": "D'où viennent, au départ, les chiffres que nous appelons arabes ?",
    "r": "de l'Inde",
    "f": [
     "de Rome",
     "de Grèce"
    ],
    "e": "Ils sont venus de l'<strong>Inde</strong>, puis sont passés par le monde arabe avant d'arriver en Europe."
   }
  ],
  "cours": [
   0,
   3
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Harun_al-Rashid_receives_envoys_from_Charlemagne.jpg?width=1280",
   "leg": "Haroun al-Rachid reçoit les envoyés de Charlemagne, peint par Julius Köckert au XIXe siècle"
  }
 },
 {
  "niveau": "6e – 5e",
  "nom": "Christophe Colomb",
  "dates": "1451 – 1506",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "colomb",
  "partie": "histoire",
  "apres": "65-europe16",
  "titre": "Christophe Colomb et la rencontre avec l'Amérique",
  "retenir": "En 1492, en cherchant la route des Indes par l'ouest, il a atteint l'Amérique ; la conquête a été terrible pour les peuples amérindiens.",
  "texte": "Je m'appelle Christophe Colomb. Je suis né à Gênes, en Italie, une ville de marins. Très jeune, j'ai navigué en Méditerranée et dans l'Atlantique. À mon époque, les Européens voulaient aller chercher les épices et la soie en Asie, qu'ils appelaient les Indes. Les savants savaient que la Terre est ronde. J'ai pensé qu'en naviguant toujours vers l'ouest, j'arriverais en Asie. Mais je croyais la Terre bien plus petite qu'elle n'est. [image: https://commons.wikimedia.org/wiki/Special:FilePath/R%C3%A9plica_de_la_carabela_Santa_Mar%C3%ADa_en_San_Sebasti%C3%A1n..jpg?width=1280 | Une copie de la Santa María, mon navire | enchaîné 10] Le roi et la reine d'Espagne ont accepté de payer mon voyage. Le 3 août 1492, je suis parti avec trois navires : la Santa María, la Pinta et la Niña. Après plus de deux mois de traversée, mes marins voulaient faire demi-tour. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Landing_of_Columbus_%282%29.jpg?width=1280 | Le débarquement de Colomb, peint par John Vanderlyn au XIXe siècle | enchaîné 10] Le 12 octobre 1492, nous avons touché une île des Bahamas. Je croyais être aux Indes : j'ai appelé les habitants des Indiens. En réalité, j'avais atteint un continent inconnu des Européens, que l'on a appelé plus tard l'Amérique. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Taino_stone_collar.jpg?width=1280 | Un collier de pierre des Taïnos, les habitants des îles où j'ai débarqué | enchaîné 10] Les habitants de ces îles, les Taïnos, nous ont bien accueillis. Mais je les ai obligés à chercher de l'or et j'en ai emmené en Espagne. Après moi, les conquérants ont soumis les peuples d'Amérique. Les violences, le travail forcé et les maladies venues d'Europe ont fait mourir une très grande partie des Amérindiens. J'ai fait quatre voyages. Je suis mort en Espagne en 1506, en croyant toujours avoir atteint l'Asie. [retour | 5]",
  "questions": [
   {
    "q": "En quelle année Christophe Colomb a-t-il atteint l'Amérique ?",
    "r": "1492",
    "f": [
     "1515",
     "1789"
    ],
    "e": "En <strong>1492</strong>."
   },
   {
    "q": "Où Colomb pensait-il arriver ?",
    "r": "aux Indes, en Asie",
    "f": [
     "en Afrique",
     "au pôle Sud"
    ],
    "e": "Il pensait atteindre les <strong>Indes</strong>, en Asie, par l'ouest."
   },
   {
    "q": "Quel pays a payé le voyage de Colomb ?",
    "r": "l'Espagne",
    "f": [
     "la France",
     "l'Angleterre"
    ],
    "e": "Le roi et la reine d'<strong>Espagne</strong>."
   },
   {
    "q": "Comment s'appelaient les habitants des îles où Colomb a débarqué ?",
    "r": "les Taïnos",
    "f": [
     "les Aztèques",
     "les Incas"
    ],
    "e": "Les <strong>Taïnos</strong>."
   },
   {
    "q": "Qu'est-ce qui a fait mourir une grande partie des Amérindiens après la conquête ?",
    "r": "les violences, le travail forcé et les maladies venues d'Europe",
    "f": [
     "un grand tremblement de terre",
     "une guerre entre les Taïnos et les Incas"
    ],
    "e": "Les <strong>violences</strong>, le <strong>travail forcé</strong> et les <strong>maladies</strong> apportées par les Européens."
   }
  ],
  "cours": [
   0,
   4
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Portrait_of_a_Man%2C_Said_to_be_Christopher_Columbus.jpg?width=1280",
   "leg": "Un portrait, peint par Sebastiano del Piombo, que l'on dit être celui de Colomb"
  }
 },
 {
  "niveau": "6e – 5e",
  "nom": "Léonard de Vinci",
  "dates": "1452 – 1519",
  "domaine": "Histoire",
  "voix": "homme",
  "id": "leonard",
  "partie": "histoire",
  "apres": "65-europe16",
  "titre": "Léonard de Vinci, l'homme de la Renaissance",
  "retenir": "Peintre, ingénieur et savant de la Renaissance, il a peint La Joconde et fini sa vie en France, auprès de François Ier.",
  "texte": "Je m'appelle Léonard. Je suis né en 1452 près du village de Vinci, en Toscane : c'est pourquoi on m'appelle Léonard de Vinci. Adolescent, je suis entré dans l'atelier d'un grand artiste de Florence, Verrocchio. J'y ai appris à peindre, à sculpter, à préparer les couleurs. Florence était alors le cœur de la Renaissance : les artistes redécouvraient l'Antiquité et observaient la nature. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Leonardo_da_Vinci_-_The_Last_Supper_high_res.jpg?width=1280 | La Cène, que j'ai peinte sur un mur du couvent de Milan | enchaîné 10] À Milan, j'ai travaillé pour le duc Ludovic Sforza. J'y ai peint La Cène, le dernier repas du Christ avec ses apôtres, sur le mur d'un réfectoire. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Da_Vinci_Vitruve_Luc_Viatour.jpg?width=1280 | L'Homme de Vitruve, un de mes dessins | enchaîné 10] J'étais curieux de tout. J'ai rempli des milliers de pages de carnets, écrites à l'envers, de droite à gauche : on les lit avec un miroir. J'ai étudié le corps humain, l'eau, le vol des oiseaux. L'Homme de Vitruve montre les proportions idéales du corps. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Leonardo_da_vinci%2C_Drawing_of_a_flying_machine.jpg?width=1280 | Une de mes machines volantes, dessinée dans mes carnets | enchaîné 10] J'ai imaginé des machines volantes, des ponts, des canaux, des machines de guerre. Peu ont été construites, mais elles montrent tout ce que je cherchais. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg?width=1280 | La Joconde, aujourd'hui au musée du Louvre | enchaîné 10] J'ai commencé à Florence le portrait d'une dame, Lisa Gherardini, épouse d'un marchand : c'est La Joconde. Je ne m'en suis jamais séparé et je l'ai retouchée pendant des années. [image: https://commons.wikimedia.org/wiki/Special:FilePath/Amboise_-_Ch%C3%A2teau_du_Clos_Luc%C3%A9_-_001.jpg?width=1280 | Le Clos Lucé, à Amboise, où j'ai passé mes dernières années | enchaîné 10] Le roi de France, François Ier, m'a invité près de son château d'Amboise. J'y ai apporté La Joconde. Je suis mort au Clos Lucé, en 1519. Voilà pourquoi La Joconde est aujourd'hui au Louvre. [retour | 5]",
  "questions": [
   {
    "q": "Quel tableau célèbre Léonard de Vinci a-t-il peint ?",
    "r": "La Joconde",
    "f": [
     "Le Sacre de Napoléon",
     "La Liberté guidant le peuple"
    ],
    "e": "<strong>La Joconde</strong>, aujourd'hui au Louvre."
   },
   {
    "q": "Comment Léonard écrivait-il dans ses carnets ?",
    "r": "à l'envers, de droite à gauche",
    "f": [
     "en grec ancien",
     "en hiéroglyphes"
    ],
    "e": "À <strong>l'envers</strong> : on lit ses carnets avec un miroir."
   },
   {
    "q": "Quel roi de France a invité Léonard à Amboise ?",
    "r": "François Ier",
    "f": [
     "Louis XIV",
     "Henri IV"
    ],
    "e": "<strong>François Ier</strong>."
   },
   {
    "q": "Comment s'appelle la période où vivait Léonard, quand les artistes redécouvraient l'Antiquité ?",
    "r": "la Renaissance",
    "f": [
     "la Préhistoire",
     "la Révolution"
    ],
    "e": "La <strong>Renaissance</strong>."
   },
   {
    "q": "Que montre l'Homme de Vitruve ?",
    "r": "les proportions idéales du corps humain",
    "f": [
     "une machine volante",
     "le plan de Florence"
    ],
    "e": "Les <strong>proportions</strong> du corps humain."
   }
  ],
  "cours": [
   0,
   3
  ],
  "portrait": {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Leonardo_da_Vinci_-_presumed_self-portrait_-_WGA12798.jpg?width=1280",
   "leg": "Un dessin à la sanguine, que l'on pense être mon autoportrait"
  }
 }
];
/* ============================================================
   v8 (15 déc. 2026) : LES PORTRAITS CHOISIS PAR STÉPHANE (fichier portraits.txt)
   Pourquoi : Claude ne place pas lui-même de photographies de personnes réelles dans les films.
   Stéphane choisit ces photos sur Wikimedia Commons et les écrit dans histogeo/portraits.txt,
   une ligne par personnage :   identifiant | nom du fichier Commons | légende (facultative)
   Au démarrage, l'appli lit ce fichier et remplace le portrait du film (celui du début et de la fin).
   Les lignes qui commencent par # sont des commentaires. Fichier absent ou vide : rien ne change.
   ============================================================ */
(function () {
  const url = (f) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f.trim().replace(/ /g, '_'))}?width=1280`;
  fetch('portraits.txt', { cache: 'no-store' }).then((r) => (r.ok ? r.text() : '')).then((txt) => {
    String(txt || '').split(/\r?\n/).forEach((ligne) => {
      if (!ligne.trim() || ligne.trim().startsWith('#')) return;
      const [id, fichier, leg] = ligne.split('|').map((x) => (x || '').trim());
      const s = SAVANTS.find((x) => x.id === id);
      if (!s || !fichier) return;
      s.portrait = { src: url(decodeURIComponent(fichier.replace(/^.*?(?:File:|Fichier:)/, '').replace(/\?.*$/, '')).replace(/_/g, ' ')), leg: leg || s.nom };
    });
  }).catch(() => {});
})();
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
  const fp = String(src).match(/Special:FilePath\/([^?]+)/);   /* v7 : les images des films passent par Special:FilePath */
  if (fp) return `https://commons.wikimedia.org/wiki/File:${fp[1]}`;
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
    <div id="diapo-picker" class="diapo-picker hidden" role="dialog" aria-modal="true" aria-label="Diaporamas des personnages">
      <div class="diapo-card">
        <div class="diapo-head"><h2>🎬 Diaporamas</h2><button type="button" class="diapo-x" id="diapo-close" aria-label="Fermer" title="Fermer">✕</button></div>
        <p class="diapo-intro">${typeof DIAPO_INTRO === 'string' ? DIAPO_INTRO : 'Les savants qui ont fait avancer la science racontent leur vie, en images.'} Choisissez un niveau, puis un personnage.</p>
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
    if (cours && s.cours) s.cours.forEach((i) => { if (s.questions[i]) cours.push(s.questions[i]); });
  });
})();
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
    QUIZ[cle] = [...sav.flatMap((s) => s.questions), ...prol.flatMap((e) => QUIZ[e.quizCulture])];
    NOTION_QUIZ[cle] = 'Culture : personnages, métiers, œuvres d\'art…';
    const n = Math.min(12, QUIZ[cle].length);
    const noms = [...sav.map((s) => s.nom.replace(/ \(.*\)$/, '')), ...prol.map((e) => e.titre.split(' : ')[0].toLowerCase())];
    const liste = `${noms.slice(0, -1).join(', ')} et ${noms[noms.length - 1]}`;
    const e = {
      jeu: `${C.id}-cult-${partie}`, quiz: cle, n, classes: [C.id], quizCours: true, culture: true,
      titre: 'Quiz de culture : personnages, métiers, œuvres d\'art…',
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
    <p class="modal-hint ins-note">Le compte est commun à toutes les applications de Mneméducation (MNEMORTHO, MNEMOGRAM, MNEMOTEXTES, MNEMOMATHS, MNEMOSCIENCES, MNEMOHISTOGEO) et à MNEMART : la même adresse e-mail et le même mot de passe servent partout.</p>`;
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
