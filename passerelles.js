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
    /* 1er janv. 2027 (Stéphane : « j'écoutais le diaporama sur Clément Marot, j'ai voulu faire les questions, rien ne s'affiche ») :
       ouvert depuis une autre appli, le diaporama tourne dans un cadre où tout le reste de la page est caché ; les questions y
       restaient invisibles. « Réponds aux questions » ouvre maintenant l'appli du diaporama en grand, directement sur ses questions. */
    if (SEUL) {
      document.addEventListener('click', (e) => {
        const b = e.target.closest && e.target.closest('#diapo-fin .diapo-fin-q:not(.diapo-fin-real)');
        if (!b) return;
        e.preventDefault(); e.stopImmediatePropagation();
        const id = (typeof diapoFilm !== 'undefined' && diapoFilm.savant && diapoFilm.savant.id) || idSeul;
        const adr = `${location.pathname}?questions=${encodeURIComponent(id)}`;
        try { window.top.location.href = adr; } catch (x) { location.href = adr; }
      }, true);
    }
  }

  /* ---------- arrivée directe sur les questions d'un diaporama (?questions=identifiant) ---------- */
  const idQuestions = params.get('questions');
  if (idQuestions && typeof SAVANTS !== 'undefined' && typeof diapoOuvreQuestions === 'function') {
    const ouvreQ = () => {
      const s = SAVANTS.find((x) => x.id === idQuestions);
      const e = s && typeof diapoEntreeParcours === 'function' ? diapoEntreeParcours(s) : null;
      if (e) diapoOuvreQuestions(e.e, e.partie);
    };
    if (document.readyState === 'complete') setTimeout(ouvreQ, 300); else window.addEventListener('load', () => setTimeout(ouvreQ, 300));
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

  /* ---------- 🎬 le renvoi au diaporama, sous la correction (31 déc. 2026, demande de Stéphane : « dès que tu vois que
     sur une question, il y a une possibilité de renvoi à un diaporama qu'on a fait, mets le lien ») ----------
     On cherche dans la question et dans la phrase-réponse le nom d'un personnage, le titre d'une œuvre, un métier ou
     un loisir qui a son diaporama (dans n'importe quelle appli) ; dans le reste de l'explication, seulement les
     personnages et les œuvres. Deux renvois au plus. Le diaporama s'ouvre par-dessus la page, comme depuis 🎬. */
  const sansAcc = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’]/g, "'");
  const MOTS_VIDES = new Set(['louis', 'jean', 'marie', 'charles', 'henri', 'grand', 'saint', 'le', 'la', 'les', 'de', 'ier', 'pierre', 'paul', 'victor', 'claude', 'joseph', 'gustave', 'emile', 'rene', 'leonard', 'nicolas', 'antoine', 'jules', 'robert', 'raymond', 'bernard', 'james', 'albert', 'isaac', 'michael', 'william', 'gregor', 'alfred', 'edward', 'sophie', 'ada', 'florence', 'simon', 'gaspard', 'john', 'christiaan', 'albrecht', 'blaise', 'pierre', 'leonhard', 'evariste', 'anders', 'carl', 'benjamin', 'alessandro', 'dmitri', 'charles', 'hans', 'christian', 'arthur', 'guy', 'alphonse', 'nina', 'prosper', 'geoffroy', 'clement', 'francois', 'lisle', 'rouget', 'aliénor', 'alienor', 'madame', 'aquitaine', 'pise', 'vinci', 'gaulle', 'van', 'von', 'des', 'du', 'd', 'et']);
  const METIER_AMBIGU = /^(facteur|correcteur|serveur|militaire|commercant|vendeur|secretaire|enseignant|ingenieur|cuisinier|infirmier|medecin|pharmacien|dentiste|plombier|electricien|boucher|boulanger|coiffeur|pompier|journaliste|avocat|policier|gendarme|pecheur|agriculteur|eleveur|jardinier-paysagiste|macon|menuisier|livreur|caissier|magasinier|couturier|comptable|chocolatier|meteorologue|volcanologue|archeologue|calligraphe|orthophoniste|sous-titreur|ecrivain public|soudeur|cariste|facteur)$/;
  const TOPIQUES_TROP_LARGES = /^(la musique|les vacances|les echecs|la danse|le theatre|le cinema|la photographie|les sms)$/;
  let CIBLES = null;
  const cibles = () => {
    if (CIBLES) return CIBLES;
    CIBLES = [];
    Object.keys(TOUS).forEach((app) => (TOUS[app] || []).forEach((s) => {
      if (!s || !s.texte || !s.nom) return;
      const nom = String(s.nom).replace(/\.$/, ''), n = sansAcc(nom);
      if (/[?:]/.test(nom) || / et (l|la|le|les)\b/i.test(nom) && !/Justinien|Arnauld/.test(nom)) return;   /* les grandes questions et les titres doubles : pas de renvoi automatique */
      const metier = /M[ée]tier/i.test(s.domaine || '') || (METIER_AMBIGU.test(n.toLowerCase()) && !/ /.test(nom));
      const motif = [];
      if (metier) {
        n.split(/\s*,\s*/).forEach((m) => { const b = m.toLowerCase(); motif.push({ re: new RegExp(`\\b(le|la|l'|un|une|les|des|du|au|aux|ce|cette)\\s*${b.replace(/[-]/g, '\\-')}s?\\b`, 'i'), fort: true, type: 'metier' }); });
      } else if (/^(Le|La|Les|L'|Un|Une|Mémorial|Autoportrait|Composition|Femme|Quelques|Carré|Impression|Pluie|Fontaine|Rhinocéros|Ulysse|Thésée|Apollon|Ophélie)\b/.test(nom)) {
        /* une œuvre, un thème : seulement le titre entier */
        const t = n.toLowerCase();
        if (!TOPIQUES_TROP_LARGES.test(t)) motif.push({ re: new RegExp(`(^|[^A-Za-z-])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z-])`, /^(le|la|les|l')\s?[a-z]/.test(n) && !/[A-Z]/.test(n.slice(1)) ? 'i' : ''), fort: true, type: /[A-Z]/.test(n.slice(1)) ? 'nom' : 'theme' });
      } else if (false) {
        if (!TOPIQUES_TROP_LARGES.test(n.toLowerCase())) motif.push({ re: new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'), fort: true, type: 'theme' });
      } else {
        /* 1er janv. 2027 (Stéphane : « le diaporama d'Auguste n'a rien à voir avec Auguste Chevalier ») : un nom d'un seul mot
           (Auguste) ne renvoie pas quand il fait partie d'un autre nom (Philippe Auguste, Auguste Chevalier), et il faut en plus
           qu'un autre nom propre du diaporama (Rome, Octave…) soit dans la question ou la correction */
        const seul = !/\s/.test(n);
        const reN = seul ? new RegExp(`(^|[^A-Za-z-])(?<![A-Z][a-z]+ )${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z-])(?! [A-Z])`) : new RegExp(`(^|[^A-Za-z-])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z-])`);
        motif.push({ re: reN, fort: false, type: 'nom' });
        if (seul) {
          const ctx = [...new Set((sansAcc(String(s.texte)).match(/\b[A-Z][a-z]{3,}\b/g) || []).filter((w) => w !== n && !MOTS_VIDES.has(w.toLowerCase()) && !/^(Dans|Pour|Mais|Avec|Quand|Puis|Alors|Comme|Cette|Elle|Elles|Nous|Vous|Leur|Leurs|Chez|Sous|Sans|Apres|Avant|Depuis|Pendant|Enfin|Aujourd|Voici|Voila|Tout|Tous|Toute|Toutes|Mon|Ton|Son|Notre|Votre|Celui|Celle|Ceux|Ainsi|Donc|Ensuite|Encore|Parce|Lorsque|Chaque|Plus|Moins|Tres|Bien|Bonjour)$/.test(w)))];
          motif.ctx = ctx;
        }
        const mots = n.replace(/[()]/g, ' ').split(/[\s'-]+/).filter((w) => /^[A-Z][A-Za-z]+$/.test(w) && w.length >= 4 && !MOTS_VIDES.has(w.toLowerCase()) && !/^[IVXL]+$/.test(w));
        const dernier = mots[mots.length - 1];
        if (dernier && mots.length >= 1 && n.split(/\s+/).length > 1) motif.push({ re: new RegExp(`(^|[^A-Za-z-])${dernier}(?![A-Za-z-])(?! [A-Z])`), fort: false, type: 'nom' });
      }
      CIBLES.push({ app, id: s.id, nom, motif });
    }));
    return CIBLES;
  };
  const renvoisPour = (texteQ, texteR, texteE) => {
    const q = sansAcc(`${texteQ} ${texteR}`), e = sansAcc(texteE), vus = new Set(), out = [];
    cibles().forEach((c) => {
      if (vus.has(c.nom)) return;
      let dansQ = c.motif.some((m) => m.re.test(q));
      let dansE = !dansQ && c.motif.some((m) => m.type === 'nom' && m.re.test(e));
      if ((dansQ || dansE) && c.motif.ctx) { const tout = `${q} ${e}`; if (!c.motif.ctx.some((w) => new RegExp(`(^|[^A-Za-z])${w}(?![A-Za-z])`).test(tout))) { dansQ = false; dansE = false; } }
      if (dansQ || dansE) { vus.add(c.nom); out.push({ ...c, poids: (dansQ ? 2 : 1) + (c.motif[0].type === 'nom' ? 0.5 : 0) }); }
    });
    return out.sort((a, b) => b.poids - a.poids).slice(0, 2);
  };
  const stR = document.createElement('style');
  stR.textContent = '.mm-renvoi-diapo{margin:12px 0 0;font:600 .9rem system-ui,sans-serif;color:#f1e6c8;display:flex;flex-wrap:wrap;gap:6px;align-items:center}'
    + '.mm-renvoi-diapo button{font:600 .88rem system-ui,sans-serif;color:#2b2016;background:#f3e3b5;border:0;border-radius:14px;padding:4px 12px;cursor:pointer}'
    + '.mm-renvoi-diapo button:hover{background:#ffe066}'
    + '.mm-renvoi-diapo.bas{position:absolute;right:24px;bottom:22px;margin:0;max-width:58%;justify-content:flex-end;z-index:3}'
    + '@media (max-width:699px){#nat-sentence > .mm-renvoi-diapo{clear:both;justify-content:center;margin:14px 0 4px;width:100%}}';
  document.head.appendChild(stR);
  const poseRenvoi = () => {
    document.querySelectorAll('.mm-renvoi-diapo').forEach((d) => { if (!d.__ex || !d.__ex.isConnected || !d.__ex.offsetParent) d.remove(); });
    document.querySelectorAll('.mm-explic-tableau').forEach((ex) => {
      if (ex.__renvoi || !ex.offsetParent) return;
      ex.__renvoi = true;
      if (typeof window.MNEMO_TAILLE_CORR === 'function') window.MNEMO_TAILLE_CORR(ex);
      const zone = ex.closest('#nat-sentence') || ex.parentElement || document;
      const en = zone.querySelector('.mm-enonce'), ph = ex.querySelector('.mnemo-phrase');
      const tQ = en ? en.textContent : '', tR = ph ? ph.textContent : '', tE = (ex.textContent || '').replace(tR, '');
      const R = renvoisPour(tQ, tR, tE);
      if (!R.length) return;
      const d = document.createElement('div'); d.className = 'mm-renvoi-diapo';
      d.innerHTML = `🎬 Pour aller plus loin : ${R.map((r, i) => `<button type="button" data-i="${i}">Le diaporama « ${ech(r.nom)} »</button>`).join('')}`;
      d.querySelectorAll('button').forEach((b) => b.addEventListener('click', (ev) => {
        ev.stopPropagation(); const r = R[+b.dataset.i];
        if (r.app === APP && typeof diapoLance === 'function' && typeof SAVANTS !== 'undefined') { const s = SAVANTS.find((x) => x.id === r.id); if (s) { if ('speechSynthesis' in window) speechSynthesis.cancel(); diapoLance(s, { depuis: 'liste' }); return; } }
        ouvreAilleurs(r.app, r.id, null);
      }));
      /* 31 déc. 2026 (Stéphane) : en bas à droite du tableau, en face de « Réécouter la question-réponse » */
      const card = ex.closest('.sentence-card, .nat-sentence-card');
      d.__ex = ex;
      /* 1er janv. 2027 (Stéphane, captures sur téléphone) : sur un écran étroit, il n'y a pas la place « en face » du bouton
         Réécouter ; les boutons recouvraient l'image, la légende et ce bouton. Ils passent alors dans le cours du tableau,
         sous l'image, et le tableau s'allonge (on fait défiler). */
      if (card && innerWidth >= 700) { if (getComputedStyle(card).position === 'static') card.style.position = 'relative'; d.classList.add('bas'); card.appendChild(d); }
      else (ex.closest('#nat-sentence') || ex).appendChild(d);
    });
  };
  window.MNEMO_RENVOIS = renvoisPour;
  new MutationObserver(() => { clearTimeout(poseRenvoi.t); poseRenvoi.t = setTimeout(poseRenvoi, 120); }).observe(document.body, { childList: true, subtree: true });

  /* ---------- « Quelle œuvre raconte cette histoire ? » : la jaquette masquée (31 déc. 2026, demande de Stéphane) ----------
     « Mettre la question en haut, reprendre l'idée de la jaquette : le résumé sur la quatrième de couverture, la première
     de couverture vierge ; la correction, ce serait le titre, la couverture totale. Et si c'est un film, la pellicule. »
     Au tableau, l'énoncé garde la seule question ; le résumé passe au dos de la jaquette (la voix lit toujours tout). */
  const platJ = (t) => sansAcc(String(t || '').replace(/<[^>]+>/g, ' ')).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const REFS = () => {
    const L = [];
    try { (typeof SAVANTS !== 'undefined' ? SAVANTS : []).forEach((s) => ((s.fiche && s.fiche.refs) || []).forEach((r) => { if (r && r.titre && (r.resume || r.recit)) L.push(r); })); } catch (e) {}
    return L;
  };
  const QJ = /^\s*Quelle (œuvre|oeuvre) raconte cette histoire\s*\?\s*/i;
  const poseJaquette = () => {
    if (typeof window.MNEMO_JAQUETTE !== 'function') return;
    const zone = document.getElementById('nat-sentence'); if (!zone) return;
    const en = zone.querySelector('.mm-enonce');
    if (en && !en.__jaq && QJ.test(en.textContent)) {
      en.__jaq = true;
      const resume = en.textContent.replace(QJ, '').trim();
      const r = REFS().find((x) => platJ(x.resume) === platJ(resume) || platJ(x.resume).startsWith(platJ(resume)));
      if (r) {
        const o = { type: r.type, titre: r.titre, auteur: r.auteur, annee: r.annee, img: r.img, leg: r.leg, resume: r.resume || resume };
        en.innerHTML = en.innerHTML.replace(/(Quelle (?:œuvre|oeuvre) raconte cette histoire(?:\s|&nbsp;)*\?)[\s\S]*$/i, '$1');
        const d = document.createElement('div'); d.className = 'mm-jaq-question'; d.__o = o;
        d.innerHTML = window.MNEMO_JAQUETTE({ ...o, masque: true });
        en.insertAdjacentElement('afterend', d);
      }
    }
    const m = zone.querySelector('.mm-jaq-question');
    if (m && !m.__ouverte && zone.querySelector('.mm-explic-tableau')) {
      m.__ouverte = true;
      if (zone.querySelector('.hg-jaquette')) m.remove();   /* histoire-géo pose déjà la jaquette entière dans la correction */
      else m.innerHTML = window.MNEMO_JAQUETTE(m.__o);
    }
  };
  { const st2 = document.createElement('style'); st2.textContent = '.mm-jaq-question .mj-livre{max-width:440px}.mm-jaq-question .mj-affiche{max-width:250px}.mm-jaq-question .mj-bloc p.mj-avis{font-size:.66rem!important;margin:0 auto 4px!important}'; document.head.appendChild(st2); }
  new MutationObserver(() => { clearTimeout(poseJaquette.t); poseJaquette.t = setTimeout(poseJaquette, 60); }).observe(document.body, { childList: true, subtree: true });
})();
