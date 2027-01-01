/* ============================================================
   SUPER QUIZ — app.js
   v1 (16 déc. 2026, idée de Stéphane) : un grand quiz qui mélange les questions de toutes les applications,
   pour un niveau ou plusieurs (super quiz cumulatif). Trois jeux : le grand défi (la roue et les six parts),
   la partie rapide, une seule matière.
   v2 (16 déc. 2026, demande de Stéphane) :
   - exactement 5 000 questions (4 000 avant la v5), chacune avec un identifiant fixe ;
   - le joueur choisit son nombre de questions (de 10 à 100) ;
   - LE BILAN DANS LE COMPTE : chaque question bien réussie un jour se coche ; les questions ratées et jamais
     réussies depuis restent « à revoir ». Le joueur voit ainsi ce qu'il sait et ce qu'il ne sait pas encore :
     le super quiz devient un outil d'auto-évaluation ;
   - en relançant un quiz, il choisit : des questions au hasard, seulement des questions nouvelles, les questions
     où il s'est trompé, ou les mêmes que la dernière fois. Petit à petit, il élimine ses erreurs.
   Le bilan est rangé dans le compte Mneméducation (Firebase, users/{compte}/superquiz/progres), comme les
   scores des applications ; sans compte, il reste dans ce navigateur et rejoint le compte à la connexion.
   v3 (16 déc. 2026) : si Firebase refuse d'écrire dans users/{compte}/superquiz (règle de sécurité pas encore ajoutée),
   le bilan est rangé dans la partie du compte déjà autorisée de MNEMOHISTOGEO (document « superquiz-progres ») ;
   à la lecture, on réunit les deux endroits. Le message d'erreur dit maintenant la cause exacte.
   v5 (17 déc. 2026) : 5 000 questions (demande de Stéphane) : les 4 000 d'avant sont toutes gardées (même identifiant, le bilan ne bouge pas),
   et 1 000 nouvelles s'ajoutent, surtout en histoire et dans les exercices enrichis de MNEMOHISTOGEO v24.
   v4 (16 déc. 2026) : 267 questions de géographie en plus (la géographie passe d'environ 80 à 150 questions par niveau) ;
   le total reste de 4 000 : on a retiré autant de questions fabriquées en français et en sciences.
   Une question : [identifiant, catégorie, niveau, question, bonne réponse, [mauvaises réponses], explication, voix, figure, images de la correction]
   ============================================================ */
/* v20 (29 déc. 2026, demande de Stéphane : « au lieu d'avoir 5 000 questions automatiques, est-ce qu'on ne peut pas retrouver
   simplement les questions ? Changer une question dans une appli la changerait aussi dans le super quiz ») : la réserve est
   refaite à partir des applications elles-mêmes : exactement leurs questions (quiz, exercices, diaporamas, culture), plus de
   questions fabriquées à part. Chacune garde son lien avec l'application (liens.js) : ce que l'atelier y change s'applique
   en direct. Les questions qui existaient déjà gardent leur identifiant : le bilan des joueurs ne bouge pas. */
/* v21 (30 déc. 2026, demande de Stéphane) :
   - le super quiz suit les PROLONGEMENTS CULTURELS choisis dans chaque appli (« Ton parcours », un choix par appli) :
     une question de diaporama ou de prolongement dont la sorte (personnage, œuvre d'art, métier, technologie, loisir,
     lire et voir) est décochée dans son appli n'est pas posée (sortes.js dit la sorte, liens.js l'appli) ;
   - un accueil plus simple : le niveau, les matières (toutes cochées au départ), le nombre de questions, puis
     « Jouer » ou « Le grand défi » ; le bilan devient un lien. */
/* v22 (30 déc. 2026, demande de Stéphane) : comme dans les applis —
   - l'étiquette rose « Question de cours », « Question culturelle » ou « Exercice » (SQ_TYPES, dans sortes.js) ;
   - le numéro de la question (n° O512…, celui de l'atelier de l'appli : numeros.json), pour la retrouver et la changer ;
   - la matière précise : Français · Orthographe, Grammaire ou Textes ;
   - la voix lit la question et les réponses, puis, après la réponse, la phrase complète et l'explication ;
   - après la réponse, la phrase complète apparaît au tableau (le trou rempli, ou la phrase-réponse de l'appli). */
/* v23 (30 déc. 2026, demande de Stéphane : « pourquoi une page différente ? j'utiliserais exactement les mêmes pages ») :
   chaque question se joue DANS LA PAGE DE SON APPLI, ouverte dans un cadre (?sq=1, voir corrections.js) : même tableau,
   même étiquette, même voix, même correction. Le super quiz garde au-dessus son bandeau : la roue, la question n sur N,
   le score, la matière et le numéro. Les questions de grammaire (et une question que l'appli ne retrouve pas) restent
   montrées par le super quiz lui-même. */
const APP_VERSION = 'v40';   /* v24 : le cadre a la hauteur de l'écran (plus de tremblement) ; les questions de culture des applis s'ouvrent aussi dans leur page */
const $ = (id) => document.getElementById(id);
/* 31 déc. 2026 (Stéphane : « distinguer mieux les choses : orthographe, grammaire, textes, mathématiques, sciences, histoire,
   géographie, EMC ; et les prolongements culturels sur une autre ligne, parce que ce ne sont que des prolongements ») :
   huit matières, comme les applications ; chaque prolongement culturel est rangé dans la matière de son appli */
const CATS = {
  or: { nom: 'Orthographe', court: 'Orthographe', coul: '#9a5b2a' },
  gr: { nom: 'Grammaire', court: 'Grammaire', coul: '#7b4fa0' },
  tx: { nom: 'Textes', court: 'Textes', coul: '#c2417a' },
  ma: { nom: 'Mathématiques', court: 'Maths', coul: '#e07b1a' },
  sc: { nom: 'Sciences', court: 'Sciences', coul: '#2e8b57' },
  hi: { nom: 'Histoire', court: 'Histoire', coul: '#d9a400' },
  ge: { nom: 'Géographie', court: 'Géographie', coul: '#2b6cb0' },
  em: { nom: 'EMC', court: 'EMC', coul: '#2a9d8f' },
};
const ORDRE_CATS = ['or', 'gr', 'tx', 'ma', 'sc', 'hi', 'ge', 'em'];
const NB_PARTS = ORDRE_CATS.length, NB_PARTS_MOT = 'huit';
const NIVEAUX = [{ id: 'ce', nom: 'CE1 – CE2' }, { id: 'cm', nom: 'CM1 – CM2' }, { id: '65', nom: '6e – 5e' }, { id: '43', nom: '4e – 3e' }];
const NOMBRES = [10, 20, 30, 50, 100];
const SOURCES = [
  { id: 'hasard', nom: 'Au hasard', aide: 'toutes les questions' },
  { id: 'nouvelles', nom: 'Des questions nouvelles', aide: 'jamais posées' },
  { id: 'erreurs', nom: 'Mes erreurs', aide: 'pas encore réussies' },
  { id: 'memes', nom: 'Les mêmes que la dernière fois', aide: '' },
];
const PARTS_POUR_GAGNER = 2;
const CLE = 'superquiz-reglages', CLE_REC = 'superquiz-records';

const lit = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const ecrit = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* navigation privée */ } };
const melange = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const plat = (t) => String(t == null ? '' : t).replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nb = (n) => n.toLocaleString('fr-FR');

let reglages = Object.assign({ niveaux: ['ce'], nombre: 20, source: 'hasard', cats: ORDRE_CATS.slice() }, lit(CLE, {}));
/* les anciens réglages (six matières) : Français devient orthographe, grammaire et textes ; Histoire et EMC, les deux */
if (Array.isArray(reglages.cats) && reglages.cats.some((c) => !CATS[c])) reglages.cats = [...new Set(reglages.cats.flatMap((c) => ({ fr: ['or', 'gr', 'tx'], hi: ['hi', 'em'], cu: [] }[c] || [c])))].filter((c) => CATS[c]);
if (!Array.isArray(reglages.cats) || !reglages.cats.length) reglages.cats = ORDRE_CATS.slice();
if (!Array.isArray(reglages.niveaux) || !reglages.niveaux.length) reglages.niveaux = ['ce'];

/* ---------- les questions (un fichier par niveau, chargé à la demande) ---------- */
const charges = {};   /* une promesse par niveau : un fichier n'est jamais chargé deux fois, même si on le demande deux fois de suite */
function chargeNiveaux(L) {
  return Promise.all([...L.map((n) => charges[n] || (charges[n] = new Promise((ok, ko) => {
    const s = document.createElement('script'); s.src = `questions-${n}.js?v=30`;
    s.onload = ok; s.onerror = () => { delete charges[n]; ko(); }; document.head.appendChild(s);
  }))), chargeLiens(), chargeSortes()]);
}
/* v21 : la sorte de chaque question de prolongement culturel (sortes.js), et les choix de chaque appli */
let SORTES_P = null;
const chargeSortes = () => SORTES_P || (SORTES_P = new Promise((ok) => {
  const sc = document.createElement('script'); sc.src = 'sortes.js?v=5'; sc.onload = () => ok(); sc.onerror = () => ok(); document.head.appendChild(sc);
}));
const APPS_NOMS = { histogeo: 'histoire-géo', sciences: 'sciences', maths: 'maths', textes: 'textes', ortho: 'orthographe', gram: 'grammaire' };
const SORTES_NOMS = { personnage: 'personnages', oeuvre: 'œuvres d\'art', metier: 'métiers', technologie: 'technologie', loisir: 'loisirs', lecture: 'lire et voir' };
const cacheesApp = (app) => { try { const v = localStorage.getItem(`mnemo-affichage-prolongements-${app}`); return JSON.parse(v == null ? (localStorage.getItem('mnemo-affichage-prolongements') || '[]') : v) || []; } catch (e) { return []; } };
const gardeCulture = (q) => {
  const so = (window.SQ_SORTES || {})[q[0]]; if (!so) return true;
  const l = (window.SQ_LIENS || {})[q[0]]; return !(l && cacheesApp(l[0]).includes(so));
};
const toutes = () => window.SQ_Q || [];

/* ---------- v16 (29 déc. 2026, demande de Stéphane : « les questions du super quiz doivent être les mêmes que les questions
   de quiz dans les applis : il faut absolument les lier ») : liens.js dit, pour chaque question du super quiz qui vient
   d'une application, de quelle question il s'agit [appli, clé de l'atelier]. On lit alors, dans le dossier de cette appli,
   ce que l'atelier y a changé (corrections.json : énoncé, réponses, explication, images, question supprimée), la
   phrase-réponse (phrases.json) et le prolongement de la correction (approfondi.json). Le super quiz montre donc la
   question exactement comme l'application. Les questions fabriquées au hasard (calculs, phrases à analyser…) n'ont pas
   de lien : elles n'existent pas dans l'atelier. ---------- */
let LIENS = null; const DONNEES = {};
const chargeLiens = () => LIENS || (LIENS = new Promise((ok) => {
  const sc = document.createElement('script'); sc.src = 'liens.js?v=6'; sc.onload = () => ok(window.SQ_LIENS || {}); sc.onerror = () => ok({}); document.head.appendChild(sc);
}));
const jsonApp = (app, f) => fetch(`../${app}/${f}`, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
function donneesApp(app) {
  if (DONNEES[app]) return DONNEES[app];
  return (DONNEES[app] = Promise.all([jsonApp(app, 'corrections.json'), jsonApp(app, 'phrases.json'), jsonApp(app, 'anciennes-cles.json'), /^(histogeo|sciences)$/.test(app) ? jsonApp(app, 'approfondi.json') : null, jsonApp(app, 'numeros.json')])
    .then(([C, P, A, S, N]) => {
      const M = {}, mod = (C && C.modifs) || {};
      const fin = (k) => { let n = 0; while (A && A[k] && n < 20) { k = A[k]; n += 1; } return k; };
      Object.keys(mod).forEach((k) => { const k2 = fin(k); M[k2] = k2 === k ? { ...(M[k2] || {}), ...mod[k] } : { ...mod[k], ...(M[k2] || {}) }; });
      const D = { M, P: P || {}, S: S || {}, N: N || { lettre: '', n: {} } }; DONNEES[app].__v = D; return D;
    }));
}
function chargeAtelier(L) {
  return chargeLiens().then((Li) => { const apps = new Set(); L.forEach((q) => { const l = Li[q[0]]; if (l) apps.add(l[0]); }); return Promise.all([...apps].map(donneesApp)); }).catch(() => null);
}
const platA = (t) => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const nomFichier = (f) => decodeURIComponent(String(f || '').replace(/^.*\/(?:\d+px-)?/, '').replace(/\?.*$/, '')).replace(/_/g, ' ').toLowerCase();
const figureDe = (L) => (Array.isArray(L) && L.length ? imagesVues(L).replace('class="sq-imgs"', 'class="sq-imgs sq-imgs-q"') : '');
/* la question telle que l'application la montre ; null si elle a été supprimée dans l'atelier */
const DEJA = new Map();
function commeLAppli(q) {
  if (!q || !window.SQ_LIENS) return q;
  if (DEJA.has(q)) return DEJA.get(q);
  const l = window.SQ_LIENS[q[0]]; if (!l) return q;
  const D = DONNEES[l[0]] && DONNEES[l[0]].__v; if (!D) return q;
  const m = D.M[l[1]] || {}, ph = D.P[l[1]];
  if (m.supprime) { DEJA.set(q, null); return null; }
  const c = q.slice();
  if (m.q) { c[3] = m.q; c[7] = ''; }
  if (m.r !== undefined && m.r !== '') c[4] = m.r;
  if (Array.isArray(m.f)) c[5] = m.f.slice();
  if (m.e) c[6] = m.e;
  else if (ph && ph.p && !/mnemo-phrase/.test(c[6] || '')) c[6] = `<span class="mnemo-phrase">${ph.p}</span>${ph.e === '-' || !c[6] ? '' : ` ${c[6]}`}${ph.x ? ` ${ph.x}` : ''}`;
  const suite = D.S[platA(c[3])] || D.S[platA(q[3])];
  if (suite && !platA(c[6]).includes(platA(suite).slice(0, 40))) c[6] = `${c[6]} ${suite}`;
  /* les images : retirées dans l'atelier, posées dans la question ou la correction, ou l'image du programme déplacée */
  const sans = new Set((m.sansImages || []).map(nomFichier));
  let imgsC = (Array.isArray(c[9]) ? c[9] : []).filter(([f]) => !sans.has(nomFichier(f)));
  let fig = c[8] || '';
  if (!fig && Array.isArray(q[10]) && q[10].length) fig = figureDe(q[10]);   /* 29 déc. 2026 : l'image posée dans la question, dans l'application */
  if (fig && [...sans].some((n) => n && nomFichier((fig.match(/src="([^"]+)"/) || [])[1]) === n)) fig = '';
  if (m.docOu === 'c' && fig) { c.figC = fig; fig = ''; }
  if (Array.isArray(m.imgQ) && m.imgQ.length) fig = figureDe(m.imgQ);
  if (Array.isArray(m.imgC) && m.imgC.length) { const vus = new Set(imgsC.map(([f]) => nomFichier(f))); imgsC = [...imgsC, ...m.imgC.filter(([f]) => !vus.has(nomFichier(f)))]; }
  c[8] = fig; c[9] = imgsC;
  DEJA.set(q, c); return c;
}
const reserve = () => toutes().filter((q) => reglages.niveaux.includes(q[2]) && gardeCulture(q));
const catsChoisies = () => ORDRE_CATS.filter((c) => reglages.cats.includes(c));
const reserveCats = () => reserve().filter((q) => reglages.cats.includes(q[1]));

/* ---------- LE BILAN : ce que le joueur a réussi, ce qu'il doit revoir ---------- */
let auth = null, db = null, compte = null;
let prog = { ok: {}, ko: {}, derniere: [], derniereT: 0, parties: [] };
const cleLocale = () => `superquiz-progres-${compte ? compte.uid : 'anonyme'}`;
const versTexte = (o) => Object.keys(o).join(',');
const deTexte = (t) => Object.fromEntries(String(t || '').split(',').filter(Boolean).map((k) => [k, 1]));
function progVide() { return { ok: {}, ko: {}, derniere: [], derniereT: 0, parties: [] }; }
function progLocal(cle) { const p = lit(cle, null); return p ? { ok: deTexte(p.ok), ko: deTexte(p.ko), derniere: p.derniere || [], derniereT: p.derniereT || 0, parties: p.parties || [] } : progVide(); }
function fusionne(a, b) {   /* réunit deux bilans : une question réussie l'emporte sur une erreur */
  const ok = Object.assign({}, a.ok, b.ok), ko = Object.assign({}, a.ko, b.ko);
  Object.keys(ok).forEach((k) => delete ko[k]);
  /* 1er janv. 2027 (Stéphane : « je suis passé de l'ordinateur au téléphone, je veux retrouver les questions faites sur le
     téléphone ») : la dernière partie gardée est la PLUS RÉCENTE, quel que soit l'appareil où elle a été jouée. Avant, celle
     de l'appareil l'emportait toujours sur celle du compte, même si elle était plus ancienne. */
  const aT = a.derniereT || 0, bT = b.derniereT || 0, aL = (a.derniere || []).length, bL = (b.derniere || []).length;
  const prendB = bL && (!aL || bT > aT);
  return { ok, ko, derniere: (prendB ? b.derniere : a.derniere) || [], derniereT: prendB ? bT : aT, parties: [...(a.parties || []), ...(b.parties || [])].sort((x, y) => (x.d > y.d ? -1 : 1)).slice(0, 30) };
}
let enregistreT = 0;
/* les deux endroits du compte où le bilan peut être rangé : d'abord le sien, sinon celui de MNEMOHISTOGEO, déjà autorisé */
const CHEMINS = [['superquiz', 'progres'], ['mnemohistogeo', 'superquiz-progres']];
const refBilan = (i) => db.collection('users').doc(compte.uid).collection(CHEMINS[i][0]).doc(CHEMINS[i][1]);
let cheminOk = 0;
function enregistre() {
  ecrit(cleLocale(), { ok: versTexte(prog.ok), ko: versTexte(prog.ko), derniere: prog.derniere, derniereT: prog.derniereT, parties: prog.parties });
  clearTimeout(enregistreT);
  if (!db || !compte) return;
  enregistreT = setTimeout(async () => {
    const donnees = { ok: versTexte(prog.ok), ko: versTexte(prog.ko), derniere: prog.derniere, derniereT: prog.derniereT || 0, parties: prog.parties, maj: firebase.firestore.FieldValue.serverTimestamp() };
    for (let i = cheminOk; i < CHEMINS.length; i += 1) {
      try { await refBilan(i).set(donnees); cheminOk = i; majCompte(); return; }
      catch (e) {
        console.warn('Bilan du super quiz', CHEMINS[i].join('/'), e.code || e);
        if (e.code !== 'permission-denied' || i === CHEMINS.length - 1) {
          majCompte(`⚠️ Bilan non enregistré dans le compte (${e.code === 'permission-denied' ? 'accès refusé par Firebase' : e.code === 'unavailable' ? 'pas de connexion' : (e.code || 'erreur')}). Il reste gardé dans ce navigateur.`);
          return;
        }
      }
    }
  }, 1200);
}
async function chargeProgres() {
  const local = progLocal(cleLocale());
  if (db && compte) {
    let distant = progVide(), lu = false;
    for (let i = 0; i < CHEMINS.length; i += 1) {
      try {
        const s = await refBilan(i).get();
        lu = true;
        if (s.exists) { const d = s.data(); distant = fusionne(distant, { ok: deTexte(d.ok), ko: deTexte(d.ko), derniere: d.derniere || [], derniereT: d.derniereT || 0, parties: d.parties || [] }); }
      } catch (e) { console.warn('Lecture du bilan', CHEMINS[i].join('/'), e.code || e); }
    }
    /* ce qui a été joué sans être connecté, sur cet appareil, rejoint le compte */
    const anonyme = progLocal('superquiz-progres-anonyme');
    prog = fusionne(fusionne(distant, local), anonyme);
    if (lu) { try { localStorage.removeItem('superquiz-progres-anonyme'); } catch (e) {} }
    cheminOk = 0; enregistre();
  } else prog = local;
  majCompte(); dessineAccueil();
}
function note(id, juste) {
  if (juste) { prog.ok[id] = 1; delete prog.ko[id]; } else if (!prog.ok[id]) prog.ko[id] = 1;
  enregistre();
}

/* ---------- le compte (le même que celui des applications Mneméducation) ---------- */
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyCIc15-0fy_OziKdcOHAv-CYxOku9iFX94',
  authDomain: 'quiz-art-7378d.firebaseapp.com',
  projectId: 'quiz-art-7378d',
  storageBucket: 'quiz-art-7378d.firebasestorage.app',
  messagingSenderId: '489975323244',
  appId: '1:489975323244:web:d7070100f3a0e63cec9649',
};
function majCompte(alerte) {
  const b = $('compte-btn'), e = $('compte-etat');
  if (compte) { b.textContent = `👤 ${compte.email || 'Mon compte'}`; e.textContent = alerte || '✔ Ton bilan est enregistré dans ton compte.'; }
  else { b.textContent = '👤 Se connecter'; e.textContent = db ? 'Sans compte, ton bilan reste dans ce navigateur. Connecte-toi pour le garder dans ton compte.' : 'Ton bilan reste dans ce navigateur.'; }
}
function demarreCompte() {
  if (typeof firebase === 'undefined') { majCompte(); chargeProgres(); return; }
  try {
    firebase.initializeApp(FIREBASE_CONFIG);
    auth = firebase.auth(); db = firebase.firestore();
    try { if (window.MNEMO_PRON) window.MNEMO_PRON.charge(db); } catch (e) {}   /* v9 : les écritures publiées par l'atelier */
    try { db.settings({ experimentalAutoDetectLongPolling: true }); } catch (e) {}
  } catch (e) { console.warn('Firebase', e); }
  if (!auth) { majCompte(); chargeProgres(); return; }
  auth.onAuthStateChanged((u) => { compte = u || null; chargeProgres(); });
  /* 1er janv. 2027 : quand on revient sur la page (après avoir joué sur un autre appareil), on relit le compte, sauf en pleine partie */
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && compte && !$('accueil').classList.contains('hidden')) chargeProgres();
  });
}
$('compte-btn').addEventListener('click', () => {
  if (compte) {
    if (confirm(`Tu es connecté avec ${compte.email}. Te déconnecter du super quiz ?`)) auth.signOut();
    return;
  }
  $('connexion').classList.toggle('hidden');
});
$('cx-ok').addEventListener('click', async () => {
  const m = $('cx-mail').value.trim(), p = $('cx-mdp').value;
  if (!auth) { $('cx-msg').textContent = 'La connexion n\'est pas disponible pour le moment.'; return; }
  $('cx-msg').textContent = 'Connexion…';
  try { await auth.signInWithEmailAndPassword(m, p); $('connexion').classList.add('hidden'); $('cx-msg').textContent = ''; }
  catch (e) { $('cx-msg').textContent = /wrong-password|invalid-credential|user-not-found|invalid-login/.test(e.code || '') ? 'Adresse ou mot de passe incorrect.' : 'La connexion a échoué. Réessaie dans un instant.'; }
});

/* ---------- l'accueil ---------- */
function poolSource(R, source) {
  if (source === 'nouvelles') return R.filter((q) => !prog.ok[q[0]] && !prog.ko[q[0]]);
  if (source === 'erreurs') return R.filter((q) => prog.ko[q[0]]);
  if (source === 'memes') { const S = new Set(prog.derniere); return R.filter((q) => S.has(q[0])); }
  return R;
}
function dessineAccueil() {
  $('version').textContent = window.MNEMO_VERSION || APP_VERSION;   /* 22 déc. 2026 : le numéro commun de Mneméducation */
  $('niveaux').innerHTML = NIVEAUX.map((n) => `<button type="button" class="niveau${reglages.niveaux.includes(n.id) ? ' on' : ''}" data-n="${n.id}" aria-pressed="${reglages.niveaux.includes(n.id)}">${n.nom}</button>`).join('');
  $('niveaux').querySelectorAll('.niveau').forEach((b) => b.addEventListener('click', () => {
    const n = b.dataset.n; const L = reglages.niveaux.includes(n) ? reglages.niveaux.filter((x) => x !== n) : [...reglages.niveaux, n];
    if (!L.length) return;
    reglages.niveaux = NIVEAUX.map((x) => x.id).filter((x) => L.includes(x)); ecrit(CLE, reglages); dessineAccueil();
  }));
  $('nombres').innerHTML = NOMBRES.map((n) => `<button type="button" class="niveau petit${reglages.nombre === n ? ' on' : ''}" data-nb="${n}">${n}</button>`).join('');
  $('nombres').querySelectorAll('[data-nb]').forEach((b) => b.addEventListener('click', () => { reglages.nombre = Number(b.dataset.nb); ecrit(CLE, reglages); dessineAccueil(); }));
  /* v21 : les matières se cochent (toutes au départ) : décocher, c'est laisser une matière de côté pour « Jouer » */
  $('matieres').innerHTML = ORDRE_CATS.map((c) => { const on = reglages.cats.includes(c); return `<button type="button" class="matiere${on ? ' on' : ''}" data-c="${c}" aria-pressed="${on}" style="--c:${CATS[c].coul}">${on ? '✓ ' : ''}${CATS[c].nom}</button>`; }).join('');
  $('matieres').querySelectorAll('.matiere').forEach((b) => b.addEventListener('click', () => {
    const c = b.dataset.c; const L = reglages.cats.includes(c) ? reglages.cats.filter((x) => x !== c) : [...reglages.cats, c];
    if (!L.length) return;
    reglages.cats = ORDRE_CATS.filter((x) => L.includes(x)); ecrit(CLE, reglages); dessineAccueil();
  }));
  dessineCulture();
  chargeNiveaux(reglages.niveaux).then(() => {
    const R = reserveCats();
    const ok = R.filter((q) => prog.ok[q[0]]).length;
    const toutes6 = reglages.cats.length === ORDRE_CATS.length;
    $('compte').innerHTML = `<strong>${nb(R.length)}</strong> questions pour ${reglages.niveaux.length > 1 ? 'ces niveaux' : 'ce niveau'}${toutes6 ? '' : (reglages.cats.length > 1 ? ' et ces matières' : ' et cette matière')} · tu en as déjà réussi <strong>${nb(ok)}</strong>.`;
    $('sources').innerHTML = SOURCES.map((s) => {
      const n = poolSource(R, s.id).length, vide = s.id !== 'hasard' && !n;
      return `<button type="button" class="source${reglages.source === s.id ? ' on' : ''}${vide ? ' vide' : ''}" data-s="${s.id}"${vide ? ' disabled' : ''}><b>${s.nom}</b><small>${s.id === 'memes' ? (n ? `${n} questions` : 'aucune partie encore') : `${nb(n)} ${s.aide}`}</small></button>`;
    }).join('');
    if (reglages.source !== 'hasard' && !poolSource(R, reglages.source).length) { reglages.source = 'hasard'; ecrit(CLE, reglages); $('sources').querySelector('[data-s="hasard"]').classList.add('on'); }
    $('sources').querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => { reglages.source = b.dataset.s; ecrit(CLE, reglages); dessineAccueil(); }));
  }).catch(() => { $('compte').textContent = 'Les questions ne sont pas disponibles pour le moment (connexion ?).'; });
  const rec = lit(CLE_REC, {}); const k = reglages.niveaux.join('+');
  $('records').textContent = rec[k] ? `Ton record au grand défi pour ${reglages.niveaux.length > 1 ? 'ces niveaux' : 'ce niveau'} : toutes les parts en ${rec[k]} questions.` : '';
}
/* 31 déc. 2026 (Stéphane : « prolongements culturels plutôt que culture, parce qu'on a l'impression que c'est une matière en
   soi ; les mettre sur une autre ligne ») : une ligne à part, sous les matières, avec les sortes de prolongements. C'est le même
   choix que « Ton parcours » dans les applications : décocher ici les laisse de côté partout, et inversement. */
const ORDRE_SORTES = ['personnage', 'oeuvre', 'metier', 'technologie', 'loisir', 'lecture'];
const SORTES_LIB = { personnage: 'Personnages', oeuvre: 'Œuvres d\'art', metier: 'Métiers', technologie: 'Technologie', loisir: 'Loisirs', lecture: 'Lire et voir' };
function dessineCulture() {
  const z = $('culture-choix'); if (!z) return;
  chargeSortes().then(() => {
    const presentes = new Set(Object.values(window.SQ_SORTES || {}));
    const S = ORDRE_SORTES.filter((x) => presentes.has(x)); if (!S.length) { z.innerHTML = ''; return; }
    const apps = Object.keys(APPS_NOMS);
    const garde = (so) => apps.some((a) => !cacheesApp(a).includes(so));
    z.innerHTML = `<span class="pc-titre">🎭 Les prolongements culturels :</span> ${S.map((so) => { const on = garde(so); return `<button type="button" class="prolong${on ? ' on' : ''}" data-so="${so}" aria-pressed="${on}">${on ? '✓ ' : ''}${SORTES_LIB[so]}</button>`; }).join(' ')}<span class="pc-aide">Ce ne sont pas des matières : ils prolongent chaque matière. C'est le même choix que «\u00a0Ton parcours\u00a0» dans les applications.</span>`;
    z.querySelectorAll('.prolong').forEach((b) => b.addEventListener('click', () => {
      const so = b.dataset.so, on = garde(so);
      apps.forEach((a) => { const L = cacheesApp(a).filter((x) => x !== so); if (on) L.push(so); try { localStorage.setItem(`mnemo-affichage-prolongements-${a}`, JSON.stringify(L)); } catch (e) { /* navigation privée */ } });
      dessineAccueil();
    }));
  });
}
document.querySelectorAll('.jeu, .lien-bilan').forEach((b) => b.addEventListener('click', async () => {
  if (b.dataset.mode === 'bilan') { montreBilan(); return; }
  if (b.dataset.mode === 'envers') {
    /* 1er janv. 2027 : on relit d'abord le compte, pour prendre la partie jouée en dernier, même sur un autre appareil */
    if (compte) { try { await chargeProgres(); } catch (e) {} }
    const L = (prog.derniere || []).slice().reverse();
    if (!L.length) { alert('Il n\'y a pas encore de partie à refaire : joue d\'abord une partie.'); return; }
    commence('envers', null, L); return;
  }
  if (b.dataset.mode === 'rapide' && reglages.cats.length === 1) { commence('matiere', reglages.cats[0]); return; }
  commence(b.dataset.mode);
}));

/* ---------- la partie ---------- */
let P = null;
function montre(id) { ['accueil', 'jeu', 'roue-ecran', 'fin', 'bilan'].forEach((x) => $(x).classList.toggle('hidden', x !== id)); window.scrollTo(0, 0); }
function commence(mode, cat, liste) {
  chargeNiveaux(liste ? NIVEAUX.map((n) => n.id) : reglages.niveaux).then(() => chargeAtelier(liste ? toutes() : reserve())).then(() => {
    const R = liste ? toutes().filter((q) => liste.includes(q[0])) : reserve();
    let pool = liste ? R : poolSource(R, reglages.source);
    if (cat) pool = pool.filter((q) => q[1] === cat);
    else if (mode === 'rapide' && !liste) pool = pool.filter((q) => reglages.cats.includes(q[1]));   /* v21 : les matières cochées */
    if (!pool.length && mode !== 'defi') { alert('Il n\'y a plus de questions de ce type pour ce choix. Change de niveau ou choisis « Au hasard ».'); return; }
    const total = mode === 'defi' ? 0 : (reglages.source === 'memes' && !liste ? pool.length : Math.min(liste ? pool.length : reglages.nombre, pool.length));
    P = { mode, cat, pool, vues: new Set(), n: 0, bonnes: 0, parts: {}, points: {}, parCat: {}, total, posees: [] };
    if (mode === 'envers' && liste) P.ordre = liste.map((id) => pool.find((q) => q[0] === id)).filter(Boolean);
    if (reglages.source === 'memes' && !liste && mode !== 'defi') P.ordre = prog.derniere.map((id) => pool.find((q) => q[0] === id)).filter(Boolean);
    ORDRE_CATS.forEach((c) => { P.points[c] = 0; P.parCat[c] = [0, 0]; });
    if (mode === 'defi') { dessineRoue(); montre('roue-ecran'); majCamembert(); $('roue-msg').textContent = 'Fais tourner la roue pour connaître ta première matière.'; $('roue-msg').style.color = ''; $('tourner').classList.remove('hidden'); $('progression2').textContent = progression(); }
    else questionSuivante();
  });
}
function tire(cat) {
  if (P.ordre && P.ordre.length) { const q = P.ordre.shift(); P.vues.add(q); return q; }
  let L = P.pool.filter((q) => (!cat || q[1] === cat) && !P.vues.has(q));
  const base = () => (P.mode === 'rapide' ? reserveCats() : reserve());   /* v21 : en partie rapide, seulement les matières cochées */
  if (!L.length) L = base().filter((q) => (!cat || q[1] === cat) && !P.vues.has(q));   /* le choix est épuisé : toutes les questions */
  if (!L.length) { P.vues = new Set(); L = base().filter((q) => !cat || q[1] === cat); }
  if (!cat && P.mode === 'rapide') { const CC = catsChoisies(); const c = CC[P.n % CC.length]; const L2 = L.filter((q) => q[1] === c); if (L2.length) L = L2; }   /* on alterne les matières */
  const q = L[Math.floor(Math.random() * L.length)]; P.vues.add(q); return q;
}
function progression() {
  if (P.mode === 'defi') { const n = Object.keys(P.parts).length; return `Le grand défi · ${n} part${n > 1 ? 's' : ''} sur ${NB_PARTS} · ${P.n} question${P.n > 1 ? 's' : ''}`; }
  return `${P.mode === 'matiere' ? CATS[P.cat].nom : P.mode === 'revoir' ? 'À revoir' : P.mode === 'envers' ? 'La dernière partie à l\'envers' : 'Partie rapide'} · question ${Math.min(P.n + 1, P.total)} sur ${P.total}`;
}
/* v6 (17 déc. 2026, demande de Stéphane) : plus d'inversion du sujet dans les questions, la voix la lit mal
   (« Pourquoi les villes attirent-elles … ? » devient « Pourquoi est-ce que les villes attirent … ? »).
   Même règle que dans les six applis (affichage.js). On ne touche pas aux phrases à compléter (le trou « … »),
   ni à ce qui est entre guillemets. L'identifiant de la question ne change pas : le bilan du joueur est gardé. */
/* sansInversion : remplace, dans les questions, l'inversion du pronom sujet (« Pourquoi les villes attirent-elles … ? »)
   par la tournure « est-ce que » (« Pourquoi est-ce que les villes attirent … ? »), mieux lue par la voix de synthèse.
   Ne touche jamais ce qui est entre guillemets « … » (phrases citées ou à étudier). */
(function () { const st = document.createElement('style'); st.textContent = '.sq-ctx{display:inline-block;margin:0 0 6px;padding:2px 10px;border-radius:10px;background:rgba(255,255,255,.12);color:#ffd27a;font:600 .85rem system-ui,sans-serif}.sq-ctx.hidden{display:none}.rep::first-letter{text-transform:uppercase}'; document.head.appendChild(st); })();
const INV_OK = {
  il: ['est', 'a', 'appelle', 'arrive', 'compte', 'devient', 'dure', 'fait', 'faut', 'met', 'parle', 'passe', 'peut', 'prend', 'reçoit', 'rend', 'sert', 'va', 'vient'],
  elle: ['est', 'a', 'arrive', 'compte', 'devient', 'dure', 'fait', 'met', 'parle', 'passe', 'peut', 'prend', 'reçoit', 'rend', 'sert', 'va'],
  on: ['est', 'a', 'appelle', 'connaît', 'dit', 'doit', 'peut', 'sait', 'trouve'],
  ils: ['sont', 'ont'],
  elles: ['sont', 'ont'],
};
/* 29 déc. 2026 (Stéphane) : la loi de la liaison (prononciation.js) fait bien lire toutes les inversions : plus de liste verbe par verbe */
const PAS_VERBE_SQ = new Set(['ne', "n'", 'pas', 'plus', 'aussi', 'toujours', 'jamais', 'déjà', 'encore', 'bien', 'vraiment', 'souvent', 'alors', 'donc', 'enfin', 'ensuite', 'parfois', 'seulement', 'peut-être', 'également', 'tout', 'tous', 'très', 'que', 'qui', 'quand', 'comme', 'si', 'et', 'ou', 'mais']);
const GARDE_SQ = (verbe0, pron, verbe = String(verbe0).replace(/^.*['’]/, '').toLowerCase()) => {
  if (INV_OK[pron] && INV_OK[pron].includes(verbe)) return true;
  if (PAS_VERBE_SQ.has(verbe) || verbe.length < 2) return false;
  if (/^(il|elle|on)$/.test(pron)) return /(?:[aeët]|[^aeiouy]d|c)$/.test(verbe);
  if (/^(ils|elles)$/.test(pron)) return /nt$/.test(verbe);
  return true;
};
const inverse = (v, p) => `${v}-${/[ae]$/.test(v) ? 't-' : ''}${p}`;
const CL = "(?:(?:l'|le |la |les |lui |leur |y |en |s'|se )?)";
const reEstce = new RegExp(`(^|[\\s>(])(Qu'est-ce qu'|qu'est-ce qu'|Est-ce qu'|est-ce qu')(il|elle|on|ils|elles) (${CL})([\\p{L}]+)(?![\\p{L}'’-])`, 'gu');
const avecInversion = (t) => String(t).replace(reEstce, (m, b, ec, p, cl, v, pos, tout) => {
  if (!GARDE_SQ(v, p)) return m;
  const av = tout.slice(0, pos); if ((av.split('«').length - 1) > (av.split('»').length - 1)) return m;   /* phrase citée : on n'y touche pas */
  const inv = `${cl}${inverse(v, p)}`;
  const voy = /^[aeiouyàâéèêîïôû]/i.test(inv);
  if (/^Qu'/.test(ec)) return `${b}${voy ? "Qu'" : 'Que '}${inv}`;
  if (/^qu'/.test(ec)) return `${b}${voy ? "qu'" : 'que '}${inv}`;
  if (/^E/.test(ec)) return `${b}${inv.charAt(0).toUpperCase()}${inv.slice(1)}`;
  return `${b}${inv}`;
});
function sansInversion(texte) {
  if (typeof texte === 'string' && /st-ce qu'(il|elle|on|ils|elles) /.test(texte)) texte = avecInversion(texte);   /* 29 déc. 2026 : les inversions vérifiées par Stéphane */
  if (typeof texte !== 'string' || texte.indexOf('?') < 0 || !/-(?:t-)?(?:il|elle|ils|elles|on|je|tu|nous|vous)(?![A-Za-zÀ-ÿ-])/.test(texte)) return texte;
  const L = 'A-Za-zÀ-ÖØ-öø-ÿœŒ';
  const re = new RegExp(`(^|[.!?…:;]\\s+|>\\s*)([^.!?…:;<>]*?)([${L}'’]+)-(?:t-)?(il|elle|ils|elles|on|je|tu|nous|vous)(?![${L}-])([^?]*?)(?=\\?)`, 'g');
  const CLIT = new Set(['ne', "n'", 'se', "s'", 'y', 'en', 'le', 'la', 'les', "l'", 'lui', 'leur', 'me', "m'", 'te', "t'", 'nous', 'vous']);
  const DET = new Set(['le', 'la', 'les', "l'", 'un', 'une', 'des', 'du', 'ce', 'cet', 'cette', 'ces', 'son', 'sa', 'ses', 'leur', 'leurs', 'mon', 'ma', 'mes', 'ton', 'ta', 'tes', 'notre', 'nos', 'votre', 'vos', 'chaque', 'tout', 'toute', 'tous', 'toutes', 'chacun', 'chacune', 'certains', 'certaines', 'plusieurs', 'cela', 'ceci', 'ça']);
  const PREP = new Set(['à', 'a', 'de', "d'", 'avec', 'par', 'pour', 'en', 'sur', 'dans', 'chez', 'contre', 'vers', 'depuis', "jusqu'", 'sous', 'entre', 'selon', 'parmi', 'pendant', 'après', 'avant', 'au', 'aux', 'du', 'des']);
  const QW1 = new Set(['pourquoi', 'comment', 'où', 'quand', 'qui', 'que', "qu'", 'quoi']);
  const QUEL = new Set(['quel', 'quelle', 'quels', 'quelles']);
  const LEQUEL = new Set(['lequel', 'laquelle', 'lesquels', 'lesquelles', 'auquel', 'auxquels', 'auxquelles', 'duquel']);
  const NPLIEN = new Set(['de', "d'", 'du', 'des', 'à', 'au', 'aux', 'en', 'et']);
  const elide = (mot) => /^[aeiouyàâäéèêëîïôöûüœ]/i.test(mot);
  const tok = (s) => (s.match(/[^\s'’]*['’]|[^\s]+/g) || []).map((t) => t.replace('’', "'"));
  const joint = (T) => T.reduce((a, t) => a + (a === '' || /'$/.test(a) ? '' : ' ') + t, '');
  const bas = (t) => t.toLowerCase();
  const dansGuillemets = (pos) => { const av = texte.slice(0, pos); return (av.split('«').length - 1) > (av.split('»').length - 1); };
  /* un sujet qui contient des balises : « Le nombre <strong>217</strong> est-il divisible par 2 ? » */
  const DEB = 'Le|La|Les|Un|Une|Ce|Cet|Cette|Ces|Son|Sa|Ses|Leur|Leurs|Mon|Ma|Mes|Ton|Ta|Tes|Notre|Nos|Votre|Vos|Tout|Tous|Toute|Toutes|Chaque';
  const pre = new RegExp(`(^|[.!?…]\\s+)((?:(?:${DEB})\\s|L').*?<[^?]*?)\\s([${L}]+)-(?:t-)?(il|elle|ils|elles)(?![${L}-])(?=[^?]*\\?)`, 'g');
  texte = texte.replace(pre, (tout, bord, sujet, verbe, pron, pos) => {
    if (GARDE_SQ(verbe, pron)) return tout;
    if (dansGuillemets(pos) || /[.!?…«»]/.test(sujet.replace(/<[^>]*>/g, ''))) return tout;
    return `${bord}Est-ce ${/^[aeiouyàâäéèêëîïôöûüœ]/i.test(sujet) ? "qu'" : 'que '}${sujet.charAt(0).toLowerCase()}${sujet.slice(1)} ${verbe}`;
  });
  return texte.replace(re, (tout, bord, tete, verbe, pron, suite, pos) => {
    if (dansGuillemets(pos + bord.length + tete.length)) return tout;
    /* une phrase qui commencerait au milieu, juste après une balise (« La fraction <b>6</b> est-elle… ») : on ne la touche pas */
    if (/>/.test(bord) && /^[a-zà-ÿ]/.test((tete + verbe).trim()) && !/<br\s*\/?>\s*$|<\/?(p|li|div|h\d)[^>]*>\s*$/i.test(texte.slice(0, pos + bord.length))) return tout;
    if (/^(rendez|vis)$/i.test(verbe) || /\d/.test(verbe)) return tout;
    if (GARDE_SQ(verbe, pron)) return tout;   /* 29 déc. 2026 : est-il, est-elle, a-t-il, a-t-elle, a-t-on restent tels quels, comme dans les applis */
    const T = tok(tete + ' ' + verbe).filter(Boolean);
    let v = T.pop();
    const clit = [];
    while (T.length && CLIT.has(bas(T[T.length - 1]))) clit.unshift(T.pop());
    /* une incise avant la question : « Selon le texte, pourquoi … » */
    let prefixe = [];
    const iv = T.map((t) => /,$/.test(t)).lastIndexOf(true);
    if (iv >= 0) { prefixe = T.splice(0, iv + 1); }
    while (T.length > 1 && /^(et|mais|alors|donc|puis|ensuite|enfin|or)$/i.test(T[0])) prefixe.push(T.shift());
    const debutPhrase = prefixe.length === 0;
    const majuscule = T.length ? /^[A-ZÀ-ÖØ-Þ0-9]/.test(T[0]) : /^[A-ZÀ-ÖØ-Þ]/.test(clit[0] || v);
    let qw = [], sujet = [];
    const t0 = T[0] ? bas(T[0]) : '';
    let i = 0;
    if (T.length) {
      /* « Avec quel… », « À partir de quel âge… », « Depuis combien de temps… » */
      const estQW = (t) => { const b = bas(t); return QW1.has(b) || QUEL.has(b) || LEQUEL.has(b) || b === 'combien'; };
      if (PREP.has(t0)) { for (let k = 1; k < Math.min(4, T.length); k++) if (estQW(T[k])) { i = k; break; } }
      const w = T[i] ? bas(T[i]) : '';
      if (QW1.has(w) || (LEQUEL.has(w) && !/^(de|d'|des)$/i.test(T[i + 1] || ''))) { qw = T.slice(0, i + 1); sujet = T.slice(i + 1); }
      else if (QUEL.has(w) || LEQUEL.has(w) || w === 'combien') {
        let j = i + 1;
        if (w === 'combien') { if (T[j] && /^(de|d')$/i.test(T[j])) j += 2; else j = i + 1; }
        else if (LEQUEL.has(w)) j = i + 1;
        else j = i + 2;
        while (j < T.length && !((DET.has(bas(T[j])) || /^[A-ZÀ-ÖØ-Þ]/.test(T[j])) && !NPLIEN.has(bas(T[j - 1])) && !NPLIEN.has(bas(T[j]))) && !(T[j] === 'de' && T[j + 1] === 'Gaulle')) j++;
        qw = T.slice(0, Math.min(j, T.length)); sujet = T.slice(Math.min(j, T.length));
      } else if (/^(d'|des)$/.test(t0)) sujet = T;   /* « D'autres médias le disent-ils ? » */
      else if (PREP.has(t0) || /^(est|c')$/i.test(t0)) return tout;  /* tournure non reconnue : on laisse */
      else sujet = T;
    }
    /* ne pas casser les cas douteux */
    if (sujet.length && /^(je|tu|nous|vous)$/.test(pron)) return tout;
    if (sujet.length && qw.length === 0 && !/^(il|elle|ils|elles|on)$/.test(pron)) return tout;
    if (sujet.length && qw.length === 0 && sujet.some((t) => /^(pourquoi|comment|quand|combien|quel|quelle|quels|quelles|que|qui)$/i.test(t))) return tout;
    const sujetFinal = sujet.length ? sujet.slice() : [pron];
    if (sujet.length && qw.length === 0 && (DET.has(bas(sujetFinal[0])) || /^(d'|des)$/i.test(sujetFinal[0]))) sujetFinal[0] = bas(sujetFinal[0]);
    const vf = /^[A-ZÀ-ÖØ-Þ]/.test(v) && !T.length && !clit.length ? v.charAt(0).toLowerCase() + v.slice(1) : v;
    const clitF = clit.map((c, k) => (k === 0 && !T.length ? c.charAt(0).toLowerCase() + c.slice(1) : c));
    /* « Quelle heure est-il ? » → « Il est quelle heure ? » */
    if (qw.length >= 2 && !sujet.length && /^(est|sont)$/i.test(v) && QUEL.has(bas(qw[0])) && !clit.length) {
      const q = joint(qw); const p = pron.charAt(0).toUpperCase() + pron.slice(1);
      return `${bord}${tete.match(/^\s*/)[0]}${joint(prefixe)}${prefixe.length ? ' ' : ''}${debutPhrase ? p : pron} ${vf} ${q.charAt(0).toLowerCase() + q.slice(1)}${suite}`;
    }
    suite = suite.replace(new RegExp(`([${L}]+)-(?:t-)?${pron}(?=[\\s,])`, 'g'), '$1');
    const suiteMots = joint(sujetFinal) + ' ' + joint([...clitF, vf]);
    const ecq = (s) => (elide(s) ? "qu'" + s : 'que ' + s);
    let debut;
    if (qw.length) {
      const dernier = bas(qw[qw.length - 1]);
      /* « Que se passe-t-il ? » → « Qu'est-ce qui se passe ? » */
      if (qw.length === 1 && (dernier === 'que' || dernier === "qu'") && pron === 'il' && !sujet.length && (clit.some((c) => /^s/i.test(c)) || /^(reste|restait|resterait|arrive|arrivait|arrivera|manque|manquait|finit|finissait)$/.test(vf) || (/^(est|était|sera)$/.test(vf) && /^\s*arrivé/.test(suite)))) debut = `${/^Q/.test(qw[0]) ? 'Q' : 'q'}u'est-ce qui ${joint([...clitF, vf])}`;
      else if (qw.length === 1 && (dernier === 'que' || dernier === "qu'")) debut = `${/^Q/.test(qw[0]) ? 'Q' : 'q'}u'est-ce ${ecq(suiteMots)}`;
      else debut = `${joint(qw)} est-ce ${ecq(suiteMots)}`;
    } else debut = `${majuscule && debutPhrase ? 'E' : 'e'}st-ce ${ecq(suiteMots)}`;
    return `${bord}${tete.match(/^\s*/)[0]}${joint(prefixe)}${prefixe.length ? ' ' : ''}${debut}${suite}`;
  });
}
function sansInversionQ(q) {
  try {
    if (!q || /mm-trou|…\s/.test(q[3])) return q;
    const c = q.slice(); if (q.figC) c.figC = q.figC; c[3] = sansInversion(c[3]); if (c[7]) c[7] = sansInversion(c[7]); return c;
  } catch (e) { return q; }
}

const SOUS = { ortho: 'Orthographe', gram: 'Grammaire', textes: 'Lecture et textes', histogeo: 'Histoire-géo', sciences: 'Sciences', maths: 'Maths' };
const TYPES_NOMS = { co: 'Question de cours', cu: 'Question culturelle', ex: 'Exercice' };
const sansFleches = (t) => String(t || '').replace(/⟦[^⟧]*⟧/g, '');   /* les repères de flèche de l'orthographe (⟦mot⟧) : ils ne s'affichent pas, comme dans l'appli */
const point = (t) => { t = String(t || '').trim(); return !t ? '' : /[.?!…:]$/.test(t) ? t : `${t}.`; };
function numeroDe(id) {
  const l = (window.SQ_LIENS || {})[id]; if (!l) return '';
  const D = DONNEES[l[0]] && DONNEES[l[0]].__v; const k = D && D.N && D.N.n[l[1]];
  return k ? `n° ${D.N.lettre}${k}` : '';
}
let voixOn = lit('superquiz-voix', true);
const majVoixBtn = () => { const b = $('voix-btn'); if (b) { b.textContent = voixOn ? '🔊 Voix' : '🔇 Voix coupée'; b.setAttribute('aria-pressed', String(voixOn)); } };
setTimeout(() => { const b = $('voix-btn'); if (!b) return; majVoixBtn(); b.addEventListener('click', () => { voixOn = !voixOn; ecrit('superquiz-voix', voixOn); if (!voixOn && 'speechSynthesis' in window) speechSynthesis.cancel(); majVoixBtn(); }); }, 0);
function dire(t) {
  if (!voixOn || !('speechSynthesis' in window) || !t) return;
  speechSynthesis.cancel();
  const v = speechSynthesis.getVoices().find((x) => /^fr/i.test(x.lang));
  let d = t; try { if (window.MNEMO_PRON) d = window.MNEMO_PRON.fix(d, v || null); } catch (e) {}
  const u = new SpeechSynthesisUtterance(d); u.lang = 'fr-FR'; if (v) u.voice = v; u.rate = 0.95;
  setTimeout(() => speechSynthesis.speak(u), 120);
}
const texteDit = (h) => { const z = document.createElement('div'); z.innerHTML = h; z.querySelectorAll('.sq-imgs, figure, .sq-type').forEach((x) => x.remove()); z.querySelectorAll('.sq-phrase').forEach((x) => x.prepend(' ')); return z.textContent.replace(/\s+/g, ' ').trim(); };
/* ---------- v23 : les cadres des applis ---------- */
const CADRES = {}, APPS_CADRE = new Set(['histogeo', 'sciences', 'maths', 'textes', 'ortho']);
function cadre(app) {
  if (CADRES[app]) return CADRES[app];
  const f = document.createElement('iframe');
  f.className = 'sq-cadre hidden'; f.dataset.app = app; f.title = `Question de l'application ${SOUS[app] || app}`;
  f.src = `../${app}/index.html?sq=1`;
  $('sq-cadres').appendChild(f);
  return (CADRES[app] = new Promise((ok) => {
    const t0 = Date.now();
    const essai = () => { try { const w = f.contentWindow; if (w && w.MNEMO_SQ && w.MNEMO_SQ.pret) { ok(f); return; } } catch (e) {} if (Date.now() - t0 < 25000) setTimeout(essai, 200); else ok(null); };
    essai();
  }));
}
window.MNEMO_SQ_HOTE = {
  rep(juste) { if (!P || !P.q || P.qRepondue) return; P.qRepondue = true; const m = compteReponse(juste); $('sq-msg').innerHTML = m; $('sq-msg').classList.toggle('hidden', !m); majEntete(); },
  suivant() { if (P && P.qRepondue) $('suivant').click(); },
  /* v24 : la hauteur du cadre ne suit plus la page de l'appli (la page de l'appli suit la hauteur de sa fenêtre :
     les deux se poussaient l'une l'autre, et tout tremblait). Le cadre prend la hauteur de l'écran, comme l'appli seule. */
  hauteur() {},
};
function tailleCadres() {
  const z = $('sq-cadres'); if (!z) return;
  /* 30 déc. 2026 (Stéphane : « tout doit tenir sur une même page ») : le cadre va jusqu'au bas de l'écran, sans faire descendre la page */
  const haut = z.getBoundingClientRect().top + window.scrollY;
  const h = Math.max(420, window.innerHeight - haut - 6);
  document.querySelectorAll('.sq-cadre').forEach((f) => { f.style.height = `${h}px`; });
  const deborde = document.documentElement.scrollHeight - window.innerHeight;   /* ce qui dépasse encore (marges du bas) */
  if (deborde > 0) document.querySelectorAll('.sq-cadre').forEach((f) => { f.style.height = `${Math.max(420, h - deborde)}px`; });
}
window.addEventListener('resize', tailleCadres);
/* 31 déc. 2026 (Stéphane : « le logo, la matière, le numéro de la question et Arrêter peuvent aller dans le bandeau du super quiz :
   on peut encore agrandir le tableau ») : pendant une partie, la ligne du jeu monte dans le bandeau du haut, à la place du titre */
(function enteteDansBandeau() {
  const jeu = $('jeu'), ligne = jeu && jeu.querySelector('.haut-jeu'), band = document.querySelector('header.bandeau');
  if (!ligne || !band) return;
  ligne.classList.add('haut-dans-bandeau');
  band.insertBefore(ligne, band.querySelector('.bandeau-titre'));
  const suit = () => { document.body.classList.toggle('en-jeu', !jeu.classList.contains('hidden')); [0, 60, 400].forEach((t) => setTimeout(() => { try { tailleCadres(); } catch (e) {} }, t)); };
  new MutationObserver(suit).observe(jeu, { attributes: true, attributeFilter: ['class'] });
  suit();
})();
const _rien = {
};
function majEntete() {
  $('progression').textContent = progression();
  $('score').textContent = `${P.bonnes} bonne${P.bonnes > 1 ? 's' : ''} réponse${P.bonnes > 1 ? 's' : ''}`;
  majCamembert();
}
/* le score d'une réponse (commun aux deux affichages) ; rend le message du grand défi */
function compteReponse(juste) {
  const [id, c] = P.q;
  P.n += 1; P.parCat[c][1] += 1;
  note(id, juste);
  if (juste) { P.bonnes += 1; P.parCat[c][0] += 1; }
  let msg = '';
  if (P.mode === 'defi' && juste && !P.parts[c]) {
    P.points[c] += 1;
    if (P.points[c] >= PARTS_POUR_GAGNER) { P.parts[c] = true; msg = `<strong>🎉 Tu gagnes la part ${CATS[c].nom} !</strong>`; }
    else msg = `Encore ${PARTS_POUR_GAGNER - P.points[c]} bonne réponse en ${CATS[c].nom} pour gagner sa part.`;
  }
  return msg;
}
let GRAM_ATELIER = null;
function gramAtelier() {
  if (!GRAM_ATELIER) {
    const lis = (f) => fetch(`../gram/${f}`, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
    GRAM_ATELIER = Promise.all([lis('corrections.json'), lis('phrases.json')]).then(([c, p]) => ({ c: (c && c.modifs) || {}, p: p || {} }));
  }
  return GRAM_ATELIER;
}
async function dansLAppli(q) {
  const [id, c, niv] = q, l = (window.SQ_LIENS || {})[id];
  if (!l) return false;
  /* 1er janv. 2027 (Stéphane) : la grammaire n'a pas de page de quiz ; ses questions passent par la page de l'appli des textes,
     pour avoir la même présentation que toutes les autres (tableau, écriture, boutons verts, correction) */
  const prete = !APPS_CADRE.has(l[0]);
  const app = prete ? 'textes' : l[0];
  $('ardoise').classList.add('hidden'); $('reponses').classList.add('hidden'); $('correction').classList.add('hidden'); $('suivant').classList.add('hidden');
  $('sq-msg').classList.add('hidden');
  document.querySelectorAll('.sq-cadre').forEach((f) => f.classList.add('hidden'));
  $('sq-attente').classList.remove('hidden');
  const f = await cadre(app);
  if (!f || P.q !== q) return !!f;
  let ok = false;
  try {
    if (prete) {
      const o = { q: q[3], r: q[4], f: (q[5] || []).slice(), e: q[6] || '' };
      let ims = (q[9] || []).filter((d) => d && d[0]).map((d) => [d[0], d[1] || '']);
      /* 1er janv. 2027 (Stéphane : « les questions du super quiz et celles des applis sont les mêmes ») : pour la grammaire, qui passe
         par la page des textes, on applique aussi ce qui a été changé dans l'atelier de MNEMOGRAM (énoncé, réponses, explication,
         images de la correction) et ses phrases-réponses : la question est exactement celle de l'appli. */
      const G = await gramAtelier(), m = G.c[l[1]] || {}, ph = G.p[l[1]] || {};
      if ('q' in m) o.q = m.q; if ('r' in m) o.r = m.r; if (Array.isArray(m.f)) o.f = m.f.slice();
      /* 1er janv. 2027 (Stéphane, G3 : « il y a une répétition dans la correction, et l'atelier ne la montre pas ») : la
         phrase-réponse de l'atelier est marquée comme telle (mnemo-phrase), pour que la page n'en fabrique pas une seconde */
      const PH = (t) => (t ? `<span class="mnemo-phrase">${t}</span>` : '');
      /* 1er janv. 2027 (G3, « à l'envers ») : la question arrive souvent déjà mise au goût de l'atelier (commeLAppli, plus haut) ;
         sa phrase-réponse y est déjà : on ne la remet pas une seconde fois */
      const dejaPhrase = /mnemo-phrase/.test(o.e);
      if ('p' in m || 'x' in m) { if (!dejaPhrase) o.e = [PH('p' in m ? m.p : ph.p), m.x || ''].filter(Boolean).join(' '); }
      else if ('e' in m) o.e = m.e;
      else if ((ph.p || ph.x) && !dejaPhrase) o.e = [PH(ph.p), ph.e === '-' ? '' : o.e, ph.x || ''].filter(Boolean).join(' ');
      if (Array.isArray(m.imgC)) ims = m.imgC.filter((d) => d && d[0]).map((d) => [d[0], d[1] || '']);
      if (ims.length) { o.doc = ims[0]; if (ims.length > 1) o.docs = ims.slice(1, 3); o.docOu = 'c'; }
      ok = await f.contentWindow.MNEMO_SQ.montreQuestion(o, `Super quiz · ${CATS[c].nom}`);
    } else ok = await f.contentWindow.MNEMO_SQ.montre(l[1], `Super quiz · ${CATS[c].nom}`);
  } catch (e) { ok = false; }
  $('sq-attente').classList.add('hidden');
  if (!ok) return false;
  f.classList.remove('hidden'); $('voix-btn').classList.add('hidden'); tailleCadres();
  try { window.scrollTo(0, 0); } catch (e) {}
  /* on prépare déjà les autres applis du choix, en arrière-plan */
  setTimeout(() => { const apps = new Set(P.pool.map((x) => ((window.SQ_LIENS || {})[x[0]] || [])[0]).filter((a) => APPS_CADRE.has(a))); apps.forEach((a) => cadre(a)); }, 1500);
  return true;
}
function enteteQuestion(q) {
  const [id, c, niv] = q;
  const app = ((window.SQ_LIENS || {})[id] || [])[0];
  const sous = (window.SQ_SORTES || {})[id] ? ' · Prolongement culturel' : '';
  const num = numeroDe(id);
  const t = `${CATS[c].nom}${sous} · ${NIVEAUX.find((n) => n.id === niv).nom}${prog.ok[id] ? ' · ✔ déjà réussie' : prog.ko[id] ? ' · à revoir' : ''}`;
  $('cat-haut').innerHTML = `<span class="sq-badge" style="background:${CATS[c].coul}">${esc(t)}</span>${num ? `<span class="sq-num-haut">${num}</span>` : ''}`;
}
function questionSuivante(cat) {
  if (P.mode !== 'defi' && P.n >= P.total) { finPartie(); return; }
  let q0 = null, essais = 0;
  do { q0 = commeLAppli(tire(cat || (P.mode === 'matiere' ? P.cat : null))); essais += 1; } while (!q0 && essais < 50);   /* une question supprimée dans l'atelier ne revient pas */
  const q = sansInversionQ(q0);
  /* 29 déc. 2026 (Stéphane : « et la réponse avec le schéma ») : la frise des périodes, avec sa flèche, montre la réponse ;
     dans l'application, elle n'apparaît qu'avec la correction. Ici aussi. */
  if (q && q[8] && /hg-frise/.test(q[8])) { q.figC = `${q.figC || ''}${q[8]}`; q[8] = ''; }
  P.q = q; P.posees.push(q[0]); P.qRepondue = false;
  /* 31 déc. 2026 (Stéphane : « refaire les questions à l'envers ») : la partie en cours est mémorisée question par question,
     même si on l'arrête avant la fin ; « À l'envers » la rejoue de la dernière question à la première. */
  /* 1er janv. 2027 : et elle part aussi dans le compte, pour la retrouver sur un autre appareil (téléphone, tablette, ordinateur) */
  if (P.mode !== 'envers' && P.mode !== 'defi') { prog.derniere = P.posees.slice(0, 100); prog.derniereT = Date.now(); enregistre(); }
  montre('jeu');
  enteteQuestion(q); majEntete();
  dansLAppli(q).then((ok) => { if (!ok && P.q === q) afficheIci(q); });
}
/* l'ancien affichage du super quiz : pour la grammaire, ou si l'appli ne retrouve pas la question */
function afficheIci(q) {
  document.querySelectorAll('.sq-cadre').forEach((f) => f.classList.add('hidden'));
  $('sq-attente').classList.add('hidden'); $('sq-msg').classList.add('hidden');
  $('ardoise').classList.remove('hidden'); $('reponses').classList.remove('hidden'); $('voix-btn').classList.remove('hidden');
  const [id, c, niv, texte, bonne, fausses, , , fig] = q;
  const app = ((window.SQ_LIENS || {})[id] || [])[0];
  const sous = (window.SQ_SORTES || {})[id] ? ' · Prolongement culturel' : '';
  $('cat').textContent = `${CATS[c].nom}${sous} · ${NIVEAUX.find((n) => n.id === niv).nom}${prog.ok[id] ? ' · ✔ déjà réussie' : prog.ko[id] ? ' · à revoir' : ''}`; $('cat').style.background = CATS[c].coul;
  const ty = (window.SQ_TYPES || {})[id], num = numeroDe(id);
  $('question').innerHTML = `${ty || num ? `<span class="sq-type">${ty ? TYPES_NOMS[ty] : ''}${num ? `<span class="sq-num">${num}</span>` : ''}</span>` : ''}${texte}`;
  $('figure').innerHTML = fig || '';
  $('progression').textContent = progression();
  $('score').textContent = `${P.bonnes} bonne${P.bonnes > 1 ? 's' : ''} réponse${P.bonnes > 1 ? 's' : ''}`;
  const choix = melange([bonne, ...melange(fausses).slice(0, 3)]); P.choix = choix;
  $('reponses').innerHTML = choix.map((t, i) => `<button type="button" class="rep" data-i="${i}">${t}</button>`).join('');
  $('reponses').querySelectorAll('.rep').forEach((b) => b.addEventListener('click', () => repond(b, choix[Number(b.dataset.i)] === bonne)));
  $('correction').classList.add('hidden'); $('suivant').classList.add('hidden');
  $('ecouter').textContent = '🔊 Écouter'; $('ecouter').title = 'Écouter la question';
  majCamembert();
  dire(`${point(q[7] || texteDit(texte).replace(/\s*…/g, ', …'))} ${choix.map((t) => texteDit(t)).join(' ? ')} ?`);
}
/* v7 (18 déc. 2026, demande de Stéphane) : la correction montre les mêmes images que celles vues dans les exercices
   et les diaporamas des applications (10e case d'une question : [[image, légende], …]). Toujours dans la correction :
   dans la question, l'image pourrait donner la réponse. */
function imagesVues(L) {
  if (!Array.isArray(L) || !L.length) return '';
  const esc = (t) => String(t || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const fig = ([f, leg]) => {
    const url = /^https?:/.test(f) ? f : `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(String(f).replace(/ /g, '_'))}?width=700`;
    const m = /^https?:/.test(f) ? /\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/?#]+)/.exec(f) : [0, encodeURIComponent(String(f).replace(/ /g, '_'))];
    const credit = m ? ` <a href="https://commons.wikimedia.org/wiki/File:${m[1]}" target="_blank" rel="noopener">Wikimedia Commons</a>` : '';
    return `<figure class="sq-img"><img src="${esc(url)}" alt="${esc(String(leg || '').replace(/<[^>]+>/g, ''))}" decoding="async" onerror="this.closest('figure').remove()" /><figcaption>${leg || ''}${credit}</figcaption></figure>`;
  };
  return `<div class="sq-imgs">${L.map(fig).join('')}</div>`;
}
function repond(b, juste) {
  const [id, c, , , bonne, , expl] = P.q;
  if (P.qRepondue) return; P.qRepondue = true;
  const deja = !!prog.ok[id];
  const msgDefi = compteReponse(juste);
  $('reponses').querySelectorAll('.rep').forEach((x) => { x.disabled = true; if (P.choix[Number(x.dataset.i)] === bonne) x.classList.add('bonne'); });
  if (juste) b.classList.add('bonne'); else b.classList.add('fausse');
  let msg = juste ? `<strong>Bravo !</strong>${deja ? '' : ' <span class="coche">✔ Une question de plus dans ton bilan.</span>'} ` : `<strong>Ce n'est pas ça.</strong> La bonne réponse : <strong>${bonne}</strong>. `;
  /* v22 : la phrase complète au tableau — le trou rempli par la bonne réponse, sinon la phrase-réponse de l'appli */
  let e2 = sansFleches(expl || '');
  const ph = /^\s*<span class="mnemo-phrase">([\s\S]*?)<\/span>/.exec(e2);
  const qz = $('question'), ty = qz.querySelector('.sq-type'), tyH = ty ? ty.outerHTML : '';
  const corps = String(P.q[3]);
  const rep = `<span class="sq-rep">${bonne}</span>`;
  let tableau = '';
  if (/<span class="mm-trou">[^<]*<\/span>/.test(corps)) tableau = corps.replace(/<span class="mm-trou">[^<]*<\/span>/, rep);
  else if (/…/.test(plat(corps)) && !/\?\s*$/.test(plat(corps))) tableau = corps.replace(/…/, rep);
  if (tableau) { qz.innerHTML = tyH + tableau; if (ph) e2 = e2.replace(ph[0], ''); }
  else if (ph) { qz.innerHTML = `${tyH}${corps}<span class="sq-phrase">${ph[1]}</span>`; e2 = e2.replace(ph[0], ''); }
  else qz.innerHTML = `${tyH}${corps}<span class="sq-phrase">${bonne}</span>`;   /* au moins la bonne réponse au tableau */
  if (e2.trim() && plat(e2) !== plat(bonne)) msg += e2;
  if (msgDefi) msg += `<br>${msgDefi}`;
  $('correction').innerHTML = msg + (P.q.figC || '') + imagesVues(P.q[9]); $('correction').className = `correction ${juste ? 'ok' : 'non'}`;
  $('suivant').classList.remove('hidden');
  /* v12 (26 déc. 2026, Stéphane) : pendant la correction, le bouton relit la question puis la réponse et son explication */
  $('ecouter').textContent = '🔊 Réécouter la question-réponse'; $('ecouter').title = 'Réécouter la question et la réponse';
  $('suivant').textContent = P.mode === 'defi' ? (Object.keys(P.parts).length === NB_PARTS ? 'Voir ma victoire →' : 'Retour à la roue →') : (P.n >= P.total ? 'Voir mon score →' : 'Question suivante →');
  majCamembert();
  dire(`${juste ? 'Bravo !' : `Non. La bonne réponse : ${point(texteDit(bonne))}`} ${point(texteDit(qz.innerHTML))} ${texteDit(e2)}`);
}
$('suivant').addEventListener('click', () => {
  if (P.mode === 'defi') {
    if (Object.keys(P.parts).length === NB_PARTS) { finPartie(); return; }
    montre('roue-ecran'); $('progression2').textContent = progression(); majCamembert(); $('roue-msg').textContent = ''; $('tourner').classList.remove('hidden'); return;
  }
  questionSuivante();
});

/* ---------- la voix ---------- */
$('ecouter').addEventListener('click', () => {
  if (!('speechSynthesis' in window) || !P || !P.q) return;
  speechSynthesis.cancel();
  const [, , , texte, , , , voix] = P.q;
  const reps = [...$('reponses').querySelectorAll('.rep')].map((b) => texteDit(b.innerHTML));
  /* v9 (23 déc. 2026) : la même prononciation que les autres applis (prononciation.js : règles, tables, réglages de l'atelier) */
  const v = speechSynthesis.getVoices().find((x) => /^fr/i.test(x.lang));
  let dit = `${point(voix || texteDit(texte).replace(/\s*…/g, ', …'))} ${reps.join(' ? ')} ?`;
  const corr = $('correction');
  if (corr && !corr.classList.contains('hidden')) {
    const c = corr.cloneNode(true); c.querySelectorAll('.sq-imgs').forEach((x) => x.remove());
    dit = `${voix || plat(texte).replace(/…/g, ', …')}. ${c.textContent.replace(/\s+/g, ' ').trim()}`;
  }
  if (corr && !corr.classList.contains('hidden')) dit = `${point(texteDit($('question').innerHTML))} ${texteDit(corr.innerHTML.replace(/<strong>Bravo !<\/strong>/, '').replace(/<span class="coche">[\s\S]*?<\/span>/, ''))}`;
  const avant = voixOn; voixOn = true; dire(dit); voixOn = avant; void v;
});

/* ---------- le camembert et la roue ---------- */
function secteur(i, n, r, cx, cy) {
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  return `M${cx},${cy} L${cx + r * Math.cos(a0)},${cy + r * Math.sin(a0)} A${r},${r} 0 0 1 ${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} Z`;
}
function majCamembert() {
  if (!P) return;
  const defi = P.mode === 'defi';
  const svg = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#fff" stroke="#7a5530" stroke-width="3"/>${ORDRE_CATS.map((c, i) => {
    const gagne = defi ? P.parts[c] : P.parCat[c][0] > 0; const demi = defi && !gagne && P.points[c] > 0;
    return `<path d="${secteur(i, NB_PARTS, 44, 50, 50)}" fill="${CATS[c].coul}" opacity="${gagne ? 1 : demi ? 0.35 : 0.08}" stroke="#fff" stroke-width="1.5"><title>${CATS[c].nom}</title></path>`;
  }).join('')}</svg>`;
  $('camembert').innerHTML = svg; $('camembert2').innerHTML = svg;
}
let angleRoue = 0;
function dessineRoue() {
  $('roue').innerHTML = `<svg viewBox="0 0 200 200">${ORDRE_CATS.map((c, i) => {
    const a = ((i + 0.5) / NB_PARTS) * 2 * Math.PI - Math.PI / 2, x = 100 + 68 * Math.cos(a), y = 100 + 68 * Math.sin(a);
    return `<path d="${secteur(i, NB_PARTS, 98, 100, 100)}" fill="${CATS[c].coul}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y}" fill="#fff" font-family="Arial" font-weight="700" font-size="7.6" text-anchor="middle" dominant-baseline="middle" transform="rotate(${((i + 0.5) / NB_PARTS) * 360} ${x} ${y})">${CATS[c].court}</text>`;
  }).join('')}<circle cx="100" cy="100" r="14" fill="#fff" stroke="#7a5530" stroke-width="3"/></svg>`;
}
$('tourner').addEventListener('click', () => {
  const restantes = ORDRE_CATS.filter((c) => !P.parts[c]);
  const c = restantes[Math.floor(Math.random() * restantes.length)]; const i = ORDRE_CATS.indexOf(c);
  const cible = 360 - ((i + 0.5) / NB_PARTS) * 360;   /* la flèche est en haut : on amène le milieu du secteur sous la flèche */
  angleRoue += 1440 + ((cible - (angleRoue % 360)) + 360) % 360;
  $('roue').style.transform = `rotate(${angleRoue}deg)`;
  $('tourner').classList.add('hidden'); $('roue-msg').textContent = '';
  setTimeout(() => { $('roue-msg').textContent = `${CATS[c].nom} !`; $('roue-msg').style.color = CATS[c].coul; setTimeout(() => questionSuivante(c), 900); }, 2700);
});

/* ---------- la fin ---------- */
function finPartie() {
  montre('fin');
  if (P.mode !== 'envers' && P.mode !== 'defi') { prog.derniere = P.posees.slice(0, 100); prog.derniereT = Date.now(); }
  prog.parties = [{ d: new Date().toISOString(), m: P.mode, n: P.n, b: P.bonnes, niv: reglages.niveaux.join('+') }, ...(prog.parties || [])].slice(0, 30);
  enregistre();
  if (P.mode === 'defi') {
    $('fin-titre').innerHTML = '🏆 Victoire !';
    $('fin-msg').textContent = `Tu as gagné les huit parts en ${P.n} questions, avec ${P.bonnes} bonnes réponses.`;
    const rec = lit(CLE_REC, {}); const k = reglages.niveaux.join('+');
    if (!rec[k] || P.n < rec[k]) { rec[k] = P.n; ecrit(CLE_REC, rec); $('fin-msg').textContent += ' C\'est ton nouveau record !'; }
  } else {
    const pc = Math.round((P.bonnes / P.total) * 100);
    $('fin-titre').innerHTML = pc >= 80 ? '🌟 Superbe !' : pc >= 50 ? '👍 Bien joué !' : '💪 Continue !';
    $('fin-msg').textContent = `${P.bonnes} bonnes réponses sur ${P.total}.${pc < 50 ? ' Les diaporamas et les exercices des applications t\'aideront à progresser.' : ''}`;
  }
  const R = reserve(), ok = R.filter((q) => prog.ok[q[0]]).length, ko = R.filter((q) => prog.ko[q[0]]).length;
  $('fin-msg').innerHTML = esc($('fin-msg').textContent) + `<br><span class="fin-bilan">Ton bilan pour ${reglages.niveaux.length > 1 ? 'ces niveaux' : 'ce niveau'} : <strong>${nb(ok)}</strong> questions réussies sur ${nb(R.length)}${ko ? `, <strong>${nb(ko)}</strong> à revoir` : ''}.</span>`;
  $('fin-stats').innerHTML = ORDRE_CATS.filter((c) => P.parCat[c][1]).map((c) => `<div class="fin-stat" style="background:${CATS[c].coul}"><b>${P.parCat[c][0]} / ${P.parCat[c][1]}</b>${CATS[c].nom}</div>`).join('');
}
$('rejouer').addEventListener('click', () => { montre('accueil'); dessineAccueil(); $('etape-source').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
$('menu').addEventListener('click', () => { montre('accueil'); dessineAccueil(); });
$('fin-bilan').addEventListener('click', montreBilan);
const arrete = () => { if (confirm('Arrêter la partie ?')) { if ('speechSynthesis' in window) speechSynthesis.cancel(); montre('accueil'); dessineAccueil(); } };
$('quitter').addEventListener('click', arrete); $('quitter2').addEventListener('click', arrete);

/* ---------- MON BILAN ---------- */
function montreBilan() {
  chargeNiveaux(NIVEAUX.map((n) => n.id)).then(() => {
    montre('bilan');
    const T = toutes(), ok = T.filter((q) => prog.ok[q[0]]).length, ko = T.filter((q) => prog.ko[q[0]]);
    $('bilan-total').innerHTML = `Tu as bien répondu à <strong>${nb(ok)}</strong> questions sur <strong>${nb(T.length)}</strong>.<div class="barre"><span style="width:${(ok / T.length) * 100}%"></span></div>${compte ? '' : '<p class="aide">Ce bilan est gardé dans ce navigateur. Connecte-toi (👤 en haut) pour le garder dans ton compte.</p>'}`;
    $('bilan-grille').innerHTML = `<table class="grille-bilan"><thead><tr><th></th>${NIVEAUX.map((n) => `<th>${n.nom}</th>`).join('')}</tr></thead><tbody>${ORDRE_CATS.map((c) => `<tr><th style="color:${CATS[c].coul}">${CATS[c].nom}</th>${NIVEAUX.map((n) => {
      const L = T.filter((q) => q[1] === c && q[2] === n.id), o = L.filter((q) => prog.ok[q[0]]).length, k = L.filter((q) => prog.ko[q[0]]).length;
      return `<td><div class="mini"><span style="width:${L.length ? (o / L.length) * 100 : 0}%;background:${CATS[c].coul}"></span></div><small>${o} / ${L.length}${k ? ` · <b class="rouge">${k} à revoir</b>` : ''}</small></td>`;
    }).join('')}</tr>`).join('')}</tbody></table>`;
    $('bilan-revoir-titre').textContent = ko.length ? `À revoir : ${nb(ko.length)} question${ko.length > 1 ? 's' : ''} (ratées, pas encore réussies)` : 'Aucune question à revoir : bravo !';
    $('bilan-revoir-btn').classList.toggle('hidden', !ko.length);
    $('bilan-revoir').innerHTML = ORDRE_CATS.map((c) => {
      const L = ko.filter((q) => q[1] === c); if (!L.length) return '';
      return `<details><summary style="color:${CATS[c].coul}">${CATS[c].nom} : ${L.length}</summary><ul>${L.slice(0, 200).map((q) => `<li><span class="rv-q">${q[3]}</span> <span class="rv-r">→ ${q[4]}</span> <small>(${NIVEAUX.find((n) => n.id === q[2]).nom})</small></li>`).join('')}</ul></details>`;
    }).join('');
    const pa = prog.parties || [];
    $('bilan-parties').innerHTML = pa.length ? `<h3>Tes dernières parties</h3><ul>${pa.slice(0, 10).map((p) => `<li>${new Date(p.d).toLocaleDateString('fr-FR')} · ${({ defi: 'grand défi', rapide: 'partie rapide', matiere: 'une matière', revoir: 'à revoir' })[p.m] || p.m} · ${p.b} / ${p.n}</li>`).join('')}</ul>` : '';
  });
}
$('bilan-revoir-btn').addEventListener('click', () => {
  const ko = toutes().filter((q) => prog.ko[q[0]]).map((q) => q[0]);
  commence('revoir', null, melange(ko).slice(0, reglages.nombre));
});
$('bilan-retour').addEventListener('click', () => { montre('accueil'); dessineAccueil(); });

dessineAccueil();
demarreCompte();
