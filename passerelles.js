/* ======================================================================================
   MNEMEDUCATION — passerelles.js (v1, 29 déc. 2026) : LE MÊME BANDEAU DANS TOUTES LES APPLIS
   Chargé en dernier par les six applis (histoire-géo, sciences, maths, textes, grammaire, orthographe).

   Demande de Stéphane (29 déc. 2026) : « que tous les bandeaux supérieurs de toutes les applications aient les mêmes
   fonctionnalités : les fiches bilan, niveau par niveau ; les diaporamas, donner accès à tous les diaporamas, quels
   qu'ils soient, en les classant, à partir de toutes les applis, puisque l'idée c'est de faire une connexion entre les
   disciplines. »

   - 🎬 : la liste des diaporamas du niveau choisi montre d'abord ceux de l'appli, puis ceux de toutes les autres, rangés
     par discipline. Un diaporama d'une autre appli s'ouvre par-dessus la page, sans la quitter : l'autre appli est
     chargée dans un cadre, en mode « diaporama seul » (adresse ?diapo=identifiant&seul=1), et se referme à la fin.
     La liste de toutes les applis est dans diaporamas-index.js (à refaire quand on ajoute un diaporama).
   - 📖 : les fiches, niveau par niveau. Pour chaque partie, les fiches bilan des thèmes (celles des pavés, ajoutées au
     fur et à mesure), puis les aide-mémoire de l'appli quand elle en a.
   ====================================================================================== */
(function passerelles() {
  'use strict';
  if (/[?&]atelier=1/.test(location.search)) return;
  const APP = (location.pathname.match(/\/(histogeo|sciences|ortho|maths|textes|gram)\//) || [])[1] || '';
  const NOMS = { histogeo: 'Histoire-géographie', sciences: 'Sciences', maths: 'Mathématiques', textes: 'Lire, écrire, dire', gram: 'Grammaire', ortho: 'Orthographe' };
  const ORDRE = ['histogeo', 'sciences', 'maths', 'textes', 'gram', 'ortho'];
  const SORTES = { personnage: 'Personnage', oeuvre: 'Œuvre d\'art', metier: 'Métier', technologie: 'Technologie', loisir: 'Loisir', lecture: 'Lire et voir' };
  const ech = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $id = (x) => document.getElementById(x);
  const params = new URLSearchParams(location.search);
  const SEUL = params.get('seul') === '1';

  const st = document.createElement('style');
  st.textContent = `
  .mp-sec{margin:10px 0 0;border:1px solid #e3d6bd;border-radius:6px;background:#fffdf9}
  .mp-sec>summary{cursor:pointer;list-style:none;padding:8px 12px;font:700 .95rem system-ui,sans-serif;color:#4a3220;background:#f6eedf;border-radius:6px;display:flex;justify-content:space-between;gap:8px}
  .mp-sec>summary::-webkit-details-marker{display:none}
  .mp-sec>summary .mp-n{font-weight:600;color:#8a7350;font-size:.82rem}
  .mp-sec[open]>summary{border-radius:6px 6px 0 0}
  .mp-sec .diapo-ligne{margin:0 6px}
  .mp-app{display:inline-block;font:700 .68rem system-ui,sans-serif;color:#fff;background:#7a5c35;border-radius:8px;padding:1px 7px;margin-left:6px;vertical-align:middle}
  .mp-fiche{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;font:600 .92rem system-ui,sans-serif;color:#3b2a1a;background:#fff;border:0;border-top:1px solid #efe5d3;padding:9px 12px;cursor:pointer}
  .mp-fiche:hover{background:#fbf5ea}
  .mp-fiche .go{color:#a07a2c;font-weight:700;white-space:nowrap}
  .mp-vide{font:italic .88rem Georgia,serif;color:#8a7350;padding:8px 12px;margin:0;border-top:1px solid #efe5d3}
  body.mm-seul>*:not(#diapo-film){visibility:hidden!important}
  body.mm-seul #diapo-fin .diapo-fin-q:not(.diapo-fin-real){display:none!important}
  #mp-cadre{position:fixed;inset:0;z-index:100000;border:0;width:100%;height:100%;background:#000}`;
  document.head.appendChild(st);

  /* ---------- un diaporama d'une autre appli, ouvert par-dessus la page ---------- */
  function ouvreAilleurs(app, id, j) {
    fermeCadre();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const f = document.createElement('iframe'); f.id = 'mp-cadre'; f.title = 'Diaporama'; f.allow = 'autoplay; fullscreen';
    f.src = `../${app}/index.html?diapo=${encodeURIComponent(id)}${j != null ? `&real=${j}` : ''}&seul=1`;
    document.body.appendChild(f);
  }
  function fermeCadre() { const f = $id('mp-cadre'); if (f) f.remove(); }
  window.addEventListener('message', (e) => {
    if (!e.data || e.data.mnemo !== 'diapo-fin') return;
    fermeCadre();
    if ($id('diapo-picker')) $id('diapo-picker').classList.remove('hidden');
  });

  /* ---------- 🎬 la liste : l'appli d'abord, puis toutes les autres, par discipline ---------- */
  const TOUS = (typeof window.MNEMO_DIAPOS === 'object' && window.MNEMO_DIAPOS) || {};
  const ligneAilleurs = (app, s) => {
    const r = s.reals || [];
    return `<div class="diapo-ligne${r.length ? ' avec-real' : ''}"><button type="button" class="diapo-item" data-mp-app="${app}" data-mp-id="${ech(s.id)}">
      <span class="nm">${ech(s.nom)} <span class="dt">${ech(s.dates)}</span><small>${ech(s.domaine)}${s.retenir ? ` — ${ech(s.retenir)}` : ''}</small></span>
      <span class="go">▶ Voir</span></button>${r.map((x) => `<button type="button" class="diapo-item diapo-real" data-mp-app="${app}" data-mp-id="${ech(s.id)}" data-mp-j="${x.j}">
      <span class="nm">🏗 ${ech(x.titre)} <span class="dt">${ech(x.dates)}</span></span><span class="go">▶ Voir</span></button>`).join('')}</div>`;
  };
  if (typeof diapoRemplit === 'function' && typeof SAVANTS !== 'undefined') {
    const remplitLocal = diapoRemplit;
    diapoRemplit = function () {
      remplitLocal.apply(this, arguments);
      const box = $id('diapo-list'); if (!box) return;
      const niv = typeof diapoOnglet !== 'undefined' ? diapoOnglet : '';
      const vus = new Set(SAVANTS.map((s) => String(s.nom).toLowerCase()));
      const local = box.innerHTML;
      const nLocal = SAVANTS.filter((s) => s.niveau === niv && s.texte).length;
      let html = `<details class="mp-sec" open><summary>${ech(NOMS[APP] || 'Cette appli')}<span class="mp-n">${nLocal} diaporama${nLocal > 1 ? 's' : ''}</span></summary>${local}</details>`;
      ORDRE.filter((a) => a !== APP && TOUS[a]).forEach((a) => {
        const L = TOUS[a].filter((s) => s.niveau === niv && !vus.has(String(s.nom).toLowerCase()));
        L.forEach((s) => vus.add(String(s.nom).toLowerCase()));
        if (!L.length) return;
        html += `<details class="mp-sec"><summary>${ech(NOMS[a])}<span class="mp-n">${L.length} diaporama${L.length > 1 ? 's' : ''}</span></summary>${L.map((s) => ligneAilleurs(a, s)).join('')}</details>`;
      });
      box.innerHTML = html;
      /* les boutons de l'appli gardent leur fonction : on les rebranche (le HTML a été recopié) */
      box.querySelectorAll('.diapo-item[data-k]:not(.bientot)').forEach((b) => b.addEventListener('click', () => { $id('diapo-picker').classList.add('hidden'); diapoLance(SAVANTS[+b.dataset.k]); }));
      box.querySelectorAll('[data-mp-app]').forEach((b) => b.addEventListener('click', () => {
        $id('diapo-picker').classList.add('hidden');
        ouvreAilleurs(b.dataset.mpApp, b.dataset.mpId, b.dataset.mpJ != null ? +b.dataset.mpJ : null);
      }));
    };
    const intro = () => { const p = document.querySelector('#diapo-picker .diapo-intro'); if (p) p.textContent = 'Tous les diaporamas de Mneméducation, rangés par discipline : ceux de cette appli d\'abord, puis ceux des autres. Choisissez un niveau, puis un diaporama.'; };
    const ouvre = typeof diapoOuvreListe === 'function' ? diapoOuvreListe : null;
    if (ouvre) diapoOuvreListe = function () { ouvre.apply(this, arguments); intro(); };
    const btn = $id('global-cinema-button');
    if (btn && ouvre) { const n = btn.cloneNode(true); n.title = 'Tous les diaporamas'; n.setAttribute('aria-label', 'Tous les diaporamas'); btn.replaceWith(n); n.addEventListener('click', () => diapoOuvreListe()); }
  }

  /* ---------- le mode « diaporama seul » (dans le cadre d'une autre appli) ---------- */
  const idSeul = params.get('diapo');
  if (idSeul && typeof SAVANTS !== 'undefined' && typeof diapoLance === 'function') {
    if (SEUL) document.body.classList.add('mm-seul');
    if (SEUL && typeof diapoFerme === 'function') {
      const ferme = diapoFerme;
      diapoFerme = function () {
        ferme.call(this, true);
        try { window.parent.postMessage({ mnemo: 'diapo-fin' }, '*'); } catch (e) {}
      };
    }
    const lance = () => {
      const s = SAVANTS.find((x) => x.id === idSeul); if (!s) { if (SEUL) try { window.parent.postMessage({ mnemo: 'diapo-fin' }, '*'); } catch (e) {} return; }
      const j = params.get('real');
      const cible = j != null && typeof diapoReal === 'function' ? diapoReal(s, +j) : s;
      diapoLance(cible || s, { depuis: SEUL ? 'parcours' : 'liste' });
    };
    if (document.readyState === 'complete') setTimeout(lance, 300); else window.addEventListener('load', () => setTimeout(lance, 300));
  }

  /* ---------- 📖 les fiches, niveau par niveau ---------- */
  const NIVS = (typeof CLASSES !== 'undefined' ? CLASSES : []).map((c) => ({ id: c.id, nom: c.nom }));
  let ongletFiche = '';
  function construitFiches() {
    if ($id('mp-fiches')) return;
    document.body.insertAdjacentHTML('beforeend', `
    <div id="mp-fiches" class="diapo-picker hidden" role="dialog" aria-modal="true" aria-label="Les fiches">
      <div class="diapo-card">
        <div class="diapo-head"><h2>📖 Les fiches</h2><button type="button" class="diapo-x" id="mp-fiches-x" aria-label="Fermer" title="Fermer">✕</button></div>
        <p class="diapo-intro">Les fiches bilan de chaque thème, niveau par niveau, et les aide-mémoire. Choisissez un niveau, puis une fiche.</p>
        <div class="diapo-tabs" role="tablist">${NIVS.map((n) => `<button type="button" class="diapo-tab" data-mpn="${n.id}" role="tab">${ech(n.nom)}</button>`).join('')}</div>
        <div class="diapo-list" id="mp-fiches-list"></div>
      </div>
    </div>`);
    const fermer = () => $id('mp-fiches').classList.add('hidden');
    $id('mp-fiches-x').addEventListener('click', fermer);
    $id('mp-fiches').addEventListener('click', (e) => { if (e.target.id === 'mp-fiches') fermer(); });
    document.querySelectorAll('#mp-fiches [data-mpn]').forEach((t) => t.addEventListener('click', () => { ongletFiche = t.dataset.mpn; remplitFiches(); }));
  }
  function remplitFiches() {
    document.querySelectorAll('#mp-fiches [data-mpn]').forEach((t) => t.classList.toggle('on', t.dataset.mpn === ongletFiche));
    const M = window.MNEMO_THEMES, parties = typeof PARTIES !== 'undefined' ? PARTIES : [];
    let html = '';
    parties.forEach((p) => {
      let T = []; try { T = M && M.themes ? M.themes(ongletFiche, p) : []; } catch (e) { T = []; }
      const avec = T.filter((t) => M.chapitres && M.chapitres(t.id).length);
      const nom = (typeof PARTIES_NOM !== 'undefined' && PARTIES_NOM[p]) || p;
      if (!T.length) return;
      html += `<details class="mp-sec" open><summary>${ech(nom)}<span class="mp-n">${avec.length} fiche${avec.length > 1 ? 's' : ''} bilan</span></summary>`
        + (avec.length ? avec.map((t) => `<button type="button" class="mp-fiche" data-mpp="${p}" data-mpt="${ech(t.id)}" data-mptitre="${ech(t.titre)}"><span>📄 ${ech(t.titre)}</span><span class="go">Lire ▸</span></button>`).join('')
          : '<p class="mp-vide">Les fiches bilan de cette partie arrivent thème par thème.</p>')
        + '</details>';
    });
    if (!html) html = '<p class="mp-vide">Les fiches bilan de cette appli arrivent thème par thème.</p>';
    const aides = [...document.querySelectorAll('#fiche-modal .fiche-tab')];
    if (aides.length) html += `<details class="mp-sec" open><summary>Aide-mémoire<span class="mp-n">tous niveaux</span></summary>${aides.map((b) => `<button type="button" class="mp-fiche" data-mpaide="${ech(b.dataset.fiche)}"><span>📖 ${ech(b.textContent.trim())}</span><span class="go">Lire ▸</span></button>`).join('')}</details>`;
    $id('mp-fiches-list').innerHTML = html;
    $id('mp-fiches-list').querySelectorAll('[data-mpt]').forEach((b) => b.addEventListener('click', () => {
      $id('mp-fiches').classList.add('hidden');
      M.ouvreBilan(b.dataset.mpp, b.dataset.mpt, b.dataset.mptitre);
    }));
    $id('mp-fiches-list').querySelectorAll('[data-mpaide]').forEach((b) => b.addEventListener('click', () => {
      $id('mp-fiches').classList.add('hidden');
      if (typeof showFiche === 'function') showFiche(b.dataset.mpaide);
      $id('fiche-modal').classList.remove('hidden');
    }));
  }
  function ouvreFiches() {
    construitFiches();
    if (!ongletFiche) ongletFiche = (typeof classeAccueil !== 'undefined' && classeAccueil) || (NIVS[0] && NIVS[0].id) || '';
    remplitFiches();
    $id('mp-fiches').classList.remove('hidden');
  }
  const bf = $id('global-fiche-button');
  if (bf && NIVS.length) { const n = bf.cloneNode(true); n.title = 'Les fiches : bilans et aide-mémoire'; n.setAttribute('aria-label', 'Les fiches'); bf.replaceWith(n); n.addEventListener('click', ouvreFiches); }
})();
