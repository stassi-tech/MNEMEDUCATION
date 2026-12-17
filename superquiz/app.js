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
   Une question : [identifiant, catégorie, niveau, question, bonne réponse, [mauvaises réponses], explication, voix, figure]
   ============================================================ */
const APP_VERSION = 'v5';
const $ = (id) => document.getElementById(id);
const CATS = {
  fr: { nom: 'Français', court: 'Français', coul: '#9a5b2a' },
  ma: { nom: 'Mathématiques', court: 'Maths', coul: '#e07b1a' },
  sc: { nom: 'Sciences', court: 'Sciences', coul: '#2e8b57' },
  hi: { nom: 'Histoire et EMC', court: 'Histoire', coul: '#d9a400' },
  ge: { nom: 'Géographie', court: 'Géographie', coul: '#2b6cb0' },
  cu: { nom: 'Culture et arts', court: 'Culture', coul: '#c2417a' },
};
const ORDRE_CATS = ['fr', 'ma', 'sc', 'hi', 'ge', 'cu'];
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

let reglages = Object.assign({ niveaux: ['ce'], nombre: 20, source: 'hasard' }, lit(CLE, {}));
if (!Array.isArray(reglages.niveaux) || !reglages.niveaux.length) reglages.niveaux = ['ce'];

/* ---------- les questions (un fichier par niveau, chargé à la demande) ---------- */
const charges = {};   /* une promesse par niveau : un fichier n'est jamais chargé deux fois, même si on le demande deux fois de suite */
function chargeNiveaux(L) {
  return Promise.all(L.map((n) => charges[n] || (charges[n] = new Promise((ok, ko) => {
    const s = document.createElement('script'); s.src = `questions-${n}.js?v=5`;
    s.onload = ok; s.onerror = () => { delete charges[n]; ko(); }; document.head.appendChild(s);
  }))));
}
const toutes = () => window.SQ_Q || [];
const reserve = () => toutes().filter((q) => reglages.niveaux.includes(q[2]));

/* ---------- LE BILAN : ce que le joueur a réussi, ce qu'il doit revoir ---------- */
let auth = null, db = null, compte = null;
let prog = { ok: {}, ko: {}, derniere: [], parties: [] };
const cleLocale = () => `superquiz-progres-${compte ? compte.uid : 'anonyme'}`;
const versTexte = (o) => Object.keys(o).join(',');
const deTexte = (t) => Object.fromEntries(String(t || '').split(',').filter(Boolean).map((k) => [k, 1]));
function progVide() { return { ok: {}, ko: {}, derniere: [], parties: [] }; }
function progLocal(cle) { const p = lit(cle, null); return p ? { ok: deTexte(p.ok), ko: deTexte(p.ko), derniere: p.derniere || [], parties: p.parties || [] } : progVide(); }
function fusionne(a, b) {   /* réunit deux bilans : une question réussie l'emporte sur une erreur */
  const ok = Object.assign({}, a.ok, b.ok), ko = Object.assign({}, a.ko, b.ko);
  Object.keys(ok).forEach((k) => delete ko[k]);
  return { ok, ko, derniere: (b.derniere && b.derniere.length ? b.derniere : a.derniere) || [], parties: [...(a.parties || []), ...(b.parties || [])].sort((x, y) => (x.d > y.d ? -1 : 1)).slice(0, 30) };
}
let enregistreT = 0;
/* les deux endroits du compte où le bilan peut être rangé : d'abord le sien, sinon celui de MNEMOHISTOGEO, déjà autorisé */
const CHEMINS = [['superquiz', 'progres'], ['mnemohistogeo', 'superquiz-progres']];
const refBilan = (i) => db.collection('users').doc(compte.uid).collection(CHEMINS[i][0]).doc(CHEMINS[i][1]);
let cheminOk = 0;
function enregistre() {
  ecrit(cleLocale(), { ok: versTexte(prog.ok), ko: versTexte(prog.ko), derniere: prog.derniere, parties: prog.parties });
  clearTimeout(enregistreT);
  if (!db || !compte) return;
  enregistreT = setTimeout(async () => {
    const donnees = { ok: versTexte(prog.ok), ko: versTexte(prog.ko), derniere: prog.derniere, parties: prog.parties, maj: firebase.firestore.FieldValue.serverTimestamp() };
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
        if (s.exists) { const d = s.data(); distant = fusionne(distant, { ok: deTexte(d.ok), ko: deTexte(d.ko), derniere: d.derniere || [], parties: d.parties || [] }); }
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
    try { db.settings({ experimentalAutoDetectLongPolling: true }); } catch (e) {}
  } catch (e) { console.warn('Firebase', e); }
  if (!auth) { majCompte(); chargeProgres(); return; }
  auth.onAuthStateChanged((u) => { compte = u || null; chargeProgres(); });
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
  $('version').textContent = APP_VERSION;
  $('niveaux').innerHTML = NIVEAUX.map((n) => `<button type="button" class="niveau${reglages.niveaux.includes(n.id) ? ' on' : ''}" data-n="${n.id}" aria-pressed="${reglages.niveaux.includes(n.id)}">${n.nom}</button>`).join('');
  $('niveaux').querySelectorAll('.niveau').forEach((b) => b.addEventListener('click', () => {
    const n = b.dataset.n; const L = reglages.niveaux.includes(n) ? reglages.niveaux.filter((x) => x !== n) : [...reglages.niveaux, n];
    if (!L.length) return;
    reglages.niveaux = NIVEAUX.map((x) => x.id).filter((x) => L.includes(x)); ecrit(CLE, reglages); dessineAccueil();
  }));
  $('nombres').innerHTML = NOMBRES.map((n) => `<button type="button" class="niveau petit${reglages.nombre === n ? ' on' : ''}" data-nb="${n}">${n}</button>`).join('');
  $('nombres').querySelectorAll('[data-nb]').forEach((b) => b.addEventListener('click', () => { reglages.nombre = Number(b.dataset.nb); ecrit(CLE, reglages); dessineAccueil(); }));
  $('matieres').innerHTML = ORDRE_CATS.map((c) => `<button type="button" class="matiere" data-c="${c}" style="background:${CATS[c].coul}">${CATS[c].nom}</button>`).join('');
  $('matieres').querySelectorAll('.matiere').forEach((b) => b.addEventListener('click', () => commence('matiere', b.dataset.c)));
  chargeNiveaux(reglages.niveaux).then(() => {
    const R = reserve();
    const ok = R.filter((q) => prog.ok[q[0]]).length;
    $('compte').innerHTML = `<strong>${nb(R.length)}</strong> questions pour ${reglages.niveaux.length > 1 ? 'ces niveaux' : 'ce niveau'} · tu en as déjà réussi <strong>${nb(ok)}</strong>.`;
    $('sources').innerHTML = SOURCES.map((s) => {
      const n = poolSource(R, s.id).length, vide = s.id !== 'hasard' && !n;
      return `<button type="button" class="source${reglages.source === s.id ? ' on' : ''}${vide ? ' vide' : ''}" data-s="${s.id}"${vide ? ' disabled' : ''}><b>${s.nom}</b><small>${s.id === 'memes' ? (n ? `${n} questions` : 'aucune partie encore') : `${nb(n)} ${s.aide}`}</small></button>`;
    }).join('');
    if (reglages.source !== 'hasard' && !poolSource(R, reglages.source).length) { reglages.source = 'hasard'; ecrit(CLE, reglages); $('sources').querySelector('[data-s="hasard"]').classList.add('on'); }
    $('sources').querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => { reglages.source = b.dataset.s; ecrit(CLE, reglages); dessineAccueil(); }));
  }).catch(() => { $('compte').textContent = 'Les questions ne sont pas disponibles pour le moment (connexion ?).'; });
  const rec = lit(CLE_REC, {}); const k = reglages.niveaux.join('+');
  $('records').textContent = rec[k] ? `Ton record au grand défi pour ${reglages.niveaux.length > 1 ? 'ces niveaux' : 'ce niveau'} : les six parts en ${rec[k]} questions.` : '';
}
document.querySelectorAll('.jeu').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.mode === 'matiere') { $('matieres').classList.toggle('hidden'); return; }
  if (b.dataset.mode === 'bilan') { montreBilan(); return; }
  commence(b.dataset.mode);
}));

/* ---------- la partie ---------- */
let P = null;
function montre(id) { ['accueil', 'jeu', 'roue-ecran', 'fin', 'bilan'].forEach((x) => $(x).classList.toggle('hidden', x !== id)); window.scrollTo(0, 0); }
function commence(mode, cat, liste) {
  chargeNiveaux(liste ? NIVEAUX.map((n) => n.id) : reglages.niveaux).then(() => {
    const R = liste ? toutes().filter((q) => liste.includes(q[0])) : reserve();
    let pool = liste ? R : poolSource(R, reglages.source);
    if (cat) pool = pool.filter((q) => q[1] === cat);
    if (!pool.length && mode !== 'defi') { alert('Il n\'y a plus de questions de ce type pour ce choix. Change de niveau ou choisis « Au hasard ».'); return; }
    const total = mode === 'defi' ? 0 : (reglages.source === 'memes' && !liste ? pool.length : Math.min(liste ? pool.length : reglages.nombre, pool.length));
    P = { mode, cat, pool, vues: new Set(), n: 0, bonnes: 0, parts: {}, points: {}, parCat: {}, total, posees: [] };
    if (reglages.source === 'memes' && !liste && mode !== 'defi') P.ordre = prog.derniere.map((id) => pool.find((q) => q[0] === id)).filter(Boolean);
    ORDRE_CATS.forEach((c) => { P.points[c] = 0; P.parCat[c] = [0, 0]; });
    if (mode === 'defi') { dessineRoue(); montre('roue-ecran'); majCamembert(); $('roue-msg').textContent = 'Fais tourner la roue pour connaître ta première matière.'; $('roue-msg').style.color = ''; $('tourner').classList.remove('hidden'); $('progression2').textContent = progression(); }
    else questionSuivante();
  });
}
function tire(cat) {
  if (P.ordre && P.ordre.length) { const q = P.ordre.shift(); P.vues.add(q); return q; }
  let L = P.pool.filter((q) => (!cat || q[1] === cat) && !P.vues.has(q));
  if (!L.length) L = reserve().filter((q) => (!cat || q[1] === cat) && !P.vues.has(q));   /* le choix est épuisé : toutes les questions */
  if (!L.length) { P.vues = new Set(); L = reserve().filter((q) => !cat || q[1] === cat); }
  if (!cat && P.mode === 'rapide') { const c = ORDRE_CATS[P.n % ORDRE_CATS.length]; const L2 = L.filter((q) => q[1] === c); if (L2.length) L = L2; }   /* on alterne les matières */
  const q = L[Math.floor(Math.random() * L.length)]; P.vues.add(q); return q;
}
function progression() {
  if (P.mode === 'defi') { const n = Object.keys(P.parts).length; return `Le grand défi · ${n} part${n > 1 ? 's' : ''} sur 6 · ${P.n} question${P.n > 1 ? 's' : ''}`; }
  return `${P.mode === 'matiere' ? CATS[P.cat].nom : P.mode === 'revoir' ? 'À revoir' : 'Partie rapide'} · question ${Math.min(P.n + 1, P.total)} sur ${P.total}`;
}
function questionSuivante(cat) {
  if (P.mode !== 'defi' && P.n >= P.total) { finPartie(); return; }
  const q = tire(cat || (P.mode === 'matiere' ? P.cat : null));
  P.q = q; P.posees.push(q[0]);
  montre('jeu');
  const [id, c, niv, texte, bonne, fausses, , , fig] = q;
  $('cat').textContent = `${CATS[c].nom} · ${NIVEAUX.find((n) => n.id === niv).nom}${prog.ok[id] ? ' · ✔ déjà réussie' : prog.ko[id] ? ' · à revoir' : ''}`; $('cat').style.background = CATS[c].coul;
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
  const [id, c, , , bonne, , expl] = P.q;
  P.n += 1; P.parCat[c][1] += 1;
  const deja = !!prog.ok[id];
  note(id, juste);
  $('reponses').querySelectorAll('.rep').forEach((x) => { x.disabled = true; if (P.choix[Number(x.dataset.i)] === bonne) x.classList.add('bonne'); });
  if (juste) { b.classList.add('bonne'); P.bonnes += 1; P.parCat[c][0] += 1; } else b.classList.add('fausse');
  let msg = juste ? `<strong>Bravo !</strong>${deja ? '' : ' <span class="coche">✔ Une question de plus dans ton bilan.</span>'} ` : `<strong>Ce n'est pas ça.</strong> La bonne réponse : <strong>${bonne}</strong>. `;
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
  const [, , , texte, , , , voix] = P.q;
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
  const defi = P.mode === 'defi';
  const svg = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#fff" stroke="#7a5530" stroke-width="3"/>${ORDRE_CATS.map((c, i) => {
    const gagne = defi ? P.parts[c] : P.parCat[c][0] > 0; const demi = defi && !gagne && P.points[c] > 0;
    return `<path d="${secteur(i, 6, 44, 50, 50)}" fill="${CATS[c].coul}" opacity="${gagne ? 1 : demi ? 0.35 : 0.08}" stroke="#fff" stroke-width="1.5"><title>${CATS[c].nom}</title></path>`;
  }).join('')}</svg>`;
  $('camembert').innerHTML = svg; $('camembert2').innerHTML = svg;
}
let angleRoue = 0;
function dessineRoue() {
  $('roue').innerHTML = `<svg viewBox="0 0 200 200">${ORDRE_CATS.map((c, i) => {
    const a = ((i + 0.5) / 6) * 2 * Math.PI - Math.PI / 2, x = 100 + 62 * Math.cos(a), y = 100 + 62 * Math.sin(a);
    return `<path d="${secteur(i, 6, 98, 100, 100)}" fill="${CATS[c].coul}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y}" fill="#fff" font-family="Arial" font-weight="700" font-size="11" text-anchor="middle" dominant-baseline="middle" transform="rotate(${((i + 0.5) / 6) * 360} ${x} ${y})">${CATS[c].court}</text>`;
  }).join('')}<circle cx="100" cy="100" r="14" fill="#fff" stroke="#7a5530" stroke-width="3"/></svg>`;
}
$('tourner').addEventListener('click', () => {
  const restantes = ORDRE_CATS.filter((c) => !P.parts[c]);
  const c = restantes[Math.floor(Math.random() * restantes.length)]; const i = ORDRE_CATS.indexOf(c);
  const cible = 360 - ((i + 0.5) / 6) * 360;   /* la flèche est en haut : on amène le milieu du secteur sous la flèche */
  angleRoue += 1440 + ((cible - (angleRoue % 360)) + 360) % 360;
  $('roue').style.transform = `rotate(${angleRoue}deg)`;
  $('tourner').classList.add('hidden'); $('roue-msg').textContent = '';
  setTimeout(() => { $('roue-msg').textContent = `${CATS[c].nom} !`; $('roue-msg').style.color = CATS[c].coul; setTimeout(() => questionSuivante(c), 900); }, 2700);
});

/* ---------- la fin ---------- */
function finPartie() {
  montre('fin');
  prog.derniere = P.posees.slice(0, 100);
  prog.parties = [{ d: new Date().toISOString(), m: P.mode, n: P.n, b: P.bonnes, niv: reglages.niveaux.join('+') }, ...(prog.parties || [])].slice(0, 30);
  enregistre();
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
