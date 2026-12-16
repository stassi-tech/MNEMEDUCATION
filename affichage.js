/* ============================================================
   MNEMEDUCATION — affichage.js (v2, 16 déc. 2026 ; v2 : cinquième sorte, la technologie, en violet)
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
      if (t && s === 'oeuvre') t.innerHTML = t.innerHTML.replace('🎬 Diaporama', '🖼️ Œuvre d\'art');
      if (t && s === 'metier') t.innerHTML = t.innerHTML.replace('Prolongement', 'Métier');
      if (t && s === 'technologie') t.innerHTML = t.innerHTML.replace('🎬 Diaporama', '⚙️ Technologie').replace('Prolongement', 'Technologie');
      if (t && s === 'loisir') t.innerHTML = t.innerHTML.replace('Prolongement', 'Loisir');
    });
    reglages();
  }
  function applique() {
    const C = caches();
    SORTES.forEach((s) => document.body.classList.toggle(`cache-${s.id}`, C.includes(s.id)));
  }
  /* les cases à cocher, sous la note des onglets de niveau ; seulement les sortes présentes dans l'appli */
  function reglages() {
    const note = document.getElementById('home-classes-note');
    if (!note) return;
    const presentes = SORTES.filter((s) => document.querySelector(`.home-savant[data-sorte="${s.id}"]`) || ((ev('SAVANTS') || []).some((x) => (s.id === 'oeuvre' ? x.oeuvre : s.id === 'personnage' ? !x.oeuvre : false))));
    let z = document.getElementById('mnemo-affichage');
    const sig = presentes.map((s) => s.id).join(',');
    if (z && z.dataset.sig === sig) return;
    if (!presentes.length) { if (z) z.remove(); return; }
    if (!z) { z = document.createElement('div'); z.id = 'mnemo-affichage'; note.insertAdjacentElement('afterend', z); }
    z.dataset.sig = sig;
    const C = caches();
    z.innerHTML = `<span class="mnemo-aff-titre">Afficher entre les exercices :</span>${presentes.map((s) => `<label class="mnemo-aff sorte-${s.id}"><input type="checkbox" data-sorte-aff="${s.id}"${C.includes(s.id) ? '' : ' checked'} /> ${s.icone} ${s.nom}</label>`).join('')}`;
    z.querySelectorAll('[data-sorte-aff]').forEach((i) => i.addEventListener('change', () => {
      const L = caches().filter((x) => x !== i.dataset.sorteAff);
      if (!i.checked) L.push(i.dataset.sorteAff);
      try { localStorage.setItem(CLE, JSON.stringify(L)); } catch (e) {}
      applique();
    }));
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
#mnemo-affichage { display:flex; flex-wrap:wrap; gap:8px 10px; align-items:center; margin:8px 0 4px; font-family:Arial,sans-serif; font-size:.88rem; }
.mnemo-aff-titre { font-weight:bold; margin-right:2px; }
.mnemo-aff { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:16px; color:#fff; cursor:pointer; background:#17181b; border:1px solid #3a3326; user-select:none; }
.mnemo-aff.sorte-oeuvre { background:#7d1c24; border-color:#c4505a; }
.mnemo-aff.sorte-metier { background:#1b5c37; border-color:#4fb57a; }
.mnemo-aff.sorte-technologie { background:#4e2a80; border-color:#a77be6; }
.mnemo-aff.sorte-loisir { background:#d4701c; border-color:#ffb060; }
.mnemo-aff input { margin:0; }`;
    document.head.appendChild(st);
  }
  function demarre() {
    style(); applique(); marque();
    let t = 0;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(marque, 30); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarre); else demarre();
  window.MNEMO_AFFICHAGE = { version: 'v2', sorteDe };
})();
