/* ============================================================
   SUPER QUIZ — app.js
   v1 (16 déc. 2026, idée de Stéphane) : « un super quiz qui mélange les questions de toutes les applications,
   comme un jeu de culture générale, pour chaque niveau ou cumulatif (un ou plusieurs niveaux) ».
   Les questions viennent des quiz de cours, des diaporamas et des exercices des six applications
   (fichiers questions-ce.js, questions-cm.js, questions-65.js, questions-43.js, régénérés quand les applis changent).
   Trois jeux :
   - le grand défi : la roue choisit une matière parmi celles qu'on n'a pas encore gagnées ; deux bonnes réponses
     dans une matière font gagner sa part du camembert ; on gagne quand on a les six parts ;
   - la partie rapide : vingt questions mélangées ;
   - une seule matière : quinze questions.
   ============================================================ */
const APP_VERSION = 'v1';
const $ = (id) => document.getElementById(id);
const CATS = {
  fr: { nom: 'Français', coul: '#9a5b2a' },
  ma: { nom: 'Mathématiques', coul: '#e07b1a' },
  sc: { nom: 'Sciences', coul: '#2e8b57' },
  hi: { nom: 'Histoire et EMC', coul: '#d9a400' },
  ge: { nom: 'Géographie', coul: '#2b6cb0' },
  cu: { nom: 'Culture et arts', coul: '#c2417a' },
};
const ORDRE_CATS = ['fr', 'ma', 'sc', 'hi', 'ge', 'cu'];
const NIVEAUX = [{ id: 'ce', nom: 'CE1 – CE2' }, { id: 'cm', nom: 'CM1 – CM2' }, { id: '65', nom: '6e – 5e' }, { id: '43', nom: '4e – 3e' }];
const PARTS_POUR_GAGNER = 2;   /* bonnes réponses dans une matière pour gagner sa part */
const CLE = 'superquiz-reglages', CLE_REC = 'superquiz-records';

const lit = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const ecrit = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* navigation privée */ } };
const melange = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const plat = (t) => String(t == null ? '' : t).replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

let reglages = lit(CLE, { niveaux: ['ce'] });
if (!Array.isArray(reglages.niveaux) || !reglages.niveaux.length) reglages.niveaux = ['ce'];
const charges = new Set();
function chargeNiveaux(L) {
  return Promise.all(L.filter((n) => !charges.has(n)).map((n) => new Promise((ok, ko) => {
    const s = document.createElement('script'); s.src = `questions-${n}.js?v=1`;
    s.onload = () => { charges.add(n); ok(); }; s.onerror = ko; document.head.appendChild(s);
  })));
}
const reserve = () => (window.SQ_Q || []).filter((q) => reglages.niveaux.includes(q[1]));

/* ---------- l'accueil ---------- */
function dessineAccueil() {
  $('version').textContent = APP_VERSION;
  $('niveaux').innerHTML = NIVEAUX.map((n) => `<button type="button" class="niveau${reglages.niveaux.includes(n.id) ? ' on' : ''}" data-n="${n.id}" aria-pressed="${reglages.niveaux.includes(n.id)}">${n.nom}</button>`).join('');
  $('niveaux').querySelectorAll('.niveau').forEach((b) => b.addEventListener('click', () => {
    const n = b.dataset.n; const L = reglages.niveaux.includes(n) ? reglages.niveaux.filter((x) => x !== n) : [...reglages.niveaux, n];
    if (!L.length) return;   /* au moins un niveau */
    reglages.niveaux = NIVEAUX.map((x) => x.id).filter((x) => L.includes(x)); ecrit(CLE, reglages); dessineAccueil();
  }));
  $('matieres').innerHTML = ORDRE_CATS.map((c) => `<button type="button" class="matiere" data-c="${c}" style="background:${CATS[c].coul}">${CATS[c].nom}</button>`).join('');
  $('matieres').querySelectorAll('.matiere').forEach((b) => b.addEventListener('click', () => commence('matiere', b.dataset.c)));
  chargeNiveaux(reglages.niveaux).then(() => {
    const R = reserve();
    $('compte').textContent = `${R.length} questions dans la réserve pour ${reglages.niveaux.length > 1 ? 'ces niveaux' : 'ce niveau'}.`;
  }).catch(() => { $('compte').textContent = 'Les questions ne sont pas disponibles pour le moment (connexion ?).'; });
  const rec = lit(CLE_REC, {}); const k = reglages.niveaux.join('+');
  $('records').textContent = rec[k] ? `Ton record au grand défi pour ${reglages.niveaux.length > 1 ? 'ces niveaux' : 'ce niveau'} : les six parts en ${rec[k]} questions.` : '';
}
document.querySelectorAll('.jeu').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.mode === 'matiere') { $('matieres').classList.toggle('hidden'); return; }
  commence(b.dataset.mode);
}));

/* ---------- la partie ---------- */
let P = null;
function montre(id) { ['accueil', 'jeu', 'roue-ecran', 'fin'].forEach((x) => $(x).classList.toggle('hidden', x !== id)); window.scrollTo(0, 0); }
function commence(mode, cat) {
  chargeNiveaux(reglages.niveaux).then(() => {
    const R = reserve();
    if (!R.length) return;
    P = { mode, cat, vues: new Set(), n: 0, bonnes: 0, parts: {}, points: {}, parCat: {}, total: mode === 'rapide' ? 20 : mode === 'matiere' ? 15 : 0 };
    ORDRE_CATS.forEach((c) => { P.points[c] = 0; P.parCat[c] = [0, 0]; });
    if (mode === 'defi') { dessineRoue(); montre('roue-ecran'); majCamembert(); $('roue-msg').textContent = 'Fais tourner la roue pour connaître ta première matière.'; $('tourner').classList.remove('hidden'); $('progression2').textContent = progression(); }
    else questionSuivante();
  });
}
function tire(cat) {
  const R = reserve();
  let L = R.filter((q) => (!cat || q[0] === cat) && !P.vues.has(q));
  if (!L.length) { P.vues = new Set(); L = R.filter((q) => !cat || q[0] === cat); }   /* réserve épuisée : on recommence */
  if (!cat && P.mode === 'rapide') {   /* partie rapide : on alterne les matières */
    const c = ORDRE_CATS[P.n % ORDRE_CATS.length]; const L2 = L.filter((q) => q[0] === c); if (L2.length) L = L2;
  }
  const q = L[Math.floor(Math.random() * L.length)]; P.vues.add(q); return q;
}
function progression() {
  if (P.mode === 'defi') return `Le grand défi · ${Object.keys(P.parts).length} part${Object.keys(P.parts).length > 1 ? 's' : ''} sur 6 · ${P.n} question${P.n > 1 ? 's' : ''}`;
  return `${P.mode === 'matiere' ? CATS[P.cat].nom : 'Partie rapide'} · question ${Math.min(P.n + 1, P.total)} sur ${P.total}`;
}
function questionSuivante(cat) {
  if (P.mode !== 'defi' && P.n >= P.total) { finPartie(); return; }
  const q = tire(cat || (P.mode === 'matiere' ? P.cat : null));
  P.q = q;
  montre('jeu');
  const [c, niv, texte, bonne, fausses, expl, voix, fig] = q;
  $('cat').textContent = `${CATS[c].nom} · ${NIVEAUX.find((n) => n.id === niv).nom}`; $('cat').style.background = CATS[c].coul;
  $('question').innerHTML = texte;
  $('figure').innerHTML = fig || '';
  $('progression').textContent = progression();
  $('score').textContent = `${P.bonnes} bonne${P.bonnes > 1 ? 's' : ''} réponse${P.bonnes > 1 ? 's' : ''}`;
  const choix = melange([bonne, ...melange(fausses).slice(0, 3)]); P.choix = choix;
  $('reponses').innerHTML = choix.map((t, i) => `<button type="button" class="rep" data-i="${i}">${t}</button>`).join('');
  $('reponses').querySelectorAll('.rep').forEach((b) => b.addEventListener('click', () => repond(b, choix[Number(b.dataset.i)] === bonne)));
  $('correction').classList.add('hidden'); $('suivant').classList.add('hidden');
  majCamembert();
  if (window.speechSynthesis && speechSynthesis.speaking) speechSynthesis.cancel();
}
function repond(b, juste) {
  const [c, , , bonne, , expl] = P.q;
  P.n += 1; P.parCat[c][1] += 1;
  $('reponses').querySelectorAll('.rep').forEach((x) => { x.disabled = true; if (P.choix[Number(x.dataset.i)] === bonne) x.classList.add('bonne'); });
  if (juste) { b.classList.add('bonne'); P.bonnes += 1; P.parCat[c][0] += 1; } else b.classList.add('fausse');
  let msg = juste ? '<strong>Bravo !</strong> ' : `<strong>Ce n'est pas ça.</strong> La bonne réponse : <strong>${bonne}</strong>. `;
  if (expl && plat(expl) !== plat(bonne)) msg += expl;
  if (P.mode === 'defi' && juste && !P.parts[c]) {
    P.points[c] += 1;
    if (P.points[c] >= PARTS_POUR_GAGNER) { P.parts[c] = true; msg += `<br><strong>🎉 Tu gagnes la part ${CATS[c].nom} !</strong>`; }
    else msg += `<br>Encore ${PARTS_POUR_GAGNER - P.points[c]} bonne réponse en ${CATS[c].nom} pour gagner sa part.`;
  }
  $('correction').innerHTML = msg; $('correction').className = `correction ${juste ? 'ok' : 'non'}`;
  $('suivant').classList.remove('hidden');
  $('suivant').textContent = P.mode === 'defi' ? (Object.keys(P.parts).length === 6 ? 'Voir ma victoire →' : 'Retour à la roue →') : (P.n >= P.total ? 'Voir mon score →' : 'Question suivante →');
  majCamembert();
}
$('suivant').addEventListener('click', () => {
  if (P.mode === 'defi') {
    if (Object.keys(P.parts).length === 6) { finPartie(); return; }
    montre('roue-ecran'); $('progression2').textContent = progression(); majCamembert(); $('roue-msg').textContent = ''; $('tourner').classList.remove('hidden'); return;
  }
  questionSuivante();
});

/* ---------- la voix ---------- */
$('ecouter').addEventListener('click', () => {
  if (!('speechSynthesis' in window) || !P || !P.q) return;
  speechSynthesis.cancel();
  const [, , texte, , , , voix] = P.q;
  const reps = [...$('reponses').querySelectorAll('.rep')].map((b) => plat(b.innerHTML));
  const u = new SpeechSynthesisUtterance(`${voix || plat(texte).replace(/…/g, ', …')}. ${reps.join(' ? ')} ?`);
  u.lang = 'fr-FR'; const v = speechSynthesis.getVoices().find((x) => /^fr/i.test(x.lang)); if (v) u.voice = v; u.rate = 0.95;
  speechSynthesis.speak(u);
});

/* ---------- le camembert et la roue ---------- */
function secteur(i, n, r, cx, cy) {
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  return `M${cx},${cy} L${cx + r * Math.cos(a0)},${cy + r * Math.sin(a0)} A${r},${r} 0 0 1 ${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} Z`;
}
function majCamembert() {
  if (!P) return;
  const svg = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#fff" stroke="#7a5530" stroke-width="3"/>${ORDRE_CATS.map((c, i) => {
    const gagne = P.parts[c]; const demi = !gagne && P.points[c] > 0;
    return `<path d="${secteur(i, 6, 44, 50, 50)}" fill="${CATS[c].coul}" opacity="${gagne ? 1 : demi ? 0.35 : 0.08}" stroke="#fff" stroke-width="1.5"><title>${CATS[c].nom}</title></path>`;
  }).join('')}</svg>`;
  $('camembert').innerHTML = svg; $('camembert2').innerHTML = svg;
}
let angleRoue = 0;
function dessineRoue() {
  $('roue').innerHTML = `<svg viewBox="0 0 200 200">${ORDRE_CATS.map((c, i) => {
    const a = ((i + 0.5) / 6) * 2 * Math.PI - Math.PI / 2;
    return `<path d="${secteur(i, 6, 98, 100, 100)}" fill="${CATS[c].coul}" stroke="#fff" stroke-width="2"/><text x="${100 + 62 * Math.cos(a)}" y="${100 + 62 * Math.sin(a)}" fill="#fff" font-family="Arial" font-weight="700" font-size="11" text-anchor="middle" dominant-baseline="middle" transform="rotate(${((i + 0.5) / 6) * 360} ${100 + 62 * Math.cos(a)} ${100 + 62 * Math.sin(a)})">${({ fr: 'Français', ma: 'Maths', sc: 'Sciences', hi: 'Histoire', ge: 'Géographie', cu: 'Culture' })[c]}</text>`;
  }).join('')}<circle cx="100" cy="100" r="14" fill="#fff" stroke="#7a5530" stroke-width="3"/></svg>`;
}
$('tourner').addEventListener('click', () => {
  const restantes = ORDRE_CATS.filter((c) => !P.parts[c]);
  const c = restantes[Math.floor(Math.random() * restantes.length)]; const i = ORDRE_CATS.indexOf(c);
  /* la flèche est en haut : on tourne pour amener le milieu du secteur i sous la flèche */
  const cible = 360 - ((i + 0.5) / 6) * 360;
  angleRoue += 1440 + ((cible - (angleRoue % 360)) + 360) % 360;
  $('roue').style.transform = `rotate(${angleRoue}deg)`;
  $('tourner').classList.add('hidden'); $('roue-msg').textContent = '';
  setTimeout(() => { $('roue-msg').textContent = `${CATS[c].nom} !`; $('roue-msg').style.color = CATS[c].coul; setTimeout(() => questionSuivante(c), 900); }, 2700);
});

/* ---------- la fin ---------- */
function finPartie() {
  montre('fin');
  if (P.mode === 'defi') {
    $('fin-titre').innerHTML = '🏆 Victoire !';
    $('fin-msg').textContent = `Tu as gagné les six parts en ${P.n} questions, avec ${P.bonnes} bonnes réponses.`;
    const rec = lit(CLE_REC, {}); const k = reglages.niveaux.join('+');
    if (!rec[k] || P.n < rec[k]) { rec[k] = P.n; ecrit(CLE_REC, rec); $('fin-msg').textContent += ' C\'est ton nouveau record !'; }
  } else {
    const pc = Math.round((P.bonnes / P.total) * 100);
    $('fin-titre').innerHTML = pc >= 80 ? '🌟 Superbe !' : pc >= 50 ? '👍 Bien joué !' : '💪 Continue !';
    $('fin-msg').textContent = `${P.bonnes} bonnes réponses sur ${P.total}.${pc < 50 ? ' Les diaporamas et les exercices des applications t\'aideront à progresser.' : ''}`;
  }
  $('fin-stats').innerHTML = ORDRE_CATS.filter((c) => P.parCat[c][1]).map((c) => `<div class="fin-stat" style="background:${CATS[c].coul}"><b>${P.parCat[c][0]} / ${P.parCat[c][1]}</b>${CATS[c].nom}</div>`).join('');
}
$('rejouer').addEventListener('click', () => commence(P.mode, P.cat));
$('menu').addEventListener('click', () => { montre('accueil'); dessineAccueil(); });
const arrete = () => { if (confirm('Arrêter la partie ?')) { if ('speechSynthesis' in window) speechSynthesis.cancel(); montre('accueil'); dessineAccueil(); } };
$('quitter').addEventListener('click', arrete); $('quitter2').addEventListener('click', arrete);

dessineAccueil();
