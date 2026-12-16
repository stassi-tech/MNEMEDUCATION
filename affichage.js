/* ============================================================
   MNEMEDUCATION — affichage.js (v4, 16 déc. 2026 ; v4 : étiquettes « Personnage », « Métier », « Loisir » et lien vers le diaporama de l'artiste dans Mnemart ; v2 : la technologie, en violet ; v3 : « Ton parcours » et quiz de culture selon le parcours choisi)
   Commun à toutes les applications. Deux choses, demandées par Stéphane :
   1. UN CODE COULEUR POUR LES PROLONGEMENTS, dans la liste des exercices :
        noir   = un personnage (savant, écrivain, personnage historique)
        rouge  = une œuvre d'art
        vert   = un métier
        violet = la technologie (inventions, machines, industrie)
        orange = un loisir
   2. LE CHOIX DE CE QUI APPARAÎT : au-dessus des listes, des cases à cocher. Celui qui ne veut que les exercices
      décoche tout ; celui qui veut les personnages mais pas les œuvres décoche « Œuvres d'art », etc.
      Le choix est gardé dans le navigateur et vaut pour toutes les applis Mneméducation.
   3. (v3) LE QUIZ DE CULTURE SUIT LE PARCOURS : ses questions ne portent que sur les sortes affichées. Le joueur est
      encouragé à garder le parcours complet : relier l'école à l'art, à la technologie, aux métiers, aux loisirs.
   Pourquoi un fichier à part : les six applis dessinent leurs listes de la même façon (cases « home-savant ») ;
   ce fichier les reconnaît après coup, sans toucher au programme de chaque appli.
   ============================================================ */
(function () {
  'use strict';
  if (/[?&]atelier=1/.test(location.search)) return;
  const SORTES = [
    { id: 'personnage', nom: 'Personnages', icone: '🎬' },
    { id: 'oeuvre', nom: 'Œuvres d\'art', icone: '🖼️' },
    { id: 'metier', nom: 'Métiers', icone: '🧰' },
    { id: 'technologie', nom: 'Technologie', icone: '⚙️' },
    { id: 'loisir', nom: 'Loisirs', icone: '⚽' },
  ];
  const CLE = 'mnemo-affichage-prolongements';
  const caches = () => { try { return JSON.parse(localStorage.getItem(CLE) || '[]'); } catch (e) { return []; } };
  /* v2 : les diaporamas et prolongements déjà faits qui relèvent de la technologie (par appli : en histoire-géo,
     « moulin » est Jean Moulin, pas le moulin à vent !). Les nouveaux porteront directement sorte: 'technologie'. */
  const APP = (location.pathname.match(/\/(histogeo|sciences|maths|textes|ortho|gram)\//) || [])[1] || '';
  const TECHNO = { sciences: ['moulin'], maths: ['ce-temps-ancien'] };
  const ev = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } };

  /* la sorte d'une case : on retrouve l'entrée du parcours grâce aux boutons de la case */
  function sorteDe(caseEl) {
    const PARCOURS = ev('PARCOURS'), SAVANTS = ev('SAVANTS') || [];
    const b = caseEl.querySelector('[data-savant-voir], [data-partie-ex]');
    if (!b || !PARCOURS) return 'personnage';
    const p = b.dataset.savantVoir || b.dataset.partieEx, e = (PARCOURS[p] || [])[Number(b.dataset.k)];
    if (!e) return 'personnage';
    if (e.sorte) return e.sorte;
    if ((TECHNO[APP] || []).some((id) => id === e.savant || id === e.jeu)) return 'technologie';
    if (e.savant) { const s = SAVANTS.find((x) => x.id === e.savant) || {}; return s.sorte || (s.oeuvre ? 'oeuvre' : 'personnage'); }
    if (/loisir|sport|jeu/i.test(e.genre || '')) return 'loisir';
    if (/métier/i.test(e.titre || '') || /métier/i.test(e.genre || '')) return 'metier';
    if (/œuvre|oeuvre/i.test(e.genre || '')) return 'oeuvre';
    return 'personnage';
  }
  function marque() {
    document.querySelectorAll('.home-savant:not([data-sorte])').forEach((c) => {
      const s = sorteDe(c);
      c.dataset.sorte = s;
      c.classList.add(`sorte-${s}`);
      const t = c.querySelector('.sav-titre');
      /* v4 (demande de Stéphane) : plus de « Diaporama » dans la liste : chaque case dit ce qu'elle est.
         Personnage en noir, Œuvre d'art en rouge, Métier en vert, Technologie en violet, Loisir en orange. */
      const ETIQ = { personnage: '🎬 Personnage', oeuvre: '🖼️ Œuvre d\'art', metier: '🧰 Métier', technologie: '⚙️ Technologie', loisir: '⚽ Loisir' };
      if (t && ETIQ[s]) {
        t.innerHTML = t.innerHTML.replace('🎬 Diaporama', ETIQ[s]);
        if (s !== 'personnage') t.innerHTML = t.innerHTML.replace('Prolongement', ETIQ[s].replace(/^\S+ /, ''));
      }
    });
    reglages();
    try { filtreCulture(); } catch (e) {}
    try { brancheDiapo(); } catch (e) {}
  }
  /* v4 (demande de Stéphane) : dans le diaporama d'une œuvre, un lien qui ouvre Mnemart directement sur le diaporama
     de l'artiste (et pas seulement l'accueil de Mnemart). Mnemart ouvre sa liste des diaporamas déjà filtrée sur l'artiste :
     un toucher sur ▶ lance le film (la voix du navigateur ne peut pas démarrer sans un geste de l'utilisateur).
     Le film d'ici se met en pause quand on suit le lien, pour que les deux voix ne parlent pas en même temps. */
  function lienMnemart(sav) {
    const zone = document.querySelector('#diapo-film .diapo-boutons');
    if (!zone) return;
    let a = document.getElementById('diapo-mnemart');
    if (!sav || !sav.mnemart) { if (a) a.classList.add('hidden'); return; }
    if (!a) {
      a = document.createElement('a'); a.id = 'diapo-mnemart'; a.className = 'diapo-btn diapo-mnemart'; a.target = '_blank'; a.rel = 'noopener';
      a.addEventListener('click', () => { try { const F = ev('diapoFilm'); if (F && F.actif && !F.pause && typeof ev('diapoPause') === 'function') ev('diapoPause')(); } catch (e) {} });
      zone.appendChild(a);
    }
    a.href = 'https://mnemart.fr/?diaporama=' + encodeURIComponent(sav.mnemart);
    a.textContent = `🎨 ${sav.artiste || 'L\'artiste'} dans Mnemart`;
    a.title = `Ouvrir Mnemart sur le diaporama consacré à ${sav.artiste || 'cet artiste'}`;
    a.classList.remove('hidden');
  }
  function brancheDiapo() {
    const f = ev('diapoLance');
    if (typeof f !== 'function' || f.mnemoAff) return;
    const g = function (sav, opts) { const r = f.apply(this, arguments); try { lienMnemart(sav); } catch (e) {} return r; };
    g.mnemoAff = true;
    window.diapoLance = g;   /* une fonction déclarée au premier niveau d'un script est une propriété de window : l'appli appelle désormais g */
  }
  function applique() {
    const C = caches();
    SORTES.forEach((s) => document.body.classList.toggle(`cache-${s.id}`, C.includes(s.id)));
    try { filtreCulture(); } catch (e) {}
  }
  /* v3 : « Ton parcours » — les cases à cocher, sous la note des onglets de niveau, avec un message qui encourage le
     parcours complet ; seulement les sortes présentes dans l'appli */
  function presentesDansAppli() {
    const PARCOURS = ev('PARCOURS') || {}, SAVANTS = ev('SAVANTS') || [];
    const vues = new Set();
    Object.values(PARCOURS).forEach((L) => (L || []).forEach((e) => {
      if (e.savant) { const s = SAVANTS.find((x) => x.id === e.savant) || {}; vues.add(e.sorte || s.sorte || (s.oeuvre ? 'oeuvre' : ((TECHNO[APP] || []).includes(e.savant) ? 'technologie' : 'personnage'))); }
      else if (e.prolongement) vues.add(e.sorte || ((TECHNO[APP] || []).includes(e.jeu) ? 'technologie' : /loisir|sport|jeu/i.test(e.genre || '') ? 'loisir' : /métier/i.test(`${e.titre} ${e.genre || ''}`) ? 'metier' : 'personnage'));
    }));
    return SORTES.filter((s) => vues.has(s.id));
  }
  function etat(presentes) {
    const C = caches(), gardees = presentes.filter((s) => !C.includes(s.id));
    if (gardees.length === presentes.length) return '<span class="mnemo-aff-etat complet">🌟 Parcours complet : c\'est celui que nous te conseillons. Les quiz de culture porteront sur tout ce que tu découvres.</span>';
    if (!gardees.length) return '<span class="mnemo-aff-etat vide">Tu ne gardes que les exercices. C\'est un peu dommage : les personnages, les œuvres, les inventions rendent les leçons plus vivantes, et le quiz de culture disparaît. Tu peux tout remettre à tout moment.</span>';
    return `<span class="mnemo-aff-etat perso">Parcours personnalisé : les quiz de culture porteront seulement sur ${gardees.map((s) => s.nom.toLowerCase()).join(', ')}. Ajoute ce que tu as laissé de côté quand tu veux !</span>`;
  }
  function reglages() {
    const note = document.getElementById('home-classes-note');
    if (!note) return;
    const presentes = presentesDansAppli();
    let z = document.getElementById('mnemo-affichage');
    const sig = presentes.map((s) => s.id).join(',') + '|' + caches().join(',');
    if (z && z.dataset.sig === sig) return;
    if (!presentes.length) { if (z) z.remove(); return; }
    if (!z) { z = document.createElement('div'); z.id = 'mnemo-affichage'; note.insertAdjacentElement('afterend', z); }
    z.dataset.sig = sig;
    const C = caches();
    z.innerHTML = `<div class="mnemo-aff-tete"><strong>Ton parcours</strong> — Mneméducation te propose de relier ce que tu apprends à l'école à la culture : l'art, les grands personnages, la technologie, les métiers, les loisirs. Choisis ce qui apparaît entre les exercices :</div>
      <div class="mnemo-aff-cases">${presentes.map((s) => `<label class="mnemo-aff sorte-${s.id}"><input type="checkbox" data-sorte-aff="${s.id}"${C.includes(s.id) ? '' : ' checked'} /> ${s.icone} ${s.nom}</label>`).join('')}
      <button type="button" class="mnemo-aff-bouton" data-aff-tout="1">Tout afficher (conseillé)</button><button type="button" class="mnemo-aff-bouton discret" data-aff-tout="0">Seulement les exercices</button></div>
      ${etat(presentes)}`;
    const enregistre = (L) => { try { localStorage.setItem(CLE, JSON.stringify(L)); } catch (e) {} applique(); reglages(); };
    z.querySelectorAll('[data-sorte-aff]').forEach((i) => i.addEventListener('change', () => {
      const L = caches().filter((x) => x !== i.dataset.sorteAff);
      if (!i.checked) L.push(i.dataset.sorteAff);
      enregistre(L);
    }));
    z.querySelectorAll('[data-aff-tout]').forEach((b) => b.addEventListener('click', () => enregistre(b.dataset.affTout === '1' ? [] : SORTES.map((s) => s.id))));
  }
  /* v3 : le quiz de culture ne garde que les questions des sortes affichées. On retrouve la sorte de chaque question
     d'après le film (ou le prolongement) d'où elle vient ; le tableau du quiz est filtré sur place. */
  const ORIG = {};
  function filtreCulture() {
    const QUIZ = ev('QUIZ'), PARCOURS = ev('PARCOURS'), SAVANTS = ev('SAVANTS') || [];
    if (!QUIZ || !PARCOURS) return;
    const plat = (t) => String(t || '').replace(/<[^>]+>/g, '').toLowerCase().trim();
    const origine = [];
    SAVANTS.forEach((s) => (s.questions || []).forEach((x) => origine.push([plat(x.q), s.sorte || (s.oeuvre ? 'oeuvre' : ((TECHNO[APP] || []).includes(s.id) ? 'technologie' : 'personnage'))])));
    Object.values(PARCOURS).forEach((L) => (L || []).forEach((e) => {
      if (!e.prolongement || !e.quizCulture || !QUIZ[e.quizCulture]) return;
      const so = e.sorte || ((TECHNO[APP] || []).includes(e.jeu) ? 'technologie' : /loisir|sport|jeu/i.test(e.genre || '') ? 'loisir' : /métier/i.test(`${e.titre} ${e.genre || ''}`) ? 'metier' : 'personnage');
      (ORIG[e.quizCulture] || QUIZ[e.quizCulture]).forEach((x) => origine.push([plat(x.q), so]));
    }));
    const sorteQ = (x) => { const t = plat(x.q); const o = origine.find(([q]) => q && t.includes(q)); return o ? o[1] : null; };
    const C = caches();
    Object.values(PARCOURS).forEach((L) => (L || []).forEach((e) => {
      if (!e.culture || !e.quiz || !QUIZ[e.quiz]) return;
      if (!ORIG[e.quiz]) { ORIG[e.quiz] = QUIZ[e.quiz].slice(); e.__n0 = e.n; }
      const garde = ORIG[e.quiz].filter((x) => { const so = sorteQ(x); return !so || !C.includes(so); });
      QUIZ[e.quiz].length = 0; garde.forEach((x) => QUIZ[e.quiz].push(x));
      e.n = Math.min(e.__n0 || 12, garde.length);
      e.__vide = !garde.length;
    }));
    document.querySelectorAll('[data-partie-ex][data-k]').forEach((b) => {
      const e = (PARCOURS[b.dataset.partieEx] || [])[Number(b.dataset.k)];
      if (e && e.culture) b.classList.toggle('mnemo-culture-vide', !!e.__vide);
    });
  }
  function style() {
    const st = document.createElement('style');
    st.textContent = `
.home-savant.sorte-oeuvre { background:#7d1c24 !important; border-color:#c4505a !important; }
.home-savant.sorte-metier { background:#1b5c37 !important; border-color:#4fb57a !important; }
.home-savant.sorte-technologie { background:#4e2a80 !important; border-color:#a77be6 !important; }
.home-savant.sorte-loisir { background:#d4701c !important; border-color:#ffb060 !important; }
body.cache-personnage .home-savant.sorte-personnage, body.cache-oeuvre .home-savant.sorte-oeuvre,
body.cache-metier .home-savant.sorte-metier, body.cache-technologie .home-savant.sorte-technologie, body.cache-loisir .home-savant.sorte-loisir { display:none !important; }
#mnemo-affichage { display:flex; gap:8px; margin:8px 0 4px; font-family:Arial,sans-serif; font-size:.88rem; }
.mnemo-aff-titre { font-weight:bold; margin-right:2px; }
.mnemo-aff { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:16px; color:#fff; cursor:pointer; background:#17181b; border:1px solid #3a3326; user-select:none; }
.mnemo-aff.sorte-oeuvre { background:#7d1c24; border-color:#c4505a; }
.mnemo-aff.sorte-metier { background:#1b5c37; border-color:#4fb57a; }
.mnemo-aff.sorte-technologie { background:#4e2a80; border-color:#a77be6; }
.mnemo-aff.sorte-loisir { background:#d4701c; border-color:#ffb060; }
.mnemo-aff input { margin:0; }
#mnemo-affichage { flex-direction:column; align-items:stretch; padding:10px 12px; border:1px solid rgba(0,0,0,.15); border-radius:8px; background:rgba(255,255,255,.6); }
.mnemo-aff-tete { line-height:1.35; }
.mnemo-aff-cases { display:flex; flex-wrap:wrap; gap:8px 10px; align-items:center; }
.mnemo-aff-bouton { font:inherit; font-size:.82rem; padding:4px 10px; border-radius:16px; border:1px solid #7a5a2e; background:#f3e3c3; cursor:pointer; }
.mnemo-aff-bouton.discret { background:transparent; border-color:#aaa; color:#555; }
.mnemo-aff-etat { display:block; font-size:.85rem; line-height:1.35; }
.mnemo-aff-etat.complet { color:#1d6b3a; } .mnemo-aff-etat.vide { color:#9a3a1a; } .mnemo-aff-etat.perso { color:#5a4a2a; }
.mnemo-culture-vide { display:none !important; }
#diapo-film .diapo-boutons { flex-wrap:wrap; }
#diapo-mnemart { text-decoration:none; display:inline-flex; align-items:center; }
#diapo-mnemart.hidden { display:none !important; }`;
    document.head.appendChild(st);
  }
  function demarre() {
    style(); applique(); marque(); brancheDiapo();
    let t = 0;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(marque, 30); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarre); else demarre();
  window.MNEMO_AFFICHAGE = { version: 'v4', sorteDe };
})();
