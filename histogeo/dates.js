/* ======================================================================================
   MNEMOHISTOGEO — dates.js (v1, 29 déc. 2026) : « CONNAÎTRE LES DATES »
   Demande de Stéphane : « à côté de l'exercice la frise chronologique et les siècles, mettre un exercice connaissance
   des dates. Il y a un fait qui apparaît, et juste à côté une petite calculatrice pour indiquer la date ; tu peux mettre
   aussi un micro. Vercingétorix est vaincu à Alésia : le joueur écrit -52, ou il dit -52. Ça va très vite, et c'est une
   façon de mémoriser les dates en jouant. À tous les niveaux. »

   Les faits sont les repères de la frise de chaque niveau (CE_REPERES, CM_REPERES, H65_REPERES, H43_REPERES), sauf ceux
   dont la date n'est pas une année précise (un siècle, « il y a 3 millions d'années », une période de plusieurs années).
   Une partie = 10 faits. Bonne réponse du premier coup : 1 point. Au premier essai faux, un indice (« plus ancien » ou
   « plus récent ») ; au deuxième, la correction, avec la frise. Le chronomètre tourne : on peut rejouer pour aller plus vite.
   Le micro utilise la reconnaissance vocale du navigateur (Chrome, Edge, Safari) : « moins 52 », « 52 avant Jésus-Christ »,
   « dix-neuf cent quarante-quatre »… Sans elle, le bouton micro n'apparaît pas.
   ====================================================================================== */
(function connaitreLesDates() {
  'use strict';
  if (/[?&]atelier=1/.test(location.search)) return;
  const REPS = { ce: typeof CE_REPERES !== 'undefined' ? CE_REPERES : [], cm: typeof CM_REPERES !== 'undefined' ? CM_REPERES : [],
    65: typeof H65_REPERES !== 'undefined' ? H65_REPERES : [], 43: typeof H43_REPERES !== 'undefined' ? H43_REPERES : [] };
  const NB = 10;
  const precis = (R) => R[0] >= -10000 && (!R[2] || (!/siècle|millénaire|il y a|\d\s*[-–]\s*\d/i.test(R[2]) && (/^vers /.test(R[2]) || R[2].includes(String(Math.abs(R[0]))))));
  const faits = (cls) => (REPS[cls] || []).filter(precis);
  const Maj = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const $ = (x) => document.getElementById(x);
  const Reco = window.SpeechRecognition || window.webkitSpeechRecognition;

  const st = document.createElement('style');
  st.textContent = `
  #dt-modal{position:fixed;inset:0;z-index:9000;background:rgba(30,22,14,.72);display:flex;align-items:center;justify-content:center;padding:12px}
  #dt-modal.hidden{display:none}
  .dt-card{background:#fffdf9;border-radius:10px;max-width:760px;width:100%;max-height:96vh;overflow:auto;padding:18px 20px;box-shadow:0 10px 40px rgba(0,0,0,.4);position:relative;font-family:system-ui,sans-serif;color:#3b2a1a}
  .dt-x{position:absolute;top:10px;right:12px;border:0;background:none;font-size:1.3rem;cursor:pointer;color:#6b4a2b}
  .dt-head{display:flex;gap:14px;align-items:baseline;flex-wrap:wrap;margin-right:30px}
  .dt-head h2{margin:0;font:700 1.25rem Georgia,serif;color:#4a3220}
  .dt-info{font:600 .85rem system-ui,sans-serif;color:#8a7350}
  .dt-jeu{display:grid;grid-template-columns:1fr 250px;gap:18px;margin-top:14px;align-items:start}
  @media (max-width:640px){.dt-jeu{grid-template-columns:1fr}}
  .dt-fait{font:700 1.45rem Georgia,serif;line-height:1.35;color:#2c1f12;background:#f6eedf;border-radius:8px;padding:18px 16px;min-height:96px}
  .dt-q{font:600 .95rem system-ui,sans-serif;color:#6b4a2b;margin:8px 2px 0}
  .dt-msg{margin-top:12px;font:600 1rem system-ui,sans-serif;min-height:1.4em}
  .dt-msg.ok{color:#2f7a3b}.dt-msg.ko{color:#b23a2a}
  .dt-corr{margin-top:8px;font:1rem Georgia,serif;line-height:1.45}
  .dt-corr strong{background:#ffe9a8;padding:0 3px;border-radius:3px}
  .dt-corr svg{width:100%;height:auto;background:#2f3b33;border-radius:6px;margin-top:8px}
  .dt-calc{background:#3b2a1a;border-radius:12px;padding:12px;box-shadow:inset 0 2px 6px rgba(0,0,0,.4)}
  .dt-ecran{background:#dfe8c9;color:#1f2a14;border-radius:6px;font:700 2.1rem ui-monospace,Consolas,monospace;text-align:right;padding:6px 10px;min-height:52px;letter-spacing:.04em}
  .dt-sous{color:#e9dcc3;font:600 .78rem system-ui,sans-serif;text-align:right;min-height:1.2em;margin:4px 2px 8px}
  .dt-touches{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
  .dt-touches button{font:700 1.3rem system-ui,sans-serif;padding:11px 0;border-radius:7px;border:0;background:#f3e7cf;color:#3b2a1a;cursor:pointer;box-shadow:0 2px 0 #b9a27a}
  .dt-touches button:active{transform:translateY(2px);box-shadow:none}
  .dt-touches .dt-moins{background:#ffd27a}
  .dt-touches .dt-eff{background:#e7c9b8}
  .dt-bas{display:grid;grid-template-columns:1fr auto;gap:7px;margin-top:7px}
  .dt-ok{font:700 1.1rem system-ui,sans-serif;padding:12px;border-radius:7px;border:0;background:#4f8a5b;color:#fff;cursor:pointer}
  .dt-micro{font-size:1.3rem;padding:0 14px;border-radius:7px;border:0;background:#f3e7cf;cursor:pointer}
  .dt-micro.on{background:#ff7a6b;animation:dtPulse 1s infinite}
  @keyframes dtPulse{50%{opacity:.6}}
  .dt-suite{margin-top:12px;font:700 1rem system-ui,sans-serif;padding:10px 18px;border-radius:7px;border:0;background:#6b4a2b;color:#fff;cursor:pointer}
  .dt-fin{text-align:center;padding:10px}
  .dt-fin .dt-score{font:700 2.2rem Georgia,serif;color:#4a3220;margin:10px 0}
  .dt-fin ul{text-align:left;font:1rem Georgia,serif;line-height:1.5}`;
  document.head.appendChild(st);

  /* ---------- la voix : un nombre dit en chiffres ou en lettres ---------- */
  const MOTS = { zero: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, vingts: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
  function nombreDit(texte) {
    let t = String(texte || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ');
    const avant = /avant (jesus|j\.? ?-?c|notre ere)|av\.? ?j|\bmoins\b|^\s*-/.test(t);
    t = t.replace(/avant (jesus[- ]christ|j\.? ?-?c\.?|notre ere)|apres (jesus[- ]christ|j\.? ?-?c\.?)/g, ' ').replace(/\bmoins\b|\ben\b|\bl an\b|\bannee\b/g, ' ');
    const chif = t.replace(/(\d)[\s.\u202f\u00a0](?=\d{3}\b)/g, '$1').match(/\d+/);
    let n = null;
    if (chif) n = parseInt(chif[0], 10);
    else {
      let total = 0, cur = 0, vu = false;
      t.split(/[\s-]+/).filter(Boolean).forEach((m) => {
        if (m === 'et') return;
        if (m in MOTS) { cur += MOTS[m]; vu = true; } else if (m === 'cent' || m === 'cents') { cur = (cur || 1) * 100; vu = true; } else if (m === 'mille' || m === 'mil') { total += (cur || 1) * 1000; cur = 0; vu = true; }
      });
      if (vu) n = total + cur;
    }
    /* « quatre-vingt(s) » : quatre + vingt = 24 ; on corrige en 80 */
    if (n != null && !chif && /quatre[\s-]vingt/.test(t)) n += 56;
    return n == null ? null : (avant ? -n : n);
  }

  /* ---------- la partie ---------- */
  const J = { cls: 'ce', liste: [], i: 0, saisie: '', essai: 0, points: 0, t0: 0, erreurs: [], fini: false, attente: false, reco: null };
  function construit() {
    if ($('dt-modal')) return;
    document.body.insertAdjacentHTML('beforeend', `
    <div id="dt-modal" class="hidden" role="dialog" aria-modal="true" aria-label="Connaître les dates">
      <div class="dt-card">
        <button type="button" class="dt-x" id="dt-x" aria-label="Fermer" title="Fermer">✕</button>
        <div class="dt-head"><h2>📅 Connaître les dates</h2><span class="dt-info" id="dt-info"></span></div>
        <div id="dt-zone"></div>
      </div>
    </div>`);
    $('dt-x').addEventListener('click', ferme);
    $('dt-modal').addEventListener('click', (e) => { if (e.target.id === 'dt-modal') ferme(); });
    document.addEventListener('keydown', (e) => {
      if ($('dt-modal').classList.contains('hidden') || J.fini) return;
      if (/^[0-9]$/.test(e.key)) { touche(e.key); e.preventDefault(); } else if (e.key === '-' || e.key === 'Subtract') { touche('-'); e.preventDefault(); } else if (e.key === 'Backspace') { touche('⌫'); e.preventDefault(); } else if (e.key === 'Enter') { if (J.attente) suivant(); else valide(); e.preventDefault(); } else if (e.key === 'Escape') ferme();
    });
  }
  function ferme() { stopMicro(); if ('speechSynthesis' in window) speechSynthesis.cancel(); $('dt-modal').classList.add('hidden'); }
  function ouvre(cls) {
    construit();
    J.cls = cls; const F = faits(cls);
    J.liste = shuffle(F).slice(0, Math.min(NB, F.length)); J.i = 0; J.points = 0; J.erreurs = []; J.fini = false; J.t0 = Date.now();
    $('dt-modal').classList.remove('hidden');
    question();
  }
  const info = () => { $('dt-info').textContent = `${(CLASSES.find((c) => c.id === J.cls) || {}).nom || ''} · fait ${Math.min(J.i + 1, J.liste.length)} sur ${J.liste.length} · ${J.points} point${J.points > 1 ? 's' : ''}`; };
  function question() {
    const R = J.liste[J.i]; J.saisie = ''; J.essai = 0; J.attente = false; info();
    $('dt-zone').innerHTML = `<div class="dt-jeu">
      <div><div class="dt-fait">${Maj(R[1])}.</div><p class="dt-q">En quelle année ? Tape l'année sur la calculatrice${Reco ? ', ou dis-la au micro 🎤' : ''}. Avant Jésus-Christ, commence par le signe moins.</p>
        <div class="dt-msg" id="dt-msg"></div><div class="dt-corr" id="dt-corr"></div><div id="dt-suite"></div></div>
      <div class="dt-calc"><div class="dt-ecran" id="dt-ecran">&nbsp;</div><div class="dt-sous" id="dt-sous"></div>
        <div class="dt-touches">${['7', '8', '9', '4', '5', '6', '1', '2', '3', '-', '0', '⌫'].map((k) => `<button type="button" data-k="${k}" class="${k === '-' ? 'dt-moins' : k === '⌫' ? 'dt-eff' : ''}" aria-label="${k === '-' ? 'moins, avant Jésus-Christ' : k === '⌫' ? 'effacer' : k}">${k === '-' ? '−' : k}</button>`).join('')}</div>
        <div class="dt-bas"><button type="button" class="dt-ok" id="dt-ok">Valider</button>${Reco ? '<button type="button" class="dt-micro" id="dt-micro" title="Dire l\'année" aria-label="Dire l\'année">🎤</button>' : ''}</div></div>
    </div>`;
    $('dt-zone').querySelectorAll('.dt-touches [data-k]').forEach((b) => b.addEventListener('click', () => touche(b.dataset.k)));
    $('dt-ok').addEventListener('click', valide);
    if ($('dt-micro')) $('dt-micro').addEventListener('click', micro);
    affiche();
    if (typeof speak === 'function') speak(`${Maj(R[1])}.`);
  }
  function affiche() {
    const s = J.saisie, n = parseInt(s.replace('-', ''), 10);
    $('dt-ecran').innerHTML = s ? s.replace('-', '−') : '&nbsp;';
    $('dt-sous').textContent = s.startsWith('-') ? (isNaN(n) ? 'avant Jésus-Christ' : `${n.toLocaleString('fr-FR')} av. J.-C.`) : '';
  }
  function touche(k) {
    if (J.attente) return;
    if (k === '⌫') J.saisie = J.saisie.slice(0, -1);
    else if (k === '-') J.saisie = J.saisie.startsWith('-') ? J.saisie.slice(1) : `-${J.saisie}`;
    else if (J.saisie.replace('-', '').length < 7) J.saisie += k;
    affiche();
  }
  const anTexte = (an) => (an < 0 ? `${Math.abs(an).toLocaleString('fr-FR')} av. J.-C.` : String(an));
  function valide() {
    if (J.attente) return;
    const v = parseInt(J.saisie, 10); if (isNaN(v)) return;
    const R = J.liste[J.i], bon = R[0], msg = $('dt-msg');
    J.essai += 1;
    if (v === bon) {
      if (J.essai === 1) J.points += 1;
      msg.className = 'dt-msg ok'; msg.textContent = J.essai === 1 ? '✔ Bravo !' : '✔ Bravo, au deuxième essai.';
      if (typeof speak === 'function') speak(J.essai === 1 ? 'Bravo !' : 'Bravo.', null, 'good');
      corrige(R, true); return;
    }
    if (J.essai === 1) {
      msg.className = 'dt-msg ko';
      msg.textContent = v === -bon ? '✘ Attention au signe : avant ou après Jésus-Christ ?' : `✘ Pas tout à fait : c'est ${bon < v ? 'plus ancien' : 'plus récent'}. Essaie encore.`;
      J.saisie = ''; affiche(); return;
    }
    msg.className = 'dt-msg ko'; msg.textContent = `✘ C'était ${anTexte(bon)}${bon < 0 ? '' : '.'}`;
    J.erreurs.push(R); corrige(R, false);
  }
  function corrige(R, ok) {
    J.attente = true; stopMicro(); info();
    const fr = typeof figFrise === 'function' ? figFrise({ an: R[0], etiquette: typeof dateDe === 'function' ? dateDe(R) : anTexte(R[0]) }) : '';
    $('dt-corr').innerHTML = `${typeof phraseDate === 'function' ? phraseDate(R) : `${Maj(R[1])} : <strong>${anTexte(R[0])}</strong>.`}${ok ? '' : fr}`;
    $('dt-suite').innerHTML = `<button type="button" class="dt-suite" id="dt-next">${J.i + 1 < J.liste.length ? 'Fait suivant →' : 'Voir mon score →'}</button>`;
    $('dt-next').addEventListener('click', suivant); $('dt-next').focus();
  }
  function suivant() { J.i += 1; if (J.i < J.liste.length) question(); else fin(); }
  function fin() {
    J.fini = true; J.attente = false;
    const s = Math.round((Date.now() - J.t0) / 1000), temps = s >= 60 ? `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s` : `${s} s`;
    $('dt-info').textContent = (CLASSES.find((c) => c.id === J.cls) || {}).nom || '';
    $('dt-zone').innerHTML = `<div class="dt-fin"><div class="dt-score">${J.points} / ${J.liste.length}</div><p>En ${temps}. ${J.points === J.liste.length ? 'Toutes les dates du premier coup : bravo !' : 'Rejoue pour les retenir toutes, et plus vite !'}</p>
      ${J.erreurs.length ? `<p><strong>Les dates à revoir :</strong></p><ul>${J.erreurs.map((R) => `<li>${Maj(R[1])} : <strong>${anTexte(R[0])}</strong></li>`).join('')}</ul>` : ''}
      <button type="button" class="dt-suite" id="dt-rejoue">🔁 Rejouer</button></div>`;
    $('dt-rejoue').addEventListener('click', () => ouvre(J.cls));
    if (typeof speak === 'function') speak(`${J.points} sur ${J.liste.length}.`, null, J.points >= J.liste.length / 2 ? 'good' : 'good');
  }

  /* ---------- le micro ---------- */
  function stopMicro() { if (J.reco) { try { J.reco.abort(); } catch (e) {} J.reco = null; } const b = $('dt-micro'); if (b) b.classList.remove('on'); }
  function micro() {
    if (!Reco || J.attente) return;
    if (J.reco) { stopMicro(); return; }
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const r = new Reco(); r.lang = 'fr-FR'; r.interimResults = false; r.maxAlternatives = 3;
    J.reco = r; $('dt-micro').classList.add('on');
    r.onresult = (e) => {
      const alts = [...e.results[0]].map((a) => a.transcript);
      const n = alts.map(nombreDit).find((x) => x != null);
      stopMicro();
      if (n == null) { const m = $('dt-msg'); m.className = 'dt-msg ko'; m.textContent = `Je n'ai pas compris « ${alts[0] || ''} ». Recommence, ou tape l'année.`; return; }
      J.saisie = String(n); affiche(); valide();
    };
    r.onerror = () => stopMicro(); r.onend = () => { if (J.reco === r) stopMicro(); };
    try { r.start(); } catch (e) { stopMicro(); }
  }

  /* ---------- le bouton, à côté de la frise, dans le pavé « Repères » de l'histoire ---------- */
  function ajouteBouton() {
    const L = (typeof PARCOURS !== 'undefined' && PARCOURS.histoire) || [];
    document.querySelectorAll('[data-partie-ex="histoire"][data-k]').forEach((b) => {
      const e = L[+b.dataset.k]; if (!e || !/-frise$/.test(e.gen || '')) return;
      if (b.nextElementSibling && b.nextElementSibling.matches('[data-dates]')) return;
      const cls = e.classes[0]; if (!faits(cls).length) return;
      b.insertAdjacentHTML('afterend', `<button type="button" class="home-mode-button" data-dates="${cls}"><span class="label"><strong>Exercice</strong><br>Connaître les dates : tape ou dis l'année de chaque événement</span></button>`);
      b.nextElementSibling.addEventListener('click', () => ouvre(cls));
    });
  }
  window.MNEMO_DATES = { ouvre, nombreDit, faits };
  if (typeof dessinePortail === 'function') {
    const avant = dessinePortail;
    dessinePortail = function () { avant.apply(this, arguments); try { ajouteBouton(); } catch (e) { console.warn(e); } };
  }
  try { ajouteBouton(); } catch (e) {}
})();
